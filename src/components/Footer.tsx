import Link from "next/link";

/* サイトマップリンク */
const siteLinks = [
  { href: "/about", label: "会社概要" },
  { href: "/services", label: "サービス" },
  { href: "/contact", label: "お問い合わせ" },
];

/* サービスリンク */
const serviceLinks = [
  { href: "/services#ai-system", label: "AIシステム開発" },
  { href: "/services#claude-code", label: "Claude Code講座" },
  { href: "/services#web-consulting", label: "Webシステム構築相談" },
  { href: "/services#web-creation", label: "Webサイト作成" },
  { href: "/services#ec-site", label: "ECサイト運営" },
  { href: "/services#branding", label: "ブランディング" },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg text-footer-text">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 会社情報 */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Saki Baba</h3>
            <p className="text-sm leading-relaxed">
              AI & IT Strategist / Freelance
              <br />
              AIとITの力で、ビジネスの可能性を広げます。
            </p>
          </div>

          {/* サイトマップ */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
              サイトマップ
            </h4>
            <ul className="space-y-2">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* サービス */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
              サービス
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Saki Baba. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
