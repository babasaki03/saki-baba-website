"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  RevealText,
  StaggerLines,
  ImageReveal,
  AnimatedLine,
  FadeInUp,
  Parallax,
} from "@/components/AnimatedSection";

/* 経歴タイムラインデータ */
const timeline = [
  {
    year: "—",
    title: "高専 情報工学専攻",
    description: "テクノロジーと論理的思考の素地を形成。",
  },
  {
    year: "2016~",
    title: "eコマース運営スタート",
    description:
      "海外輸入・OEM・国内製造・ブランド販売。Amazon、楽天での商品企画から工場交渉、輸入・物流管理まで一貫して担う。",
  },
  {
    year: "2020~",
    title: "法人設立・資金調達",
    description:
      "フェムテック分野に着眼し法人を設立。セクシャルウェルネスブランドを立ち上げ、日本にない価値観の構築に挑む。",
  },
  {
    year: "2023~",
    title: "事業支援",
    description: "他社ブランド構築、製品企画、Web設計。",
  },
  {
    year: "2026~",
    title: "AI・ITサービス領域へ",
    description:
      "AIを活用したWebシステム開発・Webサイト構築・中小企業向けコンサルティング。Claude Code教育・普及にも取り組む。",
  },
];

/* ビジョンデータ */
const visions = [
  {
    label: "AI & Web Systems",
    title: "現場を知る者が、\nシステムを設計する。",
    description:
      "10年間のEC・ブランド運営で痛感した、現場とシステムのズレ。その経験を逆手に取り、中小企業が本当に必要とするシステムをAIで構築する。高額なレガシーシステムに代わる、シンプルで実用的な選択肢を届けたい。",
  },
  {
    label: "Sexual Wellness",
    title: "哲学を先に、\nプロダクトは後から。",
    description:
      "セクシャルウェルネスという領域に再び挑む。今度は、まずメディアとして哲学を言葉にするところから。女性がライフステージの変化とともに自分の体と心に向き合える——そんなブランドを、静かに、しかし確実に育てていく。",
  },
];

