"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useState } from "react";

/* バリデーションスキーマ */
const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.email("正しいメールアドレスを入力してください"),
  company: z.string().optional(),
  service: z.string().min(1, "ご相談内容を選択してください"),
  message: z.string().min(10, "10文字以上でお問い合わせ内容を入力してください"),
});

type ContactForm = z.infer<typeof contactSchema>;

/* サービス選択肢 */
const serviceOptions = [
  "AIシステム開発",
  "Claude Code講座",
  "Webシステム構築相談",
  "Webサイト作成",
  "ECサイト運営",
  "ブランディング",
  "その他",
];

/* 連絡先カード情報 */
const contactInfo = [
  {
    icon: Mail,
    title: "メール",
    description: "お気軽にメールでお問い合わせください",
    detail: "お問い合わせフォームをご利用ください",
  },
  {
    icon: MessageSquare,
    title: "無料相談",
    description: "初回のご相談は無料です",
    detail: "オンラインでの面談も対応可能",
  },
  {
    icon: Clock,
    title: "返信目安",
    description: "通常1〜2営業日以内にご返信",
    detail: "お急ぎの場合はその旨お伝えください",
  },
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  /* フォーム送信処理 */
  const onSubmit = async (data: ContactForm) => {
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
      <section className="pt-32 pb-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              Contact
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold">お問い合わせ</h1>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              ご相談・お見積りは無料です。お気軽にお問い合わせください。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== コンタクト情報カード ===== */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-border text-center"
              >
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-1">
                  {item.description}
                </p>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== お問い合わせフォーム ===== */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {isSubmitted ? (
              /* 送信完了メッセージ */
              <div className="bg-white rounded-2xl p-12 border border-border text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4">
                  送信ありがとうございます
                </h2>
                <p className="text-muted-foreground">
                  お問い合わせを受け付けました。
                  <br />
                  通常1〜2営業日以内にご返信いたします。
                </p>
              </div>
            ) : (
              /* お問い合わせフォーム */
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 sm:p-12 border border-border space-y-6"
              >
                <h2 className="text-2xl font-bold mb-2">
                  お問い合わせフォーム
                </h2>
                <p className="text-sm text-muted-foreground mb-8">
                  <span className="text-red-500">*</span>{" "}
                  は必須項目です
                </p>

                {/* お名前 */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("name")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    placeholder="山田 太郎"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* メールアドレス */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* 会社名 */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    会社名（任意）
                  </label>
                  <input
                    type="text"
                    {...register("company")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    placeholder="株式会社〇〇"
                  />
                </div>

                {/* ご相談内容 */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ご相談内容 <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register("service")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  >
                    <option value="">選択してください</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                {/* お問い合わせ内容 */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    お問い合わせ内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    {...register("message")}
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    placeholder="ご相談内容をご記入ください"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* 送信ボタン */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-primary text-white font-bold py-4 rounded-xl text-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    "送信中..."
                  ) : (
                    <>
                      送信する
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
