"use client";

import { motion } from "framer-motion";
import { Target, Eye, Users, Award } from "lucide-react";
import type { Metadata } from "next";

/* フェードインアニメーション */
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

/* メディア掲載プレースホルダー */
const mediaItems = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `メディア掲載 ${i + 1}`,
}));

/* ミッション・ビジョンデータ */
const values = [
  {
    icon: Target,
    title: "Mission",
    subtitle: "使命",
    description:
      "AIとITの力で、すべてのビジネスに革新を届ける。テクノロジーを誰もが活用できる社会を実現します。",
  },
  {
    icon: Eye,
    title: "Vision",
    subtitle: "展望",
    description:
      "テクノロジーとクリエイティビティの融合で、新しい価値を創造し続けるパートナーであること。",
  },
  {
    icon: Users,
    title: "Value",
    subtitle: "価値観",
    description:
      "お客様との対話を大切に。一つひとつのプロジェクトに真摯に向き合い、期待を超える結果を追求します。",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ===== ページヒーロー ===== */}
      <section className="pt-32 pb-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              About
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold">会社概要</h1>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              AI & IT Strategistとして、ビジネスの可能性を広げます。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== プロフィールセクション ===== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* プロフィール画像エリア */}
            <motion.div {...fadeInUp}>
              <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center border border-border">
                <div className="text-center text-muted-foreground">
                  <div className="w-24 h-24 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">SB</span>
                  </div>
                  <p className="text-sm">プロフィール写真</p>
                </div>
              </div>
            </motion.div>

            {/* プロフィールテキスト */}
            <motion.div {...fadeInUp}>
              <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
                Profile
              </p>
              <h2 className="text-3xl font-bold mb-2">馬場 早希</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Saki Baba — AI & IT Strategist / Freelance
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  IT・AI分野のフリーランスストラテジストとして活動。
                  最新のAI技術を活用したシステム開発から、Webサイト制作、
                  ECサイト運営、ブランディングまで、幅広い領域でビジネスを支援しています。
                </p>
                <p>
                  「テクノロジーは、人のためにある」という信念のもと、
                  お客様一人ひとりの課題に寄り添い、最適なソリューションを提供。
                  戦略立案から実装まで、ワンストップで対応します。
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== メディア掲載セクション ===== */}
      <section className="py-24 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              Media
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">メディア掲載</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mediaItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="aspect-video rounded-xl bg-white border border-border flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <span className="text-xs text-muted-foreground">
                  {item.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ミッション・ビジョン ===== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center p-8"
              >
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-primary mb-4">{item.subtitle}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 会社情報テーブル ===== */}
      <section className="py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              Company Info
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">基本情報</h2>
          </motion.div>

          <motion.div {...fadeInUp}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              {[
                ["屋号", "（未設定）"],
                ["代表者", "馬場 早希（Saki Baba）"],
                ["事業内容", "AIシステム開発 / Claude Code講座 / Webシステム構築相談 / Webサイト作成 / ECサイト運営 / ブランディング"],
                ["所在地", "（お問い合わせください）"],
                ["Email", "（お問い合わせページより）"],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  className={`flex flex-col sm:flex-row ${
                    index !== 4 ? "border-b border-border" : ""
                  }`}
                >
                  <div className="sm:w-1/3 px-6 py-4 bg-muted font-medium text-sm">
                    {label}
                  </div>
                  <div className="sm:w-2/3 px-6 py-4 text-sm text-muted-foreground">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
