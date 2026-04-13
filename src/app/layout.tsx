import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* フォント設定: Inter（英語）+ Noto Sans JP（日本語） */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saki Baba | AI & IT Strategist",
  description:
    "AIシステム開発・Claude Code講座・Webシステム構築・サイト制作・ECサイト運営・ブランディングのご相談はお気軽に。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJP.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        {/* メインコンテンツ */}
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
