"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle, Cpu, BookOpen, Settings, Globe, ShoppingBag, Palette } from "lucide-react";

/* 質問データ */
const questions = [
  {
    id: "industry",
    question: "あなたの業種は？",
    options: [
      { value: "it", label: "IT・Web" },
      { value: "retail", label: "小売・EC" },
      { value: "service", label: "サービス業" },
      { value: "manufacturing", label: "製造業" },
      { value: "other", label: "その他" },
    ],
  },
  {
    id: "challenge",
    question: "一番解決したい課題は？",
    options: [
      { value: "automation", label: "定型業務の自動化・効率化" },
      { value: "new-system", label: "新しいシステムの構築" },
      { value: "ai-adoption", label: "AIの導入・活用" },
      { value: "web-presence", label: "Web集客・ブランディング強化" },
      { value: "cost-reduction", label: "コスト削減・生産性向上" },
    ],
  },
  {
    id: "current-state",
    question: "現在の運用方法は？",
    options: [
      { value: "manual", label: "手作業（Excel・紙など）が中心" },
      { value: "partial-system", label: "一部システム化されている" },
      { value: "full-system", label: "システム化されているが改善したい" },
      { value: "no-system", label: "まだ何もない（新規事業）" },
    ],
  },
  {
    id: "team-size",
    question: "チームの規模は？",
    options: [
      { value: "solo", label: "1人（個人事業主）" },
      { value: "small", label: "2〜10人" },
      { value: "medium", label: "11〜50人" },
      { value: "large", label: "50人以上" },
    ],
  },
  {
    id: "timeline",
    question: "いつ頃までに解決したいですか？",
    options: [
      { value: "asap", label: "できるだけ早く" },
      { value: "3months", label: "3ヶ月以内" },
      { value: "6months", label: "半年以内" },
      { value: "no-rush", label: "急いでいない・情報収集中" },
    ],
  },
];

/* 診断結果の型定義 */
type Solution = {
  title: string;
  titleJa: string;
  icon: typeof Cpu;
  description: string;
  benefits: string[];
  href: string;
  match: number;
};

