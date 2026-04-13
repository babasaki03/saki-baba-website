import type { Metadata } from "next";

/* 会社概要ページのSEOメタデータ */
export const metadata: Metadata = {
  title: "会社概要",
  description:
    "馬場早希のプロフィール・事業概要。AI & IT Strategistとして、AIシステム開発からブランディングまで幅広く支援。",
  openGraph: {
    title: "会社概要 | 馬場早希 - AI & IT Strategist",
    description:
      "馬場早希のプロフィール・事業概要。AI & IT Strategistとして活動中。",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
