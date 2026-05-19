// components/ConnectWalletButton.tsx
"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";
import { Wallet, AlertTriangle, ChevronDown, Copy, LogOut } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useWallet } from "@/hooks/useWallet";
import { cn } from "@/lib/utils";

interface ConnectWalletButtonProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ConnectWalletButton({ className, size = "md" }: ConnectWalletButtonProps) {
  const { shortAddress, isConnected, isWrongNetwork, switchToArc, isSwitching, disconnect, address } = useWallet();
  const [showDropdown, setShowDropdown] = useState(false);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      toast.success("Đã sao chép địa chỉ ví!");
      setShowDropdown(false);
    }
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  // Nếu sai network, hiện nút switch
  if (isConnected && isWrongNetwork) {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={switchToArc}
        disabled={isSwitching}
        className={cn(
          "flex items-center gap-2 rounded-xl font-semibold transition-all",
          "bg-orange-500/20 border border-orange-500/40 text-orange-400",
          "hover:bg-orange-500/30 hover:border-orange-500/60",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          sizeClasses[size],
          className
        )}
      >
        <AlertTriangle className="w-4 h-4" />
        {isSwitching ? "Đang chuyển..." : "Chuyển sang Arc"}
      </motion.button>
    );
  }

  // Nếu đã kết nối, hiện địa chỉ + dropdown
  if (isConnected) {
    return (
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDropdown(!showDropdown)}
          className={cn(
            "flex items-center gap-2 rounded-xl font-semibold transition-all",
            "bg-cyan-500/10 border border-cyan-500/30 text-cyan-300",
            "hover:bg-cyan-500/20 hover:border-cyan-500/50",
            sizeClasses[size],
            className
          )}
        >
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="font-mono">{shortAddress}</span>
          <ChevronDown className={cn("w-4 h-4 transition-transform", showDropdown && "rotate-180")} />
        </motion.button>

        {/* Dropdown menu */}
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0D1117] border border-white/10 shadow-2xl overflow-hidden z-50"
          >
            <button
              onClick={copyAddress}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
            >
              <Copy className="w-4 h-4 text-zinc-500" />
              Sao chép địa chỉ
            </button>
            <div className="h-px bg-white/5" />
            <button
              onClick={() => { disconnect(); setShowDropdown(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Ngắt kết nối
            </button>
          </motion.div>
        )}

        {/* Click outside để đóng */}
        {showDropdown && (
          <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
        )}
      </div>
    );
  }

  // Chưa kết nối — dùng RainbowKit ConnectButton render prop
  return (
    <ConnectButton.Custom>
      {({ openConnectModal }) => (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={openConnectModal}
          className={cn(
            "flex items-center gap-2 rounded-xl font-semibold transition-all",
            "bg-gradient-to-r from-cyan-500 to-blue-500 text-black",
            "hover:from-cyan-400 hover:to-blue-400 shadow-lg shadow-cyan-500/20",
            sizeClasses[size],
            className
          )}
        >
          <Wallet className="w-4 h-4" />
          Kết nối ví
        </motion.button>
      )}
    </ConnectButton.Custom>
  );
}
