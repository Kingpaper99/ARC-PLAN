// app/page.tsx
"use client";

import { HeroSection } from "@/components/HeroSection";
import { Dashboard } from "@/components/Dashboard";
import { ProtocolSection } from "@/components/ProtocolSection";

export default function HomePage() {
  return (
    <>
      {/* Hero — ẩn khi đã kết nối */}
      <HeroSection />

      {/* Dashboard — luôn hiện, có trạng thái riêng */}
      <Dashboard />

      {/* Protocol — thông tin kỹ thuật & roadmap */}
      <ProtocolSection />
    </>
  );
}
