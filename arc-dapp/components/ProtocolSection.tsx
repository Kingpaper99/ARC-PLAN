// components/ProtocolSection.tsx
"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  Globe,
  Layers,
  ArrowRight,
  Code2,
  GitBranch,
  Lock,
  Cpu,
  Database,
  Network,
  ChevronRight,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const CORE_FEATURES = [
  {
    icon: Zap,
    title: "Sub-second Finality",
    description:
      "Arc sử dụng cơ chế đồng thuận BFT tối ưu, đạt finality trong vòng dưới 1 giây — nhanh hơn 100× so với Ethereum L1.",
    color: "cyan",
    stat: "<1s",
    statLabel: "Block time",
  },
  {
    icon: Shield,
    title: "Bảo mật cấp Enterprise",
    description:
      "Kiến trúc multi-sig và zkProof tích hợp sẵn. Mọi giao dịch đều được xác minh hai lớp trước khi finalize.",
    color: "blue",
    stat: "256-bit",
    statLabel: "Encryption",
  },
  {
    icon: Globe,
    title: "Cross-chain Interop",
    description:
      "Bridge native tới Ethereum, BSC và Polygon. Tài sản di chuyển liền mạch qua các mạng mà không cần wrapped token.",
    color: "indigo",
    stat: "5+",
    statLabel: "Chains",
  },
  {
    icon: Layers,
    title: "EVM Compatible",
    description:
      "100% tương thích EVM. Deploy Solidity contract trên Arc Testnet ngay lập tức, không cần sửa code.",
    color: "violet",
    stat: "100%",
    statLabel: "EVM compat",
  },
];

const TECH_STACK = [
  {
    icon: Cpu,
    title: "Consensus Layer",
    items: ["Tendermint BFT", "Validator set: 100 nodes", "Epoch: 100 blocks"],
  },
  {
    icon: Database,
    title: "Execution Layer",
    items: ["EVM Runtime (Geth fork)", "Parallel tx execution", "State trie: Merkle Patricia"],
  },
  {
    icon: Network,
    title: "Settlement Layer",
    items: ["Optimistic rollup bridge", "7-day challenge window", "Fraud proof system"],
  },
  {
    icon: Lock,
    title: "Security Layer",
    items: ["zkSNARK validity proofs", "Slashing conditions", "Emergency shutdown"],
  },
];

const ROADMAP = [
  {
    phase: "Q1 2025",
    title: "Testnet Alpha",
    desc: "Ra mắt testnet nội bộ, onboard 10 validator đầu tiên",
    done: true,
  },
  {
    phase: "Q2 2025",
    title: "Public Testnet",
    desc: "Mở testnet công khai, faucet USDC, block explorer",
    done: true,
  },
  {
    phase: "Q3 2025",
    title: "DeFi Primitives",
    desc: "AMM, lending protocol và NFT marketplace trên testnet",
    done: true,
  },
  {
    phase: "Q4 2025",
    title: "Audit & Security",
    desc: "Kiểm toán toàn diện bởi Trail of Bits và CertiK",
    done: false,
    active: true,
  },
  {
    phase: "Q1 2026",
    title: "Mainnet Launch",
    desc: "Ra mắt mainnet chính thức với validator set đầy đủ",
    done: false,
  },
  {
    phase: "Q2 2026",
    title: "Ecosystem Growth",
    desc: "Grant program $10M, hackathon series, 50+ dApps",
    done: false,
  },
];

const METRICS = [
  { value: "1,200", label: "TPS tối đa", sub: "đã đo trên testnet" },
  { value: "$0.001", label: "Chi phí giao dịch", sub: "trả bằng USDC" },
  { value: "99.9%", label: "Uptime", sub: "kể từ khi ra mắt" },
  { value: "48.2M", label: "Tổng giao dịch", sub: "trên testnet" },
  { value: "14,200+", label: "Địa chỉ ví", sub: "đã tương tác" },
  { value: "100", label: "Validators", sub: "phân bố toàn cầu" },
];

// ─── Color helpers ────────────────────────────────────────────────────────────

const colorMap = {
  cyan: {
    icon: "text-cyan-400",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    stat: "text-cyan-400",
    glow: "from-cyan-500/20",
  },
  blue: {
    icon: "text-blue-400",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    stat: "text-blue-400",
    glow: "from-blue-500/20",
  },
  indigo: {
    icon: "text-indigo-400",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    stat: "text-indigo-400",
    glow: "from-indigo-500/20",
  },
  violet: {
    icon: "text-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    stat: "text-violet-400",
    glow: "from-violet-500/20",
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mb-2">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl font-black text-white leading-tight">{children}</h2>
  );
}

