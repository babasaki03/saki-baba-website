import type { Metadata } from "next";

/* 会社概要ページのSEOメタデータ */
export const metadata: Metadata = {
  title: "会社概要",
  description:
    "馬場早希のプロフィール。愛媛県今治市島嶼部を拠点に、Eコマース・ブランディング・フェムテックの経験を活かし、AI・Webシステム開発で中小企業を支援。",
  openGraph: {
    title: "会社概要 | 馬場早希 - AI & IT Strategist",
    description:
      "10年の事業経験を武器に、現場が本当に必要とするシステムを設計する。",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
