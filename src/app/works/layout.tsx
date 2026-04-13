import type { Metadata } from "next";

/* 実績ページのSEOメタデータ */
export const metadata: Metadata = {
  title: "実績紹介",
  description:
    "ブランド開発・自社ブランド制作の実績をご紹介。戦略立案からビジュアルデザインまでワンストップで対応。",
  openGraph: {
    title: "実績紹介 | 馬場早希 - AI & IT Strategist",
    description: "ブランド開発・自社ブランド制作の実績をご紹介。",
  },
};

export default function WorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
