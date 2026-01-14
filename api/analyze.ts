
import { GoogleGenAI, Type } from "@google/genai";
import type { VercelRequest, VercelResponse } from '@vercel/node';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { address, network, sourceCode } = req.body;

  if (!address || !network) {
    return res.status(400).json({ error: 'Address and network are required' });
  }

  try {
    const model = 'gemini-3-pro-preview';
    const systemInstruction = `
      You are a blockchain security expert multi-agent system.
      Goal: Calculate a RISK SCORE (0-100) where 0 is perfectly safe and 100 is extremely dangerous.
      Risk Tiers: 0-30: SAFE, 31-65: CAUTION, 66-100: DANGEROUS.
      Analyze for 20+ vulnerability types including: Critical (Hidden mint, Honeypot), High (Upgradeable proxies), Medium (High taxes).
      Analyze Tokenomics and Ownership.
    `;
    const prompt = `
      Analyze contract: ${address} on ${network}.
      ${sourceCode ? `Source Code:\n${sourceCode}` : 'Source code not provided.'}
      Return JSON with a specific structure including riskScore, riskLevel, summary, findings, etc.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction }],
      },
      // The old config structure seems deprecated or incorrect for the new API versions
      // responseMimeType and responseSchema are usually part of generationConfig
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    // Assuming the response structure gives us a way to get the text/json content
    const resultText = response.response.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!resultText) {
      throw new Error("Invalid response structure from AI model");
    }

    const result = JSON.parse(resultText);
    const fullReport = {
      ...result,
      contractAddress: address,
      network,
      timestamp: new Date().toISOString()
    };

    res.status(200).json(fullReport);
  } catch (error) {
    console.error('Error analyzing contract:', error);
    res.status(500).json({ error: 'Failed to analyze contract' });
  }
}
