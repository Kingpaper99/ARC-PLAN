// hooks/useWallet.ts
"use client";

import { useAccount, useBalance, useChainId, useSwitchChain, useDisconnect } from "wagmi";
import { arcTestnet, ARC_CHAIN_INFO } from "@/lib/chains";
import { formatBalance, shortenAddress } from "@/lib/utils";

export function useWallet() {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const { disconnect } = useDisconnect();

  // Lấy số dư native token (USDC trên Arc)
  const { data: balanceData, isLoading: isBalanceLoading } = useBalance({
    address,
    query: { enabled: isConnected },
  });

  const isOnArcTestnet = chainId === arcTestnet.id;
  const isWrongNetwork = isConnected && !isOnArcTestnet;

  // Tự động yêu cầu chuyển sang Arc Testnet
  const switchToArc = () => {
    switchChain({ chainId: arcTestnet.id });
  };

  const formattedBalance = balanceData
    ? `${parseFloat(balanceData.formatted).toFixed(4)} ${balanceData.symbol}`
    : "0.0000 USDC";

  const shortAddress = address ? shortenAddress(address) : "";

  return {
    address,
    shortAddress,
    isConnected,
    isConnecting,
    isDisconnected,
    isOnArcTestnet,
    isWrongNetwork,
    isSwitching,
    chainId,
    chainName: isOnArcTestnet ? ARC_CHAIN_INFO.name : `Chain #${chainId}`,
    balance: formattedBalance,
    rawBalance: balanceData,
    isBalanceLoading,
    switchToArc,
    disconnect,
  };
}
