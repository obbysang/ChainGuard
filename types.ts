
export enum RiskLevel {
  SAFE = 'SAFE',
  CAUTION = 'CAUTION',
  DANGEROUS = 'DANGEROUS'
}

export interface SecurityFinding {
  id: number;
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  impact: string;
  recommendation: string;
}

export interface SecurityReport {
  contractAddress: string;
  network: string;
  riskScore: number; // 0-100: Higher is worse
  riskLevel: RiskLevel;
  summary: string;
  contractType: string; // e.g., ERC-20, Proxy, NFT
  verificationStatus: string;
  deploymentDate: string;
  transactionCount: number;
  findings: SecurityFinding[];
  tokenomics?: {
    buyFee: string;
    sellFee: string;
    transferTax: string;
    maxTransaction: string;
    liquidityStatus: string;
  };
  ownership: {
    type: string;
    isRenounced: boolean;
    hasMultisig: boolean;
    hasTimelock: boolean;
  };
  timestamp: string;
}

export type Network = {
  id: string;
  name: string;
  icon: string;
  explorer: string;
  nativeCurrency: string;
};

export const NETWORKS: Network[] = [
  { id: 'eth', name: 'Ethereum', icon: '⟠', explorer: 'https://etherscan.io', nativeCurrency: 'ETH' },
  { id: 'polygon', name: 'Polygon', icon: '🟣', explorer: 'https://polygonscan.com', nativeCurrency: 'POL' },
  { id: 'arbitrum', name: 'Arbitrum', icon: '🔵', explorer: 'https://arbiscan.io', nativeCurrency: 'ETH' },
  { id: 'base', name: 'Base', icon: '🔵', explorer: 'https://basescan.org', nativeCurrency: 'ETH' },
  { id: 'optimism', name: 'Optimism', icon: '🔴', explorer: 'https://optimistic.etherscan.io', nativeCurrency: 'ETH' },
  { id: 'bsc', name: 'BNB Chain', icon: '🟡', explorer: 'https://bscscan.com', nativeCurrency: 'BNB' },
];
