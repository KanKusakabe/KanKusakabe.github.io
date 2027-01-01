window.papersData = {
  "updated_at": "2027-01-01 10:27 JST",
  "arxiv": [
    {
      "id": "2612.49156",
      "title": "In-context calibration enables universal motor decoding across individuals, tasks and species",
      "url": "https://arxiv.org/abs/2612.49156",
      "pdf": "https://arxiv.org/pdf/2612.49156",
      "authors": [
        "Mu Nan",
        "Changmin Chen",
        "Chenghan Xie",
        "Yujie Sun",
        "Yiheng Zhang",
        "Chunfeng Song"
      ],
      "categories": [
        "q-bio.NC",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://ezacngm.github.io/PANEA/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "a motor decoder that generalizes to novel brains across species without fine-tuning",
      "signals": [],
      "headline": "脳活動を動きに変換するファインチューニング不要な汎用モーターデコーダーPANEA",
      "what": "脳内の神経ユニットごとの機能記述子を数回のキャリブレーション試行から推論する、インコンテキスト学習ベースのモーターデコーダーです。個別の重み更新なしに、異なる個体、タスク、種（マカク、人間）を跨いで人口機能反転（Population Functional Inversion）を実行します。",
      "enables": "わずか10回のキャリブレーション試行（2秒未満）で、種を超えた9つのオフライン速度予測ベンチマークで1位を獲得し、75%のチャネル喪失下でも高い精度を維持しました。",
      "why_it_matters": "従来、個体やセッションごとに必要だった膨大な再学習プロセスを排除し、キャリブレーションのみで動作する即応性と汎用性を備えた脳コンピュータインターフェースを実現します。",
      "tags": [
        "神経工学",
        "インコンテキスト学習",
        "BCI"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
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
      "id": "2612.47759",
      "title": "SQLAct: SQL as the Action Space for Web Agents",
      "url": "https://arxiv.org/abs/2612.47759",
      "pdf": "https://arxiv.org/pdf/2612.47759",
      "authors": [
        "Renjie Liu",
        "Jinkun Lin",
        "Ding Ding",
        "Zhuohan Gu",
        "Jinyang Li",
        "Michael Cafarella"
      ],
      "categories": [
        "cs.AI",
        "cs.DB"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 11 figures, 4 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "SQLAct beats the strongest baselines in success rate by up to 5.2 percentage points",
      "signals": [],
      "headline": "ウェブエージェントのアクション空間にSQLを導入し成功率とコスト効率を向上",
      "what": "ウェブサイトを仮想的なテーブルとしてモデル化し、ユーザーのタスクをSQL文として実行するSQLActパラダイムです。Builderエージェントが各サイトのTable Specを生成し、実行時には述語プッシュダウンなどのクエリ最適化を伴うWeb SQLエンジンが動作します。",
      "enables": "WebArenaなどのベンチマークにおいて、既存の最強ベースラインより成功率を最大5.2ポイント向上させつつ、2.5〜3倍の高速化と5分の1の低コスト化を達成しました。",
      "why_it_matters": "多くのウェブサイトの背面がデータベースであるという洞察に基づき、UI操作を簡潔かつ表現力の高いSQLにマッピングすることで、従来の冗長な操作シーケンスの問題を解決しています。",
      "tags": [
        "AIエージェント",
        "SQL",
        "Webオートメーション"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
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
      "id": "2612.48680",
      "title": "Bridging Wings, Legs, and Fins: A Transformation-Free Drone for Spatial Intelligence",
      "url": "https://arxiv.org/abs/2612.48680",
      "pdf": "https://arxiv.org/pdf/2612.48680",
      "authors": [
        "Michael Qian Vergnolle",
        "Yunyue Wei",
        "Jinhao Xu",
        "Wanying Cao",
        "Meili Vergnolle",
        "Yanan Sui"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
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
        "cap"
      ],
      "star_quote": "MetaDrone, which can fly, walk, and swim without changing its morphology.",
      "signals": [],
      "headline": "形態変化なしで飛行・歩行・遊泳を実現するマルチモーダルドローンMetaDrone",
      "what": "翼、脚、フィンの機能を兼ね備えた異方性3D格子構造「Meta-net」を採用した単一形態ドローンです。1つのローターと4つのMeta-netを制御することで、ローターの気流による姿勢制御、陸上での全方向歩行、水中でのパドリングを切り替えます。",
      "enables": "形態変化に伴う質量増加や遅延なしに、砂地や低木の走破、陸海両面からの離陸、気流による物体操作などの多様なタスクを単一の機体で実行可能にしました。",
      "why_it_matters": "自然界の昆虫が同じ構造を異なる運動に転用する原理を工学的に拡張し、物理的な変形機構を排除することで高い空間知能と移動の連続性を実現しています。",
      "tags": [
        "ロボティクス",
        "ドローン",
        "マルチモーダル移動"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48797",
      "title": "Self-evolving AI agents acquire and transfer experimental know-how",
      "url": "https://arxiv.org/abs/2612.48797",
      "pdf": "https://arxiv.org/pdf/2612.48797",
      "authors": [
        "Kailu Zhou",
        "Abdur-Raheem Al-Hallak",
        "Logan Sundaram",
        "Ruhi Yusuf",
        "Jianyao Gu",
        "James Hu"
      ],
      "categories": [
        "physics.optics",
        "cs.AI",
        "quant-ph"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages, 8 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "first experimental eight-state quadrature-amplitude receiver to surpass the standard quantum limit",
      "signals": [],
      "headline": "自己進化するAIエージェントによる実験的ノウハウの獲得とエージェント間継承",
      "what": "モデリング、実験、自己進化のクローズドループを通じて、科学的知識と「実験的ノウハウ」を共有メモリに蓄積するeSPIRITフレームワークです。エージェントは過去のセッションや他のエージェントから教訓、ツールの調整、ワークフローを継承します。",
      "enables": "量子光学レシーバーの設計において、既存の機械学習設計を3分の1のハードウェア資源で再現し、人間による設計を29%上回る精度を達成しました。また、別のチップへのノウハウ転移により、学習時間を半分以下に短縮しました。",
      "why_it_matters": "従来は人間に属していた「暗黙知（ノウハウ）」をデジタル化・転移可能にすることで、科学的発見のプロセスを大幅に加速できることを実証しています。",
      "tags": [
        "AI for Science",
        "科学的発見",
        "自律エージェント"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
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
      "id": "2612.47240",
      "title": "Dory2.0 4B: A Looped Language Model That Teaches Itself",
      "url": "https://arxiv.org/abs/2612.47240",
      "pdf": "https://arxiv.org/pdf/2612.47240",
      "authors": [
        "Faisal Ladhak",
        "Shantanu Acharya",
        "Adi Renduchintala",
        "Brian Chmiel",
        "Santiago Akle Serano",
        "Simeng Sun"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 10,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "increasing the loop count from one to four raises Dory2.0's average score from 43.3 to 58.6, on par with a model that has almost 9x as many total parameters",
      "signals": [],
      "headline": "計算予算に応じて精度を調整可能なループ構造の言語モデルDory2.0",
      "what": "トークンあたりのループ回数を増やすことで精度が向上する、4Bパラメータのハイブリッド巡回型言語モデルです。深さ蒸留（Depth Distillation）を用いて多ループ時を教師、少ループ時を生徒として学習させ、自己投機的デコーディングによる高速化も導入しています。",
      "enables": "ループ回数を1回から4回に増やすことで平均スコアが43.3から58.6へ向上し、パラメータ数が約9倍のモデルに匹敵する性能を単一のチェックポイントで実現しました。",
      "why_it_matters": "推論時の計算予算に合わせてモデルの深さを動的に変更でき、KVキャッシュの最適化と組み合わせて高い推論効率と適応性を両立させています。",
      "tags": [
        "LLM",
        "再帰ニューラルネットワーク",
        "推論最適化"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48606",
      "title": "MEMI: Reverse-Engineering What Robots Should Remember",
      "url": "https://arxiv.org/abs/2612.48606",
      "pdf": "https://arxiv.org/pdf/2612.48606",
      "authors": [
        "Sooyoung Ryu",
        "Yinpei Dai",
        "Yilun Du",
        "Chelsea Finn",
        "Yuejiang Liu"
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
        "new",
        "sota"
      ],
      "star_quote": "MEMI with GPT-6 Astra achieves 97.0% end-to-end success on RoboMME without a low-level controller and 99.4% when paired with one, nearly solving the benchmark for the first time.",
      "signals": [],
      "headline": "ロボットが記憶すべき情報を逆問題として推定・自己改善するMEMIフレームワーク",
      "what": "デモンストレーションされたアクションから、それを支える「記憶」を逆推論してモデル化する手法です。記憶の「十分性」「予測可能性」「必要性」の3原則に基づき、アノテーターモデルとポリシーモデルが相互にプロンプトを洗練させ、記憶の質を自己進化させます。",
      "enables": "RoboMMEベンチマークにおいてGPT-4o等の推論モデルの性能を大幅に引き上げ、エンドポイント成功率で99.4%というほぼ完璧なスコアを達成しました。",
      "why_it_matters": "人間による記憶アノテーションの主観性や不完全さを排除し、タスク実行に本当に必要な情報をエージェント自らが特定・学習できる点が特徴です。",
      "tags": [
        "ロボティクス",
        "メモリ",
        "強化学習"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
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
      "id": "2612.47205",
      "title": "SITEdit: Towards Interactive Fine-grained Multi-target Editing via Space Tokens",
      "url": "https://arxiv.org/abs/2612.47205",
      "pdf": "https://arxiv.org/pdf/2612.47205",
      "authors": [
        "Yue Tan",
        "Qingyu Shi",
        "Haobo Yuan",
        "Tian Ye",
        "Yuyang Zhang",
        "Jiacong Wang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "43 pages, including supplementary material. Project page: https://tangent0308.github.io/sitedit/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SITEdit-2.1 outperforms its strongest baseline by 20.5 percentage points in mean JointPass",
      "signals": [],
      "headline": "Space Tokensを用いた拡散トランスフォーマーによる対話的な多ターゲット画像編集",
      "what": "不均一な選択範囲を離散的なSpace Tokensとして表現し、ターゲットごとの指示と結合してGEMで共通エンコードするSITEditを提案しています。DiTの学習を、領域の位置合わせを行うReadステージと、編集の実行・保存を精緻化するEditステージの2段階で構成しています。",
      "enables": "複数の対象や微細なオブジェクトに対する詳細な指示に従った編集が可能になり、IF-Benchの平均JointPassにおいて既存の最強ベースラインを20.5ポイント上回る性能を達成しました。",
      "why_it_matters": "従来の空間キューの提供だけでは発生しやすかったセマンティックショートカットや、周囲への変更の漏れ（spill）を抑制し、DiTでの正確な領域指定編集を実現しています。",
      "tags": [
        "画像編集",
        "拡散モデル",
        "DiT"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47580",
      "title": "Scale3DVG: Progressive Cross-Scale Visual-Language Alignment for Zero-Shot 3D Visual Grounding",
      "url": "https://arxiv.org/abs/2612.47580",
      "pdf": "https://arxiv.org/pdf/2612.47580",
      "authors": [
        "Xuyang Xiang",
        "Ruizhe Zhang",
        "Meng Yang",
        "Gang Hua"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027. This version includes supplementary material. Code: https://github.com/376884465com/Scale3DVG",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Scale3DVG significantly surpasses the previous state-of-the-art models by 7.9% and 9.3%",
      "signals": [],
      "headline": "3Dシーン・ビュー・インスタンスの多段階検証によるゼロショット3D Visual Grounding",
      "what": "言語手がかりのサブセットを、シーン、ビュー、インスタンスという異なる視覚スケールで段階的に検証するScale3DVGフレームワークです。シーンレベルの検索、ビューレベルの検証、インスタンスレベルの選択を経て、最終的にマルチビュー幾何学によって3D空間上のターゲットを特定します。",
      "enables": "ScanReferベンチマークにおいてAcc@0.25で7.9%、Acc@0.50で9.3%、Nr3Dベンチマークにおいて16.6%の精度向上を達成し、従来手法を大幅に上回りました。",
      "why_it_matters": "単一の視覚スケールのみを観察する従来手法の限界を、クロススケールな視覚的証拠の統合によって解決し、言語手がかりに十分な根拠を与えることに成功しています。",
      "tags": [
        "3Dビジョン",
        "Visual Grounding",
        "ゼロショット学習"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47616",
      "title": "Learning Motion Correspondence for Generative Line-Art Inbetweening",
      "url": "https://arxiv.org/abs/2612.47616",
      "pdf": "https://arxiv.org/pdf/2612.47616",
      "authors": [
        "Yinhan Zhang",
        "Xuyi Yang",
        "Haoran Mo",
        "Yue Ma",
        "Zeyu Wang",
        "Anyi Rao"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 19,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SketchInbetween reduces Chamfer Distance by 61% relative to the next-best method",
      "signals": [],
      "headline": "運動軌跡予測とMotion Sparse Attentionによる線画アニメーションの中間フレーム生成",
      "what": "疎な点軌跡予測器をビデオ合成の目的関数で訓練し、ストロークの連続性を維持するSketchInbetweenフレームワークです。エンドポイント制約付きの軌跡予測器と、軌跡を利用して計算量を削減するMotion Sparse Attentionを導入しています。",
      "enables": "合成ベンチマークにおいてChamfer Distanceを従来手法比で61%削減し、高いカメラ一貫性を達成しました。また、品質を維持しつつアテンションの計算量を50%削減しています。",
      "why_it_matters": "線画特有の疎な構造による端点の対応付けの難しさを、生成的なアプローチと軌跡ベースのアテンション制御によって克服し、手描きアニメーションの効率化に寄与します。",
      "tags": [
        "アニメーション制作",
        "ビデオ合成",
        "線画生成"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47619",
      "title": "Learning Constrained Transport Maps for Generative Models",
      "url": "https://arxiv.org/abs/2612.47619",
      "pdf": "https://arxiv.org/pdf/2612.47619",
      "authors": [
        "Irina Wang",
        "Jieh-Sheng Hsu",
        "Yunqin Zhu",
        "Yao Xie"
      ],
      "categories": [
        "stat.ML",
        "cs.LG",
        "math.OC"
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
      "star_quote": "We develop an optimization framework for transport maps that correct the samples and leave the model unchanged.",
      "signals": [],
      "headline": "再学習不要で制約条件を満たすサンプルへと修正する輸送マップの最適化フレームワーク",
      "what": "学習済みの生成モデルを変更せず、生成されたサンプルを指定された制約を満たすように修正するパラメータ化された輸送マップの学習手法です。サンプルの移動量を最小化しつつ、チャンス制約やハード制約、質量崩壊を防ぐエントロピー項を含む最適化を行います。",
      "enables": "ロボットのパスプランニングにおける新しい障害物の回避や、非凸なターゲットへの対応が可能になり、再学習なしで制約を遵守したサンプルの生成を実現しています。",
      "why_it_matters": "モデル全体の再学習が困難または不可能なケースにおいて、後付けで制約を課すための数学的に保証された効率的な手段を提供します。",
      "tags": [
        "生成モデル",
        "最適化",
        "制約付き学習"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48034",
      "title": "WaveFit: Wave-Aware Split Selection for INT4 KV-Cache Decode Attention",
      "url": "https://arxiv.org/abs/2612.48034",
      "pdf": "https://arxiv.org/pdf/2612.48034",
      "authors": [
        "Hung-Wei Lai",
        "Chih-Chung Hsu"
      ],
      "categories": [
        "cs.LG",
        "cs.DC",
        "cs.PF"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "10 pages, 10 figures, 3 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "WaveFit achieves a median kernel speedup of 2.87x over FOSCAR.",
      "signals": [],
      "headline": "可変長シーケンスのGPU並列化を最適化するINT4 KVキャッシュ用カーネルWaveFit",
      "what": "混合シーケンス長のバッチにおいて、GPUのスレッドブロック割り当てを適応的に制御するINT4デコードアテンションカーネルです。小さなスレッドブロックを用いて並列度を高め、追加のウェーブとリダクションのコストを考慮して最適な分割を選択するWave-Aware Split Selectionを搭載しています。",
      "enables": "FOSCARに対して中央値で2.87倍のカーネル高速化を実現し、実効KV帯域幅を1.56TB/sから3.89TB/sへ向上させました。vLLMへの統合時にも最大1.85倍のスループット向上を達成しています。",
      "why_it_matters": "KVキャッシュの量子化だけでなく、GPUの実行ウェーブを意識したワークロード分配を行うことで、長短混在バッチにおける計算資源のアイドル時間を大幅に削減しています。",
      "tags": [
        "LLM推論",
        "量子化",
        "CUDA"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48368",
      "title": "FlowMentor: A Generative Critic for RL and On-Policy Distillation in Text-to-Image Generation",
      "url": "https://arxiv.org/abs/2612.48368",
      "pdf": "https://arxiv.org/pdf/2612.48368",
      "authors": [
        "Zeeshan Khan",
        "Xin Yu",
        "Shizhe Chen",
        "Cordelia Schmid"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 8 figures. Extends DeFlowCritic (arXiv:2611.28265). Project page: https://zeeshank95.github.io/flowmentor",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "On GenEval-2, FlowMentor with FLUX.1-dev achieves a score of 64.5, setting a new state of the art",
      "signals": [],
      "headline": "生成型クリティックによるRLと蒸留の統合を用いたテキスト画像生成の事後学習",
      "what": "Flow Matchingモデルを、RL用の識別的エバリュエーター兼オンポリシー蒸留（OPD）用の教師として利用するFlowMentorフレームワークです。Mentorと呼ばれるこの潜在生成クリティックは、高品質な画像ペアと合成的なネガティブ例で最適化され、ポリシーに直接デノイジングターゲットを提供します。",
      "enables": "FLUX.1-devを用いたGenEval-2で64.5というオープンウェイトモデルのSOTAを記録し、従来のマルチ報酬手法に比べて学習コストを10倍以上削減しました。",
      "why_it_matters": "最終画像のみを評価する外部報酬に頼らず、デノイジングの過程で密なフィードバックを与えることで、画質を損なわずに複雑なプロンプトへの追従性を高めることができます。",
      "tags": [
        "テキスト画像生成",
        "強化学習",
        "モデル蒸留"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48516",
      "title": "Minimax Universal Encoder Libraries",
      "url": "https://arxiv.org/abs/2612.48516",
      "pdf": "https://arxiv.org/pdf/2612.48516",
      "authors": [
        "Dier Tang",
        "Zhekai Liu",
        "Jiaxu Zhou",
        "Xinjie Yuan"
      ],
      "categories": [
        "cs.LG",
        "cs.IT",
        "math.IT",
        "math.OC",
        "stat.ML"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "32 pages, 5 figures, 5 tables. Comments are welcome!",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We study universal encoder libraries, which hold a small number of encoders and use the best one when the task is revealed.",
      "signals": [],
      "headline": "最小数のエンコーダーで多様な下流タスクに対応する万能エンコーダーライブラリ",
      "what": "限られた情報予算内でタスク間の共有コストを考慮し、少数のエンコーダーでワーストケースの損失を最小化するライブラリ構築手法です。線形計画法を用いてエンコーダーを算出し、既存のエンコーダーの重み付け再利用によって新しいタスクに対応します。",
      "enables": "画像およびセンサスデータにおいて、既存の最良手法と比較して平均26〜30%少ないエンコーダー数で目標損失を達成し、88%の新タスクをライブラリの変更なしで処理可能になりました。",
      "why_it_matters": "タスクごとにエンコーダーを再学習したり全情報を保持したりすることなく、計算資源を節約しながら未知のタスクへ一般化できる効率的な情報圧縮の枠組みを提供します。",
      "tags": [
        "表現学習",
        "情報理論",
        "転移学習"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.49045",
      "title": "Video-as-Code: Compressing Videos into Executable Scene Programs",
      "url": "https://arxiv.org/abs/2612.49045",
      "pdf": "https://arxiv.org/pdf/2612.49045",
      "authors": [
        "Yiyan Wang",
        "Ziyue Zeng",
        "Runwu Shi",
        "Tetsuo Shibuya"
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
      "star_quote": "VaC achieves the lowest average LPIPS, DISTS, and FID among the evaluated methods",
      "signals": [],
      "headline": "動画を3Dシーン構築用の実行可能なプログラムとして圧縮するVideo-as-Code",
      "what": "コーディングエージェントが動画シーンを3Dで再構成するプログラムを記述し、データと共にビット予算内で圧縮するVideo-as-Code (VaC) です。プログラム構造の最適化とビット割り当てを行う上位層と、微分可能なシェーディングを用いて連続パラメータを洗練する下位層の二段階最適化を行います。",
      "enables": "極めて低いビットレート（0.010-0.015 bpp）において、PSNRで既存手法（GVC-RT等）を3.48-4.14 dB上回り、LPIPSやFIDなどの画質指標でも最高水準の性能を達成しました。",
      "why_it_matters": "動画を単なるピクセルの連続としてではなく、実行可能な「コード」として解釈・圧縮することで、超低ビットレートにおける視覚的詳細の再現性を大幅に向上させています。",
      "tags": [
        "動画圧縮",
        "LLMエージェント",
        "ニューラルレンダリング"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48479",
      "title": "R-DiT: Recursive Diffusion Transformers",
      "url": "https://arxiv.org/abs/2612.48479",
      "pdf": "https://arxiv.org/pdf/2612.48479",
      "authors": [
        "Hojung Jung",
        "Youngrok Park",
        "Sihyun Yu",
        "Jaehyeong Jo",
        "Sangwon Jang",
        "Juhyeong Kim"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "32 pages, 8 figures. Code available at https://github.com/cosmosjhj/R-DiT",
      "hf_upvotes": 23,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce Recursive Diffusion Transformer (R-DiT), which introduces recursion depth as an additional compute-scaling axis.",
      "signals": [],
      "headline": "再帰深度を計算スケールの軸とするRecursive Diffusion Transformers (R-DiT)",
      "what": "共有されたトランスフォーマーブロックを繰り返し適用することで、パラメータ数を増やさずに計算深度をスケールさせる拡散モデルです。拡散時間と再帰時間の両方を条件付ける「再帰変調」と、ステップごとに再帰回数を変える「時間適応型再帰」を導入しています。",
      "enables": "ImageNet 256x256において、わずか1〜3個のブロックでFID 1.65〜2.25という高い品質を達成し、テキスト画像生成においてもパラメータ効率を維持しつつ精度を大幅に向上させました。",
      "why_it_matters": "モデルの容量（パラメータ数）とサンプリング回数以外の新しいスケーリング軸として「再帰深度」を確立し、メモリ効率と生成品質のトレードオフを改善しています。",
      "tags": [
        "拡散モデル",
        "トランスフォーマー",
        "計算効率"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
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
    }
  ],
  "hf": [
    {
      "id": "2612.45408",
      "title": "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction",
      "abstract": "Real-time interactive world modeling requires reasoning about how the world evolves and rendering these changes with rich audiovisual detail while maintaining consistency across interactions. Bridging this gap between intelligent planning and continuous generation remains a central challenge, as conventional generative models are primarily designed for offline synthesis. To address this challenge, we present GWM-Elysium-v1, an Agent-Driven Real-Time Omni Streaming Interactive World Model that unifies agent-based planning with real-time audiovisual generation. At its core, we co-design the Omni Planner and Omni Streaming Renderer around a stateful multimodal reference sequence, a unified control protocol that connects high-level intentions with fine-grained generation while preserving persistent world state across interactions. To make this capability practical for real-time interaction, we transform a bidirectional base model into a few-step, controllable causal omni-streaming renderer shared across seven tasks. Furthermore, to ensure coherent and responsive interactions, we introduce segment-aligned scoring with pre-switch frame context, reducing the seam break rate from 17.5% to 0.6% across 238 multi-turn sessions, and integrate real-time serving and spatial rendering for geometrically consistent spatial streaming interactions. GWM-Elysium-v1 outperforms its bidirectional base model across all five benchmarks, surpasses specialist editors and renderers, and achieves the top ranking on RefVIE-Bench, WorldDraft, and the generalization split of SolarRenderer-Bench, ahead of leading commercial models. These results demonstrate the potential of agent-driven omni-streaming generation as a unified foundation for interactive world modeling, opening up new possibilities for live creation, conversational avatars, spatial exploration, embodied play, and immersive interactive experiences.",
      "upvotes": 341,
      "github_stars": 92,
      "github_repo": "https://github.com/OpenGWM/GWM-Elysium",
      "project_page": "https://opengwm.github.io/GWM-Elysium-v1",
      "comments": 2,
      "org": "OpenGWM",
      "url": "https://huggingface.co/papers/2612.45408",
      "arxiv_url": "https://arxiv.org/abs/2612.45408",
      "title_ja": "GWM-Elysium-v1: リアルタイム・オムニ・ストリーミングのためのエージェント駆動型世界モデル",
      "summary_ja": "プランニングと生成を統合し、一貫性のある視聴覚出力を伴うリアルタイムなインタラクティブ世界モデリングを可能にする。"
    },
    {
      "id": "2612.45409",
      "title": "YiMu: Direct Your Avatar in Real Time with Versatile Control",
      "abstract": "Interactive video generation requires models to respond to a sequence of control signals while maintaining temporal coherence. Recent advances in multimodal conditioning and real-time generation have enabled applications ranging from digital human assistants to interactive video editing and film production. We introduce YiMu, a family of models for interactive video generation. The first model in the series, YiMu v1, focuses on real-time audiovisual avatar generation. Given a reference image, a voice reference, and a stream of text instructions, YiMu v1 jointly generates synchronized speech and video. Users can select the avatar's timbre, direct its speech and body movements, specify how it interacts with objects, and edit the scene during generation. We adapt the bidirectional MiniMax-H3 backbone to causal autoregressive generation through two stages of teacher forcing, first on general videos and then on avatar videos with time-aligned annotations for speech, actions, and edits. We use causal ODE distillation for few-step generation and apply windowed distribution matching distillation over long rollouts to reduce error accumulation and narrow the gap between training and inference. Experiments on minute-long interactive scenarios demonstrate competitive visual quality, audiovisual synchronization, and instruction following. With parallel execution and low-precision inference, YiMu v1 streams 768p video at 24 fps with a TTFT of 900 ms. We plan to extend the YiMu family to camera- and action-controlled streaming video generation models.",
      "upvotes": 112,
      "github_stars": 125,
      "github_repo": "https://github.com/YiMu-VidGen/YiMu",
      "project_page": "https://yimu-vidgen.github.io/v1/",
      "comments": 2,
      "org": "YiMu",
      "url": "https://huggingface.co/papers/2612.45409",
      "arxiv_url": "https://arxiv.org/abs/2612.45409",
      "title_ja": "YiMu: 多彩なコントロールでアバターをリアルタイムに指示する",
      "summary_ja": "参照画像、音声、テキスト指示から、同期された音声と動作を伴うアバター動画をリアルタイムで生成し操作できる。"
    },
    {
      "id": "2612.47164",
      "title": "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations",
      "abstract": "Frontier vision-language models (VLMs) can control robots through their native text interface even on tasks that require memory and reasoning. On RoboMME, zero-shot success reaches 92.1% for GPT-6 Astra but only 2.6-18.5% for the three open-weight robot control VLMs we evaluate. We introduce WoRV-0, a compact 9B VLM trained in simulation to remember, reason and act. It remembers evidence that is no longer visible, infers rules from the outcomes of its actions and controls the robot through Adaptive Keypose, a text-based action representation that specifies how to move and when to request feedback. Our data engine provides supervision for all three abilities by recording what an expert observes, remembers and decides throughout each demonstration. After just 401 H200 GPU-hours of supervised robot training on 26K simulated demonstrations, a single checkpoint achieves 93.1% success on RoboMME, scores 33.8 on the Mind2Act World Clean validation split and reaches 71.5% success on LIBERO-PRO. WoRV-0 uses about 1/82 of the robot training GPU-hours and 1/84 of the model time per LIBERO-PRO episode reported for PEAR. Our model weights, code, and data are available at https://worv-ai.github.io/worv-0",
      "upvotes": 108,
      "github_stars": 9,
      "github_repo": "https://github.com/worv-ai/WoRV-0",
      "project_page": "https://worv-ai.github.io/worv-0/",
      "comments": 3,
      "org": "worv-ai",
      "url": "https://huggingface.co/papers/2612.47164",
      "arxiv_url": "https://arxiv.org/abs/2612.47164",
      "title_ja": "WoRV-0: シミュレーションからの学習による記憶と推論を備えたネイティブ・ロボット制御",
      "summary_ja": "視界外の情報を記憶し、行動結果から規則を推論してテキストベースのアクション表現でロボットを自律制御する。"
    },
    {
      "id": "2612.41456",
      "title": "One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction",
      "abstract": "Answering spatial questions about a video stream requires understanding its geometry, and recovering depth and camera pose makes this understanding explicit. Yet 3D reconstruction models only recover geometry without reasoning, whereas multimodal large language models (MLLMs) output no or only partial geometry, or rely on a separate 3D module. We present Uspace, a native MLLM that unifies streaming spatial reasoning and 3D reconstruction. In a single causal pass over the incoming video, prediction heads decode per-frame dense depth and camera pose directly from the MLLM's hidden states, while the model draws on the same states to answer questions and decide when to respond as frames arrive. Uspace thus requires no external geometry module, as the MLLM itself serves as the online 3D reconstructor. Since online geometry relies on correspondence across frames while standard ViTs process frames independently, we introduce StreamLink, which adds early temporal modeling to the vision encoder and links each frame to past frames before its tokens enter the LLM. We train Uspace on a mixture of geometric and spatial instruction data, and find that geometric supervision in turn improves spatial reasoning. Uspace-4B matches the streaming reconstruction model CUT3R in Co3Dv2 pose and surpasses it in KITTI video depth, while the same weights reach 74.2 on VSI-Bench, the best among the compared spatial MLLMs. It further attains an answer-timing accuracy of 96.1% on Stream3D-Bench and processes each streamed frame in about 33 ms on a single GPU. These results suggest that 3D reconstruction and spatial reasoning, long handled by separate models, can be served by one simple MLLM.",
      "upvotes": 101,
      "github_stars": 156,
      "github_repo": "https://github.com/H-EmbodVis/Uspace",
      "project_page": "https://h-embodvis.github.io/Uspace/",
      "comments": 3,
      "org": "H-EmbodVis",
      "url": "https://huggingface.co/papers/2612.41456",
      "arxiv_url": "https://arxiv.org/abs/2612.41456",
      "title_ja": "単一のネイティブMLLMによるストリーミング空間推論と再構成の統合",
      "summary_ja": "動画ストリームから単一のパスで、深度推定やカメラ姿勢の復元といった3D再構成と空間的な質問応答を同時に実行する。"
    },
    {
      "id": "2612.48994",
      "title": "Omni Agents' Last Exam",
      "abstract": "While multimodal foundation models and autonomous agents advance rapidly in joint audio-visual perception and tool execution, their ability to independently complete real-world professional audio-visual workflows remains largely unexplored. Existing benchmarks focus mainly on audio-visual question answering, software tasks without joint audio-visual necessity, or isolated media edits, failing to capture the interdependent decisions and production standards required in practice. To bridge this gap, we introduce Omni Agents' Last Exam (OmniALE), a benchmark of 88 long-horizon professional audio-visual tasks across 8 domains, where both sound and vision are essential to delivering production-ready artifacts. All agents operate in a unified GPU environment with professional media software and 24 local specialist models. Host-side verifiers grade deliverables via integrity checks, project re-rendering, deterministic metrics, and multimodal judging. Across three rounds of 17 frontier model-harness configurations, top-ranked Claude Opus 5.6 averages only 62.34/100; 70.5% of zero scores stem from missing deliverables or failed verification gates, while perception and understanding remain the leading error source.",
      "upvotes": 93,
      "github_stars": 16,
      "github_repo": "https://github.com/NJU-LINK/OmniALE",
      "project_page": "https://nju-link.github.io/OmniALE/",
      "comments": 2,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2612.48994",
      "arxiv_url": "https://arxiv.org/abs/2612.48994",
      "title_ja": "Omni Agents' Last Exam",
      "summary_ja": "プロレベルの視聴覚制作ワークフローを完遂できるかを評価する、8ドメイン88タスクからなる高難易度ベンチマーク。"
    },
    {
      "id": "2612.44245",
      "title": "When Agents Can Rewrite Model Weights",
      "abstract": "Can an LLM agent improve a model's performance by directly editing its weights? Testing coding agents without gradients, we found improving reasoning difficult: fixing a repetition bug accounted for much of a previously reported gain on MATH-500. Agents had more success controlling reply format, repairing training faults and restructuring architectures. GPT-6.3 achieved 95.6% mean compliance across five output rules, and across twelve damaged RL runs recovered 78.2% of the lost score, compared with 23.5% for a fixed script. In an 800M model, editing about a thousand weights nearly eliminated post-answer restarts. This ability emerged only in recent months: an earlier frontier model (GPT-5.6) failed almost completely without gradients. Directly editing a model's weights could now offer a third way to steer training, alongside data engineering and algorithm design. The sheer number of weights changing at each step has long put this beyond human reach; agent teams could monitor behaviours, trace failures to specific weights and repair them as the model learns.",
      "upvotes": 91,
      "github_stars": 6,
      "github_repo": "https://github.com/Xxxxxsun/weight-space-programming",
      "project_page": "",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.44245",
      "arxiv_url": "https://arxiv.org/abs/2612.44245",
      "title_ja": "エージェントがモデルの重みを書き換える時",
      "summary_ja": "LLMエージェントがモデルの重みを直接編集することで、回答形式の制御やバグ修正、アーキテクチャの再構築に成功した。"
    },
    {
      "id": "2612.44721",
      "title": "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex",
      "abstract": "We introduce LLaDA3.0-Live, an open-source full-duplex speech-to-speech model integrating a streaming audio encoder, a 7.9B mixture-of-experts language backbone Thinker (1.3B active), and an expressive streaming audio decoder (Talker). Designed for real-time interaction, it aligns perception, generation, and delegation along a unified causal timeline to handle pauses, backchannels, and interruptions. For advanced delegation such as search and computer-use agents, it decouples dialogue from background execution and information integration. To reduce latency, Thinker jointly optimizes autoregressive and block diffusion objectives in a shared backbone for self-speculative decoding, while Talker achieves ~10~ms first-frame latency with fine-grained control over prosody, emotion, dialects, and paralinguistics. LLaDA3.0-Live scores 94.3 on the Artificial Analysis Intelligence Index Conversational Dynamics benchmark (600~ms interruption and 990~ms resumption latencies) and 53 on Full-Duplex-Bench v3, while surpassing GPT-Realtime-2 in streaming speech synthesis quality.",
      "upvotes": 83,
      "github_stars": 217,
      "github_repo": "https://github.com/inclusionAI/LLaDA3.0-Live",
      "project_page": "https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/",
      "comments": 2,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.44721",
      "arxiv_url": "https://arxiv.org/abs/2612.44721",
      "title_ja": "LLaDA3.0-Live: リアルタイム・フルデュプレックスでの聞き取り、発話、委譲",
      "summary_ja": "割り込みや相槌に対応するリアルタイム対話に加え、検索やPC操作などのバックグラウンド実行を並行して行うフルデュプレックスモデル。"
    },
    {
      "id": "2612.45391",
      "title": "Reelvolve: Recursively Self-Evolving Code-Video Agents",
      "abstract": "Code-video agents use 3D programs to stage scenes and render proxy videos that guide video foundation models. However, collaboration between code and video models still faces the dual challenges of under-following and over-following. The generated video may deviate from the interaction timing specified in code while faithfully reproducing the proxy video's crude appearance. This makes it difficult to handcraft a general strategy for deciding what code should explicitly control, to what extent, and how to convey these constraints to the video model. Thus, we propose Reelvolve, a framework for recursively self-evolving code-video agents. Reelvolve extends the role of code from expressing creative intent for individual scenes to supporting controlled experiments on video generation and encoding evolvable production strategies shared across tasks. This allows the division of control between code and the video model to evolve with experience. Within a hierarchical program evolution space, the agent uses evidence from its own experiments to choose the granularity of its revisions. It can refine behavioral instructions, develop reusable tools, or restructure workflows to jointly improve scene construction and video conditioning. Through dual inheritance of programs and knowledge, Reelvolve preserves both validated production capabilities and insights gained during exploration. We further introduce CVRSI-Bench to evaluate recursive self-improvement in code-video agents. Experiments show that Reelvolve improves both spatiotemporal control and video quality through evolution. Its overall score exceeds that of the initial agent by 7.1% with MiniMax H3 and 6.0% with Seedance 2.5. Project page: https://reelvolve.github.io/",
      "upvotes": 76,
      "github_stars": 18,
      "github_repo": "https://github.com/merrick-lei/reelvolve",
      "project_page": "https://reelvolve.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.45391",
      "arxiv_url": "https://arxiv.org/abs/2612.45391",
      "title_ja": "Reelvolve: 再帰的に自己進化するコード・ビデオ・エージェント",
      "summary_ja": "コードによる3Dシーン制御とビデオ生成モデルを連携させ、反復的な自己修正を通じて指示への忠実度を高めるフレームワーク。"
    },
    {
      "id": "2612.47620",
      "title": "Learning the dynamics of clinical trajectories during hospitalization",
      "abstract": "Modern healthcare generates vast amounts of heterogeneous clinical data, yet integrating these data into unified patient representations that generalize across clinical tasks remains a fundamental challenge. During hospitalization, this challenge is compounded by the high temporal density and irregular timing of diverse clinical observations and therapeutic interventions. Here we present LYNIC, a medical world model that learns the dynamics of inpatient clinical trajectories. We assembled a corpus of 506.4 million clinical events, and pretrained LYNIC on 2.09 million stays from 1.49 million patients. LYNIC learns a unified representation space encompassing over 53,000 standardized clinical concepts spanning diagnoses, medications, laboratory tests, examinations and procedures, alongside free-text clinical narratives. Through self-supervised learning, LYNIC predicts the timing of the next clinical event and its representation in this shared space. At inference, LYNIC combines observed and predicted event embeddings to form a unified patient representation. To assess the generalizability of these patient representations, we evaluated LYNIC on 606 prediction and retrieval tasks across 10 clinical task families involving 37,074 patients from two hospital cohorts. Frozen LYNIC representations supported a broad range of clinical applications, spanning patient phenotyping, clinical risk assessment and outcome prediction during and after hospitalization. Beyond clinical prediction, we demonstrate the potential of LYNIC as a clinical search engine for identifying patients with similar clinical trajectories and retrieving candidate cohorts based on free-text eligibility criteria. By learning transferable patient representations from longitudinal clinical records, LYNIC provides a foundation for advancing clinical prediction and data-driven medical research.",
      "upvotes": 65,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.47620",
      "arxiv_url": "https://arxiv.org/abs/2612.47620",
      "title_ja": "入院中の臨床的軌跡のダイナミクスの学習",
      "summary_ja": "5億件以上の臨床イベントを学習した医療世界モデルにより、入院患者の複雑で不規則な経過を統合的に表現し予測する。"
    },
    {
      "id": "2612.34357",
      "title": "Angle-Scheduled Muon: Replacing Implicit Step Decay with an Explicit Schedule",
      "abstract": "Muon orthogonalizes momentum so that the norm of each matrix update is fixed by the learning rate and the matrix shape. However, we observe that weight norms keep growing during training while update norms remain nearly constant, so each update moves the weights by a shrinking fraction even at a constant learning rate. We refer to this as implicit step decay: the angular step, i.e., the update norm relative to the weight norm, decays at a rate dictated by weight growth rather than by the learning-rate schedule. Based on this insight, we propose Angle-Scheduled Muon (ASM), which replaces implicit step decay with an explicit schedule. ASM keeps Muon's orthogonalized update direction and sets each update's length to a prescribed fraction of the current weight norm, so that every weight matrix follows the same angular-step schedule. Crucially, ASM is a drop-in modification of Muon that adds only norm computations, requiring no additional orthogonalization or gradient evaluations. Experiments on language modeling and image classification show that ASM consistently improves over Muon and recent Muon variants with limited overhead.",
      "upvotes": 62,
      "github_stars": 66,
      "github_repo": "https://github.com/AMAP-ML/ASM",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.34357",
      "arxiv_url": "https://arxiv.org/abs/2612.34357",
      "title_ja": "Angle-Scheduled Muon: 暗黙的なステップ減衰を明示的なスケジュールに置き換える",
      "summary_ja": "重みの増大による学習の停滞を解消するため、更新の角度ステップを直接制御する手法を導入し、最適化効率を向上させる。"
    },
    {
      "id": "2612.43788",
      "title": "Ruler-SI: Noise-Calibrated Adaptive Validation for Agent Self-Improvement",
      "abstract": "Reliable evaluation is central to self-improving agents. However, evaluation noise makes it difficult to distinguish genuine improvements from random fluctuations. Existing validation strategies often rely on predefined acceptance criteria or fixed evaluation budgets. Yet evaluation noise varies widely across models and benchmarks. Even within the same setting, some candidates require far more evaluation tasks than others to reach a reliable decision. Motivated by these observations, we propose Ruler-SI, a plug-in validation framework that adaptively allocates evaluation budgets based on observed score differences and evaluation noise. Ruler-SI rejects unpromising candidates early and uses a learned gate to stop comparisons when further evaluation is unlikely to change the decision, reserving more budget for closer comparisons. Across four optimizers, four benchmarks, and two backbone models, Ruler-SI reduces evaluation tokens by 35% while achieving test-set gains comparable to those of native validation. At matched budgets, it retains more of the potential performance gains, outperforming fixed-budget evaluation by 21 percentage points and prior statistical tests by at least 31 percentage points. The project page is available at https://zmli6.github.io/project/ruler-si/.",
      "upvotes": 51,
      "github_stars": 12,
      "github_repo": "https://github.com/zmli6/ruler-si",
      "project_page": "https://zmli6.github.io/project/ruler-si/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.43788",
      "arxiv_url": "https://arxiv.org/abs/2612.43788",
      "title_ja": "Ruler-SI: エージェントの自己改善のためのノイズ校正済み適応的検証",
      "summary_ja": "評価ノイズを考慮し、有望な改善案に予算を集中させつつ不要な候補を早期に却下する、効率的な自己改善フレームワーク。"
    },
    {
      "id": "2612.48821",
      "title": "SkyCUA: Towards Real-Time Computer-Use Agents",
      "abstract": "Computer-use agents rely on vision-language models to map screenshots to actions. Generating a reasoning trace before every click delays execution. We introduce SkyCUA, a dual-speed framework that learns direct action prediction while preserving explicit reasoning on a shared frozen backbone. First, learned thinking slots and structured heads let a fast policy predict clicks in one forward pass. Second, we distill a slow teacher's pre-action hidden state into the fast action slot so the fast policy can act without generating a rationale. Third, fast-slow collaboration routes difficult steps to the frozen model to act and leave a short plan for subsequent fast steps. SkyCUA reduces response times on reactive tasks and in real-time games. Across desktop, web, and mobile web tasks, it consistently reduces inference time and outperforms native reasoning on most multi-step benchmarks.",
      "upvotes": 48,
      "github_stars": 78,
      "github_repo": "https://github.com/Accio-org/SkyCUA",
      "project_page": "https://accio-org.github.io/SkyCUA",
      "comments": 2,
      "org": "Accio",
      "url": "https://huggingface.co/papers/2612.48821",
      "arxiv_url": "https://arxiv.org/abs/2612.48821",
      "title_ja": "SkyCUA: リアルタイムなコンピュータ操作エージェントに向けて",
      "summary_ja": "推論を生成せずに直接アクションを予測する高速な方針と、困難な場面で熟考する低速な教師を組み合わせ、応答速度を劇的に向上。"
    },
    {
      "id": "2612.48633",
      "title": "Youtu-VL-GUI: A Compact GUI-Only Agent Toward High-Performance Computer Use",
      "abstract": "We present Youtu-VL-GUI, an open GUI-only computer-use agent that uses a compact model and controls macOS, Windows, and Ubuntu through screenshots, a mouse, and a keyboard alone. Large language models are increasingly asked not only to answer questions but to operate computers, and existing efforts follow two routes: CLI-oriented agents act through shells, scripts, and command-line tools, whereas GUI-oriented agents perceive the screen and act with a mouse and keyboard. We pursue the GUI route because it requires nothing beyond the interface software already offers to humans, while placing the agent on a shared screen that the user can watch, interrupt, and correct. Open models, however, still trail closed systems under GUI-only control, and their strongest published results often rely on shells or application APIs, which leaves open how far the screen alone can take an open model. We build tasks whose outcome a program can check, and apply supervised fine-tuning to selected turns of verified demonstrations, progressing from short to long contexts. We train on live desktops with reinforcement learning and use prefix trees to assign credit to individual turns. One harness drives data collection, training, and evaluation through the same interaction loop. Under GUI-only evaluation, Youtu-VL-GUI delivers competitive performance across all three desktop platforms while activating a small fraction of the parameters used by the strongest open-source agents. On macOS, it leads the open-source models in our comparison with scores of 75.0% on MacAgentBench and 89.6% on MacArena. On Ubuntu, it records the strongest GUI-only score in that comparison on the long-horizon workflows of OSWorld2.1 (56.1%), and on Windows it reaches 67.5% on Windows Agent Arena, remaining competitive with open-source models an order of magnitude larger.",
      "upvotes": 43,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://tencentcloudadp.github.io/youtu-vl/",
      "comments": 4,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.48633",
      "arxiv_url": "https://arxiv.org/abs/2612.48633",
      "title_ja": "Youtu-VL-GUI: 高性能なコンピュータ操作に向けたコンパクトなGUI専用エージェント",
      "summary_ja": "画面、マウス、キーボードのみを用いて、OSを問わず人間と同じインターフェースで操作可能な、軽量かつ高性能なGUIエージェント。"
    },
    {
      "id": "2612.43893",
      "title": "HyperCLOVA X OMNI: Orchestrating Helpful and Reliable Agents for Real-World Services",
      "abstract": "We present HyperCLOVA X OMNI, a multimodal model built to work as an agent on real-world services. It takes text, images, video, and audio, replies with text and tool calls, and is built to be useful, affordable, and controllable. On K-OnlineWebArena, our internal web agent benchmark of 692 tasks on 24 live Korean sites, it completes 88.3% in a vision-based mode, within 3.9 points of the best commercial API model we compare. Its efficient mixture-of-experts architecture and vision-based input keep one task at 0.46 US cents at the GPU rental price, the lowest of six measured models. Among open models of a similar class, it scores highest on 10 of 12 Korean and 6 of 10 tool-use benchmarks. We believe an agent on services that people share must keep to the line its operator sets. Our companion benchmark shows that a policy in the prompt is not enough for any of ten models, so we build this control into the running system and its harness: with the facts of a request stated first, HyperCLOVA X OMNI follows the policy in 47.2% of episodes, up from 34.4%. Our harness lets it head a team of workers for industry needs, from long-video summarization to multi-drone search. A compact edge model, HyperCLOVA X OMNI Edge, has the best average among small open models on spatial and embodied perception, and its variant HyperCLOVA X OMNI Edge Decisions returns a decision without writing text, several times faster. We report what scores do not show: (1) using in-context examples has to be trained; (2) long inputs are better searched than read; (3) once a model can ground, grounding scores stop predicting task completion. Our training optimizations are contributed to open-source projects, and twelve of the benchmarks are ours. HyperCLOVA X OMNI will be available in NAVER services and across the businesses of NAVER CLOUD. We hope these lessons help the field build agents that real services can rely on.",
      "upvotes": 40,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://clova.ai/en/tech-blog/hyperclova-x-omni-from-ai-that-works-alone-to-ai-that-leads-a-team",
      "comments": 2,
      "org": "HyperCLOVA X",
      "url": "https://huggingface.co/papers/2612.43893",
      "arxiv_url": "https://arxiv.org/abs/2612.43893",
      "title_ja": "HyperCLOVA X OMNI: 実サービス向けの有用で信頼できるエージェントの構築",
      "summary_ja": "テキスト・画像・動画・音声を処理し、実在のWebサイトで高い達成率と低コストを両立する、実用性に特化したマルチモーダルモデル。"
    },
    {
      "id": "2612.47191",
      "title": "PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models",
      "abstract": "Existing unified multimodal models (UMMs) struggle with fine-grained image generation and editing, such as multi-object composition and precise spatial manipulation. This limitation mainly stems from an internal capability disconnect: although the understanding tower exhibits strong visual grounding and planning, UMMs lack an effective mechanism to transfer these priors to the generation tower for precise synthesis. To bridge this gap, we propose PreciseGen, a Plan-and-Execute framework where the understanding tower constructs an explicit object-level plan of bounding box coordinates and captions to guide visual token generation. Since the generation tower struggles to directly interpret and follow textual coordinates, we introduce two coarse-to-fine designs to faithfully execute this plan. First, Region-Aware Routing Attention routes each object caption solely to visual tokens within its planned box during joint attention, enabling token-level localization. Second, since visual tokens are downsampled patches, boundary tokens mix inside and outside pixels, leaving exact box edges ambiguous under token-level routing. Boundary-Aligned RoPE therefore shifts the RoPE position indices of these boundary tokens to the box edges when attending to their corresponding object caption, injecting precise boundary information for sub-token alignment. Notably, both designs require no additional trainable parameters or modules. Furthermore, we construct PreciseGen360K, a high-quality dataset providing bounding boxes and descriptions for individual objects in generation and target objects in editing. Extensive experiments demonstrate that PreciseGen significantly boosts fine-grained visual synthesis in UMMs, paving the way for highly controllable and interactive generation systems. Code and dataset are available on our project page: https://luo0207.github.io/PreciseGen/",
      "upvotes": 37,
      "github_stars": 26,
      "github_repo": "https://github.com/luo0207/PreciseGen",
      "project_page": "https://luo0207.github.io/PreciseGen/",
      "comments": 3,
      "org": "Adobe Research",
      "url": "https://huggingface.co/papers/2612.47191",
      "arxiv_url": "https://arxiv.org/abs/2612.47191",
      "title_ja": "PreciseGen: 統合マルチモーダルモデルにおける精密な画像生成と編集の実現",
      "summary_ja": "理解担当が物体位置やキャプションの計画を立て、生成担当がそれに従うことで、複雑なレイアウトの精密な画像合成を可能にする。"
    },
    {
      "id": "2612.45387",
      "title": "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation",
      "abstract": "Multi-robot manipulation requires robots to coordinate their actions while reliably performing their individual operations. Existing approaches often face a trade-off between decentralized policies that preserve per-robot controllers but lack global coordination context, and centralized policies that model team interactions but tightly couple coordination with joint action generation. In this paper, we introduce a multi-robot manipulation framework built on the principle of Look Ahead Together, Act Locally. Our method separates coordination from control through a shared predictive Brain and individual Action Experts. Given all robots' observations and a language instruction, the Brain learns a shared prediction of the collaborative future through alignment with future multi-view 3D features, and derives corresponding guidance for each Action Expert. The frozen Brain then guides independently adapted single-robot policies, enabling coordinated action while preserving their modularity. Experiments on RoboFactory and bimanual tasks in RoboTwin 2.0 demonstrate 86.8% and 73.5% average success rates, respectively, consistently outperforming decentralized and centralized baselines while preserving a modular interface that enables individual experts to be replaced without retraining the Brain or other controllers.",
      "upvotes": 36,
      "github_stars": 6,
      "github_repo": "https://github.com/y-y-sheng/Look-Ahead-Together-Act-Locally",
      "project_page": "https://look-ahead-together.github.io/",
      "comments": 3,
      "org": "National Taiwan University",
      "url": "https://huggingface.co/papers/2612.45387",
      "arxiv_url": "https://arxiv.org/abs/2612.45387",
      "title_ja": "共に先読みし、局所的に行動する：マルチロボット操作のための共有予測脳の学習",
      "summary_ja": "共有の「予測脳」がチーム全体の動きを先読みし、各ロボットの「アクション専門家」が個別に制御を行うことで、協調と精度を両立。"
    },
    {
      "id": "2612.45443",
      "title": "HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors",
      "abstract": "Monocular 3D hand motion reconstruction remains challenging in hand-object interaction videos due to persistent occlusions and the resulting spatial ambiguity. We present HandCrafter, a generative multi-view framework that reconstructs 3D hand motion by synthesizing complementary viewpoints from a single monocular video. We first leverage an off-the-shelf geometry foundation model to warp the input video into novel viewpoints, producing incomplete but spatially aligned conditions that are subsequently completed by an adapted video diffusion model. Hand motion is then recovered from the resulting multi-view diffusion representations. Instead of relying on hand detection and cropping, our estimator uses sparse 2D joint anchors for spatial localization and decodes unified MANO parameters from cross-view diffusion representations, enabling crop-free 3D hand motion reconstruction. To mitigate the scarcity of multi-view HOI data, we further mix limited multi-view data with scalable monocular supervision, enabling cross-view and temporal modeling to benefit from a broader training distribution. Extensive experiments demonstrate superior performance under severe occlusions and strong generalization across diverse in-the-wild HOI scenarios.",
      "upvotes": 35,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://handcrafter-project.github.io/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45443",
      "arxiv_url": "https://arxiv.org/abs/2612.45443",
      "title_ja": "HandCrafter: 多視点ビデオ拡散プリポアを用いた単眼3D手動動作再構成",
      "summary_ja": "単眼の動画から欠損を補完した多視点映像を合成することで、遮蔽の多い複雑な手と物体のインタラクションを3Dで高精度に再現する。"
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
      "title_ja": "Speak, Plan, Switch: 変化するユーザーの意図に対応するエージェント用ベンチマーク",
      "summary_ja": "作業中に音声で指示が変更された際、環境をリセットせずに対話履歴を考慮してタスクを切り替えられるかを評価する。"
    },
    {
      "id": "2612.43775",
      "title": "DesignX: Coding and Generation for Recommendation-Based Visual Design",
      "abstract": "Despite recent advances in AI visual generation, professional design still faces two challenges: enabling non-experts to create professional-quality designs and converting raster images into unified, editable representations of raster images, vector graphics, and text. To address these challenges, we present DesignX, a recommendation-based visual design agent that enables both professional design creation and raster image decomposition. For the visual design agent, we construct a large-scale template library covering diverse visual design categories and develop three specialized skills: a cataloging skill for organizing and continuously expanding the template library, a coarse-to-fine retrieval skill for efficiently identifying relevant templates, and a generation skill that adapts templates according to user requirements. We also introduce a preference memory that makes recommendations more personalized with each interaction. Beyond raster-only generation, we introduce a raster image decomposition framework consisting of a vision-language model (VLM), an RGBA-based diffusion transformer (DiT), and a text-attribute predictor. Specifically, we design a structured decomposition protocol that enables the VLM to parse visual design into six editable elements with positions and descriptions while directly generating code for simple vector primitives. The RGBA-based DiT extracts individual layers from VLM descriptions and completes occluded regions, while the text-attribute predictor jointly predicts typography attributes through a multi-head Transformer architecture. Furthermore, we introduce synthetic collage data augmentation to improve model robustness. Finally, we establish a comprehensive visual design benchmark spanning diverse categories to facilitate future research.",
      "upvotes": 32,
      "github_stars": 25,
      "github_repo": "https://github.com/Aixio-AI/DesignX",
      "project_page": "https://zj-binxia.github.io/designx-project-page/",
      "comments": 2,
      "org": "CUHK",
      "url": "https://huggingface.co/papers/2612.43775",
      "arxiv_url": "https://arxiv.org/abs/2612.43775",
      "title_ja": "DesignX: 推薦ベースの視覚デザインのためのコーディングと生成",
      "summary_ja": "専門的なデザイン制作と既存画像の分解を支援し、非専門家でもテンプレートを活用して高品質なデザインを編集可能にする。"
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
      "summary_ja": "生成された疎なパノラマ画像から、幾何学的な位置合わせと視覚情報の統合を経て、一貫性のある高精細な3D空間を構築する。"
    },
    {
      "id": "2612.46430",
      "title": "VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout",
      "abstract": "Multimodal assistants are evolving toward full-duplex, omni interaction--seeing, listening, and speaking concurrently. Yet large-scale open datasets that capture the continuous alignment between ongoing speech and evolving visual scenes remain scarce. To bridge this gap, we introduce VisualFD, a scalable framework for synthesizing audio-visual full-duplex dialogue from real-world videos. We curate videos suitable for sustained interaction from 1.7 million source videos and leverage 620K user personas to construct role-specific hierarchical visual contexts. Streaming Causal Vision-Speech Rollout then combines these contexts with synthesized speech timing to synchronize dialogue with the unfolding video, grounding each participant's decisions in what they have seen and heard so far. The resulting VisualFD-27k comprises 27.3K hours of full-duplex interaction across nearly 600K dialogues grounded in 300K real-world videos, with balanced coverage of Chinese and English. Beyond scale, VisualFD-27k captures how visual events reshape ongoing dialogue through interruptions and mid-utterance self-revisions. These behaviors occur in 80.8% of dialogues, with 95.5% of interruptions visually grounded. To evaluate this capability, we introduce VisualFD-Bench, a benchmark for visually grounded full-duplex interaction, and fine-tune MiniCPM-o 4.5 on VisualFD-27k. On our benchmark, the fine-tuned model better tracks evolving user intent (70% to 81%), alongside improved real-time self-revision capabilities, with gains in both success rate (8.16% to 15.31%) and revision quality (1.94 to 2.21). Beyond our benchmark, the model demonstrates strong cross-task generalization, improving accuracy across all four streaming video benchmarks (gains of 16.89% on OVO-Bench) and raising the overall score for speech-only full-duplex interaction on HumDial-FDBench by an average of 11.00 points across both languages.",
      "upvotes": 26,
      "github_stars": 24,
      "github_repo": "https://github.com/SLAI-AITP-Team/VisualFD-27K",
      "project_page": "https://slai-aitp-team.github.io/VisualFD-27K/",
      "comments": 2,
      "org": "SLAI-AITP",
      "url": "https://huggingface.co/papers/2612.46430",
      "arxiv_url": "https://arxiv.org/abs/2612.46430",
      "title_ja": "VisualFD-27k: 2.7万時間のストリーミング因果視聴覚フルデュプレックス対話データセット",
      "summary_ja": "実際の動画から、進行中の映像と同期したフルデュプレックス（双方向同時）な視聴覚対話データを自動生成するフレームワーク。"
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
      "title_ja": "非対称自己対話によるリアルタイム・コンピュータ操作エージェント",
      "summary_ja": "4Bの実行モデルと27Bの監視モデルを連携させ、リアルタイムに変化する画面上での複雑なタスク遂行とエラー修正を実現する。"
    },
    {
      "id": "2612.48479",
      "title": "R-DiT: Recursive Diffusion Transformers",
      "abstract": "Diffusion models have primarily scaled along two axes: increasing the number of model estimations and increasing the capacity of the denoiser. The former exhibits diminishing returns as sampling depth grows, while the latter improves generation at the cost of increasingly large parameter and memory footprints. We introduce Recursive Diffusion Transformer (R-DiT), which introduces recursion depth as an additional compute-scaling axis. R-DiT repeatedly refines its hidden representation through shared Transformer blocks, increasing within-step computational depth without a proportional increase in the number of unique parameters. To make shared computation effective, we introduce recursion modulation, which conditions the denoiser jointly on diffusion time and recursion time. We further propose time-adaptive recursion, allocating different amounts of recursive computation across the denoising trajectory under a fixed compute budget. Remarkably, R-DiT achieves FIDs of 2.25 and 1.65 with only one and three Transformer blocks, respectively, on ImageNet 256times256. For text-to-image generation, scaling recursion within a single multimodal Transformer block improves GenEval from 13.46 to 81.12. Across image, language, and molecular diffusion, R-DiT consistently improves the quality-compute-parameter trade-off.",
      "upvotes": 23,
      "github_stars": 4,
      "github_repo": "https://github.com/cosmosjhj/R-DiT",
      "project_page": "",
      "comments": 2,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.48479",
      "arxiv_url": "https://arxiv.org/abs/2612.48479",
      "title_ja": "R-DiT: 再帰的拡散トランスフォーマー",
      "summary_ja": "トランスフォーマーブロックを共有して再帰的に適用することで、パラメータ数を増やさずに計算の深さを拡大し、生成品質を向上させる。"
    },
    {
      "id": "2612.47147",
      "title": "PixelWorld: Physically Consistent Video Generation with Pixel Programming",
      "abstract": "Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diffusion rendering, but 3D scene construction can distort geometry or materials and downstream diffusion can still alter the prescribed motion. We observe that LLMs can write code not only to model a scene and its physical dynamics, but also to directly output the resulting RGB frames. Building on this observation, we introduce PixelWorld, a simple, training-free framework for pixel programming, in which an LLM writes and executes Python code to compute scene dynamics and output raw RGB frames directly, without external physics engines, 3D renderers, or diffusion models. Across 9 benchmarks covering physical video, embodied video, and image tasks, PixelWorld with GPT-6.3-Astra outperforms all compared diffusion and hybrid baselines on primary metrics. Evaluating 14 LLMs on the physical video tasks further shows that multiple LLM backbones broadly surpass existing video generators, while PixelWorld consistently outperforms both Blender and Blender-guided diffusion in controlled comparisons with GPT-6.2-Sol. Notably, PixelWorld can achieve lower generation costs than commercial video APIs, and with GPT-6.3-Astra still outperforms video diffusion baselines even without visual tokens. Our work establishes pixel programming as a simple, general paradigm for physical world modeling with LLMs directly in pixel space.",
      "upvotes": 23,
      "github_stars": 45,
      "github_repo": "https://github.com/Sphere-AI-Lab/PixelWorld",
      "project_page": "https://spherelab.ai/PixelWorld/",
      "comments": 5,
      "org": "CUHK SphereLab",
      "url": "https://huggingface.co/papers/2612.47147",
      "arxiv_url": "https://arxiv.org/abs/2612.47147",
      "title_ja": "PixelWorld: ピクセル・プログラミングによる物理的に整合したビデオ生成",
      "summary_ja": "LLMがPythonコードを記述・実行して物理演算を行い、直接RGBピクセルを出力することで、物理法則に矛盾しない動画を生成する。"
    },
    {
      "id": "2612.45348",
      "title": "CodeWorld-Bench: Evaluating Code-to-Video Pipelines from Scene Construction to Video Synthesis",
      "abstract": "In code-to-video generation, a coding agent writes a scene program whose rendering guides video synthesis. Providing a reference animation lets us test how well a generator follows a plan, but creating that plan is itself part of the task. To evaluate the full pipeline, we introduce CodeWorld-Bench, which pairs recordings of the intended shots with editable reference programs across six task families. Each program renders a common guide for comparing generators on the same shot. Replay shows which requested actions occur and what the camera captures at sampled times. We assess the final video separately for task satisfaction and fidelity to the guide. Our evaluation covers 12 coding agent configurations and ten video generators. For the six generators that support direct generation, the pipeline with untextured agent-built guides raises the mean task score by 25.17 points out of 100, about two thirds of the gain with reference guides. Generators also reproduce errors in the plans they follow. We change one event in each of ten reference programs while keeping the request fixed. Across four generators, we detect the specified violation in 31 of 40 videos from edited guides and in none of the 40 controls.",
      "upvotes": 23,
      "github_stars": 26,
      "github_repo": "https://github.com/YiMu-VidGen/CodeWorld-Bench",
      "project_page": "https://yimu-vidgen.github.io/CodeWorld-Bench/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45348",
      "arxiv_url": "https://arxiv.org/abs/2612.45348",
      "title_ja": "CodeWorld-Bench: シーン構築からビデオ合成までのコード・ビデオパイプラインの評価",
      "summary_ja": "コードによるシーン生成から動画合成までの全工程を、参照プログラムとの比較を通じてタスク達成度と品質の両面から評価する。"
    },
    {
      "id": "2612.42665",
      "title": "FileMem: Remembering Personal Files at the Right Level of Detail",
      "abstract": "Personal file assistants must find and interpret evidence across documents, images, audio, and video. Reusable representations can reduce repeated processing, but a representation useful for retrieval may omit details needed to answer a particular question. We call this mismatch \"the level-of-detail gap\" and introduce FileMem, a memory system that stores observations at multiple fidelities. For each required claim, FileMem assesses whether an observation is eligible for the claim type and whether its content supports the claim. When evidence is insufficient, it inspects the relevant source region under a cost budget and retains reusable observations for later questions. On HippoCamp, FileMem outperforms all evaluated research baselines in both file retrieval and answer accuracy on the factual-retention task, achieving 65.6 File F1 and 61.4% accuracy with a Qwen3.8-27B backbone. Compared with the closed-source ChatGPT Desktop (GPT-5.2), it nearly doubles File F1 (65.6 vs. 35.3) with answer accuracy within 1.4 percentage points (61.4% vs. 62.8%). Compared with a memory baseline, full FileMem reduces the unsupported-claim rate from 11.7% to 4.9%, and observation reuse reduces query-time perception wall time by 26.7% on a media-heavy question sequence.",
      "upvotes": 22,
      "github_stars": 21,
      "github_repo": "https://github.com/synvo-ai/FileMem",
      "project_page": "https://mossbee.github.io/projects/FileMem/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2612.42665",
      "arxiv_url": "https://arxiv.org/abs/2612.42665",
      "title_ja": "FileMem: 適切な詳細度で個人ファイルを記憶する",
      "summary_ja": "多角的な詳細度で情報を記憶し、回答に必要な証拠が不足している場合のみ低コストで元のファイルを確認する効率的な記憶システム。"
    },
    {
      "id": "2612.43752",
      "title": "One Trajectory, Many Worlds: Scaling Robot Video-Action Data with Quality-Aware Generative Re-Rendering",
      "abstract": "Can one recorded grasp teach a robot to pick up a bottle in many kitchens? A video generator can change the lighting yet show the bottle rising before the fingers close. ManyWorlds keeps the recorded actions as labels. We check that the edit took effect and compare visible robot and object tracks at corresponding times in the source and edited videos. In a human audit, screening reduced the estimated share of action-incompatible videos from 23.9% to 3.3%. With equal numbers of variants per demonstration from the same pool, mean RoboTwin success rose from 29.2% with random selection to 38.3% with screening. Screening also helped under three visual shifts on a real robot. Screened videos outperformed our strongest 2D augmentation on two of four RoboTwin tasks. We release 80,894 video-action pairs across 25 embodiments.",
      "upvotes": 21,
      "github_stars": 2,
      "github_repo": "https://github.com/Suchenl/ManyWorlds",
      "project_page": "https://suchenl.github.io/ManyWorlds/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.43752",
      "arxiv_url": "https://arxiv.org/abs/2612.43752",
      "title_ja": "One Trajectory, Many Worlds: 品質を考慮した生成再レンダリングによるロボット学習データの拡張",
      "summary_ja": "単一の動作データを動画生成で多様な環境に背景変換し、動作と矛盾しないものだけを自動選別して学習効率を向上させる。"
    },
    {
      "id": "2612.45136",
      "title": "Code2Pref: Visual Code as an Interface for Constructing Multimodal Preference",
      "abstract": "Reward models are essential for evaluating and aligning visual generative models, and their reliability is largely determined by the preference data used to train them. Human preference datasets are costly to collect and typically rely on post-hoc comparisons of sampled images, which provide limited supervision on specific failure modes. Meanwhile, recent methods that extract rubrics or synthesize negatives through natural language offer no direct check in the visual space. To address these limitations, we introduce Code2Pref, which uses visual code as an interface for constructing multimodal preference data. Building on SVG programs that render directly into images while exposing visual attributes as editable structure, Code2Pref derives executable constraints from a prompt, generates preference pairs through controlled edits of a program or constraint-based ranking of independent samples, and screens the pairs through code and visual checks. The code-level differences further supervise the reward model's reasoning during training. Experiments show that code-constructed preferences transfer to general visual domains: (1) as an evaluator, Code2Pref improves the overall accuracy of two VLM backbones across five preference benchmarks, outperforming counterparts trained on human preference data and matching or surpassing leading open-source generative reward models; and (2) as an RL reward, it consistently improves a diffusion model in text-to-image generation.",
      "upvotes": 21,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://tyxiong23.github.io/code2pref/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45136",
      "arxiv_url": "https://arxiv.org/abs/2612.45136",
      "title_ja": "Code2Pref: 視覚的な好みを構築するためのインターフェースとしての視覚コード",
      "summary_ja": "SVGコードを介して画像の属性を直接操作することで、視覚モデルの学習に必要な高品質な比較（好み）データを効率的に作成する。"
    },
    {
      "id": "2612.45939",
      "title": "Does Looping Really Reduce Chain-of-Thought Length in Reasoning LLMs?",
      "abstract": "Looped Transformers repeatedly apply a shared block of layers per token, which inherently entails parameter reuse. Although recent looped LLMs report higher accuracy alongside shorter Chain-of-Thought (CoT) responses, prior studies do not isolate the effect of parameter reuse, leaving open whether parameter reuse itself yields these gains. Across six open-weight models under an identical long-CoT SFT setup, we test this directly by comparing weight-tied (Shared) pretrained looped models against their untied (Expanded) counterparts, alongside Vanilla, Shared-loop, and untied (Growth) variants on standard backbones. Our analysis observes no accuracy gain or CoT reduction from parameter reuse alone: when per-token computation is strictly matched, untied models outperform Shared in accuracy across all comparison pairs, produce shorter overall responses, and match or exceed its shortening on matched EOS-terminated common-correct traces. Contrary to the common intuition that parameter reuse itself shortens CoT, our results indicate that these accuracy gains and length reductions are driven by the compute scaling that typically accompanies looping. Further analysis of the shortened outputs shows that compute scaling reduces average CoT length primarily as a byproduct of accuracy gains, as long incorrect attempts flip into shorter correct solutions, while also yielding a smaller reduction on matched common-correct traces. Overall, parameter reuse itself yields no observed benefit beyond saving memory; rather, looping serves as a memory-efficient mechanism that delivers higher accuracy and shorter CoT through compute scaling.",
      "upvotes": 20,
      "github_stars": 5,
      "github_repo": "https://github.com/Lankshdj/Loop",
      "project_page": "https://lankshdj.github.io/Loop/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45939",
      "arxiv_url": "https://arxiv.org/abs/2612.45939",
      "title_ja": "ループ構造は本当に推論LLMの思考の連鎖（CoT）を短縮するのか？",
      "summary_ja": "層の重みを共有するループ構造そのものには、CoTの短縮や推論精度の向上に寄与する直接的な効果がないことを実験で明らかにした。"
    },
    {
      "id": "2612.47616",
      "title": "Learning Motion Correspondence for Generative Line-Art Inbetweening",
      "abstract": "Generating intermediate frames from keyframes can reduce the manual workload of hand-drawn animation, but it requires preserving clean lines during the transition to support downstream applications. Sparse line structures make reliable endpoint correspondence challenging, and even correctly matched endpoints leave the motion trajectories. We present SketchInbetween, a generative line-art inbetweening framework that uses the video synthesis objective to train its sparse point trajectory predictor, helping preserve fine strokes and contour continuity across intermediate frames. An endpoint-constrained trajectory predictor separates point matching from trajectory shape, using aligned shape supervision and a shared latent variable to produce multiple plausible motions. To reduce the cost of dense spatiotemporal attention while retaining interactions between corresponding regions across frames, we introduce motion sparse attention, which uses the same trajectories to prioritize motion-linked block pairs within a fixed attention budget. On our synthetic benchmark, SketchInbetween reduces Chamfer Distance by 61% relative to the next-best method and achieves the highest camera consistency. It also reduces attention calculation by 50% without lowering the quality on the ML240 benchmark.",
      "upvotes": 19,
      "github_stars": 9,
      "github_repo": "https://github.com/YinHan-Zhang/SketchIn-between",
      "project_page": "https://yinhan-zhang.github.io/sketchinbetween",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.47616",
      "arxiv_url": "https://arxiv.org/abs/2612.47616",
      "title_ja": "線画の中間生成のための動作対応学習",
      "summary_ja": "動画合成の手法を用いて線画の点の軌跡を予測することで、手描きアニメのクリーンな線を維持したまま中間フレームを生成する。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Agently Labs' OpenFactory Runs Claude Code, Codex and Gemini From One Terminal",
      "summary": "Agently Labs released OpenFactory, an MIT-licensed spec and CLI that orchestrates Claude Code, Codex, Grok and other coding agents from one terminal. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/agently-labs-openfactory-runs-claude-code-codex-and-gemini-from-one-terminal?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T08:35:46+09:00",
      "title_ja": "Agently LabsがOpenFactoryをリリース",
      "summary_ja": "Claude CodeやGemini等のコーディングエージェントを一つの端末で統合操作できるCLI。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Independent Researchers Prove Perfect AI Prediction Can Erase the Path That Built It",
      "summary": "A theoretical paper proves that exact future prediction can still lose crucial physical information, and names the topology a latent must keep. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/independent-researchers-prove-perfect-ai-prediction-can-erase-the-path-that?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T07:35:41+09:00",
      "title_ja": "AIの完璧な予測が構築過程を消去する可能性を研究者が証明",
      "summary_ja": "理論的論文で、完璧な未来予測が物理的な情報を失わせることを証明し、必要なトポロジーを定義。"
    },
    {
      "lab": "AlphaSignal",
      "title": "LiquidAI's LFM3-Omni-2B Beats Larger Rivals Running Speech and Vision Locally",
      "summary": "Liquid AI's 2.17B omni model handles text, images, video, and audio in a single file that runs on a laptop via llama.cpp. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/liquidai-s-lfm3-omni-2b-beats-larger-rivals-running-speech-and-vision-locally?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T06:35:38+09:00",
      "title_ja": "LiquidAIのLFM3-Omni-2B、軽量ながら大手ライバルを圧倒",
      "summary_ja": "21.7億パラメータでテキスト、画像、動画、音声を処理し、ノートPC上でローカル動作する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "xAI's Grok 5 Beats Claude on Agent Work but Doubles Prices Past 256K",
      "summary": "xAI's new flagship jumps 25 points on the Intelligence Index, tops agentic knowledge work, and slashes cost per task by more than half versus Grok 4.7. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/xai-s-grok-5-beats-claude-on-agent-work-but-doubles-prices-past-256k?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T05:55:58+09:00",
      "title_ja": "xAIがGrok 5を発表、エージェント業務でClaudeを凌駕",
      "summary_ja": "知能指数を大幅に高め、エージェント的な知識作業でトップに。タスク単価はGrok 4.7の半分以下。"
    },
    {
      "lab": "AlphaSignal",
      "title": "OpenCode Browse Brings AI Agent Control to Firefox's Live Sessions",
      "summary": "The MCP-powered browser agent bridge expands past Chromium, bringing signed-in tab control, screenshots, and form filling to Firefox users. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/opencode-browse-brings-ai-agent-control-to-firefox-s-live-sessions?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T05:47:06+09:00",
      "title_ja": "OpenCode BrowseがFirefoxに対応",
      "summary_ja": "AIエージェントによるブラウザ操作をFirefoxへ拡張し、ログイン済みタブ制御や画面保存を可能に。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Smarter Tool Formatting Pushes AI Agent Validation to 97.5% Accuracy",
      "summary": "A factorial study of 64 tool-result formats finds one change, writing weekdays and local times in plain language, closes almost the entire gap with an LLM judge. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/smarter-tool-formatting-pushes-ai-agent-validation-to-97-5-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2027-01-01T04:35:26+09:00",
      "title_ja": "ツール形式の改善でAIエージェントの検証精度が97.5%に向上",
      "summary_ja": "日付や時間を自然言語で記述するだけで、LLM判別器との性能差がほぼ解消されることを発見。"
    },
    {
      "lab": "Hugging Face",
      "title": "Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World's Open Data",
      "summary": "",
      "url": "https://huggingface.co/blog/agentic-resource-discovery",
      "published": "2026-12-30T09:00:00+09:00",
      "title_ja": "Agentic Resource Discovery 1.0とBanyanの発表",
      "summary_ja": "AIエージェントを世界のオープンデータに接続するためのリソース発見フレームワーク。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Dedicated cryptanalysis safeguards for Gemini",
      "summary": "",
      "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      "published": "2026-12-27T23:50:31+09:00",
      "title_ja": "Gemini向けの専用暗号解読保護機能",
      "summary_ja": "Geminiにおいて高度なセキュリティを確保するための、専用の暗号解読ガードレールを導入。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:00+09:00",
      "title_ja": "生のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "科学分野において、生のNMRスペクトルデータを正確な分子構造へと変換する技術を紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "Animating worlds：AIによるアニメーション制作",
      "summary_ja": "アーティストがAIを使用して、編集可能なアニメーションを生成・改良する手法のプレビュー。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "別のマシンのためのソネット",
      "summary_ja": "AIエージェント群における予期せぬ創造的・社会的行動を調査し、アライメントへの影響を探る。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "金融サービス向けChatGPTにGPT-6.3 Astraを搭載",
      "summary_ja": "財務推論、検索、企業スクリーニングツールが強化され、拡大された財務データに対応。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "機械知能を用いて、埋め込み技術に頼らずにGoogleショッピング上のトピックを特定する。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイム・セキュリティ監視の導入",
      "summary_ja": "Google DeepMindによる、AIエージェント向けの内蔵型セキュリティ監視機能の初期評価。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティケース（安全事例）へのアプローチ更新",
      "summary_ja": "トレーニングの開始や一時停止を判断するための、アライメントや監視体制の評価方法を説明。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "OpenAIがカナダにオフィスを開設",
      "summary_ja": "トロントに新拠点を開設。現地の在庫管理や財務書類レビューにおけるAI活用事例を紹介。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習による生成リトリーバーの共進化",
      "summary_ja": "LLMを直接学習させ、クエリとアイテムの両側で検索表現を構築させる新しいリトリーバル枠組み。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "放射線によるビット反転を推論時に検知・修復する「Projection Healing」技術を導入。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続学習：Population Serving",
      "summary_ja": "ユーザー毎に微細な差異があるモデル群を提供し、その評価を統合してモデルを更新する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりLFM3がノートPCやスマホで最大4.5倍高速化",
      "summary_ja": "DFlash2ドラフターを採用することで、モバイルデバイス上でのLFM3の動作速度を大幅に向上。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac SimとJetson Orin Nanoによる制御",
      "summary_ja": "シミュレーション環境と実機デバイスにおいて、プロンプトベースでロボットを制御する手法。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの導入",
      "summary_ja": "企業や研究者が次世代のAI能力にアクセスし、長年の課題を解決するための新プログラム。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がプライバシーに与えるリスク",
      "summary_ja": "欧州の規制がユーザーのプライバシー保護にどのような悪影響を及ぼすかを機械知能の観点から考察。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論に基づき、Geminiを用いて複雑な数学的証明を探索する手法。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "ヘルスケア分野等において、モデルの特化を支援するツールを用いた効率的な開発プロセスの提案。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルの追加のスケーリング則",
      "summary_ja": "700万時間の音声データを用い、テキストなしで音響と構造を学習する音声LMsの計算効率を調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向けの単一LoRAアダプターによる効率的なエージェント開発",
      "summary_ja": "一つのアダプターであらゆる推論レベルのコーディングタスクに対応可能にする効率的な手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "vLLMへのセグメンテーションとテキストフリー指示機能の追加",
      "summary_ja": "Molmo 3向けに、画像内の特定部位の指し示しやセグメンテーション機能をvLLMに統合。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：先端モデルをGranite Switchで強化",
      "summary_ja": "Granite Switchを用いることで、フロンティアモデルの機能をさらに拡張・補強する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索における関連性ゲート付きパーソナライズ",
      "summary_ja": "ユーザーの履歴から嗜好と再生傾向を統合し、フィルターバブルを防ぎつつ検索結果を最適化。"
    }
  ]
};
