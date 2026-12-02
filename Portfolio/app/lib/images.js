// app/lib/images.js
// 画像のパスを決める（サーバー側・ビルド時だけで使う）
import fs from "fs";
import path from "path";

// トップページのカードに使う画像。scripts/make-thumbs.sh が作った小さい WebP
// （public/image/thumb/<名前>.webp）があればそれを、無ければ元の画像を返す。
export function cardImage(thumbnail) {
  const small = `/image/thumb/${path.parse(thumbnail).name}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", small)) ? small : thumbnail;
}
