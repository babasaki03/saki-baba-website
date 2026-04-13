import type { Metadata } from "next";

/* お問い合わせページのSEOメタデータ */
export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "AIシステム開発・Web制作・ブランディングのご相談はこちら。初回相談無料。通常1〜2営業日以内にご返信。",
  openGraph: {
    title: "お問い合わせ | 馬場早希 - AI & IT Strategist",
    description:
      "ご相談・お見積りは無料です。お気軽にお問い合わせください。",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
