// components/NetworkBadge.tsx
"use client";

import { motion } from "framer-motion";
import { Wifi, WifiOff, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWallet } from "@/hooks/useWallet";

interface NetworkBadgeProps {
  className?: string;
  showLabel?: boolean;
}

export function NetworkBadge({ className, showLabel = true }: NetworkBadgeProps) {
  const { isConnected, isOnArcTestnet, isWrongNetwork, chainName } = useWallet();

  if (!isConnected) {
    return (
      <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10", className)}>
        <WifiOff className="w-3.5 h-3.5 text-zinc-500" />
        {showLabel && <span className="text-xs text-zinc-500 font-medium">Not Connected</span>}
      </div>
    );
  }

  if (isWrongNetwork) {
    return (
      <motion.div
        animate={{ opacity: [1, 0.6, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30",
          className
        )}
      >
        <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
        {showLabel && (
          <span className="text-xs text-orange-400 font-medium">Wrong Network</span>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30",
        className
      )}
    >
      {/* Dot sống động */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
      </span>
      {showLabel && (
        <span className="text-xs text-cyan-400 font-medium">{chainName}</span>
      )}
    </motion.div>
  );
}
