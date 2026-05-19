// components/Navbar.tsx
"use client";

import { motion } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";
import { useState } from "react";
import { ConnectWalletButton } from "./ConnectWalletButton";
import { NetworkBadge } from "./NetworkBadge";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Protocol", href: "#protocol" },
  { label: "Docs", href: "https://docs.arc.network", external: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-[#060B14]/80 backdrop-blur-xl border-b border-white/5" />

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-shadow">
            <Zap className="w-4 h-4 text-black fill-black" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-white">arc</span>
            <span className="text-cyan-400">.</span>
            <span className="text-zinc-400 text-sm font-normal">network</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side: network badge + connect */}
        <div className="hidden md:flex items-center gap-3">
          <NetworkBadge />
          <ConnectWalletButton size="sm" />
        </div>

        {/* Mobile: menu toggle */}
        <button
          className="md:hidden text-zinc-400 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="relative md:hidden bg-[#060B14]/95 backdrop-blur-xl border-b border-white/5 px-4 pb-4"
        >
          <div className="flex flex-col gap-3 pt-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white py-2 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <NetworkBadge />
              <ConnectWalletButton size="sm" />
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