/* 回答から最適なソリューションを算出する */
function calculateResults(answers: Record<string, string>): Solution[] {
  const solutions: Solution[] = [
    {
      title: "AI System Development",
      titleJa: "AIシステム開発",
      icon: Cpu,
      description: "AIで業務を自動化し、生産性を大幅に向上させます。",
      benefits: [
        "定型業務を最大90%自動化",
        "データ分析による意思決定の高速化",
        "24時間対応のAIサポート構築",
      ],
      href: "/services#ai-system",
      match: 0,
    },
    {
      title: "Claude Code Course",
      titleJa: "Claude Code講座",
      icon: BookOpen,
      description: "AIを活用した開発スキルで、チームの生産性を倍増させます。",
      benefits: [
        "開発速度を2倍に向上",
        "チーム全体のスキルアップ",
        "最新AI技術の実践的な活用法",
      ],
      href: "/services#claude-code",
      match: 0,
    },
    {
      title: "Web System Consulting",
      titleJa: "Webシステム構築相談",
      icon: Settings,
      description: "最適なシステム設計で、業務の属人化を解消します。",
      benefits: [
        "要件定義から実装までワンストップ",
        "スケーラブルなシステム設計",
        "運用コストの最適化",
      ],
      href: "/services#web-consulting",
      match: 0,
    },
    {
      title: "Website Creation",
      titleJa: "Webサイト作成",
      icon: Globe,
      description: "集客力のあるWebサイトで、ビジネスの認知度を高めます。",
      benefits: [
        "SEO対策でオーガニック集客",
        "レスポンシブ対応で全デバイス最適化",
        "ブランドイメージの確立",
      ],
      href: "/services#web-creation",
      match: 0,
    },
    {
      title: "EC Site Management",
      titleJa: "ECサイト運営",
      icon: ShoppingBag,
      description: "ECサイトの構築から運営改善まで、売上成長を支援します。",
      benefits: [
        "商品ページの最適化で転換率UP",
        "データに基づいた集客施策",
        "運営業務の効率化",
      ],
      href: "/services#ec-site",
      match: 0,
    },
    {
      title: "Branding",
      titleJa: "ブランディング",
      icon: Palette,
      description: "一貫したブランド体験で、競合との差別化を実現します。",
      benefits: [
        "ブランドアイデンティティの確立",
        "SNS・Webでの統一的な発信",
        "顧客ロイヤルティの向上",
      ],
      href: "/services#branding",
      match: 0,
    },
  ];

  /* スコアリングロジック: 回答に応じてマッチ度を加算 */
  const { challenge, "current-state": currentState, industry } = answers;

  /* 課題に応じたスコア */
  if (challenge === "automation") {
    solutions[0].match += 40; // AI開発
    solutions[2].match += 20; // Webシステム相談
  } else if (challenge === "new-system") {
    solutions[2].match += 40; // Webシステム相談
    solutions[0].match += 15; // AI開発
  } else if (challenge === "ai-adoption") {
    solutions[0].match += 35; // AI開発
    solutions[1].match += 30; // Claude Code講座
  } else if (challenge === "web-presence") {
    solutions[3].match += 35; // Webサイト作成
    solutions[5].match += 25; // ブランディング
  } else if (challenge === "cost-reduction") {
    solutions[0].match += 30; // AI開発
    solutions[2].match += 25; // Webシステム相談
  }

  /* 現在の運用状況に応じたスコア */
  if (currentState === "manual") {
    solutions[0].match += 20; // AI開発（自動化のニーズ大）
    solutions[2].match += 15; // Webシステム相談
  } else if (currentState === "partial-system") {
    solutions[2].match += 20; // Webシステム相談（改善のニーズ）
    solutions[0].match += 10; // AI開発
  } else if (currentState === "full-system") {
    solutions[0].match += 15; // AI開発（高度化）
    solutions[1].match += 10; // Claude Code講座
  } else if (currentState === "no-system") {
    solutions[3].match += 20; // Webサイト作成
    solutions[5].match += 15; // ブランディング
    solutions[2].match += 10; // Webシステム相談
  }

  /* 業種に応じたスコア */
  if (industry === "it") {
    solutions[1].match += 15; // Claude Code講座
    solutions[0].match += 10; // AI開発
  } else if (industry === "retail") {
    solutions[4].match += 20; // EC運営
    solutions[3].match += 10; // Webサイト作成
  } else if (industry === "service") {
    solutions[3].match += 10; // Webサイト作成
    solutions[5].match += 10; // ブランディング
  }

  /* マッチ度でソートし、上位3件を返す */
  return solutions
    .sort((a, b) => b.match - a.match)
    .slice(0, 3)
    .map((s, i) => ({
      ...s,
      /* 1位を100%として相対スコアに変換 */
      match: i === 0 ? 95 : i === 1 ? 75 : 55,
    }));
}

