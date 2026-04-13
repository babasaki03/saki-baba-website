import type { Metadata, Viewport } from "next";
import { Inter_Tight, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* フォント設定 */
/* 英字フォント: Inter Tight（詰まった太字ゴシック） */
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  weight: ["400", "500", "700", "900"],
  display: "swap",
});


const siteUrl =
  process.env.SITE_URL || "https://saki-baba-website.vercel.app";

/* SEO: メタデータ */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "馬場早希 | AI & IT Strategist - AIシステム開発・Web制作",
    template: "%s | 馬場早希 - AI & IT Strategist",
  },
  description:
    "AIシステム開発・Claude Code講座・Webシステム構築・サイト制作・ECサイト運営・ブランディング。AIとITの力でビジネスの可能性を広げるフリーランスストラテジスト。",
  keywords: [
    "AIシステム開発",
    "Claude Code",
    "Webシステム構築",
    "Webサイト作成",
    "ECサイト運営",
    "ブランディング",
    "フリーランス",
    "IT戦略",
    "馬場早希",
  ],
  authors: [{ name: "馬場早希", url: siteUrl }],
  creator: "馬場早希",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "馬場早希 | AI & IT Strategist",
    title: "馬場早希 | AI & IT Strategist - AIシステム開発・Web制作",
    description:
      "AIシステム開発・Claude Code講座・Webシステム構築・サイト制作・ECサイト運営・ブランディング。",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "馬場早希 - AI & IT Strategist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "馬場早希 | AI & IT Strategist",
    description:
      "AIシステム開発・Claude Code講座・Webシステム構築・サイト制作・ECサイト運営・ブランディング。",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#8FB8A1",
  width: "device-width",
  initialScale: 1,
};

/* JSON-LD構造化データ */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "馬場早希 - AI & IT Strategist",
  description:
    "AIシステム開発・Claude Code講座・Webシステム構築・サイト制作・ECサイト運営・ブランディング",
  url: siteUrl,
  founder: {
    "@type": "Person",
    name: "馬場早希",
    jobTitle: "AI & IT Strategist",
  },
  serviceType: [
    "AIシステム開発",
    "Claude Code講座",
    "Webシステム構築相談",
    "Webサイト作成",
    "ECサイト運営",
    "ブランディング",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${interTight.variable} ${notoSansJP.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
