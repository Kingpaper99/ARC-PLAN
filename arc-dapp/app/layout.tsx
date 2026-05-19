// app/layout.tsx
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/providers";
import { Navbar } from "@/components/Navbar";
import { WrongNetworkBanner } from "@/components/WrongNetworkBanner";
import { Footer } from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arc Network — DeFi on Arc Testnet",
  description: "Hệ sinh thái DeFi thế hệ mới trên Arc Testnet. Kết nối ví, quản lý tài sản và khám phá giao thức Arc.",
  keywords: ["Arc", "DeFi", "Web3", "Testnet", "Blockchain"],
  themeColor: "#060B14",
  openGraph: {
    title: "Arc Network dApp",
    description: "Decentralized Finance on Arc Testnet",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="dark">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[#060B14] text-white antialiased`}>
        <Providers>
          <Navbar />
          <WrongNetworkBanner />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