export default function DiagnosePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  /* 質問の総数 */
  const totalSteps = questions.length;

  /* 回答選択時の処理 */
  const handleSelect = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    /* 最後の質問なら結果画面へ、そうでなければ次の質問へ */
    if (currentStep < totalSteps - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  /* 戻るボタン */
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  /* やり直し */
  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  /* 診断結果を算出 */
  const results = showResults ? calculateResults(answers) : [];

  return (
    <>
      {/* ===== ページヒーロー ===== */}
      <section className="pt-32 pb-10 sm:pt-40 sm:pb-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Diagnose
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              課題診断
            </h1>
            <p className="text-sm text-secondary font-normal leading-relaxed">
              5つの質問に答えるだけで、あなたに最適なソリューションをご提案します。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== 診断コンテンツ ===== */}
      <section className="pb-32 sm:pb-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          {!showResults ? (
            <>
              {/* プログレスバー */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-secondary tracking-wider">
                    質問 {currentStep + 1} / {totalSteps}
                  </span>
                  <span className="text-xs text-secondary">
                    {Math.round(((currentStep + 1) / totalSteps) * 100)}%
                  </span>
                </div>
                <div className="w-full h-1 bg-border overflow-hidden">
                  <motion.div
                    className="h-full bg-primary-dark"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((currentStep + 1) / totalSteps) * 100}%`,
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              {/* 質問カード */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="text-xl sm:text-2xl font-black mb-8">
                    {questions[currentStep].question}
                  </h2>

                  <div className="space-y-3">
                    {questions[currentStep].options.map((option) => {
                      const isSelected =
                        answers[questions[currentStep].id] === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() =>
                            handleSelect(questions[currentStep].id, option.value)
                          }
                          className={`w-full text-left p-5 border transition-all duration-300 flex items-center gap-4 group ${
                            isSelected
                              ? "border-primary-dark bg-primary/10"
                              : "border-border hover:border-primary-dark"
                          }`}
                        >
                          {/* チェックマーク */}
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                              isSelected
                                ? "border-primary-dark bg-primary-dark"
                                : "border-border group-hover:border-primary-dark"
                            }`}
                          >
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 bg-white rounded-full"
                              />
                            )}
                          </div>
                          <span className="text-sm font-normal">
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* 戻るボタン */}
                  {currentStep > 0 && (
                    <button
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 text-xs text-secondary tracking-wider mt-8 hover:text-foreground transition-colors duration-300"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      前の質問に戻る
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            /* ===== 診断結果 ===== */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 結果ヘッダー */}
              <div className="text-center mb-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-16 h-16 bg-primary/20 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-6 h-6 text-primary-dark" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-black mb-4">
                  診断結果
                </h2>
                <p className="text-sm text-secondary font-normal">
                  あなたの課題に最適なソリューションをご提案します。
                </p>
              </div>

              {/* ソリューションカード */}
              <div className="space-y-6">
                {results.map((solution, index) => (
                  <motion.div
                    key={solution.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                    className={`p-8 border ${
                      index === 0
                        ? "border-primary-dark bg-primary/5"
                        : "border-border"
                    }`}
                  >
                    {/* マッチ度バッジ */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <solution.icon
                          className={`w-5 h-5 ${
                            index === 0
                              ? "text-primary-dark"
                              : "text-secondary"
                          }`}
                        />
                        {index === 0 && (
                          <span className="text-[10px] tracking-wider bg-primary-dark text-white px-3 py-1 uppercase font-bold">
                            Best Match
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-secondary tracking-wider">
                        マッチ度 {solution.match}%
                      </span>
                    </div>

                    {/* タイトル */}
                    <h3 className="text-lg sm:text-xl font-black mb-1">
                      {solution.title}
                    </h3>
                    <p className="text-xs text-primary-dark tracking-wider mb-4">
                      {solution.titleJa}
                    </p>

                    {/* 説明 */}
                    <p className="text-sm text-secondary font-normal leading-relaxed mb-6">
                      {solution.description}
                    </p>

                    {/* メリット */}
                    <ul className="space-y-2 mb-6">
                      {solution.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-primary-dark flex-shrink-0 mt-0.5" />
                          <span className="font-normal">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {/* マッチ度バー */}
                    <div className="w-full h-1 bg-border overflow-hidden">
                      <motion.div
                        className="h-full bg-primary-dark"
                        initial={{ width: 0 }}
                        animate={{ width: `${solution.match}%` }}
                        transition={{
                          duration: 1,
                          delay: 0.5 + index * 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="mt-16 p-8 sm:p-10 bg-footer-bg text-white text-center"
              >
                <h3 className="text-lg sm:text-xl font-black mb-3">
                  次のステップ
                </h3>
                <p className="text-sm text-footer-text font-normal leading-relaxed mb-8">
                  診断結果をもとに、具体的な解決方法やデモ画面をご提案します。
                  <br />
                  費用のお話はその後 — まずは無料でお気軽にご相談ください。
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-primary text-white text-sm tracking-wider px-10 py-4 hover:bg-primary-dark transition-colors duration-500"
                  >
                    無料で相談する
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 text-xs text-footer-text tracking-wider hover:text-white transition-colors duration-300"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    もう一度診断する
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
