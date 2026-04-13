"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import {
  RevealText,
  StaggerLines,
  AnimatedLine,
  FadeInUp,
} from "@/components/AnimatedSection";

/* 課題（共感セクション） */
const problems = [
  "業務が属人化して、人が抜けると回らない",
  "Excelやスプレッドシートでの管理に限界を感じている",
  "既存のシステムが使いづらく、現場に定着しない",
  "AIを導入したいが、何から始めればいいかわからない",
  "Web制作会社に頼んだが、業務を理解してもらえなかった",
  "システムにお金をかけたのに、結局手作業が減らない",
];

/* 4ステップサービス */
const services = [
  {
    num: "01",
    title: "DISCOVER",
    titleJa: "ヒアリング・課題の発見",
    description:
      "1時間のヒアリングで、業務の流れと課題を可視化。「何となくうまくいかない」を、具体的な設計図に変えます。",
    color: "bg-primary-dark",
  },
  {
    num: "02",
    title: "DESIGN",
    titleJa: "UI/UX設計・ブランド設計",
    description:
      "使う人の目線で画面を設計。見た目だけでなく、業務フローに沿った「使いやすさ」を設計します。",
    color: "bg-primary",
  },
  {
    num: "03",
    title: "BUILD",
    titleJa: "Webシステム開発・実装",
    description:
      "最新の技術とAIを活用し、スピーディーに開発。高額なレガシーシステムに代わる、シンプルで実用的なシステムを構築します。",
    color: "bg-primary-light",
  },
  {
    num: "04",
    title: "OPERATE",
    titleJa: "運用・保守・改善サポート",
    description:
      "納品して終わりではなく、運用しながら改善。データに基づいた継続的な最適化で、システムを育てます。",
    color: "bg-muted",
  },
];

/* 選ばれる理由 */
const strengths = [
  {
    num: "01",
    title: "10年の事業経験",
    description:
      "EC運営・ブランド立ち上げ・法人経営を経験。現場の痛みがわかるから、本当に使えるシステムを設計できます。",
  },
  {
    num: "02",
    title: "AI活用で開発コストを最適化",
    description:
      "Claude CodeをはじめとするAIツールを活用し、従来よりスピーディーかつ低コストで開発。中小企業でも手が届く価格帯を実現します。",
  },
  {
    num: "03",
    title: "戦略から運用までワンストップ",
    description:
      "ヒアリング・設計・開発・運用まで一人で完結。伝言ゲームが起きないから、認識のズレなく進みます。",
  },
];

