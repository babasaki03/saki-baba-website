import type { Metadata } from "next";

/* 簡易診断ページのSEOメタデータ */
export const metadata: Metadata = {
  title: "課題診断",
  description:
    "5つの質問に答えるだけで、あなたのビジネス課題に最適なAI・システムソリューションをご提案します。無料診断。",
  openGraph: {
    title: "課題診断 | 馬場早希 - AI & IT Strategist",
    description:
      "5つの質問に答えるだけで、最適なソリューションをご提案。無料診断。",
  },
};

export default function DiagnoseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
