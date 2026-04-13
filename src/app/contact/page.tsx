"use client";

import { motion } from "framer-motion";
import { Send, ArrowRight, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useState } from "react";
import Link from "next/link";

/* バリデーションスキーマ */
const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.email("正しいメールアドレスを入力してください"),
  company: z.string().optional(),
  service: z.string().min(1, "興味のあるサービスを選択してください"),
  challenge: z.string().min(1, "現在の課題を選択してください"),
  status: z.string().min(1, "現在の状況を選択してください"),
  budget: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

/* サービス選択肢 */
const serviceOptions = [
  { value: "ai-system", label: "AIシステム開発" },
  { value: "claude-code", label: "Claude Code講座" },
  { value: "web-consulting", label: "Webシステム構築相談" },
  { value: "web-creation", label: "Webサイト作成" },
  { value: "ec-site", label: "ECサイト運営" },
  { value: "branding", label: "ブランディング" },
  { value: "other", label: "その他・まだ決まっていない" },
];

/* 課題の選択肢 */
const challengeOptions = [
  { value: "automation", label: "業務の自動化・効率化をしたい" },
  { value: "new-system", label: "新しいシステムを開発したい" },
  { value: "ai-unknown", label: "AIの活用方法がわからない" },
  { value: "improve-existing", label: "既存システムを改善したい" },
  { value: "web-presence", label: "Webでの集客・ブランディングを強化したい" },
  { value: "other", label: "その他" },
];

/* 状況の選択肢 */
const statusOptions = [
  { value: "idea", label: "まだアイデア段階" },
  { value: "planning", label: "ある程度要件が決まっている" },
  { value: "ready", label: "すぐに開発を始めたい" },
  { value: "comparison", label: "他社と比較検討中" },
];

/* 予算の選択肢 */
const budgetOptions = [
  { value: "under-50", label: "〜50万円" },
  { value: "50-100", label: "50万円〜100万円" },
  { value: "100-300", label: "100万円〜300万円" },
  { value: "over-300", label: "300万円〜" },
  { value: "undecided", label: "まだ決まっていない" },
];

/* 共通アニメーション */
const fadeIn = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" as const },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

/* 入力フィールドの共通スタイル */
const inputStyle =
  "w-full px-0 py-4 bg-transparent border-b border-border focus:border-primary-dark focus:outline-none transition-colors duration-300 text-sm font-normal placeholder:text-secondary/50";

