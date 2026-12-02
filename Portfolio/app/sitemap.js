// app/sitemap.js
// sitemap.xml をビルド時に作る（出力は /Portfolio/sitemap.xml）。
// 作品ページは works.json から拾うので、作品を足しても手で直す必要はない。
import worksEn from "@/public/en/works.json";
import worksJa from "@/public/ja/works.json";
import { SITE_URL } from "@/app/lib/site";

// 静的書き出し（output: "export"）で必要
export const dynamic = "force-static";

export default function sitemap() {
  const hasEn = new Set(worksEn.map((w) => w.id));
  const hasJa = new Set(worksJa.map((w) => w.id));

  // 英語版・日本語版の両方があるページは、互いを hreflang で結ぶ
  const entry = (path, en, ja) => {
    const enUrl = path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
    const jaUrl = `${SITE_URL}/ja${path}`;
    const both = en && ja ? { alternates: { languages: { en: enUrl, ja: jaUrl } } } : {};
    return [...(en ? [{ url: enUrl, ...both }] : []), ...(ja ? [{ url: jaUrl, ...both }] : [])];
  };

  const ids = [...new Set([...worksEn, ...worksJa].map((w) => w.id))];
  return [
    ...entry("", true, true),
    ...ids.flatMap((id) => entry(`/works/${id}`, hasEn.has(id), hasJa.has(id))),
  ];
}
