"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/* 実績データ（詳細は後から差し替え） */
const projects = [
  {
    id: "project-01",
    num: "01",
    title: "",
    subtitle: "Brand Development",
    category: "ブランド開発 / 自社ブランド",
    images: 6,
  },
  {
    id: "project-02",
    num: "02",
    title: "",
    subtitle: "Brand Development",
    category: "ブランド開発 / 自社ブランド",
    images: 6,
  },
  {
    id: "project-03",
    num: "03",
    title: "",
    subtitle: "Brand Development",
    category: "ブランド開発 / 自社ブランド",
    images: 6,
  },
  {
    id: "project-04",
    num: "04",
    title: "",
    subtitle: "Brand Development",
    category: "ブランド開発 / 自社ブランド",
    images: 4,
  },
  {
    id: "project-05",
    num: "05",
    title: "",
    subtitle: "Brand Development",
    category: "ブランド開発 / 自社ブランド",
    images: 4,
  },
];

export default function WorksPage() {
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
              Works
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
              実績紹介
            </h1>
            <p className="text-sm text-secondary font-normal max-w-lg leading-relaxed">
              これまでに手がけたブランド開発・自社ブランドの制作実績をご紹介します。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== プロジェクト一覧 ===== */}
      <section className="pb-32 sm:pb-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="space-y-40">
            {projects.map((project, projectIndex) => (
              <motion.div
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="scroll-mt-24"
              >
                {/* プロジェクトヘッダー */}
                <div className="flex items-start justify-between mb-10 border-b border-border pb-6">
                  <div>
                    <span className="text-xs text-secondary tracking-wider">
                      {project.num}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black mt-2">
                      {project.title || "Project Title"}
                    </h2>
                    <p className="text-xs text-primary-dark tracking-wider mt-1">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="text-xs text-secondary tracking-wider hidden sm:block">
                    {project.category}
                  </span>
                </div>

                {/* 画像グリッド: プロジェクトごとに異なるレイアウト */}
                {projectIndex % 3 === 0 && (
                  /* レイアウトA: メイン大 + サブ2枚 + 下段3枚 */
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {/* メイン画像（大） */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-2 aspect-[16/10] bg-muted relative overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent group-hover:from-primary/30 transition-all duration-500" />
                        <div className="absolute bottom-6 left-6">
                          <span className="text-xs tracking-wider text-foreground/60">
                            Main Visual
                          </span>
                        </div>
                      </motion.div>
                      {/* サブ画像2枚（縦並び） */}
                      <div className="flex flex-col gap-4">
                        {[1, 2].map((i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="flex-1 bg-muted-light relative overflow-hidden group"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-light/20 to-transparent group-hover:from-primary-light/30 transition-all duration-500" />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    {/* 下段3枚 */}
                    <div className="grid grid-cols-3 gap-4">
                      {[3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.08 }}
                          className="aspect-square bg-muted-light relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:from-primary/20 transition-all duration-500" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {projectIndex % 3 === 1 && (
                  /* レイアウトB: 2カラム均等 + 横長1枚 + 下段3枚 */
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {[0, 1].map((i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: i * 0.1 }}
                          className="aspect-[4/3] bg-muted relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-transparent group-hover:from-primary/25 transition-all duration-500" />
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className="aspect-[21/9] bg-muted-light relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary-light/10 group-hover:from-primary/20 transition-all duration-500" />
                    </motion.div>
                    <div className="grid grid-cols-3 gap-4">
                      {[3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.08 }}
                          className="aspect-[3/4] bg-muted relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent group-hover:from-primary/20 transition-all duration-500" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {projectIndex % 3 === 2 && (
                  /* レイアウトC: フル幅1枚 + 下に2x2グリッド */
                  <div className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="aspect-[21/9] bg-muted relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/15 to-transparent group-hover:from-primary-dark/25 transition-all duration-500" />
                      <div className="absolute bottom-6 left-6">
                        <span className="text-xs tracking-wider text-foreground/60">
                          Key Visual
                        </span>
                      </div>
                    </motion.div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.08 }}
                          className="aspect-square bg-muted-light relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:from-primary/20 transition-all duration-500" />
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className="aspect-[16/7] bg-muted relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-light/15 to-primary/10 group-hover:from-primary-light/25 transition-all duration-500" />
                    </motion.div>
                  </div>
                )}

                {/* プロジェクト説明（空欄） */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-secondary uppercase mb-3">
                      Description
                    </p>
                    <div className="w-8 h-px bg-primary-dark mb-4" />
                    <p className="text-sm text-secondary font-normal leading-loose">
                      {/* 詳細は後から追加 */}
                      &nbsp;
                    </p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.2em] text-secondary uppercase mb-3">
                      Scope
                    </p>
                    <div className="w-8 h-px bg-primary-dark mb-4" />
                    <ul className="space-y-2">
                      <li className="text-sm text-secondary">Brand Strategy</li>
                      <li className="text-sm text-secondary">Visual Identity</li>
                      <li className="text-sm text-secondary">Graphic Design</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-32 sm:py-40 bg-muted">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <p className="text-xs tracking-[0.3em] text-secondary uppercase mb-4">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-black mb-6">
              ブランド開発のご相談は
              <br className="hidden sm:block" />
              お気軽にどうぞ
            </h2>
            <p className="text-sm text-secondary font-normal max-w-md mx-auto mb-12 leading-relaxed">
              自社ブランドの立ち上げ、既存ブランドのリニューアルなど、
              まずはお気軽にお問い合わせください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-foreground text-background text-sm tracking-wider px-10 py-4 hover:bg-primary-dark transition-colors duration-500"
            >
              CONTACT US
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
