// app/lib/site.js
// 公開先の URL（末尾のスラッシュなし）。sitemap などで使う。
export const SITE_URL = "https://kankusakabe.github.io/Portfolio";

// 言語（locale）は "en" か "ja"。各ページ（app/**/page.js）がコンポーネントに locale として渡す。
// 英語はサイトの直下、日本語は /ja の下にある。
export const localeBase = (locale) => (locale === "ja" ? "/ja" : "");
export const otherLocale = (locale) => (locale === "ja" ? "en" : "ja");