/* メディア掲載プレースホルダー */
const mediaItems = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Media ${i + 1}`,
}));

export default function AboutPage() {
  return (
    <>
      {/* ===== ページヒーロー ===== */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div>
            <RevealText>
              <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
                About
              </p>
            </RevealText>
            <RevealText delay={0.15}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black">
                About
              </h1>
            </RevealText>
          </div>
        </div>
      </section>

      {/* ===== プロフィールセクション ===== */}
      <section className="pb-32 sm:pb-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* プロフィール画像（カラーブロックreveal） */}
            <ImageReveal className="aspect-[3/4]">
              <div className="relative w-full h-full">
                <Image
                  src="/images/profile.jpg"
                  alt="馬場早希 プロフィール写真"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ImageReveal>

            {/* プロフィールテキスト */}
            <div className="flex flex-col justify-center">
              <RevealText>
                <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-6">
                  Profile
                </p>
              </RevealText>

              <RevealText delay={0.1}>
                <h2 className="text-3xl sm:text-4xl font-black mb-3">
                  馬場 早希
                </h2>
              </RevealText>
              <RevealText delay={0.2}>
                <p className="text-sm text-secondary tracking-wider mb-8">
                  Saki Baba — Entrepreneur · AI & Web Systems
                </p>
              </RevealText>

              {/* メタ情報 */}
              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { label: "拠点", value: "愛媛県今治市\nしまなみ海道島嶼部" },
                  {
                    label: "専門",
                    value: "商品企画 / Eコマース運営\nデザイン / Web制作",
                  },
                  {
                    label: "バックグラウンド",
                    value: "Eコマース / OEM\nブランディング / フェムテック",
                  },
                  { label: "学歴", value: "高専 情報工学専攻" },
                ].map((item, i) => (
                  <FadeInUp key={item.label} delay={0.3 + i * 0.1}>
                    <p className="text-[10px] tracking-[0.2em] text-secondary uppercase mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm font-normal whitespace-pre-line">
                      {item.value}
                    </p>
                  </FadeInUp>
                ))}
              </div>

              <AnimatedLine className="w-12 h-px bg-primary-dark mb-10" delay={0.5} />

              {/* 自己紹介文（行ごとにスタガー） */}
              <div className="space-y-5">
                <FadeInUp delay={0.1}>
                  <p className="text-sm text-secondary font-normal leading-loose">
                    瀬戸内海・しまなみ海道を拠点に活動。高専で情報工学を学んだ後、2016年にEコマース運営をスタート。海外輸入、OEM、国内製造、ブランド販売など、EC販売に関わる業務を幅広く経験。
                  </p>
                </FadeInUp>
                <FadeInUp delay={0.2}>
                  <p className="text-sm text-secondary font-normal leading-loose">
                    2020年、フェムテック領域で法人を設立。資金調達を経てセクシャルウェルネスブランドを立ち上げ、少人数で製品開発・運営を行う。
                  </p>
                </FadeInUp>
                <FadeInUp delay={0.3}>
                  <p className="text-sm text-secondary font-normal leading-loose">
                    Amazon・楽天での商品企画、工場交渉、OEM・輸入・物流管理など現場での実務を積み重ねる中で、システム設計への関心が高まる。2026年より、AIを活用したWebシステム開発の領域へ。
                  </p>
                </FadeInUp>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== キャリア タイムライン ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Career
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">経歴</h2>
          </RevealText>

          <AnimatedLine className="w-full h-px bg-border" />

          {timeline.map((item, index) => (
            <div key={index}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-[80px_1fr] sm:grid-cols-[120px_1fr] gap-6 sm:gap-10 py-8 sm:py-10"
              >
                {/* 年号（マスク出現） */}
                <RevealText>
                  <span className="text-2xl sm:text-3xl font-black text-primary-dark/60">
                    {item.year}
                  </span>
                </RevealText>

                <div>
                  <RevealText delay={0.1}>
                    <h3 className="text-lg sm:text-xl font-black mb-2">
                      {item.title}
                    </h3>
                  </RevealText>
                  <FadeInUp delay={0.2}>
                    <p className="text-sm text-secondary font-normal leading-relaxed">
                      {item.description}
                    </p>
                  </FadeInUp>
                </div>
              </motion.div>
              <AnimatedLine className="w-full h-px bg-border" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== ビジョン ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Vision
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">ビジョン</h2>
          </RevealText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {visions.map((item, index) => (
              <div key={item.label}>
                <FadeInUp delay={index * 0.15}>
                  <p className="text-[10px] tracking-[0.25em] text-primary-dark uppercase mb-4">
                    {item.label}
                  </p>
                </FadeInUp>
                <StaggerLines
                  lines={item.title.split("\n")}
                  lineClassName="text-xl sm:text-2xl font-black leading-relaxed"
                  className="mb-6"
                />
                <AnimatedLine
                  className="w-8 h-px bg-primary-dark mb-6"
                  delay={0.3}
                />
                <FadeInUp delay={0.4}>
                  <p className="text-sm text-secondary font-normal leading-loose">
                    {item.description}
                  </p>
                </FadeInUp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== メディア掲載 ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Media
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-20">
              メディア掲載
            </h2>
          </RevealText>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {mediaItems.map((item, index) => (
              <FadeInUp key={item.id} delay={index * 0.08}>
                <div className="aspect-video bg-background border border-border flex items-center justify-center hover:border-primary-dark transition-colors duration-300">
                  <span className="text-xs text-secondary tracking-wider">
                    {item.title}
                  </span>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 会社情報 ===== */}
      <section className="py-32 sm:py-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealText>
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Company Info
            </p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-black mb-16">基本情報</h2>
          </RevealText>

          <AnimatedLine className="w-full h-px bg-border" />
          {[
            ["代表者", "馬場 早希（Saki Baba）"],
            ["拠点", "愛媛県今治市 しまなみ海道島嶼部"],
            [
              "事業内容",
              "AIシステム開発 / Claude Code講座 / Webシステム構築相談 / Webサイト作成 / ECサイト運営 / ブランディング",
            ],
            ["専門", "商品企画 / Eコマース運営 / デザイン / Web制作"],
            ["Email", "contact@sakibaba.jp"],
          ].map(([label, value], index) => (
            <div key={label}>
              <FadeInUp delay={0.05}>
                <div className="flex flex-col sm:flex-row py-5">
                  <div className="sm:w-1/3 text-xs tracking-wider text-secondary uppercase">
                    {label}
                  </div>
                  <div className="sm:w-2/3 text-sm font-normal">{value}</div>
                </div>
              </FadeInUp>
              <AnimatedLine className="w-full h-px bg-border" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
