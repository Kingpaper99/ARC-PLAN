// components/StatsCards.tsx
"use client";

import { motion } from "framer-motion";
import { Activity, Blocks, Fuel, TrendingUp } from "lucide-react";

const STATS = [
  {
    icon: Blocks,
    label: "Block mới nhất",
    value: "1,284,391",
    change: "+12",
    changeLabel: "blocks/phút",
    color: "cyan",
  },
  {
    icon: Fuel,
    label: "Giá gas",
    value: "0.001",
    change: "USDC",
    changeLabel: "mỗi tx",
    color: "blue",
  },
  {
    icon: Activity,
    label: "TPS hiện tại",
    value: "1,200",
    change: "+8%",
    changeLabel: "so với hôm qua",
    color: "indigo",
  },
  {
    icon: TrendingUp,
    label: "Tổng giao dịch",
    value: "48.2M",
    change: "+2.1K",
    changeLabel: "trong 24h",
    color: "violet",
  },
];

const colorMap = {
  cyan: {
    icon: "text-cyan-400",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    change: "text-cyan-400",
  },
  blue: {
    icon: "text-blue-400",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    change: "text-blue-400",
  },
  indigo: {
    icon: "text-indigo-400",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    change: "text-indigo-400",
  },
  violet: {
    icon: "text-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    change: "text-violet-400",
  },
};

export function StatsCards() {
  return (
    <>
      {STATS.map((stat, i) => {
        const colors = colorMap[stat.color as keyof typeof colorMap];
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl bg-[#0D1117]/80 border border-white/[0.06] p-5 hover:border-white/[0.12] transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${colors.iconBg}`}>
                <Icon className={`w-4 h-4 ${colors.icon}`} />
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-white/[0.04] ${colors.change}`}>
                {stat.change}
              </span>
            </div>

            <p className="text-2xl font-black text-white mb-1">{stat.value}</p>
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="text-xs text-zinc-600 mt-0.5">{stat.changeLabel}</p>
          </motion.div>
        );
      })}
    </>
  );
}