/* ラジオボタングループの共通スタイル */
const radioGroupStyle = "grid grid-cols-1 sm:grid-cols-2 gap-3";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsSubmitted(true);
      }
    } catch {
      alert("送信に失敗しました。もう一度お試しください。");
    }
  };

  return (
    <>
      {/* ===== ページヒーロー ===== */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Contact
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
              無料でご提案します
            </h1>
            <p className="text-sm text-secondary font-normal max-w-lg leading-relaxed">
              費用のお見積もりの前に、あなたの課題に合った解決方法をご提案します。
              <br />
              デモ画面の制作や具体的な改善案など、まずはメリットのある情報をお届けします。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== ステップ説明 ===== */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div {...fadeIn}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
              {[
                { step: "01", title: "ヒアリング", desc: "課題と現状をお聞きします" },
                { step: "02", title: "ご提案", desc: "解決方法やデモをお見せします" },
                { step: "03", title: "お見積もり", desc: "ご納得いただいてから費用のご相談" },
              ].map((item) => (
                <div key={item.step} className="text-center sm:text-left">
                  <span className="text-xs text-primary-dark tracking-wider font-bold">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-black mt-2 mb-1">{item.title}</h3>
                  <p className="text-xs text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== フォームセクション ===== */}
      <section className="pb-32 sm:pb-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div {...fadeIn}>
            {isSubmitted ? (
              /* 送信完了 — 次のアクションを明示 */
              <div className="text-center py-20">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-16 h-16 bg-primary/20 flex items-center justify-center mx-auto mb-8">
                    <CheckCircle className="w-6 h-6 text-primary-dark" />
                  </div>
                  <h2 className="text-2xl font-black mb-4">
                    ありがとうございます
                  </h2>
                  <p className="text-sm text-secondary font-normal leading-loose mb-8">
                    お問い合わせを受け付けました。
                    <br />
                    <span className="text-foreground font-bold">
                      3営業日以内に、課題に合わせた簡易提案をお送りします。
                    </span>
                    <br />
                    <br />
                    内容によっては、デモ画面や具体的な解決方法を
                    <br className="hidden sm:block" />
                    含めたご提案をお届けします。
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-3 text-sm tracking-wider text-primary-dark hover:text-foreground transition-colors duration-300"
                  >
                    <span className="border-b border-primary-dark pb-1">
                      トップへ戻る
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            ) : (
              /* ヒアリングフォーム */
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                {/* 1. 興味のあるサービス */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-4">
                    1. 興味のあるサービス <span className="text-primary-dark">*</span>
                  </label>
                  <div className={radioGroupStyle}>
                    {serviceOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 p-4 border border-border hover:border-primary-dark cursor-pointer transition-colors duration-300 has-[:checked]:border-primary-dark has-[:checked]:bg-primary/5"
                      >
                        <input
                          type="radio"
                          value={option.value}
                          {...register("service")}
                          className="accent-primary-dark"
                        />
                        <span className="text-sm font-normal">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.service && (
                    <p className="text-red-500 text-xs mt-2 font-normal">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                {/* 2. 現在の課題 */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-4">
                    2. 現在の課題 <span className="text-primary-dark">*</span>
                  </label>
                  <div className={radioGroupStyle}>
                    {challengeOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 p-4 border border-border hover:border-primary-dark cursor-pointer transition-colors duration-300 has-[:checked]:border-primary-dark has-[:checked]:bg-primary/5"
                      >
                        <input
                          type="radio"
                          value={option.value}
                          {...register("challenge")}
                          className="accent-primary-dark"
                        />
                        <span className="text-sm font-normal">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.challenge && (
                    <p className="text-red-500 text-xs mt-2 font-normal">
                      {errors.challenge.message}
                    </p>
                  )}
                </div>

                {/* 3. 現在の状況 */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-4">
                    3. 現在の状況 <span className="text-primary-dark">*</span>
                  </label>
                  <div className={radioGroupStyle}>
                    {statusOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 p-4 border border-border hover:border-primary-dark cursor-pointer transition-colors duration-300 has-[:checked]:border-primary-dark has-[:checked]:bg-primary/5"
                      >
                        <input
                          type="radio"
                          value={option.value}
                          {...register("status")}
                          className="accent-primary-dark"
                        />
                        <span className="text-sm font-normal">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.status && (
                    <p className="text-red-500 text-xs mt-2 font-normal">
                      {errors.status.message}
                    </p>
                  )}
                </div>

                {/* 4. 予算感（任意） */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-4">
                    4. 予算感（任意）
                  </label>
                  <div className={radioGroupStyle}>
                    {budgetOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 p-4 border border-border hover:border-primary-dark cursor-pointer transition-colors duration-300 has-[:checked]:border-primary-dark has-[:checked]:bg-primary/5"
                      >
                        <input
                          type="radio"
                          value={option.value}
                          {...register("budget")}
                          className="accent-primary-dark"
                        />
                        <span className="text-sm font-normal">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 区切り線 */}
                <div className="w-full h-px bg-border" />

                {/* 5. お名前 */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-2">
                    Name <span className="text-primary-dark">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("name")}
                    className={inputStyle}
                    placeholder="山田 太郎"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-2 font-normal">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* 6. メールアドレス */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-2">
                    Email <span className="text-primary-dark">*</span>
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    className={inputStyle}
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-2 font-normal">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* 7. 会社名（任意） */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    {...register("company")}
                    className={inputStyle}
                    placeholder="株式会社〇〇（個人の方は不要です）"
                  />
                </div>

                {/* 8. その他ご要望（任意） */}
                <div>
                  <label className="block text-xs tracking-wider text-secondary uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    className={`${inputStyle} resize-none`}
                    placeholder="具体的なご要望やご質問があればご記入ください（任意）"
                  />
                </div>

                {/* 送信ボタン */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 bg-foreground text-background text-sm tracking-wider px-10 py-4 hover:bg-primary-dark transition-colors duration-500 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      "SENDING..."
                    ) : (
                      <>
                        無料で相談する
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-secondary mt-4">
                    3営業日以内に簡易提案をお送りします。
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
