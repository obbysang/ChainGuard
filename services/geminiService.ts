
import { SecurityReport } from "../types";

export async function analyzeContract(address: string, network: string, sourceCode?: string): Promise<SecurityReport> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ address, network, sourceCode }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Failed to analyze contract' }));
    throw new Error(errorData.error || 'An unknown error occurred');
  }

  const report: SecurityReport = await response.json();
  return report;
}