// Core feature card
function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof CORE_FEATURES)[number];
  index: number;
}) {
  const colors = colorMap[feature.color as keyof typeof colorMap];
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl bg-[#0D1117]/80 border border-white/[0.06] p-6 hover:border-white/[0.12] transition-all overflow-hidden"
    >
      {/* Background glow on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${colors.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`}
      />

      <div className="relative">
        {/* Icon + stat row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center border ${colors.iconBg}`}
          >
            <Icon className={`w-5 h-5 ${colors.icon}`} />
          </div>
          <div className="text-right">
            <div className={`text-2xl font-black ${colors.stat}`}>{feature.stat}</div>
            <div className="text-xs text-zinc-500">{feature.statLabel}</div>
          </div>
        </div>

        <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
        <p className="text-sm text-zinc-500 leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  );
}

// Tech stack card
function TechCard({
  item,
  index,
}: {
  item: (typeof TECH_STACK)[number];
  index: number;
}) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 hover:border-white/[0.10] transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
          <Icon className="w-4 h-4 text-cyan-400" />
        </div>
        <h4 className="text-sm font-bold text-white">{item.title}</h4>
      </div>
      <ul className="space-y-2">
        {item.items.map((line) => (
          <li key={line} className="flex items-center gap-2 text-xs text-zinc-400">
            <ChevronRight className="w-3 h-3 text-cyan-500/60 flex-shrink-0" />
            {line}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// Roadmap row
function RoadmapRow({
  item,
  index,
}: {
  item: (typeof ROADMAP)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="flex gap-5"
    >
      {/* Timeline dot */}
      <div className="flex flex-col items-center">
        <div
          className={`w-3 h-3 rounded-full border-2 mt-1 flex-shrink-0 ${
            item.done
              ? "bg-cyan-400 border-cyan-400"
              : item.active
              ? "bg-transparent border-cyan-400 animate-pulse"
              : "bg-transparent border-zinc-700"
          }`}
        />
        {index < ROADMAP.length - 1 && (
          <div className={`w-px flex-1 mt-1 ${item.done ? "bg-cyan-500/40" : "bg-zinc-800"}`} />
        )}
      </div>

      {/* Content */}
      <div className="pb-6">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
              item.done
                ? "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
                : item.active
                ? "text-yellow-400 bg-yellow-500/10 border-yellow-500/20"
                : "text-zinc-500 bg-white/[0.03] border-white/[0.06]"
            }`}
          >
            {item.phase}
          </span>
          {item.active && (
            <span className="text-xs text-yellow-400 font-medium">← Hiện tại</span>
          )}
        </div>
        <h4
          className={`text-sm font-bold mb-0.5 ${
            item.done || item.active ? "text-white" : "text-zinc-500"
          }`}
        >
          {item.title}
        </h4>
        <p className={`text-xs leading-relaxed ${item.done || item.active ? "text-zinc-400" : "text-zinc-600"}`}>
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function ProtocolSection() {
  return (
    <section id="protocol" className="relative py-32 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* ── 1. Header ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <SectionLabel>Arc Protocol</SectionLabel>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeading>
            Hạ tầng blockchain{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              thế hệ mới
            </span>
          </SectionHeading>
          <a
            href="https://docs.arc.network"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors flex-shrink-0"
          >
            <Code2 className="w-4 h-4" />
            Đọc tài liệu kỹ thuật
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>

      {/* ── 2. Core features grid ────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {CORE_FEATURES.map((f, i) => (
          <FeatureCard key={f.title} feature={f} index={i} />
        ))}
      </div>

      {/* ── 3. Network metrics ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl bg-gradient-to-br from-cyan-950/40 via-[#0D1117] to-blue-950/30 border border-cyan-500/15 p-8 mb-20 overflow-hidden relative"
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="mb-8">
            <SectionLabel>Live metrics</SectionLabel>
            <SectionHeading>Hiệu suất mạng Arc Testnet</SectionHeading>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="text-2xl font-black text-white mb-1">{m.value}</div>
                <div className="text-xs font-medium text-zinc-300 mb-0.5">{m.label}</div>
                <div className="text-xs text-zinc-600">{m.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── 4. Tech stack + Roadmap ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Tech stack */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <SectionLabel>Architecture</SectionLabel>
            <div className="flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-cyan-400" />
              <SectionHeading>Tech Stack</SectionHeading>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECH_STACK.map((item, i) => (
              <TechCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <SectionLabel>Development</SectionLabel>
            <SectionHeading>Lộ trình phát triển</SectionHeading>
          </motion.div>
          <div>
            {ROADMAP.map((item, i) => (
              <RoadmapRow key={item.phase} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. CTA banner ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-indigo-950/40 p-8 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDAsMjI5LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        <div className="relative">
          <p className="text-xs text-cyan-400 font-medium uppercase tracking-widest mb-3">
            Build on Arc
          </p>
          <h3 className="text-2xl font-black text-white mb-3">
            Sẵn sàng deploy dApp đầu tiên?
          </h3>
          <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6">
            Nhận USDC testnet miễn phí và bắt đầu xây dựng trên Arc Testnet ngay hôm nay.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://faucet.arc.network"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold transition-colors"
            >
              <Zap className="w-4 h-4" />
              Lấy USDC testnet
            </a>
            <a
              href="https://docs.arc.network"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] text-sm text-zinc-300 hover:text-white transition-all"
            >
              <Code2 className="w-4 h-4" />
              Xem tài liệu
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
