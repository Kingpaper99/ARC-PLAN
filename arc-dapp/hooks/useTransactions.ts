// hooks/useTransactions.ts
"use client";

import { useAccount } from "wagmi";
import { useMemo } from "react";

export type Transaction = {
  hash: string;
  type: "send" | "receive" | "swap" | "contract";
  amount: string;
  symbol: string;
  from: string;
  to: string;
  timestamp: number;
  status: "success" | "pending" | "failed";
  gasUsed: string;
};

// Dữ liệu mẫu — thay bằng API thật khi có block explorer
const MOCK_TRANSACTIONS: Transaction[] = [
  {
    hash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    type: "receive",
    amount: "1,250.00",
    symbol: "USDC",
    from: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    to: "0x1234567890123456789012345678901234567890",
    timestamp: Math.floor(Date.now() / 1000) - 300,
    status: "success",
    gasUsed: "0.0021",
  },
  {
    hash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    type: "send",
    amount: "500.00",
    symbol: "USDC",
    from: "0x1234567890123456789012345678901234567890",
    to: "0xDeadBeef00000000000000000000000000000001",
    timestamp: Math.floor(Date.now() / 1000) - 3600,
    status: "success",
    gasUsed: "0.0018",
  },
  {
    hash: "0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321",
    type: "swap",
    amount: "2,000.00",
    symbol: "USDC",
    from: "0x1234567890123456789012345678901234567890",
    to: "0xArcDEX0000000000000000000000000000000001",
    timestamp: Math.floor(Date.now() / 1000) - 86400,
    status: "success",
    gasUsed: "0.0045",
  },
  {
    hash: "0xaabbccddeeff00112233445566778899aabbccddeeff00112233445566778899",
    type: "contract",
    amount: "100.00",
    symbol: "USDC",
    from: "0x1234567890123456789012345678901234567890",
    to: "0xArcProtocol000000000000000000000000001",
    timestamp: Math.floor(Date.now() / 1000) - 172800,
    status: "pending",
    gasUsed: "0.0032",
  },
  {
    hash: "0x99887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa",
    type: "receive",
    amount: "750.50",
    symbol: "USDC",
    from: "0xArcFaucet0000000000000000000000000001",
    to: "0x1234567890123456789012345678901234567890",
    timestamp: Math.floor(Date.now() / 1000) - 259200,
    status: "success",
    gasUsed: "0.0015",
  },
];

export function useTransactions() {
  const { isConnected } = useAccount();

  const transactions = useMemo(() => {
    if (!isConnected) return [];
    return MOCK_TRANSACTIONS;
  }, [isConnected]);

  return { transactions, isLoading: false };
}
