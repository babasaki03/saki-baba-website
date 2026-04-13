import Link from "next/link";

const siteLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Works" },
  { href: "/diagnose", label: "Diagnose" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services#ai-system", label: "AI System Development" },
  { href: "/services#claude-code", label: "Claude Code Course" },
  { href: "/services#web-consulting", label: "Web Consulting" },
  { href: "/services#web-creation", label: "Website Creation" },
  { href: "/services#ec-site", label: "EC Site Management" },
  { href: "/services#branding", label: "Branding" },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg text-footer-text">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* ブランド情報 */}
          <div>
            <h3 className="text-white text-lg tracking-[0.2em] font-normal mb-6">
              SAKI BABA
            </h3>
            <p className="text-sm leading-relaxed font-normal">
              AI & IT Strategist
              <br />
              Freelance
            </p>
          </div>

          {/* サイトマップ */}
          <div>
            <h4 className="text-white text-xs tracking-[0.2em] mb-6 uppercase">
              Navigation
            </h4>
            <ul className="space-y-3">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-normal hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* サービス */}
          <div>
            <h4 className="text-white text-xs tracking-[0.2em] mb-6 uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-normal hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 区切り線とコピーライト */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs font-normal tracking-wider">
            &copy; {new Date().getFullYear()} Saki Baba. All rights reserved.
          </p>
          <p className="text-xs font-normal tracking-wider">
            AI & IT Strategist / Freelance
          </p>
        </div>
      </div>
    </footer>
  );
}
