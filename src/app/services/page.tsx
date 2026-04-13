"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import {
  RevealText,
  StaggerLines,
  AnimatedLine,
  FadeInUp,
} from "@/components/AnimatedSection";

/* 4ステップサービス詳細 */
const services = [
  {
    id: "discover",
    num: "01",
    title: "DISCOVER",
    titleJa: "ヒアリング・課題の発見",
    description:
      "1時間のヒアリングで、業務の流れ・ボトルネック・理想の状態を可視化します。「何となくうまくいかない」を、具体的な課題と解決策に変換。技術がわからなくても大丈夫です。言葉を技術に翻訳するのが、このフェーズの仕事です。",
    deliverables: [
      "現状の業務フロー可視化",
      "課題の優先順位整理",
      "解決策の方向性提案",
      "概算スケジュール・費用感の共有",
    ],
  },
  {
    id: "design",
    num: "02",
    title: "DESIGN",
    titleJa: "UI/UX設計・ブランド設計",
    description:
      "使う人の目線で画面と体験を設計します。見た目の美しさだけでなく、実際の業務フローに沿った「迷わないUI」を構築。ブランディングが必要な場合は、ビジュアルアイデンティティの設計も含めて対応します。",
    deliverables: [
      "ワイヤーフレーム・画面設計",
      "UIデザイン・プロトタイプ",
      "ブランドガイドライン（必要に応じて）",
      "ユーザーフロー設計",
    ],
  },
  {
    id: "build",
    num: "03",
    title: "BUILD",
    titleJa: "Webシステム開発・実装",
    description:
      "最新の技術スタックとAIを活用し、スピーディーに開発します。高額なレガシーシステムではなく、シンプルで保守しやすいアーキテクチャを採用。中小企業でも手が届く価格帯で、本格的なWebシステムを構築します。",
    deliverables: [
      "Webアプリケーション開発",
      "API設計・データベース構築",
      "AIシステム統合",
      "レスポンシブ対応・SEO対策",
    ],
  },
  {
    id: "operate",
    num: "04",
    title: "OPERATE",
    titleJa: "運用・保守・改善サポート",
    description:
      "納品して終わりではありません。実際に使い始めてから出てくる改善点を、データに基づいて継続的に最適化。システムを育てながら、事業の成長に伴走します。",
    deliverables: [
      "運用保守・バグ対応",
      "アクセス解析・改善提案",
      "機能追加・アップデート",
      "運用マニュアル・引き継ぎ支援",
    ],
  },
];

/* 対応可能な技術・領域 */
const capabilities = [
  { category: "フロントエンド", items: "Next.js / React / TypeScript / Tailwind CSS" },
  { category: "バックエンド", items: "Node.js / Python / REST API / GraphQL" },
  { category: "データベース", items: "MongoDB / PostgreSQL / Firebase" },
  { category: "AI・自動化", items: "Claude API / ChatGPT API / 業務自動化" },
  { category: "インフラ", items: "Vercel / AWS / Docker" },
  { category: "その他", items: "EC構築 / CMS / SEO / ブランディング" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ===== ページヒーロー ===== */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Service
            </p>
          </RevealText>
          <StaggerLines
            lines={["Find . design . build ."]}
            lineClassName="text-4xl sm:text-5xl md:text-6xl font-black"
            className="mb-6"
          />
          <FadeInUp delay={0.3}>
            <p className="text-sm text-secondary font-normal max-w-lg leading-relaxed">
              課題の発見から設計・開発・運用まで、ワンストップで対応します。
              <br />
              事業者目線で、現場に本当に必要なシステムを構築します。
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* ===== プロセスフロー ===== */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <FadeInUp>
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-center py-4 sm:py-6 border border-border hover:border-primary-dark transition-colors duration-300"
                >
                  <span className="block text-[10px] text-secondary tracking-wider mb-1">
                    {s.num}
                  </span>
                  <span className="block text-xs sm:text-sm font-black tracking-tight">
                    {s.title}
                  </span>
                </a>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== 4ステップ詳細 ===== */}
      <section className="pb-32 sm:pb-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="space-y-32 sm:space-y-40 mt-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <FadeInUp>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* テキスト側 */}
                    <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                      <span className="text-xs text-secondary tracking-wider">
                        {service.num}
                      </span>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-3 mb-2">
                        {service.title}
                      </h2>
                      <p className="text-xs text-primary-dark tracking-wider mb-8">
                        {service.titleJa}
                      </p>
                      <div className="w-10 h-px bg-primary-dark mb-8" />
                      <p className="text-sm text-secondary font-normal leading-loose">
                        {service.description}
                      </p>
                    </div>

                    {/* 成果物リスト */}
                    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                      <div className="bg-muted p-8 sm:p-10">
                        <p className="text-xs tracking-[0.2em] text-secondary uppercase mb-6">
                          Deliverables
                        </p>
                        <ul className="space-y-4">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3"
                            >
                              <CheckCircle className="w-4 h-4 text-primary-dark flex-shrink-0 mt-0.5" />
                              <span className="text-sm font-normal">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </FadeInUp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 対応技術 ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Technology
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">
              対応技術・領域
            </h2>
          </RevealText>

          <AnimatedLine className="w-full h-px bg-border" />
          {capabilities.map((cap, index) => (
            <div key={cap.category}>
              <FadeInUp delay={0.05}>
                <div className="flex flex-col sm:flex-row py-5 sm:py-6 gap-2 sm:gap-0">
                  <div className="sm:w-1/4 text-xs tracking-wider text-secondary uppercase">
                    {cap.category}
                  </div>
                  <div className="sm:w-3/4 text-sm font-normal">
                    {cap.items}
                  </div>
                </div>
              </FadeInUp>
              <AnimatedLine className="w-full h-px bg-border" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <RevealText>
            <p className="tracking-[0.2em] uppercase text-foreground font-black text-lg mb-6">
              One hour . Good answer.
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-6">
              まずは1時間、お話しませんか。
            </h2>
          </RevealText>
          <FadeInUp delay={0.3}>
            <p className="text-sm text-secondary font-normal max-w-md mx-auto mb-12 leading-relaxed">
              課題が明確でなくても大丈夫です。
              お話を聞く中で、一緒に「本当の課題」を見つけます。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-foreground text-background text-sm tracking-wider px-10 py-4 hover:bg-primary-dark transition-colors duration-500"
            >
              打ち合わせを予約する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
