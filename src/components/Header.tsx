"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ナビゲーションリンク */
const navLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/services", label: "SERVICES" },
  { href: "/works", label: "WORKS" },
  { href: "/diagnose", label: "DIAGNOSE" },
  { href: "/contact", label: "CONTACT" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* スクロール検知でヘッダーの見た目を変える */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* ロゴ: ミニマルなテキストロゴ */}
          <Link href="/" className="group">
            <span className="text-lg tracking-[0.2em] font-black uppercase">
              Saki Baba
            </span>
          </Link>

          {/* デスクトップナビ */}
          <nav className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-xs tracking-[0.2em] text-secondary hover:text-foreground transition-colors duration-300 group"
              >
                {link.label}
                {/* ホバー時の下線アニメーション */}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary-dark group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* モバイル: ハンバーガー */}
          <button
            className="md:hidden p-2 relative w-8 h-8"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="メニューを開く"
          >
            <span
              className={`absolute left-0 block w-8 h-px bg-foreground transition-all duration-300 ${
                isOpen ? "top-1/2 rotate-45" : "top-2"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block w-8 h-px bg-foreground transition-all duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block w-8 h-px bg-foreground transition-all duration-300 ${
                isOpen ? "top-1/2 -rotate-45" : "bottom-2"
              }`}
            />
          </button>
        </div>
      </div>

      {/* フルスクリーンモバイルメニュー */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-background z-40 flex items-center justify-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <Link
                    href={link.href}
                    className="text-2xl tracking-[0.3em] font-black"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
