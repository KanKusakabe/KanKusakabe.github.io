# Portfolio

ポートフォリオサイト（Next.js）。`npm run dev` で手元で確認できる。

## 更新するファイル

| 変えたいもの | ファイル |
|---|---|
| 業績 | `public/{en,ja}/publications.json` |
| 作品ページ | `public/{en,ja}/works.json` |
| 自己紹介・経歴・スキル | `public/{en,ja}/common.json` |
| 連絡先・SNS | `public/contact.json` |
| CV | `latex/`（[latex/README.md](latex/README.md)） |

- **業績を足す**: `publications.json` に 1 件足す。`id` は英語版と日本語版で同じにする。作品ページにも出すなら、`works.json` のその作品の `"publications"` に `id` を足す。
- **作品を足す**: `works.json` に 1 件足し、サムネイルを `public/image/` に置いて `scripts/make-thumbs.sh` を実行する（カード用の小さい画像を作る）。

## ヒーロー写真を作り直す

元写真は `photo-sources` ブランチにある。

```bash
git restore --source=photo-sources -- Portfolio/face
Portfolio/scripts/make-hero.sh kan03 kan06
```
