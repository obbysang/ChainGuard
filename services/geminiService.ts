
import { GoogleGenAI, Type } from "@google/genai";
import { SecurityReport } from "../types";

// Security Enhancement: Lazy initialization of the GoogleGenAI instance.
// This prevents top-level execution errors if the environment variable is missing,
// allowing the application to render a graceful error UI instead of a silent crash.
let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("VITE_GEMINI_API_KEY is not configured. Check your .env.local file.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export async function analyzeContract(address: string, network: string, sourceCode?: string): Promise<SecurityReport> {
  const model = 'gemini-3-pro-preview';
  
  const systemInstruction = `
    You are a blockchain security expert multi-agent system.
    Goal: Calculate a RISK SCORE (0-100) where 0 is perfectly safe and 100 is extremely dangerous.
    
    Risk Tiers:
    - 0-30: SAFE (Green)
    - 31-65: CAUTION (Yellow)
    - 66-100: DANGEROUS (Red)

    Analyze for 20+ vulnerability types including:
    - Critical: Hidden mint, Honeypot, Direct balance manipulation, Unlimited creation, Backdoors.
    - High: Upgradeable proxies (UUPS/Transparent), Blacklisting, Delegate calls, Access control flaws.
    - Medium: High taxes (>10%), Low liquidity, No liquidity lock, Recent deployment.

    Analyze Tokenomics (if ERC-20): Transfer taxes, Buy/Sell fees, Max tx limits, Holding limits.
    Analyze Ownership: Single owner vs multisig, Timelocks, Renounced state.
  `;

  const prompt = `
    Analyze contract: ${address} on ${network}.
    ${sourceCode ? `Source Code:\n${sourceCode}` : 'Source code not provided. Use known patterns for this address type.'}

    Return JSON with exactly this structure:
    {
      "riskScore": number (0-100),
      "riskLevel": "SAFE" | "CAUTION" | "DANGEROUS",
      "summary": "Plain English summary",
      "contractType": "ERC-20" | "ERC-721" | "Proxy" | "etc",
      "verificationStatus": "Verified" | "Unverified",
      "deploymentDate": "YYYY-MM-DD",
      "transactionCount": number,
      "findings": [
        { "id": 1, "title": "...", "description": "...", "severity": "High", "impact": "...", "recommendation": "..." }
      ],
      "tokenomics": {
        "buyFee": "0%", "sellFee": "0%", "transferTax": "0%", "maxTransaction": "None", "liquidityStatus": "Locked"
      },
      "ownership": {
        "type": "Single Owner", "isRenounced": false, "hasMultisig": true, "hasTimelock": false
      }
    }
  `;

  const ai = getAI();
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskScore: { type: Type.NUMBER },
          riskLevel: { type: Type.STRING },
          summary: { type: Type.STRING },
          contractType: { type: Type.STRING },
          verificationStatus: { type: Type.STRING },
          deploymentDate: { type: Type.STRING },
          transactionCount: { type: Type.NUMBER },
          findings: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.NUMBER },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                severity: { type: Type.STRING },
                impact: { type: Type.STRING },
                recommendation: { type: Type.STRING }
              }
            }
          },
          tokenomics: {
            type: Type.OBJECT,
            properties: {
              buyFee: { type: Type.STRING },
              sellFee: { type: Type.STRING },
              transferTax: { type: Type.STRING },
              maxTransaction: { type: Type.STRING },
              liquidityStatus: { type: Type.STRING }
            }
          },
          ownership: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              isRenounced: { type: Type.BOOLEAN },
              hasMultisig: { type: Type.BOOLEAN },
              hasTimelock: { type: Type.BOOLEAN }
            }
          }
        },
        required: ["riskScore", "riskLevel", "summary", "findings", "ownership"]
      }
    }
  });

  const result = JSON.parse(response.text || '{}');
  
  return {
    ...result,
    contractAddress: address,
    network,
    timestamp: new Date().toISOString()
  };
}
