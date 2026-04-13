"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Code,
  Globe,
  Layout,
  ShoppingBag,
  Palette,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

/* サービス一覧データ */
const services = [
  {
    icon: Brain,
    title: "AIシステム開発",
    description:
      "最新のAI技術を活用したシステム設計・開発。業務効率化から新規事業まで、AIの力でビジネスを変革します。",
    id: "ai-system",
  },
  {
    icon: Code,
    title: "Claude Code講座",
    description:
      "AIを活用したコーディングの新時代。Claude Codeの使い方から実践的な開発手法まで、わかりやすくお伝えします。",
    id: "claude-code",
  },
  {
    icon: Globe,
    title: "Webシステム構築相談",
    description:
      "要件定義から設計・実装まで、Webシステムの構築をトータルでサポート。最適な技術選定をご提案します。",
    id: "web-consulting",
  },
  {
    icon: Layout,
    title: "Webサイト作成",
    description:
      "デザイン性と機能性を両立した、ビジネスの成長を支えるWebサイトを制作します。",
    id: "web-creation",
  },
  {
    icon: ShoppingBag,
    title: "ECサイト運営",
    description:
      "EC事業の立ち上げから運営最適化まで。売上を伸ばすための戦略と実装をワンストップで提供します。",
    id: "ec-site",
  },
  {
    icon: Palette,
    title: "ブランディング",
    description:
      "企業・個人のブランド価値を最大化。ビジュアルアイデンティティからメッセージ設計まで一貫してサポート。",
    id: "branding",
  },
];

/* 実績・強みデータ */
const strengths = [
  "最新AI技術への深い知見",
  "戦略立案から実装までワンストップ",
  "ビジネス視点での技術提案",
  "丁寧なヒアリングと迅速な対応",
];

/* フェードインアニメーション設定 */
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

export default function Home() {
  return (
    <>
      {/* ===== Hero セクション ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 背景グラデーション装飾 */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-6">
              AI & IT Strategist
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
              AIとITで、
              <br />
              <span className="gradient-text">ビジネスの未来</span>を
              <br />
              切り拓く。
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              AIシステム開発からWebサイト制作、ブランディングまで。
              <br className="hidden sm:block" />
              テクノロジーの力で、あなたのビジネスを次のステージへ。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="gradient-primary text-white font-medium px-8 py-4 rounded-full text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
              >
                無料相談する
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="border-2 border-border text-foreground font-medium px-8 py-4 rounded-full text-lg hover:bg-muted transition-colors inline-flex items-center justify-center"
              >
                サービスを見る
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== サービス概要セクション ===== */}
      <section className="py-24 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              提供サービス
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              AI・IT分野の幅広い知見を活かし、お客様のビジネス課題を解決します。
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/services#${service.id}`}
                  className="block bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-5">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 強み・選ばれる理由セクション ===== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
                Why Choose Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                選ばれる理由
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                フリーランスだからこそ実現できる、スピード感と柔軟性。
                大手では対応しきれないきめ細かなサポートで、
                プロジェクトの成功をお約束します。
              </p>
              <ul className="space-y-4">
                {strengths.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* 装飾的なビジュアル */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl gradient-primary opacity-10" />
              <div className="absolute inset-8 rounded-2xl bg-white shadow-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl font-bold gradient-text mb-2">6</p>
                  <p className="text-lg font-medium text-muted-foreground">
                    事業領域
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    AI × IT × デザイン
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== CTAセクション ===== */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="gradient-primary rounded-3xl p-12 sm:p-16 text-center text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              まずはお気軽にご相談ください
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              AIの活用方法、Webサイトの改善、新規事業の立ち上げなど、
              どんなお悩みでもお聞かせください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-full text-lg hover:bg-white/90 transition-colors"
            >
              無料で相談する
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
