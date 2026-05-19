// components/TransactionList.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownLeft, RefreshCw, FileCode, ExternalLink, Clock } from "lucide-react";
import { useTransactions, type Transaction } from "@/hooks/useTransactions";
import { formatTimeAgo, shortenAddress } from "@/lib/utils";
import { ARC_CHAIN_INFO } from "@/lib/chains";
import { cn } from "@/lib/utils";

const TX_TYPE_CONFIG = {
  send: {
    icon: ArrowUpRight,
    label: "Gửi",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    amountColor: "text-red-400",
    prefix: "-",
  },
  receive: {
    icon: ArrowDownLeft,
    label: "Nhận",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    amountColor: "text-emerald-400",
    prefix: "+",
  },
  swap: {
    icon: RefreshCw,
    label: "Swap",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    amountColor: "text-blue-400",
    prefix: "~",
  },
  contract: {
    icon: FileCode,
    label: "Contract",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    amountColor: "text-purple-400",
    prefix: "",
  },
};

const STATUS_CONFIG = {
  success: { label: "Thành công", className: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" },
  pending: { label: "Đang xử lý", className: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" },
  failed: { label: "Thất bại", className: "bg-red-500/10 text-red-400 border border-red-500/20" },
};

function TxRow({ tx, index }: { tx: Transaction; index: number }) {
  const config = TX_TYPE_CONFIG[tx.type];
  const status = STATUS_CONFIG[tx.status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/[0.03] transition-colors group"
    >
      {/* Icon */}
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border", config.bg, config.border)}>
        <Icon className={cn("w-4 h-4", config.color)} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-white">{config.label}</span>
          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", status.className)}>
            {status.label}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-zinc-500">
          <Clock className="w-3 h-3" />
          {formatTimeAgo(tx.timestamp)}
          <span className="mx-1">·</span>
          <span className="font-mono">{shortenAddress(tx.hash, 4)}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <div className={cn("text-sm font-bold", config.amountColor)}>
          {config.prefix}{tx.amount} {tx.symbol}
        </div>
        <div className="text-xs text-zinc-500">Gas: {tx.gasUsed} USDC</div>
      </div>

      {/* Explorer link */}
      <a
        href={`${ARC_CHAIN_INFO.explorerUrl}/tx/${tx.hash}`}
        target="_blank"
        rel="noopener noreferrer"
        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
      >
        <ExternalLink className="w-4 h-4 text-zinc-500 hover:text-cyan-400 transition-colors" />
      </a>
    </motion.div>
  );
}

export function TransactionList() {
  const { transactions } = useTransactions();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl bg-[#0D1117]/80 border border-white/[0.06] p-6 col-span-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-white">Lịch sử giao dịch</h3>
        <span className="text-xs text-zinc-500 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08]">
          {transactions.length} giao dịch
        </span>
      </div>

      {/* List */}
      <div className="divide-y divide-white/[0.04]">
        {transactions.length === 0 ? (
          <div className="py-12 text-center">
            <FileCode className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-500 text-sm">Chưa có giao dịch nào</p>
          </div>
        ) : (
          transactions.map((tx, i) => <TxRow key={tx.hash} tx={tx} index={i} />)
        )}
      </div>
    </motion.div>
  );
}
