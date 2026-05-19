// lib/wagmi.ts
// Cấu hình wagmi với RainbowKit — chỉ hỗ trợ Arc Testnet
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { metaMaskWallet, rabbyWallet, coinbaseWallet } from "@rainbow-me/rainbowkit/wallets";
import { arcTestnet } from "./chains";

export const wagmiConfig = getDefaultConfig({
  appName: "Arc dApp",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "arc-dapp-testnet",
  chains: [arcTestnet],
  wallets: [
    {
      groupName: "Recommended",
      wallets: [metaMaskWallet, rabbyWallet, coinbaseWallet],
    },
  ],
  ssr: true, // Next.js App Router cần SSR: true
});