/* 1文字ずつ出現するアニメーション */
function AnimatedText({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  return (
    <span>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <>
      {/* ===== 1. Hero ===== */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted via-background to-background" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xs sm:text-sm tracking-[0.3em] text-secondary uppercase mb-8"
          >
            Find . design . build .
          </motion.p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-8">
            <AnimatedText text="見えない課題が、" delay={0.5} />
            <br />
            <AnimatedText text="見えてくる。" delay={1.0} />
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-16 h-px bg-primary-dark mx-auto mb-10 origin-left"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="max-w-lg mx-auto"
          >
            <p className="tracking-[0.2em] uppercase text-foreground font-black text-base sm:text-lg mb-4">
              One hour . Good answer.
            </p>
            <p className="text-sm text-secondary font-normal leading-relaxed mb-8">
              1時間お話を聞いて、答えを導き出します。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-foreground text-background text-sm tracking-wider px-8 py-3.5 hover:bg-primary-dark transition-colors duration-500"
            >
              打ち合わせを予約する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== 2. Problem（共感セクション） ===== */}
      <section className="py-32 sm:py-40 bg-footer-bg text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-footer-text uppercase mb-4">
              Problem
            </p>
          </RevealText>
          <StaggerLines
            lines={["こんな課題、", "ありませんか？"]}
            lineClassName="text-3xl sm:text-4xl md:text-5xl font-black text-white"
            className="mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-0">
            {problems.map((problem, index) => (
              <FadeInUp key={index} delay={index * 0.08}>
                <div className="py-6 border-b border-white/10 flex items-start gap-4">
                  <span className="text-primary text-lg mt-0.5">—</span>
                  <p className="text-sm sm:text-base font-normal text-white/80 leading-relaxed">
                    {problem}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.5}>
            <div className="mt-16 text-center">
              <p className="text-sm text-footer-text mb-6">
                その課題、1時間で解決の道筋が見えます。
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-white/30 text-white text-sm tracking-wider px-8 py-3.5 hover:bg-white hover:text-footer-bg transition-colors duration-500"
              >
                無料で相談する
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== 3. Service（4ステップ） ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Service
            </p>
          </RevealText>
          <StaggerLines
            lines={["課題の発見から運用まで、", "ワンストップで。"]}
            lineClassName="text-3xl sm:text-4xl font-black"
            className="mb-20"
          />

          {/* 4ステップグリッド */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <FadeInUp key={service.num} delay={index * 0.1}>
                <Link
                  href={`/services#${service.title.toLowerCase()}`}
                  className="group block p-8 sm:p-10 border border-border hover:border-primary-dark transition-all duration-500 relative overflow-hidden"
                >
                  {/* 背景ホバーエフェクト */}
                  <div className="absolute inset-0 bg-muted opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                  <div className="flex items-start justify-between mb-8">
                    <span className="text-xs text-secondary tracking-wider">
                      {service.num}
                    </span>
                    <ArrowRight className="w-4 h-4 text-secondary group-hover:text-primary-dark group-hover:translate-x-1 transition-all duration-300" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-primary-dark tracking-wider mb-6">
                    {service.titleJa}
                  </p>

                  <div className="w-8 h-px bg-primary-dark mb-6" />

                  <p className="text-sm text-secondary font-normal leading-loose">
                    {service.description}
                  </p>
                </Link>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.4}>
            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 text-sm tracking-wider group"
              >
                <span className="border-b border-foreground pb-1 group-hover:border-primary-dark group-hover:text-primary-dark transition-colors duration-300">
                  サービス詳細を見る
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-primary-dark transition-all duration-300" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== 4. Strength（選ばれる理由） ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Strength
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">
              選ばれる理由
            </h2>
          </RevealText>

          <AnimatedLine className="w-full h-px bg-border" />
          {strengths.map((item, index) => (
            <div key={item.num}>
              <FadeInUp delay={0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr_1fr] gap-6 lg:gap-12 py-10 sm:py-14 items-start">
                  <span className="text-3xl font-black text-primary-dark/40">
                    {item.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black">
                    {item.title}
                  </h3>
                  <p className="text-sm text-secondary font-normal leading-loose">
                    {item.description}
                  </p>
                </div>
              </FadeInUp>
              <AnimatedLine className="w-full h-px bg-border" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== 5. Works（実績プレビュー） ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Works
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">
              実績紹介
            </h2>
          </RevealText>

          {/* 実績プレビュー3枚 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <FadeInUp key={i} delay={i * 0.1}>
                <Link href="/works" className="group block">
                  <div className="aspect-[4/3] bg-muted mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:from-primary/20 transition-all duration-500" />
                  </div>
                  <p className="text-xs text-secondary tracking-wider mb-1">
                    Brand Development
                  </p>
                  <h3 className="text-base font-black group-hover:text-primary-dark transition-colors duration-300">
                    Project {String(i).padStart(2, "0")}
                  </h3>
                </Link>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.4}>
            <div className="mt-12 text-center">
              <Link
                href="/works"
                className="inline-flex items-center gap-3 text-sm tracking-wider group"
              >
                <span className="border-b border-foreground pb-1 group-hover:border-primary-dark group-hover:text-primary-dark transition-colors duration-300">
                  すべての実績を見る
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-primary-dark transition-all duration-300" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== 6. About（プロフィール抜粋） ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <RevealText>
                <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
                  About
                </p>
              </RevealText>
              <StaggerLines
                lines={["現場を知る者が、", "システムを設計する。"]}
                lineClassName="text-2xl sm:text-3xl md:text-4xl font-black"
                className="mb-8"
              />
              <FadeInUp delay={0.3}>
                <p className="text-sm text-secondary font-normal leading-loose mb-10">
                  10年間、自らEC事業やブランドを運営してきた経験を持つ。
                  現場で積み上げた実務の厚みを武器に、事業者が本当に必要とする
                  Webシステムを設計・開発しています。
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-sm tracking-wider group"
                >
                  <span className="border-b border-foreground pb-1 group-hover:border-primary-dark group-hover:text-primary-dark transition-colors duration-300">
                    プロフィールを見る
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-primary-dark transition-all duration-300" />
                </Link>
              </FadeInUp>
            </div>

            <FadeInUp>
              <div className="relative">
                <div className="aspect-[4/5] bg-primary/20" />
                <div className="absolute -bottom-6 -right-6 w-2/3 aspect-square bg-primary/10 -z-10" />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ===== 7. CTA ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <RevealText>
            <p className="tracking-[0.2em] uppercase text-foreground font-black text-lg sm:text-xl mb-6">
              One hour . Good answer.
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6">
              まずは1時間、
              <br />
              お話しませんか。
            </h2>
          </RevealText>
          <FadeInUp delay={0.3}>
            <p className="text-sm text-secondary font-normal max-w-md mx-auto mb-12 leading-relaxed">
              課題が明確でなくても大丈夫です。
              <br />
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
