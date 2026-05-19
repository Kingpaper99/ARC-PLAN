# 🌐 Arc Network dApp

Giao diện Web3 hiện đại cho hệ sinh thái **Arc Testnet** — được xây dựng với Next.js 15, wagmi, RainbowKit và Framer Motion.

---

## ✨ Tính năng

- 🔗 **Wallet Connection** — MetaMask, Rabby, Coinbase qua RainbowKit
- 🌐 **Arc Testnet Only** — Tự động yêu cầu chuyển mạng nếu sai chain
- 💰 **Dashboard** — Số dư, địa chỉ, thông tin chain realtime
- 📊 **Stats** — Block, TPS, gas price của Arc Network
- 📋 **Transaction History** — Lịch sử giao dịch với trạng thái
- 🎨 **Modern UI** — Dark mode, glassmorphism, animated gradients
- 📱 **Responsive** — Tương thích mobile/tablet/desktop

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS v3 |
| Web3 | wagmi v2 + viem v2 |
| Wallet UI | RainbowKit v2 |
| Animations | Framer Motion v11 |
| State | TanStack Query v5 |
| Notifications | react-hot-toast |

---

## 🔗 Arc Testnet Info

| Property | Value |
|----------|-------|
| Chain ID | `5042002` |
| Network Name | `Arc Testnet` |
| RPC URL | `http://rpc.testnet.arc.network` |
| Gas Token | `USDC` |
| Block Explorer | `https://explorer.testnet.arc.network` |

---

## 📁 Project Structure

```
arc-dapp/
├── app/
│   ├── globals.css          # Global styles + animations
│   ├── layout.tsx           # Root layout với Providers
│   └── page.tsx             # Trang chính
├── components/
│   ├── ConnectWalletButton.tsx  # Nút kết nối ví
│   ├── Dashboard.tsx            # Dashboard chính
│   ├── Footer.tsx               # Footer
│   ├── HeroSection.tsx          # Hero page
│   ├── Navbar.tsx               # Navigation bar
│   ├── NetworkBadge.tsx         # Badge trạng thái mạng
│   ├── StatsCards.tsx           # Thẻ thống kê network
│   ├── TransactionList.tsx      # Danh sách giao dịch
│   ├── WalletCard.tsx           # Thẻ thông tin ví
│   └── WrongNetworkBanner.tsx   # Banner cảnh báo sai mạng
├── hooks/
│   ├── useWallet.ts         # Hook quản lý ví
│   └── useTransactions.ts   # Hook lịch sử giao dịch
├── lib/
│   ├── chains.ts            # Cấu hình Arc Testnet chain
│   ├── utils.ts             # Utility functions
│   └── wagmi.ts             # Wagmi config
├── providers/
│   └── index.tsx            # Providers wrapper
├── .env.example             # Template biến môi trường
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Cài đặt & Chạy Local

### Yêu cầu hệ thống
- **Node.js** >= 18.17.0
- **npm** >= 9 hoặc **yarn** >= 1.22 hoặc **pnpm** >= 8

### Bước 1: Clone & cài dependencies

```bash
# Clone hoặc tải source code
cd arc-dapp

# Cài packages
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### Bước 2: Cấu hình biến môi trường

```bash
# Sao chép template
cp .env.example .env.local

# Mở và chỉnh sửa .env.local
nano .env.local   # hoặc dùng editor yêu thích
```

Điền các giá trị sau vào `.env.local`:

```env
NEXT_PUBLIC_ARC_RPC_URL=http://rpc.testnet.arc.network
NEXT_PUBLIC_ARC_CHAIN_ID=5042002
NEXT_PUBLIC_ARC_EXPLORER_URL=https://explorer.testnet.arc.network

# Lấy tại https://cloud.walletconnect.com (bắt buộc cho WalletConnect)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

> **Lấy WalletConnect Project ID:**
> 1. Vào https://cloud.walletconnect.com
> 2. Đăng ký / đăng nhập
> 3. Tạo project mới → Copy Project ID

### Bước 3: Chạy development server

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

Mở trình duyệt tại: **http://localhost:3000**

### Bước 4: Cài MetaMask & thêm Arc Testnet

1. Cài [MetaMask](https://metamask.io) nếu chưa có
2. Mở MetaMask → Settings → Networks → Add Network
3. Điền thông tin:
   - **Network Name**: Arc Testnet
   - **RPC URL**: `http://rpc.testnet.arc.network`
   - **Chain ID**: `5042002`
   - **Currency Symbol**: `USDC`
   - **Block Explorer**: `https://explorer.testnet.arc.network`
4. Lưu và chuyển sang Arc Testnet

> Hoặc nhấn nút **"Kết nối ví"** trong app — nó sẽ tự động yêu cầu thêm Arc Testnet!

---

## 🏗️ Build Production

```bash
# Build
npm run build

# Chạy production server
npm start
```

---

## ☁️ Deploy lên Vercel

### Cách 1: Vercel CLI (khuyến nghị)

```bash
# Cài Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy production
vercel --prod
```

### Cách 2: GitHub Integration

1. Push code lên GitHub repository
2. Vào [vercel.com](https://vercel.com) → New Project
3. Import repository từ GitHub
4. Cấu hình **Environment Variables**:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_ARC_RPC_URL` | `http://rpc.testnet.arc.network` |
| `NEXT_PUBLIC_ARC_CHAIN_ID` | `5042002` |
| `NEXT_PUBLIC_ARC_EXPLORER_URL` | `https://explorer.testnet.arc.network` |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | `your_project_id` |

5. Click **Deploy** 🚀

### Cách 3: Vercel Dashboard Manual

1. Build locally: `npm run build`
2. Vào Vercel Dashboard → New Project → Upload folder `.next`

---

## 🔧 Tùy chỉnh Arc Testnet Config

Toàn bộ cấu hình chain tập trung tại **`lib/chains.ts`**:

```typescript
export const arcTestnet = defineChain({
  id: 5042002,           // ← Thay đổi chainId tại đây
  name: "Arc Testnet",
  nativeCurrency: {
    symbol: "USDC",      // ← Thay đổi gas token
    decimals: 6,
  },
  rpcUrls: {
    default: {
      http: ["http://rpc.testnet.arc.network"],  // ← Thay đổi RPC
    },
  },
  // ...
});
```

---

## 🐛 Troubleshooting

**Lỗi: "Cannot read properties of undefined (reading 'id')"**
→ Kiểm tra `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` trong `.env.local`

**Lỗi: "WalletConnect: Invalid projectId"**
→ Đăng ký lấy Project ID thật tại https://cloud.walletconnect.com

**MetaMask không chuyển sang Arc Testnet**
→ Thêm thủ công theo hướng dẫn Bước 4 ở trên

**Build lỗi với wagmi/viem**
→ Đảm bảo Node.js >= 18 và chạy `npm install` lại

---

## 📝 License

MIT — Sử dụng tự do cho mục đích testnet và học tập.

---

*Built with ❤️ for Arc Ecosystem*
