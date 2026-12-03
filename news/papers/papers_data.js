window.papersData = {
  "updated_at": "2026-12-04 05:35 JST",
  "arxiv": [
    {
      "id": "2612.02821",
      "title": "DR Tulu 2: Scaling Simulated Environments for Deep Research Agents",
      "url": "https://arxiv.org/abs/2612.02821",
      "pdf": "https://arxiv.org/pdf/2612.02821",
      "authors": [
        "Zijian Chen",
        "Gon\\c{c}alo Faria",
        "Jingming Zhuo",
        "Rulin Shao",
        "Shashank Gupta",
        "Dongfu Jiang"
      ],
      "categories": [
        "cs.CL",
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
        "new",
        "sota"
      ],
      "star_quote": "sets a new state of the art among open Deep Research agents on 9 of 10 diverse benchmarks",
      "signals": [],
      "headline": "DR-Anything：計算リソースを抑えつつDeep Researchエージェントをシミュレーション訓練する手法",
      "what": "Deep Researchエージェントの強化学習を効率化するため、ドキュメント集合から検索タスクと検証器を自動生成するフレームワークです。ローカル検索コーパスを活用することで、コストの高いWeb検索API呼び出しをシミュレーション環境に置き換えます。",
      "enables": "検索の待機時間を233倍短縮し、API費用なしで高いトレーニングスループットを実現しました。4BパラメータのDR-Tulu2-4Bは、10個のベンチマーク中9個でオープンモデルの最高性能を更新し、100倍の規模の汎用モデルに匹敵する性能を示しています。",
      "why_it_matters": "従来は高コストかつ低速だったDeep Research分野の強化学習を、現実的な計算リソースでスケール可能にした点が画期的です。",
      "tags": [
        "LLM",
        "強化学習",
        "エージェント"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.01280",
      "title": "Accelerating Dynamical Systems Simulation via Modified-Equation-Aware Learning",
      "url": "https://arxiv.org/abs/2612.01280",
      "pdf": "https://arxiv.org/pdf/2612.01280",
      "authors": [
        "Haotian Jiang",
        "Yue Guo",
        "Aiqing Zhu",
        "Qianxiao Li"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "49 pages, 21 figures, 16 tables. Code: https://fhat.dev/methods/processed-dkd-meal/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "MEAL trains the vector field so that the modified equation of the chosen integrator, rather than the field itself, matches the target dynamics",
      "signals": [],
      "headline": "修正方程式を考慮した学習により動力学シミュレーションの推論速度を向上させる手法「MEAL」",
      "what": "後方誤差解析を用い、数値積分器の誤差をあらかじめ学習時に考慮してベクトル場を学習するフレームワークです。推論時に低次の積分器を用いても、高次の積分器と同等の精度を維持できるように設計されています。",
      "enables": "分子動力学において、従来のLeapfrog積分に比べ、同等の精度で最大6.8倍の高速化を達成しました。また、ルンゲ＝クッタ法を用いた二重井戸系では、長時間誤差を約200分の1に削減しています。",
      "why_it_matters": "学習済みモデルのシミュレーションにおける離散化誤差の問題を、推論時の計算コストを増やすことなく解決できる点が重要です。",
      "tags": [
        "シミュレーション",
        "機械学習物理",
        "分子動力学"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.03907",
      "title": "Recurloop Transformer: Superposition Across Depth and Tokens",
      "url": "https://arxiv.org/abs/2612.03907",
      "pdf": "https://arxiv.org/pdf/2612.03907",
      "authors": [
        "Wenjun Feng",
        "Yifei Shen",
        "Hao Liu",
        "Jinbo Sun",
        "Haoxiang Guan",
        "Guang Liang"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "introduce the Recurloop Transformer, combining gated RMS-rescaled feedback, asymmetric two-stream multiplexing, and a periodic multi-pass schedule",
      "signals": [],
      "headline": "Recurloop Transformer：深さとトークン間の重み共有により学習効率と演算性能を両立",
      "what": "モデルの垂直方向（レイヤー）と水平方向（トークン間）の両方で重みを再利用するSuperposition構造を持つTransformerです。ゲート付きRMSリスケーリングや2ストリーム構成を導入し、トークンの正体と履歴情報の融合を最適化しています。",
      "enables": "固定パラメータ数と演算量において、標準的なTransformerに対して最大2.39倍の演算効率と1.85倍の学習速度向上を達成しました。1.3BモデルでQwen3.5-2B-Baseを上回る性能を示しています。",
      "why_it_matters": "パラメータ数を増やさずに、計算グラフの工夫だけでモデルの表現能力と推論能力（特にコード実行やエンティティ追跡）を向上させる実用的な道筋を示しました。",
      "tags": [
        "LLM",
        "Transformer",
        "計算効率"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02036",
      "title": "SealKV: Accurate Low-Bit KV Compression for Faster LLM Inference",
      "url": "https://arxiv.org/abs/2612.02036",
      "pdf": "https://arxiv.org/pdf/2612.02036",
      "authors": [
        "Lijie Yang",
        "Tri Dao",
        "Ravi Netravali",
        "Rajarshi Saha",
        "Muhammed Fatih Bal{\\i}n"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "29 pages, 14 figures, 23 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SealKV is effectively lossless at three bits and above and state-of-the-art at two, where it shrinks KV cache memory by 6.6x",
      "signals": [],
      "headline": "Trellis暗号量子化を用いた高速・高精度なKVキャッシュ圧縮「SealKV」",
      "what": "KVキャッシュを「封印されたブロック」単位で量子化する、Trellis-coded Quantizationを応用した圧縮手法です。ブロックごとに共通のオフセットを引くことで回転だけでは取り除けない誤差を削減し、レジスタ内で直接値を再構成する専用カーネルを実装しています。",
      "enables": "Qwen3-14Bにおいて、3ビット設定でほぼ無損失、2ビット設定でKVキャッシュを6.6倍圧縮しつつ精度低下を0.37ポイントに抑えました。vLLM統合により、64Kコンテキストでのデコードスループットを2.81〜3.44倍に向上させました。",
      "why_it_matters": "精度、メモリ節約、推論速度の3点を同時に満たすKV圧縮手法であり、大規模モデルの効率的なサービングに直接貢献します。",
      "tags": [
        "LLM推論",
        "量子化",
        "KVキャッシュ"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02353",
      "title": "Autonomous formalisation of finite-dimensional quantum mechanics grounded in axiomatic foundations",
      "url": "https://arxiv.org/abs/2612.02353",
      "pdf": "https://arxiv.org/pdf/2612.02353",
      "authors": [
        "Weichen Winston Yin",
        "Jacob M. Taylor",
        "Dirk R. Englund",
        "Frank H. L. Koppens"
      ],
      "categories": [
        "quant-ph",
        "cs.AI",
        "cs.LO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 5 figures, 1 Extended Data table",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "the first fully autonomous, textbook-scale autoformalisation of a field of physics, and the first physics library with a formally enforced postulate layer",
      "signals": [],
      "headline": "量子力学の教科書を自律的に数式化・検証するAIエージェントシステム",
      "what": "量子力学の公理に基づき、Lean 4による数式化ライブラリを自律的に構築するエージェントシステムです。ライブ知識グラフを通じて複数のエージェントを調整し、教科書の記述から物理的概念を抽出し、論理的な整合性をチェックしながら実装・修正を行います。",
      "enables": "Nielsen & Chuangの教科書から505項目を自動フォーマライズし、同時に本に含まれていた24個の誤りを特定・修正しました。構築されたライブラリは、さらに最新の論文3本や著名な28の定理の検証にも活用されています。",
      "why_it_matters": "物理学の全分野を自律的に機械検証可能な形式に変換する先駆けであり、AIによる物理研究の信頼性を根本から保証する基盤となります。",
      "tags": [
        "AIエージェント",
        "自動証明",
        "量子力学"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01127",
      "title": "GCP: A Safety-Aware, Payment-Agnostic Commerce Protocol for Automotive and Mobility Agents",
      "url": "https://arxiv.org/abs/2612.01127",
      "pdf": "https://arxiv.org/pdf/2612.01127",
      "authors": [
        "Jipu Su"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "19 pages, 12 tables, 5 figures",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "GCP adds four things that general protocols lack: (i) vehicle context and safety gates as first-class objects",
      "signals": [],
      "headline": "自動車・モビリティエージェント向けの安全重視型商取引プロトコル「GCP 1.0」",
      "what": "車両コンテキスト、安全性ゲート、権限委譲、支払い不可知なインテント層を備えたオープンな商取引プロトコルです。Poppy IDなど既存プロトコルとの互換性を持ち、例外処理と回復モデルが組み込まれています。",
      "enables": "タスク成功率を従来の69.4%から92.2%へ向上させ、誤購入率を30.6%から7.8%へ低減しました。運転中の安全でない購入試行を47.9%から0%に削減しつつ、人間による承認の手間を70%カットすることに成功しました。",
      "why_it_matters": "一般的なエージェント向け決済プロトコルでは対応できなかった、車両適合性の確認や安全規制への準拠をプロトコルレベルで保証可能にします。",
      "tags": [
        "AIエージェント",
        "自動運転",
        "プロトコル"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.00550",
      "title": "Native Compressed Attention: Trainable Attention with Non-Uniform KV Compression",
      "url": "https://arxiv.org/abs/2612.00550",
      "pdf": "https://arxiv.org/pdf/2612.00550",
      "authors": [
        "Yaosheng Fu"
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
        "new",
        "sota"
      ],
      "star_quote": "NCA achieves scores comparable to the uncompressed model at 4-8x compression",
      "signals": [],
      "headline": "既存モデルを効率的なKV圧縮に適応させる「Native Compressed Attention」",
      "what": "既存の事前学習済みモデルを、短時間のファインチューニングでチャンク単位のKVキャッシュ圧縮に対応させる手法です。トークンとヘッドの両面で重要度に応じた非一様な圧縮（アンカーの保持と要約）を行います。",
      "enables": "Qwen3.5-4Bなどのモデルにおいて、4〜8倍の圧縮率で非圧縮モデルと同等のスコアを達成しました。4倍圧縮時には、静的バッチ処理において最大3.5倍のスループット向上を記録しています。",
      "why_it_matters": "モデルをゼロから再学習することなく、既存のアセットを活かしながらエージェント業務に不可欠な長いコンテキストの処理効率を大幅に高められます。",
      "tags": [
        "LLM推論",
        "KVキャッシュ",
        "アテンション"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.00757",
      "title": "FLINT: Finite-Time Heat-Flow Integration for Nonconvex Trajectory Optimization",
      "url": "https://arxiv.org/abs/2612.00757",
      "pdf": "https://arxiv.org/pdf/2612.00757",
      "authors": [
        "Ram Vasudevan",
        "Ryan Tsai",
        "Seth Isaacson",
        "Cesar E. Ramos Chuquiure"
      ],
      "categories": [
        "cs.RO",
        "cs.SY",
        "eess.SY",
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
        "new",
        "sota"
      ],
      "star_quote": "computes constrained trajectories in tens of milliseconds, between one and four orders of magnitude faster",
      "signals": [],
      "headline": "ミリ秒単位で複雑な制約付き軌道を生成する最適化手法「FLINT」",
      "what": "アフィン幾何学的熱流（Affine Geometric Heat Flow）という偏微分方程式に基づき、ロボットの動作軌道を生成する手法です。適応的ステップ数値シミュレーションと拡張ラグランジュ法を組み合わせ、衝突や接触の制約を高速に解きます。",
      "enables": "7軸アームや22軸ヒューマノイドの軌道計算を数十ミリ秒で完了し、既存の軌道最適化手法よりも1〜4桁高速であることを示しました。",
      "why_it_matters": "計算の劇的な高速化により、動的な環境変化に応じたリアルタイムの再計画や、学習ループ内での軌道生成が可能になります。",
      "tags": [
        "ロボティクス",
        "軌道最適化",
        "リアルタイム制御"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.00782",
      "title": "MolGPF: A Periodic-Table-Wide Generative Pre-trained Flow Model for 3D Molecules",
      "url": "https://arxiv.org/abs/2612.00782",
      "pdf": "https://arxiv.org/pdf/2612.00782",
      "authors": [
        "Shangqian Chen",
        "Guojiang Zhao",
        "Jiawen Wang",
        "Jiankun Wang",
        "Hongshuai Wang",
        "Zhifeng Gao"
      ],
      "categories": [
        "cs.AI",
        "physics.chem-ph",
        "q-bio.BM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 5 figures, 7 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "continuous-discrete flow model spanning all 118 periodic-table elements",
      "signals": [],
      "headline": "周期表の全118元素を網羅する3D分子生成フローモデル「MolGPF」",
      "what": "有機分子だけでなく遷移金属錯体までを含む、全元素・電荷状態・結合クラスをカバーするSE(3)等変フローモデルです。486万個の配座異性体データで事前学習され、RustとWebGPUを用いた高速なクライアントサイド推論にも対応しています。",
      "enables": "QM9ベンチマークで既存の拡散モデルベースの手法を全ての物性予測で上回り、特に有機金属錯体の接続性において39.3倍の改善を達成しました。計算量も既存手法より12〜24倍低減しています。",
      "why_it_matters": "特定の元素群に限定されない汎用的な3D分子生成基盤を提供し、材料科学や創薬の広範なタスクに対応可能にします。",
      "tags": [
        "分子生成",
        "フローモデル",
        "化学AI"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01466",
      "title": "ScaleSR: Tiling-Free 4K Super-Resolution via Scale-Aligned One-Step Pixel Diffusion",
      "url": "https://arxiv.org/abs/2612.01466",
      "pdf": "https://arxiv.org/pdf/2612.01466",
      "authors": [
        "Jiangang Wang",
        "Wenqi Ren",
        "Yuning Cui",
        "Shangquan Sun",
        "Xiaochun Cao"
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
        "new",
        "sota"
      ],
      "star_quote": "restores a 4096x4096 image 3.8x faster than one-step VOSR.",
      "signals": [],
      "headline": "タイル分割なしで4K超解像を実現する拡散トランスフォーマー「ScaleSR」",
      "what": "学習と推論のスケール不一致を解消し、4K画像を一括処理する1ステップ拡散モデルです。局所的な自己アテンション（Scale Localized Restoration）や、オーバーラップする領域の一貫性を保つ学習手法（Inter View Prediction Matching）を導入しています。",
      "enables": "4096x4096pxの画像を、従来のタイルベース手法より3.8倍高速に処理可能です。512x512の小さなパッチでの訓練のみで、10,000pxを超える超巨大画像の高画質な復元を一括で行うことができます。",
      "why_it_matters": "計算コストやタイル境界の不自然さといった課題を解決し、実用的な速度で高品質な超解像処理を実現します。",
      "tags": [
        "超解像",
        "拡散モデル",
        "画像処理"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02981",
      "title": "ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language Navigation and Mobile Manipulation",
      "url": "https://arxiv.org/abs/2612.02981",
      "pdf": "https://arxiv.org/pdf/2612.02981",
      "authors": [
        "Aathman Tharmasanthiran",
        "Robin M. A. Eshraghi",
        "Jayanth Srinivasa",
        "Akshay Jajoo",
        "Upinder Kaur"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "9 pages, 4 figures, 5 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "present ANCHOR, a verify-before-commit executive harness in which stateless, interchangeable vision-language model (VLM) planners act exclusively through typed semantic primitives.",
      "signals": [],
      "headline": "ANCHOR：ゼロショットでのロボット制御とナビゲーションを実現する実行時ハーネス",
      "what": "VLMプランナーが低レベルの制御や状態把握を直接行うのではなく、型定義されたセマンティック・プリミティブを介して操作を行う実行時ハーネスです。幾何学的アダプターを用いて2D画像から3Dメトリック目標を生成し、動作実行前に視覚的なゲートで検証を行います。",
      "enables": "デモンストレーションなしのゼロショット環境において、R2R-CEナビゲーションの成功率を48.0%から63.0%へ向上させました。また、5つの家庭内タスクでの平均完了スコアを26.6%から67.3%へと大きく改善しています。",
      "why_it_matters": "高レベルな推論と低レベルな制御を分離し、検証プロセスを導入することで、モデルの入れ替えが容易で信頼性の高いロボット自律性を実現しています。",
      "tags": [
        "ロボティクス",
        "VLM",
        "自律制御"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.03002",
      "title": "UnCommit: Unlearning Overcommitment to Reduce Hallucinations in Large Language Models",
      "url": "https://arxiv.org/abs/2612.03002",
      "pdf": "https://arxiv.org/pdf/2612.03002",
      "authors": [
        "Vy Nguyen",
        "Ziqi Xu",
        "Jeffrey Chan",
        "Estrid He",
        "Feng Xia",
        "Renqiang Luo"
      ],
      "categories": [
        "cs.CL",
        "cs.AI"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to AAAI 2027 (Main Conference)",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Unlearning Overcommitment (UnCommit), a post-training framework that treats overcommitment as a behavioural tendency to be suppressed",
      "signals": [],
      "headline": "UnCommit：LLMが不確実な問いに対して誤った回答を生成する「過度なコミットメント」を抑制する手法",
      "what": "モデルが不確実な際でも流暢に誤答を生成する傾向を「過度なコミットメント」と定義し、これを抑制するためのポストトレーニングフレームワークです。低次元の表現空間で過度なコミットメントを特定し、LoRAアダプターを用いて回答を控える（abstention）方向へ誘導します。",
      "enables": "不確実な問いに対する誤回答率（false commitment rate）を最強のベースラインと比較して9.6ポイント削減しました。同時に、正解可能な問いに対する回答性能は維持されています。",
      "why_it_matters": "外部知識やプロンプトによる対策だけでなく、モデル内部の表現レベルから「知らないことを知らないと言う」挙動を学習させる新しいアプローチです。",
      "tags": [
        "LLM",
        "ハルシネーション",
        "信頼性"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.03592",
      "title": "GaussLM: Real-Time 2D Gaussian Image Fitting by Learned Levenberg-Marquardt Steps on Exact Per-Gaussian Curvature",
      "url": "https://arxiv.org/abs/2612.03592",
      "pdf": "https://arxiv.org/pdf/2612.03592",
      "authors": [
        "\\v{S}imon Tibensk\\'y",
        "Marek Van\\v{c}o",
        "Gregor Rozinaj",
        "Ivan Min\\'arik",
        "J\\'an Fridrich"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 6 figures, 6 tables. Submitted to IEEE Transactions on Image Processing. Supplementary video available as an ancillary file",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "On three test sets it is 12.4 to 16.6 dB above the strongest iterative baseline in the same 33 ms",
      "signals": [],
      "headline": "GaussLM：学習ベースの最適化によりリアルタイムで高精度な2Dガウスフィッティングを実現",
      "what": "2D Gaussian Representationを画像に適合させる際、Levenberg-Marquardt法のステップを学習済みのネットワークで補正する手法です。各ガウス関数に対するGauss-Newtonブロックを1パスで計算し、オーバーシュートを補正しながら最適化を行います。",
      "enables": "RTX 4090上で3万個のガウス関数を用い、768x512の画像を8.3ms（31.8 dB）から33.3ms（38.0 dB）でフィッティング可能です。これは従来のAdam最適化を5.3 dB上回る精度です。",
      "why_it_matters": "数秒から数分かかっていたフィッティングをビデオフレーム単位のリアルタイム性にまで引き上げ、品質と速度のトレードオフを大幅に改善しました。",
      "tags": [
        "コンピュータビジョン",
        "最適化",
        "2D Gaussian"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02898",
      "title": "$\\mu$Smith: An Agentic Factory for the Fastest Specialized LLM Serving Engines",
      "url": "https://arxiv.org/abs/2612.02898",
      "pdf": "https://arxiv.org/pdf/2612.02898",
      "authors": [
        "Yaoyao Ding",
        "Qidong Su",
        "Baorun Mu",
        "Yang Hu",
        "Zihao Ye",
        "Caitlin Wang"
      ],
      "categories": [
        "cs.DC",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages, 13 figures, 7 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "agents can build a specialized serving engine from scratch for a given model, hardware and use case",
      "signals": [],
      "headline": "μSmith：コーディングエージェントにより特定用途へ最適化されたLLM推論エンジンを自動構築",
      "what": "汎用的な推論エンジンに代わり、特定のモデル、ハードウェア、用途に合わせて最適化された専用エンジンをコーディングエージェントが構築するフレームワークです。各推論ステップをカーネルの明示的なグラフとして定義し、エージェントが高度なカーネル融合やオーバーラップを実装します。",
      "enables": "NVIDIA GB300上の実験において、vLLMやTensorRT-LLM等の既存エンジンを凌駕し、GPUあたりのスループットを最大16倍向上させました。DeepSeek-V4.1-Flashの推論においても、旧世代のA100で新世代のH100以上の性能を引き出すことに成功しています。",
      "why_it_matters": "エンジニアの工数不足からくるソフトウェアの汎用性という制約を、AIエージェントによる自動最適化で解消し、ハードウェア性能の限界を引き出す新しいソフトウェア構築の形を提示しました。",
      "tags": [
        "LLM推論",
        "AIエージェント",
        "システム最適化"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.03052",
      "title": "Strassen-Winograd Matrix Multiplies and Apple Silicon: Two Fast Things That Go Fast Together",
      "url": "https://arxiv.org/abs/2612.03052",
      "pdf": "https://arxiv.org/pdf/2612.03052",
      "authors": [
        "David G. Andersen"
      ],
      "categories": [
        "cs.DC",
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
        "cap"
      ],
      "star_quote": "DropKS reduces time-to-first token, or TTFT, in Llama-3 by 5.5--12.3%",
      "signals": [],
      "headline": "DropKS：Apple Silicon上でのStrassen-Winogradアルゴリズム活用によるLLM推論の高速化",
      "what": "Apple Siliconの統一メモリ構造に最適化されたStrassen-Winograd型行列計算ライブラリの軽量ラッパーです。量子化解除の演算子融合や、低精度計算での数値誤差を抑える「peeling」手法を組み合わせています。",
      "enables": "Llama-3のTime-to-First Token (TTFT) を5.5%から12.3%短縮し、4ビット/8ビット量子化モデル全体で最大20%の高速化を達成しました。この際、モデルの精度（Perplexity）は維持されています。",
      "why_it_matters": "AppleのM1-M4チップ特有の演算・メモリ帯域バランスを活かし、ローカル環境でのLLM実行におけるボトルネックを解消する実用的な手法です。",
      "tags": [
        "LLM推論",
        "Apple Silicon",
        "行列演算"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02485",
      "title": "The Gelfand Width of the ReLU Atomic Norm Ball in $L^2$",
      "url": "https://arxiv.org/abs/2612.02485",
      "pdf": "https://arxiv.org/pdf/2612.02485",
      "authors": [
        "Tom Winckelman"
      ],
      "categories": [
        "stat.ML",
        "cs.LG",
        "math.FA"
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
      "star_quote": "the upper bound proven in this note is optimal, answering a significant open question in the approximation theory of neural networks.",
      "signals": [],
      "headline": "ReLUニューラルネットワークの近似理論におけるGelfand幅の最適上界を導出",
      "what": "ReLUを活性化関数とするニューラルネットワークの原子ノルム球（atomic norm ball）におけるGelfand幅の上界を数学的に証明した研究です。既存の下界と一致する上界を導出し、近似能力の理論的限界を明らかにしました。",
      "enables": "Gelfand幅が m^(-(1/2 + 3/2d)) のオーダーであることを証明し、長年の未解決問題であった近似理論における最適なバウンドを確立しました。",
      "why_it_matters": "ニューラルネットワークの学習可能性や表現能力に関する理論的基礎を強固にし、近似理論の分野における重要な数学的知見を提供します。",
      "tags": [
        "機械学習理論",
        "近似理論",
        "ニューラルネットワーク"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02863",
      "title": "Remembering What Matters: Balanced Memory for Ultra-Long Streaming Videos",
      "url": "https://arxiv.org/abs/2612.02863",
      "pdf": "https://arxiv.org/pdf/2612.02863",
      "authors": [
        "Shehreen Azad",
        "Mo Zhou",
        "Shan Lu",
        "Wei Wang",
        "Noranart Vesdapunt",
        "Sowndarya Sundar"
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
      "star_quote": "StreamBalance set a new state of the art on two streaming benchmarks, such as +12.4 overall gain on OVOBench.",
      "signals": [],
      "headline": "StreamBalance：超長時間動画ストリーミング向けの平衡メモリ圧縮技術",
      "what": "ストリーミング動画のフレームを固定サイズのメモリに圧縮する際、情報の偏りを防ぐための学習ベースのフレームワークです。エントロピー正則化を用いた最適輸送によるメモリ割り当てと、スロットごとに学習可能な減衰率（Retention）を用いて、重要度の高いイベントを長期保存します。",
      "enables": "最大44時間の超長時間動画において、従来手法が精度崩壊する中で安定した精度を維持し、EgoLife-QAベンチマークで+7のスコア向上を達成しました。GPUメモリ使用量を抑えつつ、8倍の応答速度向上を実現しています。",
      "why_it_matters": "長期的な記憶の保持（Recency Biasの解消）と計算効率を両立させ、リアルタイムの長時間動画理解エージェントの実装を現実的なものにします。",
      "tags": [
        "マルチモーダルLLM",
        "ビデオ理解",
        "メモリ効率"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04209",
      "title": "PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing",
      "url": "https://arxiv.org/abs/2612.04209",
      "pdf": "https://arxiv.org/pdf/2612.04209",
      "authors": [
        "Cheng Cui",
        "Zhichao Liu",
        "Yubo Zhang",
        "Mengjie Wang",
        "Jiyu Zhuang",
        "Yizhan Huang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 11,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "highest among the specialized OCR models and general-purpose multimodal models",
      "signals": [],
      "headline": "PaddleOCR-VL-1.8：複雑なレイアウトや希少言語に対応した高速・高精度な文書解析モデル",
      "what": "文書解析向けのOCRモデルシリーズの最新版で、新しいレイアウト解析モデル PP-DocLayoutV4 と、希少文字や複雑な表・数式に特化した再構築データセットを採用しています。Successor/Precedence関係の同時モデリングにより、歪んだ画像でも正確な要素順序を推定します。",
      "enables": "A100 GPU 1枚で秒間4.34ページという高速処理を実現し、17言語対応のMDPBenchやOmniDocBench等の主要ベンチマークで専門OCRモデルおよび汎用VLMを上回る最高スコアを記録しました。",
      "why_it_matters": "既存の汎用VLMが苦手とする複雑な構造の文書解析や希少言語、古書などの領域において、速度と精度の両面で実用的な基準を確立しました。",
      "tags": [
        "OCR",
        "ドキュメント解析",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04294",
      "title": "Cadence: Regulating the Speculation Externality in LLM Serving",
      "url": "https://arxiv.org/abs/2612.04294",
      "pdf": "https://arxiv.org/pdf/2612.04294",
      "authors": [
        "Swapnil Gandhi",
        "Christos Kozyrakis"
      ],
      "categories": [
        "cs.DC",
        "cs.AI",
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
      "star_quote": "We introduce Cadence, a per-step controller that caps each request's delay",
      "signals": [],
      "headline": "Cadence：投機的デコーディングにおけるリクエスト間の遅延格差を解消するコントローラー",
      "what": "LLMの投機的デコーディング（Speculative Decoding）において、一部のリクエストが他のリクエストの検証待ちで遅延する「外部性（externality）」の問題を解決する手法です。各ステップの遅延に上限（cap）を設け、効率と公平性のバランスを動的に制御します。",
      "enables": "Qwen3-32Bを用いた高負荷時の実験において、標準的なデコーディングに対し1.30倍、既存の投機的デコーディングに対し1.26倍のスループット向上を達成しました。また、遅延が悪化するリクエストの割合を31.4%から0.53%へ劇的に削減しました。",
      "why_it_matters": "スループットだけでなく、ユーザー体験に直結するレスポンスの安定性を保証しつつ推論を高速化できるため、実商用サービスでのLLMサービングに適しています。",
      "tags": [
        "LLM推論",
        "投機的デコーディング",
        "スループット向上"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.00514",
      "title": "LFM3 Technical Report",
      "url": "https://arxiv.org/abs/2612.00514",
      "pdf": "https://arxiv.org/pdf/2612.00514",
      "authors": [
        "Mayank Agarwal",
        "Rouzbeh Amin Tafreshi",
        "Alexander Amini",
        "Ishwarya Ananthabhotla",
        "Farris Atif",
        "Mihir Bafna"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Models: https://huggingface.co/collections/LiquidAI/lfm3",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "The omni-modal model leads the larger Qwen2.5-Omni-7B by 8.8 points on the Daily-Omni audio-visual benchmark.",
      "signals": [],
      "headline": "エッジデバイス向けネイティブマルチモーダルモデル「LFM3」シリーズが公開",
      "what": "Liquid Foundation Modelsの第3世代であり、ゲート付き短時間畳み込みとSliding-window/Global Attentionを組み合わせたバックボーンを持つ2Bクラスのモデル群です。自動ハードウェア・イン・ザ・ループ探索を用いて、視覚エンコーダ、音声エンコーダ、音声コーデックの3つのコンポーネントを最適化しています。",
      "enables": "Qwen3.5-9Bを上回るエージェント能力（スコア49.4対47.2）や、Qwen3.5-2Bの2.2倍低い計算量での視覚認識を実現しました。音声デコードはシングルCPUスレッドでリアルタイムの87倍の速さで動作します。",
      "why_it_matters": "従来、高いマルチモーダル性能とエッジでの効率性を両立させることは困難でしたが、コンポーネントの垂直統合的な最適化により、スマホやロボットでの高度なAI実行を加速させます。",
      "tags": [
        "エッジAI",
        "マルチモーダル",
        "基盤モデル"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01719",
      "title": "DyWAM: World Action Models with Imagination Dynamics for Efficient Robotic Manipulation",
      "url": "https://arxiv.org/abs/2612.01719",
      "pdf": "https://arxiv.org/pdf/2612.01719",
      "authors": [
        "Haotian Zheng",
        "Evan Zhang",
        "Haoyuan Chen",
        "Yue Su",
        "Weidong Tang",
        "Bin Xu"
      ],
      "categories": [
        "cs.RO",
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
      "star_quote": "DyWAM reduces per-episode FLOPs by 3.2x to 11.1x and is cheaper than all five compared accelerators at comparable success.",
      "signals": [],
      "headline": "計算の冗長性を動的に削減するロボット操作向け世界行動モデル「DyWAM」",
      "what": "World Action Models (WAMs) の推論における冗長性を分析し、デノイジングステップ、ブランチ、トークンの3レベルで計算を動的に制御する手法です。軽量なルーターがアクションの誤差と計算コストのバランスをとりながら各レベルの計算量を決定します。",
      "enables": "成功率を維持したまま、1エピソードあたりのFLOPsを3.2倍から11.1倍削減しました。LIBEROベンチマークにおいて、OpenWAMを用いた場合に4.9倍の低レイテンシ化を実現しています。",
      "why_it_matters": "推論効率の低さが課題であったWAMを、シーンに応じた適応的な計算によって実世界応用の可能な水準に引き上げました。",
      "tags": [
        "ロボット操作",
        "世界モデル",
        "推論加速"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01902",
      "title": "PickPack: Scaling Context Extension To Millions Of Tokens With Sparse Attention",
      "url": "https://arxiv.org/abs/2612.01902",
      "pdf": "https://arxiv.org/pdf/2612.01902",
      "authors": [
        "Kumar Krishna Agrawal",
        "Vihaan Thaker",
        "Keshaw Ranjan",
        "Prithvi Dixit",
        "Aditya Desai"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "17 pages, 1 figure, 11 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Pack maps every query-key pair to a relative position inside the trained window, and Pick uses the pre-softmax logits to dynamically decide which key blocks to skip.",
      "signals": [],
      "headline": "学習不要でコンテキストを数百万トークンに拡張する「PickPack」",
      "what": "FlashAttentionパス内で動作する「Pack」と「Pick」の2つの演算子を組み合わせた、学習不要なコンテキスト拡張手法です。PackはQuery-Keyペアを訓練済み窓内にマッピングし、Pickは事前ソフトマックスのロジットから不要なブロックを動的にスキップします。",
      "enables": "訓練時の16倍にあたる400万トークンのコンテキストにおいて、Qwen3.5-9Bのベースラインより11.6ポイント高い精度を達成しました。50%の疎性設定で、精度を高めつつ最大1.2倍の高速化も実現しています。",
      "why_it_matters": "エージェントの長期運用で不可欠な数百万トークンの処理を、追加学習のコストなしに効率的かつ高精度に行うことを可能にします。",
      "tags": [
        "LLM",
        "長文コンテキスト",
        "SparseAttention"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01964",
      "title": "MySAM: Inverting Any Object Identity into the Prompt Space of SAM3",
      "url": "https://arxiv.org/abs/2612.01964",
      "pdf": "https://arxiv.org/pdf/2612.01964",
      "authors": [
        "Tilemachos Aravanis",
        "Bill Psomas",
        "Giorgos Kordopatis-Zilos",
        "Giorgos Tolias"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 7,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "MySAM sets a new state of the art on the largest personalized segmentation benchmark to date, the first to include hard negatives",
      "signals": [],
      "headline": "SAM3を特定物体のセグメンテーション用に個別化する手法「MySAM」",
      "what": "SAM3のプロンプト空間を反転（Inversion）させ、単一の参照画像から特定物体の識別情報をエンコードする手法です。未ラベル画像からハードなネガティブ（似ているが異なる物体）を取得して学習に用いることで、意味的な一致ではなく個体としての識別を可能にします。",
      "enables": "追加の事前学習なしで、類似した外見の物体を含む困難なテストセットにおいてSOTAの性能を達成しました。各物体につき一度の最適化を行えば、推論は1パスで完了します。",
      "why_it_matters": "言語では説明しきれない物体の「個体識別」を、強力な基盤モデルであるSAM3に組み込む実用的な方法を提示しています。",
      "tags": [
        "画像分割",
        "SAM",
        "パーソナライズ"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02008",
      "title": "$\\delta$-APO: Domain Adaptive Policy Optimization for Large Multimodal Learning",
      "url": "https://arxiv.org/abs/2612.02008",
      "pdf": "https://arxiv.org/pdf/2612.02008",
      "authors": [
        "Thanh-Dat Truong",
        "Huu-Thien Tran",
        "Vinh-Tiep Nguyen",
        "Ashley Dowling",
        "Bhiksha Raj",
        "Khoa Luu"
      ],
      "categories": [
        "cs.LG",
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
      "star_quote": "results across different multimodal domain adaptation benchmarks show the State-of-the-Art (SOTA) performance of our proposed method.",
      "signals": [],
      "headline": "ドメイン適応型方策最適化「δ-APO」によるマルチモーダル学習の向上",
      "what": "ターゲットドメインの正解ラベルが不要な、マルチモーダルモデル（LMM）向けの教師なしドメイン適応手法です。Maximum Mean Discrepancy (MMD) に基づく「ドメイン不一致報酬」と「互換性報酬」という2つの解析的信号を用いて、Group Relative Policy Optimization (GRPO) によりモデルを更新します。",
      "enables": "人間によるフィードバックや学習済みの報酬モデルを使わずに、ソースドメインの挙動をターゲットに転移させ、SOTAの性能を達成しました。",
      "why_it_matters": "新しい環境に展開されたLMMの性能低下を防ぐための、追加ラベル不要な適応プロセスを数学的保証付きで提供します。",
      "tags": [
        "マルチモーダル",
        "ドメイン適応",
        "強化学習"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02267",
      "title": "VersoGS: Editing the Hidden Side of a 3D Gaussian Scene from a Single Image",
      "url": "https://arxiv.org/abs/2612.02267",
      "pdf": "https://arxiv.org/pdf/2612.02267",
      "authors": [
        "Boyu Wei",
        "Chuanzhi Xu",
        "Xuanhua Yin",
        "Yiyang Li"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Code at https://github.com/nortable/VersoGS",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "VersoGS raises the peak signal-to-noise ratio inside the edited region by 3.7 dB over the best of ten baselines",
      "signals": [],
      "headline": "単一の編集画像から3D Gaussian Splattingシーンの背面まで編集する「VersoGS」",
      "what": "2D画像エディタでの1つの視点の編集を、3Dシーン全体のGaussianに反映させるフィードフォワードモデルです。編集対象の特定（Edit scope）、色の転送、そして同一物体のインスタンス伝播の3段階で構成され、見えない部分のガウシアンの色も予測します。",
      "enables": "背面などの隠れた表面を含む領域のPSNRを、既存手法より3.7dB向上させました。最適化やレンダリングを介さず、任意の視点からの編集を約2秒で完了できます。",
      "why_it_matters": "3Dシーンの一部を編集した際に、視覚的に隠れている箇所やシーン内の他の同一物体にまで自動的に変更を適用できるため、編集の整合性と効率が向上します。",
      "tags": [
        "3DGS",
        "画像編集",
        "3D生成"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02346",
      "title": "Learned Handed Frames for Chirality-Aware Equivariant Molecular Diffusion",
      "url": "https://arxiv.org/abs/2612.02346",
      "pdf": "https://arxiv.org/pdf/2612.02346",
      "authors": [
        "Chengyi Zhang",
        "Xuanxi Zhang",
        "Weizhou Wang"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Chengyi Zhang and Xuanxi Zhang contributed equally. Xuanxi Zhang is the corresponding author",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce learned handed frames (LHF), which condition an equivariant denoiser on a learned right-handed orthonormal frame",
      "signals": [],
      "headline": "キラル分子の生成を正確に制御する学習済みフレーム付き拡散モデル「LHF」",
      "what": "分子生成における拡散モデルに「右手の正規直交系（フレーム）」を条件として導入する手法です。3つの補助ノードで表されるフレームを学習することで、反射対称性を維持したまま分子の「対掌性（右型・左型）」の比率を制御可能にします。",
      "enables": "Chignolinの生成において、従来のモデルが約45.6%であったホモキラル（同一直鎖）率を85.2%まで、幾何学的妥当性を12%から70.3%まで向上させました。",
      "why_it_matters": "薬学的に重要なキラリティの性質を正しく扱える生成モデルを実現し、分子設計の精度を高めます。",
      "tags": [
        "分子生成",
        "拡散モデル",
        "化学AI"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.00282",
      "title": "FROST: A Free-Energy Framework for Reducing Capability Transfer Under Black-Box Querying",
      "url": "https://arxiv.org/abs/2612.00282",
      "pdf": "https://arxiv.org/pdf/2612.00282",
      "authors": [
        "Tanmay Shailesh Joshi",
        "Anusa Saha",
        "Raxit Goswami",
        "Vinija Jain",
        "Aman Chadha",
        "Amitava Das"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to Findings of EACL 2027. 44 pages, 13 figures, 23 tables. Code: https://github.com/PhotonTJ/Frost",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "formulates defended generation as a constrained free-energy minimization problem",
      "signals": [],
      "headline": "ブラックボックスクエリによるモデル能力の盗用を防ぐ防御手法「FROST」",
      "what": "自由エネルギー最小化の枠組みを用い、生成確率をギブス再重み付けすることで、後続の学生モデルにとって学習価値の高い出力を抑制する手法です。コピー防止エネルギーやKL信頼領域を組み合わせ、API経由の知識抽出を防ぎます。",
      "enables": "DeepSeek-R1-Distill-Qwen-7Bを教師とした実験で、能力転送率（CTR）を27.0%〜38.2%削減しました。プロンプトごとに局所的に動作するため、ユーザー履歴の追跡などは不要です。",
      "why_it_matters": "フロンティアモデルの出力が安易に小規模モデルの蒸留に利用されるリスクに対し、モデルの所有権と競争力を守るための有効な防御策となります。",
      "tags": [
        "モデルセキュリティ",
        "知識蒸留",
        "LLM"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.00325",
      "title": "The Price of Exact Shapley Values: Lower Bounds by Interaction Order, Deterministic Rules, and ArraySHAP",
      "url": "https://arxiv.org/abs/2612.00325",
      "pdf": "https://arxiv.org/pdf/2612.00325",
      "authors": [
        "Gonzalo Uribarri",
        "Antonis Matakos"
      ],
      "categories": [
        "cs.LG",
        "cs.GT",
        "stat.ML"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "90 pages (main text 29 pages), 9 figures, 7 tables. An online appendix (42 pages) is included as a supplementary file",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "its squared error at equal cost was 2.8 to over 3,000 times smaller",
      "signals": [],
      "headline": "低コストで正確なShapley値を算出する「ArraySHAP」と下界の証明",
      "what": "モデルの説明性に使われるShapley値の計算コストについて、特徴量間の相互作用の次数に応じた理論的な下界を明らかにしました。さらに、直交配列表を利用して決定論的に正確な値を算出する手法「ArraySHAP」を提案しています。",
      "enables": "4次までの相互作用を考慮する場合、既存の13のサンプリング/回帰手法に比べ、同等の計算コストで二乗誤差を2.8倍から3,000倍以上削減しました。101個の特徴量を持つ設定でも高い精度を維持しています。",
      "why_it_matters": "指数関数的な計算量が必要だったShapley値の算出を、実用的な範囲内で理論的な限界に近い効率で実行可能にします。",
      "tags": [
        "説明可能なAI",
        "Shapley値",
        "機械学習理論"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01430",
      "title": "A Policy That Has Never Seen Its Robot: Action Fields for Visuomotor Imitation",
      "url": "https://arxiv.org/abs/2612.01430",
      "pdf": "https://arxiv.org/pdf/2612.01430",
      "authors": [
        "Qilin Zhong",
        "Xuji Zhang",
        "Zichen Zhang",
        "Jian Di",
        "Kun Li",
        "Zerui Li"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "8 pages, 7 figures, 3 tables. This work has been submitted to the IEEE for possible publication. Copyright may be transferred without notice, after which this version may no longer be accessible",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "trained on a single robot transfer zero-shot to nine simulated robots",
      "signals": [],
      "headline": "ロボットの種類を問わない視覚運動模倣学習「Action Field Policy」",
      "what": "ロボット自体の外見に依存しない「Action Field（行動場）」という概念を用いた方策学習手法です。画像からロボットの腕やグリッパーを除去した高さマップを入力とし、グリッド上の各セルで実行されるべき行動チャンクを予測します。",
      "enables": "単一のロボットで訓練したモデルを、全く異なる形状の9種類のシミュレーションロボットや実機ロボット（xArm7からDobot CR5A）へ、再学習なし（ゼロショット）で100%近い成功率を維持して転移させました。",
      "why_it_matters": "特定のロボット機体に縛られない汎用的なスキルの学習を可能にし、ロボット間でのデータの共有や再利用を容易にします。",
      "tags": [
        "ロボット学習",
        "模倣学習",
        "ゼロショット転移"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01945",
      "title": "Same Patient, Same Disease: One Anatomy-Aware Embedding for 2D-3D Brain MRI Retrieval",
      "url": "https://arxiv.org/abs/2612.01945",
      "pdf": "https://arxiv.org/pdf/2612.01945",
      "authors": [
        "Anxin Guo",
        "Bohan Zhan",
        "Yu Fang",
        "Minhui Yu",
        "Yixin Wang",
        "Joseph Dehoney"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "11 pages (8-page main text), 4 figures. 7-page supplementary material included as an ancillary file",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "uses brain anatomy as the common reference to map sparse 2D slices and complete 3D volumes into one embedding",
      "signals": [],
      "headline": "2Dスライスから3D脳MRIを検索可能な解剖学的埋め込み「UniAnat」",
      "what": "少数の2D脳スライス画像と3Dボリュームデータを共通の空間にマッピングする手法です。多スケールの空間エンコーディングと解剖学的領域インタラクション（ARI）により、個人の特定（同一患者）と病変の類似性（同一疾患）の両方を捉える埋め込みを学習します。",
      "enables": "ADNIやABCDなどの主要データセットにおいて、個体識別と疾患関連検索の両方でSOTAを達成しました。2Dの断片的な情報からでも、過去の3Dスキャンとの高精度な照合が可能です。",
      "why_it_matters": "2Dと3Dという形式の異なる医療画像を統合的に扱えるようにすることで、臨床現場での過去症例の検索や診断支援を強化します。",
      "tags": [
        "医療画像",
        "MRI",
        "画像検索"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01998",
      "title": "GOCS: Gradient Backpropagation of One Chunk is All You Need for Streaming Video Generation",
      "url": "https://arxiv.org/abs/2612.01998",
      "pdf": "https://arxiv.org/pdf/2612.01998",
      "authors": [
        "Xingyu Zhang",
        "Yingjie Yin",
        "Shihao Wang",
        "Chenguang Ma"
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
      "star_quote": "GOCS achieves state-of-the-art streaming performance at both 1.3B and 14B scales",
      "signals": [],
      "headline": "メモリ消費を抑えて14B動画モデルのオンライン学習を可能にする「GOCS」",
      "what": "ストリーミング動画生成の学習において、勾配計算を1チャンクずつ順次行うことでピークメモリを大幅に削減するフレームワークです。全ウィンドウの軌道を先に記録し、後からキャッシュを利用して再生しながら勾配を累積する数学的に等価な手法を採用しています。",
      "enables": "140億パラメータの動画基盤モデル（Wan2.1）を、1GPUあたり60GB未満のメモリで480p解像度のオンライン学習（オンポリシー学習）を行うことを可能にしました。",
      "why_it_matters": "従来は膨大なメモリが必要で不可能だった大規模な動画モデルの高品質なストリーミング学習を、一般的なハードウェアで実現可能にします。",
      "tags": [
        "動画生成",
        "メモリ最適化",
        "ストリーミング"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02454",
      "title": "GaussianDiT: 3D Gaussian Scene Generation with Spatial Latent Diffusion",
      "url": "https://arxiv.org/abs/2612.02454",
      "pdf": "https://arxiv.org/pdf/2612.02454",
      "authors": [
        "Runyi Yang",
        "Mengjiao Ma",
        "Letian Shi",
        "Deheng Zhang",
        "Kanzhi Wu",
        "Lei Sun"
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
      "star_quote": "GaussianDiT improves geometric coverage from 40.6% to 64.1% over the autoregressive baseline",
      "signals": [],
      "headline": "3D屋内シーンを高速に生成する拡散モデル「GaussianDiT」",
      "what": "3D Gaussian Splatting (3DGS) を用いた屋内シーン生成のためのフレームワークです。階層的なデコーダを持つGaussianVAEとFlow Transformerを組み合わせることで、複雑なシーンを管理可能な数の潜在変数で生成します。",
      "enables": "自己回帰ベースの既存手法と比べ、幾何学的なカバレッジを40.6%から64.1%に向上させました。生成速度は1シーンあたり約2秒であり、GaussianGPTに比べて458倍の高速化を達成しています。",
      "why_it_matters": "これまで時間がかかっていた高品質な3D空間全体の生成を、数秒という実用的な時間で完了させることができます。",
      "tags": [
        "3D生成",
        "3DGS",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.04362",
      "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
      "url": "https://arxiv.org/abs/2612.04362",
      "pdf": "https://arxiv.org/pdf/2612.04362",
      "authors": [
        "Chengyang Li",
        "Bai Xu",
        "Chi Su",
        "Anqi Li",
        "Haowen Sun",
        "Kui Wu"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 167,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲167"
      ],
      "headline": "EmbodiVerse：143種類の多様な形態のロボットに対応した物理的知能評価ベンチマーク",
      "what": "特定のプラットフォームに依存しない「オープンワールドな身体性（Embodiment）」を評価するための大規模ベンチマークです。143種類のロボット形態と1,000のタスクを含み、センサー故障やアクチュエータの不具合といった現実的な外乱環境下での適応能力を評価します。",
      "enables": "最新の基盤モデルが多様な形態において身体認識（Embodiment awareness）やオンライン同定能力を持ち始めていることを明らかにしました。一方で、精密な接触制御や動的な安定化には依然として課題があることも示されています。",
      "why_it_matters": "特定のハードウェアに縛られない「汎用的な物理AI」の発展を促し、未知のロボットや予期せぬ環境下での適応性能を測定する重要なインフラとなります。",
      "tags": [
        "ロボティクス",
        "ベンチマーク",
        "物理AI"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.03216",
      "title": "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model",
      "url": "https://arxiv.org/abs/2612.03216",
      "pdf": "https://arxiv.org/pdf/2612.03216",
      "authors": [
        "Yiqian Zhang",
        "Xiangzhao Hao",
        "Yi Song",
        "Yichen Zhang",
        "Zhenyu Zhang",
        "Shijie Wang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 91,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲91"
      ],
      "headline": "Beers：VLMの理解能力を保ちつつピクセル空間での画像生成・編集を可能にする手法",
      "what": "事前学習済みのVLM（Vision-Language Model）のエンコーダとバックボーンを直接利用し、理解・生成・編集を単一のモデルで共有する手法です。Dimension Bottleneckと専用のピクセル予測ヘッドを導入し、RGB予測を直接行うことで、外部の拡散モデル等に頼らずに画像を生成します。",
      "enables": "理解能力をほぼ完全に維持したまま、同規模の統一マルチモーダルモデル（UMM）の中で最高水準の画像生成・編集性能を達成しました。ゼロショットでのマルチターン画像編集も可能です。",
      "why_it_matters": "理解と生成を別々のモジュールに分けるのではなく、単一の表現空間で一貫して処理することで、モデルの軽量化とマルチモーダルな推論の一貫性を高めています。",
      "tags": [
        "画像生成",
        "VLM",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.03900",
      "title": "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models",
      "url": "https://arxiv.org/abs/2612.03900",
      "pdf": "https://arxiv.org/pdf/2612.03900",
      "authors": [
        "Zhenglin Cheng",
        "Peng Sun",
        "Jun Xie",
        "Jiacheng Liu",
        "Jiaming Liu",
        "Jiaqi Wang"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "v0",
      "hf_upvotes": 61,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲61"
      ],
      "headline": "DiffusionPOND：少ないステップの拡散モデルを効率的にオンライン強化学習するフレームワーク",
      "what": "数ステップ（NFE=4〜6）で生成を行う拡散モデルに対して、生成結果のランキングに基づき「良い分布」に近づけ「悪い分布」から遠ざける分布マッチングを用いたオンライン強化学習手法です。外部の教師モデルや報酬勾配を必要とせず、ブラックボックスな報酬関数で学習可能です。",
      "enables": "SD3.5-M-Turboを用いた画像生成において、4ステップで40ステップの強化学習済みモデルに匹敵する性能を示しました。また、33B規模の動画・音声同時生成モデルへのスケーリングにも成功しています。",
      "why_it_matters": "生成ステップ数の削減と報酬の最大化を同時に達成でき、蒸留ステップを介さないため報酬の劣化を防ぎつつ、極めて高速な生成エージェントの構築を可能にします。",
      "tags": [
        "画像生成",
        "強化学習",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04349",
      "title": "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding",
      "url": "https://arxiv.org/abs/2612.04349",
      "pdf": "https://arxiv.org/pdf/2612.04349",
      "authors": [
        "Woojeong Jin",
        "Ho-Deok Jang",
        "Inwoong Lee",
        "Taeoh Kim",
        "Dongyoon Wee",
        "Minho Shim"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://cvlab-kaist.github.io/Quartet4D/",
      "hf_upvotes": 58,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲58"
      ],
      "headline": "Quartet4D：質問に応じた「相対的軌道」の提示によりMLLMの4D空間理解を向上",
      "what": "動画内での物体の動きや3D関係性を理解するために、質問の視点に合わせた「相対的な軌道（Relative Trajectory）」をモデルに提供するフレームワークです。単なる絶対座標ではなく、質問が求める対象や視点に基づき軌道を再構成して入力します。",
      "enables": "DSI-BenchやVLM4D等のベンチマークにおいて、従来の幾何学情報を付与したモデルを一貫して上回る精度を達成しました。視点調整が4D質問回答（QA）の精度向上に極めて有効であることを示しました。",
      "why_it_matters": "3D情報の提示方法がモデルの理解に与える影響を特定し、複雑な動的空間推論をより効果的に学習させるための新しい設計指針を提示しています。",
      "tags": [
        "3D理解",
        "マルチモーダルLLM",
        "空間推論"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02557",
      "title": "Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning",
      "url": "https://arxiv.org/abs/2612.02557",
      "pdf": "https://arxiv.org/pdf/2612.02557",
      "authors": [
        "Kehan Li",
        "Kun Xiang",
        "Zesen Cheng",
        "Pengchong Qiao",
        "Minghao Zhu",
        "Bohan Hou"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Technical Report",
      "hf_upvotes": 45,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲45"
      ],
      "headline": "Neso：デモンストレーションなしの強化学習によりLLMに高度なロボット操作能力を付与",
      "what": "視覚情報とロボットの状態から直接制御コマンドを出力するロボット操作エージェント（RUA）の学習手法です。デモンストレーションを一切使わず、ツリー構造のカリキュラム学習や進行状況の検証（verifiable task progress）を組み込んだ強化学習（Neso-RL）によって学習します。",
      "enables": "LIBERO-Spatialタスクにおいて、成功率を0.2%から70.6%（27Bモデル）まで向上させ、4Bモデルへの蒸留にも成功しました。実機ロボットや未学習のタスクに対しても、ゼロショットでの動作成功を確認しています。",
      "why_it_matters": "熟練者のデータが不要なため、多様なロボット形態や環境に対して自律的に学習・適応する汎用的なロボットエージェントのスケールアウトを可能にします。",
      "tags": [
        "ロボティクス",
        "強化学習",
        "LLM"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04359",
      "title": "WAMderer: Spatially Grounded World-Action Model for Coherent Traversals",
      "url": "https://arxiv.org/abs/2612.04359",
      "pdf": "https://arxiv.org/pdf/2612.04359",
      "authors": [
        "Siyoon Jin",
        "Dahyun Chung",
        "Deokhwa Kim",
        "Kwonyoung Kim",
        "Seungryong Kim",
        "Somi Jeong"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page : https://cvlab-kaist.github.io/WAMderer/",
      "hf_upvotes": 39,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲39"
      ],
      "headline": "WAMderer：視点変化と動画内容を整合させる空間的に接地された世界アクションモデル",
      "what": "一人称視点の画像から将来の移動経路と視覚変化を同時に予測するフレームワークです。カメラレイ（光線）トークンと共有時空間埋め込みを用い、補助的なデプス（深度）予測と幾何学的制約損失を導入することで、カメラの動きと生成される動画の整合性を保ちます。",
      "enables": "CARLAデータセットや実世界データにおいて、予測された軌道と生成された動画から復元された動きが高度に一致することを確認し、既存手法を上回る一貫性を達成しました。",
      "why_it_matters": "「どこへ動くか」と「何が見えるか」が空間的に矛盾しない動画生成を実現し、自律走行やロボットのシミュレーションの信頼性を向上させます。",
      "tags": [
        "ビデオ生成",
        "世界モデル",
        "自律走行"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04169",
      "title": "DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory",
      "url": "https://arxiv.org/abs/2612.04169",
      "pdf": "https://arxiv.org/pdf/2612.04169",
      "authors": [
        "Min-Seop Kwak",
        "Hyelin Nam",
        "Yunhao Luo",
        "Praveen Abbaraju",
        "Subrata Kumar Kundu",
        "Seungryong Kim"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 39,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲39"
      ],
      "headline": "DriveBlox：インスタンス単位のメモリ管理により長時間の整合性を保つ運転動画生成",
      "what": "コードで定義された抽象的な世界（blocks world）を条件として、走行動画を生成する拡散モデルです。フレーム単位ではなく、物体（インスタンス）単位でKVキャッシュを管理し、物体が再登場した際に以前の情報を再埋め込みすることで、個体の識別性を維持します。",
      "enables": "従来の運転動画生成モデルと比較して、最も正確なインスタンス配置とエゴモーション（自車移動）の制御を実現しました。一度画面外に消えた車両が戻ってきた際の外見の一貫性が大幅に向上しています。",
      "why_it_matters": "閉ループな運転シミュレータとして利用可能な、高度に制御可能で時間的一貫性の高い動画生成を可能にします。",
      "tags": [
        "ビデオ生成",
        "自律走行",
        "KVキャッシュ"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02523",
      "title": "Fed-LgDb: Loss-guided and Distance-based Client Selection for Robust IoV Federated Learning",
      "url": "https://arxiv.org/abs/2612.02523",
      "pdf": "https://arxiv.org/pdf/2612.02523",
      "authors": [
        "Kasun Eranda Wijethilake",
        "Adnan Mahmood",
        "Yingxun Wang",
        "Manoj Madushanka Perera",
        "Quan Z. Sheng"
      ],
      "categories": [
        "cs.CR",
        "cs.AI",
        "cs.LG"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "The paper was accepted at the IEEE HPCC 2026 (https://ieee-hyper-intelligence.org/2026/hpcc/) conference and successfully presented at the conference. It also received the IEEE HPCC Outstanding Paper Award. The online publication of the paper is currently pending",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "Fed-LgDb：損失と距離に基づくクライアント選択により車載ネットワーク連合学習の堅牢性を向上",
      "what": "IoV（車載ネットワーク）環境での連合学習に対する敵対的攻撃を防ぐための、階層的な2段階クライアント選択フレームワークです。第1段階で過去の損失に基づき代表的なクライアントを絞り込み、第2段階でモデルパラメータ間の距離を測定して、大多数と矛盾する不正な更新を排除します。",
      "enables": "Gaussian攻撃、Same-Value攻撃、Sign-Flip攻撃といった様々な敵対的攻撃に対し、既存手法を大幅に上回る堅牢性と、少ない計算コストでの集約を実現しました。",
      "why_it_matters": "自動運転や交通予測などの安全性に直結するIoVシステムにおいて、不正な車両によるモデル汚染を効率的に防ぐ実用的なセキュリティ手法です。",
      "tags": [
        "連合学習",
        "サイバーセキュリティ",
        "IoV"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02840",
      "title": "Learning interpretable Schur forms of recurrent weight matrices",
      "url": "https://arxiv.org/abs/2612.02840",
      "pdf": "https://arxiv.org/pdf/2612.02840",
      "authors": [
        "Alexander Lanine",
        "Liana Akobian",
        "N Alex Cayco-Gajic"
      ],
      "categories": [
        "cs.LG",
        "q-bio.NC"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted at NeurIPS 2026 (Oral)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "SchurMO：回帰結合重み行列から解釈可能な潜在回路構造を特定する最適化手法",
      "what": "RNNなどの回帰結合重み行列を準三角形式に変換するシュア分解（Schur decomposition）を応用し、リーマン最適化を用いて特定の構造（チェーン、バンド、モジュール構造など）を抽出する手法です。複雑な行列を、直交モード間のフィードフォワード的な相互作用として解釈可能にします。",
      "enables": "ノイズの多い重み行列から、従来の貪欲法よりも高精度かつ効率的に潜在的なモチーフを復元できます。非線形RNNに適用することで、接続性とシーケンス生成のダイナミクスの関連性を明らかにしました。",
      "why_it_matters": "ブラックボックスになりがちなRNNの内部構造を、神経科学的・工学的に意味のある構造として可視化・理解するための強力なツールとなります。",
      "tags": [
        "RNN",
        "機械学習解釈性",
        "最適化"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.04353",
      "title": "FLIP: Fast and Accurate Global Lipschitz Estimation for Large Feedforward Networks",
      "url": "https://arxiv.org/abs/2612.04353",
      "pdf": "https://arxiv.org/pdf/2612.04353",
      "authors": [
        "Hongbo Chen",
        "Zihao Ren"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "math.OC"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "23 pages, 8 figures, accepted at NeurIPS 2026 Oral",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "FLIP：大規模ニューラルネットワークのリプシッツ定数を高速かつ厳密に推定するアルゴリズム",
      "what": "モデルの堅牢性や安定性の指標となるリプシッツ定数を推定するため、半正定値計画法（SDP）を再定式化し、バックプロパゲーションのように計算グラフを遡って境界を伝播させる手法です。1次元の凸最適化問題に分解することで、高速な解法を実現しています。",
      "enables": "100Mパラメータ規模のネットワークのリプシッツ定数を、数秒で非常にタイトに（厳密に近く）推定可能です。従来手法と比較して、速度と推定の厳密さの両面で数桁の改善を達成しました。",
      "why_it_matters": "これまで計算コストの都合で小規模モデルに限られていた厳密な理論的解析を、実用的な大規模モデルに適用可能にする重要な進展です。",
      "tags": [
        "機械学習理論",
        "ロバスト性",
        "最適化"
      ],
      "fetched_at": "2026-12-04T05:35:59.122658+09:00"
    },
    {
      "id": "2612.02442",
      "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
      "url": "https://arxiv.org/abs/2612.02442",
      "pdf": "https://arxiv.org/pdf/2612.02442",
      "authors": [
        "Zezi Zeng",
        "Yuke Zhao",
        "Muzhao Tian",
        "Yifan Yang",
        "Qi Dai",
        "Bei Liu"
      ],
      "categories": [
        "cs.AI",
        "cs.CL",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "31 pages, 7 figures, 15 tables",
      "hf_upvotes": 148,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲148"
      ],
      "headline": "最強のAIエージェント実行環境は「介入しない」ことだと示す「Freehand」",
      "what": "複雑なプロンプトや決まったワークフロー、ツールの制約などを排除し、モデルにシェル（Shell）とメモリ、使用リソースのメーターだけを与える最小限のエージェント実行フレームワークです。「AIを特定の枠に当てはめない」というBittersweetな教訓に基づき、モデル自体の判断に全てを委ねます。",
      "enables": "CodexやClaude Code、Gemini CLIといった各社独自の実行環境に対し、全11の設定で平均5.1ポイント高い精度、49%低いコスト、17〜62%高速な実行時間を記録しました。",
      "why_it_matters": "モデルが強力になるほど、人間が決めた固定の戦略（ハネース）が逆に性能を縛る足かせになることを証明し、今後のエージェント設計のあり方を提示しています。",
      "tags": [
        "AIエージェント",
        "LLM",
        "ソフトウェア開発"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02428",
      "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
      "url": "https://arxiv.org/abs/2612.02428",
      "pdf": "https://arxiv.org/pdf/2612.02428",
      "authors": [
        "Xinye Li",
        "Liuzhou Zhang",
        "Te Sun",
        "Shipeng Luo",
        "Lingshuai Lin",
        "Yijie Jin"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "82 pages, 17 figures, 20 tables. Project Hub: https://genrender-hub.github.io/ ; Awesome Paper List: https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      "hf_upvotes": 124,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲124"
      ],
      "headline": "動画生成モデルを「生成型レンダラー」として再定義する包括的レビュー",
      "what": "動画生成が単なる「内容の創作」から、指定された構造や参照画像に従う「忠実なレンダリング」へとシフトしている現状を整理した論文です。入力の種類に応じた「指定の梯子（Specification ladder）」を定義し、340以上の研究と72のシステムを分類・比較しています。",
      "enables": "従来の動画生成パイプライン（2023年型）と、プログラム状態の維持やリアルタイム配信を備えた次世代システム（2026年想定）の技術的差異と進化の方向性を明確化しました。",
      "why_it_matters": "動画生成の役割が「自由な生成」から「精密な制御」へと変わる中での、インターフェースや訓練、評価の新しい基準を提唱しています。",
      "tags": [
        "動画生成",
        "レンダリング",
        "技術レビュー"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02431",
      "title": "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback",
      "url": "https://arxiv.org/abs/2612.02431",
      "pdf": "https://arxiv.org/pdf/2612.02431",
      "authors": [
        "Muzhao Tian",
        "Anzhe Cheng",
        "Zezi Zeng",
        "Yifan Yang",
        "Yan Li",
        "Xin Gao"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 65,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲65"
      ],
      "headline": "人間からのフィードバックを元に評価機を進化させる「EvalOpt」",
      "what": "固定されたモデルの重みを変えずに、オープンエンドなタスクに対する「評価手順（エバリュエーター）」を最適化するフレームワークです。不一致ベースの嗜好マイニングと深さ優先の進化戦略を組み合わせ、より人間に近い判断を行う評価プロセスを構築します。",
      "enables": "19のドメインにおいて、既存の最強のベースラインを5.5ポイント上回る評価精度を達成しました。EvalOptによるフィードバックを用いたモデル学習は、従来のランダムなフィードバックより高い性能改善に繋がっています。",
      "why_it_matters": "正解のないタスクにおいて、人間の「何が良いか」という曖昧な判断を、AIモデルを導くための正確な評価指標へと自動変換することを可能にします。",
      "tags": [
        "評価手法",
        "LLM",
        "強化学習"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02084",
      "title": "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation",
      "url": "https://arxiv.org/abs/2612.02084",
      "pdf": "https://arxiv.org/pdf/2612.02084",
      "authors": [
        "Luxin Xu",
        "Zhiqiu Zhang",
        "Song Dai",
        "Futing Wang",
        "Yingpeng Ma",
        "Yun Luo"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 57,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲57"
      ],
      "headline": "対話と非同期タスク実行を両立するオムニ対話モデル「Sage-Interaction」",
      "what": "全二重通信（聞きながら話す）と、時間のかかるタスクをバックグラウンドへ委譲するエージェント機能を統合したモデルです。リアルタイムでユーザーと会話しつつ、計算や計画などの重い処理を非同期に実行し、結果が出次第会話に組み込みます。",
      "enables": "対話ベンチマークFD-Bench V1.5でSOTAを達成し、発話交代のレイテンシは1.29秒を実現しました。タスク委譲においても高い精度（F1スコア）を維持し、ビデオストリーミング理解でもオープンソースモデルをリードしています。",
      "why_it_matters": "日常のアシスタントや研究支援において、会話を途切れさせずにバックグラウンドで実務を遂行する、より自然なAI対話体験を提供します。",
      "tags": [
        "マルチモーダル",
        "対話システム",
        "AIエージェント"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02356",
      "title": "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem",
      "url": "https://arxiv.org/abs/2612.02356",
      "pdf": "https://arxiv.org/pdf/2612.02356",
      "authors": [
        "Jiashi Lin",
        "Jianghan Shen",
        "Chenyu Wang",
        "Jie Huang",
        "Yiling Zhou",
        "Junzhi Ning"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 50,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲50"
      ],
      "headline": "医療タスクに応じて最適なエージェントを自動構成する「Sage-Med-Harness」",
      "what": "1万以上の医療コンポーネント（リソース、ツール、制御設定）を標準化したエコシステムと、それを自動的に組み合わせて最適なエージェントを構成するコンポーザーからなるフレームワークです。構成されたエージェントの試行結果を評価し、必要に応じて修正・再構築を行います。",
      "enables": "ウイルスゲノム解析ベンチマークで既存の74の基盤モデル全てを上回る性能（Macro-F1 85.8%）を記録し、デジタル病理画像解析でも病理医と高い相関（0.930）を示すスコアリングを再現しました。",
      "why_it_matters": "タスクごとに手動で行っていた設定作業を自動化し、検証済みのワークフローを再利用可能にすることで、専門性の高い医療AIの開発を大幅に加速させます。",
      "tags": [
        "医療AI",
        "AIエージェント",
        "自動構成"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.02452",
      "title": "CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models",
      "url": "https://arxiv.org/abs/2612.02452",
      "pdf": "https://arxiv.org/pdf/2612.02452",
      "authors": [
        "Junyuan Xiao",
        "Yawen Shao",
        "Siyu Ren",
        "Xin Zhou",
        "Jingqi Tian",
        "Cheng Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 35,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲35"
      ],
      "headline": "動画生成の空間的一貫性を強化学習で強化する「CohereWorld」",
      "what": "視点の移動や長時間の生成において、シーンの同一性と幾何学的な整合性を保つための強化学習フレームワークです。異なる行動ブランチ間でのコンテンツ一致（Cross-Action Consistency）と、ループしたカメラ経路での復元性（Loop Consistency）を報酬として導入しています。",
      "enables": "推論時の計算コストを増やすことなく、動画内での物体の消失や背景の歪みを大幅に抑制しました。特に長期の探索動画において高い一貫性を実現しています。",
      "why_it_matters": "対話型の世界モデルにおいて課題であった「元の場所に戻ったときに風景が変わってしまう」という問題を、強化学習の報酬設計によって解決しました。",
      "tags": [
        "動画生成",
        "強化学習",
        "世界モデル"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    },
    {
      "id": "2612.01735",
      "title": "Explainable Oracle Bone Script Recognition via Multimodal Pictographic Reasoning",
      "url": "https://arxiv.org/abs/2612.01735",
      "pdf": "https://arxiv.org/pdf/2612.01735",
      "authors": [
        "Yin Wu",
        "Zhengxuan Zhang",
        "Jiayu Chen",
        "Chang Xu",
        "Yuyu Luo",
        "Nan Tang"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted by AAAI (Oral)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "甲骨文字の意味や成り立ちを画像と言語で解説する「OBS-VM」",
      "what": "甲骨文字のグリフ、関連する実世界オブジェクトの画像、象形文字的な解説を紐付けた「OracleVis」データセットと、それを学習したマルチモーダルモデルです。文字を特定するだけでなく、なぜその形をしているかを視覚的に推論して説明します。",
      "enables": "甲骨文字認識のトップ1精度で23.0%を達成し、GPT-4o（17.0%）を大きく上回りました。また、解説の質についても人間による評価で高いスコアを獲得しています。",
      "why_it_matters": "古代文字の解読や文化遺産の教育において、単なる文字の翻刻を超えた「視覚的根拠に基づく推論」が可能なAIの有用性を示しました。",
      "tags": [
        "マルチモーダル",
        "甲骨文字",
        "文化遺産教育"
      ],
      "fetched_at": "2026-12-03T13:50:56.136195+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.04362",
      "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
      "abstract": "Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVerse, the first large-scale benchmark focused on open-world embodiments and task scenarios. It comprises 1,000 tasks spanning 143 embodiments, derived from real-world scenarios and constructed through a comprehensive real-to-sim pipeline. Beyond ideal operating conditions, EmbodiVerse incorporates disruptions encountered in practical deployment, evaluating adaptation to missing configuration information, sensor faults, and actuator faults. Extensive experiments reveal emerging embodiment awareness and online identification as frontier foundation models perform manipulation and locomotion across diverse morphologies. Yet translating this understanding into reliable, safe action remains challenging for precise contact control and continuous dynamic stabilization. By open-sourcing EmbodiVerse, we provide a shared platform for advancing physical AI in the open world.",
      "upvotes": 167,
      "github_stars": 63,
      "github_repo": "https://github.com/MirroS-Lab/EmbodiVerse",
      "project_page": "https://embodiverse.github.io",
      "comments": 1,
      "org": "MirroS",
      "url": "https://huggingface.co/papers/2612.04362",
      "arxiv_url": "https://arxiv.org/abs/2612.04362",
      "title_ja": "EmbodiVerse：多様な身体とオープンワールド環境のためのベンチマーク",
      "summary_ja": "143種類の身体と1,000のタスクを含み、故障などの現実的な外乱への適応能力も評価できる最大規模の物理的AI評価基盤。"
    },
    {
      "id": "2612.02442",
      "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
      "abstract": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the model's behalf -- prompts prescribe how to approach a task, tool suites and timeouts fix how to act, and threshold compaction decides what to remember -- and every such decision is fixed before the model has seen the task. For weaker models these presets are a crutch; for frontier models they become a cage. We introduce Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter -- and let it decide everything else. Across five domains and three frontier model families, Freehand is better, cheaper, and faster at the same time. It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 49% lower cost, and runs fastest on average: in a controlled side-by-side rerun, each of the other harnesses takes 17-62% longer. It also outperforms OpenCode, Pi, DeepSeek Harness, and a bash-only harness that still fixes its workflow and timeouts, while with lower-tier models the first-party harnesses win again. As models grow stronger, the best harness is the one that decides the least. Code: https://github.com/microsoft/FreeHand",
      "upvotes": 166,
      "github_stars": 915,
      "github_repo": "https://github.com/microsoft/FreeHand",
      "project_page": "https://microsoft.github.io/FreeHand/",
      "comments": 4,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02442",
      "arxiv_url": "https://arxiv.org/abs/2612.02442",
      "title_ja": "Freehand：エージェント実行環境における「苦い教訓」",
      "summary_ja": "過剰なプロンプトや制約を排除し、シェル・メモリ・メーターのみをモデルに与えて全決定を自律的に行わせる汎用エージェント基盤。"
    },
    {
      "id": "2612.02428",
      "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
      "abstract": "Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds are increasingly specified upstream -- through detailed prompts, reference images and clips, or spatial proxies from artists, programs, game engines, and simulators -- leaving the video model to preserve what is specified and fill in the remaining visual detail. We call video models used this way generative renderers, and argue that video generation is shifting from open-ended content invention toward faithful conditional rendering. We organize external inputs along a specification ladder: text prompts (tier 0), subject references (tier 1), combinations of images, clips, audio, and timed text (tier 2), and externally constructed structure (tier 3), supplied as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesizing over 340 works and comparing 72 representative systems across tiers 1-3, we examine why this shift is happening now (physics, memory, iteration cost), why completing coarse proxies generatively remains attractive where rasterization requires finished 3D assets, and what separates 2026 systems from 2023 pipelines: persistent programmatic state, native clay references in commercial models, and real-time streaming. We then review interfaces, proxy interpretation, training, streaming, adherence evaluation, and the conditions under which this separation would fold back toward end-to-end generation.",
      "upvotes": 128,
      "github_stars": 116,
      "github_repo": "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      "project_page": "https://genrender-hub.github.io/",
      "comments": 3,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.02428",
      "arxiv_url": "https://arxiv.org/abs/2612.02428",
      "title_ja": "生成的レンダラーとしてのビデオモデル：基盤、インターフェース、システム",
      "summary_ja": "ビデオ生成を「ゼロからの発明」ではなく、上流の指示や空間プロキシを忠実に可視化する「生成的レンダリング」と定義し、その動向を整理。"
    },
    {
      "id": "2611.38800",
      "title": "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
      "abstract": "As Large Language Models (LLMs) advance in programming, complex game generation has emerged as a challenging testbed for spatial reasoning capability. However, evaluating generated games beyond runnability remains difficult: existing benchmarks rely mainly on programmatic checks or LLM-as-judges, overlooking the open-ended, subjective nature of player experience. We introduce AAAWorld, a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres. Our play-before-judge protocol pairs synchronized gameplay recordings and inputs with human ratings to measure Reference Attainment (RA), the percentage of quality achieved relative to the reference game. We propose an Efficient Elimination Evaluation (EEE) mechanism to facilitate game generation evaluation across Easy, Medium, and Hard tasks, plus a 15-task challenge comparing five harnesses and four-round feedback strategies. In the main study, certified annotators contributed 11,794 qualified evaluations over 979 playable versions across eight models and five harnesses. GPT-6 Astra achieves the highest RA in all three OpenCode tiers and outperforms Opus 5.5 on Easy and Medium despite lower Auto checklist scores. Multi-round analysis shows player feedback outperforms Reward-driven Self-Improvement (RSI) guided by Auto reports across both playability bottlenecks and overall experience. Our trained Game Reviewer Agent (GRA) produces scores closer to human judgments than those of the frozen baselines, with DEV/TEST mean absolute errors of 6.92/7.45 when scoring shared human replays (GRA-35B) and 7.58/7.85 when playing and scoring its own trajectories (GRA-GRPO-9B).",
      "upvotes": 122,
      "github_stars": 67,
      "github_repo": "https://github.com/InfRec-Cardinal/AAAWorld",
      "project_page": "https://bench.cardinal-agi.com/aaaworld",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2611.38800",
      "arxiv_url": "https://arxiv.org/abs/2611.38800",
      "title_ja": "AAAWorld：プロンプト1つでAAA級ゲームを生成できるか？",
      "summary_ja": "1,001個のゲームを対象に、実際のプレイ動画と人間による評価を組み合わせて、生成されたゲームの品質を多角的に測定するベンチマーク。"
    },
    {
      "id": "2611.35081",
      "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
      "abstract": "World-action models promise to turn predictive scene representations directly into driving decisions. Deploying these models on real vehicles requires processing multi-camera context and long-horizon dynamics within the onboard computation budget. The planner must also retrieve the right evidence as its trajectory hypothesis evolves. We introduce EponaX, which scales world-action modeling by rethinking how driving evidence is represented and converted into action. Our approach preserves fine-grained visual evidence, compresses calibrated surround observations into a compact multi-view representation, and jointly models these visual features with semantically aligned structured navigation. Predicting future appearance, geometry, and semantics during training encourages the shared backbone to encode long-horizon scene dynamics, while deployment retains only the trajectory pathway. For action generation, EponaX couples a compact trajectory latent with the complete backbone hierarchy, while TrajLoop updates block-local conditions as the trajectory hypothesis evolves. Trained on approximately 35K hours of real-world driving data, EponaX achieves 91.9 PDMS on NAVSIM v1 before GRPO and 92.5 PDMS after GRPO. On NAVSIM v2, it achieves 91.8 EPDMS on navtest after GRPO and a combined 48.3 EPDMS on navhard. EponaX sustains onboard planning at 10 Hz over approximately 240 km across four urban routes, averaging 3-5 safety-related driver interventions per 100 km.",
      "upvotes": 117,
      "github_stars": 16,
      "github_repo": "https://github.com/GarlicBa/EponaX",
      "project_page": "https://garlicba.github.io/EponaX/",
      "comments": 3,
      "org": "HorizonRobotics",
      "url": "https://huggingface.co/papers/2611.35081",
      "arxiv_url": "https://arxiv.org/abs/2611.35081",
      "title_ja": "EponaX：実世界でのワールド・アクションモデルの学習とデプロイ",
      "summary_ja": "多眼カメラ情報を圧縮し、ナビゲーション情報と統合することで、限られた計算資源の車両上で高度な運転判断を可能にするモデル。"
    },
    {
      "id": "2611.41434",
      "title": "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks",
      "abstract": "Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more challenging and covert safety risks. In this work, we propose an efficient framework for characterizing, evaluating, and mitigating these risks in long-horizon agent tasks. Specifically, we update the agentic safety taxonomy to accommodate emergent risks from long-horizon execution scenarios with ATBench-Pro. We further develop ManipulationArena and introduce goal manipulation attack methods, which frequently occur in long-horizon agent tasks. To identify these risks more efficiently, we train AgentDoG2, AgentDoG-Jev, and AgentDoG-Step (0.8B, 2B, 4B, 8B, and 9B parameters) for trajectory- and step-level safety evaluation, outperforming closed-source models (e.g., GPT-6.1-Sol) with almost 100x speedup compared to AgentDoG1.5. Finally, we explore a preliminary safe agentic recursive self-improvement method with AgentDoG for auto-alignment. Extensive experimental results indicate that the AgentDoG2 family and the proposed attack method achieve state-of-the-art performance in diverse and complex long-horizon agentic scenarios. All models and datasets are openly released.",
      "upvotes": 108,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://github.com/AI45Lab/AgentDoG",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.41434",
      "arxiv_url": "https://arxiv.org/abs/2611.41434",
      "title_ja": "AgentDoG2：長期タスクにおける創発的リスクのための効率的アライメント",
      "summary_ja": "長期実行されるLLMエージェント特有の安全リスクを評価・緩和するため、新たな攻撃手法とそれに対抗する軽量な防衛モデル群を提案。"
    },
    {
      "id": "2611.34821",
      "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
      "abstract": "Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matched budgets (parameters, FLOPs and KV cache). However, the reported gains still confound parameter revisit with other design choices, e.g., network shape and residual scale. We ask, what does parameter revisit itself buy? Using matched non-revisit controls, we find that parameter revisit itself buys almost nothing. We argue that revisit only offers a freedom an MoE already has, i.e., trading experts for depth (more layers, fewer experts each) at fixed parameters. First, at matched budgets, we decompose the state-of-the-art looped recipe, with revisit last. A non-revisit control retains all the gain. Most comes from network shape, and the rest from residual scale. We prove this scale acts as a lower learning rate on revisited layers. This helps under AdamW's uneven layer step sizes, but disappears under Muon, which keeps them nearly equal. Second, beyond matched budgets, we evaluate revisit by adding compute at fixed parameters. One extra visit gains more than doubling the experts. Yet without revisit, a deeper standard MoE at equal parameters and compute obtains 90.2% of that gain under Muon. Overall, gains come from network shape, the optimizer and added compute, which a standard MoE can adopt. Accordingly, we propose LoopTitan-Base as a stronger MoE baseline. Under Muon, it matches the strongest looped recipe without revisit or residual scale. We open-source LoopTitan and release 17 pretrained models (including LoopTitan-Base and the control). Our experiment record is public as GitHub issues, with predictions pre-registered and the full exploration history kept. This is our Phase 1 technical report, laying the foundation for follow-up studies.",
      "upvotes": 105,
      "github_stars": 231,
      "github_repo": "https://github.com/datamllab/LoopTitan",
      "project_page": "https://datamllab.github.io/LoopTitan/",
      "comments": 4,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34821",
      "arxiv_url": "https://arxiv.org/abs/2611.34821",
      "title_ja": "LoopTitan：MoEにおけるパラメータ再訪問の真の効果",
      "summary_ja": "MoEの層を繰り返す設計は、それ自体が性能を向上させるのではなく、固定パラメータ数での層の深さと専門家数のトレードオフを可能にする。"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "abstract": "As large language model (LLM) agents increasingly rely on external skills to solve complex tasks, effectively retrieving useful skills from large repositories has become essential. However, existing skill search methods primarily rely on the initial user request, overlooking the evolving capability needs that arise as agents execute tasks. To address this limitation, we introduce Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill. Agents use the meta-skill to autonomously formulate queries for the current step, inspect candidate skills, load suitable ones, and search again as new needs arise. Training a skill search model for this paradigm requires data that capture both what agents search for during execution and which skills help them make progress. To obtain these data, we develop a skill-grounded synthesis pipeline that produces nearly 100K executable tasks and collect trajectories from agents performing them. From these trajectories, we extract search queries and derive supervision based on skill relevance, adoption, and utility to train our skill searcher with a masked contrastive objective. We further construct complementary benchmarks for offline skill search and end-to-end task execution. Extensive experiments demonstrate that Skill-Venus improves skill search performance over corresponding base models. Notably, across three agent models, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4%, demonstrating the value of skill search aligned with agents' evolving capability needs.",
      "upvotes": 93,
      "github_stars": 18,
      "github_repo": "https://github.com/inclusionAI/Skill-Venus",
      "project_page": "https://huggingface.co/collections/inclusionAI/skill-venus",
      "comments": 4,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2611.38132",
      "arxiv_url": "https://arxiv.org/abs/2611.38132",
      "title_ja": "Skill-Venus：エージェント指向のスキル検索に向けて",
      "summary_ja": "タスク実行中に生じる新たなニーズに基づき、エージェントが自律的に適切な外部ツールを検索・取得・使用するためのメタスキル枠組み。"
    },
    {
      "id": "2611.41901",
      "title": "EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training",
      "abstract": "Data-centric recursive self-improvement (RSI) seeks to improve a model by repeatedly turning its evolving behavior into new training data. For tool-using agents, sustaining this process is more difficult because the data are executable environments: each round must preserve a coherent and tight connection from observed behavior to training intent, executable realization, and realized learning outcomes. Our analysis finds that even a capable agent frequently loses this connection, showing an incomplete understanding of model behavior, unfaithful implementation of intended environments, and ineffective use of feedback across iterations. To address these challenges, we introduce , a framework that organizes environment evolution around traceable training targets. It combines a traceable behavioral map to expose recurring patterns, iterative environment construction to faithfully realize training targets as executable environments, and target-conditioned context refinement to facilitate accumulated feedback utilization. This turns environment generation from a sequence of isolated attempts into a closed-loop data improvement process that adapts as the target model changes. Extensive experiments on τ^2-Bench, BFCL-v4, and AppWorld show that yields substantial improvements in the target model's performance, while the vanilla agent baseline shows no consistent improvement trend.",
      "upvotes": 92,
      "github_stars": 13,
      "github_repo": "https://github.com/microsoft/EnvOpt",
      "project_page": "https://microsoft.github.io/EnvOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2611.41901",
      "arxiv_url": "https://arxiv.org/abs/2611.41901",
      "title_ja": "EnvOpt：エージェントの事後学習のための閉ループ環境最適化",
      "summary_ja": "モデル自身の行動から学習データを生成する際、環境の理解と実装の不一致を解消し、自己改善を効果的に継続させるためのフレームワーク。"
    },
    {
      "id": "2612.03216",
      "title": "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model",
      "abstract": "Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains challenging. Rather than relying on independent diffusion backbones or auxiliary VAE representations, we introduce Beers, an end-to-end UMM that directly preserves the native visual encoder and language backbone of a pretrained VLM, fully sharing multimodal computation across understanding, generation, and editing. To address the challenges of direct RGB prediction, we introduce a Dimension Bottleneck into the gated detail-residual pathway and append three Transformer blocks in the pixel prediction head. Furthermore, we construct a progressive training paradigm by incorporating Masked Image Reconstruction during pretraining and continuously co-training on instruction-based editing, which mitigates task conflicts, enables a smooth transfer from understanding to generation, and unlocks zero-shot generalization to multi-turn image editing. Extensive experiments demonstrate that Beers achieves state-of-the-art generation performance among UMMs of comparable scale while nearly fully preserving the VLM's understanding capabilities.",
      "upvotes": 91,
      "github_stars": 30,
      "github_repo": "https://github.com/ernie-research/Beers",
      "project_page": "https://ernie-research.github.io/Beers/",
      "comments": 2,
      "org": "ernie-research",
      "url": "https://huggingface.co/papers/2612.03216",
      "arxiv_url": "https://arxiv.org/abs/2612.03216",
      "title_ja": "Beers：学習済み視覚言語モデルにおけるピクセル空間生成の解放",
      "summary_ja": "外部の拡散モデルを使わず、VLMの構造を維持したまま、画像理解・生成・編集を単一の計算パスで実現する統合型マルチモーダルモデル。"
    },
    {
      "id": "2611.36464",
      "title": "EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory",
      "abstract": "Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, information acquisition, and subsequent decisions through a common execution interface. We introduce EmbodiedExploreGym, a configurable 3D interactive environment built on UnrealZoo for constructing and evaluating embodied tasks. The Gym provides first-person observations and a unified tool interface that handles spatial computation and path execution, so evaluation can focus on task planning. Within this environment, we construct EmbodiedExploreBench, comprising 307 validated tasks covering 12 task types in 11 indoor and outdoor scenes. Evaluation of 12 MLLMs on this benchmark measures sustained task execution, with the strongest model, Gemini-4-Argon, completing 67.43% of tasks. Long-term memory distinguishes model performance, and the rankings by subtask completion and overall task success reveal the importance of coordinating execution across task stages. These findings identify priorities for developing embodied agents powered by MLLMs that can reliably plan and complete these tasks.",
      "upvotes": 88,
      "github_stars": 15,
      "github_repo": "https://github.com/NJU-LINK/EmbodiedExploreGym",
      "project_page": "https://nju-link.github.io/EmbodiedExploreGym.github.io/",
      "comments": 5,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2611.36464",
      "arxiv_url": "https://arxiv.org/abs/2611.36464",
      "title_ja": "EmbodiedExploreGym：探索、相互作用、メモリによる身体的タスクの完遂",
      "summary_ja": "3D環境での一人称視点と統一ツールを提供し、MLLMが空間探索や情報収集を伴う複雑な長期タスクを計画・実行できるかを評価する基盤。"
    },
    {
      "id": "2611.24578",
      "title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization",
      "abstract": "Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward the model itself. However, existing RSI still faces key challenges, including harness-bound gains that stay outside the base model, black-box supervision that reads only the model's outputs, and imprecise edits whose site and strength are fixed in advance. To address these challenges, we propose BaseRSI, a new paradigm of Recursive Harness Internalization: the base model improves its harness, then writes what the harness adds into its own weights through training-free edits, round after round on its own responses. To support this paradigm, we introduce ReGap, a mechanism that supervises every transformer block with the high-dimensional activation difference that the harness makes at that block alone, and updates the block's weights along this signal in a low-dimensional subspace. Building on this mechanism, we further propose ReKey, an algorithm that writes this signal by regression into a few key-value neurons of every block, and measures the site and strength of each edit on the model's own responses. Moreover, the base model fills every role of this recursion with forward passes alone, and its edits, written at different sites, compose in one checkpoint without refitting. Experimental results on ten visual reasoning benchmarks show that BaseRSI consistently improves a base vision-language model both in distribution and on held-out benchmarks. Our code is available at https://github.com/beita6969/BaseRSI.",
      "upvotes": 85,
      "github_stars": 42,
      "github_repo": "https://github.com/beita6969/BaseRSI",
      "project_page": "https://beita6969.github.io/BaseRSI/",
      "comments": 6,
      "org": "Chinese University of Hong Kong, Shenzhen",
      "url": "https://huggingface.co/papers/2611.24578",
      "arxiv_url": "https://arxiv.org/abs/2611.24578",
      "title_ja": "BaseRSI：内部化によるベース視覚言語モデルの再帰的自己改善",
      "summary_ja": "外部ツールやプロンプトによる改善を、学習なしの重み編集によってモデル自身の能力として繰り返し取り込んでいく新しい自己改善手法。"
    },
    {
      "id": "2611.37452",
      "title": "When Does Temporal Grounding Help Video Reasoning?",
      "abstract": "Temporally Grounded Reasoning (TGR) models first predict the video spans that support their answer, and then answer the question. Whether the answer actually depends on these spans is still unclear, and existing benchmarks were not designed to measure this dependence, which we call grounding reliance. We study this by introducing ReliaNeedle, a controlled needle-in-a-haystack benchmark whose answers require the visual evidence inside the annotated span. To measure reliance without ground-truth span annotations, we introduce ReGAP, which compares the confidence change after deleting the predicted span with that after deleting equally long random segments, and validate it on ReliaNeedle. Despite strong results on standard metrics, most TGR models rely on their predicted spans less than their pretrained backbones do. We trace this weakness to training data and recipes. For the data, we introduce RelyGen to annotate VideoQA pairs with correctly located, necessary evidence spans; training on just 20k such samples more than doubles ReGAP. Our training analysis shows that supervised initialization is needed to couple answering with localization. Subsequent reinforcement learning with a grounding-only reward improves both reliance and accuracy, whereas rewarding answers erodes reliance. Finally, better temporal grounding improves accuracy only for high-reliance models, showing that temporal grounding helps video reasoning only when the answer relies on it.",
      "upvotes": 75,
      "github_stars": 51,
      "github_repo": "https://github.com/shuyansy/TGR-Reliance",
      "project_page": "https://shuyansy.github.io/TGR-Reliance/",
      "comments": 4,
      "org": "Multimedia and Human Understanding Group",
      "url": "https://huggingface.co/papers/2611.37452",
      "arxiv_url": "https://arxiv.org/abs/2611.37452",
      "title_ja": "Temporal Groundingはいつビデオ推論を助けるのか？",
      "summary_ja": "ビデオの特定区間の特定が回答に寄与しているかを、情報の削除による確信度の変化で測定し、根拠への依存度を評価する手法を提案。"
    },
    {
      "id": "2612.02431",
      "title": "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback",
      "abstract": "Evaluating open-ended outputs requires task-dependent judgments across multiple aspects of quality that must be balanced in context. Existing proxy metrics and model-based evaluators do not consistently align with human preferences. Although humans can often identify the better of two outputs, converting those judgments into an effective evaluation procedure remains difficult. We present EvalOpt, a framework that evolves evaluators for open-ended tasks from human feedback while keeping base-model weights fixed. EvalOpt combines disagreement-based preference mining with depth-first evaluator evolution. It maintains a promising improvement direction across revisions until diagnostics support moving on or a rejection or resource limit is reached, while unsuccessful candidates guide further revisions without replacing the best evaluator retained on validation data. Across 19 domains, EvalOpt achieves 69.6% held-out decisive-pair accuracy, outperforming the initial Seed evaluator and GEPA, the strongest baseline, by 8.0 and 5.5 percentage points under matched feedback and search budgets. On four analysis domains, it exceeds fixed-patience continuation by 3.9 points, while preference mining improves over random sampling by 1.8 points in existing-label replay at the same feedback budget. Independent blinded judgments favor EvalOpt-guided over Seed-guided outputs at tie-aware preference rates of 60.8% for critique-guided refinement and 59.1% for reward-guided training.",
      "upvotes": 69,
      "github_stars": 19,
      "github_repo": "https://github.com/microsoft/EvalOpt",
      "project_page": "https://microsoft.github.io/EvalOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02431",
      "arxiv_url": "https://arxiv.org/abs/2612.02431",
      "title_ja": "EvalOpt：人間からのフィードバックによるオープンエンドタスク評価器の進化",
      "summary_ja": "モデルの重みを変えずに、人間による一対比較の判断傾向を分析し、タスクに適した評価手順を反復的に構築・洗練するフレームワーク。"
    },
    {
      "id": "2611.36088",
      "title": "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
      "abstract": "Short-term visual quality and action following offer limited evidence of whether an interactive world model remains reliable during extended use. We introduce LongWM-Bench, a benchmark of 300 tasks with target rollout durations of 60-180 seconds. Two task suites evaluate sustained control and revisit memory through combined inputs, repeated changes in control, and six families of trajectories with delayed and repeated revisits. We combine automatic visual and motion measurements with checklists tailored to each scene to assess visual quality, temporal consistency, revisit retention, physical and causal validity, and camera responses to actions. Evaluating 12 interactive world models reveals distinct capability profiles: models with similar appearance consistency differ substantially in revisit retention, while accurate camera responses can coexist with weak physical and causal validity. Coherent scene evolution remains a common weakness in our evaluation. These findings highlight the need to evaluate whether generated worlds remain controllable, retain previously observed content, and evolve coherently throughout interaction.",
      "upvotes": 63,
      "github_stars": 9,
      "github_repo": "https://github.com/NJU-LINK/LongWM-Bench",
      "project_page": "https://github.com/NJU-LINK/LongWM-Bench",
      "comments": 3,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2611.36088",
      "arxiv_url": "https://arxiv.org/abs/2611.36088",
      "title_ja": "LongWM-Bench：長期相互作用における永続的かつ移動可能な世界の評価",
      "summary_ja": "最大180秒の長期操作や再訪問を伴うタスクを通じて、インタラクティブな世界モデルの視覚的一貫性や物理的正当性を多角的に検証する。"
    },
    {
      "id": "2611.38006",
      "title": "MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?",
      "abstract": "Multimodal agents increasingly do visual work, yet their vision is evaluated by answering questions about images or by computing results with operators and pretrained models, which credits a stated answer or the tools rather than the agent's own perception. We introduce MarrBench, which poses classic vision tasks to generalist agents under one rule: the image reaches only the model's vision encoder, and the result map must be drawn by a program the agent writes, re-executed without images and scored against hidden ground truth. The suite comprises 54 tasks in eight families: detecting edges and restoring strokes; grouping pixels into parts and instances; separating surfaces, reflectance, and illumination; inferring occluded structure; estimating motion and cross-frame correspondence; restoring warped or degraded images; parsing layouts and graphics; and extracting structures from scientific imagery. Each task is scored by two to five checkpoints with fixed task-specific weights that prioritize the defining pixel geometry of dense outputs. Across ten high-effort multimodal models, Gemini 4 Argon leads with 65.2/100, followed by Claude Opus 5.5 and GPT-6.1 Sol at 60.2. Every model earns 14.0--36.4 points more coarse- than pixel-level credit within the same tasks, so recognition remains substantially easier than pixel delineation.",
      "upvotes": 62,
      "github_stars": 19,
      "github_repo": "https://github.com/OceanMind-Lab/MarrBench",
      "project_page": "https://ocean-mind-lab.github.io/projects/marrbench/",
      "comments": 5,
      "org": "HKUST",
      "url": "https://huggingface.co/papers/2611.38006",
      "arxiv_url": "https://arxiv.org/abs/2611.38006",
      "title_ja": "MarrBench：マルチモーダルエージェントは古典的視覚タスクを解けるか？",
      "summary_ja": "外部ツールを使わず、モデルの視覚のみでエッジ検出や物体分離を行うコードを記述させ、その知覚能力を厳密に評価するベンチマーク。"
    },
    {
      "id": "2612.03900",
      "title": "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models",
      "abstract": "Reinforcement learning (RL) directly on few-step generators reduces rollout cost and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rely on pretrained teachers, composite training objectives, reward gradients or learned proxies, or explicit policy likelihoods. To eliminate these dependencies, we introduce DiffusionPOND, an online RL framework for few-step generators based solely on distribution matching over rollouts from the evolving policy. Using black-box rewards, DiffusionPOND ranks rollouts into positive and negative distributions and matches a mixture of the online and negative distributions to the positive target, pulling the generator toward high-reward outputs while pushing it away from low-reward ones. In text-to-image RL at four function evaluations (NFE = 4) on SD3.5-M-Turbo, DiffusionPOND leads few-step baselines on six of seven metrics and ranks among the top two methods on five of seven metrics against 40-step RL baselines. In text-to-video RL at NFE = 4 on Wan2.1, DiffusionPOND outperforms both multi-step and few-step baselines at 1.3B with a VBench score of 84.25, and scales to 14B to improve Gemini-judged test-set video quality by 20.1% over the four-step initialization and 10.9% over the 50-step base model. Scaling further to 33B MiniMax-H3 for joint audio-video RL at NFE = 6, DiffusionPOND effectively reinforces the Pika initialization and achieves competitive performance among open-source few-step H3 models. Beyond bidirectional generators, DiffusionPOND also directly reinforces autoregressive video models, providing a simple and scalable RL framework across few-step generative paradigms. Project page: https://zhenglin-cheng.com/diffusion_pond",
      "upvotes": 61,
      "github_stars": 24,
      "github_repo": "https://github.com/Tencent-TEXCH/DiffusionPOND",
      "project_page": "https://zhenglin-cheng.com/diffusion_pond",
      "comments": 2,
      "org": "Tencent Games Central Tech",
      "url": "https://huggingface.co/papers/2612.03900",
      "arxiv_url": "https://arxiv.org/abs/2612.03900",
      "title_ja": "DiffusionPOND：少数ステップ拡散モデルのためのスケーラブルなオンライン強化学習",
      "summary_ja": "教師モデルや複雑な目的関数を必要とせず、自身の行動結果の良し悪しを比較する分布マッチングのみで効率的に学習する強化学習手法。"
    },
    {
      "id": "2611.28878",
      "title": "Eidetic Code World Model",
      "abstract": "Executable code can preserve a world's structural layout, yet video renderers frequently alter the appearance of previously visited places once they leave the camera view. We present Paintress, a code-conditioned world model that couples an executable geometric proxy with an independently parameterized 3D Gaussian appearance memory in a shared metric coordinate frame. While the proxy enforces structural and visibility constraints, 3D Gaussians capture the visual realization synthesized by emitted observations. To balance stable incremental fusion with consistent readout, Paintress separates writing from reading: newly emitted frames update a persistent raw Gaussian map under confidence-gated selection, whereas a cloned reader copy is globally refined against the observation archive and rendered with coverage masks to condition generation. We also introduce Expedition-33, a benchmark for generated-appearance retention across 11 static scenes, five route families, and 15, 30, and 60 s target absences (165 settings per system). Excluded from the opening image, targets are synthesized during a shared prefix and scored against each system's own first visit at matched return cameras. Across ten systems (1,650 videos), Paintress achieves 0.1220 ROI-LPIPS, 0.0613 MAE, and 52.12% detail retention (vs. 0.2731, 0.1401, and 10.91% for CWM), with lower discrepancy at 60 s (0.1630) than CWM, AgentGarten, and Lyra 2.0 achieve at 15 s.",
      "upvotes": 61,
      "github_stars": 1,
      "github_repo": "https://github.com/Gabrielinger/Eidetic-Code-World-Model",
      "project_page": "https://gabrielinger.github.io/Eidetic-Code-World-Model/",
      "comments": 3,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2611.28878",
      "arxiv_url": "https://arxiv.org/abs/2611.28878",
      "title_ja": "Eidetic Code World Model：記憶に基づくコード駆動型世界モデル",
      "summary_ja": "実行可能なコードによる幾何構造と、3Dガウス表現による外観メモリを分離・連携させることで、視点移動しても矛盾しない一貫した世界を生成。"
    },
    {
      "id": "2612.04349",
      "title": "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding",
      "abstract": "Understanding motion and evolving spatial relationships in 3D remains challenging for multimodal large language models (MLLMs). 3D trajectories provide explicit motion evidence for such 4D understanding, but from whose motion and which perspective should MLLMs see? Our controlled study shows that providing world coordinate trajectories yields only limited gains in 4D question answering (QA). Expressing the same motion from the perspective aligned with the question, however, substantially improves the performance. This finding motivates Quartet4D, a framework that constructs and learns to use question-aligned relative trajectories for 4D QA. Its grounding module identifies the target and required perspective for trajectory construction, while Trajectory-QA MLLM uses the resulting motion evidence to answer questions. Experiments on DSI-Bench and VLM4D demonstrate consistent improvements over geometry-enhanced models. These gains show that expressing motion directly from the question's perspective helps MLLMs learn to digest 3D trajectory evidence more effectively for 4D QA.",
      "upvotes": 58,
      "github_stars": 10,
      "github_repo": "https://github.com/cvlab-kaist/Quartet4D",
      "project_page": "https://cvlab-kaist.github.io/Quartet4D/",
      "comments": 1,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.04349",
      "arxiv_url": "https://arxiv.org/abs/2612.04349",
      "title_ja": "Quartet4D：質問に応じた相対軌道による4D理解の向上",
      "summary_ja": "3D空間の動きを質問の視点に合わせた相対的な軌道情報として与えることで、MLLMの動的な空間関係や動作の理解能力を大幅に高める手法。"
    },
    {
      "id": "2612.02084",
      "title": "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation",
      "abstract": "Assistants for everyday life and scientific work must engage with users in real time while carrying out tasks that can take substantially longer than a conversational response. We present Sage-Interaction, an interaction omni-model that combines full-duplex communication with agentic task delegation through asynchronous background execution. To train Sage-Interaction, we develop a role-playing multi-agent system that generates interaction data from real-world scenarios, such as travel planning and scientific calculation. We further introduce an asymmetric objective for audio-video supervision to account for denser audio signals and sparser video signals. At inference time, a real-time frontend delegates longer-running tasks to a backend while continuing to interact with the user; the frontend then incorporates returned results into the ongoing conversation. Across full-duplex audio evaluations, Sage-Interaction achieves state-of-the-art performance on FD-Bench V1.5 with an aggregate score of 80.73 and a turn-taking latency of 1.29 seconds. It also achieves strong performance on streaming video understanding, leading open-source video models. On agentic tasks, it achieves state-of-the-art delegation F1 on Daily Delegation, with a time-to-speech latency of 1.02 seconds.",
      "upvotes": 58,
      "github_stars": 108,
      "github_repo": "https://github.com/InternLM/Sage-Interaction",
      "project_page": "https://internlm.github.io/Sage-Interaction/",
      "comments": 3,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02084",
      "arxiv_url": "https://arxiv.org/abs/2612.02084",
      "title_ja": "Sage-Interaction：エージェント的タスク委譲を備えた全方位対話モデル",
      "summary_ja": "リアルタイムの音声・映像対話を行いながら、時間のかかる複雑なタスクをバックグラウンドで並行して実行できるアシスタントモデル。"
    },
    {
      "id": "2611.40972",
      "title": "DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video",
      "abstract": "Vision-language models (VLMs) have made steady progress as in-vehicle driving assistants, yet existing evaluations largely remain offline, focusing on perception and short-term reasoning over pre-recorded driving scenes. A complementary capability is still underexplored: whether a model can continuously monitor a causal driving video stream and issue a calibrated alert when a user-specified condition is met. Existing driving benchmarks mainly assess reactive understanding, while recent streaming video benchmarks are developed largely outside the driving domain. To this end, we introduce DriveStreamBench, a driving and streaming video benchmark that organizes this capability spectrum into four cognitive levels constructed from a shared pool of driving events, to support level-wise capability profiling and gated evaluation. We evaluate various vision-language models along with DriveStream-SFT, a supervised reference baseline trained on the benchmark's training split, under a unified streaming protocol. DriveStreamBench tests a basic but necessary capability, and all evaluated models fall short of it; current vision-language models are not yet ready for user-conditioned alerting in driving. Resources are available at https://github.com/AMAP-ML/DriveStreamBench and https://github.com/AMAP-ML/DriveStreamBench/releases.",
      "upvotes": 57,
      "github_stars": 63,
      "github_repo": "https://github.com/AMAP-ML/DriveStreamBench",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2611.40972",
      "arxiv_url": "https://arxiv.org/abs/2611.40972",
      "title_ja": "DriveStreamBench：車載動画ストリームにおける条件付き通知の評価",
      "summary_ja": "走行中の動画を継続的に監視し、ユーザーが指定した条件を満たした瞬間に適切な警告を出せるかを評価するストリーミング性能ベンチマーク。"
    },
    {
      "id": "2612.01413",
      "title": "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities",
      "abstract": "Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation increasingly promising. However, whether current systems can build a complete, complex game remains unclear, as the long production pipeline makes end-to-end evaluation difficult and existing benchmarks cover only short or narrowly scoped game-generation tasks. We present 3AGameFactory-GameBench, a full-cycle game benchmark and, to our knowledge, the first to evaluate the capability of current models to build games across the entire production pipeline. Rather than judging only the final outcome, 3AGameFactory-GameBench decomposes game production into three stages: white-box construction, standalone asset generation, and playtesting with refinement. This design enables stage-level diagnosis while retaining the final integrated game as the ultimate evaluation target. We construct multiple complex game-production cases that cover a wide range of assets and refinement tests, and evaluate LLM-based agents and state-of-the-art generative models at each stage. Our results show that current systems remain far from reliably producing complete games: reference consistency remains generally weak, while white-box quality varies substantially across models. Moreover, high-quality standalone assets do not guarantee successful integration into a playable game. We hope 3AGameFactory-GameBench provides a foundation for diagnosing bottlenecks and guiding future research on full-cycle game generation.",
      "upvotes": 55,
      "github_stars": 1574,
      "github_repo": "https://github.com/OpenDCAI/GameFactory-3A",
      "project_page": "",
      "comments": 1,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2612.01413",
      "arxiv_url": "https://arxiv.org/abs/2612.01413",
      "title_ja": "3AGameFactory-GameBench：実世界ゲーム開発能力の評価ベンチマーク",
      "summary_ja": "企画からアセット作成、プログラミングまでの全工程を分割評価し、LLMが複雑なゲームを構築できるかを包括的に測定する。"
    },
    {
      "id": "2611.41909",
      "title": "Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation",
      "abstract": "Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible cross-event transitions and repetitive within-event behaviors, lacking explicit semantic reasoning and long-horizon planning. We introduce Semantic Forcing, a streaming framework that integrates high-level semantic evolution modeling into causal video synthesis. An autoregressive language model planner continuously predicts spatiotemporally aligned visual semantic tokens, with context-aware chain-of-thought reasoning to bridge incoming instructions with evolving visual context. In parallel, a causal diffusion transformer renderer synthesizes video chunks from streaming semantics, leveraging semantic-guided memory retrieval for long-range consistency. To support training, we construct EventVid, an event-centric dataset comprising 2.5M single-event and 245K multi-event videos with fine-grained annotations. Experiments demonstrate superior semantic coherence, instruction following, and visual quality over existing streaming approaches.",
      "upvotes": 55,
      "github_stars": 13,
      "github_repo": "https://github.com/KlingAIResearch/Semantic-Forcing",
      "project_page": "https://hjrphoebus.github.io/Semantic-Forcing/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2611.41909",
      "arxiv_url": "https://arxiv.org/abs/2611.41909",
      "title_ja": "Semantic Forcing：インタラクティブビデオ生成のための意味的推移の展開",
      "summary_ja": "言語モデルによる計画で高レベルな意味情報を予測し、テキスト指示に合わせてビデオの内容を破綻なく継続的に変化させる生成フレームワーク。"
    },
    {
      "id": "2612.02356",
      "title": "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem",
      "abstract": "Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness configuration across domain resources and runtime controls. Here we introduce Sage-Med-Harness, an open framework that builds medical agents on demand by pairing a unified component ecosystem with a co-evolving harness composer. The ecosystem standardizes over 10,000 medical components, combining open-source domain resources with runtime controls extracted from published studies. It audits each component for runnability and safety, and links dependencies, compatibility, and alternatives in a relation graph. For each task, the composer queries this graph to assemble a candidate agent, and an independent evaluator reviews trial runs to guide revisions before verified configurations return to the ecosystem for reuse. We applied Sage-Med-Harness in five case studies spanning cancer target prioritization, clinical trial analysis, viral genomics, clinical diagnosis, and digital pathology. Notably, assembled agents surpassed the per-rank best of 74 nucleotide foundation models across all five viral taxonomic ranks on ViroBench (85.8% versus 76.0% Macro-F1), and reproduced AI-based PD-L1 whole-slide scoring with 0.930 intraclass correlation against pathologist scores. More broadly, Sage-Med-Harness turns community-wide biomedical advances and verified workflows into an open, continually evolving foundation for generalist medical AI.",
      "upvotes": 53,
      "github_stars": 15,
      "github_repo": "https://github.com/uni-medical/Sage-Med-Harness",
      "project_page": "https://uni-medical.github.io/sage-med-harness-homepage/",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02356",
      "arxiv_url": "https://arxiv.org/abs/2612.02356",
      "title_ja": "Sage-Med-Harness：進化するコンポーネントによる医療エージェントの拡張",
      "summary_ja": "1万件以上の医療リソースを標準化し、タスクに応じて安全で実行可能な実行環境を自動構成して高度な医療エージェントを構築する基盤。"
    },
    {
      "id": "2611.38151",
      "title": "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation",
      "abstract": "Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/",
      "upvotes": 52,
      "github_stars": 199,
      "github_repo": "https://github.com/Steller-Chen/VideoRSI-code",
      "project_page": "https://steller-chen.github.io/VideoRSI/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.38151",
      "arxiv_url": "https://arxiv.org/abs/2611.38151",
      "title_ja": "VideoRSI：コードからビデオを生成する際の検証可能な自己改善",
      "summary_ja": "3Dシーンを記述するプログラム自体を検証・修正することで、2D画像判別では見逃される幾何学的・物理的誤りを排除し、生成精度を高める手法。"
    },
    {
      "id": "2611.32172",
      "title": "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?",
      "abstract": "MediaStormBench is a multimodal benchmark for real-world film and television production, with each subset drawn from MediaStorm's day-to-day work. We release its first subset, MediaStormBench-CameraLog (CameraLogBench), on a common foundational task in footage ingest and initial color grading: identifying the Log curve of a clip without metadata. Cameras record Log footage by compressing a wide range of scene light into code values with a vendor-defined logarithmic curve, and color can be restored correctly only once that curve is known. The curve, however, is recorded only in file metadata, easily lost in transcoding and team hand-offs. A colorist then has to try candidate curves one by one against a waveform scope, and a wrong choice shifts the tones and colors of the whole clip. Recovering the curve from the image alone is challenging, because vendor curves cluster tightly in code value and are coupled with unknown exposure. CameraLogBench is built on professionally shot footage and tests whether multimodal models can identify the curve, with a probe that removes the correct option to expose guessing from priors. Because every candidate curve is strictly defined by a published vendor formula, we derive four controls from one implementation of these formulas: graded negatives, synthetic frames of identical scenes, in-context specification digests, and a training-free formula baseline, which together decouple semantic priors from photometric measurement. Across 11 models, real-footage accuracy barely exceeds always guessing the most frequent curve; when the correct option is removed, models almost never abstain, revealing heavy reliance on scene and brand priors. Supplying the vendor specification sharply improves recognition on calibrated charts but hardly helps on natural images without a photometric reference, exposing a gap between reading a specification and measuring pixels.",
      "upvotes": 52,
      "github_stars": 111,
      "github_repo": "https://github.com/MediaStorm-Tech/MediaStormBench",
      "project_page": "https://tech.ysjf.com/mediastormbench/",
      "comments": 2,
      "org": "MediaStorm Tech",
      "url": "https://huggingface.co/papers/2611.32172",
      "arxiv_url": "https://arxiv.org/abs/2611.32172",
      "title_ja": "CameraLogBench：マルチモーダルモデルによるカメラのLog曲線の識別",
      "summary_ja": "映像制作において重要な、メタデータが欠落した動画素材から正しいLog特性を推測し、適切な色補正を可能にする能力を評価するタスク。"
    },
    {
      "id": "2611.37375",
      "title": "LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model",
      "abstract": "A visual agent acts on what it sees, and needs to observe at each step to make fast and scene-grounded decisions. However, existing System-1 decision models risk disrupting visual-semantic representations through reused vocabulary tokens, struggle to capture option interactions without order sensitivity, and scale poorly to large option sets. Thus, we introduce LightDecision-1, a family of 4B and 27B open-vocabulary multimodal System-1 decision models that produce a probability distribution over a variable set of natural-language options in a single forward pass. These options can describe actions or answers. Specifically, the backbone encodes each option in a separate branch that shares the same multimodal state and query. A permutation-equivariant attention head compares options jointly so that reordering the options preserves the probability assigned to each one. During the post-training phase, we first apply supervised fine-tuning on hard and soft labels to establish the decision format. Then, we apply reinforcement learning for calibrated decisions with unbiased gradient estimates, sampling multiple options in parallel to improve calibration and training efficiency. Extensive experiments show strong results at both scales. Notably, the 27B model achieves 41.33% progress on GameWorld and 48.67% success on EmbodiedBench-Habitat, exceeding the strongest baselines by 5.3 and 1.3 points. Further analyses confirm sub-second latency, superior calibration, order invariance, action-set scaling, and inference speedup.",
      "upvotes": 51,
      "github_stars": 36,
      "github_repo": "https://github.com/LightDecision/lightdecision-1",
      "project_page": "https://lightdecision.github.io/",
      "comments": 4,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2611.37375",
      "arxiv_url": "https://arxiv.org/abs/2611.37375",
      "title_ja": "LightDecision-1：オープン語彙の確率的マルチモーダル意思決定モデル",
      "summary_ja": "一度の順伝播で多数の選択肢に対する確率分布を算出でき、選択肢の順序に左右されず高速かつ柔軟に判断を下せるエージェント用意思決定モデル。"
    },
    {
      "id": "2611.37932",
      "title": "Mundo: Towards Customizable World Models",
      "abstract": "World models simulate how environments evolve under actions and physical conditions. Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and physical properties that determine an interaction. We present Mundo, a customizable world model that represents objects and their physical properties in an editable, executable scene program. Given context views of a scene, a vision-language agent recovers the object layout and refines it through automatic visual verification and numerical fitting. The program separates spatial layout and physical properties from appearance, allowing a coarse geometric proxy to support interaction while the images retain scene detail. Executing the program computes motion and contact under specified actions, forces, and physical settings. The resulting states are rendered as proxy frames that guide a video model, with the context views providing appearance references. Mundo supports spatial exploration and controllable physical simulation, while outperforming existing methods in 3D proxy reconstruction and camera-controlled video generation.",
      "upvotes": 49,
      "github_stars": 396,
      "github_repo": "https://github.com/Luo-Yihang/Mundo",
      "project_page": "https://mundo-world-model.github.io/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.37932",
      "arxiv_url": "https://arxiv.org/abs/2611.37932",
      "title_ja": "Mundo：カスタマイズ可能な世界モデルに向けて",
      "summary_ja": "シーンを編集可能なプログラムとして表現し、物体の配置や物理特性を直接操作することで、現実的な相互作用シミュレーションを可能にする手法。"
    },
    {
      "id": "2612.02557",
      "title": "Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning",
      "abstract": "We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. Both models issue end-effector commands directly from task instructions, visual observa- tions, and robot state. We train Neso-27B through simulated interaction on LIBERO-Spatial tasks, without expert demonstrations or external action policies. To facilitate efficient reinforcement learning (RL) for Neso-27B, we devise Neso-RL that uses a tree-structured curriculum to accelerate exploration on full tasks, verifiable task progress to address sparse rewards, and staged context annealing to reduce the cost of long rollouts. We further distill the successful RL rollouts of Neso-27B into Neso-4B and refine it with RL to enable local deployment of RUA. On LIBERO-Spatial, post-training raises the success rate of Neso-27B from 0.2% to 70.6%, and the 4B model even reaches 71.6%. In addition, Neso-27B shows strong robustness to various task perturbations, obtaining 67.8% and 68.2% success rates on the Spatial subsets of LIBERO-Plus and LIBERO-PRO, respectively. More surprisingly, although trained only on a single-arm Franka in simulation, it achieves 60.0% zero-shot success rate on the general-pickup task of RoboDojo (dual-arm ARX-X5 in simulation) and succeeds in 12 of 40 trials on four unseen real-robot tasks (OpenARM). This study provides an efficient approach for robot-use agent training, showing promising potential for scaling and generalizing to demanding real-world tasks",
      "upvotes": 45,
      "github_stars": 84,
      "github_repo": "https://github.com/molinx-ai/Neso",
      "project_page": "https://molinx.com/research/neso/",
      "comments": 2,
      "org": "MolinX",
      "url": "https://huggingface.co/papers/2612.02557",
      "arxiv_url": "https://arxiv.org/abs/2612.02557",
      "title_ja": "Neso：強化学習によるLLMへの効率的なロボット操作能力の付与",
      "summary_ja": "模範データなしのシミュレーション環境での強化学習と効率的な学習カリキュラムにより、直接コマンドを発行できる高性能なロボット操作モデル。"
    },
    {
      "id": "2611.40933",
      "title": "LiveCue: Your VLM Is Secretly a Proactive Streaming Assistant",
      "abstract": "Streaming video assistants must follow ongoing user tasks and decide whether, when, and what to report as events unfold. These requirements differ from the query-driven generation paradigm of conventional vision-language models (VLMs), and recent approaches increasingly develop this capability through specialized streaming training. We revisit this trend and ask how far general-purpose VLMs can go without any additional training. We first provide a comprehensive analysis of the paradigm difference and of how these models behave when moving from query-driven responses to continuous proactive interaction. Our analysis shows that existing VLMs can already produce strong task-relevant answers, while struggling to translate this ability into reliable continuous interaction: their reports are not consistently shaped by user intent, task progress, and prior deliveries. Guided by this analysis, we introduce LiveCue, a training-free harness built from a few simple designs that organize the existing capabilities of frozen VLMs. LiveCue selects reusable interaction specifications according to user intent and commits each delivered response to task-appropriate state while pacing subsequent inference, guiding when to wait, respond, or provide an update. Without any training, LiveCue leads all compared streaming-trained models and agent frameworks on six proactive interaction benchmarks, and it improves consistently across three VLMs as the backbone becomes more capable. These findings show that general-purpose VLMs already hold much of what proactive interaction requires and lack mainly its organization; once organized, they form a strong and often overlooked basis against whicch the gains of specialized streaming training can be measured.",
      "upvotes": 44,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mcg-nju.github.io/LiveCue/",
      "comments": 1,
      "org": "Multimedia Computing Group-Nanjing University",
      "url": "https://huggingface.co/papers/2611.40933",
      "arxiv_url": "https://arxiv.org/abs/2611.40933",
      "title_ja": "LiveCue：VLMに秘められた能動的なストリーミングアシスタント能力",
      "summary_ja": "追加学習なしの汎用VLMでも、プロンプトの工夫次第で動画を監視し自律的に適切なタイミングで報告を行う能動的アシスタントになり得ることを実証。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Baidu Open-Sources Unlimited-SVG to Turn Any Photo Into Editable Vector Code",
      "summary": "Baidu open-sources a 3.3B mixture-of-experts model that redraws any image as a structured, editable SVG using just 0.5B active parameters. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/baidu-open-sources-unlimited-svg-to-turn-any-photo-into-editable-vector-code?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T05:18:16+09:00",
      "title_ja": "BaiduがUnlimited-SVGをオープンソース化",
      "summary_ja": "0.5Bのアクティブパラメータで、あらゆる写真を編集可能なSVGコードに変換できる3.3BのMoEモデルを公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "BitMark's AI Watermark Cracks Under Forgery, Threatening Authentic Images",
      "summary": "A new study breaks watermarks on autoregressive image generators, showing authentic photos can be disguised as AI output to dodge dataset filtering. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/bitmark-s-ai-watermark-cracks-under-forgery-threatening-authentic-images?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T04:17:36+09:00",
      "title_ja": "BitMarkのAI透かし、偽造攻撃で突破される脆弱性が判明",
      "summary_ja": "自動回帰型画像生成器の透かしを破り、本物の写真をAI出力に見せかけてデータセットのフィルタリングを回避できることが示された。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Four Verification Layers to Cut an AI PR Backlog",
      "summary": "Across 655 companies in a Harvard study, AI review bots left human code review jammed. Here is the bottom-up order engineering teams use across lint rules, mutation tests, protected gates, and isolated specs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/tutorial/four-verification-layers-to-cut-an-ai-pr-backlog?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T03:50:00+09:00",
      "title_ja": "AIによるPRのバックログを解消する4つの検証レイヤー",
      "summary_ja": "AIレビューボットによるコードレビューの停滞を、lintルールや隔離された仕様など4段階の検証レイヤーで効率化する手法。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Google Labs' Pillowfort Turns Hand-Drawn Sketches Into Playable Games",
      "summary": "Google Labs releases Pillowfort, a Gemini 4 powered web canvas that turns sketches, text, or remixes into playable 2D and 3D games. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/google-labs-pillowfort-turns-hand-drawn-sketches-into-playable-games?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T03:17:46+09:00",
      "title_ja": "Google Labs、手描きのスケッチをゲームに変える「Pillowfort」を発表",
      "summary_ja": "Gemini 4を搭載し、スケッチやテキスト、リミックスから遊べる2Dおよび3Dゲームを生成できるウェブキャンバス。"
    },
    {
      "lab": "AlphaSignal",
      "title": "IBM's Granite Docling V2 Parses Documents at 95.8% Accuracy on a Single GPU",
      "summary": "IBM's new 2.2B vision-language model turns any document page into structured markup with 95.8% text accuracy, runs locally, Apache-licensed. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ibm-s-granite-docling-v2-parses-documents-at-95-8-accuracy-on-a-single-gpu?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T03:17:19+09:00",
      "title_ja": "IBM、単一GPUで95.8%の精度を誇るGranite Docling V2を発表",
      "summary_ja": "文書を構造化マークアップに変換する2.2Bの視覚言語モデル。ローカル動作が可能でApacheライセンスで提供。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Black Forest Labs' FLUX 3.1 Image Generates 1MP Photos in 3 Seconds",
      "summary": "Black Forest Labs released FLUX 3.1 Image, generating and editing at up to 4K in about 3 seconds with licensable weights. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/black-forest-labs-flux-3-1-image-generates-1mp-photos-in-3-seconds?utm_source=rss&utm_medium=feed",
      "published": "2026-12-04T03:09:20+09:00",
      "title_ja": "Black Forest Labs、FLUX 3.1 Imageをリリース",
      "summary_ja": "最大4Kの画像を約3秒で生成・編集できるモデル。ライセンス可能な重みと共に公開された。"
    },
    {
      "lab": "Google Research",
      "title": "Introducing MedGemma 2: Our most capable open model for health AI developers",
      "summary": "Generative AI",
      "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/",
      "published": "2026-12-04T02:11:00+09:00",
      "title_ja": "MedGemma 2：ヘルスケアAI開発者向けの最高性能オープンモデル",
      "summary_ja": "ヘルスケア領域のAI開発に特化した、Googleの最も能力の高いオープンソース生成AIモデル。"
    },
    {
      "lab": "Hugging Face",
      "title": "Molmo 3: Bringing 3D understanding and grounding to an open vision-language model",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3",
      "published": "2026-12-04T00:55:32+09:00",
      "title_ja": "Molmo 3：3D理解とグラウンディングを備えたオープン視覚言語モデル",
      "summary_ja": "オープンな視覚言語モデルに、3D空間の理解と対象物の位置特定（グラウンディング）機能を追加。"
    },
    {
      "lab": "OpenAI",
      "title": "Intuit and OpenAI build NightFalcon to secure complex workflows",
      "summary": "NightFalcon combines Intuit’s business context with OpenAI’s cyber capabilities to automate investigations and guide remediation.",
      "url": "https://openai.com/business/customer-stories/intuit",
      "published": "2026-12-03T23:00:00+09:00",
      "title_ja": "IntuitとOpenAI、複雑なワークフローを保護するNightFalconを構築",
      "summary_ja": "Intuitのビジネス文脈とOpenAIのサイバー機能を組み合わせ、調査の自動化と修復のガイドを行う。"
    },
    {
      "lab": "OpenAI",
      "title": "How we measure alignment",
      "summary": "We measure alignment through static evals, monitoring during training and deployment, and adversarial auditing. We explain what each approach can reveal and where it falls short.",
      "url": "https://openai.com/index/how-we-measure-alignment",
      "published": "2026-12-03T21:00:00+09:00",
      "title_ja": "アライメントの測定方法について",
      "summary_ja": "静的評価、訓練・配備中の監視、敵対的監査を通じてアライメントを測定し、各手法の利点と限界を解説。"
    },
    {
      "lab": "OpenAI",
      "title": "Pillsbury is rethinking access to its collective legal knowledge",
      "summary": "Chief AI Officer Oz Benamram explains how AI could help lawyers draw on the firm’s prior work while keeping legal judgment in their hands.",
      "url": "https://openai.com/business/customer-stories/pillsbury",
      "published": "2026-12-03T17:00:00+09:00",
      "title_ja": "Pillsbury、過去の法的知見へのアクセスを再構築",
      "summary_ja": "AIを活用し、弁護士の判断力を維持したまま事務所内の過去の業務実績や法的知識を引き出せるようにする試み。"
    },
    {
      "lab": "Hugging Face",
      "title": "VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/visionpsy2-blog",
      "published": "2026-12-03T14:01:31+09:00",
      "title_ja": "VisionPsy2：1B未満のオンデバイスVLMの限界に挑む",
      "summary_ja": "10億パラメータ未満の小規模なオンデバイス向け視覚言語モデル（VLM）の性能を追求する研究。"
    },
    {
      "lab": "Apple ML",
      "title": "HyperTransport: Amortized Conditioning of T2I Generative Models",
      "summary": "As foundation models grow in capability, the ability to efficiently and reliably control their behavior becomes critical. Fine-tuning these models can be costly, and while prompting can be practical for controllability, it offers no continuous, interpretable control over the strength of a requested attribute. This limitation has driven interest in activation steering techniques that offer more stable and predictable control over model behavior. However, existing activation steering methods require per-concept optimization, which makes them ill-suited to deployment scenarios where the concept…",
      "url": "https://machinelearning.apple.com/research/hypertransport-amortized-conditioning",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "HyperTransport：T2I生成モデルの償却条件付け",
      "summary_ja": "最適化を必要とせず、モデルの振る舞いを安定かつ予測可能に制御するアクティベーション・ステアリング技術。"
    },
    {
      "lab": "Apple ML",
      "title": "FastFrames: Video Generation at Interactive Latency",
      "summary": "Autoregressive video diffusion models generate frames based on new observations and inputs, making them a promising medium for interactive visual experiences. However, existing models can be orders of magnitude too slow for fluid interaction. This paper introduces FastFrames, a family of fast autoregressive video diffusion models that achieves interactive latency without compromising quality. We profile the inference pipeline of state-of-the-art models and find that operations often treated as fixed implementation details, such as VAE decoding and KV cache updates, in fact account for over…",
      "url": "https://machinelearning.apple.com/research/fastframes-video-generation",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "FastFrames：インタラクティブな遅延でのビデオ生成",
      "summary_ja": "VAEデコードなどの処理を効率化し、品質を損なわずにインタラクティブな速度での生成を可能にする自動回帰モデル。"
    },
    {
      "lab": "OpenAI",
      "title": "The demand for frontier intelligence",
      "summary": "OpenAI Economic Research examines how business use of frontier reasoning models is growing and how usage varies across roles and capabilities.",
      "url": "https://openai.com/index/the-demand-for-frontier-intelligence",
      "published": "2026-12-03T05:00:00+09:00",
      "title_ja": "フロンティア・インテリジェンスへの需要",
      "summary_ja": "OpenAIの経済調査チームが、ビジネスにおける推論モデルの利用拡大状況を役割や機能別に分析。"
    },
    {
      "lab": "OpenAI",
      "title": "How Leave a Nest’s CIO caught an outdated slide with his dot",
      "summary": "The day before a seminar, George Yoshida’s dot spotted an outdated slide. The CIO of Leave a Nest shares how his dot also helps him handle IT requests in Slack.",
      "url": "https://openai.com/business/customer-stories/leave-a-nest",
      "published": "2026-12-03T05:00:00+09:00",
      "title_ja": "リバネスのCIOがdotを使って古いスライドを発見した方法",
      "summary_ja": "AIエージェント「dot」が古い資料の不備を指摘したり、SlackでのITリクエスト対応を支援したりする事例紹介。"
    },
    {
      "lab": "Hugging Face",
      "title": "EVA-Bench Goes Multilingual: What English Scores Don't Tell You",
      "summary": "",
      "url": "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual",
      "published": "2026-12-03T00:06:47+09:00",
      "title_ja": "EVA-Benchが多言語対応：英語のスコアだけでは見えない実態",
      "summary_ja": "評価ベンチマークを多言語化し、英語のみの評価では把握できないモデルの性能差を明らかに。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Delete the Paper, Beat the Authors: Introducing FrontierCS 2",
      "summary": "We took 48 published CS papers, deleted each one's key contribution from its own repository, and asked frontier agents to write it back better than the authors did. The best agent pulls it off on 28 of them. The top three are within a point of each other. Paper · Leaderboard · Code · Runs on Hugging Face ·\nBlog correspondence: lihanc@berkeley.edu FrontierCS 2: 48 tasks in 13 domains, each built from a published paper. TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s re",
      "url": "http://bair.berkeley.edu/blog/2026/12/02/fcs2/",
      "published": "2026-12-02T18:00:00+09:00",
      "title_ja": "FrontierCS 2：論文の核心部分をAIに再現させるベンチマーク",
      "summary_ja": "48本のCS論文から主要な寄与を削除し、AIエージェントに著者以上の品質で再執筆させる高難度テスト。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and Salesforce expand partnership to bring Salesforce workflows to ChatGPT and dots",
      "summary": "OpenAI and Salesforce expand their partnership to bring sales, marketing, and revenue operations workflows to ChatGPT and dots through the updated plugin.",
      "url": "https://openai.com/index/expanding-our-salesforce-partnership",
      "published": "2026-12-02T10:05:00+09:00",
      "title_ja": "OpenAIとSalesforceが提携拡大：ChatGPTでSalesforceワークフローを利用可能に",
      "summary_ja": "ChatGPTやdotを通じて、セールスやマーケティング、収益オペレーションのワークフローを直接実行可能にする。"
    },
    {
      "lab": "Hugging Face",
      "title": "Voice Code Bench joins the Open ASR Leaderboard",
      "summary": "",
      "url": "https://huggingface.co/blog/voice-code-bench",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "Voice Code BenchがオープンASRリーダーボードに参加",
      "summary_ja": "音声によるコード記述能力を評価するベンチマークが、オープンな自動音声認識の評価指標に統合。"
    },
    {
      "lab": "Google DeepMind",
      "title": "CellGemma: Predicting cell responses to help accelerate cancer research",
      "summary": "",
      "url": "https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/",
      "published": "2026-12-02T02:01:46+09:00",
      "title_ja": "CellGemma：がん研究を加速させる細胞応答の予測",
      "summary_ja": "細胞の反応を予測することで、がん研究のスピードアップを支援するAIモデルの紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate scientific data curation and citation verification with Google Antigravity",
      "summary": "New Scientific Literature customizations to turn papers into datasets and verified manuscripts.",
      "url": "https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",
      "published": "2026-12-02T01:58:29+09:00",
      "title_ja": "Google Antigravityによる高精度な科学データ抽出と引用検証",
      "summary_ja": "論文をデータセットに変換し、原稿の引用の正当性を検証するための科学文献向け新カスタマイズ機能。"
    },
    {
      "lab": "Hugging Face",
      "title": "Harness Engineering Through Configuration: What VAKRA Taught CUGA",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra",
      "published": "2026-12-02T00:50:26+09:00",
      "title_ja": "構成によるハーネス・エンジニアリング：VAKRAがCUGAに教えたこと",
      "summary_ja": "設定構成を通じたエンジニアリング手法についての、VAKRAプロジェクトからの教訓と知見。"
    },
    {
      "lab": "Hugging Face",
      "title": "State of Open Source on Hugging Face: Fall 2026",
      "summary": "",
      "url": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
      "published": "2026-12-01T07:15:02+09:00",
      "title_ja": "Hugging Faceにおけるオープンソースの現状：2026年秋",
      "summary_ja": "Hugging Faceプラットフォーム上のオープンソースAIエコシステムの最新状況に関するレポート。"
    },
    {
      "lab": "Google Research",
      "title": "Bringing climate risk into focus with GenFocal",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/",
      "published": "2026-12-01T04:25:53+09:00",
      "title_ja": "GenFocalで気候リスクを可視化する",
      "summary_ja": "生成AIを活用して、気候変動や持続可能性に関するリスクを明確に把握するための取り組み。"
    },
    {
      "lab": "Apple ML",
      "title": "On the Efficiency of Structured Pruning in Small Language Model Pretraining",
      "summary": "Companies that deploy generative language models on edge devices often need to train small models from scratch due to legal, data-governance, or product-customization requirements. An alternative approach is to train an enlarged model and compress it to the target size via structured pruning, but this advantage becomes unclear once the cost of pretraining the enlarged model is included. We introduce the enlarge-and-prune framework to study this question under full-cost accounting, and show that conventional enlarge-and-prune pipelines—which train the enlarged model, prune it, and recover in…",
      "url": "https://machinelearning.apple.com/research/efficiency-structured-pruning",
      "published": "2026-11-30T09:00:00+09:00",
      "title_ja": "小規模言語モデルの事前学習における構造的プルーニングの効率性",
      "summary_ja": "大きなモデルを学習して削る手法が、学習コスト全体を含めた場合にスクラッチ学習より有利かを検証。"
    },
    {
      "lab": "Google Research",
      "title": "Verifiable Social Reasoning for LLM Assistants",
      "summary": "Generative AI",
      "url": "https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/",
      "published": "2026-11-26T02:10:27+09:00",
      "title_ja": "LLMアシスタントのための検証可能な社会的推論",
      "summary_ja": "生成AIが社会的な文脈での推論を行う際、その正しさを検証可能にするための技術的アプローチ。"
    },
    {
      "lab": "Google DeepMind",
      "title": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
      "summary": "Mass Spec Skills empowers scientists using Google Antigravity to interpret tandem mass spectra.",
      "url": "https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/",
      "published": "2026-11-24T22:07:53+09:00",
      "title_ja": "スペクトルから構造へ：Google Antigravityによる分子特定",
      "summary_ja": "Mass Spec Skills機能により、科学者がタンデム質量分析スペクトルを解釈し分子を特定する作業を支援。"
    },
    {
      "lab": "Google Research",
      "title": "Supercharging transformer residual connections",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/supercharging-transformer-residual-connections/",
      "published": "2026-11-24T02:21:12+09:00",
      "title_ja": "Transformerの残差接続の強化",
      "summary_ja": "Transformerモデルのアーキテクチャにおける残差接続を改良し、性能を向上させるアルゴリズムの研究。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Finding faster quantum algorithms with agents and formal verification",
      "summary": "Using agent teams and formal verification to improve quantum algorithms for fusion and chemistry.",
      "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
      "published": "2026-11-24T01:59:40+09:00",
      "title_ja": "エージェントと形式検証による量子アルゴリズムの高速化",
      "summary_ja": "AIエージェントチームと形式検証を組み合わせ、核融合や化学分野向けの量子アルゴリズムを改善する。"
    }
  ]
};
