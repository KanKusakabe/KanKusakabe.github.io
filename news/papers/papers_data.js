window.papersData = {
  "updated_at": "2026-12-05 11:30 JST",
  "arxiv": [
    {
      "id": "2612.05654",
      "title": "TensorLean: Formal Verification of Production GPU Kernels",
      "url": "https://arxiv.org/abs/2612.05654",
      "pdf": "https://arxiv.org/pdf/2612.05654",
      "authors": [
        "Wei Qiang",
        "Ganxiang Yang",
        "Yi Rong",
        "Ronghui Gu"
      ],
      "categories": [
        "cs.PL",
        "cs.DC",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Wei Qiang and Ganxiang Yang contributed equally",
      "hf_upvotes": 9,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "cap"
      ],
      "star_quote": "We present TensorLean, the first framework to formally verify production GPU kernels.",
      "signals": [],
      "headline": "TensorLean：Lean 4を用いた商用GPUカーネルの形式検証と未知バグの発見",
      "what": "GPUカーネルのコンパイル済みPTXを対象に、テンソルレベルの仕様に対して形式検証を行うフレームワークです。Lean 4で定式化されたPTXセマンティクスに基づき、データ競合の不在、終了性、および関数的な正当性をSMTソルバ等を用いて証明します。",
      "enables": "FlashAttentionやDeepGEMMなどの著名なライブラリを含む143のカーネルを検証し、開発者に報告済みの66個の未知の正当性バグを特定しました。",
      "why_it_matters": "これまで困難だったプロダクション環境の複雑なGPUカーネルに対して形式手法を適用可能にし、AIインフラの信頼性を根本から高める道を開きました。",
      "tags": [
        "形式検証",
        "GPUカーネル",
        "Lean4"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.04974",
      "title": "Fit2Mix: Zero-Shot Time Series Forecasting with 2k Parameters",
      "url": "https://arxiv.org/abs/2612.04974",
      "pdf": "https://arxiv.org/pdf/2612.04974",
      "authors": [
        "Xiang Ao",
        "Fanda Fan",
        "Jianfeng Zhan"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 11 figures, 9 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "concentrating all cross-source pretraining into a hierarchical matching readout of only 2,430 (2.4K) shared parameters.",
      "signals": [],
      "headline": "2,430個の極小パラメータで大規模モデルに匹敵するゼロショット時系列予測を実現するFit2Mix",
      "what": "ローカルな動特性を履歴から直接外挿し、ドメイン横断的な信頼性マッチングのみを学習する階層的なマッチングリードアウト手法です。履歴バックテストによる誤差特徴などを用いて、候補軌道の凸結合ウェイトを推論します。",
      "enables": "125の予測タスクにおいて、100M規模の基盤モデルと同等の精度を維持しつつ、パラメータ数を3〜5桁削減し、CPUメモリ消費を57.2 MiBに抑えました。",
      "why_it_matters": "巨大なバックボーンに全てを学習させる既存の時系列基盤モデルに対し、極めて軽量かつ高速なパラメータ構成でも高性能な予測が可能であることを示しました。",
      "tags": [
        "時系列予測",
        "基盤モデル",
        "パラメータ効率化"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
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
      "id": "2612.04517",
      "title": "When Text Lies, Patches Don't: Jacobian Lenses for Object Hallucination Detection in Multimodal LLMs",
      "url": "https://arxiv.org/abs/2612.04517",
      "pdf": "https://arxiv.org/pdf/2612.04517",
      "authors": [
        "Davide Bucciarelli",
        "Chongzhe Zhang",
        "Driton Salihu",
        "Marcella Cornia",
        "Lorenzo Baraldi",
        "Feng Liu"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Code and checkpoints at https://aimagelab.github.io/JAMES/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "JAMES (JAcobian MEntion Scorer), achieves state-of-the-art performance on COCO (up to 95.6 AUROC)",
      "signals": [],
      "headline": "Jacobian LensによりマルチモーダルLLMの視覚トークンを解読し物体ハルシネーションを検出",
      "what": "マルチモーダルLLM（MLLM）の中間視覚表現を語彙空間に写像する手法で、視覚状態に対するテキスト出力の感度を計算する閉形式のJacobian Lensを導入しています。これにより、生成された物体が実際の視覚的エビデンスに基づいているかを検証する検出器「JAMES」を構築しました。",
      "enables": "COCOデータセットにおいて最大95.6 AUROCの検出性能を達成し、Objects365やPascal VOCへのゼロショット汎化においても14の既存手法を上回る精度を実現しました。",
      "why_it_matters": "従来のレンズ手法が苦手としていた、言語モデルの損失からマスクされがちな視覚トークンの解読を可能にし、MLLMの信頼性向上に寄与します。",
      "tags": [
        "MLLM",
        "ハルシネーション検出",
        "解釈性"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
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
      "id": "2612.05716",
      "title": "SiblingAttention: Efficient Prefill-Decode Attention Parallelism via Tensor-Vector Specialization",
      "url": "https://arxiv.org/abs/2612.05716",
      "pdf": "https://arxiv.org/pdf/2612.05716",
      "authors": [
        "Jianxing Xu",
        "Yuanbo Wen",
        "Yihan Wang",
        "Jun Bi",
        "Jianuo Xin",
        "Xiyue Yu"
      ],
      "categories": [
        "cs.AR",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 11 figures, 3 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "SiblingAttention achieves up to 2.07x mean speedup in prefill-decode attention",
      "signals": [],
      "headline": "GPU内の演算ユニットを使い分け、LLMのPrefillとDecodeを並列化するSiblingAttention",
      "what": "GPUのストリーミングマルチプロセッサ（SM）内で、Prefill（テンソルコアを使用）とDecode（CUDAコアを使用）を異なる演算ユニットに割り当てることで競合を避けるアテンションカーネルです。レジスタや共有メモリの非対称な割り当ても行います。",
      "enables": "既存のPOD-Attentionに対して最大2.07倍の高速化を実現し、vLLM統合時にはエンドツーエンドのスループットを最大15.4%向上、P95 TTFTを27.7%削減しました。",
      "why_it_matters": "これまでGPUリソースを奪い合っていたPrefillとDecodeを効率的に混在処理（ハイブリッドバッチ）できるようにし、LLM推論の応答性と効率を両立させます。",
      "tags": [
        "LLM推論",
        "GPU最適化",
        "アテンション"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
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
      "id": "2612.04715",
      "title": "4Sight: Feed-Forward 4D Reconstruction in the Dark",
      "url": "https://arxiv.org/abs/2612.04715",
      "pdf": "https://arxiv.org/pdf/2612.04715",
      "authors": [
        "Ruirui Lin",
        "Joanne Lin",
        "David Bull",
        "Nantheera Anantrasirichai"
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
      "star_quote": "4Sight reduces 4RC's tracking error by 28-45% and pose error by 29%.",
      "signals": [],
      "headline": "低照度下での4D再構成を改善する軽量フレームワーク4Sight",
      "what": "事前学習済みの4D再構成モデル（4RC）を凍結したまま、低照度ビデオに適応させるための9.6Mパラメータの学習可能なモジュールを追加する手法です。Degradation-Conditioned EncoderとFeature Refinementを用い、クリーンなビデオを教師とするClean-Twin Distillationで学習します。",
      "enables": "トラッキング誤差を28-45%、ポーズ誤差を29%削減し、従来の「補正してから再構成」という2段階パイプラインよりも高い精度を達成しました。",
      "why_it_matters": "モデル全体を再学習することなく、パラメータ効率の良いアダプターのみで暗所での3Dトラッキングやカメラポーズ推定のロバスト性を大幅に向上させています。",
      "tags": [
        "3D再構成",
        "コンピュータビジョン",
        "低照度"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.04814",
      "title": "DStreamer: Acceptance-Aligned Diffusion Streaming for High-Throughput Serving and Online RLVR",
      "url": "https://arxiv.org/abs/2612.04814",
      "pdf": "https://arxiv.org/pdf/2612.04814",
      "authors": [
        "Nikhil Bhendawade",
        "Chris Bartels",
        "Lokesh Boominathan",
        "Seyed Mohsen Moosavi Dezfooli",
        "Moin Nabi",
        "Irina Belousova"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 1,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "DStreamer, a lossless speculative decoding framework with a single-pass diffusion-based in-model adapter",
      "signals": [],
      "headline": "KVキャッシュを再利用する拡散ベースのアダプターで投機的デコードを高速化するDStreamer",
      "what": "ターゲットモデルのKV状態を再利用し、別途ドラフトモデル用のキャッシュを必要としない拡散ベースのインモデルアダプターを用いた投機的デコード手法です。受容率に最適化した強化学習（RL）目的関数でプロポーザルパスを最適化します。",
      "enables": "自己回帰デコードと比較して最大3.8倍のスループットを達成し、オンラインRLVR（検証可能な報酬を伴う強化学習）の速度を1.93〜2.15倍に向上させました。",
      "why_it_matters": "投機的デコードの課題であったメモリオーバーヘッドとドラフトモデルの陳腐化を解決し、大規模なバッチ処理や学習時の推論を効率化します。",
      "tags": [
        "投機的デコード",
        "LLMサービング",
        "スループット最適化"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.04941",
      "title": "NaijaWeb: Advancing Pretraining for Low-Resource Nigerian Languages with a Quality-Filtered Web Corpus",
      "url": "https://arxiv.org/abs/2612.04941",
      "pdf": "https://arxiv.org/pdf/2612.04941",
      "authors": [
        "Ruggero Marino Lazzaroni",
        "Olaniyi Moluga",
        "Jana Lasser"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AfriLang AI 2026 (PMLR). 29 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "NaijaWeb reaches the lowest mean held-out loss of the six corpora, ahead of WURA, FineWeb-2, MADLAD-400",
      "signals": [],
      "headline": "高品質なウェブコーパスNaijaWebによるナイジェリア低リソース言語の事前学習促進",
      "what": "ハウサ語、イボ語、ヨルバ語を対象に、2024年から2026年のCommon Crawlから構築された5.27億トークンのフィルタリング済みコーパスです。ネイティブスピーカーによるアノテーションを元に高品質なドキュメントを選択する分類器を学習し、データを精査しています。",
      "enables": "既存のWURAやFineWeb-2などのコーパスと比較して、同じトークン予算での事前学習において最も低いホールドアウト損失を達成しました。",
      "why_it_matters": "機械翻訳による低品質なサイトを排除し、高品質なネイティブデータを選別することで、低リソース言語におけるモデル性能の限界を押し広げました。",
      "tags": [
        "低リソース言語",
        "データセット",
        "自然言語処理"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05292",
      "title": "DistillCast: On-Policy Preference Optimization via Self-Distillation for Precipitation Nowcasting",
      "url": "https://arxiv.org/abs/2612.05292",
      "pdf": "https://arxiv.org/pdf/2612.05292",
      "authors": [
        "Kaiyi Xu",
        "Junchao Gong",
        "Wenxiao Zhao",
        "Haobo Li",
        "Fenghua Ling",
        "Ben Fei"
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
      "star_quote": "outperforms the corresponding baselines by up to 183% in regional extreme precipitation nowcasting.",
      "signals": [],
      "headline": "自己蒸留と選好最適化により極端な降水現象の予測精度を向上させるDistillCast",
      "what": "降水ナウキャスティングにおいて、将来のレーダー観測と現在のモデル予測を組み合わせた教師フィードバックを用いるオンポリシーの自己蒸留フレームワークです。段階的に評価対象を広域から局所へとシフトさせる報酬関数を導入しています。",
      "enables": "既存の4つの確率的モデルを改善し、地域的な極端降水予測においてベースライン比で最大183%の性能向上を達成しました。",
      "why_it_matters": "オフポリシーな学習の限界を打破し、モデル自身の進化に合わせて選好データを更新することで、従来の平滑化されがちな予測を改善し激しい降水を捉えられるようにしました。",
      "tags": [
        "気象予測",
        "選好最適化",
        "自己蒸留"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05297",
      "title": "Text-Infused Attention and Foreground-Aware Modeling for Zero-Shot Temporal Action Detection",
      "url": "https://arxiv.org/abs/2612.05297",
      "pdf": "https://arxiv.org/pdf/2612.05297",
      "authors": [
        "Yearang Lee",
        "Ho-Joong Kim",
        "Seong-Whan Lee"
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
      "star_quote": "Ti-FAD outperforms the state-of-the-art methods on ZSTAD benchmarks by a large margin: 41.2% (+ 11.0%) on THUMOS14",
      "signals": [],
      "headline": "テキスト注入アテンションにより未知のアクションを検出するゼロショット手法Ti-FAD",
      "what": "ビデオ内の未知のアクションを特定・分類するZSTADにおいて、テキストと視覚情報を双方向のクロスアテンションで統合する手法です。共通のアクションバイアスを軽減するために、テキストに関連する視覚部位への注目を強化しています。",
      "enables": "THUMOS14で41.2%（+11.0%）、ActivityNet v1.3で32.0%（+5.4%）という従来のSOTAを大幅に上回る平均適合率を記録しました。",
      "why_it_matters": "提案手法はプロポーザル抽出に依存せず、テキスト情報を直接アテンションに組み込むことで、背景とアクションの区別やテキストに基づいた微細なアクションの特定を改善しています。",
      "tags": [
        "ビデオ理解",
        "ゼロショット学習",
        "アクション検出"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.04770",
      "title": "SpeedForce: Hardware-Aligned Message Passing for Neural Network Interatomic Potentials",
      "url": "https://arxiv.org/abs/2612.04770",
      "pdf": "https://arxiv.org/pdf/2612.04770",
      "authors": [
        "Matthew Raffel",
        "Alex Mote",
        "Aaron Goyal",
        "Lizhong Chen"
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
        "sota"
      ],
      "star_quote": "highly efficient neural network interatomic potential (NNIP) for molecular dynamics that is up to $72.7\\times$ faster",
      "signals": [],
      "headline": "GPUハードウェア特性に最適化したメッセージパッシングにより高速な原子間ポテンシャル計算を実現するSpeedForce",
      "what": "分子動力学シミュレーションのための原子間ポテンシャル（NNIP）モデルで、グローバルメモリへのアクセスを最小限に抑えるメッセージパッシング設計を採用しています。オンチップレジスタ内でメッセージを直接集約することでボトルネックを解消します。",
      "enables": "既存の主要なNNIPと比較して最大72.7倍の高速化を達成し、従来手法の8.8倍となる約41万原子のシステムを単一GPUで処理可能にしました。",
      "why_it_matters": "精度を維持したまま計算コストを劇的に下げ、これまで実用的でなかった大規模・長時間の分子シミュレーションを可能にします。",
      "tags": [
        "分子動力学",
        "グラフニューラルネットワーク",
        "HPC"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05014",
      "title": "Financial Versus Industry Comparables: Evidence from Deep Learning and AI",
      "url": "https://arxiv.org/abs/2612.05014",
      "pdf": "https://arxiv.org/pdf/2612.05014",
      "authors": [
        "Jiannan Jiang",
        "Travis L. Johnson",
        "Donal O'Cofaigh"
      ],
      "categories": [
        "cs.LG",
        "cs.CE",
        "q-fin.PR"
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
      "star_quote": "relative valuation using financial similarity rather than industry similarity increases out-of-sample $R^2$ for valuation multiples from below 33% to 69%",
      "signals": [],
      "headline": "財務諸表の類似性から類似企業を特定し企業価値評価の精度を高めるForma-Comps",
      "what": "Transformerベースの深層学習モデルを用いて、78項目の財務諸表データから企業間のバリュエーション倍率の類似性を予測する手法です。従来の産業分類（業種）に頼らず、財務データの推移から直接「似た企業」を特定します。",
      "enables": "相対バリュエーションにおけるアウトオブサンプルR^2を、従来の33%未満から69%へと大幅に向上させました。",
      "why_it_matters": "産業分類が必ずしも経済的な類似性を反映しないという課題に対し、データ駆動でより正確な比較対象（Comps）を選定できることを示しました。",
      "tags": [
        "金融AI",
        "企業価値評価",
        "Transformer"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05198",
      "title": "Paxa PoopeyASR: A Syllable-Rate Speech Recognizer for Thai and English",
      "url": "https://arxiv.org/abs/2612.05198",
      "pdf": "https://arxiv.org/pdf/2612.05198",
      "authors": [
        "Pakorn Nathong (Paxa Labs)",
        "Phatrasek Jirabovonvisut (Paxa Labs)",
        "Chompakorn Chaksangchaichot (VISAI AI)"
      ],
      "categories": [
        "cs.CL",
        "cs.SD",
        "eess.AS"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Technical report. 15 pages, 2 figures, 5 tables. Model: https://huggingface.co/paxalabs/paxa-poopeyasr-50m",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "the benchmark scores Paxa PoopeyASR at a weighted character error rate of 13.33, the lowest of the open models",
      "signals": [],
      "headline": "シラブル単位の処理と蒸留により高速・高精度を実現したタイ語・英語音声認識Paxa PoopeyASR",
      "what": "シラブル境界を予測する浅いエンコーダーと、シラブルごとに動作する深いエンコーダーを組み合わせた50.5MパラメータのASRモデルです。Qwen3-ASRから中間層の知識を蒸留することで、小型ながら高い精度を獲得しています。",
      "enables": "タイ語のベンチマークで既存の337Mパラメータモデルを凌駕する精度を達成し、8コアCPUでリアルタイムの394倍という高速な推論速度を実現しました。",
      "why_it_matters": "計算リソースが限られた環境でも、大規模モデルの知識を活用することで高精度な音声認識が可能であることを示しました。",
      "tags": [
        "音声認識",
        "モデル蒸留",
        "エッジAI"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05205",
      "title": "CamAct: From Personal Visual Memories to Actions",
      "url": "https://arxiv.org/abs/2612.05205",
      "pdf": "https://arxiv.org/pdf/2612.05205",
      "authors": [
        "Sihan Yang",
        "Junhao Wang",
        "Binxiao Xu",
        "Ning Ding",
        "Zhiyuan Feng",
        "Chengqi Duan"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://hhankyangg.github.io/camact-page/ ; Code: https://github.com/Hhankyangg/camact ; Dataset: https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "it achieves a Pass Rate of 69.25%, outperforming the strongest agent harness by 10.75 percentage points",
      "signals": [],
      "headline": "個人の写真アルバムを活用してタスクを遂行するエージェント用ベンチマークCamAct",
      "what": "ユーザーの写真アルバムから必要な情報を探し出し、共有や旅行の準備などのアクションを実行する能力を評価する400件のタスクからなるベンチマークです。あわせて、候補写真や要件の変更を追跡するエージェントフレームワークCAMACT-CLARを提案しています。",
      "enables": "CAMACT-CLARはDeepSeek Flashを使用した場合に69.25%のパス率を達成し、既存の最強フレームワークを10.75ポイント上回りました。",
      "why_it_matters": "単なるQ&Aを超えて、実生活のワークフローに写真を組み込むパーソナルエージェントの評価基盤を構築しました。",
      "tags": [
        "AIエージェント",
        "マルチモーダル",
        "ベンチマーク"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05381",
      "title": "CLoSe-WAM: Closed-Loop Self-Correction for World-Action Driving Models",
      "url": "https://arxiv.org/abs/2612.05381",
      "pdf": "https://arxiv.org/pdf/2612.05381",
      "authors": [
        "Fengcheng Yu",
        "Dhruv Parikh",
        "Thang Vu",
        "Maulik Bhatt",
        "Yu Zeng",
        "Junjie Ye"
      ],
      "categories": [
        "cs.CV",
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
        "sota"
      ],
      "star_quote": "setting a new state of the art for both world-action models and end-to-end planners.",
      "signals": [],
      "headline": "クローズドループの自己修正により走行プランニングを改善するCLoSe-WAM",
      "what": "将来のビデオ生成と車両軌道計画を同時に行うワールド・アクションモデル（WAM）に、クローズドループでの自己修正を導入した手法です。学習時に特権的な教師モデルのリカバリ軌道を学習し、推論時には車両の挙動と計画のズレをリアルタイムで校正します。",
      "enables": "NavSafeベンチマークにおいて平均スコア75.8を記録し、エンドツーエンドのプランナーおよびワールドモデルの両方で新しいSOTAを樹立しました。",
      "why_it_matters": "人間のログに依存する学習では得られない「自身の行動に対するフィードバック」を組み込むことで、より安全で正確な自動運転を可能にします。",
      "tags": [
        "自動運転",
        "ワールドモデル",
        "クローズドループ"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05520",
      "title": "Efficient Generative Video Compression with Causal Latent Modeling",
      "url": "https://arxiv.org/abs/2612.05520",
      "pdf": "https://arxiv.org/pdf/2612.05520",
      "authors": [
        "Chuqin Zhou",
        "Xiaoyue Ling",
        "Yunuo Chen",
        "Yongqi Zhai",
        "Jing Wang",
        "Guo Lu"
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
      "comment": "Accepted by AAAI 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "CGVC achieves a 91.8% DISTS BD-Rate reduction over DCVC-RT",
      "signals": [],
      "headline": "因果的潜在モデリングにより超低ビットレートで高品質な動画圧縮を実現するCGVC",
      "what": "生成AIを活用したビデオ圧縮フレームワークで、効率的な因果的ビデオトークナイザーと軽量なキャッシュ機構による時間的一貫性の維持を特徴としています。単一のモデルでIフレームとPフレームの両方のグループを処理可能な設計になっています。",
      "enables": "DCVC-RTと比較してDISTS BD-Rateを91.8%削減し、720p動画を一般的なGPUで39.2 FPS（既存のGLC-Videoより5.9倍高速）でデコード可能です。",
      "why_it_matters": "計算コストが高く不安定になりがちだった従来の生成型ビデオ圧縮を、実用的な速度と一貫性、低い計算量で実現しました。",
      "tags": [
        "ビデオ圧縮",
        "生成モデル",
        "リアルタイム"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05606",
      "title": "TopoRefine: Geometry-Guided Topology Refinement for Native 3D Generation",
      "url": "https://arxiv.org/abs/2612.05606",
      "pdf": "https://arxiv.org/pdf/2612.05606",
      "authors": [
        "Dongfang Sun",
        "Xianze Fang",
        "Jingnan Gao",
        "Qiyuan Feng",
        "Jiayin Zhu",
        "Yunuo Chen"
      ],
      "categories": [
        "cs.GR",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://seven7sun.github.io/TopoRefine/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce TopoRefine, a geometry-guided mesh refinement framework",
      "signals": [],
      "headline": "頂点配置と密度の同時最適化により生成済み3Dメッシュの欠陥を修復するTopoRefine",
      "what": "生成された3Dメッシュの幾何学的な欠陥や表面の隙間を修正するため、頂点位置の調整と局所的な頂点数の再割り当てを同時に行うフレームワークです。共通の潜在空間表現を用いて、全体形状との一貫性を保ちながら細部を洗練させます。",
      "enables": "既存の主要なメッシュ生成モデルの出力に対して、幾何学的精度と接続性の品質を向上させ、SOTAの洗練性能を達成しました。",
      "why_it_matters": "生成AIによる3Dメッシュ特有の歪みや不自然なトポロジーを、幾何学的なガイドによって効果的に修正できるツールを提供します。",
      "tags": [
        "3D生成",
        "メッシュ洗練",
        "コンピュータグラフィックス"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05826",
      "title": "Beyond Similarity: Rethinking Temporal Modeling for AI-Generated Video Detection",
      "url": "https://arxiv.org/abs/2612.05826",
      "pdf": "https://arxiv.org/pdf/2612.05826",
      "authors": [
        "Wei Shang",
        "Zhiyuan Li",
        "Jincheng Huang",
        "Dongliang Zhu",
        "Shengfeng He"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "17 pages, 10 figures, 13 tables, including supplementary material. The code and data are publicly available at https://shangwei5.github.io/VTC-project-page/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "VTC achieves mean AUROCs of 94.46%, 94.37%, and 95.27% on GenVideo-SN, AI-Artist, and degraded",
      "signals": [],
      "headline": "双方向の対応関係をモデル化し、生成AIによる偽ビデオを検知する軽量フレームワークVTC",
      "what": "ビデオフレーム間の視覚トークンの双方向サイクル一貫性を利用する偽ビデオ検知手法です。単なる類似度ではなく、対応の曖昧さや一貫性、運動残差など4つの側面から時間的な整合性を評価します。",
      "enables": "わずか1Mパラメータという軽量さで、GenVideo-SNなどのベンチマークにおいて既存手法を最大6.48ポイント上回る94%以上のAUROCを達成しました。",
      "why_it_matters": "生成ビデオが実は高い類似度を持ちつつも双方向の一貫性に欠けるという洞察に基づき、計算負荷を抑えつつ高精度なディープフェイク検知を可能にしました。",
      "tags": [
        "フェイクビデオ検知",
        "ビデオフォレンジック",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.06276",
      "title": "Not Every Token Deserves Softmax",
      "url": "https://arxiv.org/abs/2612.06276",
      "pdf": "https://arxiv.org/pdf/2612.06276",
      "authors": [
        "Aviv Bick",
        "Arshia Afzal",
        "Roger Waleffe",
        "Aakash Lahoti",
        "Mostofa Patwary",
        "Mohammad Shoeybi"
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
      "star_quote": "We introduce Attention Routing Kernels (Ark), an architecture that chooses the kernel separately",
      "signals": [],
      "headline": "トークンごとにAttentionの種類を動的に選択しメモリを大幅削減するArk",
      "what": "全トークンを保持するSoftmaxアテンションと、固定サイズのリカレント状態に圧縮する線形アテンションを、学習済みのルーターによってトークン単位で使い分けるハイブリッドアーキテクチャです。全クエリは両方のメモリを参照します。",
      "enables": "Transformerと比較してメモリを約90%削減しつつ同等の性能を維持し、64Kのコンテキスト長においてFlashAttention-4の3.8倍のデコード速度を達成しました。",
      "why_it_matters": "メモリ消費が線形に増えるSoftmaxと再現性に課題がある線形アテンションのトレードオフを、入力に応じた動的ルーティングにより最適化しました。",
      "tags": [
        "LLMアーキテクチャ",
        "アテンション",
        "効率化"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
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
      "id": "2612.05086",
      "title": "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky",
      "url": "https://arxiv.org/abs/2612.05086",
      "pdf": "https://arxiv.org/pdf/2612.05086",
      "authors": [
        "Geon Yeong Park",
        "Gayoung Lee",
        "Jungho Lee",
        "Minhyeok Heo",
        "Minkyung Kwon",
        "Hyunwook Choi"
      ],
      "categories": [
        "cs.CV",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://seoul-world-model-2.github.io/",
      "hf_upvotes": 86,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲86"
      ],
      "headline": "地上から空中まで都市のシナリオを自在にシミュレートするSeoul World Model 2",
      "what": "自然言語の指示から、地形や建物データに基づき最適な観測位置（地上〜上空）とカメラ経路を自動決定してビデオを生成する都市シミュレータです。地上と空中の映像をカメラ制御を共通化して学習させています。",
      "enables": "前作SWM1と比較して地上映像のFVDを27.3%改善し、空中カメラの誤差を65.9%削減しました。洪水などの災害シナリオを最適な高度からシミュレート可能です。",
      "why_it_matters": "単なる映像生成を超え、地理空間情報を活用して「どこから見るべきか」まで判断するエージェント的機能を備えた都市規模のワールドモデルを実現しました。",
      "tags": [
        "ワールドモデル",
        "都市シミュレーション",
        "ビデオ生成"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.06322",
      "title": "Agentic Geometric Perception",
      "url": "https://arxiv.org/abs/2612.06322",
      "pdf": "https://arxiv.org/pdf/2612.06322",
      "authors": [
        "Seokju Cho",
        "Chan Hee Song",
        "Abhishek Badki",
        "Hang Su",
        "Bowen Wen",
        "Ryo Hachiuma"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://agentic-geometric-perception.github.io",
      "hf_upvotes": 69,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲69"
      ],
      "headline": "コーディングエージェントが推論手順自体を動的に構築する幾何学的知覚の新パラダイム",
      "what": "3D構造や動きの推定において、事前に設計されたアルゴリズムを使うのではなく、コーディングエージェントが画像や指示に合わせて既存ツール（モデル）を組み合わせたプログラムをその場で生成・実行する手法です。",
      "enables": "ポーズ推定やポイントトラッキング等の12タスク16設定において、15設定で既存の最強手法を上回り、最大5.8倍の精度向上を達成しました。",
      "why_it_matters": "入力データやタスクの特性に応じてエージェントが推論戦略を自律的に探索・修正することで、固定されたパイプラインでは対応困難な野生環境下のデータに対処可能になります。",
      "tags": [
        "AIエージェント",
        "幾何学的知覚",
        "3Dビジョン"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05524",
      "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
      "url": "https://arxiv.org/abs/2612.05524",
      "pdf": "https://arxiv.org/pdf/2612.05524",
      "authors": [
        "Yuchao Gu",
        "Guian Fang",
        "Yiren Song",
        "Junyi Wu",
        "Lan Chen",
        "Jingyu Xin"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page at https://nvlabs.github.io/AnyFlow/2.0",
      "hf_upvotes": 40,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲40"
      ],
      "headline": "軌道と分布の同時蒸留により多様性を保ちつつ拡散モデルを高速化するAnyFlow 2.0",
      "what": "拡散モデルの数ステップでの生成を可能にする蒸留手法で、同一の学生モデルの状態に対して軌道（Velocity）と分布（Score）の両方の監督信号を同時に適用するDistributional Trajectory Regression（DTR）を導入しています。",
      "enables": "5.6Bから33Bパラメータの各種モデルにおいて、従来の蒸留手法よりも高い生成品質と多様性を維持しつつ、データフリーでの高性能な高速化を達成しました。",
      "why_it_matters": "拡散モデルの蒸留で課題だった多様性の喪失を、軌道と分布の誤差を同時に補正することで解決し、ビデオ生成などの大規模モデルへの適用を容易にしました。",
      "tags": [
        "拡散モデル",
        "モデル蒸留",
        "画像生成"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05163",
      "title": "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training",
      "url": "https://arxiv.org/abs/2612.05163",
      "pdf": "https://arxiv.org/pdf/2612.05163",
      "authors": [
        "Zhe Hu",
        "Rui Jiang",
        "Ying Chen",
        "Zhifeng Gu",
        "Chunyu Sun",
        "Weizhen Li"
      ],
      "categories": [
        "cs.RO",
        "cs.AI",
        "cs.CV",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 38,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲38"
      ],
      "headline": "コードベースの試行錯誤を通じて環境適応能力を学ぶエージェント学習手法EviPilot",
      "what": "視覚推論と環境操作をPythonコードの生成・実行を介して統合するVLM学習フレームワークです。検証可能な報酬を伴う強化学習（RL）により、ツールの呼び出し、結果の再利用、フィードバックに基づく修正を学習します。",
      "enables": "シミュレータでのロールアウトを行わずに学習したポリシーが、EmbodiedBench等の複数のベンチマークにおいてベースモデルを上回る性能を示しました。",
      "why_it_matters": "視覚的質問応答を通じた学習が、実際のロボット等のエンボディドエージェントが必要とするエビデンス収集・活用能力の獲得に有効な経路であることを示しました。",
      "tags": [
        "AIエージェント",
        "エンボディドAI",
        "強化学習"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.05396",
      "title": "WBench-Long: Benchmarking Interactive World Models from Minute to Hour",
      "url": "https://arxiv.org/abs/2612.05396",
      "pdf": "https://arxiv.org/pdf/2612.05396",
      "authors": [
        "Kaining Ying",
        "Hengrui Hu",
        "Siyu Ren",
        "Fengjiao Chen",
        "Xuezhi Cao",
        "Henghui Ding"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "50 pages. Project page: https://meituan-longcat.github.io/WBench/long/ . Code: https://github.com/meituan-longcat/WBench . Data: https://huggingface.co/datasets/meituan-longcat/WBench-Long",
      "hf_upvotes": 30,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲30"
      ],
      "headline": "1時間に及ぶ長期的な対話型ワールドモデルの課題を浮き彫りにするWBench-Long",
      "what": "数分から最大1時間にわたる840の1人称ナビゲーションセッションを含む、長期インタラクション専用のベンチマークです。長期のポーズ推定ドリフトを抑える評価指標や、再訪時の整合性検証などを備えています。",
      "enables": "17の既存モデルを評価した結果、多くのモデルが数分で生成限界に達し、10分を超える再訪（過去の場所に戻る）の成功率が20%未満まで低下することを明らかにしました。",
      "why_it_matters": "短時間の評価では見えなかった、長時間の操作継続や空間メモリ（記憶）の維持というワールドモデルの根源的な課題を定量化しました。",
      "tags": [
        "ワールドモデル",
        "ベンチマーク",
        "空間メモリ"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
    },
    {
      "id": "2612.04731",
      "title": "A Neuro-Symbolic Framework for Knowledge Graph Construction from Text",
      "url": "https://arxiv.org/abs/2612.04731",
      "pdf": "https://arxiv.org/pdf/2612.04731",
      "authors": [
        "Gandharva Naveen",
        "Abdulsobur Oyewale",
        "Ronit Banerjee",
        "Aakash Thatte",
        "Ananya Ananya",
        "Ziwei Xu"
      ],
      "categories": [
        "cs.CL",
        "cs.AI"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "Best Paper Award at KGSWC 2026",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "ニューロシンボリック手法によりテキストから知識グラフを高精度に構築するNEF",
      "what": "LLMによるトリプル抽出、決定論的なエンティティリンキング、埋め込みベースの述語検索、そしてオントロジーに基づく曖昧さ回避の4段階で構成されるハイブリッド抽出フレームワークです。",
      "enables": "DBpedia-WebNLGタスクにおいて、マクロF1スコア0.628を記録し、GPT-4oを用いたベースラインや既存の他システムを上回る精度を達成しました。",
      "why_it_matters": "LLMの柔軟な抽出能力とシンボリックな手法の厳密さを組み合わせることで、ノイズの多いテキストから正確にオントロジーに沿った知識グラフを構築することを可能にしました。",
      "tags": [
        "知識グラフ",
        "ニューロシンボリック",
        "LLM"
      ],
      "fetched_at": "2026-12-05T11:30:29.813806+09:00"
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
    }
  ],
  "hf": [
    {
      "id": "2611.41659",
      "title": "Time to Ground: Can GUI Grounding Match Human Efficiency?",
      "abstract": "GUI tasks require repeated visual grounding, whose efficiency is key to completion time. Efficiency relative to humans matters for agents' practical value and adoption. High-performing agents often pursue accuracy through extended reasoning, zooming, and cropping at substantial latency costs, yet this trade-off lacks systematic human-referenced evaluation. We introduce ScreenSpot-Efficiency (SS-E), the most comprehensive GUI grounding efficiency benchmark to date. Its 9,160 tasks from real screen recordings span 36 scenario types across diverse devices, covering the vast majority of everyday work and life scenarios. These tasks cover routine grounding for fast localization in common operations and time-sensitive grounding for timely responses to interface changes and other participants' actions. We annotate every task in SS-E and 4 influential grounding benchmarks with human expert completion times. We propose Human-referenced Grounding Accuracy-Time Efficiency (H-GATE), a metric jointly evaluating accuracy and latency against per-task references. Our evaluation spans 5 benchmarks, 7 GPU types, 14 model families, 38 models, and 87 inference configurations. State-of-the-art agents approach human expert efficiency on simple tasks, yet all evaluated agents lag substantially behind on tasks involving small targets, complex interfaces, and stringent response-time requirements, as in SS-E. Extended reasoning and zooming generally reduce efficiency. Moderate reductions in visual-token budgets improve efficiency for some models. Some reduced budgets increase latency relative to the default setting, while aggressive reductions sharply lower grounding accuracy. The most efficient model varies across hardware, and mixture-of-experts models show strong efficiency potential. SS-E and H-GATE support human-referenced efficiency evaluation and guide the development of accurate, responsive GUI agents.",
      "upvotes": 265,
      "github_stars": 36,
      "github_repo": "https://github.com/DANG-ai/ScreenSpot-Efficiency-Code",
      "project_page": "https://dang-ai.github.io/ScreenSpot-Efficiency/",
      "comments": 8,
      "org": "OpenDataLab",
      "url": "https://huggingface.co/papers/2611.41659",
      "arxiv_url": "https://arxiv.org/abs/2611.41659",
      "title_ja": "Time to Ground: GUIのグラウンディングは人間の効率に匹敵するか？",
      "summary_ja": "GUI操作における視覚的定位の効率性を評価するSS-Eベンチマークを提案。"
    },
    {
      "id": "2612.00725",
      "title": "PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act",
      "abstract": "As multimodal large language models (MLLMs) move from static perception into embodied agents, they must do more than interpret a curated frame: they must actively explore an environment, synthesize scattered clues, and act reliably as their own interventions reshape the world. Yet existing benchmarks rarely disentangle whether an agent fails to find evidence, reason over it, or execute multi-stage dependencies. We introduce PuzzleMixEscape, an interactive 3D escape-room benchmark of 94 levels spanning six core capabilities and four difficulty tiers that cross exploration scope with puzzle complexity. Across six frontier MLLMs, we uncover a striking knowing--doing chasm: models readily solve standalone puzzles---and reach up to 81.8% escape rates when clues are localized---yet collapse to 9.1% when complex puzzles must be solved alongside extensive exploration, whereas human players escape every level. Trajectory diagnostics show that models usually locate key clues and act purposefully, but struggle to perceive failed physical actions visually and to sustain multi-stage plans. To mitigate long-horizon state loss, we propose CoordMem, an evidence-grounded memory architecture that decouples memory curation from action selection; selectively surfacing task-relevant context lifts escape rate by +4.2%, whereas dumping full memory yields zero gain.",
      "upvotes": 232,
      "github_stars": 5,
      "github_repo": "https://github.com/r1234chen/PuzzleMixEscape",
      "project_page": "https://r1234chen.github.io/PuzzleMixEscape/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.00725",
      "arxiv_url": "https://arxiv.org/abs/2612.00725",
      "title_ja": "PuzzleMixEscape: マルチモーダル大規模言語モデルに探索、思考、行動をさせる",
      "summary_ja": "3D脱出ゲームを通じて、MLLMの環境探索・証拠推論・多段階実行能力を評価。"
    },
    {
      "id": "2612.04362",
      "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
      "abstract": "Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVerse, the first large-scale benchmark focused on open-world embodiments and task scenarios. It comprises 1,000 tasks spanning 143 embodiments, derived from real-world scenarios and constructed through a comprehensive real-to-sim pipeline. Beyond ideal operating conditions, EmbodiVerse incorporates disruptions encountered in practical deployment, evaluating adaptation to missing configuration information, sensor faults, and actuator faults. Extensive experiments reveal emerging embodiment awareness and online identification as frontier foundation models perform manipulation and locomotion across diverse morphologies. Yet translating this understanding into reliable, safe action remains challenging for precise contact control and continuous dynamic stabilization. By open-sourcing EmbodiVerse, we provide a shared platform for advancing physical AI in the open world.",
      "upvotes": 215,
      "github_stars": 99,
      "github_repo": "https://github.com/MirroS-Lab/EmbodiVerse",
      "project_page": "https://embodiverse.github.io",
      "comments": 2,
      "org": "MirroS",
      "url": "https://huggingface.co/papers/2612.04362",
      "arxiv_url": "https://arxiv.org/abs/2612.04362",
      "title_ja": "EmbodiVerse: オープンワールドの多様な形態のための汎用物理知能ベンチマーク",
      "summary_ja": "143種のロボット形態と障害シナリオを含む、物理AIの適応力を測るベンチマーク。"
    },
    {
      "id": "2612.02442",
      "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
      "abstract": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the model's behalf -- prompts prescribe how to approach a task, tool suites and timeouts fix how to act, and threshold compaction decides what to remember -- and every such decision is fixed before the model has seen the task. For weaker models these presets are a crutch; for frontier models they become a cage. We introduce Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter -- and let it decide everything else. Across five domains and three frontier model families, Freehand is better, cheaper, and faster at the same time. It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 49% lower cost, and runs fastest on average: in a controlled side-by-side rerun, each of the other harnesses takes 17-62% longer. It also outperforms OpenCode, Pi, DeepSeek Harness, and a bash-only harness that still fixes its workflow and timeouts, while with lower-tier models the first-party harnesses win again. As models grow stronger, the best harness is the one that decides the least. Code: https://github.com/microsoft/FreeHand",
      "upvotes": 178,
      "github_stars": 1603,
      "github_repo": "https://github.com/microsoft/FreeHand",
      "project_page": "https://microsoft.github.io/FreeHand/",
      "comments": 4,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02442",
      "arxiv_url": "https://arxiv.org/abs/2612.02442",
      "title_ja": "Freehand: 苦い教訓がエージェント用ハーネスにやってくる",
      "summary_ja": "モデルにシェルとメモリのみを与え、行動方針を自律決定させる汎用ハーネスを提案。"
    },
    {
      "id": "2612.02428",
      "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
      "abstract": "Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds are increasingly specified upstream -- through detailed prompts, reference images and clips, or spatial proxies from artists, programs, game engines, and simulators -- leaving the video model to preserve what is specified and fill in the remaining visual detail. We call video models used this way generative renderers, and argue that video generation is shifting from open-ended content invention toward faithful conditional rendering. We organize external inputs along a specification ladder: text prompts (tier 0), subject references (tier 1), combinations of images, clips, audio, and timed text (tier 2), and externally constructed structure (tier 3), supplied as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesizing over 340 works and comparing 72 representative systems across tiers 1-3, we examine why this shift is happening now (physics, memory, iteration cost), why completing coarse proxies generatively remains attractive where rasterization requires finished 3D assets, and what separates 2026 systems from 2023 pipelines: persistent programmatic state, native clay references in commercial models, and real-time streaming. We then review interfaces, proxy interpretation, training, streaming, adherence evaluation, and the conditions under which this separation would fold back toward end-to-end generation.",
      "upvotes": 123,
      "github_stars": 132,
      "github_repo": "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      "project_page": "https://genrender-hub.github.io/",
      "comments": 4,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.02428",
      "arxiv_url": "https://arxiv.org/abs/2612.02428",
      "title_ja": "生成レンダラーとしてのビデオモデル：基盤、インターフェース、システム、そしてその先へ",
      "summary_ja": "動画生成を、外部入力を忠実に画素化する「生成レンダリング」として再定義。"
    },
    {
      "id": "2611.35081",
      "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
      "abstract": "World-action models promise to turn predictive scene representations directly into driving decisions. Deploying these models on real vehicles requires processing multi-camera context and long-horizon dynamics within the onboard computation budget. The planner must also retrieve the right evidence as its trajectory hypothesis evolves. We introduce EponaX, which scales world-action modeling by rethinking how driving evidence is represented and converted into action. Our approach preserves fine-grained visual evidence, compresses calibrated surround observations into a compact multi-view representation, and jointly models these visual features with semantically aligned structured navigation. Predicting future appearance, geometry, and semantics during training encourages the shared backbone to encode long-horizon scene dynamics, while deployment retains only the trajectory pathway. For action generation, EponaX couples a compact trajectory latent with the complete backbone hierarchy, while TrajLoop updates block-local conditions as the trajectory hypothesis evolves. Trained on approximately 35K hours of real-world driving data, EponaX achieves 91.9 PDMS on NAVSIM v1 before GRPO and 92.5 PDMS after GRPO. On NAVSIM v2, it achieves 91.8 EPDMS on navtest after GRPO and a combined 48.3 EPDMS on navhard. EponaX sustains onboard planning at 10 Hz over approximately 240 km across four urban routes, averaging 3-5 safety-related driver interventions per 100 km.",
      "upvotes": 117,
      "github_stars": 17,
      "github_repo": "https://github.com/GarlicBa/EponaX",
      "project_page": "https://garlicba.github.io/EponaX/",
      "comments": 3,
      "org": "HorizonRobotics",
      "url": "https://huggingface.co/papers/2611.35081",
      "arxiv_url": "https://arxiv.org/abs/2611.35081",
      "title_ja": "EponaX: 現実世界におけるワールドアクションモデルの学習とデプロイのレシピ",
      "summary_ja": "視覚証拠と航法情報を統合し、実車でのリアルタイム意思決定を可能にする走行モデル。"
    },
    {
      "id": "2612.03907",
      "title": "Recurloop Transformer: Superposition Across Depth and Tokens",
      "abstract": "Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficiency can be pushed at fixed parameter count, in both finite-data and fresh-data regimes. A natural route is superposition, reusing shared weights for multiple computation steps along the two orthogonal dimensions of autoregressive modeling. Vertical depth loops iterate shared layers within each token, while horizontal cross-token loops pass each position's final state to the next token. Unifying both promises compounding gains, yet naive single-stream composition creates a representational conflict between token identity and carried history, trailing a plain Looped baseline at matched compute. Guided by ablations and mechanistic analysis, we introduce the Recurloop Transformer, combining gated RMS-rescaled feedback, asymmetric two-stream multiplexing, and a periodic multi-pass schedule, where preserving an unperturbed token pathway enables cleaner information fusion between current tokens and carried history. Across 113M-1.3B parameters, Recurloop outperforms standard and looped baselines at every scale under matched tokens and FLOPs, delivering up to 2.39x FLOP efficiency (2.0x without data repetition), higher effective dense capacity, and 1.64x-1.85x H100 wall-clock training speedups. At 1.3B, Recurloop also achieves substantially stronger entity tracking and scratchpad-free code execution while surpassing Qwen3.5-2B-Base on the ten-task mean and all four math and coding benchmarks. Full-prefix decoding with Parallel KV caching aligns inference with training, adding +7.6 points at 1.3B while retaining 87%-93% of single-pass decode speed. We release all models, data, and code.",
      "upvotes": 114,
      "github_stars": 39,
      "github_repo": "https://github.com/zgcagi/Recurloop",
      "project_page": "",
      "comments": 1,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.03907",
      "arxiv_url": "https://arxiv.org/abs/2612.03907",
      "title_ja": "Recurloop Transformer: 深さとトークンにわたる重ね合わせ",
      "summary_ja": "深さとトークンの両方向で重みを共有・反復し、固定パラメータでの効率を極限化。"
    },
    {
      "id": "2611.41434",
      "title": "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks",
      "abstract": "Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more challenging and covert safety risks. In this work, we propose an efficient framework for characterizing, evaluating, and mitigating these risks in long-horizon agent tasks. Specifically, we update the agentic safety taxonomy to accommodate emergent risks from long-horizon execution scenarios with ATBench-Pro. We further develop ManipulationArena and introduce goal manipulation attack methods, which frequently occur in long-horizon agent tasks. To identify these risks more efficiently, we train AgentDoG2, AgentDoG-Jev, and AgentDoG-Step (0.8B, 2B, 4B, 8B, and 9B parameters) for trajectory- and step-level safety evaluation, outperforming closed-source models (e.g., GPT-6.1-Sol) with almost 100x speedup compared to AgentDoG1.5. Finally, we explore a preliminary safe agentic recursive self-improvement method with AgentDoG for auto-alignment. Extensive experimental results indicate that the AgentDoG2 family and the proposed attack method achieve state-of-the-art performance in diverse and complex long-horizon agentic scenarios. All models and datasets are openly released.",
      "upvotes": 111,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://github.com/AI45Lab/AgentDoG",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.41434",
      "arxiv_url": "https://arxiv.org/abs/2611.41434",
      "title_ja": "AgentDoG2: 長期エージェントタスクにおける創発的リスクのための効率的なアライメント枠組み",
      "summary_ja": "長期間実行されるエージェント特有の安全リスクを評価・防御するフレームワーク。"
    },
    {
      "id": "2611.38800",
      "title": "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
      "abstract": "As Large Language Models (LLMs) advance in programming, complex game generation has emerged as a challenging testbed for spatial reasoning capability. However, evaluating generated games beyond runnability remains difficult: existing benchmarks rely mainly on programmatic checks or LLM-as-judges, overlooking the open-ended, subjective nature of player experience. We introduce AAAWorld, a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres. Our play-before-judge protocol pairs synchronized gameplay recordings and inputs with human ratings to measure Reference Attainment (RA), the percentage of quality achieved relative to the reference game. We propose an Efficient Elimination Evaluation (EEE) mechanism to facilitate game generation evaluation across Easy, Medium, and Hard tasks, plus a 15-task challenge comparing five harnesses and four-round feedback strategies. In the main study, certified annotators contributed 11,794 qualified evaluations over 979 playable versions across eight models and five harnesses. GPT-6 Astra achieves the highest RA in all three OpenCode tiers and outperforms Opus 5.5 on Easy and Medium despite lower Auto checklist scores. Multi-round analysis shows player feedback outperforms Reward-driven Self-Improvement (RSI) guided by Auto reports across both playability bottlenecks and overall experience. Our trained Game Reviewer Agent (GRA) produces scores closer to human judgments than those of the frozen baselines, with DEV/TEST mean absolute errors of 6.92/7.45 when scoring shared human replays (GRA-35B) and 7.58/7.85 when playing and scoring its own trajectories (GRA-GRPO-9B).",
      "upvotes": 110,
      "github_stars": 95,
      "github_repo": "https://github.com/InfRec-Cardinal/AAAWorld",
      "project_page": "https://bench.cardinal-agi.com/aaaworld",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2611.38800",
      "arxiv_url": "https://arxiv.org/abs/2611.38800",
      "title_ja": "AAAWorld: 単一プロンプトでのAAAゲーム生成にどこまで近づいているか？",
      "summary_ja": "15ジャンルにわたる生成ゲームを、人間基準のプレイ体験に基づき評価する手法。"
    },
    {
      "id": "2612.03216",
      "title": "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model",
      "abstract": "Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains challenging. Rather than relying on independent diffusion backbones or auxiliary VAE representations, we introduce Beers, an end-to-end UMM that directly preserves the native visual encoder and language backbone of a pretrained VLM, fully sharing multimodal computation across understanding, generation, and editing. To address the challenges of direct RGB prediction, we introduce a Dimension Bottleneck into the gated detail-residual pathway and append three Transformer blocks in the pixel prediction head. Furthermore, we construct a progressive training paradigm by incorporating Masked Image Reconstruction during pretraining and continuously co-training on instruction-based editing, which mitigates task conflicts, enables a smooth transfer from understanding to generation, and unlocks zero-shot generalization to multi-turn image editing. Extensive experiments demonstrate that Beers achieves state-of-the-art generation performance among UMMs of comparable scale while nearly fully preserving the VLM's understanding capabilities.",
      "upvotes": 109,
      "github_stars": 39,
      "github_repo": "https://github.com/ernie-research/Beers",
      "project_page": "https://ernie-research.github.io/Beers/",
      "comments": 4,
      "org": "ernie-research",
      "url": "https://huggingface.co/papers/2612.03216",
      "arxiv_url": "https://arxiv.org/abs/2612.03216",
      "title_ja": "Beers: 学習済み視覚言語モデルにおけるピクセル空間生成の解放",
      "summary_ja": "外部モデルを使わず、既存のVLM構造のみで画像の理解・生成・編集を統合。"
    },
    {
      "id": "2611.34821",
      "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
      "abstract": "Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matched budgets (parameters, FLOPs and KV cache). However, the reported gains still confound parameter revisit with other design choices, e.g., network shape and residual scale. We ask, what does parameter revisit itself buy? Using matched non-revisit controls, we find that parameter revisit itself buys almost nothing. We argue that revisit only offers a freedom an MoE already has, i.e., trading experts for depth (more layers, fewer experts each) at fixed parameters. First, at matched budgets, we decompose the state-of-the-art looped recipe, with revisit last. A non-revisit control retains all the gain. Most comes from network shape, and the rest from residual scale. We prove this scale acts as a lower learning rate on revisited layers. This helps under AdamW's uneven layer step sizes, but disappears under Muon, which keeps them nearly equal. Second, beyond matched budgets, we evaluate revisit by adding compute at fixed parameters. One extra visit gains more than doubling the experts. Yet without revisit, a deeper standard MoE at equal parameters and compute obtains 90.2% of that gain under Muon. Overall, gains come from network shape, the optimizer and added compute, which a standard MoE can adopt. Accordingly, we propose LoopTitan-Base as a stronger MoE baseline. Under Muon, it matches the strongest looped recipe without revisit or residual scale. We open-source LoopTitan and release 17 pretrained models (including LoopTitan-Base and the control). Our experiment record is public as GitHub issues, with predictions pre-registered and the full exploration history kept. This is our Phase 1 technical report, laying the foundation for follow-up studies.",
      "upvotes": 108,
      "github_stars": 264,
      "github_repo": "https://github.com/datamllab/LoopTitan",
      "project_page": "https://datamllab.github.io/LoopTitan/",
      "comments": 4,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34821",
      "arxiv_url": "https://arxiv.org/abs/2611.34821",
      "title_ja": "LoopTitan: パラメータの再訪はMixture-of-Expertsに何をもたらすか？",
      "summary_ja": "MoEでの層の反復利用を検証し、深さと専門家のトレードオフとしての性質を解明。"
    },
    {
      "id": "2611.41901",
      "title": "EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training",
      "abstract": "Data-centric recursive self-improvement (RSI) seeks to improve a model by repeatedly turning its evolving behavior into new training data. For tool-using agents, sustaining this process is more difficult because the data are executable environments: each round must preserve a coherent and tight connection from observed behavior to training intent, executable realization, and realized learning outcomes. Our analysis finds that even a capable agent frequently loses this connection, showing an incomplete understanding of model behavior, unfaithful implementation of intended environments, and ineffective use of feedback across iterations. To address these challenges, we introduce , a framework that organizes environment evolution around traceable training targets. It combines a traceable behavioral map to expose recurring patterns, iterative environment construction to faithfully realize training targets as executable environments, and target-conditioned context refinement to facilitate accumulated feedback utilization. This turns environment generation from a sequence of isolated attempts into a closed-loop data improvement process that adapts as the target model changes. Extensive experiments on τ^2-Bench, BFCL-v4, and AppWorld show that yields substantial improvements in the target model's performance, while the vanilla agent baseline shows no consistent improvement trend.",
      "upvotes": 95,
      "github_stars": 17,
      "github_repo": "https://github.com/microsoft/EnvOpt",
      "project_page": "https://microsoft.github.io/EnvOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2611.41901",
      "arxiv_url": "https://arxiv.org/abs/2611.41901",
      "title_ja": "EnvOpt: エージェント事後学習のためのクローズドループ環境最適化",
      "summary_ja": "エージェントの行動に合わせて実行環境を自動修正・生成し、自己改善を促進する手法。"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "abstract": "As large language model (LLM) agents increasingly rely on external skills to solve complex tasks, effectively retrieving useful skills from large repositories has become essential. However, existing skill search methods primarily rely on the initial user request, overlooking the evolving capability needs that arise as agents execute tasks. To address this limitation, we introduce Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill. Agents use the meta-skill to autonomously formulate queries for the current step, inspect candidate skills, load suitable ones, and search again as new needs arise. Training a skill search model for this paradigm requires data that capture both what agents search for during execution and which skills help them make progress. To obtain these data, we develop a skill-grounded synthesis pipeline that produces nearly 100K executable tasks and collect trajectories from agents performing them. From these trajectories, we extract search queries and derive supervision based on skill relevance, adoption, and utility to train our skill searcher with a masked contrastive objective. We further construct complementary benchmarks for offline skill search and end-to-end task execution. Extensive experiments demonstrate that Skill-Venus improves skill search performance over corresponding base models. Notably, across three agent models, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4%, demonstrating the value of skill search aligned with agents' evolving capability needs.",
      "upvotes": 93,
      "github_stars": 19,
      "github_repo": "https://github.com/inclusionAI/Skill-Venus",
      "project_page": "https://huggingface.co/collections/inclusionAI/skill-venus",
      "comments": 4,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2611.38132",
      "arxiv_url": "https://arxiv.org/abs/2611.38132",
      "title_ja": "Skill-Venus: エージェント指向のスキル検索に向けて",
      "summary_ja": "タスク実行中に必要なスキルをエージェントが自律的に検索・取得できるメタスキル。"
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
      "title_ja": "EmbodiedExploreGym: 探索、相互作用、メモリを通じた身体的タスクの完遂",
      "summary_ja": "3D環境での探索から判断までを一貫して評価する身体的エージェント用ベンチマーク。"
    },
    {
      "id": "2612.05086",
      "title": "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky",
      "abstract": "Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a district is best seen from above; a tree falling onto a street, from the ground. A recent real-city world model, Seoul World Model (SWM1), renders long-range videos across Seoul from retrieved street-view images, but it leaves these decisions to user-specified text prompts and camera paths, and it observes the city only from street level. To mitigate these limitations, we present Seoul World Model 2 (SWM2), an agentic world simulator that makes these decisions from a natural-language query and observes the city from street level to aerial views. Its agentic workflow derives scenario constraints from terrain, building, and other geospatial records, and plans a camera route at the altitude the scenario calls for. It then edits the retrieved references into a simulation draft that shows the scenario's extent and progression while preserving the surrounding cityscape, and the world model synthesizes the dynamics between these states. To observe the city from above, we synthesize flight videos from sparse aerial panoramas. The world model is trained jointly on aerial and street-level videos, with camera motion normalized to a shared scale so that the same camera control applies at both altitudes. SWM2 reduces street-level FVD by 27.3% and aerial camera error by 65.9% relative to SWM1. It also achieves the best simulation performance among the evaluated video world models and video editing models.",
      "upvotes": 86,
      "github_stars": 29,
      "github_repo": "https://github.com/naver-ai/seoul-world-model-2",
      "project_page": "https://seoul-world-model-2.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.05086",
      "arxiv_url": "https://arxiv.org/abs/2612.05086",
      "title_ja": "Seoul World Model 2: 地上から空までをカバーする実在都市のエージェント・シミュレーション",
      "summary_ja": "自然言語指示から最適な視点を選択し、都市の災害等を再現する自律型世界モデル。"
    },
    {
      "id": "2612.01618",
      "title": "WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation",
      "abstract": "We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexible model structure and concise training paradigm. First, we develop an Asymmetrical Mixture-of-Transformer (A-MoT), which unifies understanding and generation in a native pixel-space architecture. For the first time to our best knowledge, it tails attention residuals transformer into MoT, via asymmetrical attention and expert design for understanding and generation branches respectively. Such distinct adaptation integrate power from both model structures, allowing our WeGen2 to alleviate task conflict as well as lift model capacity for complex creation. Second, we introduce a Progressive Heterogeneous Training (PHT) paradigm, which optimizes A-MoT with heterogeneous task types and progressive visual resolutions via compositional training stages of alignment and creation. Such multi-granular optimization effectively boost our WeGen2 for diversified creation. With 61B total / 7B activated parameters, our WeGen2 achieves the top-tier performance on 11 generation/editing benchmarks, and shows elaborate creation capacity on various challenging commercial applications.",
      "upvotes": 86,
      "github_stars": 22,
      "github_repo": "https://github.com/WeChatCV/WeGen2",
      "project_page": "https://wechatcv.github.io/WeGen2/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.01618",
      "arxiv_url": "https://arxiv.org/abs/2612.01618",
      "title_ja": "WeGen2: 統一されたマルチモーダル制作のためのネイティブなピクセル空間モデリング",
      "summary_ja": "非対称MoT構造により、理解と生成をピクセル空間で高度に統合した基盤モデル。"
    },
    {
      "id": "2611.24578",
      "title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization",
      "abstract": "Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward the model itself. However, existing RSI still faces key challenges, including harness-bound gains that stay outside the base model, black-box supervision that reads only the model's outputs, and imprecise edits whose site and strength are fixed in advance. To address these challenges, we propose BaseRSI, a new paradigm of Recursive Harness Internalization: the base model improves its harness, then writes what the harness adds into its own weights through training-free edits, round after round on its own responses. To support this paradigm, we introduce ReGap, a mechanism that supervises every transformer block with the high-dimensional activation difference that the harness makes at that block alone, and updates the block's weights along this signal in a low-dimensional subspace. Building on this mechanism, we further propose ReKey, an algorithm that writes this signal by regression into a few key-value neurons of every block, and measures the site and strength of each edit on the model's own responses. Moreover, the base model fills every role of this recursion with forward passes alone, and its edits, written at different sites, compose in one checkpoint without refitting. Experimental results on ten visual reasoning benchmarks show that BaseRSI consistently improves a base vision-language model both in distribution and on held-out benchmarks. Our code is available at https://github.com/beita6969/BaseRSI.",
      "upvotes": 80,
      "github_stars": 59,
      "github_repo": "https://github.com/beita6969/BaseRSI",
      "project_page": "https://beita6969.github.io/BaseRSI/",
      "comments": 6,
      "org": "Chinese University of Hong Kong, Shenzhen",
      "url": "https://huggingface.co/papers/2611.24578",
      "arxiv_url": "https://arxiv.org/abs/2611.24578",
      "title_ja": "BaseRSI: 学習なしのハーネス内部化によるベース視覚言語モデルの再帰的自己改善",
      "summary_ja": "外部ツールの能力を学習なしの重み編集でモデル自身に取り込む自己改善パラダイム。"
    },
    {
      "id": "2611.37452",
      "title": "When Does Temporal Grounding Help Video Reasoning?",
      "abstract": "Temporally Grounded Reasoning (TGR) models first predict the video spans that support their answer, and then answer the question. Whether the answer actually depends on these spans is still unclear, and existing benchmarks were not designed to measure this dependence, which we call grounding reliance. We study this by introducing ReliaNeedle, a controlled needle-in-a-haystack benchmark whose answers require the visual evidence inside the annotated span. To measure reliance without ground-truth span annotations, we introduce ReGAP, which compares the confidence change after deleting the predicted span with that after deleting equally long random segments, and validate it on ReliaNeedle. Despite strong results on standard metrics, most TGR models rely on their predicted spans less than their pretrained backbones do. We trace this weakness to training data and recipes. For the data, we introduce RelyGen to annotate VideoQA pairs with correctly located, necessary evidence spans; training on just 20k such samples more than doubles ReGAP. Our training analysis shows that supervised initialization is needed to couple answering with localization. Subsequent reinforcement learning with a grounding-only reward improves both reliance and accuracy, whereas rewarding answers erodes reliance. Finally, better temporal grounding improves accuracy only for high-reliance models, showing that temporal grounding helps video reasoning only when the answer relies on it.",
      "upvotes": 77,
      "github_stars": 53,
      "github_repo": "https://github.com/shuyansy/TGR-Reliance",
      "project_page": "https://shuyansy.github.io/TGR-Reliance/",
      "comments": 4,
      "org": "Multimedia and Human Understanding Group",
      "url": "https://huggingface.co/papers/2611.37452",
      "arxiv_url": "https://arxiv.org/abs/2611.37452",
      "title_ja": "時間的グラウンディングはいつ動画推論に役立つのか？",
      "summary_ja": "回答が動画の特定区間に依存しているかを測定するReliaNeedle指標を導入。"
    },
    {
      "id": "2612.04349",
      "title": "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding",
      "abstract": "Understanding motion and evolving spatial relationships in 3D remains challenging for multimodal large language models (MLLMs). 3D trajectories provide explicit motion evidence for such 4D understanding, but from whose motion and which perspective should MLLMs see? Our controlled study shows that providing world coordinate trajectories yields only limited gains in 4D question answering (QA). Expressing the same motion from the perspective aligned with the question, however, substantially improves the performance. This finding motivates Quartet4D, a framework that constructs and learns to use question-aligned relative trajectories for 4D QA. Its grounding module identifies the target and required perspective for trajectory construction, while Trajectory-QA MLLM uses the resulting motion evidence to answer questions. Experiments on DSI-Bench and VLM4D demonstrate consistent improvements over geometry-enhanced models. These gains show that expressing motion directly from the question's perspective helps MLLMs learn to digest 3D trajectory evidence more effectively for 4D QA.",
      "upvotes": 70,
      "github_stars": 10,
      "github_repo": "https://github.com/cvlab-kaist/Quartet4D",
      "project_page": "https://cvlab-kaist.github.io/Quartet4D/",
      "comments": 2,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.04349",
      "arxiv_url": "https://arxiv.org/abs/2612.04349",
      "title_ja": "正しい視点からの動き：質問に合わせた相対軌道によるMLLMの4D理解の向上",
      "summary_ja": "質問の視点に応じた相対的な3D軌道情報を与えることで、MLLMの動画理解を改善。"
    },
    {
      "id": "2612.02431",
      "title": "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback",
      "abstract": "Evaluating open-ended outputs requires task-dependent judgments across multiple aspects of quality that must be balanced in context. Existing proxy metrics and model-based evaluators do not consistently align with human preferences. Although humans can often identify the better of two outputs, converting those judgments into an effective evaluation procedure remains difficult. We present EvalOpt, a framework that evolves evaluators for open-ended tasks from human feedback while keeping base-model weights fixed. EvalOpt combines disagreement-based preference mining with depth-first evaluator evolution. It maintains a promising improvement direction across revisions until diagnostics support moving on or a rejection or resource limit is reached, while unsuccessful candidates guide further revisions without replacing the best evaluator retained on validation data. Across 19 domains, EvalOpt achieves 69.6% held-out decisive-pair accuracy, outperforming the initial Seed evaluator and GEPA, the strongest baseline, by 8.0 and 5.5 percentage points under matched feedback and search budgets. On four analysis domains, it exceeds fixed-patience continuation by 3.9 points, while preference mining improves over random sampling by 1.8 points in existing-label replay at the same feedback budget. Independent blinded judgments favor EvalOpt-guided over Seed-guided outputs at tie-aware preference rates of 60.8% for critique-guided refinement and 59.1% for reward-guided training.",
      "upvotes": 70,
      "github_stars": 28,
      "github_repo": "https://github.com/microsoft/EvalOpt",
      "project_page": "https://microsoft.github.io/EvalOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02431",
      "arxiv_url": "https://arxiv.org/abs/2612.02431",
      "title_ja": "EvalOpt: 人間のフィードバックによるオープンエンドタスク向け評価モデルの進化",
      "summary_ja": "モデル重みを変えず、人間の選好に基づき評価プロンプトを反復的に最適化する手法。"
    },
    {
      "id": "2612.06322",
      "title": "Agentic Geometric Perception",
      "abstract": "AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce Agentic Geometric Perception, a formulation in which an agent uses test-time computation to search over the inference procedure itself. We instantiate this formulation with an off-the-shelf coding agent that, given images or video, a natural language task description, and existing methods as tools, writes and executes a program tailored to each sample without task-specific training. Across 12 tasks spanning camera and object pose estimation, point tracking, and view synthesis, this minimal instantiation outperforms the strongest existing method in 15 of 16 benchmark settings, with accuracy improvements of up to 5.8x. Beyond improving accuracy, the programs constructed by the agent reveal useful combinations of information and geometric reasoning, suggesting directions for future geometric perception methods.",
      "upvotes": 69,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://agentic-geometric-perception.github.io/",
      "comments": 2,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.06322",
      "arxiv_url": "https://arxiv.org/abs/2612.06322",
      "title_ja": "エージェント型幾何学的知覚",
      "summary_ja": "幾何計算ツールをエージェントが自律的に選択・調整し、複雑な3D構造を復元。"
    },
    {
      "id": "2611.37432",
      "title": "Native Scalable Memory Models with Transformers",
      "abstract": "We introduce Memory Transformer (MeT), a novel method for native visual memory modeling that opens a new scaling dimension for vision Transformers. Its hierarchical memory maintains recurrent states updated from spatial features and returned through residual readouts, making persistent context an intrinsic part of the representation hierarchy. A separate hidden-state width controls memory capacity independently of backbone width and depth, while the retained state remains bounded as the input sequence grows. MeT reveals two complementary scaling trends: increasing memory capacity consistently improves accuracy at a fixed spatial backbone, and larger models deliver further gains at matched memory widths. Studies spanning three model sizes and fifteen capacity configurations demonstrate these gains with compact states and low computational overhead relative to same-size ViTs; per-frame latency remains nearly unchanged during memory scaling. On THUMOS14 and SSv2, MeT-Large outperforms state-of-the-art methods in accuracy, improving mAP and Top-1 accuracy over same-size ViTs by 6.69 and 26.91, respectively, with comparable parameter counts, GFLOPs, and GPU peak. Compared with TRecViT-Large, MeT-Large uses 92.7% less persistent state and provides approximately 3.0times faster causal framewise inference. MeT establishes native visual memory as an independently scalable architectural resource, opening a direct route to stronger visual models. Project page at https://hustvl.github.io/MeT.",
      "upvotes": 67,
      "github_stars": 100,
      "github_repo": "https://github.com/hustvl/MeT",
      "project_page": "https://hustvl.github.io/MeT",
      "comments": 3,
      "org": "HUST Vision Lab",
      "url": "https://huggingface.co/papers/2611.37432",
      "arxiv_url": "https://arxiv.org/abs/2611.37432",
      "title_ja": "Transformerによるネイティブでスケーラブルなメモリモデル",
      "summary_ja": "空間特徴から更新される回帰的状態を階層に組み込み、視覚記憶能力を拡張したMeT。"
    },
    {
      "id": "2612.03900",
      "title": "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models",
      "abstract": "Reinforcement learning (RL) directly on few-step generators reduces rollout cost and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rely on pretrained teachers, composite training objectives, reward gradients or learned proxies, or explicit policy likelihoods. To eliminate these dependencies, we introduce DiffusionPOND, an online RL framework for few-step generators based solely on distribution matching over rollouts from the evolving policy. Using black-box rewards, DiffusionPOND ranks rollouts into positive and negative distributions and matches a mixture of the online and negative distributions to the positive target, pulling the generator toward high-reward outputs while pushing it away from low-reward ones. In text-to-image RL at four function evaluations (NFE = 4) on SD3.5-M-Turbo, DiffusionPOND leads few-step baselines on six of seven metrics and ranks among the top two methods on five of seven metrics against 40-step RL baselines. In text-to-video RL at NFE = 4 on Wan2.1, DiffusionPOND outperforms both multi-step and few-step baselines at 1.3B with a VBench score of 84.25, and scales to 14B to improve Gemini-judged test-set video quality by 20.1% over the four-step initialization and 10.9% over the 50-step base model. Scaling further to 33B MiniMax-H3 for joint audio-video RL at NFE = 6, DiffusionPOND effectively reinforces the Pika initialization and achieves competitive performance among open-source few-step H3 models. Beyond bidirectional generators, DiffusionPOND also directly reinforces autoregressive video models, providing a simple and scalable RL framework across few-step generative paradigms. Project page: https://zhenglin-cheng.com/diffusion_pond",
      "upvotes": 64,
      "github_stars": 32,
      "github_repo": "https://github.com/Tencent-TEXCH/DiffusionPOND",
      "project_page": "https://zhenglin-cheng.com/diffusion_pond",
      "comments": 3,
      "org": "Tencent Games Central Tech",
      "url": "https://huggingface.co/papers/2612.03900",
      "arxiv_url": "https://arxiv.org/abs/2612.03900",
      "title_ja": "DiffusionPOND: 数ステップ拡散モデルのためのスケーラブルでオンラインな強化学習",
      "summary_ja": "教師モデル不要で、出力のランク付けと分布マッチングのみで拡散モデルを直接RL。"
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
      "title_ja": "LongWM-Bench: 長期相互作用における持続的かつ航行可能な世界の評価",
      "summary_ja": "長時間（最大180秒）の操作における世界モデルの一貫性と記憶保持力を評価。"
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
      "title_ja": "MarrBench: マルチモーダルエージェントは古典的な視覚タスクを解決できるか？",
      "summary_ja": "エージェントにプログラムを書かせてエッジ検出等の基礎視覚タスクを実行させ評価。"
    },
    {
      "id": "2612.02084",
      "title": "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation",
      "abstract": "Assistants for everyday life and scientific work must engage with users in real time while carrying out tasks that can take substantially longer than a conversational response. We present Sage-Interaction, an interaction omni-model that combines full-duplex communication with agentic task delegation through asynchronous background execution. To train Sage-Interaction, we develop a role-playing multi-agent system that generates interaction data from real-world scenarios, such as travel planning and scientific calculation. We further introduce an asymmetric objective for audio-video supervision to account for denser audio signals and sparser video signals. At inference time, a real-time frontend delegates longer-running tasks to a backend while continuing to interact with the user; the frontend then incorporates returned results into the ongoing conversation. Across full-duplex audio evaluations, Sage-Interaction achieves state-of-the-art performance on FD-Bench V1.5 with an aggregate score of 80.73 and a turn-taking latency of 1.29 seconds. It also achieves strong performance on streaming video understanding, leading open-source video models. On agentic tasks, it achieves state-of-the-art delegation F1 on Daily Delegation, with a time-to-speech latency of 1.02 seconds.",
      "upvotes": 59,
      "github_stars": 112,
      "github_repo": "https://github.com/InternLM/Sage-Interaction",
      "project_page": "https://internlm.github.io/Sage-Interaction/",
      "comments": 3,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02084",
      "arxiv_url": "https://arxiv.org/abs/2612.02084",
      "title_ja": "Sage-Interaction: エージェント的タスク委譲を備えた全方位対話モデル",
      "summary_ja": "リアルタイム対話と、非同期なバックグラウンド処理によるタスク実行を両立。"
    },
    {
      "id": "2612.01413",
      "title": "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities",
      "abstract": "Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation increasingly promising. However, whether current systems can build a complete, complex game remains unclear, as the long production pipeline makes end-to-end evaluation difficult and existing benchmarks cover only short or narrowly scoped game-generation tasks. We present 3AGameFactory-GameBench, a full-cycle game benchmark and, to our knowledge, the first to evaluate the capability of current models to build games across the entire production pipeline. Rather than judging only the final outcome, 3AGameFactory-GameBench decomposes game production into three stages: white-box construction, standalone asset generation, and playtesting with refinement. This design enables stage-level diagnosis while retaining the final integrated game as the ultimate evaluation target. We construct multiple complex game-production cases that cover a wide range of assets and refinement tests, and evaluate LLM-based agents and state-of-the-art generative models at each stage. Our results show that current systems remain far from reliably producing complete games: reference consistency remains generally weak, while white-box quality varies substantially across models. Moreover, high-quality standalone assets do not guarantee successful integration into a playable game. We hope 3AGameFactory-GameBench provides a foundation for diagnosing bottlenecks and guiding future research on full-cycle game generation.",
      "upvotes": 57,
      "github_stars": 1594,
      "github_repo": "https://github.com/OpenDCAI/GameFactory-3A",
      "project_page": "",
      "comments": 2,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2612.01413",
      "arxiv_url": "https://arxiv.org/abs/2612.01413",
      "title_ja": "3AGameFactory-GameBench: LLMの現実的なゲーム開発能力を評価するベンチマーク",
      "summary_ja": "企画から実行まで、ゲーム制作パイプラインの全工程を網羅的に評価する手法。"
    },
    {
      "id": "2611.40972",
      "title": "DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video",
      "abstract": "Vision-language models (VLMs) have made steady progress as in-vehicle driving assistants, yet existing evaluations largely remain offline, focusing on perception and short-term reasoning over pre-recorded driving scenes. A complementary capability is still underexplored: whether a model can continuously monitor a causal driving video stream and issue a calibrated alert when a user-specified condition is met. Existing driving benchmarks mainly assess reactive understanding, while recent streaming video benchmarks are developed largely outside the driving domain. To this end, we introduce DriveStreamBench, a driving and streaming video benchmark that organizes this capability spectrum into four cognitive levels constructed from a shared pool of driving events, to support level-wise capability profiling and gated evaluation. We evaluate various vision-language models along with DriveStream-SFT, a supervised reference baseline trained on the benchmark's training split, under a unified streaming protocol. DriveStreamBench tests a basic but necessary capability, and all evaluated models fall short of it; current vision-language models are not yet ready for user-conditioned alerting in driving. Resources are available at https://github.com/AMAP-ML/DriveStreamBench and https://github.com/AMAP-ML/DriveStreamBench/releases.",
      "upvotes": 57,
      "github_stars": 69,
      "github_repo": "https://github.com/AMAP-ML/DriveStreamBench",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2611.40972",
      "arxiv_url": "https://arxiv.org/abs/2611.40972",
      "title_ja": "DriveStreamBench: ストリーミング走行動画におけるユーザー条件付き監視・通知の評価",
      "summary_ja": "走行映像を継続監視し、特定条件で警告を発するVLMのストリーミング能力を測定。"
    },
    {
      "id": "2611.38151",
      "title": "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation",
      "abstract": "Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/",
      "upvotes": 56,
      "github_stars": 232,
      "github_repo": "https://github.com/Steller-Chen/VideoRSI-code",
      "project_page": "https://steller-chen.github.io/VideoRSI/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.38151",
      "arxiv_url": "https://arxiv.org/abs/2611.38151",
      "title_ja": "VideoRSI: コードからビデオへの生成のための検証可能な自己改善",
      "summary_ja": "生成プログラムの物理・幾何学的整合性を検証し、動画生成モデルを自己改善。"
    },
    {
      "id": "2611.41909",
      "title": "Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation",
      "abstract": "Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible cross-event transitions and repetitive within-event behaviors, lacking explicit semantic reasoning and long-horizon planning. We introduce Semantic Forcing, a streaming framework that integrates high-level semantic evolution modeling into causal video synthesis. An autoregressive language model planner continuously predicts spatiotemporally aligned visual semantic tokens, with context-aware chain-of-thought reasoning to bridge incoming instructions with evolving visual context. In parallel, a causal diffusion transformer renderer synthesizes video chunks from streaming semantics, leveraging semantic-guided memory retrieval for long-range consistency. To support training, we construct EventVid, an event-centric dataset comprising 2.5M single-event and 245K multi-event videos with fine-grained annotations. Experiments demonstrate superior semantic coherence, instruction following, and visual quality over existing streaming approaches.",
      "upvotes": 55,
      "github_stars": 14,
      "github_repo": "https://github.com/KlingAIResearch/Semantic-Forcing",
      "project_page": "https://hjrphoebus.github.io/Semantic-Forcing/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2611.41909",
      "arxiv_url": "https://arxiv.org/abs/2611.41909",
      "title_ja": "Semantic Forcing: 対話型ビデオ生成における意味的進化の展開",
      "summary_ja": "言語モデルによる上位の意味予測を統合し、指示に応じた自然な動画遷移を実現。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Google's Antigravity Gains Parallel AI Agents, Terminal and 80 Plugins",
      "summary": "Google Antigravity's cloud agents now ship with terminals, Git, browsers, 80+ plugins, scheduled runs, and parallel swarm orchestration. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/google-s-antigravity-gains-parallel-ai-agents-terminal-and-80-plugins?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T10:03:06+09:00",
      "title_ja": "Google Antigravityが並列AIエージェント、ターミナル、80のプラグインを導入",
      "summary_ja": "ターミナルやブラウザ、Git、80以上のプラグインを備えたクラウドエージェントによる並列スウォーム実行が可能になった。"
    },
    {
      "lab": "AlphaSignal",
      "title": "JujoHotaru's HotaruBreedAnima 3.0 Rolls Back to Boost LoRA Compatibility",
      "summary": "JujoHotaru dropped HotaruBreedAnima v3.0, a cuteness-focused anime checkpoint that returns to the Anima Base 1.0 foundation for better LoRA compatibility. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/jujohotaru-s-hotarubreedanima-3-0-rolls-back-to-boost-lora-compatibility?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T10:01:47+09:00",
      "title_ja": "JujoHotaruがHotaruBreedAnima 3.0をリリース、LoRA互換性を向上",
      "summary_ja": "可愛さ重視のアニメチェックポイントが、LoRAとの互換性を高めるためにAnima Base 1.0の基盤へとロールバックした。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Vector Institute's Bootleg Beats I-JEPA by 10 Points Using Hidden-Layer Targets",
      "summary": "Bootleg trains vision models by predicting multiple hidden layers of a teacher at once, gaining 10% over I-JEPA on frozen probes. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/vector-institute-s-bootleg-beats-i-jepa-by-10-points-using-hidden-layer-targets?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T09:01:40+09:00",
      "title_ja": "Vector InstituteのBootleg、中間層の予測によりI-JEPAを10ポイント上回る",
      "summary_ja": "教師モデルの複数の中間層を一度に予測して学習することで、ビジョンモデルの精度がI-JEPAより10%向上した。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Conservation X Labs' MiewID-msv3 Identifies 64 Wildlife Species With 98.8% Accuracy",
      "summary": "Conservation X Labs released MiewID-msv3, a 51M-parameter model that identifies individual animals across 64 species from a single photo. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/conservation-x-labs-miewid-msv3-identifies-64-wildlife-species-with-98-8?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T08:01:27+09:00",
      "title_ja": "Conservation X LabsのMiewID-msv3、64種の野生動物を98.8%の精度で識別",
      "summary_ja": "1枚の写真から64種の野生動物の個体を識別できる、5,100万パラメータの新しいモデルが公開された。"
    },
    {
      "lab": "AlphaSignal",
      "title": "OpenQlaw Fixes AI Microscopy Counting Errors With 100% Exact Results",
      "summary": "A new agentic system fixes the hallucinated-count problem when vision-language models try to tally 2D material flakes in microscopy images. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/openqlaw-fixes-ai-microscopy-counting-errors-with-100-exact-results?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T07:01:24+09:00",
      "title_ja": "OpenQlawがAI顕微鏡のカウントエラーを修正し100%正確な結果を実現",
      "summary_ja": "顕微鏡画像内の2D材料片を数える際に生じるVLMのハルシネーション問題を、エージェントシステムにより解消した。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Cognition's Security Bot Automatically Fixes 70% of Code Vulnerabilities",
      "summary": "Cognition launched Security Bot inside Devin Security, an agent that triages vulnerability findings, opens fixes, and nags code owners until pull requests merge. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/cognition-s-security-bot-automatically-fixes-70-of-code-vulnerabilities?utm_source=rss&utm_medium=feed",
      "published": "2026-12-05T06:28:21+09:00",
      "title_ja": "CognitionのSecurity Botがコードの脆弱性の70%を自動修正",
      "summary_ja": "脆弱性の選別から修正案の作成、プルリクエストの統合までを自動で追跡・実行するエージェントがDevin Securityに登場。"
    },
    {
      "lab": "Google Research",
      "title": "Commitment tuning: Training reasoning models without annotated rationales",
      "summary": "General Science",
      "url": "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/",
      "published": "2026-12-05T01:05:12+09:00",
      "title_ja": "Commitment tuning：注釈付き論理なしでの推論モデルのトレーニング",
      "summary_ja": "注釈付きの根拠（rationale）を用いずに推論モデルを訓練する手法について提示している。"
    },
    {
      "lab": "OpenAI",
      "title": "Expanding AI access for California’s public servants",
      "summary": "Eligible California state and local agencies can get ChatGPT Enterprise with no monthly platform fee per user and 50% off usage. Learn how to request a quote.",
      "url": "https://openai.com/index/expanding-ai-access-california-government",
      "published": "2026-12-05T01:00:00+09:00",
      "title_ja": "カリフォルニア州公務員へのAIアクセス拡大",
      "summary_ja": "カリフォルニア州の公的機関に対し、月額基本料無料および使用料50%オフでChatGPT Enterpriseを提供する。"
    },
    {
      "lab": "Hugging Face",
      "title": "Ash: a leading Physical AI model built for the edge",
      "summary": "",
      "url": "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model",
      "published": "2026-12-05T00:30:06+09:00",
      "title_ja": "Ash：エッジ向けに構築された主要なフィジカルAIモデル",
      "summary_ja": "エッジデバイスでの動作を想定して構築された、最先端のフィジカルAI（物理AI）モデルを紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "Sierra completes 3 months of work in 2 days with Codex",
      "summary": "Sierra uses Codex to build and scale an internal AI platform that helps employees find answers, prepare for meetings, ship code, and more.",
      "url": "https://openai.com/business/customer-stories/sierra-internal-ai-codex",
      "published": "2026-12-04T09:00:00+09:00",
      "title_ja": "SierraがCodexを活用し、3ヶ月分の業務を2日間で完了",
      "summary_ja": "Codexを用いて社内AIプラットフォームを構築し、情報検索や会議準備、コード提供などの業務を大幅に効率化した。"
    },
    {
      "lab": "Hugging Face",
      "title": "Welcome Qwen 4: Cutting-edge intelligence on-device",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4",
      "published": "2026-12-04T09:00:00+09:00",
      "title_ja": "Qwen 4登場：オンデバイスでの最先端インテリジェンス",
      "summary_ja": "デバイス上で動作する、最先端の知能を備えたQwen 4を新たに導入する。"
    },
    {
      "lab": "Google Research",
      "title": "Introducing MedGemma 2: Our most capable open model for health AI developers",
      "summary": "Generative AI",
      "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/",
      "published": "2026-12-04T02:11:00+09:00",
      "title_ja": "MedGemma 2の紹介：ヘルスケアAI開発者向けの最も有能なオープンモデル",
      "summary_ja": "医療分野のAI開発に向けて設計された、Googleの最も高性能なオープンソースの生成AIモデル。"
    },
    {
      "lab": "Hugging Face",
      "title": "Molmo 3: Bringing 3D understanding and grounding to an open vision-language model",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3",
      "published": "2026-12-04T00:55:32+09:00",
      "title_ja": "Molmo 3：オープンな視覚言語モデルに3D理解とグラウンディングを導入",
      "summary_ja": "オープンな視覚言語モデルにおいて、3次元の理解と実世界への紐付け（グラウンディング）を実現した。"
    },
    {
      "lab": "OpenAI",
      "title": "Intuit and OpenAI build NightFalcon to secure complex workflows",
      "summary": "NightFalcon combines Intuit’s business context with OpenAI’s cyber capabilities to automate investigations and guide remediation.",
      "url": "https://openai.com/business/customer-stories/intuit",
      "published": "2026-12-03T23:00:00+09:00",
      "title_ja": "IntuitとOpenAIが複雑なワークフローを保護するNightFalconを構築",
      "summary_ja": "Intuitのビジネス文脈とOpenAIのサイバー機能を組み合わせ、調査の自動化と修復のガイダンスを行う。"
    },
    {
      "lab": "OpenAI",
      "title": "How we measure alignment",
      "summary": "We measure alignment through static evals, monitoring during training and deployment, and adversarial auditing. We explain what each approach can reveal and where it falls short.",
      "url": "https://openai.com/index/how-we-measure-alignment",
      "published": "2026-12-03T21:00:00+09:00",
      "title_ja": "アライメントの測定方法について",
      "summary_ja": "静的評価、訓練・配備時の監視、敵対的監査を通じてアライメントを測定し、各手法の利点と限界を解説する。"
    },
    {
      "lab": "OpenAI",
      "title": "Pillsbury is rethinking access to its collective legal knowledge",
      "summary": "Chief AI Officer Oz Benamram explains how AI could help lawyers draw on the firm’s prior work while keeping legal judgment in their hands.",
      "url": "https://openai.com/business/customer-stories/pillsbury",
      "published": "2026-12-03T17:00:00+09:00",
      "title_ja": "Pillsburyによる法的知見へのアクセス再考",
      "summary_ja": "弁護士が法的判断を維持しつつ、事務所の過去の業務実績をAIで活用・参照する方法を模索している。"
    },
    {
      "lab": "Hugging Face",
      "title": "VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/visionpsy2-blog",
      "published": "2026-12-03T14:01:31+09:00",
      "title_ja": "VisionPsy2：オンデバイスVLMにおける10億パラメータ未満の限界に挑戦",
      "summary_ja": "10億パラメータ以下の小規模なオンデバイス向け視覚言語モデルの性能をさらに押し上げる。"
    },
    {
      "lab": "Apple ML",
      "title": "HyperTransport: Amortized Conditioning of T2I Generative Models",
      "summary": "As foundation models grow in capability, the ability to efficiently and reliably control their behavior becomes critical. Fine-tuning these models can be costly, and while prompting can be practical for controllability, it offers no continuous, interpretable control over the strength of a requested attribute. This limitation has driven interest in activation steering techniques that offer more stable and predictable control over model behavior. However, existing activation steering methods require per-concept optimization, which makes them ill-suited to deployment scenarios where the concept…",
      "url": "https://machinelearning.apple.com/research/hypertransport-amortized-conditioning",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "HyperTransport：T2I生成モデルの償却条件付け",
      "summary_ja": "活性化ステアリング技術を用い、生成モデルの属性強度を連続的かつ解釈可能に制御する効率的な手法。"
    },
    {
      "lab": "Apple ML",
      "title": "FastFrames: Video Generation at Interactive Latency",
      "summary": "Autoregressive video diffusion models generate frames based on new observations and inputs, making them a promising medium for interactive visual experiences. However, existing models can be orders of magnitude too slow for fluid interaction. This paper introduces FastFrames, a family of fast autoregressive video diffusion models that achieves interactive latency without compromising quality. We profile the inference pipeline of state-of-the-art models and find that operations often treated as fixed implementation details, such as VAE decoding and KV cache updates, in fact account for over…",
      "url": "https://machinelearning.apple.com/research/fastframes-video-generation",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "FastFrames：対話型レイテンシでのビデオ生成",
      "summary_ja": "推論パイプラインの最適化により、品質を損なわずにインタラクティブな速度でのビデオ生成を可能にするモデル群。"
    },
    {
      "lab": "Apple ML",
      "title": "Statistically Optimal and Near Linear Time Hypothesis Selection",
      "summary": "In hypothesis selection we are given n distributions q_1, …, q_n on a countable domain X and samples from an unknown distribution p. The goal is a distribution q with TV(p, q) ≤ α min_i TV(p, q_i) + ε. The factor α = 2 is optimal for algorithms using a number of samples from p that is independent of |X|, and in general only improper learners achieve it. We give a learner that achieves α = 2 with O(log(n/δ)/ε^2) samples of p, with probability at least 1− δ. This matches the sample complexity of Yatracos’s factor-3 estimator, and it removes the logarithmic factors in the factor-2 bound of…",
      "url": "https://machinelearning.apple.com/research/optimal-hypothesis-selection",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "統計的に最適で準線形時間の仮説選択",
      "summary_ja": "未知の分布に最も近い分布を、計算効率よく、かつ最適なサンプル数で特定するための新しい学習アルゴリズム。"
    },
    {
      "lab": "Apple ML",
      "title": "Points That Matter: Informative Point Selection for Training-Free Referring Segmentation",
      "summary": "A small set of point prompts can connect language-based localization to pixel-level segmentation, but its usefulness depends on which points are selected. A coarse bounding box may include distractors and background, and poorly chosen points can further misdirect the segmenter. We study how to construct informative prompts under a small point budget without task-specific training. Our method, PinPoint, fuses four classical visual cues to select spatially diverse interior points, uses a frozen vision-language model (VLM) to verify their positive or negative semantics, and filters low-confidence",
      "url": "https://machinelearning.apple.com/research/informative-point-selection",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "Points That Matter：訓練不要な参照セグメンテーションのための情報的な点選択",
      "summary_ja": "視覚的手がかりとVLMを融合し、少数の点プロンプトで高精度なセグメンテーションを実現する「PinPoint」手法。"
    },
    {
      "lab": "OpenAI",
      "title": "The demand for frontier intelligence",
      "summary": "OpenAI Economic Research examines how business use of frontier reasoning models is growing and how usage varies across roles and capabilities.",
      "url": "https://openai.com/index/the-demand-for-frontier-intelligence",
      "published": "2026-12-03T05:00:00+09:00",
      "title_ja": "フロンティア・インテリジェンスへの需要",
      "summary_ja": "ビジネスにおける高度な推論モデルの利用がどのように拡大し、役割や機能ごとにどう異なるかを調査した報告。"
    },
    {
      "lab": "Hugging Face",
      "title": "EVA-Bench Goes Multilingual: What English Scores Don't Tell You",
      "summary": "",
      "url": "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual",
      "published": "2026-12-03T00:06:47+09:00",
      "title_ja": "EVA-Benchが多言語対応へ：英語のスコアだけでは分からないこと",
      "summary_ja": "評価ベンチマークを多言語化し、英語のみの評価では見えてこないモデルの性能を明らかにする。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Delete the Paper, Beat the Authors: Introducing FrontierCS 2",
      "summary": "We took 48 published CS papers, deleted each one's key contribution from its own repository, and asked frontier agents to write it back better than the authors did. The best agent pulls it off on 28 of them. The top three are within a point of each other. Paper · Leaderboard · Code · Runs on Hugging Face ·\nBlog correspondence: lihanc@berkeley.edu FrontierCS 2: 48 tasks in 13 domains, each built from a published paper. TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s re",
      "url": "http://bair.berkeley.edu/blog/2026/12/02/fcs2/",
      "published": "2026-12-02T18:00:00+09:00",
      "title_ja": "論文を削除し著者に勝つ：FrontierCS 2の導入",
      "summary_ja": "既存論文の主要な貢献を削除し、AIエージェントに再執筆させた結果、一部で著者を超える成果を上げた研究開発ベンチマーク。"
    },
    {
      "lab": "Hugging Face",
      "title": "Voice Code Bench joins the Open ASR Leaderboard",
      "summary": "",
      "url": "https://huggingface.co/blog/voice-code-bench",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "Voice Code BenchがOpen ASRリーダーボードに参加",
      "summary_ja": "音声認識（ASR）の評価指標として、新たにVoice Code Benchがリーダーボードに加わった。"
    },
    {
      "lab": "Google DeepMind",
      "title": "CellGemma: Predicting cell responses to help accelerate cancer research",
      "summary": "",
      "url": "https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/",
      "published": "2026-12-02T02:01:46+09:00",
      "title_ja": "CellGemma：がん研究を加速させるための細胞応答の予測",
      "summary_ja": "細胞の反応を予測することで、がん研究のスピードアップを支援するAIモデル「CellGemma」を紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate scientific data curation and citation verification with Google Antigravity",
      "summary": "New Scientific Literature customizations to turn papers into datasets and verified manuscripts.",
      "url": "https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",
      "published": "2026-12-02T01:58:29+09:00",
      "title_ja": "Google Antigravityによる正確な科学データキュレーションと引用検証",
      "summary_ja": "論文をデータセットに変換し、検証済みの原稿を作成するための新しい科学文献カスタマイズ機能。"
    },
    {
      "lab": "Google Research",
      "title": "Bringing climate risk into focus with GenFocal",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/",
      "published": "2026-12-01T04:25:53+09:00",
      "title_ja": "GenFocalで気候リスクに焦点を当てる",
      "summary_ja": "気候変動と持続可能性に関連するリスクを可視化し、理解を深めるための取り組み。"
    },
    {
      "lab": "Apple ML",
      "title": "On the Efficiency of Structured Pruning in Small Language Model Pretraining",
      "summary": "Companies that deploy generative language models on edge devices often need to train small models from scratch due to legal, data-governance, or product-customization requirements. An alternative approach is to train an enlarged model and compress it to the target size via structured pruning, but this advantage becomes unclear once the cost of pretraining the enlarged model is included. We introduce the enlarge-and-prune framework to study this question under full-cost accounting, and show that conventional enlarge-and-prune pipelines—which train the enlarged model, prune it, and recover in…",
      "url": "https://machinelearning.apple.com/research/efficiency-structured-pruning",
      "published": "2026-11-30T09:00:00+09:00",
      "title_ja": "小規模言語モデルの事前学習における構造化プルーニングの効率性について",
      "summary_ja": "大きなモデルを学習して削減する手法と、最初から小さなモデルを学習する手法の効率を全コスト計算で比較した研究。"
    },
    {
      "lab": "Google Research",
      "title": "Verifiable Social Reasoning for LLM Assistants",
      "summary": "Generative AI",
      "url": "https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/",
      "published": "2026-11-26T02:10:27+09:00",
      "title_ja": "LLMアシスタントのための検証可能な社会的推論",
      "summary_ja": "生成AIエージェントにおいて、社会的な文脈での推論結果を検証可能にするための取り組み。"
    }
  ]
};
