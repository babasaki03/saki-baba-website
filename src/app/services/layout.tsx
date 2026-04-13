import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "サービス",
  description:
    "課題の発見から設計・開発・運用まで、ワンストップで対応。Discover → Design → Build → Operateの4ステップで、事業に必要なWebシステムを構築します。",
  openGraph: {
    title: "サービス | 馬場早希 - AI & IT Strategist",
    description: "Find . design . build . 課題の発見から運用まで、ワンストップで。",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
