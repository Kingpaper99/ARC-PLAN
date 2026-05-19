// components/Footer.tsx
"use client";

import { Zap, Github, Twitter, ExternalLink } from "lucide-react";
import { ARC_CHAIN_INFO } from "@/lib/chains";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-black fill-black" />
              </div>
              <span className="font-bold text-base">
                <span className="text-white">arc</span>
                <span className="text-cyan-400">.</span>
                <span className="text-zinc-400 text-sm font-normal">network</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
              Hệ sinh thái DeFi thế hệ mới trên Arc Testnet — nhanh, an toàn và phi tập trung.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/[0.08] transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/[0.08] transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Network */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Network</h4>
            <ul className="space-y-2.5">
              <li>
                <a href={ARC_CHAIN_INFO.explorerUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors">
                  Block Explorer <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="text-sm text-zinc-600">Chain ID: {ARC_CHAIN_INFO.chainId}</li>
              <li className="text-sm text-zinc-600">Gas: {ARC_CHAIN_INFO.currency}</li>
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Developer</h4>
            <ul className="space-y-2.5">
              {["Documentation", "RPC Endpoint", "Faucet", "GitHub"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © 2024 Arc Network. Built on Arc Testnet (Chain ID: {ARC_CHAIN_INFO.chainId}).
          </p>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20">
            <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
            <span className="text-xs text-orange-300 font-medium">Testnet — Không dùng tài sản thật</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
