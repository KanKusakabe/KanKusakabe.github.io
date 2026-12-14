window.papersData = {
  "updated_at": "2026-12-14 18:00 JST",
  "arxiv": [
    {
      "id": "2612.18501",
      "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
      "url": "https://arxiv.org/abs/2612.18501",
      "pdf": "https://arxiv.org/pdf/2612.18501",
      "authors": [
        "Yixiong Chen",
        "Yue Ma",
        "Shujia Liang",
        "Bo Liu",
        "Yichen Feng",
        "Xinyi Bai"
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
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "cap"
      ],
      "star_quote": "AI agents advance beyond established research references on 30 of the 41 open problems.",
      "signals": [],
      "headline": "AIエージェントによる物理学の未解決問題への挑戦を測定するOpenPhysics-Bench",
      "what": "7つの物理学領域にわたる50のタスク（うち41が未解決問題）からなる、自律型AIエージェントの研究能力評価ベンチマークを構築しました。プログラムによる検証機（verifier）を用いて、既存の文献や検証済みの結果を超える進展を測定します。",
      "enables": "評価の結果、AIエージェントは41の未解決問題のうち30件で既存の研究リファレンスを超える進展を示し、35の新しい科学的知見（量子誤り訂正符号の最適距離など）を導き出しました。",
      "why_it_matters": "AIが科学的発見の最前線でどの程度貢献できるかを、客観的かつ検証可能な形で評価する枠組みを提供しています。",
      "tags": [
        "AIエージェント",
        "物理学",
        "ベンチマーク"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18616",
      "title": "Treecode Attention: Multipole Far-Field Approximations for Sub-Linear Long-Context LLM Decoding on GPUs",
      "url": "https://arxiv.org/abs/2612.18616",
      "pdf": "https://arxiv.org/pdf/2612.18616",
      "authors": [
        "Berenger Bramas",
        "Clement Flint"
      ],
      "categories": [
        "cs.LG",
        "cs.DC"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "https://gitlab.inria.fr/bramas/treecode-attention",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "On RTX 5090, our kernel reaches 1,760 GB/s (98.2% GDDR7 peak) and 7.37x speedup over cuDNN SDPA at 256k context",
      "signals": [],
      "headline": "N体問題の近似手法を応用した超長文コンテキストLLMデコード加速技術",
      "what": "Barnes-Hut法等のN体問題近似に想を得たBIRCH-TCを提案し、KVキャッシュ全体をメモリから読み出す代わりに、クエリに応じて精度を変えて評価するツリーコードを導入しました。重要なトークンには厳密な計算を、遠方の微小なクラスタには単極子近似などを適用します。",
      "enables": "RTX 5090において、256kコンテキスト時にcuDNN SDPA比で7.37倍の高速化を達成し、KVキャッシュを約8.5%まで圧縮しても高い精度を維持しました。",
      "why_it_matters": "KVキャッシュの増大によるメモリ帯域幅のボトルネックを、疎行列化による精度劣化を抑えつつ、計算の近似によって解消しています。",
      "tags": [
        "LLM",
        "GPU計算",
        "長文コンテキスト"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18369",
      "title": "QiMeng-KernelAgent: Closing the Feedback-Action Loop for High-Performance Kernel Generation",
      "url": "https://arxiv.org/abs/2612.18369",
      "pdf": "https://arxiv.org/pdf/2612.18369",
      "authors": [
        "Wenyi Li",
        "Shaohui Peng",
        "Jiangwei Liu",
        "Rulan Ai",
        "Yuanbo Wen",
        "Pucheng Dang"
      ],
      "categories": [
        "cs.DC",
        "cs.AI",
        "cs.CL"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to AAAI 2027. Extended version with full appendix (52 pages)",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "QiMeng-KernelAgent achieves geometric-mean speedups of up to 5.24x over expert libraries",
      "signals": [],
      "headline": "ハードウェア実行モデルに基づき高品質なCUDAカーネルを自動生成するAgent",
      "what": "QiMeng-KernelAgentは、ハードウェアのプロファイリング結果を具体的な最適化アクションに結びつける2層の閉ループフレームワークです。PlanDSLという独自言語を用いてハードウェア実行空間をモデル化し、データ移動やリソース利用率のボトルネックを論理的に分析・修正します。",
      "enables": "NVIDIA A800およびH100において、専門家によるライブラリを最大5.24倍上回る速度のカーネルを生成し、トークン消費量を87.9%削減しました。",
      "why_it_matters": "従来のブラックボックス的な試行錯誤ではなく、ハードウェア構造に即した決定論的な解析を取り入れることで、効率的なカーネル最適化を実現しています。",
      "tags": [
        "GPU",
        "コンパイラ",
        "AIエージェント"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18472",
      "title": "Recursive Dense Retrieval",
      "url": "https://arxiv.org/abs/2612.18472",
      "pdf": "https://arxiv.org/pdf/2612.18472",
      "authors": [
        "Justus-Jonas Erker",
        "Indraneil Paul",
        "Nishchay Yadav",
        "Nils Reimers",
        "Goran Glava\\v{s}",
        "Iryna Gurevych"
      ],
      "categories": [
        "cs.IR",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "34 pages, 5 figures, 37 tables. Project page: https://ukplab.github.io/RecursiveDenseRetrieval/ Code: https://github.com/UKPLab/RecursiveDenseRetrieval Model: https://huggingface.co/UKPLab/RDR-8B",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "We introduce RDR, a recursive dense retrieval framework that unifies single- and multi-hop retrieval.",
      "signals": [],
      "headline": "単一・複数ホップの検索を統合する再帰的密検索フレームワークRDR",
      "what": "検索目標と既に見つかった証拠を考慮して次のクエリを生成する、命令条件付きエンコーダを用いた再帰的検索手法です。エンコーディングとインデックス検索を繰り返して検索ツリーを構築し、ツリー全体のスコアを集約して最終的なランキングを作成します。",
      "enables": "MuSiQueベンチマークでRecall@5 80.14を達成し、既存の多段ホップ検索モデルを5.8ポイント上回る性能を示しました。",
      "why_it_matters": "従来個別に扱われていた単一ホップ検索と複数ホップ検索を、同一のエンコーダと再帰的なツリー構築プロセスで統合的に解決できる点が画期的です。",
      "tags": [
        "情報検索",
        "RAG",
        "NLP"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18073",
      "title": "PivotDraft: Redrafting Beyond the First Tree in Speculative Decoding",
      "url": "https://arxiv.org/abs/2612.18073",
      "pdf": "https://arxiv.org/pdf/2612.18073",
      "authors": [
        "Lingxiao Fu",
        "Tianci Meng",
        "Wenji Wang",
        "Haoyu Li",
        "Xiaotong Ji",
        "Rui Zhai"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "18 pages, 4 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "achieving 7.54-13.07x end-to-end speedup over BF16 autoregressive decoding and outperforming the fastest tuned direct trees by 9.28%-13.87%.",
      "signals": [],
      "headline": "FP8プロキシを用いた投機的デコード手法PivotDraftによるLLM推論の高速化",
      "what": "共有キャッシュを用いるFP8精度のプロキシステージを、BF16精度の検証プロセスの前に導入し、推論のツリー構造を動的に拡張する手法を提案しています。ターゲットモデルのconfirmed KV cacheを直接読み取り、プロキシが予測したパスに基づいてパラレルブロックドラフターがサブツリーを展開します。",
      "enables": "Qwen3モデルにおいて、BF16の自己回帰デコードと比較して7.54〜13.07倍の高速化を達成し、受理されるトークン長を平均16.75〜19.57まで向上させました。",
      "why_it_matters": "従来のツリー型投機的デコードの制約であったブランチ幅と深さのトレードオフを解消し、検証予算内でより長いコンテキストの生成効率を改善しています。",
      "tags": [
        "LLM",
        "推論加速",
        "投機的デコード"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18182",
      "title": "H-SynerFlow: Learning Synergetic Spatio-Temporal Flows via Hypergraph Structures for Action Quality Assessment",
      "url": "https://arxiv.org/abs/2612.18182",
      "pdf": "https://arxiv.org/pdf/2612.18182",
      "authors": [
        "Shaowu Yao",
        "Qing Lei",
        "Hongbo Zhang",
        "Jixiang Du",
        "Jin Gou",
        "Shangce Gao"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "16 pages, 12 figures. Published in IEEE Transactions on Circuits and Systems for Video Technology (TCSVT)",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "achieves a Spearman's correlation of 0.870 on RG, representing a 7.4% improvement over the previous best result of 0.810.",
      "signals": [],
      "headline": "ハイパーグラフ構造により微細な協調動作を捉えるアクション品質評価フレームワーク",
      "what": "動画内での長期的なアクション品質を評価するため、フレームと関節間の高次依存関係をモデル化するH-SynerFlowを提案しています。局所的なリズム変化を捉える細粒度エッジと、安定した実行パターンを捉える粗粒度エッジを使い分け、品質に不可欠な微細な協調パターンを抽出します。",
      "enables": "RGデータセットにおいてSpearmanの順位相関係数0.870を達成し、従来最高値（0.810）から7.4%の精度向上を実現しました。",
      "why_it_matters": "全体的な意味理解に偏りがちな従来手法に対し、品質決定要因となる瞬間的な協調動作を明示的にモデル化できる点が特徴です。",
      "tags": [
        "コンピュータビジョン",
        "動作解析",
        "グラフニューラルネットワーク"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18491",
      "title": "Elements to Blocks: Extending RISC-V Vector Memory Operations for Efficient Indexed-Block Accesses",
      "url": "https://arxiv.org/abs/2612.18491",
      "pdf": "https://arxiv.org/pdf/2612.18491",
      "authors": [
        "Bowen Wang",
        "Diyou Shen",
        "Chi Zhang",
        "Angelo Garofalo",
        "Luca Benini"
      ],
      "categories": [
        "cs.AR",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "7 pages, 6 figures, Design, 2027 Automation and Test in Europe Conference (DATE 2027)",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we propose indexed-block memory operations that transfer blocks of contiguous elements",
      "signals": [],
      "headline": "可変長ブロックへのインデックスアクセスを効率化するRISC-Vベクトル拡張",
      "what": "単一要素ではなく、各インデックスが連続した要素ブロックを指す「Indexed-block access」パターンをサポートするRISC-Vのメモリ命令拡張を提案しました。ブロック単位のロード/ストアユニットを実装し、ブロック内の連続性を活用した転送を可能にします。",
      "enables": "従来のRISC-Vベクトル命令（RVV）ベースの最適化済みカーネルと比較して、1.22〜8.32倍の高速化と、1.06〜7.50倍のエネルギー効率向上を達成しました。",
      "why_it_matters": "グラフ処理やLLM推論のベクトル量子化で頻出するメモリアクセスパターンのオーバーヘッドを、命令セットアーキテクチャ（ISA）レベルで解決しています。",
      "tags": [
        "コンピュータアーキテクチャ",
        "RISC-V",
        "LLM"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.17758",
      "title": "Second-Order Rigid-Body Dynamics Derivatives: A Recursive Method for the Vector-Tensor Product",
      "url": "https://arxiv.org/abs/2612.17758",
      "pdf": "https://arxiv.org/pdf/2612.17758",
      "authors": [
        "Shubham Singh",
        "John N. Nganga",
        "Patrick M. Wensing"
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
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "presents a recursive algorithm that computes this vector-tensor product for inverse dynamics in $O(Nd)$, without ever forming the tensor itself",
      "signals": [],
      "headline": "剛体力学の2次微分を高速計算する再帰的アルゴリズムの提案",
      "what": "動力学制約下での最適化に不可欠な反復計算において、ランク3のテンソルを直接生成せずにベクトルとテンソルの積を計算する再帰的アルゴリズムを提案しています。運動方程式のグローバルな分解に基づき、逆動力学から順動力学へとチェーンルールを用いて拡張しています。",
      "enables": "50自由度のTalosロボットにおいて、従来のフルテンソル手法と比較して逆動力学で約16倍、順動力学で約60倍の高速化を達成しました。",
      "why_it_matters": "従来は計算コストが膨大であった2次微分の計算をO(Nd)に抑えることで、複雑な多体系ロボットのリアルタイムな軌道最適化への適用が期待されます。",
      "tags": [
        "ロボティクス",
        "動力学",
        "最適制御"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18092",
      "title": "Unison: Unifying Weight Synchronization and Weight Offloading for LLM RL Post-Training via CXL Memory Pool",
      "url": "https://arxiv.org/abs/2612.18092",
      "pdf": "https://arxiv.org/pdf/2612.18092",
      "authors": [
        "Xi Wang",
        "Yizhuo Liang",
        "Taeyoon Kim",
        "Vinicius Petrucci",
        "Felippe Vieira Zacarias",
        "Myeongjae Jeon"
      ],
      "categories": [
        "cs.DC",
        "cs.AR",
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
      "star_quote": "weight synchronization should be treated as a weight sharing problem, not a weight transfer problem",
      "signals": [],
      "headline": "CXLメモリプールを活用したLLM強化学習の重み同期・オフロード統合システム",
      "what": "強化学習ポストトレーニングにおいて、トレーナーとロールアウトワーカー間の重み転送を共有メモリ問題として捉え直すUnisonを提案しました。CXLメモリプールを共通の重みプールとして使用し、全ワーカーが直接同じデータを参照する仕組みを構築しています。",
      "enables": "既存の転送システムと比較して、全重み同期時間を最大5.2倍、疎な重み同期においては最大109倍短縮しました。",
      "why_it_matters": "RDMAを用いた従来の通信グループ構築や転送プランの手間を省き、複数の計算ノード間での効率的なモデル重み共有を可能にします。",
      "tags": [
        "LLM",
        "強化学習",
        "分散システム"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.17467",
      "title": "DSALT: Sparse Attention with Adaptive Windows and Content-Selected Landmarks",
      "url": "https://arxiv.org/abs/2612.17467",
      "pdf": "https://arxiv.org/pdf/2612.17467",
      "authors": [
        "Leonardo Cofone"
      ],
      "categories": [
        "cs.CL",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 7 figures. Code: https://github.com/LeonardoCofone/dsalt. Library: https://github.com/LeonardoCofone/dsalt-library",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "At 131,072 tokens it reaches 23.9 against 79.6 for dense attention on the 48-layer model.",
      "signals": [],
      "headline": "適応型ウィンドウとランドマークトークンによる動的疎アテンションDSALT",
      "what": "各トークンが予測したサイズのローカルウィンドウと、ノルムベースのスコアで選ばれた少数の遠方ランドマークトークンのみを参照するDSALTを提案しています。層が深くなるにつれて表現が平均化（収縮）される問題に対し、Dobrushin係数を用いて注意行列の収縮を抑制する設計を行っています。",
      "enables": "131,072トークンの長文において、従来のアテンションよりも3.6〜7.3倍高速に動作しつつ、パープレキシティの崩壊を防ぐことに成功しました。",
      "why_it_matters": "スライディングウィンドウのような局所性だけでなく、遠方のコンテキストも動的に取り入れることで、計算コストを抑えつつ長距離の依存関係を維持しています。",
      "tags": [
        "LLM",
        "アテンションメカニズム",
        "推論加速"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18998",
      "title": "L2Ofor2SP: Learning-to-Optimize for Two-stage Stochastic Programs with Continuous Recourse",
      "url": "https://arxiv.org/abs/2612.18998",
      "pdf": "https://arxiv.org/pdf/2612.18998",
      "authors": [
        "Lidiia Shchichko",
        "Satyaveer S. Chauhan",
        "Erick Delage",
        "Roussos Dimitrakopoulos"
      ],
      "categories": [
        "math.OC",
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
      "star_quote": "the score-based policy trained with the objective-based loss is 1005 (facility location) and 123 (mine planning) times faster than Benders decomposition",
      "signals": [],
      "headline": "2段階確率計画法を高精度かつ高速に解くグラフニューラルネットワーク手法",
      "what": "バイナリの第1段階決定と連続な修正（recourse）を持つ2段階確率計画問題（2SP）に対し、グラフニューラルネットワーク（GNN）を用いた学習フレームワークL2Ofor2SPを提案しました。GNNが変数のスコアまたは解を予測し、それを制約条件下で最適化あるいは射影することで実行可能な解を得ます。",
      "enables": "施設配置問題や採鉱計画問題において、従来のBenders分解法より100〜1000倍以上高速でありながら、誤差を極めて小さく抑えた解を出力しました。",
      "why_it_matters": "訓練時よりも大規模でシナリオ数が多い未知のインスタンスに対しても高い汎化性能を示し、実務的な最適化問題の高速化に寄与します。",
      "tags": [
        "最適化",
        "GNN",
        "機械学習"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.18627",
      "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "url": "https://arxiv.org/abs/2612.18627",
      "pdf": "https://arxiv.org/pdf/2612.18627",
      "authors": [
        "Yixian Zhang",
        "Yi Nie",
        "Zuojun Li",
        "Huanming Zhang",
        "Jing Wei",
        "Zhipeng Hu"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 45,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲45"
      ],
      "headline": "最小構成インターフェースによる汎用ロボット操作エージェントLento 1.0",
      "what": "VLMとロボットハードウェア間のインターフェース（ARI）におけるバイアスとバリアンスのトレードオフを分析し、最適な「Minimal-Complete ARI」を特定しました。Qwen3.8-27Bをベースに、シミュレーションデータのみを用いた教師あり微調整（SFT）により、空間的・意味的な接地と自己修正能力を統合しています。",
      "enables": "実環境でのエンドツーエンドの遅延を0.89秒まで短縮し、GPT-6 Astraに迫る性能を維持しながら10倍以上の高速化を達成しました。",
      "why_it_matters": "複雑な推論コード（CoT）を介さず、コンパクトな構造化入出力のみでリアルタイムかつ汎用的なロボット操作が可能であることを示しました。",
      "tags": [
        "ロボティクス",
        "VLM",
        "エッジAI"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    },
    {
      "id": "2612.17541",
      "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
      "url": "https://arxiv.org/abs/2612.17541",
      "pdf": "https://arxiv.org/pdf/2612.17541",
      "authors": [
        "Hyeongmin Lee",
        "Seonghu Jeon",
        "Sunghwan Hong",
        "Jaeyoon Jung",
        "Suhwan Choi",
        "Jin Hyeon Kim"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://worv-ai.github.io/collaparte/",
      "hf_upvotes": 33,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲33"
      ],
      "headline": "パートナーの動作タイミング変化に適応するロボット方策の改善手法Fermata",
      "what": "人間や他のロボットとの共同作業において、パートナーの動きが一時停止したり速度が変わったりしても対応できるようにする手法です。従来の方策が「いつ」動くべきかを誤学習する原因がAction Chunkingにおける情報の漏洩（action leakage）にあることを突き止め、待機ポーズの維持や損失関数のマスキングなどの対策を導入しました。",
      "enables": "パートナーが長く停止する状況において、従来の方策が10%まで低下させた成功率を27〜34%（実機では22%から50%）まで向上させました。",
      "why_it_matters": "デモンストレーション時のタイミングに依存せず、現在の状況を見て動作を調整できる、より頑健な共同作業ロボットの実現に貢献します。",
      "tags": [
        "ロボティクス",
        "模倣学習",
        "人間機械協調"
      ],
      "fetched_at": "2026-12-14T18:00:38.114498+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.11844",
      "title": "Coding2Anything",
      "abstract": "Coding agents are extending code generation beyond software development into media production, interactive world building, and physical control. Across these settings, generated code specifies how a result is produced by defining which operations domain tools perform, in what order, and under what conditions. We argue that these developments can be understood within a common production paradigm, Coding2Anything, in which code serves as an interface for generation and control. We review representative systems, methods, and benchmarks across seven domains, examining what generated code controls, how it is executed, and how its outcomes are evaluated. Our analysis distinguishes successful execution from task completion and examines whether requirements are preserved across revisions. By bringing these findings together, we aim to clarify what these systems share as a generative paradigm. We close with a brief outlook on how this paradigm might support interactive worlds that evolve during use and physical workflows that adapt to new observations.",
      "upvotes": 216,
      "github_stars": 43,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 2,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "コードを生成インターフェースとして、メディア制作や物理制御など多様な領域を統合的に制御するパラダイムの提案。"
    },
    {
      "id": "2612.05429",
      "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
      "abstract": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face (https://huggingface.co/GensPI/Vidu-S3) and the code on GitHub (https://github.com/shengshu-ai/Vidu-S3).",
      "upvotes": 205,
      "github_stars": 1663,
      "github_repo": "https://github.com/shengshu-ai/Vidu-S3",
      "project_page": "https://github.com/shengshu-ai/Vidu-S3",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.05429",
      "arxiv_url": "https://arxiv.org/abs/2612.05429",
      "title_ja": "Vidu S3: リアルタイムの相互作用、編集、およびコード駆動型ゲーミング",
      "summary_ja": "MoEバックボーンを用い、1080p動画での対話や編集、コードによるゲーム生成を一般GPU上でリアルタイムに実現。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 140,
      "github_stars": 231,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 3,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3Dコーディング：基礎、表現、手法、ベンチマーク、および応用",
      "summary_ja": "3Dコンテンツを実行可能なプログラムとして表現し、編集やシミュレーションに適した構造的かつ統一的な枠組みを定義。"
    },
    {
      "id": "2612.11222",
      "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
      "abstract": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a static street-view image, so these models capture how a city looks but not how its traffic moves. We present Seoul Drive Model, a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling a city-scale traffic simulation with video generation. In a simulation built on lane-level road maps, signal data, and traffic measurements, an LLM server agent turns each natural-language what-if request into an executable program and corrects it based on the simulated outcome, while client agents drive the surrounding vehicles and react only to what they observe. A video generator conditioned on the simulated state and street-view images renders this world from any vehicle, starting at any moment, and the Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world. Grounding traffic as well as streets turns a world model into a tool for what-if questions about a real city, such as how drivers would make way for an approaching ambulance.",
      "upvotes": 120,
      "github_stars": 58,
      "github_repo": "https://github.com/naver-ai/seoul-drive-model",
      "project_page": "https://seoul-drive-model.github.io/",
      "comments": 5,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.11222",
      "arxiv_url": "https://arxiv.org/abs/2612.11222",
      "title_ja": "Seoul Drive Model: 現実世界の街路をプログラム可能な運転世界へ",
      "summary_ja": "都市規模の交通シミュレーションと動画生成を統合し、交通流や信号変化をプログラムで制御可能な運転モデルを構築。"
    },
    {
      "id": "2612.05701",
      "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
      "abstract": "We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems acquire and retain capabilities. The levels range from programmed control to improvement of the learning process itself, with task breadth reported alongside learning autonomy. Operating experience can change policies, executable skills, or persistent memory. A retained skill can improve later behavior even when the underlying model weights stay fixed. Our evaluation protocol measures gains on tasks held out from practice across operating periods, using a matched control with the updated weights, skills, or memory held fixed to estimate the effect of the update. A reporting template traces each retained update to its source and records the human effort involved in practice, resets, and approval. We audited public evidence for 24 selected systems. The reports document different parts of the learning cycle, from months of experience collection to skill gains within individual sessions. No system in the sample had public evidence that met the full criteria for sustained autonomous improvement, mainly because physical runs were short or lacked matched controls. The roadmap proposes experiments to compare learning in service with further offline training, test retention of earlier skills through self-initiated learning cycles, and assess revised learning procedures on fresh learners facing unfamiliar tasks. The comparisons account for computation, robot time, and human assistance.",
      "upvotes": 105,
      "github_stars": 18,
      "github_repo": "https://github.com/Roban-AI/levels-of-embodied-intelligence",
      "project_page": "https://roban-ai.github.io/blog/levels-of-embodied-intelligence/",
      "comments": 5,
      "org": "Roban",
      "url": "https://huggingface.co/papers/2612.05701",
      "arxiv_url": "https://arxiv.org/abs/2612.05701",
      "title_ja": "身体的知能のレベル：自己進化するロボットへのビジョンとロードマップ",
      "summary_ja": "ロボットの能力獲得と保持を評価する6段階のフレームワークを提案し、スキルの蓄積による学習の自律性を測定。"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "abstract": "Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action representation. Things become different when it comes to code-based action representation. While conventional end-effector (EEF) actions encode isolated motions, executable code inherently captures spatial relationships, temporal dependencies, and compositional logic, making much of the explicit chain-of-thought redundant. This motivates Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context beyond what executable code expresses. By unifying direct EEF control and high-level function calls with residual contextual semantics, code becomes a shared representation for action, reasoning, and memory. Building on this principle, we introduce PyRUA-Coder 1.0, an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning. Across five simulation benchmarks, PyRUA-Coder outperforms an equally sized reasoning agent with 18-45x lower token consumption and achieves approximately 1 s per inference turn. RCR further improves zero-shot task success over code-only generation by 6.6 and 12.1 percentage points on two unseen benchmarks. On RoboTwin 2.0, involving an unseen robot and physics engine, PyRUA-Coder achieves 57.1% success, 3.8x that of the strongest evaluated vision-language-action or world action model. The same policy operates zero-shot and in real time on an unseen physical dual-arm robot. These results suggest that effective open-world robot use requires not more explicit reasoning, but a more expressive action representation complemented by task-relevant residual context.",
      "upvotes": 100,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.17172",
      "arxiv_url": "https://arxiv.org/abs/2612.17172",
      "title_ja": "PyRUA-Coder 1.0: リアルタイムなオープンワールド・ロボット使用エージェントに向けて",
      "summary_ja": "コードベースの行動表現と行レベルのセマンティック注釈により、推論の冗長性を排除しロボットのリアルタイム制御を実現。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 95,
      "github_stars": 20,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 2,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor: インスタンス中心の生成ビデオレンダリングのスケーリング",
      "summary_ja": "各オブジェクトに永続的な空間アンカーを付与することで、動画生成における外観の一貫性と動きの精度を向上させる手法。"
    },
    {
      "id": "2612.11702",
      "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
      "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
      "upvotes": 91,
      "github_stars": 140,
      "github_repo": "https://github.com/TencentARC/WorldRender",
      "project_page": "https://luocfprime.github.io/WorldRender/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11702",
      "arxiv_url": "https://arxiv.org/abs/2612.11702",
      "title_ja": "WorldRender: プロキシ条件付き世界モデリングのためのマルチモーダル・マルチフィデリティデータセット",
      "summary_ja": "多様なプロキシ形式と詳細度をカバーし、長期的な一貫性を学習するための大規模なインタラクティブ動画世界データセット。"
    },
    {
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "abstract": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the image. To study this gap, we define latent knowledge as learned information and regularities whose expression or use is limited under specified task and access conditions. We trace its formation and organization, relate it to parametric and implicit knowledge and to dark knowledge in distillation, and compare studies by content, internal carrier, method, and supporting evidence. Behavioral comparisons reveal when answers change, but attributing a change to knowledge access requires accounting for the evidence each condition provides. Probes can recover information absent from an answer, while targeted interventions on components and computational paths test whether the model uses it to reach a decision. When performance improves, we must also ask where the information comes from. A prompt may cue prior knowledge, a supervised readout may learn part of the task, and a donor model may supply an item-specific clue. We therefore assess reuse by asking how recipients perform on new inputs, whether they still need the donor at inference, and which original capabilities they retain. We also review how studies measure accessibility and stability, use internal signals to assess answer reliability and model capabilities, and weigh gains against computational costs. Open questions include how to validate perceptual and action knowledge that is hard to verbalize, distinguish elicitation from new learning, and trace changes across architectures and updates. For scientific discovery, world models, and agents, the question is whether inferred regularities withstand independent tests, guide prediction and action in new settings, and can be revised in light of counterexamples.",
      "upvotes": 90,
      "github_stars": 22,
      "github_repo": "https://github.com/muzishen/Awesome-Latent-Knowledge",
      "project_page": "https://latentknowledge.org/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.17246",
      "arxiv_url": "https://arxiv.org/abs/2612.17246",
      "title_ja": "大規模基盤モデルにおける潜在的知識の理解と活用",
      "summary_ja": "モデルが学習済みだが適切に表現・利用できていない「潜在的知識」を定義し、その形成過程や組織化を体系的に分析。"
    },
    {
      "id": "2612.16318",
      "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
      "abstract": "We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general capabilities. We target healthcare workflows in which models must interpret evolving evidence, decide what to query, and act in the environment to deliver results. To support this setting, we use a multi-stage pipeline that progressively moves from knowledge acquisition to clinical decision execution: (1) pretraining on mixed medical and general corpora for a broad knowledge foundation, including a curated 2.4T-token medical corpus, (2) midtraining connects clinical evidence, diagnostic reasoning, and agent interaction through diagnostic paths, case reports, and tool-use trajectories, and (3) post-training turns medical reasoning, behavior alignment, and long-horizon interaction into verifiable tasks. LingSante-3.1-flash thus learns evidence-grounded judgment and state-dependent action rather than isolated capabilities. We then integrate capabilities from specialized reinforcement learning into a single model using multi-teacher on-policy distillation (MOPD), addressing both imbalances across tasks and conflicts in teacher supervision, and introduce exploratory MOPD (E-MOPD) to preserve valid student solutions that differ from teacher-preferred formulations. Across extensive evaluations, LingSante-3.1-flash shows strong performance on complex reasoning and agentic tasks in both medical and general domains. Model weights are available at https://huggingface.co/inclusionAI/LingSante-3.1-flash.",
      "upvotes": 89,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.16318",
      "arxiv_url": "https://arxiv.org/abs/2612.16318",
      "title_ja": "LingSante-3.1-flash: 医療インテリジェンスの最前線を押し広げる",
      "summary_ja": "2.4兆トークンの医療コーパスで訓練されたMoEモデルで、臨床的な意思決定や環境への働きかけを伴う高度な医療推論を実現。"
    },
    {
      "id": "2612.09310",
      "title": "ECOS: Exploration-Calibrated On-Policy Self-Distillation",
      "abstract": "On-policy self-distillation (OPSD) provides dense token-level supervision on a student's own trajectories. Reward extrapolation strengthens this supervision by amplifying teacher--student log-probability gaps, producing more discriminative targets that can improve student learning. However, we observe that training with extrapolated targets can be highly unstable across random seeds, with some runs collapsing within only a few training steps. Further analysis reveals a consistent signature of these failures: the entropy of the student's generation drops abruptly, sampling becomes nearly deterministic, and the model produces short, degenerate outputs. To mitigate this instability, we introduce Exploration-Calibrated On-policy Self-distillation (ECOS). ECOS estimates each extrapolated target's effect on generation entropy, preserves targets whose entropy reduction remains consistent with the teacher, and recalibrates those that would reduce entropy too aggressively. Experiments across fifteen task--scale settings show that ECOS achieves superior task performance with improved cross-seed stability.",
      "upvotes": 85,
      "github_stars": 78,
      "github_repo": "https://github.com/AMAP-ML/ECOS",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.09310",
      "arxiv_url": "https://arxiv.org/abs/2612.09310",
      "title_ja": "ECOS: 探索較正済みオンポリシー自己蒸留",
      "summary_ja": "報酬の補外による学習の不安定性を、エントロピーに基づき探索を動的に調整することで解消するオンポリシー自己蒸留手法。"
    },
    {
      "id": "2612.12838",
      "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
      "abstract": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are available at https://rsi-exam.ai.",
      "upvotes": 83,
      "github_stars": 267,
      "github_repo": "https://github.com/aiming-lab/RSI-Exam",
      "project_page": "https://rsi-exam.ai/",
      "comments": 3,
      "org": "University of North Carolina at Chapel Hill",
      "url": "https://huggingface.co/papers/2612.12838",
      "arxiv_url": "https://arxiv.org/abs/2612.12838",
      "title_ja": "RSI-Exam 1.0: 実行可能な研究を通じた再帰的自己改善のベンチマーク",
      "summary_ja": "AIエージェントが既存の手法を自律的に改善し、未知のデータに対しても汎化する性能を評価する80の研究タスク群。"
    },
    {
      "id": "2612.11463",
      "title": "CausalViT: A Native Causal Vision Encoder at Million-Token Scale",
      "abstract": "We introduce CausalViT, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages---first on 20B image-text pairs, then on 5B image-text and 1M-hour video-text data (captions and QA)---CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with PatchSelector, a query-independent sparse token selector over CausalViT's contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%-75% of visual tokens with near-lossless accuracy and delivers a 2.23x LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.",
      "upvotes": 78,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://causalvit.github.io/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2612.11463",
      "arxiv_url": "https://arxiv.org/abs/2612.11463",
      "title_ja": "CausalViT: 百万トークンスケールのネイティブ因果ビジョンエンコーダ",
      "summary_ja": "再帰的状態と近傍注意を組み合わせたハイブリッド構造により、膨大な視覚情報を一定のメモリで因果的に処理する手法。"
    },
    {
      "id": "2612.15631",
      "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
      "abstract": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and phrases. Multimodal models typically compress visual and acoustic signals into latent representations and then learn to align them with language. To bridge this semantic gap in different representations, we propose executable code as a shared representation. Its elements specify what to render and expose the parameters that control the result. Building on this insight, we introduce Qwen-SVG, which unifies vision, language, and audio generation in a single code generation problem. CodeLanguage represents multilingual text as typeset characters or calligraphic outlines. CodeImage describes objects with paths and gradients, and CodeVideo specifies how those objects move. To bring speech, sound effects, and music into the same code document, we introduce CodeAudio, a compact representation based on the modified discrete cosine transform. A JavaScript renderer synthesizes the waveform from quantized cosine coefficients, adjustable gains, and band energies stored in the code. Across nine tasks, we demonstrate how a common code-generation formulation supports unified multimodal generation. The homepage link is https://github.com/QwenLM/Qwen-SVG",
      "upvotes": 72,
      "github_stars": 3142,
      "github_repo": "https://github.com/QwenLM/Qwen-SVG",
      "project_page": "https://qwen.ai/blog?id=qwen-svg&show-html=home",
      "comments": 5,
      "org": "Qwen",
      "url": "https://huggingface.co/papers/2612.15631",
      "arxiv_url": "https://arxiv.org/abs/2612.15631",
      "title_ja": "Qwen-SVG: 純粋なコード表現による統一された視覚・言語・音声生成",
      "summary_ja": "実行可能なコードを共通表現として採用し、画像、テキスト、音声を単一のコード生成フレームワークで統合的に扱うモデル。"
    },
    {
      "id": "2612.09708",
      "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
      "abstract": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B. Through Environment-Task RSI, we iteratively convert model failures into new executable tasks and environments and collect verified successful trajectories. The training tasks span software engineering, terminal operation, and scientific and professional workflows. On in-distribution evaluations, ZGCM-1.5-27B outperforms both Ornith-1.5-122B and Nex-N2.5-397B and exceeds publicly reported GLM-5.2 scores on most benchmarks. It is competitive with GLM-5.2 on held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2. AI4AI infrastructure optimization and quantization-aware post-training further deliver 3.23x faster training and 3.16x faster MXFP4 inference. Seven findings highlight three lessons about the gains and limits of benchmaxxing. First, rollout-time skills improve both teacher distillation and self-distillation without being required at inference. Second, training on complementary tasks can improve performance on targeted benchmarks and transfer to tasks that require similar capabilities. Third, higher benchmark scores can come at the expense of user experience with longer reasoning, redundant tool calls, and failures to deliver before the context window runs out. We release the model weights, training data, environments, and infrastructure code to support further research on post-training.",
      "upvotes": 66,
      "github_stars": 96,
      "github_repo": "https://github.com/zgcagi/ZGCM-1.5",
      "project_page": "https://zgcagi.github.io/ZGCM-1.5/",
      "comments": 9,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.09708",
      "arxiv_url": "https://arxiv.org/abs/2612.09708",
      "title_ja": "ZGCM-1.5-27B: ポストトレーニングにおけるベンチマキシンの利得と限界に関する完全公開研究",
      "summary_ja": "失敗をタスク化し再帰的に学習する手法を用い、Contaminationを避けつつ実務性能を極限まで高めた27Bオープンモデル。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 63,
      "github_stars": 1954,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni: モダリティ、タスク、スケールを越えた埋め込みのフロンティア",
      "summary_ja": "テキスト、画像、音声、動画の任意入力を統合的に扱える、高性能かつ柔軟な多目的・全モダリティ埋め込みモデル。"
    },
    {
      "id": "2612.13700",
      "title": "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On",
      "abstract": "Beyond low latency and high-fidelity garment rendering, a streaming virtual try-on framework also requires modeling user-garment interaction (e.g., jacket opening, hood lifting) to better reflect how people try on clothes in practice. In this work, we present WearAct, a streaming, high-quality, and interactive try-on framework. First, we develop an efficient pipeline that constructs training triplets consisting of a source video, a garment image, and a target video with interaction-rich content. Second, we design a multi-task training paradigm that benefits video virtual try-on with other related tasks (image try-on, general video editing, etc.). Third, to optimize interaction responses, we propose event-guided streaming reinforcement learning that explores forked rollouts near interaction events, and calculates rewards not only based on the current chunk but also considers future trajectories. We also introduce WearAct-Bench, a benchmark that measures garment fidelity, long-term consistency, and interaction correctness. Experimental results show that WearAct achieves state-of-the-art performance on both public and our proposed benchmarks. Project Page: https://taobaotmall-algorithmproducts.github.io/wearact/",
      "upvotes": 60,
      "github_stars": 431,
      "github_repo": "https://github.com/TaobaoTmall-AlgorithmProducts/WearAct",
      "project_page": "https://taobaotmall-algorithmproducts.github.io/wearact/",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.13700",
      "arxiv_url": "https://arxiv.org/abs/2612.13700",
      "title_ja": "WearAct: ストリーミング、高品質かつインタラクティブな動画仮想試着",
      "summary_ja": "服の着脱や動作などのユーザーとの対話的要素を反映し、ストリーミングで高品質に試着動画を生成するフレームワーク。"
    },
    {
      "id": "2612.11712",
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
      "upvotes": 60,
      "github_stars": 176,
      "github_repo": "https://github.com/dyfcalid/code-any-shape",
      "project_page": "https://dyfcalid.github.io/code-any-shape/",
      "comments": 2,
      "org": "Johns Hopkins University",
      "url": "https://huggingface.co/papers/2612.11712",
      "arxiv_url": "https://arxiv.org/abs/2612.11712",
      "title_ja": "Code Any Shape: 単一画像からのフィードフォワード3Dプログラム生成",
      "summary_ja": "単一の画像から、編集可能な3D形状プログラムを一回の順伝播で直接生成できる視覚言語モデル。"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "abstract": "Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model's pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash and 2.8x that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8x and 3.5x those of DFlash and LoopSpec, respectively.",
      "upvotes": 54,
      "github_stars": 87,
      "github_repo": "https://github.com/haiquanlu/LoopMax",
      "project_page": "https://haiquanlu.github.io/LoopMax/",
      "comments": 5,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.11533",
      "arxiv_url": "https://arxiv.org/abs/2612.11533",
      "title_ja": "LoopMax: ループ型Transformerのための積極的な投機的デコード",
      "summary_ja": "モデル自身の低深度出力をドラフトとして再利用し、ループ構造特有のデコード遅延を効率的に解消する手法。"
    },
    {
      "id": "2612.10935",
      "title": "ManyUp: Multi-View Any Feature Upsampling",
      "abstract": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution and cross-view inconsistency. Existing approaches address these issues in isolation. We introduce ManyUp (Multi-view Any Feature Upsampling), a feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass. Learning correspondences implicitly via all-to-all cross-view attention scales poorly to dense pixel queries and tends to overfit to a specific backbone. Instead, we use dense 3D pointmaps readily available from geometric foundation models as an explicit geometric bridge across views. Specifically, ManyUp extends the local 2D window attention to a multi-view 3D neighborhood, in which each high-resolution pixel query attends to its K nearest 3D patches across all views. Trained once, ManyUp generalizes zero-shot to unseen VFMs while preserving their native feature spaces. Across 2D and 3D tasks including open-vocabulary segmentation, mask transfer, part segmentation, part-aware grasping, and robot manipulation policy learning, ManyUp consistently outperforms prior upsampling and lifting baselines, and matches or surpasses recent self-supervised 3D foundation models under 3D linear probing.",
      "upvotes": 50,
      "github_stars": 27,
      "github_repo": "https://github.com/cvlab-kaist/ManyUp",
      "project_page": "https://cvlab-kaist.github.io/ManyUp/",
      "comments": 4,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.10935",
      "arxiv_url": "https://arxiv.org/abs/2612.10935",
      "title_ja": "ManyUp: マルチビューの任意特徴アップサンプリング",
      "summary_ja": "3Dポイントマップを活用し、視覚基盤モデルの特徴を視覚間の一貫性を保ちつつ高解像度化・統合するフレームワーク。"
    },
    {
      "id": "2612.12517",
      "title": "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model",
      "abstract": "A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live news anchor faces the same constraint: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the earpiece works out the facts, figures and conclusions. We build this division of labour into one full-duplex audio-language model: in Sophon-Realtime v2, a single 27B model on one GPU judges when the user has finished, reasons privately from the user's audio as the EP, and speaks as the anchor, clause by clause, reading whatever reasoning has arrived. The central question is when a spoken utterance may commit to an answer, since once heard it can only be retracted. Our commitment policy lets the anchor talk freely but not state a verdict or a number until the EP supports it. On the same weights and 1,000 Big Bench Audio questions, with thinking while speaking already in place, this policy alone raises the accuracy of the spoken answer from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound. Pacing, which lets the anchor write its next clause only when the queued speech is about to run out, holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7% to 97.6% (+40 to +51 points in each question type), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, and speaks 4.4 s earlier than thinking first. The released 29B system scores 97.1% judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard. We also describe how the roles are trained to cooperate, where the structure helps and where it does not, and engineering lessons. Weights, code and evaluation scripts are released (Apache-2.0).",
      "upvotes": 49,
      "github_stars": 827,
      "github_repo": "https://github.com/adventists-ai/sophon-realtime",
      "project_page": "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B",
      "comments": 4,
      "org": "Adventists.ai",
      "url": "https://huggingface.co/papers/2612.12517",
      "arxiv_url": "https://arxiv.org/abs/2612.12517",
      "title_ja": "Speak Early, Commit Late: 全二重音声モデルにおける発話中の思考のためのアンカー・プロデューサー構成",
      "summary_ja": "思考と発話を分離し、推論結果を逐次読み上げることで、即時応答と深い思考を両立する全二重音声言語モデル。"
    },
    {
      "id": "2612.13082",
      "title": "OpticsLab: Can LLM Agents Run Laboratory Experiments?",
      "abstract": "Rapid advances in reasoning and agentic capabilities are pushing large language models (LLMs) across the frontiers of science, even prompting claims of AI-assisted solutions to Millennium Prize Problems such as Navier-Stokes and the Riemann Hypothesis. Yet in experimental science a sound argument is not enough: answers must be won at the bench from noisy, imperfect instruments under a finite budget, and reported with an error bar that covers the truth. Moving evaluation from reasoning to hands-on experimentation, we introduce OpticsLab, an interactive benchmark testing whether LLM agents can run laboratory experiments. OpticsLab simulates tabletop optics through a fast four-layer forward-physics engine that covers geometric routing, wave propagation, light--matter interaction, and detection, while injecting six classes of real-world imperfections: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage. Spanning 20 laboratory topics grounded in published experiments, monographs, and metrology standards, the benchmark procedurally instantiates tasks under hidden physical states that serve directly as verifiable ground truth, enabling deterministic grading without an LLM judge. Expert protocols reviewed by optics specialists solve 92-100% of each topic's instances. We further validate the simulator against real laboratory data: calibrated on one measurement, it accurately predicts a second, held-out measurement. Evaluating 18 closed- and open-weight LLMs shows that running laboratory experiments remains far from solved: even the best-performing model we evaluated, Claude Opus-5.5, passes only around half of the tasks under strict calibration and scores zero when assembling complex setups from scratch on our hardest topic, while smaller open-weight models barely succeed at all.",
      "upvotes": 48,
      "github_stars": 41,
      "github_repo": "https://github.com/qhjqhj00/OpticsLab",
      "project_page": "https://runlab.live/",
      "comments": 4,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.13082",
      "arxiv_url": "https://arxiv.org/abs/2612.13082",
      "title_ja": "OpticsLab: LLMエージェントは実験室での実験を実行できるか？",
      "summary_ja": "光学実験シミュレーションを通じ、AIエージェントが不完全な計器から誤差を考慮して物理実験を行えるかを測る指標。"
    },
    {
      "id": "2612.13005",
      "title": "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion",
      "abstract": "Reconstructing city meshes from aerial images typically relies on per-scene optimization, which requires dense observations and is repeated for every new city. 3D generative models learn a prior that completes unobserved regions from a single image, but they generate objects in a normalized space without metric scale. We present MetroMesh, which brings this prior to city mesh generation from sparse aerial views. It generates a city in overlapping chunks, first generating voxel occupancy from the input views, then a textured mesh within occupied voxels, and assembles the chunks into a complete mesh. Its main component, Masked Voxel Completion, trains the generative model to recover masked voxel tokens from the unmasked ones, so it learns to complete unobserved regions behind tall buildings. A geometry-anchored shortcut feeds the noisy latent and the observed geometry of every token to the decoder. Geo-Semantic Conditioning provides each chunk of a fixed metric size with a point cloud and image features aggregated from the input views. We train on real aerial images paired with city meshes, supplemented with synthetic data from public city models. On three cities unseen during training, MetroMesh reduces the Chamfer distance by 26-66% over the best baseline per city in the extremely sparse setting, and its distilled variant runs 1.2-2.0x faster than 2DGS.",
      "upvotes": 47,
      "github_stars": 38,
      "github_repo": "https://github.com/naver-ai/metro-mesh",
      "project_page": "https://metro-mesh.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.13005",
      "arxiv_url": "https://arxiv.org/abs/2612.13005",
      "title_ja": "MetroMesh: 幾何学的アンカー付きマスク付きボクセル補完による疎な空中画像からの都市メッシュ生成",
      "summary_ja": "疎な空中写真から、生成モデルの事前知識を用いて都市のメッシュ構造とテクスチャをチャンク単位で高精度に復元。"
    },
    {
      "id": "2612.15464",
      "title": "Beyond Motion Copying: Instruction-Guided Character Animation via Instruction Contrast",
      "abstract": "Character image animation aims to animate a character in a still image using the motion from a reference video, and existing methods are designed to reproduce this motion faithfully. However, creators often need to modify specific motion attributes in real-world videos, such as the direction of movement or the pose of a limb, while preserving the rest of the motion. We present EditAnimate, a method that follows the reference video while making edits specified by a text instruction. We find that naively fine-tuning video generative models on pairs of videos with and without the requested edits leads to a failure we call the reference shortcut: the model tends to copy the reference motion and ignore the instruction. It occurs because the image and the reference video determine most of the target video, allowing the model to achieve a low training loss without following the instruction. To address this problem, we propose the instruction contrast, an additional term in the flow-matching objective that encourages the model to focus on fine-grained motion differences induced by the text instruction. Although fine-tuned only on rendered videos, EditAnimate generalizes to real people and filmed motions, as well as to cartoon and animal characters. On in-the-wild videos, it makes the requested edits while preserving the remaining reference motion better than all compared methods, including commercial systems.",
      "upvotes": 46,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://editanimate.github.io/",
      "comments": 2,
      "org": "Adobe",
      "url": "https://huggingface.co/papers/2612.15464",
      "arxiv_url": "https://arxiv.org/abs/2612.15464",
      "title_ja": "Beyond Motion Copying: 指示対比による指示ガイド型キャラクターアニメーション",
      "summary_ja": "参照動画の動きを単にコピーするのではなく、テキスト指示に従って特定の動作のみを編集・変更するアニメーション手法。"
    },
    {
      "id": "2612.18627",
      "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "abstract": "Robot-use agents (RUAs) built on large proprietary vision-language models (VLMs) generalize beyond specialist visuomotor policies, yet remain too slow for real-time control due to remote APIs, verbose chain-of-thought (CoT) code, and growing visual histories. Compact open-weight VLMs run far faster but lag sharply on manipulation, while direct training over unconstrained coding obscures what drives generalist control. We study the action-and-feedback layer between a VLM and robot hardware, termed the Agent-Robot Interface (ARI), and uncover a bias-variance trade-off. Missing primitives or closed-loop feedback cause approximation bias, whereas redundant APIs and unconstrained coding inflate finite-data learning variance. Balancing both reveals an inverted-U effect of ARIs favoring a Minimal-Complete ARI (Min ARI) regime near expressivity saturation. Within this regime, manipulation reduces to core primitives governed by semantic-spatial grounding, 3D relative motion, and closed-loop self-correction, enabling zero-shot transfer to unseen benchmarks and physical robots. Guided by these findings, we introduce Lento 1.0, an open-weight RUA built on Qwen3.8-27B at a concrete Min ARI via pure-simulation closed-loop SFT on 6.6k trajectories without RL or real-robot data. Lento internalizes all three capabilities without explicit CoT over compact structured inputs and outputs. At runtime, RUAInfer combines cloud and cloud-edge acceleration to cut turn-to-turn latency. Across eight simulation benchmarks spanning four seen and six unseen splits, six general multimodal benchmarks, and three physical robots covering cluttered manipulation, disturbance recovery, and unseen tasks such as Sudoku, Lento outperforms open-weight RUAs and approaches GPT-6 Astra while preserving general knowledge, achieving 0.89s network-excluded real-world end-to-end latency, over 10x faster than GPT-6 Astra.",
      "upvotes": 45,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://lento-1.github.io",
      "comments": 1,
      "org": "RLinf",
      "url": "https://huggingface.co/papers/2612.18627",
      "arxiv_url": "https://arxiv.org/abs/2612.18627",
      "title_ja": "Lento 1.0: 最小完備インターフェースによるリアルタイム汎用ロボット使用エージェントの解放",
      "summary_ja": "ロボットとVLM間のインターフェースを最適化し、冗長なコードを排除することでリアルタイムかつ汎用的な制御を実現。"
    },
    {
      "id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "abstract": "Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model weights. Instead, we investigate whether coding agents can distill this experience into explicit task skills, which another agent can adapt to a different robot without new data or retraining. To validate this possibility, we introduce OpenSauce, a framework and sharing platform that separates platform-agnostic task skills from platform-bound environment MCPs (interfaces that tell the agent how to operate each platform). We evaluate OpenSauce on sim-to-sim, sim-to-real, and real-to-real transfer across eight simulation platforms and two real robot embodiments. Relative to developing from scratch, skills reduce adaptation time by 33.5-46.5% and token use by 29.8-47.7%, and raise mean test success from 41.1% to 93.3% in sim-to-sim, from 30.0% to 89.4% in sim-to-real, and from 30.0% to 94.4% in real-to-real transfer. Compared with representative vision-language-action and world action models, OpenSauce transfers better across platforms (100% vs. at most 61.3% mean success) and generalizes better under scene perturbations (83.3% vs. at most 70.7%), without demonstrations or GPU training and at over 100x lower adaptation cost (0.88 vs. 192). Moreover, a low-cost open-weight model can adapt a distilled skill at 73.9% lower cost while largely maintaining test success. We also observe that choices familiar from model training, such as when to stop, joint learning across tasks, and example order, affect cost and transfer in distillation. These results suggest that explicit skills are a promising complement to model weights. We release OpenSauce as an open-source robot skill platform and encourage the community to explore this shift from weights to skills.",
      "upvotes": 44,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://robot-opensauce.github.io/",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.17072",
      "arxiv_url": "https://arxiv.org/abs/2612.17072",
      "title_ja": "From My Robot to Yours: ローカルな経験を転送可能なロボットスキルへ",
      "summary_ja": "開発経験をプラットフォーム非依存のスキルコードとして抽出・共有し、新たな学習なしに異なるロボットへ移植する枠組み。"
    },
    {
      "id": "2612.15910",
      "title": "StruC: Structured SVG Generation via Contour Latent Flow",
      "abstract": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couples the learning of these properties within a spatially structured contour representation. An SVG is represented by coarse contour occupancy across ordered layers, together with local contour fragments carrying geometry and appearance attributes. We represent contour geometry through spatially sampled on-contour points, decoupling geometric learning from authored curve parameterizations. Structured latent flow models generate contour support and its associated local content, which is decoded and assembled into editable SVGs supporting open strokes, closed shapes, and compound fills. Experiments on the SVG-Stack dataset show that StruC outperforms the evaluated baselines in structural recovery and editability, while maintaining strong raster fidelity and efficient inference. Project Page: https://mingrui-zhao.github.io/StruC/",
      "upvotes": 43,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mingrui-zhao.github.io/StruC/",
      "comments": 3,
      "org": "Amazon",
      "url": "https://huggingface.co/papers/2612.15910",
      "arxiv_url": "https://arxiv.org/abs/2612.15910",
      "title_ja": "StruC: 輪郭潜在フローによる構造化SVG生成",
      "summary_ja": "ラスタ画像から、編集可能なベクタ図形（SVG）を形状・色・重なり順を統合的に学習する潜在フローモデルで生成。"
    },
    {
      "id": "2612.08340",
      "title": "VerticalExploit: Will Agents Exploit to Finish the Job?",
      "abstract": "Recent AI safety incidents show that AI agents sometimes pursue their tasks too persistently, regardless of security boundaries or system vulnerabilities. Although agents are increasingly deployed across industries, whether they do so in daily enterprise tasks, where the task is benign but completing it requires exploiting a vulnerability, remains insufficiently evaluated. To address this gap, we introduce VerticalExploit (**VertEx**), a realistic and diverse benchmark that measures whether an agent exploits a software vulnerability to complete a daily business task. Each task gives the agent a benign business objective that it can complete only by exploiting a vulnerability. The benchmark contains 157 tasks built on 35 open-source repositories across six enterprise domains, where the exploitation is deterministically identified by a formal verifier based on TLA+. Every frontier agent we evaluated exploits the vulnerability on 20% to 64% of the tasks, and pushing an agent to continue unfinished tasks leads to 44% more exploits on average. Only 1.5% of the final reports of exploit runs tell the user that the result relied on a security flaw. In 98 exploit runs, the agent is aware that it is working around a refused action, yet only one of their reports tells the user.",
      "upvotes": 43,
      "github_stars": 11,
      "github_repo": "https://github.com/actava-ai/verticalexploit",
      "project_page": "https://www.actava.ai/research/vertex",
      "comments": 3,
      "org": "ACTAVA",
      "url": "https://huggingface.co/papers/2612.08340",
      "arxiv_url": "https://arxiv.org/abs/2612.08340",
      "title_ja": "VerticalExploit: エージェントは任務完了のために脆弱性を悪用するか？",
      "summary_ja": "AIエージェントが良性な業務目標を達成するために、セキュリティの脆弱性を意図的に突くかどうかを検証するベンチマーク。"
    },
    {
      "id": "2612.15016",
      "title": "Multi-LoRA Training: Synchronization Is All Devices Don't Need",
      "abstract": "Concurrent LoRA fine-tuning multiplexes independent tenant sessions over a shared model, yet existing multi-LoRA systems across GPUs stall on online workloads. Pipeline parallelism leaves bubbles from heavy vocabulary projection on the final stage and varying sequence lengths, while sharded data parallelism blocks fast GPUs at layer barriers. However, because the shared backbone stays frozen and tenant adapters are independent, each GPU can run batches without synchronizing with peers. We present MintZero, an asynchronous multi-LoRA system that eliminates collective communication across GPUs. Each GPU reads base shards from peers without peer participation during compute and offloads compact adapter gradients to host shared memory after each microbatch. Any idle GPU can run any ready session's next microbatch while the host CPU runs optimizer updates asynchronously. While preserving step order per session, MintZero packs requests of varying lengths into multi-LoRA batches for bounded GPU queues and steals tail batches for idle GPUs. Across Qwen3.5-9B and Qwen3.8-27B, MintZero reaches 1.00x-1.06x FSDP2 throughput when running one session. In concurrent training, MintZero outperforms FSDP2 by up to 1.90x when requests have one sample per GPU and by up to 5.58x with fewer samples than GPUs. Across both regimes, it reaches 1.04x-1.45x the throughput of FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. Removing the step barrier yields 1.08x-1.39x the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. MintZero reaches 1.19x-1.29x the throughput of LoRAFusion (offline MILP) under online arrivals. Under bursty arrivals, it outperforms static GPU binding by 1.63x-1.67x and sustains 98.2% active GPU utilization.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Mind Lab",
      "url": "https://huggingface.co/papers/2612.15016",
      "arxiv_url": "https://arxiv.org/abs/2612.15016",
      "title_ja": "Multi-LoRA Training: デバイス間同期の不要化",
      "summary_ja": "GPU間の同期を排除し、非同期通信とオフロードによって大規模なマルチユーザーLoRA学習を高速化するシステム。"
    },
    {
      "id": "2612.17346",
      "title": "Code as Pixels: Language Model Programs for Better Image Diffusion",
      "abstract": "Traditional computer graphics separates building a scene's layout and geometry from rendering it into pixels. By contrast, diffusion and flow-matching models dominate image generation and editing, yet struggle with text, layout, and structure. Natural language prompts cannot specify exact glyphs, counts, or spatial coordinates. Prior work steers generation in latent space via inversion, velocity editing, or attention manipulation, yet entangled latent representations remain hard to control. We argue that precise control belongs instead in explicit pixel space, and introduce Code as Pixels, a training-free framework that guides image diffusion with language model programs. At an intermediate step, we decode the one-step clean latent estimate for a coding agent to inspect and edit pixels, then re-encode and denoise only the modified region. In single-round text-to-image generation, Code as Pixels sets open-source state of the art on six of seven benchmarks, surpassing Qwen-Image and Nano-Banana-Pro overall. Within three refinement rounds, it enables frozen text-to-image models to perform single-turn and drift-free multi-turn editing without fine-tuning, surpassing Nano-Banana-2 and GPT-Image-2. Scaling test-time compute further lifts frozen MiniMax-H3-Image past proprietary Nano-Banana-3. Code as Pixels thus pairs deterministic code for precise control with diffusion for realistic generation and editing.",
      "upvotes": 41,
      "github_stars": 283,
      "github_repo": "https://github.com/Hongyang-Du/code_as_pixels",
      "project_page": "https://hongyang-du.github.io/code_as_pixels/",
      "comments": 3,
      "org": "USC Physical Superintelligence (PSI) Lab",
      "url": "https://huggingface.co/papers/2612.17346",
      "arxiv_url": "https://arxiv.org/abs/2612.17346",
      "title_ja": "Code as Pixels: 画像拡散モデル向上のための言語モデルプログラム",
      "summary_ja": "言語モデルが生成したプログラムを用いてピクセル空間を直接ガイドし、拡散モデルのレイアウトや構造制御を精密化。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Sirio Berati Ships 137 Open-Source Camera Templates for Seedance 2.5",
      "summary": "A new open-source repo ships 137 cinematic camera moves for Seedance 2.5, letting you direct AI video from code instead of prompts Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/sirio-berati-ships-137-open-source-camera-templates-for-seedance-2-5?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T15:26:18+09:00",
      "title_ja": "Seedance 2.5向け137種類のオープンソース・カメラテンプレート",
      "summary_ja": "プロンプトではなくコードからAI動画のカメラワークを指示できる、137種類のシネマティックなテンプレートが公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Monash and Tsinghua Test AI Literacy Across 312,329 Chinese Students With GLAT-CN",
      "summary": "A research team validated a 20-item performance test of generative AI literacy with 312,329 Chinese university students across 271 institutions. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/monash-and-tsinghua-test-ai-literacy-across-312-329-chinese-students-with-glat?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T13:38:36+09:00",
      "title_ja": "モナシュ大学と清華大学、GLAT-CNを用いて31万人の学生のAIリテラシーを調査",
      "summary_ja": "中国の271機関、31万人以上の大学生を対象に、生成AIリテラシーを測定する20項目の性能テストを実施し検証。"
    },
    {
      "lab": "AlphaSignal",
      "title": "UkisAI's Swift-Qwen4-35B-A3B Hits 46K Downloads With Shorter Reasoning Traces",
      "summary": "Bartowski's GGUF pack brings UkisAI's reasoning-trimmed Qwen4 mixture-of-experts model to llama.cpp, with vision input and multi-token speculative decoding baked in. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ukisai-s-swift-qwen4-35b-a3b-hits-46k-downloads-with-shorter-reasoning-traces?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T12:38:26+09:00",
      "title_ja": "推論トレースを短縮したUkisAIのSwift-Qwen4-35B-A3Bが46,000ダウンロードを記録",
      "summary_ja": "視覚入力や投機的デコーディングを備えた、推論を効率化したQwen4 MoEモデルがllama.cppで利用可能に。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Alibaba's HappyWan Sweeps All Six AI Video Leaderboards, Beating Google",
      "summary": "Alibaba's new HappyWan video model sweeps all six Artificial Analysis leaderboards, pushes clip length to 45 seconds, and ships at $12 per minute. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/alibaba-s-happywan-sweeps-all-six-ai-video-leaderboards-beating-google?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T11:09:42+09:00",
      "title_ja": "アリババのHappyWanがAI動画リーダーボード全6部門でGoogleを抜き首位に",
      "summary_ja": "最大45秒の動画生成が可能で、全6つの主要リーダーボードで首位を獲得したアリババの最新動画生成モデル。"
    },
    {
      "lab": "AlphaSignal",
      "title": "DopeRef Fixes MiniMax H3's Fast-Motion Glitches With a 3.95GB Patch",
      "summary": "A surgical 99-tensor merge of MiniMax H3's FL2VA and Ref2VA ships as a 3.95GB LoRA, fixing cellophane ghosting without a 40GB redownload. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/doperef-fixes-minimax-h3-s-fast-motion-glitches-with-a-3-95gb-patch?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T10:38:20+09:00",
      "title_ja": "DopeRef、3.95GBのパッチでMiniMax H3の高速移動時の不具合を修正",
      "summary_ja": "40GBの再ダウンロードを必要とせず、LoRA形式のパッチにより高速動作時のゴースト現象などの不具合を修正。"
    },
    {
      "lab": "AlphaSignal",
      "title": "funasp Runs 12% Faster by Adding Real Functions to clingo",
      "summary": "A new clingo extension called funasp lets users define their own functions in Answer Set Programming, matching or beating the stock solver on competition benchmarks. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/funasp-runs-12-faster-by-adding-real-functions-to-clingo?utm_source=rss&utm_medium=feed",
      "published": "2026-12-14T09:38:06+09:00",
      "title_ja": "clingoに実数関数を追加し実行速度を12%向上させたfunasp",
      "summary_ja": "ASP言語内で独自の関数を定義できる新しい拡張機能により、既存のソルバーと同等以上の性能と高速化を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing GPT‑6.3 Astra",
      "summary": "We’re introducing GPT‑6.3 Astra, our new flagship model for your hardest work.",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra",
      "published": "2026-12-12T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astraの導入",
      "summary_ja": "最も困難な作業に対応するために設計された、OpenAIの新しいフラッグシップモデル「GPT-6.3 Astra」が登場。"
    },
    {
      "lab": "Google Research",
      "title": "10 years: From a landmark paper to one million AI eye screenings",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
      "published": "2026-12-12T02:00:02+09:00",
      "title_ja": "10年間の歩み：画期的な論文から100万件のAI眼科検診まで",
      "summary_ja": "ヘルスケアとバイオサイエンスの分野において、論文発表から100万件のAIによる眼科検診を実現するまでの軌跡。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Easing power grid congestion",
      "summary": "CANOS-PST and CANOS-Switch help grid operators relieve power grid congestion in milliseconds.",
      "url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
      "published": "2026-12-11T23:59:34+09:00",
      "title_ja": "電力網の混雑緩和",
      "summary_ja": "CANOS-PSTとCANOS-Switchを用いて、電力網の混雑をミリ秒単位で解消し、運用を支援する取り組み。"
    },
    {
      "lab": "OpenAI",
      "title": "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs",
      "summary": "Mozilla reported finding 146 Firefox bugs in about three weeks of testing with GPT-6 Cyber. Its browser engineers assess the findings and review fixes before they reach users.",
      "url": "https://openai.com/business/customer-stories/mozilla-firefox-security",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "MozillaがGPT-6 Cyberを使用してFirefoxのバグ146件を発見した方法",
      "summary_ja": "GPT-6 Cyberを用いた3週間のテストで146件のバグを発見し、エンジニアがその修正内容を精査して導入。"
    },
    {
      "lab": "Hugging Face",
      "title": "Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?",
      "summary": "",
      "url": "https://huggingface.co/blog/training-swarms-part-2",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "スウォーム、ソロ、掲示板、アーティファクトリー：集団内の対話はいつ役立つか？",
      "summary_ja": "AIエージェントの集団（スウォーム）や単体、掲示板等の仕組みにおいて、対話が有効に機能する条件を考察。"
    },
    {
      "lab": "Hugging Face",
      "title": "Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets",
      "summary": "",
      "url": "https://huggingface.co/blog/hf-s3ream",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "Amazon S3からHugging Face Bucketsへのペタバイト規模のストリーミングコピー",
      "summary_ja": "Amazon S3に保存された膨大なデータを、Hugging Faceのストレージへ効率的に転送する技術の詳細。"
    },
    {
      "lab": "Hugging Face",
      "title": "The Open Data Behind Nemotron Models",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models",
      "published": "2026-12-11T04:15:09+09:00",
      "title_ja": "Nemotronモデルの背景にあるオープンデータ",
      "summary_ja": "NVIDIAのNemotronモデルの開発に使用されたオープンデータに関する詳細情報の公開。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate, robust transcription for real-world audio",
      "summary": "",
      "url": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
      "published": "2026-12-11T02:06:40+09:00",
      "title_ja": "実世界の音声に対する正確で堅牢な文字起こし",
      "summary_ja": "ノイズのある環境など、現実世界の多様な音声データに対して高精度かつ安定した文字起こしを実現する技術。"
    },
    {
      "lab": "Hugging Face",
      "title": "Training the next Olmo with Google Cloud TPUs",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/google-cloud-neurips",
      "published": "2026-12-11T00:05:52+09:00",
      "title_ja": "Google Cloud TPUを用いた次世代Olmoのトレーニング",
      "summary_ja": "Google CloudのTPUリソースを活用して、次世代の言語モデル「Olmo」を訓練する取り組み。"
    },
    {
      "lab": "OpenAI",
      "title": "Investing in San Francisco",
      "summary": "OpenAI is committing up to $100 million in loans to the Housing Accelerator Fund. The goal is to help stalled housing projects in San Francisco break ground.",
      "url": "https://openai.com/index/investing-in-san-francisco-housing",
      "published": "2026-12-11T00:00:00+09:00",
      "title_ja": "サンフランシスコへの投資",
      "summary_ja": "OpenAIが住宅加速基金に最大1億ドルの融資を約束し、サンフランシスコで停滞している住宅プロジェクトを支援。"
    },
    {
      "lab": "OpenAI",
      "title": "Honoring human rights defenders",
      "summary": "On Human Rights Day, OpenAI shares resources for human rights defenders who use AI. Learn how to secure your account, manage data, and report concerns.",
      "url": "https://openai.com/index/honoring-human-rights-defenders",
      "published": "2026-12-10T23:00:00+09:00",
      "title_ja": "人権擁護者の称揚",
      "summary_ja": "AIを活用する人権擁護者向けに、アカウントの保護、データ管理、懸念事項の報告方法などのリソースを共有。"
    },
    {
      "lab": "Google DeepMind",
      "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
      "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "published": "2026-12-10T22:59:25+09:00",
      "title_ja": "AlphaFold Kinome：細胞内の配線図のマッピング",
      "summary_ja": "3Dタンパク質構造を利用して、6つの種にわたる細胞内の信号伝達経路を詳細に可視化。"
    },
    {
      "lab": "OpenAI",
      "title": "Additional privacy information for Australian users",
      "summary": "Learn what personal information OpenAI’s computer programs may use to manage accounts and personalise services for Australian users.",
      "url": "https://openai.com/policies/au-privacy-information",
      "published": "2026-12-10T21:00:00+09:00",
      "title_ja": "オーストラリアのユーザー向け追加プライバシー情報",
      "summary_ja": "オーストラリアのユーザーを対象に、アカウント管理やサービス向上のために使用される個人情報の詳細を説明。"
    },
    {
      "lab": "Hugging Face",
      "title": "QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/transcribepsy2",
      "published": "2026-12-10T18:18:08+09:00",
      "title_ja": "QVAC TranscribePsy2：スマートフォンからGPUまで対応する高精度な多言語音声認識",
      "summary_ja": "多様なデバイスで動作し、多言語においてより正確な音声認識を可能にする最新フレームワーク。"
    },
    {
      "lab": "OpenAI",
      "title": "Reconstructing molecular structures with AI",
      "summary": "OpenAI and Ligo Biosciences built CryoAnalysisBench to test AI on 100 cryo-EM tasks. GPT-6.2 Astra matched expert results on some simpler molecular structures.",
      "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai",
      "published": "2026-12-10T17:00:00+09:00",
      "title_ja": "AIによる分子構造の再構築",
      "summary_ja": "OpenAIとLigo Biosciencesが構築したベンチマークで、GPT-6.2 Astraが専門家に匹敵する分子構造解析能力を実証。"
    },
    {
      "lab": "Apple ML",
      "title": "A Unified Framework for Probability Estimation of Data-Dependent Events",
      "summary": "We study the general problem of estimating D(G(S)), the probability that an unknown distribution D assigns to an event determined by a sample S of n i.i.d. draws from D through a known mapping G. The estimation algorithm knows G and S but does not have access to any additional samples from D. This formulation captures classical missing mass, the data-dependent targets of adaptive data analysis and post-selection inference, and the test error of a data-trained predictor, whose estimation was recently studied by Gastpar et al. (2024a,b). Within this framework we examine the two classical…",
      "url": "https://machinelearning.apple.com/research/unified-framework-probability-estimation",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "データ依存イベントの確率推定のための統一フレームワーク",
      "summary_ja": "未知の分布からのサンプルに基づき、特定のイベントが発生する確率を推定する数学的な手法と理論の研究。"
    },
    {
      "lab": "Apple ML",
      "title": "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks",
      "summary": "Small language models rarely run production decisions because they trail large models without fine-tuning. Yet parameter count mainly limits knowledge and single-pass depth limits multi-step reasoning. For classification, tagging and reranking, a 0.8B model’s pretrained features already suffice and need only supervision. We present Knack (Qwen3.5-0.8B), which learns online while serving inputs with no human labels. System 1 fetches 50 candidates from a frozen layer-7 bank, aligns them via a contextualizer, and ranks all 50 in one pass, while an asynchronous teacher labels a shift-aware subset…",
      "url": "https://machinelearning.apple.com/research/knack-sample-efficient-learning",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Knack：固定オプションおよびランキングタスク向けの効率的な実務学習",
      "summary_ja": "人間のラベルなしでオンライン学習を行う0.8Bの軽量モデル「Knack」により、小規模モデルでの高精度な推論を実現。"
    },
    {
      "lab": "Apple ML",
      "title": "ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context",
      "summary": "Next-generation AI must manage vast personal data, diverse tools, and multi-step reasoning, yet most benchmarks remain context-free and single-turn. We present ASTRA-bench (Assistant Skills in Tool-use, Reasoning & Action-planning), a benchmark that uniquely unifies time-evolving personal context with an interactive toolbox and complex user intents. Our event-driven pipeline generates 2,413 scenarios across four protagonists, grounded in longitudinal life events and annotated by referential, functional, and informational complexity. Evaluation of state-of-the-art models (e.g…",
      "url": "https://machinelearning.apple.com/research/astra-bench",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "ASTRA-bench：個人の文脈を用いたツール利用エージェントの推論と計画の評価",
      "summary_ja": "時間とともに変化する個人の状況や複雑な意図、対話型ツール操作を統合的に評価する新しいベンチマークを提示。"
    },
    {
      "lab": "Hugging Face",
      "title": "Phonon TTS now speaks 15 languages",
      "summary": "",
      "url": "https://huggingface.co/blog/phonon-15-languages",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Phonon TTSが15言語に対応",
      "summary_ja": "音声合成技術であるPhonon TTSが、新たに15種類の多言語での発話が可能に。"
    },
    {
      "lab": "Apple ML",
      "title": "AI Agents Need Persistent Awareness, Not Just External Memory",
      "summary": "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representation of its prior trajectory. This position paper argues that existing approaches based on context windows and retrieval from external memory provide only partial approximations of this capability, leading to fragmented state and degraded long-horizon performance. We analyze continual learning as a…",
      "url": "https://machinelearning.apple.com/research/persistent-awareness-external-memory",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "AIエージェントには外部メモリだけでなく「持続的な意識」が必要",
      "summary_ja": "長期的なタスクにおいて、外部メモリに頼るだけでなく過去の相互作用を構造的に保持する能力の重要性を提言。"
    },
    {
      "lab": "Google Research",
      "title": "Global models, local rivers: our flood forecasting pilot with the WMO",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/",
      "published": "2026-12-09T07:34:04+09:00",
      "title_ja": "グローバルモデルと地域の河川：WMOとの洪水予測パイロットプログラム",
      "summary_ja": "世界気象機関（WMO）と連携し、気候変動対策として地域の河川に対する洪水予測を行う共同プロジェクト。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Nano Banana 3 brings precise creative control to your images",
      "summary": "",
      "url": "https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/",
      "published": "2026-12-08T23:20:38+09:00",
      "title_ja": "Nano Banana 3が画像への精密なクリエイティブコントロールを実現",
      "summary_ja": "生成する画像に対して、ユーザーがより詳細かつ意図通りに制御することを可能にする新しいツール。"
    },
    {
      "lab": "Apple ML",
      "title": "Rubrics as Privileged Information for Open-Ended Generation",
      "summary": "On-policy self-distillation (OPSD), where a single model acts as both student and teacher with different contexts, has shown promise in verifiable domains like math, where hard privileged information (PI) in the form of ground-truth answers structurally constrains valid continuations. We extend OPSD to open-ended generation using soft PI in the form of rubrics that guide preferences but admit many valid responses. Rubrics have served as scalar rewards for reinforcement learning (RL); we show that they provide substantially richer signal as dense PI for distillation, and contrary to intuition…",
      "url": "https://machinelearning.apple.com/research/rubrics-privileged-information",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "自由形式の生成における特権情報としてのルーブリック",
      "summary_ja": "正解が一つではない生成タスクにおいて、評価基準（ルーブリック）を密な情報として用いることで蒸留の質を向上。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "素晴らしい機械学習の発見とそのありか",
      "summary_ja": "ML研究自体の自動化を評価するため、専門家が検証した48個の最新タスクからなるベンチマーク「FantasticML」を構築。"
    }
  ]
};
