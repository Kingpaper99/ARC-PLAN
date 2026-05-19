// components/Dashboard.tsx
"use client";

import { motion } from "framer-motion";
import { WalletCard } from "./WalletCard";
import { StatsCards } from "./StatsCards";
import { TransactionList } from "./TransactionList";
import { useWallet } from "@/hooks/useWallet";
import { NetworkBadge } from "./NetworkBadge";
import { ConnectWalletButton } from "./ConnectWalletButton";
import {
  Zap,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  ExternalLink,
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";

// ─── Disconnected state ───────────────────────────────────────────────────────

function DisconnectedState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center mb-6"
      >
        <Zap className="w-9 h-9 text-cyan-400" />
      </motion.div>
      <h3 className="text-xl font-bold text-white mb-2">Kết nối ví để bắt đầu</h3>
      <p className="text-zinc-500 text-sm mb-6 max-w-xs">
        Kết nối ví MetaMask của bạn để xem dashboard và quản lý tài sản trên Arc Testnet
      </p>
      <ConnectWalletButton size="md" />
    </div>
  );
}

// ─── Quick Actions ────────────────────────────────────────────────────────────

const QUICK_ACTIONS = [
  {
    icon: ArrowUpRight,
    label: "Gửi",
    desc: "Transfer token",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20 hover:border-red-500/40",
  },
  {
    icon: ArrowDownLeft,
    label: "Nhận",
    desc: "Receive token",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    icon: RefreshCw,
    label: "Swap",
    desc: "Exchange token",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40",
  },
  {
    icon: ExternalLink,
    label: "Explorer",
    desc: "Xem on-chain",
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20 hover:border-violet-500/40",
  },
];

function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="rounded-2xl bg-[#0D1117]/80 border border-white/[0.06] p-5"
    >
      <h3 className="text-sm font-bold text-white mb-4">Thao tác nhanh</h3>
      <div className="grid grid-cols-4 gap-2">
        {QUICK_ACTIONS.map(({ icon: Icon, label, desc, color, bg }) => (
          <button
            key={label}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${bg}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bg.split(" ")[0]}`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <span className="text-xs font-semibold text-white">{label}</span>
            <span className="text-[10px] text-zinc-600 hidden sm:block">{desc}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Network Health ───────────────────────────────────────────────────────────

const HEALTH_ITEMS = [
  { label: "RPC Node", status: "online", latency: "12ms" },
  { label: "Block Producer", status: "online", latency: "—" },
  { label: "Bridge Relay", status: "online", latency: "340ms" },
  { label: "Indexer API", status: "degraded", latency: "1.2s" },
];

function NetworkHealth() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="rounded-2xl bg-[#0D1117]/80 border border-white/[0.06] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white">Trạng thái mạng</h3>
        <span className="flex items-center gap-1.5 text-xs text-emerald-400">
          <Activity className="w-3 h-3" />
          Hoạt động tốt
        </span>
      </div>
      <div className="space-y-2.5">
        {HEALTH_ITEMS.map(({ label, status, latency }) => (
          <div key={label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {status === "online" ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              ) : status === "degraded" ? (
                <AlertCircle className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
              )}
              <span className="text-xs text-zinc-400">{label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-zinc-600">{latency}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                  status === "online"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : status === "degraded"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                {status === "online" ? "OK" : status === "degraded" ? "Chậm" : "Lỗi"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function Dashboard() {
  const { isConnected, isWrongNetwork } = useWallet();

  return (
    <section id="dashboard" className="relative py-32 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mb-2">
              Arc Ecosystem
            </p>
            <h2 className="text-3xl font-black text-white">Dashboard</h2>
          </div>
          {isConnected && !isWrongNetwork && <NetworkBadge />}
        </div>
      </motion.div>

      {!isConnected ? (
        <DisconnectedState />
      ) : isWrongNetwork ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Sai mạng!</h3>
          <p className="text-zinc-400 text-sm mb-4">
            Vui lòng chuyển sang Arc Testnet để sử dụng dashboard
          </p>
          <ConnectWalletButton />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCards />
          </div>

          {/* Main grid: Left (Wallet + QuickActions + Health) | Right (Transactions) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 flex flex-col gap-4">
              <WalletCard />
              <QuickActions />
              <NetworkHealth />
            </div>
            <div className="lg:col-span-2">
              <TransactionList />
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
