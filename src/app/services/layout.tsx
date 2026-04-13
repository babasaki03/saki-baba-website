import type { Metadata } from "next";

/* サービスページのSEOメタデータ */
export const metadata: Metadata = {
  title: "サービス",
  description:
    "AIシステム開発・Claude Code講座・Webシステム構築相談・Webサイト作成・ECサイト運営・ブランディング。6つの事業領域でビジネスを支援。",
  openGraph: {
    title: "サービス | 馬場早希 - AI & IT Strategist",
    description:
      "6つの事業領域でビジネスの成長をトータルサポート。",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
