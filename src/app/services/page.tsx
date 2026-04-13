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

/* サービス詳細データ */
const services = [
  {
    id: "ai-system",
    icon: Brain,
    title: "AIシステム開発",
    subtitle: "AI System Development",
    description:
      "最新のAI技術（ChatGPT、Claude、画像認識、自然言語処理など）を活用し、お客様のビジネスに最適なAIシステムを設計・開発します。",
    features: [
      "業務自動化・効率化AIの開発",
      "チャットボット・カスタマーサポートAI",
      "データ分析・予測モデルの構築",
      "既存システムへのAI機能統合",
    ],
  },
  {
    id: "claude-code",
    icon: Code,
    title: "Claude Code講座",
    subtitle: "Claude Code Course",
    description:
      "AIを活用した次世代のコーディング体験。Claude Codeの基本操作から実践的なプロジェクト開発まで、段階的に学べるカリキュラムを提供します。",
    features: [
      "Claude Codeの基本操作と活用法",
      "AIペアプログラミングの実践",
      "プロジェクトへの応用テクニック",
      "個人・企業向けカスタム研修",
    ],
  },
  {
    id: "web-consulting",
    icon: Globe,
    title: "Webシステム構築相談",
    subtitle: "Web System Consulting",
    description:
      "要件定義から技術選定、設計・実装まで、Webシステム構築のあらゆるフェーズをサポート。最適なアーキテクチャをご提案します。",
    features: [
      "要件定義・技術選定の相談",
      "システム設計・アーキテクチャ提案",
      "API設計・データベース設計",
      "パフォーマンス最適化・セキュリティ対策",
    ],
  },
  {
    id: "web-creation",
    icon: Layout,
    title: "Webサイト作成",
    subtitle: "Website Creation",
    description:
      "コーポレートサイト、LP、ポートフォリオなど、目的に合わせたWebサイトを制作。SEO対策とレスポンシブデザインを標準装備。",
    features: [
      "コーポレートサイト・LP制作",
      "レスポンシブ対応（PC・タブレット・スマホ）",
      "SEO内部対策・構造化データ",
      "CMS導入・運用サポート",
    ],
  },
  {
    id: "ec-site",
    icon: ShoppingBag,
    title: "ECサイト運営",
    subtitle: "EC Site Management",
    description:
      "ECサイトの企画・構築から日々の運営、売上拡大施策まで。データに基づいた運営改善で、持続的な成長を実現します。",
    features: [
      "ECサイトの企画・構築",
      "商品ページの最適化",
      "集客・マーケティング支援",
      "売上分析・改善提案",
    ],
  },
  {
    id: "branding",
    icon: Palette,
    title: "ブランディング",
    subtitle: "Branding",
    description:
      "企業・個人のブランドアイデンティティを確立。ロゴ、カラー、メッセージの設計から、一貫したブランド体験の構築までをサポートします。",
    features: [
      "ブランドアイデンティティの設計",
      "ロゴ・ビジュアルデザイン",
      "ブランドメッセージ・トーン策定",
      "SNS・Web統一ブランディング",
    ],
  },
];

export default function ServicesPage() {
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
              Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold">サービス</h1>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              6つの事業領域で、ビジネスの成長をトータルサポートします。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== サービス詳細（交互レイアウト） ===== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="scroll-mt-24"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* テキスト側 */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center">
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-bold">
                          {service.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ビジュアル側 */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border flex items-center justify-center">
                      <service.icon className="w-20 h-20 text-primary/20" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTAセクション ===== */}
      <section className="py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="gradient-primary rounded-3xl p-12 sm:p-16 text-center text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              サービスについてのご質問は
              <br className="hidden sm:block" />
              お気軽にどうぞ
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              「こんなことはできる？」「費用感は？」など、
              まずはお気軽にお問い合わせください。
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
