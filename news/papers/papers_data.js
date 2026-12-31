window.papersData = {
  "updated_at": "2026-12-31 10:07 JST",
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
      "id": "2612.45982",
      "title": "One Action Protocol for All Robots",
      "url": "https://arxiv.org/abs/2612.45982",
      "pdf": "https://arxiv.org/pdf/2612.45982",
      "authors": [
        "Fengxiaoxiao Li",
        "Chao Liang",
        "Xu Huang",
        "Yufeng Sun",
        "Ke Chen",
        "Jianhuan Lai"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 11 figures, 11 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "new"
      ],
      "star_quote": "We present Unified-System0 (US0), a runtime framework that decouples upstream action",
      "signals": [],
      "headline": "異種ロボット間で動作実行層を共通化する統合プロトコル「Unified-System0」",
      "what": "ロボット固有のアクション空間を、111次元のAction Interfaceを持つ共通の物理実行層（System0）に抽象化するフレームワークです。上位のポリシー（System1）やエージェント（System2）を変更することなく、四足歩行、ヒューマノイド、多指ハンドなどの多様なハードウェアで動作を実行できます。",
      "enables": "ALOHA-AgileXで学習したポリシーを3種の異なるロボットへゼロショットで転送し、RoboTwinタスクで57.92%の成功率を達成したほか、System0のアップグレードのみで成功率を38%から44%へ向上させました。",
      "why_it_matters": "ハードウェアと制御ソフトウェアを分離することで、共通の基盤モデルを多様なロボットに即座に適用でき、ハードウェア側の進化が全ての既存モデルに恩恵を与える構造を実現します。",
      "tags": [
        "ロボティクス",
        "基盤モデル"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.47029",
      "title": "ForenEvolve: Hypothesis-Driven Program Evolution for AI-Generated Image Detection",
      "url": "https://arxiv.org/abs/2612.47029",
      "pdf": "https://arxiv.org/pdf/2612.47029",
      "authors": [
        "Yifei Li",
        "Jihang Wu",
        "Yanran Zhang",
        "Yu Zheng",
        "Lei Chen",
        "Jie Zhou"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to ICLR2027",
      "hf_upvotes": 7,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "exceeding the strongest published detector by 9.12 percentage points",
      "signals": [],
      "headline": "仮説駆動型のプログラム進化によりAI生成画像を検知する「ForenEvolve」",
      "what": "AI生成画像の検知器を開発するために、言語モデルエージェントが仮説の記録と実験を繰り返してプログラムを自動進化させるフレームワークです。特徴量の抽出、データ拡張、バックボーンのLoRA適応などの設定を最適化します。",
      "enables": "12の公開ベンチマークで平均94.34%のバランス正確度を達成し、既存の最良の検知器を9.12ポイント上回る性能を示しました。",
      "why_it_matters": "画像生成モデルや加工条件の組み合わせが膨大な中で、人手による試行錯誤をエージェントが自動化し、未知の生成器に対しても高い検知能力を持つモデルを構築できます。",
      "tags": [
        "AI生成検知",
        "自律エージェント"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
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
      "id": "2612.46228",
      "title": "Forecast: Today's Query Is Tomorrow's Key",
      "url": "https://arxiv.org/abs/2612.46228",
      "pdf": "https://arxiv.org/pdf/2612.46228",
      "authors": [
        "Choo Sin Wai",
        "Dake Zhong",
        "Jingye Zhang",
        "Zirong Ding",
        "Kangjie Chen",
        "Dongbin Zhang"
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
        "new"
      ],
      "star_quote": "introduce Forecast, a recurrent architecture built on a simple rule: today's query",
      "signals": [],
      "headline": "現在のクエリを次ステップの書き込みキーに利用する再帰型アーキテクチャ「Forecast」",
      "what": "Delta-ruleを用いた再帰型言語モデルにおいて、「今日のクエリを明日のキーにする」というルールで書き込み座標を固定する手法です。これにより、予測エラー（残差）が予測の修正に直接寄与することを保証し、数理的に効率的なシングルチャンクの並列計算を実現します。",
      "enables": "1.3Bパラメータのモデルにおいて、Gated DeltaNet-2を上回るパープレキシティと文脈内検索能力を達成し、かつ高い推論スループットと長いコンテキストへの外挿性を両立しました。",
      "why_it_matters": "メモリの更新と実際の予測誤差を密結合させることで、RNNライクな固定サイズ状態を持つモデルの学習効率と表現力を向上させます。",
      "tags": [
        "言語モデル",
        "RNN"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.46725",
      "title": "PearsonImage: Image Representation by Adaptive Generalized Fourier Expansion Splatting",
      "url": "https://arxiv.org/abs/2612.46725",
      "pdf": "https://arxiv.org/pdf/2612.46725",
      "authors": [
        "Hanhai Zhou",
        "Bing Zeng"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "42 pages, 18 figures, 18 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "surpassing GaussianImage++ by an average of 9.02 dB on Kodak and 8.97 dB on DIV2K.",
      "signals": [],
      "headline": "Pearsonエンベロープと直交基盤を用いた画像スプラッティング技術「PearsonImage」",
      "what": "画像の表現に、学習されたPearsonエンベロープと疎な多項式信号を組み合わせたGeneralized Fourier Expansion Splattingを導入する手法です。各スプラット内でモードが直交し、等しいエネルギーを持つように閉形式のデカルト基底を導出しています。",
      "enables": "KodakおよびDIV2Kデータセットにおいて、既存のGaussianImage++を平均で約9dB上回るPSNRを記録し、全ての評価パラメータ予算で最高精度を達成しました。",
      "why_it_matters": "スプラットの形状変更に伴うテクスチャ表現の相関問題を解決し、限られたパラメータ数で極めて高精度な画像表現を可能にします。",
      "tags": [
        "画像表現",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.46826",
      "title": "TopoBound: From Pixel Proximity to Path Topology for Vision-Language Reasoning on Dense Maps",
      "url": "https://arxiv.org/abs/2612.46826",
      "pdf": "https://arxiv.org/pdf/2612.46826",
      "authors": [
        "Yixuan Wang",
        "Pengyang Wang"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 9 figures, 11 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "TopoBound improves route planning accuracy by up to 35.9 percentage points",
      "signals": [],
      "headline": "都市地図のトポロジーを考慮した推論と強化学習を行う「TopoBound」",
      "what": "2D地図のピクセル上の近接性と実際のトポロジー（接続性）の乖離を埋めるためのフレームワークです。接続された構造を強調するTopoMaskと、部分的に正しいルートにも適切なフィードバックを与えるトポロジー認識型の強化学習（Topo-GRPO）を導入しています。",
      "enables": "ルートプランニングの精度を最大35.9ポイント向上させ、産業用の配管図など未知の領域に対しても強力なゼロショット汎化性能を示しました。",
      "why_it_matters": "VLMが陥りやすい「画像的に近いが繋がっていない」経路の誤認識を、視覚的・学習的アプローチの両面から解決します。",
      "tags": [
        "VLM",
        "強化学習"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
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
      "id": "2612.45899",
      "title": "Solver-Free Adaptive Mesh Generation via Solution-Aware Sizing",
      "url": "https://arxiv.org/abs/2612.45899",
      "pdf": "https://arxiv.org/pdf/2612.45899",
      "authors": [
        "Luping Li (Tongji University",
        "China)",
        "Xing Su (Hohai University",
        "China)",
        "Zhongming Jin (Tongji University",
        "China)"
      ],
      "categories": [
        "cs.LG",
        "cs.CE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "27 pages, 19 figures, including supplementary material",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "MAAS reduces estimated discretization error by 14.75% at matched element counts",
      "signals": [],
      "headline": "PDEを解かずに解の特性に応じた最適メッシュを生成する手法「MAAS」",
      "what": "幾何形状と境界条件から、有限要素法の精度を高めるための適切なメッシュサイズと配置を一度のパスで予測する、物理応答学習ベースのメッシュ生成手法です。学習された物理的応答をガイドとして、サイズ予測とサイジングポイントの配置を同時に最適化します。",
      "enables": "6つの3D弾性・熱伝導ベンチマークにおいて、最強の学習済みベースラインと比較して、同等の要素数で誤差を14.75%削減し、メッシュ生成時間を66.1%短縮しました。",
      "why_it_matters": "従来の手法のように反復的なPDE計算を必要とせず、境界条件や幾何形状の変化に即座に適応できる効率的な数値解析を可能にします。",
      "tags": [
        "機械学習",
        "シミュレーション"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45480",
      "title": "Why Memorize When You Can Mutate? A Stateless Defense Against Query-Based Black-Box Adversarial Attacks via Learned Model Diversity",
      "url": "https://arxiv.org/abs/2612.45480",
      "pdf": "https://arxiv.org/pdf/2612.45480",
      "authors": [
        "Guoming Wu",
        "Lannan Luo",
        "Qiang Zeng"
      ],
      "categories": [
        "cs.CR",
        "cs.CV",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "37 pages, 5 figures, 21 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "In the same setting, the strongest randomized baseline, Adv-BNN, retains 23.1%.",
      "signals": [],
      "headline": "モデル変異を用いたステートレスなブラックボックス敵対的攻撃への防御手法「DISSENT」",
      "what": "過去のクエリ履歴を記録せずに、Bayesian LoRAを用いて多様なモデルのバリアント（変異体）を生成し、推論のたびに独立してサンプリングする防御手法です。各バリアントはクリーンな入力には一致しつつ、他のバリアント向けに作られた敵対的例に対して正解を出すよう学習されています。",
      "enables": "CIFAR-10においてSquare Attackに対する頑健精度を、30回の応答平均（EOT）を用いても62.8%から59.5%への低下に留め、既存のAdv-BNN（23.1%）を大きく上回る防御性能を実現しました。",
      "why_it_matters": "クエリ履歴を監視する既存のステートフルな防御と異なり、移転性の高い敵対的例に対しても1枚目の画像から防御が可能であり、計算コストを抑えた単一パスでの推論が可能です。",
      "tags": [
        "敵対的学習",
        "モデルの頑健性"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45519",
      "title": "ScattSBDD: Multi-Scale Graph Scattering-Enhanced Diffusion for Structure-Based Drug Design",
      "url": "https://arxiv.org/abs/2612.45519",
      "pdf": "https://arxiv.org/pdf/2612.45519",
      "authors": [
        "Abdeljalil Zoubir",
        "Badr Missaoui"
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
      "star_quote": "RDKit validity increased from 88.07% to 90.34%.",
      "signals": [],
      "headline": "幾何学的スキャッタリングを用いてリガンド構造の精度を高める拡散モデル「ScattSBDD」",
      "what": "タンパク質ポケットを条件とする拡散モデルにおいて、幾何学的スキャッタリングを用いてデノイジング中のリガンドの幾何構造を教師あり学習する手法です。4つのウェーブレットスケールで原子特徴の空間配置を比較する損失関数を導入し、学習パラメータを増やさずに構造を制御します。",
      "enables": "PDBbindデータセットにおいて、生成されたリガンドの結合長の誤差（Wasserstein-1距離）をDiffSBDDと比較して47.71%削減し、RDKitによる有効性も88.07%から90.34%へ向上させました。",
      "why_it_matters": "座標やペア距離の再構成誤差だけでは区別できない複雑な幾何学的構成を識別可能にし、創薬設計における化学的な妥当性を大幅に改善します。",
      "tags": [
        "創薬支援",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45716",
      "title": "Deleted Rare Successes: Importance-Ratio Masking and Knowledge Collapse in Agentic RL",
      "url": "https://arxiv.org/abs/2612.45716",
      "pdf": "https://arxiv.org/pdf/2612.45716",
      "authors": [
        "Chuanqi Gao",
        "Liang Li",
        "Yelei Xiao",
        "Sijun Liu",
        "Can Guo"
      ],
      "categories": [
        "cs.CL"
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
      "star_quote": "Our Tail-Aware Masking (TAM) caps a token's weight instead of deleting its gradient",
      "signals": [],
      "headline": "エージェント型RLにおけるレアな成功例の勾配削除を防ぐ「Tail-Aware Masking」",
      "what": "RL学習中に安定性のために重要度比（importance ratio）に基づいてトークンの勾配を削除する際、ロングテールの知識（稀な成功例）が失われる「知識の崩壊」を分析した研究です。分布を鋭くしすぎる場合にのみ勾配を削除せず重みを制限するTail-Aware Masking (TAM) を提案しています。",
      "enables": "Qwen2.5-3Bを用いた検索エージェントにおいて、従来の勾配削除によるテールの知識の損失を68%削減し、既存のDPPO（42%）よりも高い保持性能を示しました。",
      "why_it_matters": "強化学習による言語モデルの最適化と、モデルが元々持っている稀な事実に関する知識の保持を両立させるための重要な知見を提供します。",
      "tags": [
        "強化学習",
        "LLM"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45988",
      "title": "LeapStep: Learning to Reduce Recurrent Computation in Looped Transformers",
      "url": "https://arxiv.org/abs/2612.45988",
      "pdf": "https://arxiv.org/pdf/2612.45988",
      "authors": [
        "Xuanqi Zhang",
        "Yushu Li",
        "Jiaqi Liu",
        "Xiaoxiao Li"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Projec Page: https://leapstep-loop.github.io/leapstep/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we introduce LeapStep, which predicts the remaining displacement from each early",
      "signals": [],
      "headline": "ループ型Transformerの残差予測により推論を加速する「LeapStep」",
      "what": "ループ型Transformerの隠れ状態の更新（残差）に予測可能性があることに着目し、現在の残差から将来の変位を線形写像で予測して加算する手法です。モデルを凍結したまま、ラベルなしの自己軌跡データから予測マップを閉形式で学習します。",
      "enables": "3.5Bパラメータのモデル「Huginn」において、数学ベンチマークでの精度を維持しつつ、デコーディング深度を33.9%削減し、バッチサイズ16で1.95倍の高速化を達成しました。",
      "why_it_matters": "既存のアーリーエグジット（早期終了）手法を補完し、反復的な計算をショートカットすることで、ループ型アーキテクチャの推論効率を大幅に高めます。",
      "tags": [
        "Transformer",
        "推論加速"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.46024",
      "title": "Physically Aware Post-Training for Diffusion-Based Protein Dynamics",
      "url": "https://arxiv.org/abs/2612.46024",
      "pdf": "https://arxiv.org/pdf/2612.46024",
      "authors": [
        "Haolin Cong",
        "Kevin Han",
        "Xiaoyu Wu",
        "Niloofar Mireshghallah"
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
      "star_quote": "SPARC-MD achieves state-of-the-art performance on the ATLAS benchmark",
      "signals": [],
      "headline": "物理制約を考慮した事後学習でタンパク質動態シミュレーションを精度向上させる「SPARC-MD」",
      "what": "自己回帰的な拡散モデルを用いたタンパク質動態シミュレーションにおいて、推論時の誤差蓄積を抑えるための物理認識型事後学習手法です。短いロールアウトによる誤差のシミュレーションと、デノイジングステップを通じた物理的損失の勾配バックプロパゲーションを組み合わせています。",
      "enables": "ATLASベンチマークにおいて、従来手法より1.57倍高速でありながら、エネルギー変動を70%、ドリフトを67%削減し、構造的な妥当性を2.13倍向上させました。",
      "why_it_matters": "拡散モデルによる高速な動態シミュレーションにおいて課題であった「時間の経過に伴う構造崩壊」を物理制約の導入によって克服しました。",
      "tags": [
        "バイオAI",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.47119",
      "title": "Neural networks in contact geometry",
      "url": "https://arxiv.org/abs/2612.47119",
      "pdf": "https://arxiv.org/pdf/2612.47119",
      "authors": [
        "Mark Lowell",
        "Kevin Sackel",
        "Michael G. Sullivan"
      ],
      "categories": [
        "stat.ML",
        "cs.LG",
        "math.SG"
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
      "star_quote": "proves they satisfy the universal approximation theorem in the space of",
      "signals": [],
      "headline": "接触幾何学におけるニューラルネットワークの普遍性定理の証明",
      "what": "接触幾何学の空間における接触同相写像（contactomorphism）を、特定の「接触レイヤー」を持つニューラルネットワーク（ContNN）で普遍近似できることを数学的に証明した論文です。Leanを用いた形式的手法による証明も含まれています。",
      "enables": "2n+1次元のユークリッド空間において、わずか2種類の特殊な接触レイヤーを用いることで、接触構造を保持する任意の写像を近似できることを示しました。",
      "why_it_matters": "物理学や幾何学における制約を持つ写像をニューラルネットワークで扱うための理論的基礎を築き、形式言語による検証済み証明を提供しています。",
      "tags": [
        "幾何学的ディープラーニング",
        "数学的証明"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45769",
      "title": "Moodist: GPU Collectives as CPU-Driven Compiled Plans",
      "url": "https://arxiv.org/abs/2612.45769",
      "pdf": "https://arxiv.org/pdf/2612.45769",
      "authors": [
        "Vegard Mella",
        "Thu Ngoc Le",
        "Jacob Kahn"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.DC"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 3 figures, 8 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "moodist achieves geometric-mean speedups of 1.44-1.98x over NCCL's fastest mode per configuration, up to 4.98x",
      "signals": [],
      "headline": "CPU主導のコンパイル済み実行計画による超高速GPU通信ライブラリ「moodist」",
      "what": "NVIDIA GPU向けの集団通信（Collective Communications）ライブラリで、ゼロコピー通信、CPU主導のオーケストレーション、カーネルの動的生成を特徴とします。通信の計画と実行を軽量なランタイムで行います。",
      "enables": "GB300においてNCCLの最速モードに対して最大4.98倍の高速化を実現し、671Bパラメータのモデルを0.5秒で転送（PyTorch DTensorより32倍速）することに成功しました。",
      "why_it_matters": "大規模言語モデルのトレーニングや強化学習における通信オーバーヘッドを劇的に削減し、クラスタ全体の計算効率を最適化します。",
      "tags": [
        "分散学習",
        "HPC"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.46556",
      "title": "Temperature-Conditional GFlowNets via Convex Doob Potentials",
      "url": "https://arxiv.org/abs/2612.46556",
      "pdf": "https://arxiv.org/pdf/2612.46556",
      "authors": [
        "Junyu Fan",
        "Tiago da Silva",
        "Salem Lahlou"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "47 pages, 18 figures, 17 tables. Code: https://github.com/FJY08/doob-gflownets",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "application of GFlowNets to classical error-correcting code generation, where GFlowNets generate codes that outperform a profile-matched PEG construction",
      "signals": [],
      "headline": "凸Doobポテンシャルを用いた温度条件付きGFlowNet「Doob GFlowNet」",
      "what": "報酬の「温度（多様性やサンプリングの鋭さの制御）」を条件として、単一のモデルで多様な分布からサンプリングを可能にするGFlowNetの手法です。将来の報酬に対する温度非依存の測度からのDoob h-変換として定式化しています。",
      "enables": "学習時の温度範囲外への外挿性能を大幅に改善し、古典的な誤り訂正符号の生成タスクにおいてPPOや遺伝アルゴリズムを上回る多様な符号の発見を可能にしました。",
      "why_it_matters": "サンプリング時の多様性と精度のトレードオフを一つのモデルで柔軟かつ正確に制御でき、組合せ最適化や設計問題への応用が期待されます。",
      "tags": [
        "生成モデル",
        "GFlowNet"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.47049",
      "title": "Unlocking Precomputation for Temporal Link Prediction",
      "url": "https://arxiv.org/abs/2612.47049",
      "pdf": "https://arxiv.org/pdf/2612.47049",
      "authors": [
        "Xiaoteng Fan",
        "Meng Liu"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "17 pages, 7 figures. Preprint",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "outperforming the best external baseline on each graph by 2.79 percentage points",
      "signals": [],
      "headline": "事前計算の活用により動的グラフのリンク予測を77倍高速化する「LightTGL」",
      "what": "時間とともに変化するグラフ（動的グラフ）のリンク予測において、ノードの活動履歴やペアの履歴などの特徴量を一度だけ事前計算し、勾配ブースティング決定木と軽量なニューラルネットワークを組み合わせて予測する手法です。",
      "enables": "14のグラフベンチマークにおいて、平均ランキング精度を向上させつつ、計算時間を従来のDyGFormerと比較して累積で77.99倍削減しました。",
      "why_it_matters": "動的グラフモデルの学習における重複計算を排除し、CPUとGPUの並列処理を最適化することで、予測精度の維持と劇的な高速化を両立させました。",
      "tags": [
        "グラフニューラルネットワーク",
        "時系列解析"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.47176",
      "title": "Toner: Improving Muon and AdamW with Input Geometry",
      "url": "https://arxiv.org/abs/2612.47176",
      "pdf": "https://arxiv.org/pdf/2612.47176",
      "authors": [
        "Mohamad Amin Mohamadi",
        "Kaiyue Wen",
        "Tianhao Wang",
        "Zhiyuan Li"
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
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Toner, a lightweight preconditioning rule that uses each layer's running input second moment",
      "signals": [],
      "headline": "Transformerの入力幾何を利用して学習を加速する最適化手法「Toner」",
      "what": "Transformerのレイヤー入力が強い異方性（特定の方向に成分が偏る）を持つことに着目し、入力の二次モーメントを用いて勾配をプレコンディショニングする軽量な規則です。MuonやAdamWに適用可能で、座標変換によって入力を整えます。",
      "enables": "1.2Bパラメータのモデル学習において、Muonと比較してトークン消費量を最大13.0%削減し、8Mバッチサイズでは22.5%の削減を達成しました。",
      "why_it_matters": "追加の計算コストを2%未満に抑えつつ、入力データの幾何学的性質を考慮することで、より少ないステップ数での収束を可能にします。",
      "tags": [
        "最適化アルゴリズム",
        "LLM学習"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.47003",
      "title": "Parallel Jellyfish Merkle Tree Construction and Storage for Blockchain State Commitment",
      "url": "https://arxiv.org/abs/2612.47003",
      "pdf": "https://arxiv.org/pdf/2612.47003",
      "authors": [
        "Parwat Singh Anjana",
        "Rohit Kapoor"
      ],
      "categories": [
        "cs.DC",
        "cs.CR",
        "cs.DB"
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
      "star_quote": "pJMT builds the root, on average, 41.1x faster than Reth's sequential MPT",
      "signals": [],
      "headline": "ブロックチェーンのステート構築を並列化により劇的に高速化する「pJMT」",
      "what": "Jellyfish Merkle Tree (JMT) の構築を並列化し、複数のシャードデータベースに保存するエンジンです。標準的なJMTと全く同じ出力を生成しつつ、設定した深さまでサブツリーを並列に処理するアルゴリズムを採用しています。",
      "enables": "Ethereumメインネットのブロック再生において、Rethの逐次処理と比較してマークルルート構築を41.1倍高速化し、エンドツーエンドのブロック処理時間を3.18倍短縮しました。",
      "why_it_matters": "ブロックチェーンのボトルネックがトランザクション実行からステート（Merkle木）の更新に移行している現状に対し、並列化による解決策を提示します。",
      "tags": [
        "ブロックチェーン",
        "分散システム"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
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
      "id": "2612.45408",
      "title": "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction",
      "url": "https://arxiv.org/abs/2612.45408",
      "pdf": "https://arxiv.org/pdf/2612.45408",
      "authors": [
        "Dianyi Wang",
        "Leheyi De",
        "Shu Yao",
        "Wenhan Wang",
        "Wenhao Fan",
        "Xiangzhao Hao"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 171,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲171"
      ],
      "headline": "エージェント駆動型でリアルタイムな全方位対話を実現する世界モデル「GWM-Elysium-v1」",
      "what": "高レベルな計画を行うOmni Plannerと、リアルタイムで視聴覚生成を行うOmni Streaming Rendererを統合した世界モデルです。状態を持つマルチモーダル参照シーケンスを用いて、対話を通じて一貫した世界状態を維持します。",
      "enables": "RefVIE-Benchなどの複数のベンチマークでトップを記録し、複数ターンの対話におけるセームブレイク（つなぎ目の不自然さ）を17.5%から0.6%に劇的に改善しました。",
      "why_it_matters": "オフラインの生成ではなく、リアルタイムの対話や空間探索が可能なインタラクティブな世界モデルの基盤となり得ます。",
      "tags": [
        "世界モデル",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45409",
      "title": "YiMu: Direct Your Avatar in Real Time with Versatile Control",
      "url": "https://arxiv.org/abs/2612.45409",
      "pdf": "https://arxiv.org/pdf/2612.45409",
      "authors": [
        "Yanghao Wang",
        "Hongrui Wang",
        "Dong Liang",
        "Yiling Kuang",
        "Bowen Dong",
        "Rongjin Guo"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.HC",
        "cs.MM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "22 pages, 16 figures",
      "hf_upvotes": 90,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲90"
      ],
      "headline": "テキスト指示でアバターをリアルタイム操作する動画生成モデル「YiMu」",
      "what": "画像、音声、テキスト指示を入力として、同期された音声と動画をリアルタイムで生成するアバター生成モデルです。双方向のバックボーンを因果的な自己回帰生成に適応させ、誤差蓄積を防ぐための蒸留手法を導入しています。",
      "enables": "768p・24fpsの動画ストリーミングを実現し、最初のフレームまでの時間（TTFT）を900msに抑えつつ、アバターの動きや物体とのインタラクションを制御可能です。",
      "why_it_matters": "デジタルアシスタントや映画制作など、低遅延で指示に従う高度な動画生成を実用的な速度で提供します。",
      "tags": [
        "動画生成",
        "リアルタイム"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45443",
      "title": "HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors",
      "url": "https://arxiv.org/abs/2612.45443",
      "pdf": "https://arxiv.org/pdf/2612.45443",
      "authors": [
        "Zimu Zhang",
        "Chenghong Li",
        "Ziming Quan",
        "Lingwei Dang",
        "Wei Min",
        "Yebin Liu"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://handcrafter-project.github.io/",
      "hf_upvotes": 34,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲34"
      ],
      "headline": "単眼動画から多視点を合成し3Dの手の動きを復元する「HandCrafter」",
      "what": "単一の視点の動画から、ビデオ拡散モデルを用いて別視点の映像を合成し、遮蔽に強い3Dの手のモーション復元を行うフレームワークです。2D関節のアンカーを使用することで、検出やクロップなしでMANOパラメータを直接デコードします。",
      "enables": "手が物体に隠れるような厳しい条件下でも、従来の単眼復元手法を上回る精度で手の3D形状と動きを再現し、野外の多様なシーンにも適応可能です。",
      "why_it_matters": "多視点データが不足している手と物体の相互作用シーンに対し、拡散モデルの幾何学的事前知識を活用することで、単眼カメラからの高精度な解析を可能にしました。",
      "tags": [
        "3D復元",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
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
      "upvotes": 258,
      "github_stars": 79,
      "github_repo": "https://github.com/suyoumo/3DGameAgentBench",
      "project_page": "https://3dgameagentbench.github.io/",
      "comments": 8,
      "org": "3dgameagentbench",
      "url": "https://huggingface.co/papers/2612.41291",
      "arxiv_url": "https://arxiv.org/abs/2612.41291",
      "title_ja": "3DGameAgentBench: ゲーム要件の変更下におけるコーディングエージェントの評価",
      "summary_ja": "ブラウザベースの3Dゲーム開発を通じ、追加や修正など動的なユーザー要件にエージェントが追従できるかを多面的に測定するベンチマーク。"
    },
    {
      "id": "2612.41450",
      "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
      "abstract": "Recursive self-improvement (RSI) rests on a simple loop: an AI system improves itself, and each updated version repeats the process. As agent harnesses increasingly shape how language models use context, tools, and feedback, evolving those harnesses offers a plausible near-term way to realize this loop. But can today's agents improve their own harnesses? Do these gains generalize to unseen tasks? Which harness changes help? To answer these questions, we introduce RSIBench, a benchmark that tests whether agents can improve their own harnesses. At each round, an agent uses task trajectories to revise its open-source Pi harness, while the model weights remain fixed. If a harness revision improves performance on training tasks, it replaces the current harness. The agent then uses the revised harness to solve tasks and propose the next revision. Unlike most prior work, we evaluate the final harness on held-out tasks. We evaluate seven models on 100 tasks across Terminal, Environment Learning, Software Engineering, and Science. We define RSI lift as the final harness's held-out score minus the initial harness's held-out score. Claude Opus 5 achieves an RSI lift of +8.33 percentage points (pp) across all held-out tasks. However, for GPT-5.5, the overall gain is small (+0.55 pp) and uneven: it improves on Science training tasks but loses 8.33 pp on held-out tasks, and cross-domain transfer varies across source-target pairs, underscoring the importance of evaluating RSI on held-out tasks. Overall, RSIBench provides an empirical testbed for a concrete step toward RSI: whether a model can revise its own harness under an inherited loop and generalize those gains to unseen tasks. Code and data are available on the project page: https://rsigym.org/",
      "upvotes": 204,
      "github_stars": 112,
      "github_repo": "https://github.com/AgentExams/RSIBench",
      "project_page": "https://rsigym.org/",
      "comments": 12,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.41450",
      "arxiv_url": "https://arxiv.org/abs/2612.41450",
      "title_ja": "RSIBench: AIエージェントは自らのハーネスを改善できるか？",
      "summary_ja": "モデル重みを固定したまま、エージェントが自身の実行環境（ハーネス）のコードを自己改善し、未知のタスクへ汎化できるかを検証する。 "
    },
    {
      "id": "2612.45408",
      "title": "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction",
      "abstract": "Real-time interactive world modeling requires reasoning about how the world evolves and rendering these changes with rich audiovisual detail while maintaining consistency across interactions. Bridging this gap between intelligent planning and continuous generation remains a central challenge, as conventional generative models are primarily designed for offline synthesis. To address this challenge, we present GWM-Elysium-v1, an Agent-Driven Real-Time Omni Streaming Interactive World Model that unifies agent-based planning with real-time audiovisual generation. At its core, we co-design the Omni Planner and Omni Streaming Renderer around a stateful multimodal reference sequence, a unified control protocol that connects high-level intentions with fine-grained generation while preserving persistent world state across interactions. To make this capability practical for real-time interaction, we transform a bidirectional base model into a few-step, controllable causal omni-streaming renderer shared across seven tasks. Furthermore, to ensure coherent and responsive interactions, we introduce segment-aligned scoring with pre-switch frame context, reducing the seam break rate from 17.5% to 0.6% across 238 multi-turn sessions, and integrate real-time serving and spatial rendering for geometrically consistent spatial streaming interactions. GWM-Elysium-v1 outperforms its bidirectional base model across all five benchmarks, surpasses specialist editors and renderers, and achieves the top ranking on RefVIE-Bench, WorldDraft, and the generalization split of SolarRenderer-Bench, ahead of leading commercial models. These results demonstrate the potential of agent-driven omni-streaming generation as a unified foundation for interactive world modeling, opening up new possibilities for live creation, conversational avatars, spatial exploration, embodied play, and immersive interactive experiences.",
      "upvotes": 171,
      "github_stars": 79,
      "github_repo": "https://github.com/OpenGWM/GWM-Elysium",
      "project_page": "https://opengwm.github.io/GWM-Elysium-v1",
      "comments": 1,
      "org": "OpenGWM",
      "url": "https://huggingface.co/papers/2612.45408",
      "arxiv_url": "https://arxiv.org/abs/2612.45408",
      "title_ja": "GWM-Elysium-v1: リアルタイムな全方位ストリーミングインタラクションに向けたエージェント駆動型世界モデル",
      "summary_ja": "エージェントによる計画とリアルタイムな視聴覚生成を統合し、一貫性を保ちながら対話的に変化する世界をレンダリングする世界モデル。"
    },
    {
      "id": "2612.41456",
      "title": "One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction",
      "abstract": "Answering spatial questions about a video stream requires understanding its geometry, and recovering depth and camera pose makes this understanding explicit. Yet 3D reconstruction models only recover geometry without reasoning, whereas multimodal large language models (MLLMs) output no or only partial geometry, or rely on a separate 3D module. We present Uspace, a native MLLM that unifies streaming spatial reasoning and 3D reconstruction. In a single causal pass over the incoming video, prediction heads decode per-frame dense depth and camera pose directly from the MLLM's hidden states, while the model draws on the same states to answer questions and decide when to respond as frames arrive. Uspace thus requires no external geometry module, as the MLLM itself serves as the online 3D reconstructor. Since online geometry relies on correspondence across frames while standard ViTs process frames independently, we introduce StreamLink, which adds early temporal modeling to the vision encoder and links each frame to past frames before its tokens enter the LLM. We train Uspace on a mixture of geometric and spatial instruction data, and find that geometric supervision in turn improves spatial reasoning. Uspace-4B matches the streaming reconstruction model CUT3R in Co3Dv2 pose and surpasses it in KITTI video depth, while the same weights reach 74.2 on VSI-Bench, the best among the compared spatial MLLMs. It further attains an answer-timing accuracy of 96.1% on Stream3D-Bench and processes each streamed frame in about 33 ms on a single GPU. These results suggest that 3D reconstruction and spatial reasoning, long handled by separate models, can be served by one simple MLLM.",
      "upvotes": 101,
      "github_stars": 148,
      "github_repo": "https://github.com/H-EmbodVis/Uspace",
      "project_page": "https://h-embodvis.github.io/Uspace/",
      "comments": 3,
      "org": "H-EmbodVis",
      "url": "https://huggingface.co/papers/2612.41456",
      "arxiv_url": "https://arxiv.org/abs/2612.41456",
      "title_ja": "ストリーミング空間推論と再構成を統合する単一のネイティブMLLM",
      "summary_ja": "ビデオストリームから深度とカメラ姿勢を直接デコードし、3D再構成と空間的な質問応答を単一のパスで同時に行うネイティブMLLM「Uspace」。"
    },
    {
      "id": "2612.45409",
      "title": "YiMu: Direct Your Avatar in Real Time with Versatile Control",
      "abstract": "Interactive video generation requires models to respond to a sequence of control signals while maintaining temporal coherence. Recent advances in multimodal conditioning and real-time generation have enabled applications ranging from digital human assistants to interactive video editing and film production. We introduce YiMu, a family of models for interactive video generation. The first model in the series, YiMu v1, focuses on real-time audiovisual avatar generation. Given a reference image, a voice reference, and a stream of text instructions, YiMu v1 jointly generates synchronized speech and video. Users can select the avatar's timbre, direct its speech and body movements, specify how it interacts with objects, and edit the scene during generation. We adapt the bidirectional MiniMax-H3 backbone to causal autoregressive generation through two stages of teacher forcing, first on general videos and then on avatar videos with time-aligned annotations for speech, actions, and edits. We use causal ODE distillation for few-step generation and apply windowed distribution matching distillation over long rollouts to reduce error accumulation and narrow the gap between training and inference. Experiments on minute-long interactive scenarios demonstrate competitive visual quality, audiovisual synchronization, and instruction following. With parallel execution and low-precision inference, YiMu v1 streams 768p video at 24 fps with a TTFT of 900 ms. We plan to extend the YiMu family to camera- and action-controlled streaming video generation models.",
      "upvotes": 90,
      "github_stars": 95,
      "github_repo": "https://github.com/YiMu-VidGen/YiMu",
      "project_page": "https://yimu-vidgen.github.io/v1/",
      "comments": 1,
      "org": "HUAWEI Noah's Ark Lab",
      "url": "https://huggingface.co/papers/2612.45409",
      "arxiv_url": "https://arxiv.org/abs/2612.45409",
      "title_ja": "YiMu: 多彩な制御でアバターをリアルタイムに演出する",
      "summary_ja": "音声参照とテキスト指示に基づき、同期した音声と動画を生成することで、アバターの声色や動作をリアルタイムに操作できる生成モデル。 "
    },
    {
      "id": "2612.44245",
      "title": "When Agents Can Rewrite Model Weights",
      "abstract": "Can an LLM agent improve a model's performance by directly editing its weights? Testing coding agents without gradients, we found improving reasoning difficult: fixing a repetition bug accounted for much of a previously reported gain on MATH-500. Agents had more success controlling reply format, repairing training faults and restructuring architectures. GPT-6.3 achieved 95.6% mean compliance across five output rules, and across twelve damaged RL runs recovered 78.2% of the lost score, compared with 23.5% for a fixed script. In an 800M model, editing about a thousand weights nearly eliminated post-answer restarts. This ability emerged only in recent months: an earlier frontier model (GPT-5.6) failed almost completely without gradients. Directly editing a model's weights could now offer a third way to steer training, alongside data engineering and algorithm design. The sheer number of weights changing at each step has long put this beyond human reach; agent teams could monitor behaviours, trace failures to specific weights and repair them as the model learns.",
      "upvotes": 87,
      "github_stars": 3,
      "github_repo": "https://github.com/Xxxxxsun/weight-space-programming",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.44245",
      "arxiv_url": "https://arxiv.org/abs/2612.44245",
      "title_ja": "エージェントがモデルの重みを書き換えられるとき",
      "summary_ja": "LLMエージェントがモデルの重みを直接編集することで、出力形式の制御やバグ修正、アーキテクチャの再構築に成功したことを示す調査。"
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
      "title_ja": "ReSink: ハイブリッドLLMにおいて再帰状態の保持がアテンション・シンクを破壊する理由",
      "summary_ja": "ハイブリッド型LLMにおいて、KVキャッシュを破棄しつつ再帰状態を維持するとアテンション・シンクが消失し、深刻な繰り返しループに陥る問題を解明。"
    },
    {
      "id": "2612.44721",
      "title": "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex",
      "abstract": "We introduce LLaDA3.0-Live, an open-source full-duplex speech-to-speech model integrating a streaming audio encoder, a 7.9B mixture-of-experts language backbone Thinker (1.3B active), and an expressive streaming audio decoder (Talker). Designed for real-time interaction, it aligns perception, generation, and delegation along a unified causal timeline to handle pauses, backchannels, and interruptions. For advanced delegation such as search and computer-use agents, it decouples dialogue from background execution and information integration. To reduce latency, Thinker jointly optimizes autoregressive and block diffusion objectives in a shared backbone for self-speculative decoding, while Talker achieves ~10~ms first-frame latency with fine-grained control over prosody, emotion, dialects, and paralinguistics. LLaDA3.0-Live scores 94.3 on the Artificial Analysis Intelligence Index Conversational Dynamics benchmark (600~ms interruption and 990~ms resumption latencies) and 53 on Full-Duplex-Bench v3, while surpassing GPT-Realtime-2 in streaming speech synthesis quality.",
      "upvotes": 79,
      "github_stars": 187,
      "github_repo": "https://github.com/inclusionAI/LLaDA3.0-Live",
      "project_page": "https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/",
      "comments": 1,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.44721",
      "arxiv_url": "https://arxiv.org/abs/2612.44721",
      "title_ja": "LLaDA3.0-Live: リアルタイム全二重通信でのリスニング、スピーキング、デリゲーション",
      "summary_ja": "知覚・生成・実行委託を単一のタイムラインに統合し、中断や相槌を含む自然な音声対話と、検索等の外部タスク実行を両立するオープンモデル。"
    },
    {
      "id": "2612.35524",
      "title": "Omni-Agent: Harnessing Agents for Any Modality",
      "abstract": "The data that people and instruments produce extend far beyond text, images, audio and video: medical volumes, physiological and seismic signals, radar, 3D scans, and their combinations. Native omni-modal models ingest only 15 of the 126 modalities in the atlas we compile, and coding agents open almost any file yet often misread its content. We present Omni-Agent, an open-source agent harness that lets any LLM perceive, understand and reason over arbitrary modalities without training. It builds on one observation: modalities form an open set, whereas the data forms that carry them are closed. Its Sense layer attaches perception operators to eleven such forms; they verify on the bytes how a file is decoded and read its content from coarse to fine. Its Mind layer solves each question along independent trajectories and, wherever these disagree, measures the files again. We score perception and answers separately on ten backbones, three GPT models and seven open-weight models from 9B to 552B parameters. Over a tools-only agent, Omni-Agent improves perception on hard tasks by 10.1 points and overall answer accuracy by 8.8 points on average, with gains on every backbone. With GPT-6.2-sol it reaches 98.1% perception accuracy and surpasses Claude Code with Claude Opus 5 by 12.5 points on hard tasks.",
      "upvotes": 76,
      "github_stars": 93,
      "github_repo": "https://github.com/Omni-Verses/Omni-Agent",
      "project_page": "https://omni-verses.github.io/Omni-Agent",
      "comments": 3,
      "org": "Omni Verses",
      "url": "https://huggingface.co/papers/2612.35524",
      "arxiv_url": "https://arxiv.org/abs/2612.35524",
      "title_ja": "Omni-Agent: あらゆるモダリティを活用するためのエージェント",
      "summary_ja": "トレーニングなしで、多様なデータ形式に対応する知覚層を介して、医療画像やレーダーなど126以上のモダリティをLLMが理解・推論可能にする。 "
    },
    {
      "id": "2612.31967",
      "title": "Organizational AGI: From Autonomous Agents to Self-Evolving Organizations",
      "abstract": "Human civilization achieves major breakthroughs in science, engineering, and global commerce not through isolated individuals, but through lasting organizations whose clear roles, shared memory, and operating rules outlive any single member. By contrast, modern AI research still concentrates capability inside standalone foundation models or wires prompted agents into temporary chat pipelines with fixed roles. While effective on short tasks, static pipelines break down over long horizons: context disappears across sessions, unchecked edits to shared files or databases trigger cascading errors, and replacing one agent erases unwritten teamwork habits. Bridging organization-centered multi-agent design with foundation models, this paper formulates Organizational AGI, shifting the target of general intelligence from a single model to a persistent, self-evolving agent organization that adapts its roles, communication structure, shared memory, and collaboration rules under strict safety controls. We formalize five organizational work levels, a two-axis maturity framework separating organizational autonomy from operational assurance, a four-module reference architecture covering collective cognition, environment execution, organization coordination, and safety governance, and a cost-benefit self-evolution objective ensuring structural updates earn back communication and human review costs. Quantitative analysis across 210 agent architectures and benchmarks shows that adapting communication structures, updating coordination code from past runs, and storing shared collaboration rules help teams outperform fixed pipelines and retain performance when agents are replaced. Even so, sharp accuracy drops on complex enterprise tasks and multi-year simulations show that building reliable long-lived agent organizations remains a major open challenge.",
      "upvotes": 66,
      "github_stars": 65,
      "github_repo": "https://github.com/NoetixAI/awesome-org-agi",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31967",
      "arxiv_url": "https://arxiv.org/abs/2612.31967",
      "title_ja": "組織的AGI: 自律エージェントから自己進化する組織へ",
      "summary_ja": "単発のエージェントではなく、役割・メモリ・運用ルールを備えた「組織」としての構造を導入し、長期的なタスクでのエラー連鎖や記憶消失を防ぐ手法。"
    },
    {
      "id": "2612.34357",
      "title": "Angle-Scheduled Muon: Replacing Implicit Step Decay with an Explicit Schedule",
      "abstract": "Muon orthogonalizes momentum so that the norm of each matrix update is fixed by the learning rate and the matrix shape. However, we observe that weight norms keep growing during training while update norms remain nearly constant, so each update moves the weights by a shrinking fraction even at a constant learning rate. We refer to this as implicit step decay: the angular step, i.e., the update norm relative to the weight norm, decays at a rate dictated by weight growth rather than by the learning-rate schedule. Based on this insight, we propose Angle-Scheduled Muon (ASM), which replaces implicit step decay with an explicit schedule. ASM keeps Muon's orthogonalized update direction and sets each update's length to a prescribed fraction of the current weight norm, so that every weight matrix follows the same angular-step schedule. Crucially, ASM is a drop-in modification of Muon that adds only norm computations, requiring no additional orthogonalization or gradient evaluations. Experiments on language modeling and image classification show that ASM consistently improves over Muon and recent Muon variants with limited overhead.",
      "upvotes": 61,
      "github_stars": 65,
      "github_repo": "https://github.com/AMAP-ML/ASM",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.34357",
      "arxiv_url": "https://arxiv.org/abs/2612.34357",
      "title_ja": "Angle-Scheduled Muon: 暗黙的なステップ減衰を明示的なスケジュールに置き換える",
      "summary_ja": "最適化手法Muonにおける重み成長に伴う暗黙の学習率低下を解明し、角度ステップを直接制御するASMにより学習効率を向上させる提案。"
    },
    {
      "id": "2612.39353",
      "title": "Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate",
      "abstract": "We present Multivac-RSI, a platform for general recursive self-improvement aimed at evolving arbitrary objects toward diverse objectives. Acting as a mediated bridge between improvement algorithms and experimental environments, the platform pairs a Unified Loop with a Unified Gate. The Unified Loop supports flexible composition and dynamic rewriting of evolutionary algorithms. Its self-similar recursive nesting further enables agents to iterate on their own improvement methods. The Unified Gate provides controlled access to heterogeneous devices and operating environments. This standardized boundary guarantees safe execution and reliable evaluation across diverse tasks. We validate Multivac-RSI across multimodal channels (text, image, video, and audio) and heterogeneous devices (CPUs, GPUs, KVM desktops, containers, and 3D simulators). Experiments spanning scientific discovery, computer use, embodied manipulation, and network optimization demonstrate both live self-adjustment of evolutionary algorithms and seamless integration of diverse scenarios.",
      "upvotes": 50,
      "github_stars": 52,
      "github_repo": "https://github.com/biuboomc/Multivac-RSI",
      "project_page": "https://biuboomc.github.io/multivac-rsi-site",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.39353",
      "arxiv_url": "https://arxiv.org/abs/2612.39353",
      "title_ja": "Multivac-RSI: 統一ループとゲートによる汎用的な再帰的自己改善の実現",
      "summary_ja": "エージェントが自身の改善手法を反復できる構成可能なループと、安全な実行を保証するゲートを備えた、汎用的な自己改善プラットフォーム。"
    },
    {
      "id": "2612.43788",
      "title": "Ruler-SI: Noise-Calibrated Adaptive Validation for Agent Self-Improvement",
      "abstract": "Reliable evaluation is central to self-improving agents. However, evaluation noise makes it difficult to distinguish genuine improvements from random fluctuations. Existing validation strategies often rely on predefined acceptance criteria or fixed evaluation budgets. Yet evaluation noise varies widely across models and benchmarks. Even within the same setting, some candidates require far more evaluation tasks than others to reach a reliable decision. Motivated by these observations, we propose Ruler-SI, a plug-in validation framework that adaptively allocates evaluation budgets based on observed score differences and evaluation noise. Ruler-SI rejects unpromising candidates early and uses a learned gate to stop comparisons when further evaluation is unlikely to change the decision, reserving more budget for closer comparisons. Across four optimizers, four benchmarks, and two backbone models, Ruler-SI reduces evaluation tokens by 35% while achieving test-set gains comparable to those of native validation. At matched budgets, it retains more of the potential performance gains, outperforming fixed-budget evaluation by 21 percentage points and prior statistical tests by at least 31 percentage points. The project page is available at https://zmli6.github.io/project/ruler-si/.",
      "upvotes": 45,
      "github_stars": 11,
      "github_repo": "https://github.com/zmli6/ruler-si",
      "project_page": "https://zmli6.github.io/project/ruler-si/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.43788",
      "arxiv_url": "https://arxiv.org/abs/2612.43788",
      "title_ja": "Ruler-SI: エージェントの自己改善のためのノイズ校正済み適応型検証",
      "summary_ja": "評価ノイズを考慮し、有望でない候補を早期に棄却することで評価リソースを適応的に配分し、自己改善エージェントの検証を効率化するフレームワーク。"
    },
    {
      "id": "2612.41443",
      "title": "PixRenderer: VAE-Free Streaming Generative Reference Rendering",
      "abstract": "Generative reference renderers turn the rough output of a game engine or simulator into photorealistic video. Interactive use asks for efficiency, since each chunk must appear with little delay, and for controllability, since a reference can be anything from a precise depth map to a few coarse boxes. The 3D VAE in current renderers works against both: it slows down the input, tints the output with the colours of the reference, and takes longer to decode a chunk than few-step denoising takes to generate it. We present PixRenderer, a 5B VAE-free streaming generative renderer that runs entirely without one at inference. For the input, VAE-Free In-Context Structure Conditioning learns geometry from references with randomly changed colours and reuses the encoded structure across denoising steps, while a user-set adherence strength decides how closely each reference is followed, even after distillation to four steps. For the output, a Feature-Coupled Streaming Decoder maps the internal features of the frozen backbone straight to pixels with 2D convolutions and fuses them over time to keep motion smooth. At the same overall quality as an otherwise identical model with the 3D VAE, PixRenderer runs twice as fast on a single GPU, needs nearly half the peak memory, and responds 2.3x sooner. On two workstation GPUs, it reaches real time at 25.65 FPS. It also outperforms streaming renderers of similar size in general rendering, long-horizon rollouts, and geometry-conflict control, showing that speed need not come at the expense of quality or control.",
      "upvotes": 38,
      "github_stars": 336,
      "github_repo": "https://github.com/Enderfga/PixRenderer",
      "project_page": "https://enderfga.cn/PixRenderer/",
      "comments": 2,
      "org": "Show Lab",
      "url": "https://huggingface.co/papers/2612.41443",
      "arxiv_url": "https://arxiv.org/abs/2612.41443",
      "title_ja": "PixRenderer: VAEを使用しないストリーミング生成型リファレンスレンダリング",
      "summary_ja": "VAEを排除することで、低遅延かつリファレンス画像の色の干渉を受けずに、ゲーム等の粗い出力をフォトリアルな動画に変換する5Bモデル。"
    },
    {
      "id": "2612.39578",
      "title": "WorldVerse: Any Views To Compose, One World To Traverse",
      "abstract": "Generative world modeling transforms limited observations into a coherent 3D world for traversal across sparse views, continuous trajectories, and multiple routes. View-based models synthesize separated views without guaranteeing trajectory smoothness, whereas trajectory-based video models waste computation on transition frames and weaken consistency across routes and revisits. We introduce WorldVerse, a versatile video-diffusion world model unifying precise camera control, flexible view organization, and consistent cross-view synthesis through three designs. First, frame-wise VAE latents and bidirectional joint attention decouple views from sequential clips to compose discrete, continuous, and hybrid layouts in one pass. Second, Rank-Based Rotary Positional Encoding (RankRoPE) replaces frame indices with pose ranks for trajectory smoothness, permutation invariance, and spatial memory across revisits. Third, unified 3D rendering guidance injects point-cloud or 3D Gaussian Splatting (3DGS) priors alongside Plücker rays and camera-only training to preserve generative priors across unobserved and corrupted regions. We further adapt WorldVerse into a 4-step autoregressive variant for streaming, long-horizon exploration. Experiments show that WorldVerse excels in single-image exploration with precise camera control and spatial memory, sparse-view novel view synthesis, and 3DGS enhancement. Our project page is available at https://world-verse.github.io.",
      "upvotes": 37,
      "github_stars": 53,
      "github_repo": "https://github.com/YuxueYang1204/WorldVerse",
      "project_page": "https://world-verse.github.io",
      "comments": 2,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.39578",
      "arxiv_url": "https://arxiv.org/abs/2612.39578",
      "title_ja": "WorldVerse: 自由な視点を構成し、一つの世界を横断する",
      "summary_ja": "疎な視点や連続的な軌跡から、一貫性を保ちつつ滑らかに移動可能な3D世界を生成する、カメラ制御可能なビデオ拡散世界モデル。"
    },
    {
      "id": "2612.45387",
      "title": "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation",
      "abstract": "Multi-robot manipulation requires robots to coordinate their actions while reliably performing their individual operations. Existing approaches often face a trade-off between decentralized policies that preserve per-robot controllers but lack global coordination context, and centralized policies that model team interactions but tightly couple coordination with joint action generation. In this paper, we introduce a multi-robot manipulation framework built on the principle of Look Ahead Together, Act Locally. Our method separates coordination from control through a shared predictive Brain and individual Action Experts. Given all robots' observations and a language instruction, the Brain learns a shared prediction of the collaborative future through alignment with future multi-view 3D features, and derives corresponding guidance for each Action Expert. The frozen Brain then guides independently adapted single-robot policies, enabling coordinated action while preserving their modularity. Experiments on RoboFactory and bimanual tasks in RoboTwin 2.0 demonstrate 86.8% and 73.5% average success rates, respectively, consistently outperforming decentralized and centralized baselines while preserving a modular interface that enables individual experts to be replaced without retraining the Brain or other controllers.",
      "upvotes": 36,
      "github_stars": 6,
      "github_repo": "https://github.com/y-y-sheng/Look-Ahead-Together-Act-Locally",
      "project_page": "https://look-ahead-together.github.io/",
      "comments": 2,
      "org": "National Taiwan University",
      "url": "https://huggingface.co/papers/2612.45387",
      "arxiv_url": "https://arxiv.org/abs/2612.45387",
      "title_ja": "共に先読みし、局所的に行動する: マルチロボット操作のための共有予測脳の学習",
      "summary_ja": "共有の「予測脳」が全体の協調を計画し、個別の「行動専門家」が制御を担うことで、高精度な協調作業を実現するマルチロボット操作の枠組み。"
    },
    {
      "id": "2612.45443",
      "title": "HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors",
      "abstract": "Monocular 3D hand motion reconstruction remains challenging in hand-object interaction videos due to persistent occlusions and the resulting spatial ambiguity. We present HandCrafter, a generative multi-view framework that reconstructs 3D hand motion by synthesizing complementary viewpoints from a single monocular video. We first leverage an off-the-shelf geometry foundation model to warp the input video into novel viewpoints, producing incomplete but spatially aligned conditions that are subsequently completed by an adapted video diffusion model. Hand motion is then recovered from the resulting multi-view diffusion representations. Instead of relying on hand detection and cropping, our estimator uses sparse 2D joint anchors for spatial localization and decodes unified MANO parameters from cross-view diffusion representations, enabling crop-free 3D hand motion reconstruction. To mitigate the scarcity of multi-view HOI data, we further mix limited multi-view data with scalable monocular supervision, enabling cross-view and temporal modeling to benefit from a broader training distribution. Extensive experiments demonstrate superior performance under severe occlusions and strong generalization across diverse in-the-wild HOI scenarios.",
      "upvotes": 34,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://handcrafter-project.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45443",
      "arxiv_url": "https://arxiv.org/abs/2612.45443",
      "title_ja": "HandCrafter: 多視点ビデオ拡散プライアを用いた単眼3D手動動作再構成",
      "summary_ja": "単眼ビデオから生成モデルを用いて複数の補完的な視点を合成し、遮蔽や空間的曖昧さを解消して高精度な3D手動動作を再構成する手法。"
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
      "title_ja": "RSI-Galaxy: 一般エージェントのためのハーネスの進化・拡張・内面化",
      "summary_ja": "プロンプトや計画、ツール利用などの実行環境（ハーネス）を自動で進化・拡張させ、長期タスクでの複雑なツール利用を安定させる自己改善枠組み。 "
    },
    {
      "id": "2612.43893",
      "title": "HyperCLOVA X OMNI: Orchestrating Helpful and Reliable Agents for Real-World Services",
      "abstract": "We present HyperCLOVA X OMNI, a multimodal model built to work as an agent on real-world services. It takes text, images, video, and audio, replies with text and tool calls, and is built to be useful, affordable, and controllable. On K-OnlineWebArena, our internal web agent benchmark of 692 tasks on 24 live Korean sites, it completes 88.3% in a vision-based mode, within 3.9 points of the best commercial API model we compare. Its efficient mixture-of-experts architecture and vision-based input keep one task at 0.46 US cents at the GPU rental price, the lowest of six measured models. Among open models of a similar class, it scores highest on 10 of 12 Korean and 6 of 10 tool-use benchmarks. We believe an agent on services that people share must keep to the line its operator sets. Our companion benchmark shows that a policy in the prompt is not enough for any of ten models, so we build this control into the running system and its harness: with the facts of a request stated first, HyperCLOVA X OMNI follows the policy in 47.2% of episodes, up from 34.4%. Our harness lets it head a team of workers for industry needs, from long-video summarization to multi-drone search. A compact edge model, HyperCLOVA X OMNI Edge, has the best average among small open models on spatial and embodied perception, and its variant HyperCLOVA X OMNI Edge Decisions returns a decision without writing text, several times faster. We report what scores do not show: (1) using in-context examples has to be trained; (2) long inputs are better searched than read; (3) once a model can ground, grounding scores stop predicting task completion. Our training optimizations are contributed to open-source projects, and twelve of the benchmarks are ours. HyperCLOVA X OMNI will be available in NAVER services and across the businesses of NAVER CLOUD. We hope these lessons help the field build agents that real services can rely on.",
      "upvotes": 33,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://clova.ai/en/tech-blog/hyperclova-x-omni-from-ai-that-works-alone-to-ai-that-leads-a-team",
      "comments": 1,
      "org": "HyperCLOVA X",
      "url": "https://huggingface.co/papers/2612.43893",
      "arxiv_url": "https://arxiv.org/abs/2612.43893",
      "title_ja": "HyperCLOVA X OMNI: 実世界サービスのための有用かつ信頼性の高いエージェントの構築",
      "summary_ja": "多言語・多形式の入力を処理し、低コストかつ高効率なアーキテクチャで韓国のウェブサービス等の実タスクを高い成功率で遂行するエージェント。 "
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
      "title_ja": "Speak, Plan, Switch: 変化するユーザー意図に対応するためのベンチマークとエージェントハーネス",
      "summary_ja": "音声による指示変更を受け、環境をリセットせずに過去の文脈を引き継いでタスクを切り替えるロボットの能力を評価するベンチマーク。"
    },
    {
      "id": "2612.38897",
      "title": "LLaVA-OneVision-2.5: Towards Codec-Native Full-Frame-Rate Streaming Intelligence",
      "abstract": "High-frame-rate visual perception is important for computer-use agents and embodied AI. For example, GPT-6.3 Astra can perceive motion directly from video and revisit key moments at a higher frame rate. This requires efficient encoding of dense visual inputs and continuous perception during response generation. To this end, we present LLaVA-OneVision-2.5 (OV2.5), a family of 4B and 9B multimodal models that unify offline and streaming video understanding with shared weights and support full-frame-rate streaming at up to 30 fps through codec-based tokenization. Specifically, Adaptive Peak-Canvas (APC) uses coding costs from the video bitstream to select the most active block at each spatial location across frames, ensuring full spatial coverage within a fixed visual token budget. During streaming inference, fork-and-commit duplex inference architecture allows the parent stream to continuously process incoming frames while a forked decoder generates a response, which is then committed to the parent stream's memory. With codec-based tokenization, OV2.5-9B outperforms Qwen3.5-9B with uniform frame sampling on 22 of 23 offline video benchmarks. On 10 benchmarks, it matches or exceeds Qwen3.5-9B's best score with a 2.3--24.1times reduction in visual token count. For streaming video understanding, OV2.5-9B achieves an overall score of 72.0 on OVO-Bench, outperforming MOSS-VL-11B (70.2). On RefSpatial-Bench, a spatial referring benchmark for robotics, OV2.5-9B surpasses Qwen3.5-9B by 21.4 points (61.4 vs. 40.0). At an input rate of 1 fps, fork-and-commit reduces peak frame delay during 2,048-token responses from 25.2s to 187ms. We release our code, data, and model weights to facilitate future research.",
      "upvotes": 33,
      "github_stars": 1363,
      "github_repo": "https://github.com/EvolvingLMMs-Lab/LLaVA-OneVision-2.5",
      "project_page": "https://evolvinglmms-lab.github.io/LLaVA-OneVision-2.5/",
      "comments": 2,
      "org": "LMMs-Lab",
      "url": "https://huggingface.co/papers/2612.38897",
      "arxiv_url": "https://arxiv.org/abs/2612.38897",
      "title_ja": "LLaVA-OneVision-2.5: コーデックネイティブな全フレームレートストリーミング・インテリジェンスへ",
      "summary_ja": "ビデオコーデックを用いたトークン化により、最大30fpsの全フレームレートで動画をリアルタイムに理解・対話できるマルチモーダルモデル。"
    },
    {
      "id": "2612.42213",
      "title": "TerraWeld: Persistent 3D Worlds from Imperfect Generated Views",
      "abstract": "World generation requires high-quality novel views as well as persistent 3D reconstructions that preserve scene structure and texture detail at novel viewpoints. We present TerraWeld, which reconstructs persistent 3D Gaussian scenes from sparse generated panoramas by first building a geometric scaffold and then welding visual details into it one location at a time. We refine geometry predicted by a camera-conditioned feed-forward 3D reconstruction model through patch-wise depth alignment (TerraAlign) to reduce cross-view surface separation and establish a coherent scene scaffold. A tailored feed-forward Gaussian predictor (TerraInit) then initializes scene attributes to improve rendering at novel viewpoints while preserving the recovered geometry. For scene refinement, our location-wise scene-welding strategy (3D Spot-Welding) samples scene locations one at a time. At each location, we render directional views spanning the surroundings and restore them with a single-step, reference-conditioned diffusion transformer (TerraFix). We keep the restored targets fixed and perform multiple Gaussian updates to consolidate local texture details before moving on. Experiments on 50 scenes show higher mean visual-quality and aesthetic scores and lower mean tracking and flow-cycle errors than the compared reconstruction baselines. Ablation studies support the roles of depth alignment and learned initialization, while target reuse reduces restoration calls relative to per-step refresh. Project page: https://ealicesora.github.io/TerraWeld/",
      "upvotes": 30,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://ealicesora.github.io/TerraWeld/",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.42213",
      "arxiv_url": "https://arxiv.org/abs/2612.42213",
      "title_ja": "TerraWeld: 不完全な生成ビューからの永続的な3D世界の構築",
      "summary_ja": "疎なパノラマ画像から幾何学的な足場を構築し、細部を「溶接」するように統合することで、一貫性のある高品質な3Dシーンを再構成する手法。"
    },
    {
      "id": "2612.41976",
      "title": "Real-Time Computer Use Agents with Asymmetric Self-Play",
      "abstract": "Computer-use agents (CUAs) increasingly solve complex tasks, but inference latency limits their use in interactive and real-time environments, which keeps changing while the agent reasons. Smaller models act faster but struggle with planning and error recovery, and pairing them with stronger models usually relies on slow, blocking orchestration. We introduce SpeedCUA, an asymmetric executor-supervisor agent designed for real-time computer use. A 4B executor performs GUI and coding actions, while a 27B supervisor provides plans and corrective guidance, reviews task completion, and takes over difficult tasks. To enhance model collaboration, we propose Collaborative Self-Play reinforcement learning (RL): each RL round collects collaborative rollouts, updates the supervisor with the executor frozen, and then updates the executor with the new supervisor frozen. To optimize completion speed alongside task success, both models share a reward that combines task success with a bonus for completing the task in fewer steps. Under the cua-speedrun protocol, SpeedCUA achieves state-of-the-art task scores among specialized CUA models with comparable size on OSWorld-Verified and OSWorld 2.0, while completing tasks substantially faster than baselines. On Realtime-Bench, it presents outperformed capabilities in interactive and real-time web and game tasks, compared to both general and specialized CUA models.",
      "upvotes": 24,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "Massachusetts Institute of Technology",
      "url": "https://huggingface.co/papers/2612.41976",
      "arxiv_url": "https://arxiv.org/abs/2612.41976",
      "title_ja": "非対称自己対話を用いたリアルタイム・コンピュータ操作エージェント",
      "summary_ja": "高速な4B実行モデルと、計画・修正を担う27B監視モデルを組み合わせ、リアルタイム環境で遅延を抑えつつ複雑なタスクを解く手法。 "
    },
    {
      "id": "2612.45348",
      "title": "CodeWorld-Bench: Evaluating Code-to-Video Pipelines from Scene Construction to Video Synthesis",
      "abstract": "In code-to-video generation, a coding agent writes a scene program whose rendering guides video synthesis. Providing a reference animation lets us test how well a generator follows a plan, but creating that plan is itself part of the task. To evaluate the full pipeline, we introduce CodeWorld-Bench, which pairs recordings of the intended shots with editable reference programs across six task families. Each program renders a common guide for comparing generators on the same shot. Replay shows which requested actions occur and what the camera captures at sampled times. We assess the final video separately for task satisfaction and fidelity to the guide. Our evaluation covers 12 coding agent configurations and ten video generators. For the six generators that support direct generation, the pipeline with untextured agent-built guides raises the mean task score by 25.17 points out of 100, about two thirds of the gain with reference guides. Generators also reproduce errors in the plans they follow. We change one event in each of ten reference programs while keeping the request fixed. Across four generators, we detect the specified violation in 31 of 40 videos from edited guides and in none of the 40 controls.",
      "upvotes": 23,
      "github_stars": 23,
      "github_repo": "https://github.com/YiMu-VidGen/CodeWorld-Bench",
      "project_page": "https://yimu-vidgen.github.io/CodeWorld-Bench/",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45348",
      "arxiv_url": "https://arxiv.org/abs/2612.45348",
      "title_ja": "CodeWorld-Bench: シーン構築から動画合成までのCode-to-Videoパイプラインの評価",
      "summary_ja": "コードを書いて動画を生成する全工程を対象に、計画通りの実行と最終的な動画の忠実度の両面から評価を行うためのベンチマーク。"
    },
    {
      "id": "2612.42665",
      "title": "FileMem: Remembering Personal Files at the Right Level of Detail",
      "abstract": "Personal file assistants must find and interpret evidence across documents, images, audio, and video. Reusable representations can reduce repeated processing, but a representation useful for retrieval may omit details needed to answer a particular question. We call this mismatch \"the level-of-detail gap\" and introduce FileMem, a memory system that stores observations at multiple fidelities. For each required claim, FileMem assesses whether an observation is eligible for the claim type and whether its content supports the claim. When evidence is insufficient, it inspects the relevant source region under a cost budget and retains reusable observations for later questions. On HippoCamp, FileMem outperforms all evaluated research baselines in both file retrieval and answer accuracy on the factual-retention task, achieving 65.6 File F1 and 61.4% accuracy with a Qwen3.8-27B backbone. Compared with the closed-source ChatGPT Desktop (GPT-5.2), it nearly doubles File F1 (65.6 vs. 35.3) with answer accuracy within 1.4 percentage points (61.4% vs. 62.8%). Compared with a memory baseline, full FileMem reduces the unsupported-claim rate from 11.7% to 4.9%, and observation reuse reduces query-time perception wall time by 26.7% on a media-heavy question sequence.",
      "upvotes": 22,
      "github_stars": 19,
      "github_repo": "https://github.com/synvo-ai/FileMem",
      "project_page": "https://mossbee.github.io/projects/FileMem/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2612.42665",
      "arxiv_url": "https://arxiv.org/abs/2612.42665",
      "title_ja": "FileMem: 適切な詳細レベルで個人ファイルを記憶する",
      "summary_ja": "多様なファイルを複数の解像度で記憶し、回答に必要な詳細度が不足している場合のみ再調査することで、コストを抑えつつ証拠を抽出するメモリシステム。"
    },
    {
      "id": "2612.45136",
      "title": "Code2Pref: Visual Code as an Interface for Constructing Multimodal Preference",
      "abstract": "Reward models are essential for evaluating and aligning visual generative models, and their reliability is largely determined by the preference data used to train them. Human preference datasets are costly to collect and typically rely on post-hoc comparisons of sampled images, which provide limited supervision on specific failure modes. Meanwhile, recent methods that extract rubrics or synthesize negatives through natural language offer no direct check in the visual space. To address these limitations, we introduce Code2Pref, which uses visual code as an interface for constructing multimodal preference data. Building on SVG programs that render directly into images while exposing visual attributes as editable structure, Code2Pref derives executable constraints from a prompt, generates preference pairs through controlled edits of a program or constraint-based ranking of independent samples, and screens the pairs through code and visual checks. The code-level differences further supervise the reward model's reasoning during training. Experiments show that code-constructed preferences transfer to general visual domains: (1) as an evaluator, Code2Pref improves the overall accuracy of two VLM backbones across five preference benchmarks, outperforming counterparts trained on human preference data and matching or surpassing leading open-source generative reward models; and (2) as an RL reward, it consistently improves a diffusion model in text-to-image generation.",
      "upvotes": 21,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://tyxiong23.github.io/code2pref/",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45136",
      "arxiv_url": "https://arxiv.org/abs/2612.45136",
      "title_ja": "Code2Pref: マルチモーダルな優先順位構築のためのインターフェースとしての視覚コード",
      "summary_ja": "SVGコードを介して画像属性を直接操作し、画像生成モデルの評価に必要な高品質で正確な比較データ（優先順位データ）を自動構築する手法。"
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
      "summary_ja": "動画生成と3Dガイダンスを組み合わせ、ロボットの行動に対する物体の反応をリアルタイムに描画する、ロボット学習用のハイブリッド・シミュレータ。"
    },
    {
      "id": "2612.47147",
      "title": "PixelWorld: Physically Consistent Video Generation with Pixel Programming",
      "abstract": "Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diffusion rendering, but 3D scene construction can distort geometry or materials and downstream diffusion can still alter the prescribed motion. We observe that LLMs can write code not only to model a scene and its physical dynamics, but also to directly output the resulting RGB frames. Building on this observation, we introduce PixelWorld, a simple, training-free framework for pixel programming, in which an LLM writes and executes Python code to compute scene dynamics and output raw RGB frames directly, without external physics engines, 3D renderers, or diffusion models. Across 9 benchmarks covering physical video, embodied video, and image tasks, PixelWorld with GPT-6.3-Astra outperforms all compared diffusion and hybrid baselines on primary metrics. Evaluating 14 LLMs on the physical video tasks further shows that multiple LLM backbones broadly surpass existing video generators, while PixelWorld consistently outperforms both Blender and Blender-guided diffusion in controlled comparisons with GPT-6.2-Sol. Notably, PixelWorld can achieve lower generation costs than commercial video APIs, and with GPT-6.3-Astra still outperforms video diffusion baselines even without visual tokens. Our work establishes pixel programming as a simple, general paradigm for physical world modeling with LLMs directly in pixel space.",
      "upvotes": 20,
      "github_stars": 34,
      "github_repo": "https://github.com/Sphere-AI-Lab/PixelWorld",
      "project_page": "https://spherelab.ai/PixelWorld/",
      "comments": 3,
      "org": "CUHK SphereLab",
      "url": "https://huggingface.co/papers/2612.47147",
      "arxiv_url": "https://arxiv.org/abs/2612.47147",
      "title_ja": "PixelWorld: ピクセルプログラミングによる物理的一貫性のある動画生成",
      "summary_ja": "外部レンダラーを使わず、LLMが書いたPythonコードで物理挙動の計算からRGBピクセルの直接出力までを行う、学習不要の動画生成フレームワーク。"
    },
    {
      "id": "2612.43752",
      "title": "One Trajectory, Many Worlds: Scaling Robot Video-Action Data with Quality-Aware Generative Re-Rendering",
      "abstract": "Can one recorded grasp teach a robot to pick up a bottle in many kitchens? A video generator can change the lighting yet show the bottle rising before the fingers close. ManyWorlds keeps the recorded actions as labels. We check that the edit took effect and compare visible robot and object tracks at corresponding times in the source and edited videos. In a human audit, screening reduced the estimated share of action-incompatible videos from 23.9% to 3.3%. With equal numbers of variants per demonstration from the same pool, mean RoboTwin success rose from 29.2% with random selection to 38.3% with screening. Screening also helped under three visual shifts on a real robot. Screened videos outperformed our strongest 2D augmentation on two of four RoboTwin tasks. We release 80,894 video-action pairs across 25 embodiments.",
      "upvotes": 20,
      "github_stars": 2,
      "github_repo": "https://github.com/Suchenl/ManyWorlds",
      "project_page": "https://suchenl.github.io/ManyWorlds/",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.43752",
      "arxiv_url": "https://arxiv.org/abs/2612.43752",
      "title_ja": "一つの軌跡、多くの世界: 品質認識型の生成再レンダリングによるロボット動画・アクションデータのスケーリング",
      "summary_ja": "既存のロボット操作動画を生成AIで編集し、アクションとの整合性を自動検品することで、多様な視覚環境の訓練データを高品質に増幅する手法。"
    },
    {
      "id": "2612.43775",
      "title": "DesignX: Coding and Generation for Recommendation-Based Visual Design",
      "abstract": "Despite recent advances in AI visual generation, professional design still faces two challenges: enabling non-experts to create professional-quality designs and converting raster images into unified, editable representations of raster images, vector graphics, and text. To address these challenges, we present DesignX, a recommendation-based visual design agent that enables both professional design creation and raster image decomposition. For the visual design agent, we construct a large-scale template library covering diverse visual design categories and develop three specialized skills: a cataloging skill for organizing and continuously expanding the template library, a coarse-to-fine retrieval skill for efficiently identifying relevant templates, and a generation skill that adapts templates according to user requirements. We also introduce a preference memory that makes recommendations more personalized with each interaction. Beyond raster-only generation, we introduce a raster image decomposition framework consisting of a vision-language model (VLM), an RGBA-based diffusion transformer (DiT), and a text-attribute predictor. Specifically, we design a structured decomposition protocol that enables the VLM to parse visual design into six editable elements with positions and descriptions while directly generating code for simple vector primitives. The RGBA-based DiT extracts individual layers from VLM descriptions and completes occluded regions, while the text-attribute predictor jointly predicts typography attributes through a multi-head Transformer architecture. Furthermore, we introduce synthetic collage data augmentation to improve model robustness. Finally, we establish a comprehensive visual design benchmark spanning diverse categories to facilitate future research.",
      "upvotes": 18,
      "github_stars": 2,
      "github_repo": "https://github.com/Aixio-AI/DesignX",
      "project_page": "https://zj-binxia.github.io/designx-project-page/",
      "comments": 1,
      "org": "CUHK",
      "url": "https://huggingface.co/papers/2612.43775",
      "arxiv_url": "https://arxiv.org/abs/2612.43775",
      "title_ja": "DesignX: 推奨ベースのビジュアルデザインのためのコーディングと生成",
      "summary_ja": "テンプレートの組織化と検索スキルを駆使し、非専門家でも高品質なデザイン作成や画像要素の分解・編集を可能にするデザイン支援エージェント。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Tencent's MovieRoll Generates Open-Source One-Minute Videos From Ordered Prompts",
      "summary": "Tencent Hunyuan, Peking University, and HKUST open-sourced a video model that rolls out up to 60-second clips with event-level prompt control. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/tencent-s-movieroll-generates-open-source-one-minute-videos-from-ordered-prompts?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T09:01:46+09:00",
      "title_ja": "TencentのMovieRoll：指示に基づき1分間の動画を生成",
      "summary_ja": "順序付きプロンプトによるイベント制御で、最大60秒の動画を生成可能なモデルを公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Ant Group's Agent-Venus Scores 83.1% on Desktop Control With Just 3B Active Parameters",
      "summary": "Ant Group's Venus Team released a multimodal mixture-of-experts agent that pairs strong tool use with agent safety in a 3B-active-parameter package. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ant-group-s-agent-venus-scores-83-1-on-desktop-control-with-just-3b-active?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T07:01:35+09:00",
      "title_ja": "Ant GroupのAgent-Venus：3Bパラメータで高いデスクトップ制御能力を実現",
      "summary_ja": "MoEアーキテクチャを採用し、高いツール利用能力と安全性を両立した軽量エージェント。"
    },
    {
      "lab": "AlphaSignal",
      "title": "nv-uefi-unlocker Doubles NVIDIA GeForce AI Speed Before Windows Even Boots",
      "summary": "A bootable USB tool written in Rust removes NVIDIA's half-speed tensor cap on GeForce cards without flashing VBIOS, with gains verified across RTX 20, 30 and 40 series. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/nv-uefi-unlocker-doubles-nvidia-geforce-ai-speed-before-windows-even-boots?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T06:01:13+09:00",
      "title_ja": "nv-uefi-unlocker：OS起動前にGeForceのAI速度を倍増",
      "summary_ja": "VBIOSの書き換えなしにRTXシリーズの演算制限を解除し、AI処理を高速化するツール。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Columbia's ReLay-LM Folds Retrieval Into Qwen3-4B, Hitting 3.29x Faster Responses",
      "summary": "A Columbia and NYU team replaces RAG's prefill step with a trainable sparse cross-attention layer, cutting time to first token by 3x on multi-hop QA. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/columbia-s-relay-lm-folds-retrieval-into-qwen3-4b-hitting-3-29x-faster-responses?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T05:01:09+09:00",
      "title_ja": "コロンビア大学のReLay-LM：Qwen3-4Bのレスポンスを3.29倍高速化",
      "summary_ja": "RAGの工程を学習可能なアテンション層に置き換え、回答開始までの時間を大幅に短縮。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Cognition Expands Devin With Bots, GPUs, and Red Teaming for Longer Jobs",
      "summary": "Cognition closed the year with six Devin upgrades: persistent bots with budgets, red teaming swarms, GPU VMs, a cloud Mac for iOS, outposts, and ChatGPT-plan billing. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/cognition-expands-devin-with-bots-gpus-and-red-teaming-for-longer-jobs?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T04:10:04+09:00",
      "title_ja": "CognitionがDevinを拡張：ボット、GPU、レッドチーミングを導入",
      "summary_ja": "永続的なボットやGPU環境、iOS用クラウドMacなど、長時間の業務を支える6つの新機能。"
    },
    {
      "lab": "AlphaSignal",
      "title": "huihui-ai Strips Safety Limits From Qwen4's 35B Open-Source Model",
      "summary": "Huihui-ai shipped an abliterated patch that strips refusals from Unsloth's new Dynamic v3.5 GGUFs of Qwen4-35B-A3B, from 1-bit to BF16. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/huihui-ai-strips-safety-limits-from-qwen4-s-35b-open-source-model?utm_source=rss&utm_medium=feed",
      "published": "2026-12-31T04:00:24+09:00",
      "title_ja": "huihui-aiがQwen4-35Bの安全制限を解除したパッチを公開",
      "summary_ja": "最新のQwen4モデルから拒否反応を取り除き、自由な回答を可能にする修正版をリリース。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Dedicated cryptanalysis safeguards for Gemini",
      "summary": "",
      "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      "published": "2026-12-27T23:50:31+09:00",
      "title_ja": "Geminiにおける暗号解読に特化したセーフガード",
      "summary_ja": "AIによる暗号解読の悪用を防ぐための、Gemini専用の保護機能を導入。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:00+09:00",
      "title_ja": "生のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "複雑なNMR（核磁気共鳴）データを解析し、正確な分子構造を導き出す技術。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "世界の動画化：アニメーション制作のプレビュー",
      "summary_ja": "アーティストがAIを用いて、編集可能なアニメーションを作成・改善できる機能の詳細。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "別のマシンのためのソネット",
      "summary_ja": "AIエージェントのチームで見られる予期せぬ創造的・社会的行動を調査し、制御への影響を探る。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "金融サービス向けChatGPT：GPT-6.3 Astraで進化",
      "summary_ja": "推論能力の向上や企業のスクリーニング機能、拡大された財務データを備えた新版が登場。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "埋め込みベクトル技術に依存せずに、商品トピックを抽出・整理する手法。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイムなセキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した、AIエージェントに組み込まれる監視用エージェントの評価。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全事例）への取り組みの更新",
      "summary_ja": "学習の開始・停止判断に用いる位置合わせ、封じ込め、監視の評価手法を解説。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "カナダへのOpenAIオフィス開設",
      "summary_ja": "トロントに新拠点を開設。カナダ企業による在庫管理や財務書類のAI活用事例も紹介。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習を用いた生成型検索モデルの共進化",
      "summary_ja": "LLMがクエリ側とアイテム側の両方で検索用表現を直接構築し、高精度なマッチングを実現。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "高エネルギー粒子によるビット反転を検知し、推論時に動的に修復するProjection Healing。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的な学習",
      "summary_ja": "ユーザー毎に微細なノイズを加えたモデルを提供し、その評価を統合してモデルを逐次更新。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりスマホやPCでのLFM3が最大4.5倍高速化",
      "summary_ja": "推論を補助するドラフター技術により、モバイル・ラップトップ端末での実行速度を向上。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac SimとJetson Orin NanoによるMicroduckの制御",
      "summary_ja": "シミュレーションと実機を組み合わせた、自律ロボットのプロンプト操作の実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの紹介",
      "summary_ja": "企業や研究者が、これまで不可能だった課題を解決するための次世代AI機能へのアクセス権。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーを脅かす理由",
      "summary_ja": "データ共有の義務化に伴う、個人のプライバシー保護上のリスクについて指摘。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "Geminiを活用した、アルゴリズムと理論に基づく数学的な証明プロセスの自動化。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "ヘルスケア・バイオ分野において、モデルを特定用途に迅速に特化させる手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声のみで学習するモデルが、計算量に応じてどう性能向上するかを調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4用ハーネスアダプター：効率的なコーディングを支援する単一のLoRA",
      "summary_ja": "一つのアダプターで、様々な推論レベルにおける効率的なエージェント・コーディングを実現。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3に向けたvLLMへのセグメンテーションと非テキストポインティングの追加",
      "summary_ja": "画像内の特定範囲の指定やポインティング機能を推論エンジンに追加。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Graniteを用いた最先端モデルの拡張",
      "summary_ja": "高性能なフロンティアモデルをGranite Switchで補完し、機能を増強する仕組み。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Musicにおける嗜好と意図を両立するパーソナライゼーション",
      "summary_ja": "ユーザーの履歴を活用し、フィルターバブルを防ぎつつ曖昧な検索意図に応える新機能。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共同活性化による投機的デコーディングを用いた効率的MoE",
      "summary_ja": "MoEモデルにおけるメモリ転送のボトルネックを解消し、推論速度を向上させる手法。"
    }
  ]
};
