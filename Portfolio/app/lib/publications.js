// app/lib/publications.js
// 業績データは public/{en,ja}/publications.json だけに書く。
// 作品（works.json）は "publications": ["<業績の id>", ...] で参照し、ここで実体に引き直す。

// 作品が参照する業績を、works.json に書いた順で返す。
// id の書き間違いや重複は、ページが黙って欠けないようビルド時にエラーにする。
export function publicationsOf(project, publications) {
  const byId = new Map();
  for (const p of publications) {
    if (!p.id) throw new Error(`publications.json: "id" のない業績があります（${p.title}）`);
    if (byId.has(p.id)) throw new Error(`publications.json: id "${p.id}" が重複しています`);
    byId.set(p.id, p);
  }
  return (project.publications ?? []).map((id) => {
    const pub = byId.get(id);
    if (!pub) {
      throw new Error(`works.json: 作品 "${project.id}" が参照する業績 "${id}" が publications.json にありません`);
    }
    return pub;
  });
}
