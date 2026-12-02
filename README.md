# KanKusakabe.github.io

日下部 完 (Kan Kusakabe) の個人サイト。`main` に push すると GitHub Pages に公開される。

| 場所 | 内容 |
|---|---|
| `Portfolio/` | ポートフォリオ（Next.js）。更新方法は [Portfolio/README.md](Portfolio/README.md) |
| `news/` | ニュース・論文の要約ページ。GitHub Actions が毎日 5:17（日本時間）ごろに更新する |
| `generate_news.py` / `generate_papers.py` | `news/` のデータを作るスクリプト |
| `cuhkx/` | CUHK-X コンペの実験レポート |

## ニュースのスクリプトを手元で動かす

ルートに `.env` を作り、`GEMINI_API_KEY`（または `OPENAI_API_KEY`）を書いてから実行する。

```bash
uv run generate_news.py
```

## 決まりごと（AI エージェントも同じ）

- Python は必ず `uv run` で動かす（`python generate_news.py` は使わない）。
- パッケージを足すときは、スクリプト冒頭の `# /// script` と `requirements.txt` の両方に書く。
- `.env` と `.venv/` はコミットしない。
