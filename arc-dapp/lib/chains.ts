// lib/chains.ts
// Arc Testnet Configuration — chỉnh sửa tại đây nếu thông số thay đổi
import { defineChain } from "viem";

export const arcTestnet = defineChain({
  id: 5042002,
  name: "Arc Testnet",
  nativeCurrency: {
    decimals: 6, // USDC dùng 6 decimals
    name: "USD Coin",
    symbol: "USDC",
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_ARC_RPC_URL || "http://rpc.testnet.arc.network"],
    },
    public: {
      http: [process.env.NEXT_PUBLIC_ARC_RPC_URL || "http://rpc.testnet.arc.network"],
    },
  },
  blockExplorers: {
    default: {
      name: "Arc Explorer",
      url: process.env.NEXT_PUBLIC_ARC_EXPLORER_URL || "https://explorer.testnet.arc.network",
    },
  },
  testnet: true,
});

export const SUPPORTED_CHAINS = [arcTestnet] as const;
export const DEFAULT_CHAIN = arcTestnet;

// Thông tin hiển thị UI
export const ARC_CHAIN_INFO = {
  chainId: 5042002,
  name: "Arc Testnet",
  shortName: "ARC",
  currency: "USDC",
  rpcUrl: "http://rpc.testnet.arc.network",
  explorerUrl: "https://explorer.testnet.arc.network",
  logoUrl: "/arc-logo.svg",
};
