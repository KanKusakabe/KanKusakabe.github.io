window.papersData = {
  "updated_at": "2026-12-30 10:23 JST",
  "arxiv": [
    {
      "id": "2612.43157",
      "title": "Data Compression via Coding Agents",
      "url": "https://arxiv.org/abs/2612.43157",
      "pdf": "https://arxiv.org/pdf/2612.43157",
      "authors": [
        "Yaniv Leviathan"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.IT",
        "math.IT"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "We present a new data compression paradigm, where an autonomous coding agent synthesizes a self-contained decompressor program directly from the input file.",
      "signals": [],
      "headline": "自律的なコーディングエージェントによるデータ圧縮の新パラダイム",
      "what": "ファイルごとに自律型エージェントが、その入力データに特化した自己完結型の復元プログラム（デコンプレッサ）をゼロから作成する圧縮手法を提案しています。18種類の既存の最先端圧縮アルゴリズム（paq8px, zstd等）から最適なものを選択するオラクルを上回る圧縮率を目指します。",
      "enables": "Silesia Corpus全体において、既存の最良結果（1.032 bpb）を大きく下回る0.826 bpb（約22%のサイズ削減）を達成し、復元速度も5.1倍高速化しました。未知の最新ファイルに対しても一貫して高い性能を示しています。",
      "why_it_matters": "汎用的なアルゴリズムではなく、データの性質に合わせたコードをAIが自動生成することで、コルモゴロフ複雑性に根ざした理想的な圧縮に近づくことができます。",
      "tags": [
        "データ圧縮",
        "LLMエージェント",
        "アルゴリズム合成"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41783",
      "title": "ScalePSI: Maliciously Secure Authenticated Circuit-PSI with Hidden Intersection Cardinality",
      "url": "https://arxiv.org/abs/2612.41783",
      "pdf": "https://arxiv.org/pdf/2612.41783",
      "authors": [
        "Zhiyi Li",
        "Tianpei Lu",
        "Zhan Qin",
        "Yuejin Du",
        "Kui Ren"
      ],
      "categories": [
        "cs.CR"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "16 pages, 6 figures, 7 tables. Code, benchmarks, and Lean 4 proofs are available at https://github.com/litchi-leeDUT/ScalePSI",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "first dedicated two-party maliciously secure Circuit-PSI protocol that hides intersection cardinality",
      "signals": [],
      "headline": "積集合の要素数を隠蔽しつつ認証付き計算を行う安全なCircuit-PSIプロトコルScalePSI",
      "what": "2者間の集合の共通部分に対して任意の関数を評価するCircuit-PSIにおいて、共通部分のサイズ（カーディナリティ）を隠蔽したまま計算を行うScalePSIを提案しています。5層のゼロテストや代数的チェックを用いることで、悪意のある攻撃者に対しても安全性を保証する初の専用プロトコルです。",
      "enables": "要素数2^16の設定において、既存のMcPSIと比較して通信量を58.3%削減し、オンライン実行速度を2.22倍〜2.87倍高速化しました。LAN環境では1.09秒で処理が完了します。",
      "why_it_matters": "共通部分の内容だけでなく、そのサイズ自体も機密情報であるシナリオにおいて、実用的な速度と通信効率でプライバシーを保護できます。",
      "tags": [
        "秘密計算",
        "プライバシー保護",
        "暗号プロトコル"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42348",
      "title": "Guidance Does Not Extrapolate: Resolution-Equivariant Guidance for Diffusion Transformers",
      "url": "https://arxiv.org/abs/2612.42348",
      "pdf": "https://arxiv.org/pdf/2612.42348",
      "authors": [
        "Pourya Moghadam"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "18 pages, 12 figures, 10 tables. Code, job files and scored results: https://github.com/Pourya-Moghadam/resolution-equivariant-guidance",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "REG leads the re-tuned weight by +6.6 HPS on Lumina-Image 2.0 at 4K and +5.4 on Qwen-Image at 3K, in every category.",
      "signals": [],
      "headline": "拡散トランスフォーマーの高解像度化における生成品質崩壊を防ぐREG手法",
      "what": "Diffusion Transformerを高解像度で推論する際、Classifier-Free Guidance (CFG) が適切に機能しなくなる問題を特定しました。これに対処するため、複数の解像度帯域ごとにガイダンスを動的に調整するトレーニング不要のResolution-Equivariant Guidance (REG) を提案しています。",
      "enables": "Lumina-Image 2.0において、3Kから6Kの解像度で高い画質指標（HPS）を維持し、従来のCFGが崩壊する条件下でも高いテキスト整合性と質感を保ちました。追加計算コストはわずか4-14%です。",
      "why_it_matters": "学習時より遥かに高い解像度での生成において、再学習なしで品質を劇的に向上させる標準的な解決策となり得ます。",
      "tags": [
        "拡散モデル",
        "画像生成",
        "解像度拡張"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.44913",
      "title": "KV-Kashin: Codebook-Free Two-Bit KV-Cache Compression",
      "url": "https://arxiv.org/abs/2612.44913",
      "pdf": "https://arxiv.org/pdf/2612.44913",
      "authors": [
        "Talgat Daulbaev",
        "Ivan Oseledets"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "KV-Kashin expands KV capacity by 6.9x over BF16, achieving up to 1.3x end-to-end throughput",
      "signals": [],
      "headline": "コードブック不要の高速かつ高精度な2ビットKVキャッシュ量子化KV-Kashin",
      "what": "LLMのKVキャッシュのうち、Key（キー）を要素あたり2ビットに圧縮する手法です。コードブック（参照表）を使わず、2つのサインベクトルとスカラーゲイン、およびランダム化DCT基底を用いることで、デコード時のルックアップを不要にしつつ、クエリ重み付きのサイン精緻化によって高い精度を維持します。",
      "enables": "BF16と比較してKV容量を6.9倍に拡大し、エンドツーエンドのスループットを最大1.3倍、デコード速度を最大2.26倍高速化しました。32Kトークンの長文ベンチマークにおいて、他の2ビット手法を上回る精度を達成しています。",
      "why_it_matters": "推論速度を低下させる原因となるコードブックの使用を避けることで、メモリ節約と速度向上の両立を高いレベルで実現しています。",
      "tags": [
        "LLM",
        "量子化",
        "推論加速"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.45079",
      "title": "LEND: Ultra-Long-Context Speculative Decoding Needs Only One Reader",
      "url": "https://arxiv.org/abs/2612.45079",
      "pdf": "https://arxiv.org/pdf/2612.45079",
      "authors": [
        "Xiaolin Lin",
        "Jingcun Wang",
        "Kai-Chiang Wu",
        "Bing Li",
        "Grace Li Zhang"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "31 pages, 11 figures, 30 tables",
      "hf_upvotes": 6,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "trained only with inputs of up to 4K tokens, they handle up to 1M tokens, over 200 times longer",
      "signals": [],
      "headline": "超長文の投機的デコードにおいてターゲットモデルの注意機構を流用するLEND",
      "what": "超長文の投機的デコードにおいて、小さなドラフトモデルがターゲットモデルのKVキャッシュを直接参照するLEND手法を提案しています。ターゲットモデルの一部のAttentionヘッドがコンテキスト全体を読み取る役割を果たしているという発見に基づき、ドラフトモデルがそのヘッドを「借りる」ことで、短いコンテキストでのみ学習されたモデルを長文に対応させます。",
      "enables": "4Kトークンまでしか学習されていないドラフトモデルを、100万トークンの入力に適用可能にしました。1Mトークンの設定でターゲットモデルのみの場合と比較して3.1〜3.4倍のデコード速度を達成しました。",
      "why_it_matters": "ドラフトモデルを長文用に再学習したり、巨大なKVキャッシュを個別に持たせたりすることなく、効率的に投機的デコードの恩恵を長文領域へ拡張できます。",
      "tags": [
        "LLM",
        "投機的デコード",
        "長文推論"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.45239",
      "title": "OmniRUA: A Unified Model for Real-Time and Full-Duplex Robot-Use Agents",
      "url": "https://arxiv.org/abs/2612.45239",
      "pdf": "https://arxiv.org/pdf/2612.45239",
      "authors": [
        "Yixiang Zhu",
        "Chenxi Xu",
        "Jiangtao Xu",
        "Yonghan Jiang",
        "Ruilong Wu",
        "Yusong Hu"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "17 pages (8 pages main text + references and appendix), 4 main figures. Project page: https://boss-server-ops.github.io/OmniRUA-Page/ | Code: https://github.com/boss-server-ops/OmniRUA | Models: https://huggingface.co/heart666888/OmniRUA-9B and https://huggingface.co/heart666888/OmniRUA-27B",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "single-GPU OmniRUA-9B monitors at 27-35 Hz on one RTX 5090, issues an arm-halt command in 57-85 ms",
      "signals": [],
      "headline": "リアルタイム・全二重のロボット操作を実現する統合マルチモーダルモデルOmniRUA",
      "what": "音声割り込みや継続的な監視が可能な全二重（Full-Duplex）型のロボット操作モデルです。視覚・言語・音声を単一のモデルで統合し、非同期的なKVキャッシュのバックフィル（埋め戻し）や、割り込み時のロールバック機能を備えることで、遅延の少ない双方向インタラクションを実現します。",
      "enables": "RTX 5090 1枚で27-35 Hzの監視動作を行い、割り込みから57-85 msという極短時間でアームの停止コマンドを発行できます。ノイズ環境下での音声コマンド理解においても既存のASRパイプラインを大幅に上回る精度を示しました。",
      "why_it_matters": "「発話が終わるまで待機する」という従来の対話サイクルの限界を打破し、人間とロボットがリアルタイムで協力するための基盤技術となります。",
      "tags": [
        "ロボティクス",
        "マルチモーダルLLM",
        "リアルタイム制御"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43926",
      "title": "Vibe-Attention: A Silicon-Validated 28 nm Attention Chip Designed and Taped Out with AI Agents in Three Days",
      "url": "https://arxiv.org/abs/2612.43926",
      "pdf": "https://arxiv.org/pdf/2612.43926",
      "authors": [
        "Zhishuai Zhang",
        "Zengchun Chen"
      ],
      "categories": [
        "cs.AR",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "7 pages, 6 figures, 3 tables. Code and data: https://github.com/cascode-ai/vibe-attention-rtl",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "AI coding agents led the design under the supervision of two designers, from specification to tape-out",
      "signals": [],
      "headline": "AIエージェントが3日間で設計・テープアウトまで完遂した28nm Attentionチップ",
      "what": "LLMの基本要素であるINT8のAttentionヘッドを計算するハードウェアアクセラレータ「Vibe-Attention」の設計報告です。仕様策定からRTL設計、テストベンチ作成、物理設計（配置配線）までをAIエージェントが主導し、わずか3日間で完了させました。28nmプロセスで実際に製造され、動作が検証されています。",
      "enables": "製造されたチップは390 MHzで動作し、45万点以上のテストデータにおいてリファレンスモデルとビット単位で一致する演算精度を実証しました。その後のエージェントによる再設計では、乗算器の利用率を28.3%から98.5%へ改善し、13.9倍の高速化を達成しました。",
      "why_it_matters": "チップ設計という高度な専門性と期間を要するプロセスを、AIエージェントが劇的に短縮し、かつ実用可能な品質で完遂できることを証明しました。",
      "tags": [
        "ハードウェア設計",
        "AIエージェント",
        "LLMアクセラレータ"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41600",
      "title": "LyapEvolve: Recursive LLM Self-Improvement via Feedback Prompting for Lyapunov-Based Control Synthesis",
      "url": "https://arxiv.org/abs/2612.41600",
      "pdf": "https://arxiv.org/pdf/2612.41600",
      "authors": [
        "Haohan Zou",
        "Xiyuan Zhang",
        "Jorge I. Poveda",
        "Yuanyuan Shi"
      ],
      "categories": [
        "cs.RO",
        "cs.SY",
        "eess.SY"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "44 pages (10 + 34), preprint for discussion",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "LyapEvolve improves the certified ROA region over representative baselines by 314%. 41%, and 200% on average",
      "signals": [],
      "headline": "LLMの再帰的自己改善を用いた非線形制御のリアプノフ関数とコントローラの共同合成",
      "what": "LLMがリアプノフ関数と制御器のペアを提案し、階層的評価器が検証・修正を繰り返す再帰的自己改善フレームワークLyapEvolveを提案しています。検証結果をプロンプトにフィードバックし、アーカイブを適応的に管理することで、安定性が保証された収束領域（ROA）を最大化します。",
      "enables": "20種類の非線形システムにおいて、既存手法と比較してROAを平均200%から314%拡大しました。8Dのクアッドコプタ制御では、検証速度を10.3倍高速化しつつ2.4倍大きなROAを認定することに成功しました。",
      "why_it_matters": "従来は設計が困難だった複雑な非線形システムやハイブリッドシステムに対し、LLMと形式検証を組み合わせることで数学的保証付きの制御器を自動生成できます。",
      "tags": [
        "ロボット制御",
        "LLM",
        "形式検証"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42551",
      "title": "Masonry Dojo: Evaluating General-Purpose Large Language Models as Robot Policies for Precision Tasks in Construction",
      "url": "https://arxiv.org/abs/2612.42551",
      "pdf": "https://arxiv.org/pdf/2612.42551",
      "authors": [
        "Kichang Choi",
        "Hongjo Kim"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "27 pages, 6 figures, 8 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "Claude Opus 5.6 placed all three brick centers within 5 mm of their targets along both wall axes in all 20 main scenes.",
      "signals": [],
      "headline": "汎用LLMを用いたミリ単位の精度を要求される建設ロボットの動作制御",
      "what": "建設現場でのレンガ積み作業を模したベンチマークMasonry Dojoにおいて、事前学習済みの汎用LLMをロボットポリシーとして評価しています。タスク固有のデモンストレーションなしで、観察データとテキスト指示のみからLLMがアクションを直接選択します。",
      "enables": "Claude Opus 5.6は、全てのテストシーンにおいてレンガを目標位置から5mm以内の精度で配置することに成功しました。これは100個の専門家データで学習したDiffusion Policyなどの既存手法を凌駕する結果です。",
      "why_it_matters": "高精度が要求される建設タスクにおいても、大量のデータセットを構築することなく、LLMの推論能力だけで実用レベルの制御が可能であることを示しています。",
      "tags": [
        "ロボティクス",
        "LLM",
        "建設自動化"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43545",
      "title": "Feasibility Before Optimality: Feasibility-Aligned Policy Optimization for End-to-End LLM-Based Combinatorial Optimization",
      "url": "https://arxiv.org/abs/2612.43545",
      "pdf": "https://arxiv.org/pdf/2612.43545",
      "authors": [
        "Zikang Yu",
        "Jinbiao Chen",
        "Jiahai Wang",
        "Jianpeng Zhou"
      ],
      "categories": [
        "cs.AI",
        "cs.CL",
        "cs.LG"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We propose Feasibility-Aligned Policy Optimization (FAPO), which separates feasible and infeasible samples into two advantage channels.",
      "signals": [],
      "headline": "実行可能性と目的関数を個別に最適化する組合せ最適化向けLLMファインチューニング",
      "what": "LLMによる組合せ最適化において、制約充足（実行可能性）と目的関数の品質を分離して学習するFeasibility-Aligned Policy Optimization (FAPO) を提案しています。Group Relative Policy Optimization (GRPO) をベースに、実行可能な解と不可能な解を異なるアドバンテージチャネルで処理し、不可能な解を自動修正して学習に用いるターゲット拡張も導入しています。",
      "enables": "5つのNP困難な問題において、GRPOベースラインと比較して実行可能性を改善し、Best-of-8デコード設定で100%の実行可能性を達成しました。同時に、目的関数の品質においても競争力のある結果を示しました。",
      "why_it_matters": "LLMが生成する解が制約に違反しやすいという課題を、強化学習の報酬設計とサンプル活用の工夫によって克服しています。",
      "tags": [
        "組合せ最適化",
        "強化学習",
        "LLM"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43859",
      "title": "Venice: Universal Spectral Rate-Distortion Quantization Framework for Vector Search",
      "url": "https://arxiv.org/abs/2612.43859",
      "pdf": "https://arxiv.org/pdf/2612.43859",
      "authors": [
        "Thomas Vecchiato",
        "Ji\\v{r}\\'i I\\v{s}a",
        "Rastislav Lenhardt"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.DB",
        "cs.IT",
        "math.IT"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Venice transforms anisotropic embeddings into decoupled sub-vectors of uniform sensitivity through closed-form spectral decorrelation, water-filling rate allocation",
      "signals": [],
      "headline": "スペクトル解析によりベクトル検索の量子化精度を向上させる汎用フレームワークVenice",
      "what": "高次元ベクトル検索のための量子化を改善する、汎用的なスペクトル変換フレームワークです。実世界の埋め込みベクトルが持つ相関性や異方性を、Shannonのレート歪み理論に基づきデコレレーション（無相関化）し、最適なビット割り当てを行うことで、既存の任意の量子化手法（PQ等）をラップして精度を向上させます。",
      "enables": "1ビットから4ビットの極低ビット環境において、既存手法のRecall損失を最大93%削減しました。特に精度の崩壊が起きやすい超低ビット量子化器の性能を大幅に回復させます。",
      "why_it_matters": "大規模な検索システムにおいて、メモリ使用量を抑えつつ、数学的な根拠に基づいた変換によって検索精度を劇的に改善できます。",
      "tags": [
        "ベクトル検索",
        "量子化",
        "情報理論"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43352",
      "title": "DRF: Deterministic Residual Flow for Few-Step Pansharpening",
      "url": "https://arxiv.org/abs/2612.43352",
      "pdf": "https://arxiv.org/pdf/2612.43352",
      "authors": [
        "Shiqi Cao",
        "Shangqi Deng",
        "Liang-Jian Deng"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted for oral presentation at AAAI 2027. 14 pages and 6 figures, including supplementary material",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Across WorldView-3, GaoFen-2, and QuickBird, DRF sets new state-of-the-art reduced-resolution fidelity and stays competitive at full resolution in one network evaluation",
      "signals": [
        "Oral等"
      ],
      "headline": "パンシャープニングを単一ステップで高速・高精度に行うDeterministic Residual Flow",
      "what": "衛星画像の低解像度マルチスペクトル画像と高解像度パンクロマチック画像を統合するパンシャープニングにおいて、決定論的な残差フィールドの加算として輸送を定式化するDeterministic Residual Flow (DRF) を提案しています。軽量な確率的拡散プライアを正則化として用い、単一ステップでの推論を実現します。",
      "enables": "500ステップのサンプリングを行う従来の拡散モデルとほぼ同等の精度を、わずか1ステップ（約0.07秒）で達成しました。WorldView-3などの主要な衛星データセットにおいてSOTAの忠実度を記録しています。",
      "why_it_matters": "拡散モデルの高品質な生成能力を維持しつつ、パンシャープニングという幾何学的制約の強いタスクにおいて極端な推論高速化を実現しました。",
      "tags": [
        "画像処理",
        "拡散モデル",
        "リモートセンシング"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41475",
      "title": "Training Deep Networks as Teams of Reinforcement Learning Agents",
      "url": "https://arxiv.org/abs/2612.41475",
      "pdf": "https://arxiv.org/pdf/2612.41475",
      "authors": [
        "Stephen Chung",
        "Wenyu Du"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.NE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages. Project page: https://dualverse-ai.github.io/adaptive-noise-control/. Part of the Autonomous Research Program: https://dualverse.ai/auto_research",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "treats each stochastic binary neuron as a reinforcement-learning (RL) agent rewarded for increasing its outgoing weights.",
      "signals": [],
      "headline": "各ニューロンをRLエージェントと見なすWeight Maximizationによる逆伝播フリーな深層学習",
      "what": "誤差逆伝播法（Backpropagation）の代わりに、各確率的バイナリニューロンを強化学習エージェントとして扱うWeight Maximization (WM) を深層ネットワークに拡張する手法です。局所的なメカニズムであるAdaptive Noise Control (ANC) を導入し、層をまたぐ分散の増大を抑制することで、学習の安定化を図ります。",
      "enables": "8層のニューラルネットワークにおいて、MinAtarで逆伝播法の100.8%のスコアを達成し、5つのAtariゲームでは97.4%の性能に到達しました。また、3つの教師あり学習タスクにおいても逆伝播法の99.4%の性能を示しました。",
      "why_it_matters": "微分可能性や逆伝播フェーズを必要としない生物学的に妥当な学習則が、深層ネットワークにおいても性能を維持しながらスケールすることを示唆しています。",
      "tags": [
        "強化学習",
        "ニューラルネットワーク",
        "バイオインスパイアードアルゴリズム"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41525",
      "title": "Back to State: Explicit Physical State World Models for Continuous Control",
      "url": "https://arxiv.org/abs/2612.41525",
      "pdf": "https://arxiv.org/pdf/2612.41525",
      "authors": [
        "Youyuan Long",
        "G\\\"okhan Solak",
        "Heng Zhang",
        "Arash Ajoudani"
      ],
      "categories": [
        "cs.LG",
        "cs.RO"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at ICLR 2027. Project page: https://longyouyuan.github.io/back-to-state/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "achieving an average return 2.2% higher than the strongest baseline, while enabling these constraint-aware and transferable control capabilities.",
      "signals": [],
      "headline": "明示的な物理状態の予測を可能にする連続制御用ワールドモデルS-TD-MPC",
      "what": "タスク指向の潜在ダイナミクスを学習しつつ、正規化された物理状態を直接伝搬させるState TD-MPC (S-TD-MPC) を提案しています。各ステップで潜在特徴量を再計算し物理状態と統合することで、高い表現力を維持しながら、想像上の軌跡に対して物理的セマンティクスを付与します。",
      "enables": "TD-MPCファミリーと同等の性能を維持しつつ、最強のベースラインと比較して平均リターンを2.2%向上させました。これにより、学習済みモデルのゼロショット移転、実行時の状態制約の適用、解析的な報酬評価が可能になります。",
      "why_it_matters": "従来の潜在空間のみの計画では困難だった「物理的な状態の予測」を可能にすることで、安全制約や環境変化への対応力を高めています。",
      "tags": [
        "モデルベース強化学習",
        "連続制御",
        "ワールドモデル"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41569",
      "title": "MemLoop: Agentic Long-Video Understanding with Active Multimodal Memory",
      "url": "https://arxiv.org/abs/2612.41569",
      "pdf": "https://arxiv.org/pdf/2612.41569",
      "authors": [
        "Yifan Jiang",
        "Jayakrishnan Unnikrishnan",
        "Rohit Gupta",
        "Zhimin Chen",
        "Bhagyashree Puranik",
        "Rui Zhao"
      ],
      "categories": [
        "cs.CV",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "improves Qwen2.5-VL-7B and Qwen3-VL-8B by 12.0% and 10.2% on average, setting the state of the art among agentic models on each",
      "signals": [],
      "headline": "アクティブなマルチモーダルメモリの反復ループによる長尺動画の高度な理解",
      "what": "質問に関連するフレームのサンプリングと外部メモリへの証拠記録を繰り返すエージェント型フレームワークMemLoopを提案しています。また、ループごとの報酬割り当てを最適化するLoop-Aligned GRPO (LA-GRPO) という新しい学習手法を導入しています。",
      "enables": "Qwen2.5-VL-7BおよびQwen3-VL-8Bの性能を平均10%以上向上させ、4つの長尺動画ベンチマークでSOTAを達成しました。10倍以上のパラメータを持つモデルを凌駕する性能を示しています。",
      "why_it_matters": "コンテキストウィンドウの制限を超えて視覚情報を蓄積・活用できるため、数時間の動画でも重要な情報を逃さず推論できるようになります。",
      "tags": [
        "ビデオ理解",
        "マルチモーダルLLM",
        "エージェント"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41677",
      "title": "Agree to Trust, Disagree to Diffuse: Few-Shot Industrial Anomaly Detection Based on Multi-View Consensus Equilibrium",
      "url": "https://arxiv.org/abs/2612.41677",
      "pdf": "https://arxiv.org/pdf/2612.41677",
      "authors": [
        "Rundong Xian",
        "Siqi Wang",
        "Guangpu Wang",
        "Yuanze Hu",
        "Sha He",
        "Jie Liu"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "MVCE consistently achieves state-of-the-art performance, surpassing the strongest baseline by up to 5.8 percentage points in image-level AUROC.",
      "signals": [],
      "headline": "複数ビューの合意形成により偽陽性を抑える学習不要の工業用異常検知手法MVCE",
      "what": "複数の異常検知パラダイムから得られる異常マップを統合するMulti-View Consensus Equilibrium (MVCE) を提案しています。「真の欠陥では合意し、偽陽性では意見が分かれる」という観察に基づき、合意度が高い場所を信頼し、低い場所は周辺から拡散させるAgreement-guided Consensus Equilibrium (ACE) メカニズムを採用しています。",
      "enables": "MVTec ADやVisAなどのデータセットにおける1, 2, 4-shot設定で、最強のベースラインをAUROCで最大5.8ポイント上回る性能を達成しました。画像レベルの検出精度で一貫してSOTAを記録しています。",
      "why_it_matters": "追加の学習を必要とせず、既存の複数の異常検知手法を組み合わせるだけで、偽陽性を効果的に抑制し、境界の鋭い異常検知が可能になります。",
      "tags": [
        "異常検知",
        "コンピュータビジョン",
        "Few-shot学習"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41707",
      "title": "The Speed--Accuracy--Diversity Trilemma in Diffusion Language Models",
      "url": "https://arxiv.org/abs/2612.41707",
      "pdf": "https://arxiv.org/pdf/2612.41707",
      "authors": [
        "Rongyao Cai",
        "Tian Zhou",
        "Linxiao Yang",
        "Wenwei Wang",
        "Bingqing Peng",
        "Kexin Zhang"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Preprint. 47 pages, 5 figures",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We provide the first formal proof of a Speed-Accuracy-Diversity Trilemma in factorized dLLMs.",
      "signals": [],
      "headline": "離散拡散言語モデルにおける速度・精度・多様性のトレードオフの解明と改善",
      "what": "離散拡散言語モデル (dLLM) において、並列デコードの高速化が生成の精度と多様性を損なう「三すくみ（Trilemma）」の関係を理論的に証明しました。この制約を打破するため、逐次生成と並列生成を切り替えるSE-PTスケジューリングと、エントロピーを用いたH-Gated手法を提案しています。",
      "enables": "H-Gatedを用いることで、95%の多様性を維持したまま、逐次デコードに近い精度を1.61倍の速度で実現しました。SE-PTは並列と逐次の性能ギャップの76.5%〜92.1%を解消します。",
      "why_it_matters": "自己回帰モデルに対するdLLMの利点である並列性を維持しつつ、性能劣化を理論に基づき効率的に回避する指針を与えています。",
      "tags": [
        "拡散モデル",
        "LLM",
        "推論加速"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41831",
      "title": "Kanon: Infrastructure-Level Recursive Self-Improvement for LLM Accelerator Kernels",
      "url": "https://arxiv.org/abs/2612.41831",
      "pdf": "https://arxiv.org/pdf/2612.41831",
      "authors": [
        "InfynAI Kanon Team"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Kanon outperforms stock CANN on all 136 tasks at 2.35x, 2.39x, and 1.56x workload-weighted harmonic speedup",
      "signals": [],
      "headline": "ハードウェア性能を最大化するLLMアクセラレータカーネルの再帰的自己改善オプティマイザ",
      "what": "特定のNPUアーキテクチャに対して、プロファイリングデータと木探索を組み合わせて最適なカーネルスケジュールを合成・調整するKanonを提案しています。検証済みの戦略をナレッジベースに蓄積し、複数のチップ世代や演算子間で共有することで自己改善を繰り返します。",
      "enables": "Ascend NPUにおいて、標準的なライブラリ（CANN）に対し平均1.56倍〜2.39倍の高速化を達成しました。推論全体で1.31倍〜4.26倍の加速を実現し、MoEのデコード時間を大幅に短縮しました。",
      "why_it_matters": "LLMアーキテクチャの進化にベンダーのライブラリ開発が追いつかない課題を、AIエージェントによる自動最適化で解決します。",
      "tags": [
        "LLM",
        "推論加速",
        "コンパイラ"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41858",
      "title": "CADre: Agentic CAD Reverse Engineering via Programmatic Geometry Inspection",
      "url": "https://arxiv.org/abs/2612.41858",
      "pdf": "https://arxiv.org/pdf/2612.41858",
      "authors": [
        "Chung-Shien Brian Wang",
        "Ruyu Wang",
        "Jonas K\\\"alble",
        "Dan Zhang",
        "Jiayi Wang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "our system substantially outperforms prior state-of-the-art methods by up to 39 IoU points on the hardest shapes.",
      "signals": [],
      "headline": "3Dエンコーダ不要のプログラム生成と視覚検査によるCAD形状のリバースエンジニアリング",
      "what": "静止した3D形状から編集可能なCADプログラム（Pythonコード）を復元するCADreを提案しています。LLMがプログラムを書いて寸法を測定したりレンダリング結果を確認したりするマルチエージェント構成をとることで、3Dエンコーダの学習を回避し、フロンティアLLMを直接利用します。",
      "enables": "3つのCADデータセットにおいて、最も難易度の高い形状で従来のSOTAを最大39 IoUポイント上回る精度を達成しました。",
      "why_it_matters": "大規模な3Dデータの事前学習を必要とせず、汎用LLMがツール（レンダラーやコード実行環境）を使うことで複雑な幾何学的タスクを解けることを示しています。",
      "tags": [
        "CAD",
        "LLM",
        "リバースエンジニアリング"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42035",
      "title": "Training thermodynamic computers by backpropagation",
      "url": "https://arxiv.org/abs/2612.42035",
      "pdf": "https://arxiv.org/pdf/2612.42035",
      "authors": [
        "Huilin Wang",
        "Weibing Deng"
      ],
      "categories": [
        "stat.ML",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "19 pages including Supplemental Material; 4 main figures, 3 supplemental figures and 3 supplemental tables. Main figures and plotting files: https://github.com/wanghuilin8/thermodynamic-backpropagation",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we show that backpropagation through simulated stochastic trajectories learns reciprocal physical interactions directly from task labels",
      "signals": [],
      "headline": "誤差逆伝播法を用いた熱力学コンピュータの学習による超低消費電力演算の実現",
      "what": "物理的な自由度の確率的な変動を利用する熱力学コンピュータにおいて、誤差逆伝播法を用いて非線形タスクのための物理的相互作用を直接学習する手法を提案しています。シミュレーションされた確率的軌跡を通じて、タスクラベルから直接物理パラメータを最適化します。",
      "enables": "MNIST数字認識において、デジタルネットワークと比較して、1決定あたりの熱消費を約500万倍低減できると推定されています。ノイズ下での学習により認識精度が向上し、変動も抑制されることが確認されました。",
      "why_it_matters": "従来のデジタル計算の限界を超える低消費電力なハードウェアを、深層学習と同じ標準的な最適化手法でプログラムできる経路を確立しました。",
      "tags": [
        "熱力学計算",
        "誤差逆伝播法",
        "次世代ハードウェア"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42104",
      "title": "SPIN-BO: Source-Guided Protein-Protein Interaction Discovery for New Targets",
      "url": "https://arxiv.org/abs/2612.42104",
      "pdf": "https://arxiv.org/pdf/2612.42104",
      "authors": [
        "Chenyu Bi",
        "Yun Wang",
        "Xiaowen Xie",
        "Molei Liu"
      ],
      "categories": [
        "stat.ML",
        "cs.LG",
        "q-bio.BM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "mean optimum-success rate of 95.0% at 200 target assays, compared with 73.3% for target-only Bayesian optimization",
      "signals": [],
      "headline": "ベイズ最適化とソース統合による新ターゲット向けタンパク質相互作用の効率的探索",
      "what": "新しいタンパク質ターゲットに対する変異体探索において、既存の類縁ターゲットの相互作用データを活用するSPIN-BOを提案しています。適応的に校正されたソース応答平均と、事前学習済み言語モデルを用いた表現学習の2つの転送メカニズムをベイズ最適化に組み込んでいます。",
      "enables": "54件の探索タスクにおいて、200回の実験で95.0%の確率で最適変異体を発見しました。これはターゲットデータのみを使用する場合の73.3%を有意に上回る性能です。",
      "why_it_matters": "実験コストが高い新規ターゲットに対し、過去の知見を数学的に厳密な方法で転送することで、実験回数を大幅に削減しつつ高機能な変異体を特定できます。",
      "tags": [
        "バイオインフォマティクス",
        "ベイズ最適化",
        "タンパク質設計"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42594",
      "title": "PanoSpec: Draft-as-Prior for Communication-Efficient Speculative Decoding with KV Cache Offloading",
      "url": "https://arxiv.org/abs/2612.42594",
      "pdf": "https://arxiv.org/pdf/2612.42594",
      "authors": [
        "Hengrui Lu (Xidian University)",
        "Xiang Li (Xidian University)",
        "Wenjie Li (Hebei Normal University)",
        "Kai Fan (Xidian University)"
      ],
      "categories": [
        "cs.LG",
        "cs.IT",
        "math.IT"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "18 pages, 4 figures, 12 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "PanoSpec improves single-GPU decoding throughput by 37.5%-55.9% over the fastest sparse or quantized drafting baseline",
      "signals": [],
      "headline": "KVキャッシュの通信量を削減する高効率な投機的デコード手法PanoSpec",
      "what": "長文推論における投機的デコード（Speculative Decoding）において、GPUとホスト間のKVキャッシュ転送を最小化するPanoSpecを提案しています。量子化されたKVキャッシュをドラフトとして利用し、不足するビットのみを短縮コードで転送することで、ビットレベルで正確な復元を低帯域で実現します。",
      "enables": "既存の量子化・スパースドラフト手法と比較して、シングルGPUでのデコードスループットを37.5%〜55.9%向上させました。",
      "why_it_matters": "メモリ帯域がボトルネックとなる長文推論において、通信の効率化を通じて推論速度を大幅に改善できます。",
      "tags": [
        "LLM",
        "投機的デコード",
        "推論加速"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43420",
      "title": "FloodGate: Request Reordering and Throttled Admission for Offline LLM Batch Inference",
      "url": "https://arxiv.org/abs/2612.43420",
      "pdf": "https://arxiv.org/pdf/2612.43420",
      "authors": [
        "Huibing Dong",
        "David H. C. Du"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We present Floodgate, a scheduler for offline batches that exploits advance knowledge of the whole workload.",
      "signals": [],
      "headline": "オフラインバッチ推論のスループットを最大化するリクエスト順序制御スケジューラ",
      "what": "LLMのバッチ処理において、将来のリクエスト全容が既知であることを利用し、リクエストの順序変更と動的な入場制限を行うFloodGateを提案しています。PrefillとDecodeのステップを混合させてGPUの演算強度を飽和させ、KVキャッシュのオーバーフローによる再計算（プリエンプション）を事前に回避します。",
      "enables": "vLLMのデフォルト設定と比較して、エンドツーエンドの処理時間を最大19.6%（平均11.4%）短縮し、KVキャッシュの再計算を83%削減しました。GPUの利用効率を理論上の飽和点の86%まで引き上げました。",
      "why_it_matters": "オンラインServing向けに設計された既存のスケジューラをオフラインバッチに最適化することで、計算リソースの無駄を最小限に抑えスループットを最大化できます。",
      "tags": [
        "LLM",
        "スケジューリング",
        "システム最適化"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43877",
      "title": "ISPO: Correcting Policy-Induced Value Lag in PPO via Importance-Sampled Policy Shifts",
      "url": "https://arxiv.org/abs/2612.43877",
      "pdf": "https://arxiv.org/pdf/2612.43877",
      "authors": [
        "Yichen Luo",
        "Dongxiao Hu",
        "Sichao Liu",
        "Ming Xiao",
        "Zhibo Pang"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted by International Conference On Learning Representations (ICLR) 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We propose Importance-Sampled Policy-Shift Optimization (ISPO). We construct a PINN-style evaluation residual per transition based on the policy evaluation PDE",
      "signals": [],
      "headline": "PPOにおける方策更新と価値関数のズレを補正するISPO手法",
      "what": "PPOなどの方策オン型強化学習において、方策が更新された直後に価値関数（Critic）が古い方策に適合したままになる「値の遅延（Value Lag）」を補正するISPOを提案しています。重点サンプリングを用いた1ステップの補正項を導入することで、Criticを現在の最新の方策に即座に適応させます。",
      "enables": "MuJoCoベンチマークやロボット操作タスクにおいて、追加の環境相互作用や学習パラメータなしで、最終的なリターンをPPO比で10%〜100%向上させました。",
      "why_it_matters": "アルゴリズムの複雑さや計算コストをほとんど増やさずに、Actor-Critic手法の学習効率と安定性を大幅に高めることができます。",
      "tags": [
        "強化学習",
        "PPO",
        "最適化"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41737",
      "title": "WareVerse: From Seeing to Interacting via Digital Twin Refinement for Warehouse Humanoids",
      "url": "https://arxiv.org/abs/2612.41737",
      "pdf": "https://arxiv.org/pdf/2612.41737",
      "authors": [
        "Lingjun Zhao",
        "Yanwei Du",
        "Andrew Li",
        "Yanyu Zhang",
        "Patricio Vela",
        "James Hays"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "refinement from three simulated interactions reduces unseen pushing and carrying prediction errors by 73% and 58%",
      "signals": [],
      "headline": "物理的挙動を精密に再現する倉庫ロボット用デジタルツイン構築手法WareVerse",
      "what": "視覚的な忠実度だけでなく、正確な幾何形状と接触物理を統合したデジタルツインを段階的に構築するフレームワークWareVerseを提案しています。LiDARを用いたメートル単位の精密再構成、エージェントによる3Dアセット化、そして微分可能な接触モデルを用いた相互作用による物理パラメータの微細調整を組み合わせます。",
      "enables": "わずか3回のシミュレーション内での試行錯誤により、未知の物体を「押す」「運ぶ」際の予測誤差を最大73%削減し、真の物理パラメータを用いた場合に迫る精度を達成しました。",
      "why_it_matters": "Passive（受動的）な観察だけでは困難な物理定数の推定をActive（能動的）な相互作用で補正することで、シミュレーションで学習した方策を安全に実世界へ移行できます。",
      "tags": [
        "デジタルツイン",
        "ロボティクス",
        "Real-to-Sim"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43236",
      "title": "CAPS: Taming Failure Tails in RLVR Without Rewarding Surrender",
      "url": "https://arxiv.org/abs/2612.43236",
      "pdf": "https://arxiv.org/pdf/2612.43236",
      "authors": [
        "Juntao Xu",
        "Qichao Zhao",
        "Zihan Wang",
        "Ruicheng Zhang",
        "Zhouyang Jiang",
        "Hoi Fan Au"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "19 pages (8 pages main text, 11 pages references and appendix)",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we govern where target probability mass flows under one rule: probability may leave a failure, never enter one.",
      "signals": [],
      "headline": "RLVRにおける不必要なトークン消費を抑制し失敗パターンの長大化を防ぐCAPS",
      "what": "検証可能な報酬を用いた強化学習（RLVR）において、モデルが誤答を出す際に回答が長くなる「失敗のテール（Failure Tails）」問題を解決するCAPSを提案しています。失敗に対する有利（Advantage）を数学的に制限し、確率質量が失敗に流れないようにする投影演算子を導入することで、正解を諦めることなく回答の長さを制御します。",
      "enables": "DeepSeek-R1-Distill-Qwenモデルにおいて、正解精度を維持しつつ、トレーニングおよび推論時のトークン消費量を53%削減しました。1.5Bモデルで58.2%、7Bモデルで68.5%の数学ベンチマーク精度を達成しています。",
      "why_it_matters": "推論コストを直接的に削減しつつ、強化学習による推論能力の向上を効率化できるため、限られた計算リソースでの高度な推論モデル構築に寄与します。",
      "tags": [
        "LLM",
        "強化学習",
        "推論効率化"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.43317",
      "title": "Scene-SSM: A World-Anchored State Space Memory for Streaming LiDAR Semantic Segmentation",
      "url": "https://arxiv.org/abs/2612.43317",
      "pdf": "https://arxiv.org/pdf/2612.43317",
      "authors": [
        "Sheng-Wei Chan",
        "Hsin-Jui Pan",
        "Chun-Po Shen",
        "Chia-Min Lin",
        "Yung-Che Wang",
        "Jen-Shiun Chiang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 7 figures, 8 tables, including the appendix. Code will be released soon",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Scene-SSM maintains a sparse grid of state tokens anchored in world coordinates at five resolutions.",
      "signals": [],
      "headline": "世界座標に固定されたメモリによりストリーミングLiDARセグメンテーションを高度化",
      "what": "車両が移動しながら周囲を観測する際、過去の情報を蓄積・活用する軽量なメモリ機構Scene-SSMを提案しています。世界座標系に固定された多解像度の疎なグリッド状メモリを保持し、ゲート付き線形再帰（SSM）を用いて、同一地点の情報を時間の経過とともに統合します。",
      "enables": "既存のセグメンテーションモデル（PTv3）を凍結したまま、わずか0.21Mのパラメータ追加で性能を向上させました。特に、点群が疎になる40m以上の遠方領域においてmIoUを12.47向上させました。",
      "why_it_matters": "スキャンごとの独立した処理では難しかった遠方や遮蔽物の認識精度を、時間的な情報を効率的に蓄積することで大幅に改善しています。",
      "tags": [
        "自動運転",
        "LiDAR",
        "状態空間モデル"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.44120",
      "title": "Compute-Efficient Continual Adaptation of Elastic RAN Neural Networks via Physical Measurements",
      "url": "https://arxiv.org/abs/2612.44120",
      "pdf": "https://arxiv.org/pdf/2612.44120",
      "authors": [
        "Kuiyuan Ding",
        "Caili Guo",
        "Yang Yang",
        "Jiangbo Dong",
        "Dong Wei",
        "Meng Zhang"
      ],
      "categories": [
        "cs.LG",
        "cs.NI",
        "eess.SP"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 7 figures, 2 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "PhyLiteAdapt augments a frozen elastic backbone with a parameterized shared analytic adaptation branch",
      "signals": [],
      "headline": "無線環境の変化に効率的に適応する弾力的なRAN用ニューラルネットワーク",
      "what": "無線アクセスネットワーク（RAN）における多様な計算リソースと動的な環境に対応する、計算効率の高い適応フレームワークPhyLiteAdaptを提案しています。凍結された共有バックボーンに対し、無線物理測定データから得られる統計量のみを用いて更新される軽量な適応ブランチを付加します。",
      "enables": "既存手法（RanPAC）と比較して、累積計算量を24.3%〜36.9%削減しつつ、位置推定エラーを43.5%低減しました。誤差逆伝播や過去データの再学習を必要とせず、逐次的な適応が可能です。",
      "why_it_matters": "インフラ側で厳格な計算・遅延制約がある無線通信分野において、低コストで高精度なAIモデルの継続学習を実現します。",
      "tags": [
        "無線通信",
        "継続学習",
        "推論効率化"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.44315",
      "title": "Manipulable Visual Tokens for Multimodal Language Models",
      "url": "https://arxiv.org/abs/2612.44315",
      "pdf": "https://arxiv.org/pdf/2612.44315",
      "authors": [
        "Ziyue Zeng",
        "Yiyan Wang",
        "Haoyuan Liu",
        "Xun Su",
        "Feiran Li"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce S+A, a visual tokenizer that pairs position-centered semantics with conditional local appearance in a persistent grid.",
      "signals": [],
      "headline": "モデル自身が書き込み・操作可能な視覚トークンによる視覚的計画の実現",
      "what": "マルチモーダル言語モデル（MLM）が、画像情報を表すグリッド状のトークンを直接読み書きできるS+Aトークナイザを提案しています。モデルはテキストと共にこのグリッドを読み、アクションとしてグリッドの特定の場所を書き換え、次のターンでその更新結果を直接参照しながら推論を継続します。",
      "enables": "0.6Bサイズの小型プランナーが、迷路内で自身が書いた「矢印」に従って行動し、学習時より巨大な迷路でも92.5%の成功率でゴールに到達しました。また、外部からの介入による矢印の変更にも適切に対応できることを示しました。",
      "why_it_matters": "画像を単なる入力として扱うのではなく、モデルが操作可能な「作業空間（スクラッチパッド）」として利用することで、複雑な視覚的タスクの推論能力を向上させます。",
      "tags": [
        "マルチモーダルLLM",
        "視覚的計画",
        "トークナイズ"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.45081",
      "title": "ST-JEPA: JEPA-Enhanced Temporal Scene-Trajectory Representation Learning for End-to-End Autonomous Driving",
      "url": "https://arxiv.org/abs/2612.45081",
      "pdf": "https://arxiv.org/pdf/2612.45081",
      "authors": [
        "Cheng Chi",
        "Yun Wang",
        "Kaixin Xiong",
        "Jiayi Guan",
        "Zhenxin Zhu",
        "Guang Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at ICLR 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "ST-JEPA achieves state-of-the-art performance on NAVSIM-v1, NAVSIM-v2",
      "signals": [],
      "headline": "JEPAを用いた時空間表現学習によるエンドツーエンド自動運転の高度化",
      "what": "自動運転において、計画に重要な空間的・時間的な文脈を保存するための学習フレームワークST-JEPAを提案しています。カメラのシーン情報と自車の軌跡クエリをエンコーダに直接注入して相互作用させるとともに、マスクされた観測データから潜在表現を予測するJoint-Embedding Predictive Architecture (JEPA) 目的関数を用いて、計画のボトルネックとなる表現を自己教師あり学習します。",
      "enables": "NAVSIM-v1/v2およびHUGSIMベンチマークにおいてSOTAの性能を達成しました。特に、シーンと軌跡の表現を直接自己監視することで、計画精度に直結するコンパクトな特徴抽出が可能になりました。",
      "why_it_matters": "視覚特徴の抽出と計画意図を分離せず、学習の初期段階から統合することで、より安全で高精度な自動運転システムを実現します。",
      "tags": [
        "自動運転",
        "自己教師あり学習",
        "JEPA"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.42447",
      "title": "Learning Controllers with Certified Regions of Attraction via Fitted Value Iteration and Second-Order Taylor Bounds",
      "url": "https://arxiv.org/abs/2612.42447",
      "pdf": "https://arxiv.org/pdf/2612.42447",
      "authors": [
        "Yasin Sonmez",
        "Murat Arcak"
      ],
      "categories": [
        "eess.SY",
        "cs.LG",
        "cs.RO",
        "cs.SY"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "a single network can serve as the value function, Lyapunov certificate, and controller",
      "signals": [],
      "headline": "2次テイラー近似を用いた高速検証による広大な安定領域を持つ制御器の学習",
      "what": "リアプノフ安定性を保証する制御器の設計において、2次テイラーモデルを用いた高速なGPU検証器を開発しました。この検証器を学習ループに組み込み、価値反復法（Fitted Value Iteration）と組み合わせることで、単一のネットワークに価値関数、リアプノフ関数、制御器の役割を持たせます。",
      "enables": "従来数時間を要していた検証プロセスを13ms〜64sに短縮し、認定される安定領域（ROA）を従来手法の18倍から81,000倍に拡大しました。6自由度までの高次元システムに適用可能です。",
      "why_it_matters": "ニューラルネットワークベースの制御において、理論的な安定保証を実用的な時間で、かつ広範な動作範囲に対して提供できることを示しました。",
      "tags": [
        "ロボット制御",
        "形式検証",
        "深層学習"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.44721",
      "title": "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex",
      "url": "https://arxiv.org/abs/2612.44721",
      "pdf": "https://arxiv.org/pdf/2612.44721",
      "authors": [
        "Haoxing Chen",
        "Kun Chen",
        "Xueyi Chen",
        "Zhiyu Cui",
        "Jinjie Gu",
        "Zhangxuan Gu"
      ],
      "categories": [
        "cs.SD",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 63,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲63"
      ],
      "headline": "対話・実行・委託をリアルタイムで並行処理する全二重音声対話モデルLLaDA3.0-Live",
      "what": "ストリーミング音声エンコーダ、1.3Bのアクティブパラメータを持つMoEバックボーン、および表現力豊かなデコーダを統合した全二重音声モデルです。対話の生成と同時に、検索やコンピュータ操作などの外部タスクへの「委託」を同一の因果的なタイムライン上で処理するよう設計されています。",
      "enables": "割り込み後の再開遅延990ms、割り込み検知600msという高い対話応答性を実現しました。音声合成の品質においてもGPT-Realtime-2を凌駕するスコアを記録しています。",
      "why_it_matters": "オープンソースとして、人間のような自然な全二重対話と、高度なエージェント機能を統合した実用的なモデルを提供しています。",
      "tags": [
        "音声対話",
        "LLMエージェント",
        "全二重通信"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.45387",
      "title": "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation",
      "url": "https://arxiv.org/abs/2612.45387",
      "pdf": "https://arxiv.org/pdf/2612.45387",
      "authors": [
        "Yu-Yang Sheng",
        "Chang-Hsun Wu",
        "Kuei-Chun Wang",
        "Hung-Kai Chung",
        "Sheng-Yu Huang",
        "Chi-Pin Huang"
      ],
      "categories": [
        "cs.RO",
        "cs.CV",
        "cs.LG"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "ICLR 2027. Project page: https://look-ahead-together.github.io",
      "hf_upvotes": 32,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲32"
      ],
      "headline": "共有予測脳と個別の行動エキスパートによる複数ロボットの協調操作",
      "what": "複数ロボットの協調操作において、全体の予測を行う「共有Brain」と、各ロボットを制御する「Action Expert」を分離するフレームワークを提案しています。Brainが3D特徴量の予測を通じて将来の協調方針を決定し、各エキスパートにガイドを与えることで、独立した制御器を維持したまま高度な連携を実現します。",
      "enables": "バイマニュアル（双腕）操作タスクなどで、分散型および中央集権型のベースラインを一貫して上回る成功率（73.5%〜86.8%）を達成しました。また、Brainを再学習することなく特定のエキスパートだけを交換することが可能です。",
      "why_it_matters": "システムのモジュール性を保ちつつ、複数のロボットや腕が互いの動きを先読みしてスムーズに協力するための柔軟なアーキテクチャを提供します。",
      "tags": [
        "ロボティクス",
        "マルチエージェント協調",
        "3Dビジョン"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    },
    {
      "id": "2612.41723",
      "title": "Student Performance Improvement in the Single-Variable Calculus Track with Course-Bound AI Agents: An Analysis of the First Pilot of AID-CIF",
      "url": "https://arxiv.org/abs/2612.41723",
      "pdf": "https://arxiv.org/pdf/2612.41723",
      "authors": [
        "Juan B. Guti\\'errez",
        "Reza Aghayan",
        "Armando Arciniega",
        "Zhiyuan Jia",
        "Floran Kacaku",
        "Cody Olsen"
      ],
      "categories": [
        "cs.CY",
        "cs.AI",
        "cs.HC",
        "math.HO"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "37 pages, 5 figures, 13 tables, 8 appendices. First pilot of the AID-CIF framework on the ALICE platform. Supported by NSF award 2518973",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "数学教育におけるAIエージェント利用による学生の成績向上と脱落率低下の実証",
      "what": "大学の微分積分コースにおいて、学生の演習をリアルタイムで支援するAIエージェント（AID-CIFフレームワーク）の導入効果を分析した研究です。主に提出直前の進捗確認をAIが行う形態で運用されました。",
      "enables": "AIを使用した学生は、期末試験で対照群より8.6点高いスコアを記録し、D/F評価や履修辞退の確率が半分に減少しました。セクション単位の分析でも、最終的に標準偏差0.2程度の成績向上が確認されました。",
      "why_it_matters": "AIをカリキュラムに組み込むことで、特に躓きやすい基礎数学科目において、学生の定着率と習熟度を実質的に改善できる可能性を示しています。",
      "tags": [
        "教育技術",
        "AIエージェント",
        "統計分析"
      ],
      "fetched_at": "2026-12-30T10:23:01.028919+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.41291",
      "title": "3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements",
      "abstract": "Coding agents now build playable 3D games over many turns of dialogue, where users add new requirements and revise or withdraw earlier ones. When a feature disappears, the agent may have followed a request to remove it or broken it while adding something else. Testing only the latest request can miss the loss. Reusing every earlier test can penalize a change the user requested. We introduce 3DGameAgentBench, a benchmark that follows 65 browser-based 3D games through 529 user requests. We track when each requirement takes effect, changes or expires. The rules still in force at each saved build determine what to test and what each test should expect. We rank agents on the delivered games and replay selected tests across builds to determine when failures first appear and whether requested changes persist. Among 25 agent configurations, the top two switched places when we added tests for earlier requirements still in force. We evaluated 1,525 builds with both earlier and final-turn tests. Of the 53 that passed every final-turn test, 25 failed at least one earlier test. We traced the failures in 18 of these 25 builds back through earlier versions: in 17, the defect persisted from the first checkpoint we tested through delivery. None of these replays confirmed a regression. In a separate study of 19 rule changes, 72 of 76 runs met the new rule when it took effect. All 72 met it at every subsequent check through delivery.",
      "upvotes": 253,
      "github_stars": 62,
      "github_repo": "https://github.com/suyoumo/3DGameAgentBench",
      "project_page": "https://3dgameagentbench.github.io/",
      "comments": 8,
      "org": "3dgameagentbench",
      "url": "https://huggingface.co/papers/2612.41291",
      "arxiv_url": "https://arxiv.org/abs/2612.41291",
      "title_ja": "3DGameAgentBench: 変化するゲーム要件下でのコーディングエージェントの評価",
      "summary_ja": "要件の追加・修正・撤回を伴う多対話での3Dゲーム開発能力を測るベンチマーク。"
    },
    {
      "id": "2612.39766",
      "title": "WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?",
      "abstract": "Can AI agents rebuild a website simply by interacting with it? We introduce WebsiteBench, a benchmark of 70 full-stack websites built and reviewed by experts. In each task, an agent has 16 hours to explore a reference website through a browser and build an offline replica that matches its appearance and behavior. The agent can revisit the reference website throughout development but has no access to its source code. We evaluate reconstructions using 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts. Across eight frontier models, overall test pass rates range from 7.3% to 26.1%. The best-performing model, Claude Opus 5.5, passes 71.2% of tests for individual page responses but only 21.8% of tests for interactive workflows. Our trajectory analysis reveals three failure modes: (1) underexploration, (2) failure to implement observed behavior, and (3) early stopping despite substantial time remaining. Agents fail to reproduce 89.7% of the stateful workflows they explore on the reference websites. In a separate experiment on 18 websites, providing Grok 4.6 with human exploration traces increases its mean per-site score from 2.8% to 9.8%. These findings suggest that both discovering how a website works and translating that understanding into working code remain significant challenges for current AI agents. Code and data are available on the project page: https://website-bench.com/",
      "upvotes": 243,
      "github_stars": 1259,
      "github_repo": "https://github.com/TIGER-AI-Lab/WebsiteBench",
      "project_page": "https://website-bench.com/",
      "comments": 12,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.39766",
      "arxiv_url": "https://arxiv.org/abs/2612.39766",
      "title_ja": "WebsiteBench: AIエージェントはブラウザ探索を通じてウェブサイトを再構築できるか？",
      "summary_ja": "ソースコードなしでサイトを探索し外観と動作を複製するタスク。現状の最高成功率は26%。"
    },
    {
      "id": "2612.37536",
      "title": "Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents",
      "abstract": "Long-term memory systems depend on memory writers to extract and organize important information from interaction history, yet a general-purpose LLM guided by prompts alone struggles to simultaneously control information completeness, structural consistency, and output cost. We present MemoraX-Text-Writer-1.0 (MemoraX W1), a family of dedicated memory-writing models built on Qwen3.5-9B, together with the EvalFramework end-to-end evaluation framework and the MemoraX-MemBench private benchmark. Our models use a unified five-field protocol to produce structured, traceable memories. A content-driven multi-route data pipeline provides supervision for two-stage training. Supervised fine-tuning first produces an SFT model, followed by two sequential reinforcement learning phases that use the same reward formulation combining downstream answer quality with an output-length penalty. The first phase places greater emphasis on answer quality to obtain Quality Writer; the second continues from Quality Writer and places greater emphasis on output-length control to obtain Efficient Writer. On the three internal monitoring sets, the Efficient Writer reduces the total number of serialized memory tokens across valid outputs by 52.1% relative to Quality Writer, while mean offline QA decreases by 3.13 points. During evaluation, we hold the answer model and judge fixed, and assess performance on the private benchmark and eight public benchmarks. Across private and public evaluations, the highest score in each setting is achieved by a MemorySystem instance using either Quality Writer or Efficient Writer. Finally, offline experiments on quality-efficiency unification show that directional preference optimization followed by dual-teacher offline distillation enables a single dense model to switch between Quality and Efficient modes through a system prompt, providing a direction for future deployment.",
      "upvotes": 227,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://www.memoraxai.com/",
      "comments": 15,
      "org": "MemoraX AI",
      "url": "https://huggingface.co/papers/2612.37536",
      "arxiv_url": "https://arxiv.org/abs/2612.37536",
      "title_ja": "記憶すべきことの学習: 長期AIエージェントのための専用メモリライター",
      "summary_ja": "構造化・追跡可能な記憶を生成する専用モデルMemoraX W1と評価枠組みを提案。"
    },
    {
      "id": "2612.41450",
      "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
      "abstract": "Recursive self-improvement (RSI) rests on a simple loop: an AI system improves itself, and each updated version repeats the process. As agent harnesses increasingly shape how language models use context, tools, and feedback, evolving those harnesses offers a plausible near-term way to realize this loop. But can today's agents improve their own harnesses? Do these gains generalize to unseen tasks? Which harness changes help? To answer these questions, we introduce RSIBench, a benchmark that tests whether agents can improve their own harnesses. At each round, an agent uses task trajectories to revise its open-source Pi harness, while the model weights remain fixed. If a harness revision improves performance on training tasks, it replaces the current harness. The agent then uses the revised harness to solve tasks and propose the next revision. Unlike most prior work, we evaluate the final harness on held-out tasks. We evaluate seven models on 100 tasks across Terminal, Environment Learning, Software Engineering, and Science. We define RSI lift as the final harness's held-out score minus the initial harness's held-out score. Claude Opus 5 achieves an RSI lift of +8.33 percentage points (pp) across all held-out tasks. However, for GPT-5.5, the overall gain is small (+0.55 pp) and uneven: it improves on Science training tasks but loses 8.33 pp on held-out tasks, and cross-domain transfer varies across source-target pairs, underscoring the importance of evaluating RSI on held-out tasks. Overall, RSIBench provides an empirical testbed for a concrete step toward RSI: whether a model can revise its own harness under an inherited loop and generalize those gains to unseen tasks. Code and data are available on the project page: https://rsigym.org/",
      "upvotes": 201,
      "github_stars": 88,
      "github_repo": "https://github.com/AgentExams/RSIBench",
      "project_page": "https://rsigym.org/",
      "comments": 11,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.41450",
      "arxiv_url": "https://arxiv.org/abs/2612.41450",
      "title_ja": "RSIBench: AIエージェントは自らのハーネスを改善できるか？",
      "summary_ja": "モデル重みを固定したまま、エージェントが自身の実行制御コードを自己改善できるか評価。"
    },
    {
      "id": "2612.41456",
      "title": "One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction",
      "abstract": "Answering spatial questions about a video stream requires understanding its geometry, and recovering depth and camera pose makes this understanding explicit. Yet 3D reconstruction models only recover geometry without reasoning, whereas multimodal large language models (MLLMs) output no or only partial geometry, or rely on a separate 3D module. We present Uspace, a native MLLM that unifies streaming spatial reasoning and 3D reconstruction. In a single causal pass over the incoming video, prediction heads decode per-frame dense depth and camera pose directly from the MLLM's hidden states, while the model draws on the same states to answer questions and decide when to respond as frames arrive. Uspace thus requires no external geometry module, as the MLLM itself serves as the online 3D reconstructor. Since online geometry relies on correspondence across frames while standard ViTs process frames independently, we introduce StreamLink, which adds early temporal modeling to the vision encoder and links each frame to past frames before its tokens enter the LLM. We train Uspace on a mixture of geometric and spatial instruction data, and find that geometric supervision in turn improves spatial reasoning. Uspace-4B matches the streaming reconstruction model CUT3R in Co3Dv2 pose and surpasses it in KITTI video depth, while the same weights reach 74.2 on VSI-Bench, the best among the compared spatial MLLMs. It further attains an answer-timing accuracy of 96.1% on Stream3D-Bench and processes each streamed frame in about 33 ms on a single GPU. These results suggest that 3D reconstruction and spatial reasoning, long handled by separate models, can be served by one simple MLLM.",
      "upvotes": 96,
      "github_stars": 123,
      "github_repo": "https://github.com/H-EmbodVis/Uspace",
      "project_page": "https://h-embodvis.github.io/Uspace/",
      "comments": 3,
      "org": "H-EmbodVis",
      "url": "https://huggingface.co/papers/2612.41456",
      "arxiv_url": "https://arxiv.org/abs/2612.41456",
      "title_ja": "ストリーミング空間推論と再構成を統合するネイティブMLLM",
      "summary_ja": "ビデオストリームから深さと姿勢の推定と空間推論を単一パスで行うモデルUspace。"
    },
    {
      "id": "2612.37079",
      "title": "Parallelizing Flows for One-Pass Action Generation",
      "abstract": "Flow-based robot policies generate high-quality actions, yet iterative denoising bottlenecks their closed-loop responsiveness. Existing methods accelerate generation by reducing computation, sacrificing either generality or quality. We instead scale test-time computation within a single forward pass, denoising multiple timesteps in parallel. Such parallelism, however, conflicts with the sequential nature of denoising. Our key insight is to amortize the sequential denoising process across replanning steps, enabling the parallel computation of successive action chunks within each forward pass. In this paper, we present OneFlow, a universal framework for one-pass action generation of any pretrained flow-based robot policy. Specifically, OneFlow maintains a rolling pipeline of action chunks at staggered noise levels. At each replanning step, it advances the chunks in parallel with a single forward pass, fully denoising the final chunk for execution. As execution progresses, OneFlow introduces streaming alignment to slide the chunks along the advancing action horizon and parallel reconstruction to update them with the latest observation. To further accelerate inference, we introduce a system-level execution engine optimized for our parallel denoising pipeline. Experiments on RoboTwin, SimplerEnv, and RoboMimic demonstrate that OneFlow matches or exceeds multi-step task performance with a single forward pass across flow-matching policies, vision--language--action models, and world action models. With the execution engine, OneFlow+ delivers up to 30times end-to-end action-generation speedups relative to native implementations, reducing latency to 9.77 ms for GR00T N1.7 and 16.62 ms for Fast-WAM.",
      "upvotes": 93,
      "github_stars": 97,
      "github_repo": "https://github.com/ky-ji/OneFlow",
      "project_page": "https://ky-ji.github.io/oneflow/",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.37079",
      "arxiv_url": "https://arxiv.org/abs/2612.37079",
      "title_ja": "1パスアクション生成のための並列化フロー",
      "summary_ja": "逐次的なデノイジングを並列計算することで、1回の前方パスで行動生成を行うOneFlow。"
    },
    {
      "id": "2612.32186",
      "title": "ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM",
      "abstract": "Hybrid language models interleave fixed-size linear recurrence with softmax attention to bound long-context KV-cache memory during serving. Yet evicting historical KV entries while retaining valid recurrent states drives hybrid models into severe repetition loops, whereas pure-attention controls remain stable. Across nine hybrid families, we find that a zero initial linear state maps any boundary word to a shared sink key and a non-zero sink value. Carrying either short-convolution or recurrent state across an eviction seam erases this trigger and strips the boundary sink across layers. Because downstream recurrent layers also depend on that non-zero sink value, zero-value virtual sinks that work on pure Transformers still induce state drift in hybrid models. This diagnosis leads directly to ReSink, a training-free rule that evaluates only the boundary token from a zero linear state while passing prefix states to all subsequent tokens. ReSink uses no extra KV slots or special tokens, avoids RoPE drift on pinned sinks, and adds under 0.7% latency overhead. Across seven KV eviction policies, three sparse routers, long-video QA, and mid-CoT reasoning, ReSink consistently outperforms prior sink remedies without extra KV slots. It maintains stable perplexity and loop-free generation up to 1M tokens, and integrates directly into unmodified vLLM and SGLang to substantially improve valid goodput.",
      "upvotes": 85,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.32186",
      "arxiv_url": "https://arxiv.org/abs/2612.32186",
      "title_ja": "ReSink: ハイブリッドLLMで再帰状態を保持するとアテンション・シンクが壊れる理由",
      "summary_ja": "再帰状態の引き継ぎがシンクを消失させ、重度の繰り返しループを引き起こす現象を解明。"
    },
    {
      "id": "2612.35524",
      "title": "Omni-Agent: Harnessing Agents for Any Modality",
      "abstract": "The data that people and instruments produce extend far beyond text, images, audio and video: medical volumes, physiological and seismic signals, radar, 3D scans, and their combinations. Native omni-modal models ingest only 15 of the 126 modalities in the atlas we compile, and coding agents open almost any file yet often misread its content. We present Omni-Agent, an open-source agent harness that lets any LLM perceive, understand and reason over arbitrary modalities without training. It builds on one observation: modalities form an open set, whereas the data forms that carry them are closed. Its Sense layer attaches perception operators to eleven such forms; they verify on the bytes how a file is decoded and read its content from coarse to fine. Its Mind layer solves each question along independent trajectories and, wherever these disagree, measures the files again. We score perception and answers separately on ten backbones, three GPT models and seven open-weight models from 9B to 552B parameters. Over a tools-only agent, Omni-Agent improves perception on hard tasks by 10.1 points and overall answer accuracy by 8.8 points on average, with gains on every backbone. With GPT-6.2-sol it reaches 98.1% perception accuracy and surpasses Claude Code with Claude Opus 5 by 12.5 points on hard tasks.",
      "upvotes": 75,
      "github_stars": 63,
      "github_repo": "https://github.com/Omni-Verses/Omni-Agent",
      "project_page": "https://omni-verses.github.io/Omni-Agent",
      "comments": 3,
      "org": "Omni Verses",
      "url": "https://huggingface.co/papers/2612.35524",
      "arxiv_url": "https://arxiv.org/abs/2612.35524",
      "title_ja": "Omni-Agent: あらゆるモダリティをエージェントで活用する",
      "summary_ja": "学習なしで未知のデータ形式を認識・推論できるオープンソースのハーネス。"
    },
    {
      "id": "2612.32044",
      "title": "Concentrated Gradients Amplify Forgetting: Dominant-direction Projection for Continual Multimodal Learning",
      "abstract": "Multimodal Large Language Models (MLLMs) trained on sequential tasks suffer from catastrophic forgetting. We study this problem in LoRA-based multimodal continual instruction tuning. By analyzing the diagonal Fisher information of LoRA parameters, we find that forgetting is amplified not merely by shared high-sensitivity parameters across tasks, but by the concentration of updates on those shared parameters, i.e., some tasks distribute their change uniformly across parameters, while others pack most of it into a narrow subset, causing disproportionate interference on the parameters that prior tasks depend on. We further observe that this concentration manifests in the dominant directions of recent gradients. Based on this insight, we propose Dominant-direction Gradient Projection (DiGPro), which maintains a short buffer of recent gradient directions, extracts their dominant subspace with adaptive rank selection, and attenuates the parallel component for each optimizer step. Crucially, DiGPro requires no prior-task data or stored subspaces, operating on the current gradient history. Experiments on cross-modal and vision-centric continual learning benchmarks show DiGPro consistently reduces forgetting and attains competitive final results. Project repository: https://github.com/AMAP-ML/DiGPro.",
      "upvotes": 66,
      "github_stars": 67,
      "github_repo": "https://github.com/AMAP-ML/DiGPro",
      "project_page": "",
      "comments": 4,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.32044",
      "arxiv_url": "https://arxiv.org/abs/2612.32044",
      "title_ja": "集中した勾配が忘却を増幅する: 継続的マルチモーダル学習のための支配方向投影",
      "summary_ja": "特定パラメータへの更新の集中が忘却を招くことを突き止め、支配方向投影により抑制。"
    },
    {
      "id": "2612.31967",
      "title": "Organizational AGI: From Autonomous Agents to Self-Evolving Organizations",
      "abstract": "Human civilization achieves major breakthroughs in science, engineering, and global commerce not through isolated individuals, but through lasting organizations whose clear roles, shared memory, and operating rules outlive any single member. By contrast, modern AI research still concentrates capability inside standalone foundation models or wires prompted agents into temporary chat pipelines with fixed roles. While effective on short tasks, static pipelines break down over long horizons: context disappears across sessions, unchecked edits to shared files or databases trigger cascading errors, and replacing one agent erases unwritten teamwork habits. Bridging organization-centered multi-agent design with foundation models, this paper formulates Organizational AGI, shifting the target of general intelligence from a single model to a persistent, self-evolving agent organization that adapts its roles, communication structure, shared memory, and collaboration rules under strict safety controls. We formalize five organizational work levels, a two-axis maturity framework separating organizational autonomy from operational assurance, a four-module reference architecture covering collective cognition, environment execution, organization coordination, and safety governance, and a cost-benefit self-evolution objective ensuring structural updates earn back communication and human review costs. Quantitative analysis across 210 agent architectures and benchmarks shows that adapting communication structures, updating coordination code from past runs, and storing shared collaboration rules help teams outperform fixed pipelines and retain performance when agents are replaced. Even so, sharp accuracy drops on complex enterprise tasks and multi-year simulations show that building reliable long-lived agent organizations remains a major open challenge.",
      "upvotes": 65,
      "github_stars": 65,
      "github_repo": "https://github.com/NoetixAI/awesome-org-agi",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31967",
      "arxiv_url": "https://arxiv.org/abs/2612.31967",
      "title_ja": "組織的AGI: 自律エージェントから自己進化する組織へ",
      "summary_ja": "固定された役割の代わりに、共有メモリと規則を持つ永続的な組織として協調するフレーム。"
    },
    {
      "id": "2612.44721",
      "title": "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex",
      "abstract": "We introduce LLaDA3.0-Live, an open-source full-duplex speech-to-speech model integrating a streaming audio encoder, a 7.9B mixture-of-experts language backbone Thinker (1.3B active), and an expressive streaming audio decoder (Talker). Designed for real-time interaction, it aligns perception, generation, and delegation along a unified causal timeline to handle pauses, backchannels, and interruptions. For advanced delegation such as search and computer-use agents, it decouples dialogue from background execution and information integration. To reduce latency, Thinker jointly optimizes autoregressive and block diffusion objectives in a shared backbone for self-speculative decoding, while Talker achieves ~10~ms first-frame latency with fine-grained control over prosody, emotion, dialects, and paralinguistics. LLaDA3.0-Live scores 94.3 on the Artificial Analysis Intelligence Index Conversational Dynamics benchmark (600~ms interruption and 990~ms resumption latencies) and 53 on Full-Duplex-Bench v3, while surpassing GPT-Realtime-2 in streaming speech synthesis quality.",
      "upvotes": 63,
      "github_stars": 90,
      "github_repo": "https://github.com/inclusionAI/LLaDA3.0-Live",
      "project_page": "https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/",
      "comments": 1,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.44721",
      "arxiv_url": "https://arxiv.org/abs/2612.44721",
      "title_ja": "LLaDA3.0-Live: リアルタイム・全二重通信での聞き取り、発話、委譲",
      "summary_ja": "割り込みや相槌に対応し、外部ツールへの委譲も可能なオープンソースの音声対話モデル。"
    },
    {
      "id": "2612.39625",
      "title": "Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence",
      "abstract": "As LLM-based agents take on long-horizon tasks in real-world environments, advancing the capability-safety frontier at compact model scales remains challenging. Stronger competence does not ensure safe execution, while safety alignment often incurs a safety tax of over-refusal and capability regressions. We introduce Agent-Venus, a family of intrinsically safe Mixture-of-Experts agents (Agent-Venus-125BA6B and Agent-Venus-35BA3B) spanning diverse agentic domains alongside corresponding execution and content safety. For capability construction, a tri-engine recursive self-improvement loop uses recurring failures and costly successes to co-evolve verifiable environments, execution harnesses, and process-audited supervision. On the same executable environments, counterfactual controls over intent, evidence, and permission under a unified safety taxonomy train agents to enforce risk and authorization boundaries while completing safe work. We consolidate these signals through three-stage post-training combining early safety exposure, turn-level loss masking, and compact safety annealing, supported by a 256K-context multimodal stack on domestic AI accelerators. Across 20 capability benchmarks, Agent-Venus-125BA6B outperforms all evaluated baselines on 18 with 6B active parameters while cutting generated tokens on 12 of 16 matched-harness benchmarks versus its backbone (up to 61.7%). On safety, both Agent-Venus models outperform all evaluated baselines on the 10-benchmark agentic behavioral safety aggregate while preserving high task utility, and lead all evaluated open-weight models on our locally reproduced Artificial Analysis Safety Index v1.",
      "upvotes": 61,
      "github_stars": 113,
      "github_repo": "https://github.com/inclusionAI/Agent-Venus",
      "project_page": "https://www.inclusion-ai.org/Agent-Venus/",
      "comments": 3,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.39625",
      "arxiv_url": "https://arxiv.org/abs/2612.39625",
      "title_ja": "Agent-Venus: 効率的なエージェント知能における能力と安全性の境界の前進",
      "summary_ja": "拒絶反応を抑えつつ、自己改善ループにより実行の安全性と実用能力を両立したMoEモデル。"
    },
    {
      "id": "2612.34357",
      "title": "Angle-Scheduled Muon: Replacing Implicit Step Decay with an Explicit Schedule",
      "abstract": "Muon orthogonalizes momentum so that the norm of each matrix update is fixed by the learning rate and the matrix shape. However, we observe that weight norms keep growing during training while update norms remain nearly constant, so each update moves the weights by a shrinking fraction even at a constant learning rate. We refer to this as implicit step decay: the angular step, i.e., the update norm relative to the weight norm, decays at a rate dictated by weight growth rather than by the learning-rate schedule. Based on this insight, we propose Angle-Scheduled Muon (ASM), which replaces implicit step decay with an explicit schedule. ASM keeps Muon's orthogonalized update direction and sets each update's length to a prescribed fraction of the current weight norm, so that every weight matrix follows the same angular-step schedule. Crucially, ASM is a drop-in modification of Muon that adds only norm computations, requiring no additional orthogonalization or gradient evaluations. Experiments on language modeling and image classification show that ASM consistently improves over Muon and recent Muon variants with limited overhead.",
      "upvotes": 60,
      "github_stars": 64,
      "github_repo": "https://github.com/AMAP-ML/ASM",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.34357",
      "arxiv_url": "https://arxiv.org/abs/2612.34357",
      "title_ja": "Angle-Scheduled Muon: 暗黙のステップ減衰を明示的なスケジュールに置き換える",
      "summary_ja": "重み増加に伴う更新率の低下を考慮し、角度ステップを直接制御する最適化手法ASM。"
    },
    {
      "id": "2612.36232",
      "title": "Confucius4-T3PO: simulTaneous Translation via pareTo Policy Optimization",
      "abstract": "Simultaneous machine translation (SiMT) must balance translation quality against latency through irrevocable READ/WRITE decisions at every step. Adapting a large language model to this setting requires both suitable streaming supervision and effective optimization of conflicting objectives. We present Confucius4-T3PO, a text-to-text SiMT model trained through a two-stage pipeline. First, Sentence-wise Iterative Beam Search Segmentation (SIBS) constructs segment-aligned data using the target model itself as the translator. It combines latency-guided segmentation sampling with soft linguistic weights and iterative beam search scored by full-text translation quality, providing model-aligned supervision for streaming cold-start. Second, Frontier-Aware Trajectory-GRPO (FAT-GRPO) augments sampled rollouts with shared-prefix alternatives that explore earlier or later commitment. Its Satisficing Pareto Advantage (SPA) prioritizes quality-aware Pareto ranks and regulates within-rank latency preferences, rather than ordering all trajectories by a fixed-weight scalar reward. This encourages exploration of quality--latency trade-offs while discouraging low-quality, low-latency shortcuts. Built on Qwen2.5-14B-Instruct, our model achieves 86.95 COMET with a mean source-segment length of 4.50 words on ACL 60/60 English--Chinese; its low-latency setting achieves 85.65 COMET at 2.82 words. Evaluations on RealSI, newstest2021, and CoVoST 2 further characterize its quality--latency trade-offs, and training comparisons show greater frontier advancement than a scalar-reward GRPO baseline. We release the model at https://github.com/netease-youdao/Confucius4-T3PO.",
      "upvotes": 55,
      "github_stars": 146,
      "github_repo": "https://github.com/netease-youdao/Confucius4-T3PO",
      "project_page": "https://github.com/netease-youdao/Confucius4-T3PO",
      "comments": 2,
      "org": "Netease Youdao",
      "url": "https://huggingface.co/papers/2612.36232",
      "arxiv_url": "https://arxiv.org/abs/2612.36232",
      "title_ja": "Confucius4-T3PO: パレート方策最適化による同時通訳",
      "summary_ja": "品質と遅延を両立するため、自己生成データと強化学習を用いたテキスト同時通訳モデル。"
    },
    {
      "id": "2612.39353",
      "title": "Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate",
      "abstract": "We present Multivac-RSI, a platform for general recursive self-improvement aimed at evolving arbitrary objects toward diverse objectives. Acting as a mediated bridge between improvement algorithms and experimental environments, the platform pairs a Unified Loop with a Unified Gate. The Unified Loop supports flexible composition and dynamic rewriting of evolutionary algorithms. Its self-similar recursive nesting further enables agents to iterate on their own improvement methods. The Unified Gate provides controlled access to heterogeneous devices and operating environments. This standardized boundary guarantees safe execution and reliable evaluation across diverse tasks. We validate Multivac-RSI across multimodal channels (text, image, video, and audio) and heterogeneous devices (CPUs, GPUs, KVM desktops, containers, and 3D simulators). Experiments spanning scientific discovery, computer use, embodied manipulation, and network optimization demonstrate both live self-adjustment of evolutionary algorithms and seamless integration of diverse scenarios.",
      "upvotes": 50,
      "github_stars": 51,
      "github_repo": "https://github.com/biuboomc/Multivac-RSI",
      "project_page": "https://biuboomc.github.io/multivac-rsi-site",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.39353",
      "arxiv_url": "https://arxiv.org/abs/2612.39353",
      "title_ja": "Multivac-RSI: 統合ループとゲートによる汎用的な自己改善の実現",
      "summary_ja": "改善アルゴリズムと環境を繋ぎ、エージェントが自身の改善手法を反復できるプラットフォーム。"
    },
    {
      "id": "2612.34004",
      "title": "EmbodiGrade: Benchmarking Embodied Generalization from Lab Skills to Real-World Works",
      "abstract": "Scalable pretraining and self-improvement of foundation models are promising approaches to embodied generalization, but current benchmarks rely on abundant task-specific fine-tuning that may mask or even harm generalization. In this work, we decompose embodied generalization into 10 controlled dimensions and introduce EmbodiGrade with three evaluation tracks for few-shot, zero-shot, and in-context learning (ICL). EmbodiGrade includes 568 laboratory tasks (EmbodiGrade-Lab) and 50 real-world work tasks (EmbodiGrade-Real), 95 of them demonstrated, spanning 45 actions over 416 objects, derived from real human activities to help embodied intelligence transfer from the laboratory to the real-world works. In the few-shot track, we fine-tune models on 10 human demonstrations for each of 95 tasks. The zero-shot track provides no demonstrations. In the ICL track, the model observes one human or robot demonstration at test time without updating its parameters. Beyond success rate, EmbodiGrade measures safety score, execution quality, latency, and Inertia-Weighted Displacement Error (IWDE), an open-loop metric that matches closed-loop model rankings with a Pearson correlation of above 0.90 on both simulation and real-robot datasets. Evaluating 21 models in controlled generalization settings, EmbodiGrade-Lab identifies new object positions and actions as the most challenging dimensions, whereas background, camera, and embodiment perturbations are handled comparatively well. EmbodiGrade-Real shows that real-world tasks remain demanding for VLM agents in terms of completion, safety and efficiency. Further, we verify the validity of human-data scaling, whose gains come from visual supervision together with data curation to enlarge the data pool from lower-quality data.",
      "upvotes": 39,
      "github_stars": 29,
      "github_repo": "https://github.com/meituan-longcat/EmbodiGrade",
      "project_page": "https://meituan-longcat.github.io/EmbodiGrade/",
      "comments": 2,
      "org": "LongCat",
      "url": "https://huggingface.co/papers/2612.34004",
      "arxiv_url": "https://arxiv.org/abs/2612.34004",
      "title_ja": "EmbodiGrade: ラボスキルから現実世界の仕事への身体的汎用性の評価",
      "summary_ja": "研究室から実環境への転移を測る、10の次元と568のタスクを備えたベンチマーク。"
    },
    {
      "id": "2612.41443",
      "title": "PixRenderer: VAE-Free Streaming Generative Reference Rendering",
      "abstract": "Generative reference renderers turn the rough output of a game engine or simulator into photorealistic video. Interactive use asks for efficiency, since each chunk must appear with little delay, and for controllability, since a reference can be anything from a precise depth map to a few coarse boxes. The 3D VAE in current renderers works against both: it slows down the input, tints the output with the colours of the reference, and takes longer to decode a chunk than few-step denoising takes to generate it. We present PixRenderer, a 5B VAE-free streaming generative renderer that runs entirely without one at inference. For the input, VAE-Free In-Context Structure Conditioning learns geometry from references with randomly changed colours and reuses the encoded structure across denoising steps, while a user-set adherence strength decides how closely each reference is followed, even after distillation to four steps. For the output, a Feature-Coupled Streaming Decoder maps the internal features of the frozen backbone straight to pixels with 2D convolutions and fuses them over time to keep motion smooth. At the same overall quality as an otherwise identical model with the 3D VAE, PixRenderer runs twice as fast on a single GPU, needs nearly half the peak memory, and responds 2.3x sooner. On two workstation GPUs, it reaches real time at 25.65 FPS. It also outperforms streaming renderers of similar size in general rendering, long-horizon rollouts, and geometry-conflict control, showing that speed need not come at the expense of quality or control.",
      "upvotes": 38,
      "github_stars": 323,
      "github_repo": "https://github.com/Enderfga/PixRenderer",
      "project_page": "https://enderfga.cn/PixRenderer/",
      "comments": 2,
      "org": "Show Lab",
      "url": "https://huggingface.co/papers/2612.41443",
      "arxiv_url": "https://arxiv.org/abs/2612.41443",
      "title_ja": "PixRenderer: VAEを使用しないストリーミング生成型リファレンスレンダリング",
      "summary_ja": "低遅延で高精度なビデオ生成を可能にする、VAE不要の50億パラメータレンダラー。"
    },
    {
      "id": "2612.39578",
      "title": "WorldVerse: Any Views To Compose, One World To Traverse",
      "abstract": "Generative world modeling transforms limited observations into a coherent 3D world for traversal across sparse views, continuous trajectories, and multiple routes. View-based models synthesize separated views without guaranteeing trajectory smoothness, whereas trajectory-based video models waste computation on transition frames and weaken consistency across routes and revisits. We introduce WorldVerse, a versatile video-diffusion world model unifying precise camera control, flexible view organization, and consistent cross-view synthesis through three designs. First, frame-wise VAE latents and bidirectional joint attention decouple views from sequential clips to compose discrete, continuous, and hybrid layouts in one pass. Second, Rank-Based Rotary Positional Encoding (RankRoPE) replaces frame indices with pose ranks for trajectory smoothness, permutation invariance, and spatial memory across revisits. Third, unified 3D rendering guidance injects point-cloud or 3D Gaussian Splatting (3DGS) priors alongside Plücker rays and camera-only training to preserve generative priors across unobserved and corrupted regions. We further adapt WorldVerse into a 4-step autoregressive variant for streaming, long-horizon exploration. Experiments show that WorldVerse excels in single-image exploration with precise camera control and spatial memory, sparse-view novel view synthesis, and 3DGS enhancement. Our project page is available at https://world-verse.github.io.",
      "upvotes": 37,
      "github_stars": 45,
      "github_repo": "https://github.com/YuxueYang1204/WorldVerse",
      "project_page": "https://world-verse.github.io",
      "comments": 2,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.39578",
      "arxiv_url": "https://arxiv.org/abs/2612.39578",
      "title_ja": "WorldVerse: 任意の視点を合成し、一つの世界を横断する",
      "summary_ja": "疎な視点や連続的な軌跡から一貫性のある3D世界を生成・探索できる動画拡散モデル。"
    },
    {
      "id": "2612.41368",
      "title": "RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents",
      "abstract": "Reliable execution of long-horizon LLM agents in complex tool-use environments depends decisively on the surrounding agent harness - the scaffold governing prompts, planning, tools, memory, and context engineering. We address this in RSI-Galaxy (Evolve, Scale and Internalize Harness for General Agents), a recursive self-improvement framework unifying three coupled stages. First, Evolve pins invariant mechanics in a plug-and-play Fixed Main Loop and optimizes five selectively activated modules - Prompt, Plan, Tool, Memory, and Compact - per task via a bounded Generate to Analyze to Evolve loop. Second, Scale aggregates 1,000+ open-source Model Context Protocol (MCP) services into the verifiable RSI-Task Galaxy (10,000+ tasks) and grows a combinatorially diverse RSI-Harness Galaxy. Third, Internalize performs train-time harness distillation, converting diverse, high-efficiency passing traces - including hard cases unreachable by static retries - into one general agent via supervised fine-tuning. At test time on DeepSeek-V4.1-Flash-1017, plug-and-play evolution atop ReAct lifts AutomationBench (+6.33 pp), MCPMark Verified (+5.51 pp), and SkillsBench (+4.79 pp), and reproduces gains on Codex (avg. +4.48 pp), concentrated on non-Easy tasks. At collection scale, bounded evolution lifts training-pool coverage from 52.4% at h_0 to 79.5% (+27.1 pp across h_1--h_5, vs. 47.8% for static harness pass@4; 65.4% on 0/4 hard cases), cutting median turns 1.67times (40 to 24) and SFT length (155.9k to 126.6k). Internalized into Qwen3.6-27B, task-by-harness scaling beats Static Pass@4 across all three benchmarks - MCPMark 79.53 (vs. 73.23), AutomationBench 52.33 (vs. 47.17), and SkillsBench 62.92 (vs. 49.26; avg. 64.93 vs. 56.55) - under native harnesses.",
      "upvotes": 34,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://rsi-galaxy.github.io/index.html",
      "comments": 6,
      "org": "Kling-Keye",
      "url": "https://huggingface.co/papers/2612.41368",
      "arxiv_url": "https://arxiv.org/abs/2612.41368",
      "title_ja": "RSI-Galaxy: 汎用エージェントのためのハーネスの進化、拡張、内面化",
      "summary_ja": "プロンプトやツール計画などの制御機能を自己改善ループで最適化するフレームワーク。"
    },
    {
      "id": "2612.37032",
      "title": "Touch-AoE: Joint Tactile and Geometric Modeling of Egocentric Hand Manipulation",
      "abstract": "Human egocentric video captures dexterous manipulation at scale. Robots learning from it need supervision for hand-object approach, contact onset, and changes in tactile response during contact. Touch-AoE unifies this supervision using measured geometry and touch. We define the Ego Hand Interface (EHI) to represent hand pose, a surface interaction field (SIF), contact, and relative tactile response on a shared hand mesh. We introduce FeelFormer, a model that jointly predicts these fields for both hands from four consecutive RGB frames and camera intrinsics. We train it using hand poses, object motion capture, and tactile glove measurements synchronized with egocentric video. Our public evaluation spans 14 datasets. Bidirectional appearance pairing and regional contrastive learning reduce aligned joint error by 2.0 mm on real gloved video and raise response cIoU by 9.0 percentage points on edited bare-hand video. FeelFormer improves response vIoU over tactile specialists. Two high-precision systems provide geometry and touch for Touch-AoE GT. Qualitative examples on in-the-wild egocentric video show FeelFormer generalizing to novel objects in unseen scenes. We validate the transferability and scaling effects of FeelFormer Annotations for tactile forecasting on a physical dexterous hand. We publicly release FeelFormer, Touch-AoE GT, and FeelFormer Annotations.",
      "upvotes": 34,
      "github_stars": 21,
      "github_repo": "https://github.com/ant-research/Touch-AoE",
      "project_page": "https://ant-research.github.io/Touch-AoE/",
      "comments": 2,
      "org": "Ant Digital",
      "url": "https://huggingface.co/papers/2612.37032",
      "arxiv_url": "https://arxiv.org/abs/2612.37032",
      "title_ja": "Touch-AoE: 一人称視点の手の操作における触覚と幾何学の共同モデリング",
      "summary_ja": "4枚のRGB画像から手のポーズ、接触、および触覚反応を予測するFeelFormerを提案。"
    },
    {
      "id": "2612.37610",
      "title": "Speak, Plan, Switch: A Benchmark and Interactive Agent Harness for Acting on Evolving User Intent",
      "abstract": "When users speak to revise ongoing tasks, robots must plan from the state left by prior actions and switch tasks without resetting the environment. Existing vision-language-action (VLA) task-switching methods typically lack spoken interaction, while audio-conditioned robotic systems remain limited in accounting for interaction history and physical constraints. We introduce Talk2Switch, a benchmark comprising LIBERO-Goal-Switch for non-reset task switching and Audio-Switch for spoken interaction. We define Instruction Success Rate (Instr. SR), measuring whether the revised goal is achieved and all specified execution constraints are satisfied, and Interaction Success Rate (Inter. SR), measuring correct task-management actions or answers to spoken requests. We propose SHINE (Scene-memory Harness for Interaction and Non-reset Execution), an interactive agent harness whose wording, planning, verification, and recovery agents use role-specific prompts and shared time-indexed scene memory to guide a VLA executor. We further develop a recursive self-improvement (RSI) pipeline that refines demonstration collection through failure feedback, providing data to adapt the VLA executor to non-reset task switching. With a fine-tuned π_{0.5} executor, SHINE improves Instr. SR on LIBERO-Goal-Switch by 63.83% (absolute) over the original π_{0.5}. On Audio-Switch, SHINE improves Inter. SR by 41.19% (absolute) over the ASR+Agent baseline for spoken interaction.",
      "upvotes": 33,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://geyi-fan.github.io/Talk2Switch/",
      "comments": 3,
      "org": "Tsinghua-IVG",
      "url": "https://huggingface.co/papers/2612.37610",
      "arxiv_url": "https://arxiv.org/abs/2612.37610",
      "title_ja": "Speak, Plan, Switch: 変化するユーザーの意図に応じるためのベンチマーク",
      "summary_ja": "音声による指示の修正を受け、環境をリセットせずタスクを切り替えて続行する能力を評価。"
    },
    {
      "id": "2612.38897",
      "title": "LLaVA-OneVision-2.5: Towards Codec-Native Full-Frame-Rate Streaming Intelligence",
      "abstract": "High-frame-rate visual perception is important for computer-use agents and embodied AI. For example, GPT-6.3 Astra can perceive motion directly from video and revisit key moments at a higher frame rate. This requires efficient encoding of dense visual inputs and continuous perception during response generation. To this end, we present LLaVA-OneVision-2.5 (OV2.5), a family of 4B and 9B multimodal models that unify offline and streaming video understanding with shared weights and support full-frame-rate streaming at up to 30 fps through codec-based tokenization. Specifically, Adaptive Peak-Canvas (APC) uses coding costs from the video bitstream to select the most active block at each spatial location across frames, ensuring full spatial coverage within a fixed visual token budget. During streaming inference, fork-and-commit duplex inference architecture allows the parent stream to continuously process incoming frames while a forked decoder generates a response, which is then committed to the parent stream's memory. With codec-based tokenization, OV2.5-9B outperforms Qwen3.5-9B with uniform frame sampling on 22 of 23 offline video benchmarks. On 10 benchmarks, it matches or exceeds Qwen3.5-9B's best score with a 2.3--24.1times reduction in visual token count. For streaming video understanding, OV2.5-9B achieves an overall score of 72.0 on OVO-Bench, outperforming MOSS-VL-11B (70.2). On RefSpatial-Bench, a spatial referring benchmark for robotics, OV2.5-9B surpasses Qwen3.5-9B by 21.4 points (61.4 vs. 40.0). At an input rate of 1 fps, fork-and-commit reduces peak frame delay during 2,048-token responses from 25.2s to 187ms. We release our code, data, and model weights to facilitate future research.",
      "upvotes": 33,
      "github_stars": 1361,
      "github_repo": "https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5",
      "project_page": "https://evolvinglmms-lab.github.io/LLaVA-OneVision-2.5/",
      "comments": 2,
      "org": "LMMs-Lab",
      "url": "https://huggingface.co/papers/2612.38897",
      "arxiv_url": "https://arxiv.org/abs/2612.38897",
      "title_ja": "LLaVA-OneVision-2.5: コーデックネイティブな全フレームレート・ストリーミング知能",
      "summary_ja": "ビデオビットストリームを直接利用し、最大30fpsで継続的な知覚・応答が可能なモデル。"
    },
    {
      "id": "2612.34691",
      "title": "LiveGeneBench: Evaluating Autonomous AI Agents on Prospective Human Genetic Discovery and Mechanistic Translation",
      "abstract": "Translating human genetic associations into causal disease genes, functional variants, and mechanistic explanations is central to genomic medicine and drug target discovery. Autonomous AI agents powered by LLMs have advanced across coding, mathematics, and research workflows, yet we lack a rigorous test of whether they can conduct full scientific discovery in human genetics. We introduce LiveGeneBench, an extensible benchmark comprising 71 tasks from experimental and clinical discoveries (2022-2026), together with a 40 GB research environment. Curated from the ongoing literature stream rather than static exams, LiveGeneBench evaluates agents inside a unified sandbox restricting multiomics reference knowledge and literature search to before 2022, supporting local code execution and blinded, anonymized GWAS summary statistics on polygenic diseases. It spans Open-Discovery (Hard), covering genome-wide nomination of novel clinical disease genes, and Perturbation-V2F (Medium), covering coding and noncoding functional variant prioritization with decoupled contrastive mechanism probes. Across both tracks, tasks pair deterministic target ranking with mechanistic verification grounded in agents' own data analyses and admissible literature. Among 16 agent systems spanning frontier and compact open-weight models, the strongest agent (GPT-6.3-Astra) passes only 53.8% of the 65 tasks requiring both accurate predictions and mechanistic explanations, despite supporting evidence in the provided sandbox for most tasks. Temporal splits, closed-book controls, and non-LLM baselines show clear tool gains, yet frontier agents still struggle to prove mechanisms from raw data, reason over noncoding assays, abstain under ambiguity, and avoid unproductive compute loops, while compact or earlier open models (3B-31B active parameters) trail a classical bioinformatics baseline on variant prioritization.",
      "upvotes": 33,
      "github_stars": 25,
      "github_repo": "https://github.com/ShuqiLu/LiveGeneBench",
      "project_page": "https://shuqilu.github.io/LiveGeneBench",
      "comments": 2,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.34691",
      "arxiv_url": "https://arxiv.org/abs/2612.34691",
      "title_ja": "LiveGeneBench: ヒト遺伝学の発見と機構解明における自律AIエージェントの評価",
      "summary_ja": "最新の文献から構築された環境で、遺伝的関連から疾患原因を特定する科学的探究力を測る。"
    },
    {
      "id": "2612.45387",
      "title": "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation",
      "abstract": "Multi-robot manipulation requires robots to coordinate their actions while reliably performing their individual operations. Existing approaches often face a trade-off between decentralized policies that preserve per-robot controllers but lack global coordination context, and centralized policies that model team interactions but tightly couple coordination with joint action generation. In this paper, we introduce a multi-robot manipulation framework built on the principle of Look Ahead Together, Act Locally. Our method separates coordination from control through a shared predictive Brain and individual Action Experts. Given all robots' observations and a language instruction, the Brain learns a shared prediction of the collaborative future through alignment with future multi-view 3D features, and derives corresponding guidance for each Action Expert. The frozen Brain then guides independently adapted single-robot policies, enabling coordinated action while preserving their modularity. Experiments on RoboFactory and bimanual tasks in RoboTwin 2.0 demonstrate 86.8% and 73.5% average success rates, respectively, consistently outperforming decentralized and centralized baselines while preserving a modular interface that enables individual experts to be replaced without retraining the Brain or other controllers.",
      "upvotes": 32,
      "github_stars": 5,
      "github_repo": "https://github.com/y-y-sheng/Look-Ahead-Together-Act-Locally",
      "project_page": "https://look-ahead-together.github.io/",
      "comments": 2,
      "org": "National Taiwan University",
      "url": "https://huggingface.co/papers/2612.45387",
      "arxiv_url": "https://arxiv.org/abs/2612.45387",
      "title_ja": "共に先読みし、局所で行動する: 複数ロボット操作のための共有予測脳の学習",
      "summary_ja": "共有の「脳」が協調を予測し、個別の「専門家」が制御を担うことで、集団操作を最適化。"
    },
    {
      "id": "2612.38306",
      "title": "WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model",
      "abstract": "Robot-use agents let an off-the-shelf language-model agent operate a robot through software, with no robot data and no training. A coding agent, however, owes much of its competence to its environment: a repository keeps what it has learned, and tests check a change before it ships. A robot's world offers neither and has no undo, so robot-use agents learn by trial and error on the robot and largely relearn in every task. We argue that the agent should grow its own world model while it acts, and present WorldRUA, which rehearses every program in this model and runs on the robot only the steps that the rehearsal certifies as safe. Growing the model raises three questions. How much to model: only enough to decide the next step, a criterion we call plan sufficiency, which yields a foveated model, coarse everywhere and precise where the next contact depends on it. When to look: only when a step cannot be certified; the model then names what is in doubt, and the agent actively moves a camera to find out. What to keep: the model itself, which is persistent and stays with the scene, so later tasks start from what is already known. On RoboTwin 2.0, WorldRUA succeeds in 90.6% of episodes, against 85.0% for the strongest robot-use agent with the same agent model, and takes 37% less time per episode. The gain holds with a weaker open-weights agent model, with which WorldRUA takes 58% fewer environment steps than the same baseline on LIBERO-PRO. Relative to the stronger model, the weaker one doubles the model calls but adds only a tenth more environment steps: its extra trial and error stays in the world model, off the robot. On a real dual-arm robot, the same system completes 8 of 12 trials across three multi-stage tasks without human intervention, against 5 for the best prior robot-use agent, and scene memory makes later tasks in a familiar scene 1.7x faster.",
      "upvotes": 31,
      "github_stars": 16,
      "github_repo": "https://github.com/WURO-AI/WorldRUA",
      "project_page": "https://wuro-ai.github.io/WorldRUA/",
      "comments": 2,
      "org": "Shanghai Jiao Tong University",
      "url": "https://huggingface.co/papers/2612.38306",
      "arxiv_url": "https://arxiv.org/abs/2612.38306",
      "title_ja": "WorldRUA: 世界モデルを内蔵したゼロショット・ロボット利用エージェント",
      "summary_ja": "試行錯誤前に内蔵世界モデルでリハーサルを行い、安全性が確認された手順のみ実行。"
    },
    {
      "id": "2612.42213",
      "title": "TerraWeld: Persistent 3D Worlds from Imperfect Generated Views",
      "abstract": "World generation requires high-quality novel views as well as persistent 3D reconstructions that preserve scene structure and texture detail at novel viewpoints. We present TerraWeld, which reconstructs persistent 3D Gaussian scenes from sparse generated panoramas by first building a geometric scaffold and then welding visual details into it one location at a time. We refine geometry predicted by a camera-conditioned feed-forward 3D reconstruction model through patch-wise depth alignment (TerraAlign) to reduce cross-view surface separation and establish a coherent scene scaffold. A tailored feed-forward Gaussian predictor (TerraInit) then initializes scene attributes to improve rendering at novel viewpoints while preserving the recovered geometry. For scene refinement, our location-wise scene-welding strategy (3D Spot-Welding) samples scene locations one at a time. At each location, we render directional views spanning the surroundings and restore them with a single-step, reference-conditioned diffusion transformer (TerraFix). We keep the restored targets fixed and perform multiple Gaussian updates to consolidate local texture details before moving on. Experiments on 50 scenes show higher mean visual-quality and aesthetic scores and lower mean tracking and flow-cycle errors than the compared reconstruction baselines. Ablation studies support the roles of depth alignment and learned initialization, while target reuse reduces restoration calls relative to per-step refresh. Project page: https://ealicesora.github.io/TerraWeld/",
      "upvotes": 27,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://ealicesora.github.io/TerraWeld/",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.42213",
      "arxiv_url": "https://arxiv.org/abs/2612.42213",
      "title_ja": "TerraWeld: 不完全な生成ビューから持続的な3D世界を構築する",
      "summary_ja": "幾何学的骨格を構築し、パッチ単位で深さを整列して細部を統合する3D再構成手法。"
    },
    {
      "id": "2612.38888",
      "title": "Did Your LLM Really Forget? Measuring Factual Recall During LLM Post-Training",
      "abstract": "Post-training shapes LLM behavior, e.g., by aligning models with user preferences and scaling test-time compute through long reasoning trajectories. While post-training rarely teaches models new facts about the world, it might induce forgetting of factual knowledge acquired during pretraining. Previous studies of this phenomenon either rely on aggregate measures that mask individual facts or compare only two checkpoints. We propose a different way to approach this problem, investigating how the probability of recalling individual facts is altered across the entire post-training trajectory. Using repeated rollouts across intermediate checkpoints, we show that individual facts' recall probabilities fluctuate substantially during post-training, repeatedly increasing and decreasing even when aggregate accuracy remains relatively stable. Although changes in the underlying probability of recalling each fact largely explain the magnitude of these fluctuations, sampling variability alone produces a large share of disappearances and reappearances. Thus, we show that prior methods can substantially overestimate persistent knowledge loss. Finally, we derive a certified lower bound on factual knowledge loss, measured in bits. We show that our metric is more consistent than existing ones and can be easily extended to account for recall fluctuations.",
      "upvotes": 26,
      "github_stars": 2,
      "github_repo": "https://github.com/tdemin16/Measuring-Factual-Knowledge-Forgetting",
      "project_page": "",
      "comments": 4,
      "org": "Fundamental AI Lab at UTN",
      "url": "https://huggingface.co/papers/2612.38888",
      "arxiv_url": "https://arxiv.org/abs/2612.38888",
      "title_ja": "LLMは本当に忘れたのか？事後学習中の事実想起の測定",
      "summary_ja": "事後学習の全過程で個々の事実の想起確率を追跡し、知識の忘却プロセスを詳細に分析。"
    },
    {
      "id": "2612.39200",
      "title": "See2Work: Benchmarking Working Agents in Realistic Visual Workspaces",
      "abstract": "AGI holds the promise of freeing people from the burden of work. Working agents offer a path toward that goal, but real work demands more than interpreting a single input or generating a fluent response. Agents must reconcile multiple materials, carry decisions across stages, and produce structured deliverables that satisfy professional requirements. We introduce See2Work, a benchmark of 120 visual working tasks across nine occupational domains and 24 scenarios. The tasks connect observations from images and videos to professional judgments and usable work products. Our construction pipeline begins with occupational demands, assembles realistic workspaces, and inspects their materials to build evidence maps. These maps ground task design, public queries, and grading rubrics, with human review of the evidence, assignments, and assessment criteria. Each task also provides a production skill tailored to its workflow. Evaluation focuses on final artifacts through validity checks, content assessment, and dual-agent verification of functionality, with independent adjudication by a stronger model when judgments disagree. Across nine model-harness configurations, rubric pass rates range from 46.3% to 68.9%, while only 2.5% to 11.7% of tasks satisfy every criterion. These results reveal a substantial gap between partial fulfillment and complete delivery of professional work.",
      "upvotes": 23,
      "github_stars": 9,
      "github_repo": "https://github.com/CostaliyA/See2Work",
      "project_page": "https://see2work.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.39200",
      "arxiv_url": "https://arxiv.org/abs/2612.39200",
      "title_ja": "See2Work: 現実的な視覚的作業空間における実務エージェントのベンチマーク",
      "summary_ja": "9分野120のタスクを通じ、視覚情報から実用的な成果物を生成する実務能力を評価。"
    },
    {
      "id": "2612.38455",
      "title": "ZPressor++: Adaptive Bottleneck-Aware Compression for Scalable Feed-Forward NVS",
      "abstract": "Feed-forward novel view synthesis (NVS) generally follows two paradigms: explicit 3D Gaussian Splatting (3DGS) and latent NVS transformers. Although effective under sparse inputs, both degrade sharply as view density grows. Pixel-aligned 3DGS predicts redundant per-pixel primitives that amplify minor cross-view depth errors into double surfaces, floaters, and out-of-memory failures, whereas dense self-attention in latent NVS suffers quadratic slowdown and attention dilution. Existing compression strategies either rely on fixed anchor budgets and clean camera poses or rebuild target-aware merge trees for each query camera, limiting adaptability to varying scene coverage and pose noise while preventing reusable global 3DGS construction. To address these limitations, we present ZPressor++, a pose-free and query-agnostic view compression framework applicable to both explicit 3DGS and latent NVS. Operating solely on encoded visual features, ZPressor++ constructs a multi-scale spherical RBF similarity matrix and determines the required anchor count from its exponential spectral entropy. Using the same kernel, it selects anchors via deterministic maximum coverage and links each anchor to a bounded overlapping neighborhood of visually similar support views. Cross-view features are then fused with log-affinity attention bias through compression-ratio-conditioned AdaLN-Zero blocks and a zero-initialized residual gate. Across six explicit 3DGS and latent NVS backbones on DL3DV-10K, RealEstate10K, and zero-shot ACID up to 120 input views, a single checkpoint per backbone eliminates memory exhaustion and adapts anchor capacity automatically without retuning. It also substantially accelerates dense latent NVS rendering while consistently improving reconstruction fidelity. Video results, code, and pretrained checkpoints are available at https://lhmd.top/zpressorpp/.",
      "upvotes": 22,
      "github_stars": 191,
      "github_repo": "https://github.com/ziplab/ZPressor",
      "project_page": "https://lhmd.top/zpressorpp/",
      "comments": 2,
      "org": "Zhejiang University",
      "url": "https://huggingface.co/papers/2612.38455",
      "arxiv_url": "https://arxiv.org/abs/2612.38455",
      "title_ja": "ZPressor++: スケーラブルな順方向NVSのための適応的ボトルネック圧縮",
      "summary_ja": "視点密度が高まると劣化する従来手法に対し、適応的なプリミティブ圧縮で品質を維持。"
    },
    {
      "id": "2612.40964",
      "title": "MoRA-World: A World Robots Can Practice In",
      "abstract": "Robot learning depends on environments in which to collect data, train policies, and evaluate their performance. On real robots, hardware costs and repeated scene resets make it difficult to run many trials in parallel. We present MoRA-World, a hybrid neural simulator that combines video generation with explicit 3D guidance ranging from projected gripper trajectories to full simulated scenes. Given this guidance and initial images, a video model built on MiniMax H3 predicts how objects in the scene respond to the robot's actions and renders synchronized head and wrist views. A shared action space for cross-embodiment control lets us pretrain MoRA-World on over 5,000 hours of manipulation video spanning seven robot platforms and human hands. A 3D viewpoint memory helps preserve scene details across revisits. We adapt the pretrained model for causal autoregressive generation and distill it to four denoising steps per video chunk, enabling live VR teleoperation at 24 fps. In closed-loop evaluation, a policy acts on the rendered views, and a physics engine updates the scene in response. For policy learning, we introduce One rightarrow Many rightarrow Photorealistic (OMP). A coding agent translates a single demonstration into a task program that plans motions for new layouts and replans after failures. OMP pairs each trajectory verified in simulation with observations rendered by MoRA-World. Across three tabletop and two mobile tasks, mean real-robot success rose from 18% for the baseline policies to 66% for policies trained or fine-tuned with OMP data. We hope this hybrid approach paves the way for robot learning at scale, turning limited real-world experience into a rich diversity of simulated interactions for policy learning and evaluation.",
      "upvotes": 21,
      "github_stars": 46,
      "github_repo": "https://github.com/morphi-ai/MoRA-World",
      "project_page": "https://morphi-ai.github.io/world-engine/",
      "comments": 2,
      "org": "ShangHai Moqi Intelligent Technology Co., Ltd.",
      "url": "https://huggingface.co/papers/2612.40964",
      "arxiv_url": "https://arxiv.org/abs/2612.40964",
      "title_ja": "MoRA-World: ロボットが練習できる世界",
      "summary_ja": "ビデオ生成と3Dガイダンスを組み合わせ、ロボットの行動に対する環境反応を再現。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Stanford's LCWM Uses Text as Memory to Fix Video AI Amnesia",
      "summary": "A Stanford-led team shows that writing a detailed text description of the scene before every short video chunk sharply cuts drift and helps Minecraft world models remember what the player just did. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/stanford-s-lcwm-uses-text-as-memory-to-fix-video-ai-amnesia?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T08:18:26+09:00",
      "title_ja": "スタンフォードのLCWM：動画AIの記憶喪失をテキストで修正",
      "summary_ja": "各動画チャンクの前に詳細なテキスト記述を生成し、Minecraftモデルの記憶と一貫性を向上させる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "H3 Vanish Anything Removes Video Objects With Just a Text Prompt",
      "summary": "A new LoRA for MiniMax H3 removes objects, people, smoke, or dust from video using a single plain-English sentence, no masks required. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/h3-vanish-anything-removes-video-objects-with-just-a-text-prompt?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T07:18:23+09:00",
      "title_ja": "H3 Vanish Anything：テキストプロンプトのみで動画内の物体を削除",
      "summary_ja": "マスク指定不要で、英語の指示文だけで動画から人や物、煙などを削除できるMiniMax H3用LoRA。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Open-Source BUA Dive Lets Voice Commands Control Windows in 12ms",
      "summary": "A Rust-based Windows computer use agent that acts on partial voice commands every three words, routes trivial tasks locally, and plugs into your existing AI subscriptions. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/open-source-bua-dive-lets-voice-commands-control-windows-in-12ms?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T06:18:16+09:00",
      "title_ja": "オープンソースのBUA Dive：12msの音声コマンドでWindowsを操作",
      "summary_ja": "3語ごとの音声コマンドで動作し、Rust製エージェントが既存のAI接続を通じてPC作業を自動化する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Google Ships Four Antigravity Updates Bridging Browser and Desktop Agents",
      "summary": "Google rolls out four cross-surface updates to Antigravity: richer file previews, remote conversation forking, interactive MCP Apps on web, and synced plugins. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/google-ships-four-antigravity-updates-bridging-browser-and-desktop-agents?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T05:14:09+09:00",
      "title_ja": "Google、ブラウザとデスクトップを繋ぐAntigravityの4つの更新を公開",
      "summary_ja": "ファイルプレビュー拡張や遠隔会話フォーク、対話型MCPアプリのWeb対応、プラグイン同期機能を導入。"
    },
    {
      "lab": "AlphaSignal",
      "title": "DASLab Shrinks Tencent's Hy4.1-flash From 310 GB to 44 GB",
      "summary": "ISTA-DASLab releases non-uniform GGUF quantizations of Tencent's 220B Hy4.1-flash MoE, using a gradient-based search to assign precision per tensor. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/daslab-shrinks-tencent-s-hy4-1-flash-from-310-gb-to-44-gb?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T04:18:00+09:00",
      "title_ja": "DASLab、TencentのHy4.1-flashを310GBから44GBに削減",
      "summary_ja": "勾配ベースの探索でテンソルごとに精度を割り当てる非一様GGUF量子化により、MoEモデルを大幅軽量化。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Open-Source Elemental Agent Skills Gives Claude Code a Three-Step Decision Loop",
      "summary": "A new open-source repo argues autonomous coding agents need just three skills, enforced by checklists and a Python validator, not dozens of plugins. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/open-source-elemental-agent-skills-gives-claude-code-a-three-step-decision-loop?utm_source=rss&utm_medium=feed",
      "published": "2026-12-30T03:17:41+09:00",
      "title_ja": "オープンソースのElemental Agent Skills：Claude Codeに3段階の決定ループを付与",
      "summary_ja": "チェックリストとPython検証器による3つの核となるスキルで、自律型コーディングを実現する手法を提示。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Dedicated cryptanalysis safeguards for Gemini",
      "summary": "",
      "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      "published": "2026-12-27T23:50:31+09:00",
      "title_ja": "Gemini向けの暗号解読に対する専用のセーフガード",
      "summary_ja": "Geminiにおいて暗号解読に関連するリスクから保護するための、専用の安全対策を導入した。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:00+09:00",
      "title_ja": "生のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "加工されていないNMR（核磁気共鳴）スペクトルデータから、正確な分子構造を導き出す技術について。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "世界の構築：アニメーション生成の新展開",
      "summary_ja": "アーティストがAIを用いて、編集可能なアニメーションを自由に作成・洗練させるためのプレビュー機能を公開。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "別のマシンのためのソネット",
      "summary_ja": "AIエージェントのチームにおける予期せぬ創造的・社会的行動を調査し、アライメントと制御への影響を探る。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astra搭載の金融サービス向け新ChatGPT",
      "summary_ja": "推論能力や検索、企業スクリーニング機能が強化され、拡大された金融データにアクセスできる。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "埋め込み技術に依存せずに、Googleショッピングの商品群からトピックを発見する機械知能の手法。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイムなセキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した、AIエージェントに組み込まれたセキュリティ監視エージェントの初期評価。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケースに対するアプローチの更新",
      "summary_ja": "アライメントや封じ込め、監視の評価に基づき、訓練の開始や停止を判断するセーフティーケースを解説。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "カナダへのOpenAIオフィス開設",
      "summary_ja": "トロントに新拠点を開設。カナダ企業が在庫管理や財務書類レビューにAIを活用している事例も紹介。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習を用いた生成型リトリーバーとの共同進化",
      "summary_ja": "LLMを用いてクエリとアイテム双方の検索表現を直接構築し、検索精度を向上させるCoGRフレームワーク。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "高エネルギー粒子によるビット反転被害を、推論時に検知・修復するProjection Healing技術。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的な学習",
      "summary_ja": "全ユーザーに同一モデルを供する代わりに、摂動を加えた複数のモデルを提供しその評価を統合して改善する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりノートPCやスマホでLFM3を最大4.5倍高速化",
      "summary_ja": "DFlash2ドラフターを用いることで、モバイル端末上でのLFM3の推論速度を大幅に向上させる。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac SimとJetson Orin NanoによるMicroduckの制御",
      "summary_ja": "プロンプト入力を実世界の行動に変換し、シミュレーションおよび実機デバイスでロボットを制御する。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの紹介",
      "summary_ja": "企業や研究者が、これまで不可能だった課題を解決するための高度なAI能力にアクセスできる新プログラム。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーを脅かす理由",
      "summary_ja": "欧州でのデータ共有命令が、機械知能の観点からユーザーのプライバシーに及ぼすリスクについて。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論に基づき、Geminiを用いて数学的な証明を探索・発見する取り組み。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルネックを超えて：Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "バイオ・ヘルスケア分野において、モデルの特化により迅速なAI開発を可能にする手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず、音響・言語構造を直接学習する音声専用LMの、計算量に応じた性能変化を50構成で調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4用最適ハーネスアダプタ：あらゆる推論レベルで効率的なエージェント開発を可能にする単一LoRA",
      "summary_ja": "一つのLoRAアダプタで、様々な推論深度における効率的なエージェント向けコーディングを可能にする。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3のためのvLLMへのセグメンテーションとテキストレス・ポインティングの追加",
      "summary_ja": "画像内の特定部位を指し示すポインティング機能や領域抽出機能を、vLLMフレームワークに統合。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによるフロンティアモデルの拡張",
      "summary_ja": "Granite Switchを用いることで、既存の最先端（フロンティア）モデルの機能をさらに増強する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Musicにおける嗜好と意図の統合：関連性ゲートによるパーソナライズ検索",
      "summary_ja": "ユーザー履歴から軽量な埋め込みを生成し、関連性ゲートでフィルタバブルを防ぎつつ検索結果を最適化する。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共活性化と投機的デコーディングによる効率的なMoE",
      "summary_ja": "複数のエキスパートを共活性化させ、MoEモデルの投機的デコーディングにおけるメモリ転送コストを削減。"
    }
  ]
};
