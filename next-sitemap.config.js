/** @type {import('next-sitemap').IConfig} */
module.exports = {
  // サイトマップ生成の設定（デプロイ後にURLを更新する）
  siteUrl: process.env.SITE_URL || "https://saki-baba-website.vercel.app",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  // robots.txt のカスタムポリシー
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
