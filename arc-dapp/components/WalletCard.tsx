// components/WalletCard.tsx
"use client";

import { motion } from "framer-motion";
import { Copy, ExternalLink, TrendingUp, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { useWallet } from "@/hooks/useWallet";
import { NetworkBadge } from "./NetworkBadge";
import { ARC_CHAIN_INFO } from "@/lib/chains";
import { cn } from "@/lib/utils";

export function WalletCard() {
  const { address, shortAddress, balance, isBalanceLoading, isOnArcTestnet } = useWallet();

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      toast.success("Đã sao chép địa chỉ ví!");
    }
  };

  const openExplorer = () => {
    if (address) {
      window.open(`${ARC_CHAIN_INFO.explorerUrl}/address/${address}`, "_blank");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-950/60 via-blue-950/40 to-[#0D1117] border border-cyan-500/20 p-6 col-span-2"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      {/* Header */}
      <div className="relative flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Ví của bạn</p>
            <p className="text-sm text-zinc-300 font-mono">{shortAddress}</p>
          </div>
        </div>
        <NetworkBadge />
      </div>

      {/* Balance */}
      <div className="relative mb-6">
        <p className="text-xs text-zinc-500 mb-1">Số dư</p>
        {isBalanceLoading ? (
          <div className="h-10 w-40 bg-white/5 rounded-lg animate-pulse" />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-end gap-2"
          >
            <span className="text-4xl font-black text-white tracking-tight">{balance}</span>
          </motion.div>
        )}
      </div>

      {/* Network info */}
      <div className="relative grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.06]">
          <p className="text-xs text-zinc-500 mb-1">Chain ID</p>
          <p className="text-sm font-bold text-white">{ARC_CHAIN_INFO.chainId}</p>
        </div>
        <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.06]">
          <p className="text-xs text-zinc-500 mb-1">Gas Token</p>
          <p className="text-sm font-bold text-cyan-400">{ARC_CHAIN_INFO.currency}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="relative flex gap-2">
        <button
          onClick={copyAddress}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all"
        >
          <Copy className="w-4 h-4" />
          Sao chép
        </button>
        <button
          onClick={openExplorer}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          Explorer
        </button>
      </div>

      {/* Testnet warning badge */}
      <div className="relative mt-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
        <TrendingUp className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
        <p className="text-xs text-orange-300">
          Đây là <span className="font-semibold">Testnet</span> — token không có giá trị thực tế
        </p>
      </div>
    </motion.div>
  );
}
