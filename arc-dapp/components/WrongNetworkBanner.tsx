// components/WrongNetworkBanner.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";

export function WrongNetworkBanner() {
  const { isWrongNetwork, switchToArc, isSwitching } = useWallet();

  return (
    <AnimatePresence>
      {isWrongNetwork && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="fixed top-16 left-0 right-0 z-40"
        >
          <div className="bg-orange-500/20 border-b border-orange-500/30 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <p className="text-sm text-orange-300">
                  Bạn đang kết nối sai mạng. Ứng dụng này chỉ hoạt động trên{" "}
                  <span className="font-bold text-orange-200">Arc Testnet</span>.
                </p>
              </div>
              <button
                onClick={switchToArc}
                disabled={isSwitching}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-sm font-bold transition-colors disabled:opacity-50"
              >
                {isSwitching ? "Đang chuyển..." : "Chuyển ngay"}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
