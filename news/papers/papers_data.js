window.papersData = {
  "updated_at": "2026-12-16 18:14 JST",
  "arxiv": [
    {
      "id": "2612.25075",
      "title": "Theta: A Foundation Model of Neural Networks",
      "url": "https://arxiv.org/abs/2612.25075",
      "pdf": "https://arxiv.org/pdf/2612.25075",
      "authors": [
        "Boris Knyazev",
        "Urban Lutz",
        "Damian Falk",
        "David Jin",
        "Aron Asefaw",
        "L\\'eo Meynent"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL",
        "cs.CV",
        "cs.NE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "30 pages, 15 figures, 10 tables. Code: https://github.com/weightspacelabs/theta ; models: https://huggingface.co/collections/weightspacelabs/theta ; blog: https://weightspacelabs.ai/theta/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce Theta, a foundation model that learns from neural networks themselves by encoding and decoding their weights directly.",
      "signals": [],
      "headline": "5万個のニューラルネットワーク重みから学習した基盤モデル「Theta」",
      "what": "テキストや画像ではなく、ニューラルネットワークの「重み」そのものをトークンとして学習するTransformerオートエンコーダーです。Hugging Face上の320万以上のモデルから厳選した170Bトークンで事前学習され、任意のネットワークの重みを圧縮・復元・最適化できます。",
      "enables": "任意のネットワークを2倍に圧縮しつつ、微分可能な潜在空間への埋め込みや、重みの洗練（Refinement）、潜在空間上での重み最適化が可能になりました。",
      "why_it_matters": "「モデルを扱うモデル」という新しいパラダイムを提示しており、モデルの解釈性向上や未知のアーキテクチャ生成への応用が期待されます。",
      "tags": [
        "機械学習",
        "基盤モデル",
        "メタ学習"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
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
      "id": "2612.23065",
      "title": "Grid2Lane: Cells Estimate Geometry, Queries Decide Lanes for Monocular 3D Lane Detection",
      "url": "https://arxiv.org/abs/2612.23065",
      "pdf": "https://arxiv.org/pdf/2612.23065",
      "authors": [
        "Xiang Jia",
        "Zhicheng Xu",
        "Jiangdong Xia",
        "Aizierjiang Aiersilan"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "22 pages, 12 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "With ResNet-18, it reaches 67.5 F1, outperforming every published method with a ResNet backbone",
      "signals": [],
      "headline": "密な幾何推定と疎なクエリを統合した単眼3D車線検出手法Grid2Lane",
      "what": "BEVグリッドの各セルで横位置と高さを推定する密な手法と、車線ごとの判定を行う固定クエリを組み合わせた手法です。Road-profile priorにより勾配時も幾何学的整合性を維持し、検出器とデコードを1つの静的グラフとして構成します。",
      "enables": "BEV-LaneDetのF1スコアを1.4向上させ、OpenLaneにおいてResNet-18で67.5、ViT-Bで69.1という最高精度を達成しました。Jetson Orin Nano Super上で12.1msという高速な推論を実現しています。",
      "why_it_matters": "従来手法で偽陽性の主因だった後処理（クラスタリング等）をクエリによる判定に置き換えることで、エンドツーエンドの学習と高精度な検出を両立しています。",
      "tags": [
        "自動運転",
        "コンピュータビジョン",
        "3D検出"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.23076",
      "title": "Deep Latent State Propagation for Autoregressive Transformers",
      "url": "https://arxiv.org/abs/2612.23076",
      "pdf": "https://arxiv.org/pdf/2612.23076",
      "authors": [
        "Tobias Kerner"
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
      "star_quote": "passes a continuous latent state directly from near the output of one token to near the input of the next",
      "signals": [],
      "headline": "連続的な潜在状態をトークン間で伝播させる自己回帰Transformer「DLSP」",
      "what": "通常の因果的自己注目（Causal Self-Attention）と並行して、あるトークンの出力付近から次のトークンの入力付近へ連続的な潜在状態を直接渡すアーキテクチャです。Neumann級数を用いたバックワードソルバーにより、計算メモリを抑えつつ訓練を可能にしています。",
      "enables": "LLMの事前学習におけるPerplexityを10.5%-12.4%改善し、推論時のデコード計算量を増やすことなく125Mモデルのゼロショット精度を最大1.28ポイント向上させました。",
      "why_it_matters": "ステートレスなTransformerにRNNのような状態保持能力を効率的に導入し、トークン効率を高める新しいモデル設計指針を示しています。",
      "tags": [
        "LLM",
        "アーキテクチャ",
        "自己回帰モデル"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.23896",
      "title": "Rebase, Don't Re-Anchor: Exact Route Reuse for Long-Context Decoding without Full Rescoring",
      "url": "https://arxiv.org/abs/2612.23896",
      "pdf": "https://arxiv.org/pdf/2612.23896",
      "authors": [
        "Chenyu Hu",
        "Ziming Qian",
        "Yuhang Cao",
        "Jie Zhou",
        "Hao Lin",
        "Xiaoyu Jiang"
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
      "star_quote": "bounds are rebased onto a newer one by the triangle inequality, without rescoring.",
      "signals": [],
      "headline": "再スコアリングを回避し正確な疎な注目ルートを再利用する手法「Rebase」",
      "what": "疎な注目（Sparse Attention）において、クエリの移動に伴うスコアの境界（Bound）を新しい参照クエリに「リベース」することで、過去の計算結果を正確に維持する手法です。参照クエリが交代する際に三角不等式を用いて境界を更新し、ルートから外れる可能性のあるチャンクのみを動的に再計算します。",
      "enables": "Llama-3.1-8Bの128Kコンテキストにおいて、ルーティング処理を9.6倍、デコード全体を1.48倍高速化し、タスクの精度を一切損なわずに計算量を削減しました。",
      "why_it_matters": "長文コンテキストにおけるKVキャッシュの再計算コストを劇的に抑えつつ、完全なスコアリングと同じ精度を数学的に保証できる点が画期的です。",
      "tags": [
        "LLM",
        "長文コンテキスト",
        "推論加速"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24166",
      "title": "Complete Conflict-Based Search for Multi-Agent Path Finding",
      "url": "https://arxiv.org/abs/2612.24166",
      "pdf": "https://arxiv.org/pdf/2612.24166",
      "authors": [
        "Roi Yehoshua",
        "Ariel Felner",
        "Roni Stern"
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
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "preserves the optimality of CBS while also guaranteeing termination on all instances.",
      "signals": [],
      "headline": "解のない問題も判定可能なマルチエージェント経路計画の完全アルゴリズムCBS*",
      "what": "広く使われているConflict-Based Search (CBS)を拡張し、エージェント間の永続的な干渉を特定してメタエージェントとして統合する手法です。これにより、従来は無限ループに陥る可能性があった「解のないインスタンス」を確実に検出できるようになりました。",
      "enables": "960個の解のないインスタンスすべてを制限時間内に検出し、既存の完全・最適ソルバーと比較して最も低い平均実行時間と高い完了率を達成しました。",
      "why_it_matters": "MAPF分野において、最適性を維持しつつ完全性（必ず停止し解の有無を判定できること）を証明した実用的なアルゴリズムです。",
      "tags": [
        "マルチエージェント",
        "経路計画",
        "アルゴリズム"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24421",
      "title": "ClosurePlan: Executable and Least-Privilege Action-Space Compilation for Multi-Step Tool Planning via AND-OR Precondition Closure",
      "url": "https://arxiv.org/abs/2612.24421",
      "pdf": "https://arxiv.org/pdf/2612.24421",
      "authors": [
        "Guanqiao Chen",
        "Qian Lin",
        "Guanxu Yu",
        "Yimo Yan"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Includes supplementary material with formal proofs, experimental protocols, and additional empirical results",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "solving a risk-aware AND-OR precondition closure problem.",
      "signals": [],
      "headline": "前提条件を考慮し最小特権のツールセットを自動構成するClosurePlan",
      "what": "エージェントが利用する大量のツールの中から、実行可能性とセキュリティリスクを考慮して最適なアクション空間をコンパイルする手法です。AND-ORグラフの前提条件閉包問題を混合整数計画法（MIP）やLPを用いて解き、トークン予算内で安全なツールセットを選定します。",
      "enables": "AppWorldタスクの完了率を0%から最大29.8%まで引き上げ、プロンプト注入攻撃への曝露リスクを63.2%から29.2%に半減させました。",
      "why_it_matters": "ツールの前提条件（認証など）の欠落による失敗を防ぎつつ、過剰な権限付与を抑えることで、エージェントの信頼性と安全性を向上させます。",
      "tags": [
        "AIエージェント",
        "セキュリティ",
        "ツール利用"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24569",
      "title": "Design2Real: Programmable Indoor Walkthrough Video Generation from Floor Plans",
      "url": "https://arxiv.org/abs/2612.24569",
      "pdf": "https://arxiv.org/pdf/2612.24569",
      "authors": [
        "Chenxi Song",
        "YuJie Yan",
        "Jiuyun Zhang",
        "Zirui Li",
        "Minghui Hu",
        "Chi Zhang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://chenxi-song.github.io/design2real/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Design2Real cuts camera pose errors by 42% to 46% and doubles 3D layout mIoU (0.400 vs. 0.199) over the state-of-the-art layout-conditioned generator LIFT",
      "signals": [],
      "headline": "フロアプランから3D一貫性のある室内ウォークスルー動画を生成するDesign2Real",
      "what": "2Dのフロアプランを検証可能な3Dプログラムに変換し、Proxyビデオを介して動画生成を行うフレームワークです。オブジェクト中心のメモリキャッシュと領域指定のLoRA適応により、家具の外観維持と視点変更時の幾何学的な不整合を防ぎます。",
      "enables": "既存手法のLIFTと比較してカメラポーズ誤差を40%以上削減し、3DレイアウトのmIoUを2倍（0.400）に改善しました。",
      "why_it_matters": "従来の動画生成で見られたレイアウトの崩れや家具の消失を抑え、建築やインテリアデザインに耐えうる正確な可視化を可能にします。",
      "tags": [
        "動画生成",
        "3Dモデリング",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24643",
      "title": "QUILT: Quantum Observable Encoded Static Biases for Pruned MoE Recovery",
      "url": "https://arxiv.org/abs/2612.24643",
      "pdf": "https://arxiv.org/pdf/2612.24643",
      "authors": [
        "Jialiang Tang",
        "Yuan Wei",
        "Longshan Xu",
        "Junyue Ming",
        "Xiaohan Shan",
        "Xiaoming Sun"
      ],
      "categories": [
        "cs.LG",
        "quant-ph"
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
        "sota"
      ],
      "star_quote": "It also exceeds STEP, REAP, and MAN recovery protocols, with gains of 2.93% and 1.52% over the best of these baselines.",
      "signals": [],
      "headline": "量子回路エンコーディングを用いて剪定されたMoEモデルの性能を回復するQUILT",
      "what": "スパースMoEモデルから削減されたエキスパートを、量子パラメータ回路（PQC）を用いた静的バイアスで代替する手法です。量子観測量の期待値を利用してエキスパート固有の出力を近似し、共有パラメータを通じて効率的にモデルを修復します。",
      "enables": "GLM-4.7-Flashにおいて、エキスパート数を半分以下に削減しても既存手法（STEP, REAP等）を最大2.93ポイント上回る精度を維持し、GPUメモリ使用量を50.7%削減しました。",
      "why_it_matters": "モデル圧縮において量子計算の概念を導入することで、限られたメモリ資源で大規模なMoEモデルを効率的に動作させる道を開いています。",
      "tags": [
        "MoE",
        "モデル圧縮",
        "量子コンピューティング"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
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
      "id": "2612.23306",
      "title": "Ask Twice: Turning a Frozen Quantile Forecaster into a Path Generator",
      "url": "https://arxiv.org/abs/2612.23306",
      "pdf": "https://arxiv.org/pdf/2612.23306",
      "authors": [
        "Vladimir Poludnyakov",
        "Alexey Zaytsev"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "24 pages, 5 figures, 23 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "AskTwice, a training-free adapter that queries the frozen model twice, on the series and on its first differences.",
      "signals": [],
      "headline": "系列と階差の二重クエリにより時系列予測モデルをパス生成器に変えるAskTwice",
      "what": "凍結されたQuantile Forecasterに対し、元の系列と1次階差の2回クエリを行う学習不要のアダプターです。2つの予測から得られる相関を利用して、コピュラ（Copula）を用いたサンプリングにより一貫性のある将来パスを生成します。",
      "enables": "パス最大値のCRPSを歴史的AR(1)コピュラ比で30%改善し、TimesFM-3との組み合わせで既存の学習済みパス生成モデルPathFM-300Mを上回る性能を示しました。",
      "why_it_matters": "モデルを再学習することなく、個別のステップ予測しかできない基盤モデルから、依存関係を考慮した将来シナリオの生成を可能にします。",
      "tags": [
        "時系列予測",
        "基盤モデル",
        "統計的推論"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24835",
      "title": "Anneal: Hand Pose, Camera Trajectory, and Action Language from a Single World Model for Egocentric Video",
      "url": "https://arxiv.org/abs/2612.24835",
      "pdf": "https://arxiv.org/pdf/2612.24835",
      "authors": [
        "Pingxin Ku",
        "Runze Lv",
        "Siyuan Chen",
        "Jiahong Zhang",
        "Irvine Lu",
        "Xinlei Yi"
      ],
      "categories": [
        "cs.CV",
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages, 8 figures, 7 tables. Technical report. Project page: https://anneal.dex-gem.com",
      "hf_upvotes": 8,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Anneal, a unified egocentric video annotator built by parameter-efficient adaptation of a single frozen Cosmos 3 Mixture-of-Transformers (MoT) world model",
      "signals": [],
      "headline": "単一のWorld Modelから手のポーズ・カメラ軌道・行動言語を同時推定するAnneal",
      "what": "Cosmos 3 Mixture-of-Transformers (MoT)を適応させ、一人称視点映像から3D手のポーズ、カメラのメートル単位の軌道、行動記述ラベルを一括で出力する手法です。検出器を介さずビデオ全体を一度に処理することで、遮蔽への耐性と時間的な一貫性を確保します。",
      "enables": "3Dポーズ誤差（MP-p）を9.19mmまで抑制し、ARCTIC等のデータセットで高いフレーム精度を達成しました。学習データを2万時間までスケールさせることで誤差が対数線形に減少することも確認されています。",
      "why_it_matters": "これまで複数の独立したモデルを繋いでいた複雑なパイプラインを単一モデルに統合し、ロボット学習に必要な高品質な教師データを効率的に生成できます。",
      "tags": [
        "コンピュータビジョン",
        "ロボティクス",
        "World Model"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24920",
      "title": "When Vision Needs a Second Look: Tool-Augmented Iterative Perception for Earth Observation",
      "url": "https://arxiv.org/abs/2612.24920",
      "pdf": "https://arxiv.org/pdf/2612.24920",
      "authors": [
        "Atul Dev",
        "Shivank Garg",
        "Gaurav Kumar Nayak"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [
        "TMLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "36 pages, 13 figures, 13 tables. Published in TMLR 2026. Project page: https://atulgithub2.github.io/GeoScoutAgent/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "GeoScout-Agent, an autonomous agentic framework designed to overcome these constraints by coupling GPT-5-mini's tool capabilities.",
      "signals": [],
      "headline": "地球観測画像に対しツール利用と反復的推論を行うエージェントGeoScout-Agent",
      "what": "衛星・航空写真の解析において、GPT-5-miniを中核にコード実行、ズーム、鮮明化、外部コンテキスト検証ツールを動的に呼び出すエージェントフレームワークです。DINOv3やSAM3を特徴抽出やセグメンテーションに利用し、反復的に予測を洗練させます。",
      "enables": "GeoBench-VLMベンチマークにおいて、標準的なVLMベースラインに対して17.3%の相対的な精度向上を達成しました。",
      "why_it_matters": "単一の推論（Forward pass）では困難だった、対象物の計数や作物分類といった精密な地理空間推論をエージェント化によって解決しています。",
      "tags": [
        "AIエージェント",
        "地球観測",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.25038",
      "title": "Multi-Agent Zero Trust Framework for Cyber Attacks Detection and Mitigation",
      "url": "https://arxiv.org/abs/2612.25038",
      "pdf": "https://arxiv.org/pdf/2612.25038",
      "authors": [
        "Shovan Roy",
        "Lopamudra Praharaj",
        "Maanak Gupta"
      ],
      "categories": [
        "cs.CR",
        "cs.AI",
        "cs.LG",
        "cs.MA",
        "cs.NI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at the 2026 IEEE International Conference on Big Data (IEEE BigData 2026). 10 pages, 3 figures, 2 tables. Extends Agentic-ZTA (https://arxiv.org/pdf/2610.05782) to continuous post-authentication threat detection and autonomous mitigation",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Agentic-ZTA achieves 95.7% overall detection accuracy, 94.9% precision, 97.7% recall, and a 96.2% F1-score",
      "signals": [],
      "headline": "継続的な検証とマルチエージェント連携によるゼロトラスト・サイバー防御枠組み",
      "what": "認証後のセッションを監視し、RAGを用いたマルチエージェントアーキテクチャでサイバー攻撃を検知・緩和するフレームワークです。ポリシーエンジンがログや脅威インテリジェンス（CTI）を参照する専門エージェントを統率し、リスクを動的に評価します。",
      "enables": "IoBT（戦場モノのインターネット）テストベッドにおいて、95.7%の検知精度と96.2%のF1スコアを達成し、認証後のコマンド注入やセンサー偽造攻撃を自律的に防御しました。",
      "why_it_matters": "初期認証時だけでなく、セッション中も継続的に「信頼しない」というゼロトラストの原則をLLMエージェントによって実用化した点に意義があります。",
      "tags": [
        "サイバーセキュリティ",
        "AIエージェント",
        "ゼロトラスト"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.22972",
      "title": "Unsupervised Learning of Self-Consistent Dual Prices for Column Generation",
      "url": "https://arxiv.org/abs/2612.22972",
      "pdf": "https://arxiv.org/pdf/2612.22972",
      "authors": [
        "Xinyuan Zhang",
        "Hongli Li",
        "Yang Yu",
        "Satish Ukkusuri",
        "Xinwu Qian"
      ],
      "categories": [
        "math.OC",
        "cs.AI",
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
      "star_quote": "We prove that, at exact self-consistency, following SCDP guarantees sufficient ascent on the smoothed full-dual bound, thereby closing primal-dual gap",
      "signals": [],
      "headline": "列生成法の高速化に向けた自己一貫性のある双対価格の教師なし学習",
      "what": "大規模整数計画法で用いられる列生成法において、限定主問題（RMP）の縮退による停滞を防ぐため、ニューラルネットワークで適切な双対価格（SCDP）を予測する手法です。双対目的関数の上昇を保証する損失関数を導出し、教師なしで学習を行います。",
      "enables": "容量制約付き車両ルート配送問題（CVRP）で計算時間を63%削減、切断在庫問題（CSP）で47%削減するなど、大幅な高速化を達成しました。",
      "why_it_matters": "最適理性を維持したまま、数理最適化のボトルネックとなる反復計算を深層学習で効率化する実用的なアプローチです。",
      "tags": [
        "数理最適化",
        "機械学習",
        "組合せ最適化"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.23417",
      "title": "LEXICON: Making Factors Talk with Language-Grounded Anchors in Stock Return Prediction",
      "url": "https://arxiv.org/abs/2612.23417",
      "pdf": "https://arxiv.org/pdf/2612.23417",
      "authors": [
        "Namhyoung Kim",
        "Jiwon Park",
        "Yosep Na",
        "Jae Wook Song"
      ],
      "categories": [
        "cs.LG",
        "q-fin.CP",
        "q-fin.PM",
        "q-fin.ST"
      ],
      "venues": [
        "KDD"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Extended version of the paper accepted at KDD 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "LEXICON attains the highest mean RankIC (0.0773 and 0.0128, respectively) among 11 baselines",
      "signals": [],
      "headline": "自然言語アンカーを用いて株価予測因子の意味を解釈可能にするLEXICON",
      "what": "市場状態を表す自然言語のプロップ（命題）をアンカーとし、それらを最適輸送（Optimal Transport）によって合成して予測因子を構築するモデルです。予測の根拠が因子レベルおよびアンカーレベルの寄与として厳密に分解されます。",
      "enables": "CSI 300およびS&P 500指数において、11のベースラインを上回るRankIC（0.0773/0.0128）と高いシャープレシオを記録しました。",
      "why_it_matters": "ブラックボックスになりがちなニューラルネットワークによる株価予測に、金融的な意味付けと高い予測精度を同時に持たせています。",
      "tags": [
        "金融工学",
        "解釈可能なAI",
        "自然言語処理"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
    },
    {
      "id": "2612.24861",
      "title": "JODY: Joint Dynamic Actor Graph and Scene Reconstruction",
      "url": "https://arxiv.org/abs/2612.24861",
      "pdf": "https://arxiv.org/pdf/2612.24861",
      "authors": [
        "Filippo Ghilotti",
        "Lili Gao",
        "Julian Ost",
        "Mario Bijelic",
        "Felix Heide"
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
      "star_quote": "introduce Joint Dynamic Actor Graph and Scene Reconstruction (JODY), a method that jointly reconstructs dynamic Gaussian scenes and optimizes their actor graphs.",
      "signals": [],
      "headline": "動的オブジェクトの再構成と追跡を同時に最適化するJODY",
      "what": "動的なシーンの再構成とアクターの追跡（トラッキング）を統合して解く手法です。入力された3Dトラックを不完全な仮説として扱い、レンダリング結果に基づくフィードバックを用いて、軌道の補正や欠損している出現状態の復元を行います。",
      "enables": "動的PSNRを4dB以上向上させ、欠損していた観測データの42.6%を復元、位置誤差と向きの誤差をそれぞれ約48%、68%削減することに成功しました。",
      "why_it_matters": "追跡と再構成の相互依存関係を利用することで、ノイズの多い追跡データからでも高品質で一貫性のある4Dシーン構築が可能になります。",
      "tags": [
        "コンピュータビジョン",
        "3D再構成",
        "物体追跡"
      ],
      "fetched_at": "2026-12-16T18:14:27.753876+09:00"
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
      "upvotes": 162,
      "github_stars": 47,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 3,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "コードを生成のインターフェースとし、メディア制作や物理制御まで拡張するパラダイム。"
    },
    {
      "id": "2612.18501",
      "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
      "abstract": "Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, including 41 open research problems. Each task establishes a research reference from the literature or verified results and uses a programmatic verifier to measure further progress. The benchmark is validated through domain-expert review, adversarial verifier testing, and trajectory audits. Using OpenPhysics-Bench, we evaluate 20 model-harness configurations across 1,200 autonomous research runs, with a six-hour budget per task. AI agents advance beyond established research references on 30 of the 41 open problems. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. Among them, agents establish optimal distances for seven quantum error-correcting code-table entries, rigorously prove the existence of periodic three-body orbits, and construct a configuration of five equal positive charges with more equilibrium points than conjectured by Maxwell.",
      "upvotes": 143,
      "github_stars": 8,
      "github_repo": "https://github.com/OpenRSI-Foundation/openphysics-bench",
      "project_page": "https://openrsi.foundation/openrsi-physics/#leaderboard",
      "comments": 2,
      "org": "OpenRSI-Physics",
      "url": "https://huggingface.co/papers/2612.18501",
      "arxiv_url": "https://arxiv.org/abs/2612.18501",
      "title_ja": "OpenPhysics-Bench",
      "summary_ja": "物理学の未解決問題を含む50のタスクでAIの自律的な研究能力を測定するベンチマーク。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 124,
      "github_stars": 260,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 4,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3D Coding",
      "summary_ja": "3Dコンテンツを実行可能なプログラムとして表現・生成する手法の統一的な体系化。"
    },
    {
      "id": "2612.22573",
      "title": "360°-JEPA: Latent Prediction Is All You Need",
      "abstract": "Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone? On a sphere, 3D camera rotation neither occludes surfaces nor depends on scene depth: every viewing direction retains its physical identity while undergoing nonlinear deformation on the 2D equirectangular grid. Exploiting this exact ray correspondence, 360^circ-JEPA adapts unmodified visual encoders to unlabeled panoramas via a remarkably simple objective---predicting momentum-teacher representations along aligned physical rays, instantiated as either continuous embeddings or learned prototype distributions. One pass over 85k panoramas takes just 1.5 GPU-hours, leaves deployment inference cost unchanged, and more than doubles polar semantic retention while boosting depth accuracy by over 10 points on DINOv3-L. Disentangling target form from coordinate transport reveals that predicting already visible rays across rotated frames drives most of the gain by directly suppressing projection-induced feature drift. Without task priors or architectural customization, the same recipe improves rotated segmentation across 15 of 16 diverse pretrained backbones---and even upgrades task-distilled panoramic encoders---while scaling monotonically across six DINOv3 capacities from 21M to 6.7B parameters to reach 54.98 upright and 54.49 rotated mIoU, virtually closing the orientation gap. Finally, we introduce 360RepBench, evaluating frozen representations across 14 perception, geometric, and restoration tracks powered by our 30,000-pair PanoEnhance-10K dataset.",
      "upvotes": 118,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.22573",
      "arxiv_url": "https://arxiv.org/abs/2612.22573",
      "title_ja": "360°-JEPA",
      "summary_ja": "潜在表現の予測学習のみで、360度パノラマの幾何構造を学習するシンプルな手法。"
    },
    {
      "id": "2612.16318",
      "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
      "abstract": "We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general capabilities. We target healthcare workflows in which models must interpret evolving evidence, decide what to query, and act in the environment to deliver results. To support this setting, we use a multi-stage pipeline that progressively moves from knowledge acquisition to clinical decision execution: (1) pretraining on mixed medical and general corpora for a broad knowledge foundation, including a curated 2.4T-token medical corpus, (2) midtraining connects clinical evidence, diagnostic reasoning, and agent interaction through diagnostic paths, case reports, and tool-use trajectories, and (3) post-training turns medical reasoning, behavior alignment, and long-horizon interaction into verifiable tasks. LingSante-3.1-flash thus learns evidence-grounded judgment and state-dependent action rather than isolated capabilities. We then integrate capabilities from specialized reinforcement learning into a single model using multi-teacher on-policy distillation (MOPD), addressing both imbalances across tasks and conflicts in teacher supervision, and introduce exploratory MOPD (E-MOPD) to preserve valid student solutions that differ from teacher-preferred formulations. Across extensive evaluations, LingSante-3.1-flash shows strong performance on complex reasoning and agentic tasks in both medical and general domains. Model weights are available at https://huggingface.co/inclusionAI/LingSante-3.1-flash.",
      "upvotes": 118,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 6,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.16318",
      "arxiv_url": "https://arxiv.org/abs/2612.16318",
      "title_ja": "LingSante-3.1-flash",
      "summary_ja": "医療データの事前学習により、臨床推論と専門的な判断能力を強化した560BのMoEモデル。"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "abstract": "Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action representation. Things become different when it comes to code-based action representation. While conventional end-effector (EEF) actions encode isolated motions, executable code inherently captures spatial relationships, temporal dependencies, and compositional logic, making much of the explicit chain-of-thought redundant. This motivates Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context beyond what executable code expresses. By unifying direct EEF control and high-level function calls with residual contextual semantics, code becomes a shared representation for action, reasoning, and memory. Building on this principle, we introduce PyRUA-Coder 1.0, an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning. Across five simulation benchmarks, PyRUA-Coder outperforms an equally sized reasoning agent with 18-45x lower token consumption and achieves approximately 1 s per inference turn. RCR further improves zero-shot task success over code-only generation by 6.6 and 12.1 percentage points on two unseen benchmarks. On RoboTwin 2.0, involving an unseen robot and physics engine, PyRUA-Coder achieves 57.1% success, 3.8x that of the strongest evaluated vision-language-action or world action model. The same policy operates zero-shot and in real time on an unseen physical dual-arm robot. These results suggest that effective open-world robot use requires not more explicit reasoning, but a more expressive action representation complemented by task-relevant residual context.",
      "upvotes": 99,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.17172",
      "arxiv_url": "https://arxiv.org/abs/2612.17172",
      "title_ja": "PyRUA-Coder 1.0",
      "summary_ja": "コードベースのアクション表現と行単位の注釈により、ロボットのリアルタイム制御を実現。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 97,
      "github_stars": 22,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 2,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor",
      "summary_ja": "各物体に永続的な空間アンカーを付与し、生成ビデオ内の外観の一貫性を保つフレームワーク。"
    },
    {
      "id": "2612.20313",
      "title": "NexTron: Next-Generation Training Engine for Frontier Models",
      "abstract": "The cost of advancing frontier intelligence depends as much on software as on hardware. We present NexTron, Physion Labs' GPU-agnostic training engine, which introduces a new paradigm for model training by breaking the traditional dependence of model scale and training efficiency on GPU memory capacity through a RAM-centric architecture: persistent model states reside in host RAM, while GPU high-bandwidth memory (HBM) holds only the working set of computation. This separation enables larger batches, less recomputation, and longer contexts, while the runtime overlaps data movement and state updates with GPU execution. Across 14 open dense and Mixture-of-Experts (MoE) models spanning 4B to 2.8T parameters on 8 to 224 NVIDIA H100 GPUs, NexTron achieves up to 54.9% Model FLOPs Utilization (MFU) in BF16, scales MoE pre-training to 224 GPUs at 97.5% of linear throughput, and enables full-parameter training of the 2.8T-parameter Kimi-K3.1-Pro at a million-token context length. On the same models, NexTron achieves 1.13--6.6times the per-GPU throughput of NVIDIA's fastest published Megatron Bridge runs, including one using FP8 matrix multiplications, and 3.35--21.4times that of Megatron Core and DeepSpeed ZeRO-3. On eight AMD Instinct MI325X GPUs, the same engine achieves 45.6% MFU, up to 4.44times the throughput of ROCm + Megatron, and 1.22--1.67times its own throughput on eight NVIDIA H200 GPUs. In online reinforcement learning, NexTron achieves 1.3--3.3times the GRPO iteration throughput of veRL and Miles on Qwen3.8-27B using the same 16 GPUs, with GRPO and vLLM rollouts demonstrated across eight models on up to 96 GPUs. Within the same hardware budget, NexTron enables the training of far larger models while extracting substantially more computational performance from existing GPUs.",
      "upvotes": 96,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://physionlabs.ai/nexcloud",
      "comments": 2,
      "org": "Physion Labs Corporation",
      "url": "https://huggingface.co/papers/2612.20313",
      "arxiv_url": "https://arxiv.org/abs/2612.20313",
      "title_ja": "NexTron",
      "summary_ja": "モデル状態をRAMに置くことで、GPUメモリ容量に依存せず大規模訓練を可能にするエンジン。"
    },
    {
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "abstract": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the image. To study this gap, we define latent knowledge as learned information and regularities whose expression or use is limited under specified task and access conditions. We trace its formation and organization, relate it to parametric and implicit knowledge and to dark knowledge in distillation, and compare studies by content, internal carrier, method, and supporting evidence. Behavioral comparisons reveal when answers change, but attributing a change to knowledge access requires accounting for the evidence each condition provides. Probes can recover information absent from an answer, while targeted interventions on components and computational paths test whether the model uses it to reach a decision. When performance improves, we must also ask where the information comes from. A prompt may cue prior knowledge, a supervised readout may learn part of the task, and a donor model may supply an item-specific clue. We therefore assess reuse by asking how recipients perform on new inputs, whether they still need the donor at inference, and which original capabilities they retain. We also review how studies measure accessibility and stability, use internal signals to assess answer reliability and model capabilities, and weigh gains against computational costs. Open questions include how to validate perceptual and action knowledge that is hard to verbalize, distinguish elicitation from new learning, and trace changes across architectures and updates. For scientific discovery, world models, and agents, the question is whether inferred regularities withstand independent tests, guide prediction and action in new settings, and can be revised in light of counterexamples.",
      "upvotes": 93,
      "github_stars": 23,
      "github_repo": "https://github.com/muzishen/Awesome-Latent-Knowledge",
      "project_page": "https://latentknowledge.org/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.17246",
      "arxiv_url": "https://arxiv.org/abs/2612.17246",
      "title_ja": "大規模基盤モデルにおける潜在知識の理解と活用",
      "summary_ja": "モデルが学習済みだが正しく表現・利用できていない「潜在知識」の形成と組織化を分析。"
    },
    {
      "id": "2612.15631",
      "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
      "abstract": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and phrases. Multimodal models typically compress visual and acoustic signals into latent representations and then learn to align them with language. To bridge this semantic gap in different representations, we propose executable code as a shared representation. Its elements specify what to render and expose the parameters that control the result. Building on this insight, we introduce Qwen-SVG, which unifies vision, language, and audio generation in a single code generation problem. CodeLanguage represents multilingual text as typeset characters or calligraphic outlines. CodeImage describes objects with paths and gradients, and CodeVideo specifies how those objects move. To bring speech, sound effects, and music into the same code document, we introduce CodeAudio, a compact representation based on the modified discrete cosine transform. A JavaScript renderer synthesizes the waveform from quantized cosine coefficients, adjustable gains, and band energies stored in the code. Across nine tasks, we demonstrate how a common code-generation formulation supports unified multimodal generation. The homepage link is https://github.com/QwenLM/Qwen-SVG",
      "upvotes": 90,
      "github_stars": 3364,
      "github_repo": "https://github.com/QwenLM/Qwen-SVG",
      "project_page": "https://qwen.ai/blog?id=qwen-svg&show-html=home",
      "comments": 6,
      "org": "Qwen",
      "url": "https://huggingface.co/papers/2612.15631",
      "arxiv_url": "https://arxiv.org/abs/2612.15631",
      "title_ja": "Qwen-SVG",
      "summary_ja": "実行可能なコードを共通表現として、画像・言語・音声を統一的に生成するモデル。"
    },
    {
      "id": "2612.11463",
      "title": "CausalViT: A Native Causal Vision Encoder at Million-Token Scale",
      "abstract": "We introduce CausalViT, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages---first on 20B image-text pairs, then on 5B image-text and 1M-hour video-text data (captions and QA)---CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with PatchSelector, a query-independent sparse token selector over CausalViT's contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%-75% of visual tokens with near-lossless accuracy and delivers a 2.23x LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.",
      "upvotes": 86,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://causalvit.github.io/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2612.11463",
      "arxiv_url": "https://arxiv.org/abs/2612.11463",
      "title_ja": "CausalViT",
      "summary_ja": "固定メモリで百万トークンの視覚情報を扱い、因果関係を維持しつつ長期間の文脈を処理。"
    },
    {
      "id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "abstract": "Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model weights. Instead, we investigate whether coding agents can distill this experience into explicit task skills, which another agent can adapt to a different robot without new data or retraining. To validate this possibility, we introduce OpenSauce, a framework and sharing platform that separates platform-agnostic task skills from platform-bound environment MCPs (interfaces that tell the agent how to operate each platform). We evaluate OpenSauce on sim-to-sim, sim-to-real, and real-to-real transfer across eight simulation platforms and two real robot embodiments. Relative to developing from scratch, skills reduce adaptation time by 33.5-46.5% and token use by 29.8-47.7%, and raise mean test success from 41.1% to 93.3% in sim-to-sim, from 30.0% to 89.4% in sim-to-real, and from 30.0% to 94.4% in real-to-real transfer. Compared with representative vision-language-action and world action models, OpenSauce transfers better across platforms (100% vs. at most 61.3% mean success) and generalizes better under scene perturbations (83.3% vs. at most 70.7%), without demonstrations or GPU training and at over 100x lower adaptation cost (0.88 vs. 192). Moreover, a low-cost open-weight model can adapt a distilled skill at 73.9% lower cost while largely maintaining test success. We also observe that choices familiar from model training, such as when to stop, joint learning across tasks, and example order, affect cost and transfer in distillation. These results suggest that explicit skills are a promising complement to model weights. We release OpenSauce as an open-source robot skill platform and encourage the community to explore this shift from weights to skills.",
      "upvotes": 75,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://robot-opensauce.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.17072",
      "arxiv_url": "https://arxiv.org/abs/2612.17072",
      "title_ja": "From My Robot to Yours (OpenSauce)",
      "summary_ja": "ロボットの開発経験を再学習なしで別の機体へ移植可能なタスクスキルに蒸留する手法。"
    },
    {
      "id": "2612.13820",
      "title": "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?",
      "abstract": "Vision-language models (VLMs) are increasingly used to infer human states from video. These states show through different cues, from facial expressions of emotion to changes in pulse and breathing after physical exertion. Yet existing human-centric benchmarks focus on facial cues, leaving VLMs' ability to perceive the full range of human states untested. We introduce PsyPhys-Bench, a systematic evaluation of both kinds of cues: 10,110 test items from 21 public datasets that cover six facial and physiological signals, with physiological labels from contact sensors, and three states that depend on these signals. Across 31 VLMs, emotion and eye state are recognized well above chance and gaze partly, but physiological estimates do not follow the contact sensors (r leq 0.17), regardless of model size or thinking mode. States follow the same split: driver attention, which depends on gaze, is judged above chance in nearly every run, while recent exercise, which depends on heart rate, is recognized in almost none. Given the measured heart rate as text, three large VLMs do recognize recent exercise, so the failure lies in perception. The pulse and breathing are present in the input frames but are lost in the visual encoder, whose early layers suppress the small color change of the pulse, and no component before the language model compares neighboring frames. PsyPhys-VLM adds skin-color averaging and frame comparison alongside the encoder of a 2B VLM. On held-out datasets, it outperforms every evaluated VLM on heart rate (4.9 bpm mean error) and respiration, and it recognizes recent exercise from its own readings at 60.9% balanced accuracy, compared with at most 52.7% for the VLMs.",
      "upvotes": 74,
      "github_stars": 35,
      "github_repo": "https://github.com/FacePhys/PsyPhys-Bench",
      "project_page": "https://facephys.github.io/PsyPhys-Bench/",
      "comments": 5,
      "org": "FacePhysAI",
      "url": "https://huggingface.co/papers/2612.13820",
      "arxiv_url": "https://arxiv.org/abs/2612.13820",
      "title_ja": "PsyPhys-Bench",
      "summary_ja": "顔画像から感情だけでなく脈拍や呼吸などの生理状態を認識する能力を評価する指標。"
    },
    {
      "id": "2612.19038",
      "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
      "abstract": "Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding, enabling strong performance across various vision tasks. However, most existing MLLMs remain fundamentally 2D-centric. These paradigms are insufficient for spatial intelligence systems that must interact with the physical world, where instructions should relate to objects in 3D. We present ArcheOne-3D, a 3D-native MLLM that extends the MLLM paradigm from 2D image-language understanding to instruction-guided 3D object grounding. Given an image and a natural-language instruction, ArcheOne-3D identifies the objects referred to by the instruction and directly outputs structured 3D bounding boxes. Moreover, it can interpret depth input to further enhance spatial perception. To support this capability, we introduce four natural language instruction-based 3D grounding tasks alongside conventional tasks using labels and 2D prompts, covering semantic reasoning and spatial understanding. We build a large-scale dataset spanning these tasks, containing 858K images and depth maps, 4.69M 3D boxes, and 8.50M instruction-response pairs, with an average of 5.47 boxes per image. Extensive experiments across seven instruction types and four grounding benchmarks show that ArcheOne-3D outperforms specialist monocular 3D grounding models and spatial understanding models, demonstrating strong instruction understanding and spatial localization capabilities. Notably, VLA models built on ArcheOne-3D improve the success rate on RoboTwin2.0 by 4.2%, highlighting its potential for downstream task transformation. The code is available at https://github.com/ArcheOne-AI/ArcheOne-3D.",
      "upvotes": 72,
      "github_stars": 67,
      "github_repo": "https://github.com/ArcheOne-AI/ArcheOne-3D",
      "project_page": "https://archeone-ai.github.io/ArcheOne-3D/",
      "comments": 2,
      "org": "ArcheOne-AI",
      "url": "https://huggingface.co/papers/2612.19038",
      "arxiv_url": "https://arxiv.org/abs/2612.19038",
      "title_ja": "ArcheOne-3D",
      "summary_ja": "自然言語の指示に従って画像内の物体を特定し、その3D構造を直接出力する3Dネイティブモデル。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 63,
      "github_stars": 1965,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni",
      "summary_ja": "テキストから動画像まで多様なモダリティを統合し、柔軟な出力次元を持つ埋め込みモデル群。"
    },
    {
      "id": "2612.18627",
      "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "abstract": "Robot-use agents (RUAs) built on large proprietary vision-language models (VLMs) generalize beyond specialist visuomotor policies, yet remain too slow for real-time control due to remote APIs, verbose chain-of-thought (CoT) code, and growing visual histories. Compact open-weight VLMs run far faster but lag sharply on manipulation, while direct training over unconstrained coding obscures what drives generalist control. We study the action-and-feedback layer between a VLM and robot hardware, termed the Agent-Robot Interface (ARI), and uncover a bias-variance trade-off. Missing primitives or closed-loop feedback cause approximation bias, whereas redundant APIs and unconstrained coding inflate finite-data learning variance. Balancing both reveals an inverted-U effect of ARIs favoring a Minimal-Complete ARI (Min ARI) regime near expressivity saturation. Within this regime, manipulation reduces to core primitives governed by semantic-spatial grounding, 3D relative motion, and closed-loop self-correction, enabling zero-shot transfer to unseen benchmarks and physical robots. Guided by these findings, we introduce Lento 1.0, an open-weight RUA built on Qwen3.8-27B at a concrete Min ARI via pure-simulation closed-loop SFT on 6.6k trajectories without RL or real-robot data. Lento internalizes all three capabilities without explicit CoT over compact structured inputs and outputs. At runtime, RUAInfer combines cloud and cloud-edge acceleration to cut turn-to-turn latency. Across eight simulation benchmarks spanning four seen and six unseen splits, six general multimodal benchmarks, and three physical robots covering cluttered manipulation, disturbance recovery, and unseen tasks such as Sudoku, Lento outperforms open-weight RUAs and approaches GPT-6 Astra while preserving general knowledge, achieving 0.89s network-excluded real-world end-to-end latency, over 10x faster than GPT-6 Astra.",
      "upvotes": 57,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://lento-1.github.io",
      "comments": 2,
      "org": "RLinf",
      "url": "https://huggingface.co/papers/2612.18627",
      "arxiv_url": "https://arxiv.org/abs/2612.18627",
      "title_ja": "Lento 1.0",
      "summary_ja": "エージェント・ロボット間の界面を最適化し、軽量モデルでリアルタイムの汎用制御を実現。"
    },
    {
      "id": "2612.22951",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "abstract": "We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Video models generate realistic detail but keep no explicit world state to preserve such changes, whereas coding agents can build and update explicit worlds but cannot practically model every surface and motion in real time. Combining the two requires an interface that agents can construct fast enough to stay ahead of the user and video models can learn from, yet existing proxies such as coarse meshes are slow to build online and costly to pair with real videos for training. Our key insight is that agents only need to specify object-level spatial intent, leaving detailed geometry, appearance, and motion to video priors. Based on this insight, we propose JiT-World, an agentic world model that connects coding agents and a streaming video model through 2D boxes. Agents build 3D boxes and programs for NPCs on demand, and a world engine executes them and projects the boxes into 2D under the user's camera. The video model generates each clip from these 2D boxes together with past clips retrieved by camera pose. Because 2D boxes can be tracked from in-the-wild videos, the video model learns this without expensive 3D annotations or scene reconstruction. Experiments show that JiT-World brings on-demand world construction, persistent user and NPC interaction, and out-of-sight dynamics into one continuously explorable world, which neither video models nor coding agents achieve alone. By delegating world construction and behavior to coding agents and visual realization to video models, JiT-World can directly benefit from future progress in both, with stronger agents building richer and more interactive worlds and stronger video models rendering them more realistically.",
      "upvotes": 51,
      "github_stars": 27,
      "github_repo": "https://github.com/TencentARC/JiT-World",
      "project_page": "https://volcverse.github.io/JiT-World/",
      "comments": 2,
      "org": "ARC Lab, Tencent",
      "url": "https://huggingface.co/papers/2612.22951",
      "arxiv_url": "https://arxiv.org/abs/2612.22951",
      "title_ja": "Just-in-Time Worlds",
      "summary_ja": "ユーザーの移動に合わせてエージェントが3D世界を即座に拡張・生成し続ける動的モデル。"
    },
    {
      "id": "2612.21487",
      "title": "Thanks for Failing: Better Test-Time Search from Wrong Attempts",
      "abstract": "Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines. They not only improve inference-time accuracy but also support rejection sampling and search- or verifier-guided trajectory generation for reinforcement learning. For rollout generation, TTS methods often comprise two primitives: independent sampling from a shared context, and sequential sampling conditioned on previous attempts. Recent work finds that independent sampling often outperforms sequential sampling, yet we observe that these two primitives have competing strengths. Independent sampling explores more diverse solutions, but cannot leverage prior failures. Sequential revision depends on prior failures, but becomes less diverse and is often trapped by failed reasoning. We systematically study four methods to combine the predictions of independent and sequential sampling strategies. We propose Failure Logit Extrapolation (FLEx), a simple, training-free, contrastive decoding algorithm that extrapolates the difference between token-level logits generated independently and sequentially. Across six math, coding, and instruction-following benchmarks, and eight models ranging from 4B to 235B parameters, FLEx improves solve@8 over independent sampling by 3.3pp and 11.5pp over sequential sampling on average. On the four mathematics benchmarks, it also increases answer diversity, measured by the fraction of unique answers, by 5.9pp; on problems that all three methods fail to solve, this diversity advantage grows to 7.3pp. Its gains consistently increase as more failed attempts are retained in its context and as more sampling budget is provided. Finally, FLEx directly benefits post-training pipelines. When used for rejection sampling, FLEx-collected trajectories result in higher downstream accuracy than independently sampled trajectories. Project page: https://zwcolin.github.io/flex/",
      "upvotes": 51,
      "github_stars": 7,
      "github_repo": "https://github.com/facebookresearch/flex",
      "project_page": "https://zwcolin.github.io/flex/",
      "comments": 4,
      "org": "Meta",
      "url": "https://huggingface.co/papers/2612.21487",
      "arxiv_url": "https://arxiv.org/abs/2612.21487",
      "title_ja": "Thanks for Failing",
      "summary_ja": "推論時の試行錯誤において、過去の失敗を活かして次の回答を修正する逐次的な探索手法。"
    },
    {
      "id": "2612.13082",
      "title": "OpticsLab: Can LLM Agents Run Laboratory Experiments?",
      "abstract": "Rapid advances in reasoning and agentic capabilities are pushing large language models (LLMs) across the frontiers of science, even prompting claims of AI-assisted solutions to Millennium Prize Problems such as Navier-Stokes and the Riemann Hypothesis. Yet in experimental science a sound argument is not enough: answers must be won at the bench from noisy, imperfect instruments under a finite budget, and reported with an error bar that covers the truth. Moving evaluation from reasoning to hands-on experimentation, we introduce OpticsLab, an interactive benchmark testing whether LLM agents can run laboratory experiments. OpticsLab simulates tabletop optics through a fast four-layer forward-physics engine that covers geometric routing, wave propagation, light--matter interaction, and detection, while injecting six classes of real-world imperfections: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage. Spanning 20 laboratory topics grounded in published experiments, monographs, and metrology standards, the benchmark procedurally instantiates tasks under hidden physical states that serve directly as verifiable ground truth, enabling deterministic grading without an LLM judge. Expert protocols reviewed by optics specialists solve 92-100% of each topic's instances. We further validate the simulator against real laboratory data: calibrated on one measurement, it accurately predicts a second, held-out measurement. Evaluating 18 closed- and open-weight LLMs shows that running laboratory experiments remains far from solved: even the best-performing model we evaluated, Claude Opus-5.5, passes only around half of the tasks under strict calibration and scores zero when assembling complex setups from scratch on our hardest topic, while smaller open-weight models barely succeed at all.",
      "upvotes": 48,
      "github_stars": 42,
      "github_repo": "https://github.com/qhjqhj00/OpticsLab",
      "project_page": "https://runlab.live/",
      "comments": 4,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.13082",
      "arxiv_url": "https://arxiv.org/abs/2612.13082",
      "title_ja": "OpticsLab",
      "summary_ja": "LLMエージェントがノイズのある機器を操作し、科学実験を遂行できるかを試す環境。"
    },
    {
      "id": "2612.22396",
      "title": "HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds",
      "abstract": "Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video models, namely HiDream-O1-Video and HiDream-A1, as complementary paths toward this objective. HiDream-O1-Video develops learned event coherence through multi-level causal binding at the levels of structure, distribution, and preference: event orchestration, native text--video--audio generation under synchronized audiovisual supervision, and diffusion reinforcement learning with multimodal rewards. It supports content-adaptive 5--20-second generation at 1080p and ranks first on the VBench leaderboard with a Total Score of 89.74. In Artificial Analysis's Image-to-Video arena, HiDream-O1-Video-1.1 ranks fourth without audio (1131 Elo) and ninth with audio (1129 Elo). HiDream-A1 extends the same objective to agentic, programmable, and interactive worlds. A coding agent constructs executable environments, and modify entity states, physical parameters, and behavior rules. Successive interventions update a persistent world state. Semantic rollouts guide video diffusion, while entity-grounded World Memory supports visual continuity. We specifically construct a new API World Bench to evaluate physical consistency, causal response, and counterfactual behavior in video generation across 38 task families and 1,064 episodes.",
      "upvotes": 47,
      "github_stars": 41,
      "github_repo": "https://github.com/HiDream-ai/API-World",
      "project_page": "",
      "comments": 2,
      "org": "HiDream.ai",
      "url": "https://huggingface.co/papers/2612.22396",
      "arxiv_url": "https://arxiv.org/abs/2612.22396",
      "title_ja": "HiDream Video",
      "summary_ja": "物理法則や因果関係を反映し、音と映像が同期した一貫性のある動画を生成するモデル群。"
    },
    {
      "id": "2612.21728",
      "title": "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models",
      "abstract": "World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation. Yet reconstructing scene appearance does not explicitly constrain the relative 3D positions of the gripper, the object, and the placement target. A depth error of just a few centimeters can lead to a missed grasp or a misplaced object. Geometry can provide complementary supervision, but studying it through estimated targets can conflate the effect of supervision with reconstruction errors. We build on high-quality geometric supervision to study its contribution to policy learning while limiting the influence of estimation errors. In simulation, we construct these targets from ground-truth depth. Our method, AuxGeoWAM, adds an auxiliary geometry diffusion transformer that denoises current and future XYZ point maps conditioned on the backbone's visual features. Fixed asymmetric attention allows geometry to read visual features but prevents the policy from reading geometry tokens throughout training. Geometric gradients thereby supervise the backbone without creating a forward dependency on the auxiliary branch. Removing the branch at inference preserves the original inputs and inference architecture, avoiding additional requirements for accurate geometric observations at deployment. AuxGeoWAM achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0. On LIBERO-Plus, the LIBERO-trained policy outperforms Fast-WAM-Joint by 6.35 percentage points without adaptation. With Clean-only training on RoboTwin, the gains over the same baseline are 6.80 points on Random and 6.46 on Clean. Across four real-world pick-and-place tasks, AuxGeoWAM achieves 75.0% success, 22.5 percentage points above the strongest evaluated baseline. Ablations compare ground-truth XYZ and teacher features under head-only and three-view supervision.",
      "upvotes": 46,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.21728",
      "arxiv_url": "https://arxiv.org/abs/2612.21728",
      "title_ja": "AuxGeoWAM",
      "summary_ja": "幾何学的な情報の補助により、ロボット操作における視覚予測と動作生成の精度を向上。"
    },
    {
      "id": "2612.17541",
      "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
      "abstract": "A robot arm that works with an uncontrolled partner, such as another robot or a person, must keep pace with that partner. We ask whether a policy learned from demonstrations can keep pace with a partner whose timing differs from that of its demonstrations. To find out, we introduce CollaParte, a benchmark built from bimanual demonstrations in which the two arms no longer share one policy. The learned policy controls only the left arm, and the right arm moves on its own as the partner. The partner keeps its role and trajectory but changes its timing by pausing or by moving slower or faster. We find that the success rates of current policies drop sharply under these changes. When the partner takes a long pause at a point where the left arm must wait for it, as in a handover, the success rate of π_{0.5} falls from 46% to 10%. Yet the same policy recovers its full 46% success if held still until the partner is ready. The policies know what to do, but not when. They follow the timing of their demonstrations rather than their partner's. We trace this to action leakage in action chunking. While a policy waits, the chunk of actions it learns to predict already contains the departure that follows the wait, so it learns to guess when to move on instead of waiting for its partner. We propose Fermata, three simple remedies that prevent early departures: they replace the leaked departure with the held waiting pose, mask it from the loss, or hold the left arm with a learned wait detector. Each remedy more than doubles the success rate of π_{0.5} under long pauses, from 10% to between 27% and 34%. On a physical bimanual robot, replacing this departure with the held waiting pose raises success under an 8 s pause from 22% to 50%.",
      "upvotes": 45,
      "github_stars": 4,
      "github_repo": "https://github.com/worv-ai/collaparte",
      "project_page": "https://worv-ai.github.io/collaparte/",
      "comments": 3,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.17541",
      "arxiv_url": "https://arxiv.org/abs/2612.17541",
      "title_ja": "CollaParte",
      "summary_ja": "協力相手の動作タイミングが変化しても、ロボットが適切に対応できるかを測る指標。"
    },
    {
      "id": "2612.15910",
      "title": "StruC: Structured SVG Generation via Contour Latent Flow",
      "abstract": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couples the learning of these properties within a spatially structured contour representation. An SVG is represented by coarse contour occupancy across ordered layers, together with local contour fragments carrying geometry and appearance attributes. We represent contour geometry through spatially sampled on-contour points, decoupling geometric learning from authored curve parameterizations. Structured latent flow models generate contour support and its associated local content, which is decoded and assembled into editable SVGs supporting open strokes, closed shapes, and compound fills. Experiments on the SVG-Stack dataset show that StruC outperforms the evaluated baselines in structural recovery and editability, while maintaining strong raster fidelity and efficient inference. Project Page: https://mingrui-zhao.github.io/StruC/",
      "upvotes": 45,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mingrui-zhao.github.io/StruC/",
      "comments": 3,
      "org": "Amazon",
      "url": "https://huggingface.co/papers/2612.15910",
      "arxiv_url": "https://arxiv.org/abs/2612.15910",
      "title_ja": "StruC",
      "summary_ja": "画像から編集可能なベクターグラフィックス(SVG)を、階層構造を保ちつつ生成する手法。"
    },
    {
      "id": "2612.17346",
      "title": "Code as Pixels: Language Model Programs for Better Image Diffusion",
      "abstract": "Traditional computer graphics separates building a scene's layout and geometry from rendering it into pixels. By contrast, diffusion and flow-matching models dominate image generation and editing, yet struggle with text, layout, and structure. Natural language prompts cannot specify exact glyphs, counts, or spatial coordinates. Prior work steers generation in latent space via inversion, velocity editing, or attention manipulation, yet entangled latent representations remain hard to control. We argue that precise control belongs instead in explicit pixel space, and introduce Code as Pixels, a training-free framework that guides image diffusion with language model programs. At an intermediate step, we decode the one-step clean latent estimate for a coding agent to inspect and edit pixels, then re-encode and denoise only the modified region. In single-round text-to-image generation, Code as Pixels sets open-source state of the art on six of seven benchmarks, surpassing Qwen-Image and Nano-Banana-Pro overall. Within three refinement rounds, it enables frozen text-to-image models to perform single-turn and drift-free multi-turn editing without fine-tuning, surpassing Nano-Banana-2 and GPT-Image-2. Scaling test-time compute further lifts frozen MiniMax-H3-Image past proprietary Nano-Banana-3. Code as Pixels thus pairs deterministic code for precise control with diffusion for realistic generation and editing.",
      "upvotes": 44,
      "github_stars": 311,
      "github_repo": "https://github.com/Hongyang-Du/code_as_pixels",
      "project_page": "https://hongyang-du.github.io/code_as_pixels/",
      "comments": 3,
      "org": "USC Physical Superintelligence (PSI) Lab",
      "url": "https://huggingface.co/papers/2612.17346",
      "arxiv_url": "https://arxiv.org/abs/2612.17346",
      "title_ja": "Code as Pixels",
      "summary_ja": "LMが生成したコードを用いて、画像拡散モデルのレイアウトや文字を精密に制御する手法。"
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
      "title_ja": "MintZero",
      "summary_ja": "GPU間の同期を排除し、複数の独立したLoRA学習を高速に同時実行する非同期システム。"
    },
    {
      "id": "2612.19433",
      "title": "OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems",
      "abstract": "Practical optical character recognition (OCR) should return both the text in an image and its location accurately and efficiently across scenes, documents, and languages. General vision-language models (VLMs) can hallucinate text, struggle with text localization, and are difficult to deploy on edge devices. Dedicated OCR systems such as the first-generation OpenOCR read text more efficiently but remain limited by their model capabilities. General OCR should support multiple recognition paradigms, cover more languages, and maintain high accuracy and fast inference. Achieving these goals requires scalable data construction and efficient task-specific models to advance together. We develop OpenOCRv2, which combines advances in text detection and recognition with a large-scale automated data engine based on heterogeneous model predictions. The data engine aligns the predictions of three heterogeneous annotators at the text-instance level, selects consensus transcriptions while retaining valid text regions, and turns 12M+ diverse images into 60M+ recognition crops and 8M+ detection images. Adding existing open-source data brings the totals to 9M+ detection images and 90M+ recognition crops. OpenOCRv2 pairs a compact 9M-parameter low-rank contour detector with a 37M-parameter autoregressive (AR) recognizer or a 22M-parameter connectionist temporal classification (CTC) recognizer, both based on a strong visual encoder. We compare OpenOCRv2 with eight dedicated OCR systems and seven VLMs on 35 tasks covering end-to-end text spotting, multilingual text reading, short-text and full-page OCR, text grounding, and counting. The AR pipeline ranks among the top three on 29 tasks in the dedicated OCR comparison. With fewer than 50M parameters per pipeline, OpenOCRv2 achieves state-of-the-art general OCR performance while maintaining inference speed comparable to leading systems.",
      "upvotes": 41,
      "github_stars": 15,
      "github_repo": "https://github.com/YesianRohn/OpenOCRv2",
      "project_page": "https://huggingface.co/Yesianrohn/OpenOCRv2",
      "comments": 4,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.19433",
      "arxiv_url": "https://arxiv.org/abs/2612.19433",
      "title_ja": "OpenOCRv2",
      "summary_ja": "多言語対応と高精度な位置特定を両立し、エッジデバイスでも動作する効率的なOCR体系。"
    },
    {
      "id": "2612.18985",
      "title": "Action-Conditioned Video World Model as a Generalist Robotic Data Platform",
      "abstract": "A realistic robot video does not tell a learner which actions were commanded or whether task success was verified. We build Echo-RoboWorld, a robotic data platform that adapts an action-conditioned video world model to head-camera views and projects synchronized end-effector targets into each view to guide both arms. Each audited H-pack pairs the complete generated clip with its original commanded actions and source provenance, without assigning a task success label. On shared WorldArena scenes, Echo-RoboWorld achieves higher aesthetic quality (AQ) and lower FID and FVD than open baselines conditioned on text and an initial frame. In ERWBench's motion-focused evaluation, it outperforms DreamDojo with an Overall score of 75.32 versus 58.79. To probe action following, we hold or reverse the commanded trajectory and generate counterfactual futures from the same initial frame. During continued world-action pretraining at a fixed update count, expanding Mixture-H from 10k to 982k distinct windows monotonically reduces held-out action loss from 0.02561 to 0.00781. In a RoboTwin fine-tuning pilot, replacing 20% of simulator head views raises clean Elo by +52 over simulator-only training, whereas larger quotas hurt clean performance despite gains under randomization. Together, these results point to a single world model as a data platform for both pretraining and task fine-tuning.",
      "upvotes": 39,
      "github_stars": 11,
      "github_repo": "https://github.com/WayneJin0918/Echo-RoboWorld",
      "project_page": "https://waynejin0918.github.io/echo-roboworld-page/",
      "comments": 2,
      "org": "The University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.18985",
      "arxiv_url": "https://arxiv.org/abs/2612.18985",
      "title_ja": "Echo-RoboWorld",
      "summary_ja": "行動条件付きビデオ生成モデルを用いて、ロボット学習用の高品質な合成データを作る基盤。"
    },
    {
      "id": "2612.16918",
      "title": "MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos",
      "abstract": "Vision-language-action (VLA) models are promising for general-purpose robotic manipulation, but their reliance on large-scale teleoperated trajectories limits scalability. We propose MiDiVLA, a framework for learning latent actions from unlabeled Internet videos through multi-scale decoupled dynamics modeling. The framework is motivated by two empirical observations: (1) action information is distributed across multiple quantization scales rather than confined to any individual scale, and (2) scale-specific constraints can reshape this distribution, and the coarsest scale is the only placement with no upstream path for action leakage, which yields the clearest localization. MiDiVLA therefore applies a degeneration constraint to concentrate temporally critical dynamics at the coarsest scale, where compression suppresses appearance-specific information while preserving action-relevant transitions. A temporal composition branch further promotes reusable transition dynamics over frame-specific artifacts. The resulting latent actions provide pseudo-labels for VLA pretraining on Internet videos, followed by adaptation with limited robot data. We evaluate MiDiVLA on LARY, SimplerEnv, and four real-world Franka manipulation tasks. MiDiVLA achieves competitive average representation quality on LARY, with particular strength on robot-centric splits. With EgoDex pretraining, it improves average success from 52.1\\% to 64.6\\% in SimplerEnv and from 38.7\\% to 61.7\\% on the Franka tasks.",
      "upvotes": 38,
      "github_stars": 29,
      "github_repo": "https://github.com/Weiyu0726/MiDiVLA",
      "project_page": "https://weiyu0726.github.io/midivla/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.16918",
      "arxiv_url": "https://arxiv.org/abs/2612.16918",
      "title_ja": "MiDiVLA",
      "summary_ja": "インターネット動画から複数のスケールで潜在的な動作情報を学習するVLAモデル。"
    },
    {
      "id": "2612.14377",
      "title": "MobileRUA: An Agent Framework for Household Mobile Manipulation",
      "abstract": "Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reachability in egocentric views, slow inference precludes high-frequency control, and local views lose room context. We present MobileRUA, a generalist robot-use agent (RUA) framework coupling spatial prompts, offline language priors, and two-tier primitives. MobileRUA projects single-arm reachability masks onto the head view for stance and arm choice, builds a truncated signed distance field (TSDF) map online via simultaneous localization and mapping (SLAM), and pairs goal-level and motion-level primitives to reduce queries while preserving low-level control. Without per-task training or routing, MobileRUA (GPT-6.2-sol) achieves a 0.5485 Q-score and 42.00% success rate on 100 BEHAVIOR-1K tasks, exceeding RoboHarness V2 (0.4572, 26.00%), and reaches a 70.5 five-dimension average on 37 RobotAgentBench tasks, surpassing Codex / Astra 6.2 (62.3).",
      "upvotes": 38,
      "github_stars": 56,
      "github_repo": "https://github.com/kaname-madoka18/MobileRUA",
      "project_page": "https://kaname-madoka18.github.io/mobilerua-page/",
      "comments": 2,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2612.14377",
      "arxiv_url": "https://arxiv.org/abs/2612.14377",
      "title_ja": "MobileRUA",
      "summary_ja": "家庭内での移動と両手操作を、空間情報の地図化と二段階の制御で実現するフレームワーク。"
    },
    {
      "id": "2612.13254",
      "title": "Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications",
      "abstract": "Coding agents are increasingly expected to build software from scratch, working from a natural language description of the program and making every design decision themselves. A benchmark in this setting should leave the design to the agent and use unit tests to check the correctness of the code. Existing benchmarks for code generation at the repository level include the module layout or the function signature and types in the input document, or check the correctness of a submission against a reference solution. We introduce Spec2Repo to evaluate the ability of language models to generate code for a software repository across 150 tasks in five programming languages from a behavioral specification and an empty workspace. The test suite contains a total of 16,597 test cases to verify the correctness of a submission through the declared public interface alone, checking requirements individually and across components. Grouping the test cases into the 1,962 capabilities in the dataset, we measure model performance on the benchmark using the functional completion rate (FCR), the fraction of capabilities that pass all test cases. A large-scale evaluation of six frontier language models on Spec2Repo tests each model under two agent scaffolds. The best-performing model is able to solve 73.2% of the capabilities in the dataset and resolves only 8.7% of the problems. Our results show that models miss only one or two behaviors of a capability at the hand-offs between components, where in most cases the code for the requirement exists in the submission but is wrong. Agents check the correctness of the generated code using unit tests written from the same reading of the specification as the implementation, so they stop once they pass the unit tests and not when the generated code is correct.",
      "upvotes": 38,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://openenvision.github.io/Spec2Repo",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.13254",
      "arxiv_url": "https://arxiv.org/abs/2612.13254",
      "title_ja": "Spec2Repo",
      "summary_ja": "自然言語の仕様書から設計・実装を自律的に行い、テストで正誤判定する評価指標。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "keytremor Reads MacBook Keystrokes From Motion Sensors With 91% Accuracy",
      "summary": "An open-source tool reads MacBook keystrokes from the accelerometer and gyroscope with no permission prompt, recovering up to 91.5% of characters. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/keytremor-reads-macbook-keystrokes-from-motion-sensors-with-91-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T15:16:58+09:00",
      "title_ja": "keytremor：MacBookのモーションセンサーから91%の精度で打鍵を読み取り",
      "summary_ja": "加速度計とジャイロスコープを利用し、権限なしで最大91.5%の文字を復元可能なオープンソースツール。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Freefall Brings Open-Source Voice Mac Control to Challenge OpenAI's Skydive",
      "summary": "Freefall is an MIT-licensed macOS voice and screen agent that mimics OpenAI Skydive but plugs into any model and your own API keys. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/freefall-brings-open-source-voice-mac-control-to-challenge-openai-s-skydive?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T13:05:28+09:00",
      "title_ja": "Freefall：OpenAI Skydiveに対抗するMac操作用オープンソース音声エージェント",
      "summary_ja": "MITライセンスで、任意のモデルや独自のAPIキーを使用してMacを音声と画面で操作できるエージェント。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Prompt2Fly Lets Drones Pick Up Objects From Plain English Commands",
      "summary": "A hierarchical system turns spoken drone commands into reactive behavior trees, letting a quadrotor pick up and fly arbitrary slung payloads with human oversight. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/prompt2fly-lets-drones-pick-up-objects-from-plain-english-commands?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T12:05:24+09:00",
      "title_ja": "Prompt2Fly：日常の英語命令でドローンに物体を回収させるシステム",
      "summary_ja": "音声命令を振る舞い木に変換し、人間の監視下でクアッドローターが任意の吊り下げ荷物を回収・運搬可能に。"
    },
    {
      "lab": "AlphaSignal",
      "title": "KRAFTON's Raon-1 mini Runs 262K Context on a Single 24 GB GPU",
      "summary": "KRAFTON released Raon-1 mini, a 30B Mixture-of-Experts model with 4.3B active parameters, Apache 2.0 licensed, built for Korean and agentic workflows. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/krafton-s-raon-1-mini-runs-262k-context-on-a-single-24-gb-gpu?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T11:05:13+09:00",
      "title_ja": "KRAFTONのRaon-1 mini：単一の24GB GPUで262Kコンテキストを実行",
      "summary_ja": "韓国語やエージェント業務向けに構築された、43億の有効パラメータを持つ30B MoEモデルを公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "DeepSeek's V4.1 Flash Ties the Best Open Model Using 85% Fewer Active Parameters",
      "summary": "DeepSeek's latest open-weights model jumps 12 points on the Artificial Analysis Coding Agent Index, matching Kimi K3.1 Pro at a fraction of the cost. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/deepseek-s-v4-1-flash-ties-the-best-open-model-using-85-fewer-active-parameters?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T10:15:37+09:00",
      "title_ja": "DeepSeek V4.1 Flash：85%少ない有効パラメータで最高峰のオープンモデルに匹敵",
      "summary_ja": "低コストながらコーディング指標で大幅にスコアを伸ばし、Kimi K3.1 Proと同等の性能を達成。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Infinitary Brings Parallel AI Agents to Your Desktop Without Terminal Sprawl",
      "summary": "Infinitary is an open-source desktop app that puts a lead AI agent in charge of a crew of parallel workers running on your own machine. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/infinitary-brings-parallel-ai-agents-to-your-desktop-without-terminal-sprawl?utm_source=rss&utm_medium=feed",
      "published": "2026-12-16T10:04:54+09:00",
      "title_ja": "Infinitary：ターミナルを介さずデスクトップで並行AIエージェントを稼働",
      "summary_ja": "ローカルマシン上の複数の並行ワーカーをリーダーエージェントが管理する、オープンソースのデスクトップアプリ。"
    },
    {
      "lab": "Google Research",
      "title": "Google Research 2026: Asking bold questions, accelerating breakthroughs",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/asking-bold-questions-accelerating-breakthroughs/",
      "published": "2026-12-16T05:59:02+09:00",
      "title_ja": "Google Research 2026：大胆な問いで突破口を加速させる",
      "summary_ja": "Google Researchによる、アルゴリズムと理論を用いた研究の加速とブレイクスルーへの取り組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Lyria 4: Evolving music generation into co-production",
      "summary": "",
      "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/",
      "published": "2026-12-16T03:01:30+09:00",
      "title_ja": "Lyria 4：音楽生成から共同制作への進化",
      "summary_ja": "音楽生成AIであるLyriaが、単なる生成ツールから共同制作ツールへと進化。"
    },
    {
      "lab": "Hugging Face",
      "title": "NVIDIA Kumo-Labs Tabular Language Prediction Model Brings Tabular In-Context Learning to LLMs",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model",
      "published": "2026-12-16T03:00:53+09:00",
      "title_ja": "NVIDIA Kumo-Labs 表形式言語予測モデル：LLMに表形式のインコンテキスト学習を導入",
      "summary_ja": "NVIDIAが、大規模言語モデルに表形式データのインコンテキスト学習能力をもたらす予測モデルを発表。"
    },
    {
      "lab": "OpenAI",
      "title": "The judgement bubble",
      "summary": "Hemanth Asirvatham and Elliott Mokski explore why the cost of taking advice leaves room for human judgement, even with superintelligent AI.",
      "url": "https://openai.com/index/the-judgement-bubble",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "判断力のバブル",
      "summary_ja": "超知能AIが存在する環境下でも、助言を受けるコストなどの観点から人間の判断が介在する余地がある理由を考察。"
    },
    {
      "lab": "OpenAI",
      "title": "Dynamic Weird Machine Programming",
      "summary": "OpenAI used GPT-6 Cyber and dynamic weird machine programming to assess an NGINX HTTP/2 vulnerability. Some flaws may be more reliably exploitable than previously thought.",
      "url": "https://openai.com/index/dynamic-weird-machine-programming",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "動的ウィアードマシンプログラミング",
      "summary_ja": "GPT-6 Cyberを用い、特定の脆弱性が従来考えられていたよりも確実に悪用可能であることを実証。"
    },
    {
      "lab": "Google DeepMind",
      "title": "How Gemini 4 is helping scientists accelerate their research",
      "summary": "",
      "url": "https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/",
      "published": "2026-12-16T02:53:30+09:00",
      "title_ja": "Gemini 4が科学者の研究加速をどのように支援しているか",
      "summary_ja": "Gemini 4を活用することで、科学者が研究を加速させるための具体的な支援方法を紹介。"
    },
    {
      "lab": "Hugging Face",
      "title": "Ash drives a real robot arm from an 8 GB Jetson, with skills learned in simulation",
      "summary": "",
      "url": "https://huggingface.co/blog/MultiverseComputingCAI/ash-on-a-real-robot-arm",
      "published": "2026-12-16T00:47:52+09:00",
      "title_ja": "Ash：シミュレーションで学んだスキルを用い、8GBのJetsonで実機ロボットアームを駆動",
      "summary_ja": "シミュレーション学習済みのスキルを活用し、メモリ制約のあるJetsonで本物のロボットアームを制御。"
    },
    {
      "lab": "Hugging Face",
      "title": "Building Robust and Domain-Adapted Tabular Foundation Models",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/rad-tfm",
      "published": "2026-12-16T00:13:08+09:00",
      "title_ja": "堅牢でドメイン適応型の表形式基盤モデルの構築",
      "summary_ja": "特定のドメインに適応し、堅牢性を備えた表形式データの基盤モデルを構築する手法の紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Gemini Decision 2: A frontier decision model",
      "summary": "",
      "url": "https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/",
      "published": "2026-12-15T18:55:26+09:00",
      "title_ja": "Gemini Decision 2：フロンティア意思決定モデル",
      "summary_ja": "最先端の意思決定能力を備えたGeminiシリーズの新しいモデルを発表。"
    },
    {
      "lab": "OpenAI",
      "title": "How Meesho lets AI clear low-risk pull requests",
      "summary": "Built with GPT‑6.1 Sol and the Codex SDK, Meesho’s code review system checks for proven bugs and flags higher-risk changes for human review.",
      "url": "https://openai.com/business/customer-stories/meesho-code-review-codex",
      "published": "2026-12-15T17:00:00+09:00",
      "title_ja": "MeeshoがAIで低リスクなプルリクエストを承認させる仕組み",
      "summary_ja": "GPT-6.1 Sol等を用い、既知のバグをチェックし高リスクな変更のみを人間に回すコードレビューシステム。"
    },
    {
      "lab": "OpenAI",
      "title": "AI use is accelerating. So is the gap between companies.",
      "summary": "Enterprise AI use more than doubled in 2026, and agents spread across industries. See how frontier firms work with AI and how to prepare for agentic enterprises in 2027.",
      "url": "https://openai.com/index/enterprise-ai-in-2027",
      "published": "2026-12-15T15:00:00+09:00",
      "title_ja": "加速するAI活用と、企業間格差の拡大",
      "summary_ja": "2026年に倍増した企業内AI活用と、先進企業の取り組みから2027年のエージェント導入への備えを解説。"
    },
    {
      "lab": "Hugging Face",
      "title": "Introducing Diffusers.js: local image, video and music generation in your browser",
      "summary": "",
      "url": "https://huggingface.co/blog/diffusersjs",
      "published": "2026-12-15T09:00:00+09:00",
      "title_ja": "Diffusers.jsの紹介：ブラウザ上でローカルな画像・動画・音楽生成を実現",
      "summary_ja": "ブラウザ内で完結するローカル実行型の画像、動画、および音楽生成を可能にするライブラリ。"
    },
    {
      "lab": "Hugging Face",
      "title": "Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB to 22 MB",
      "summary": "",
      "url": "https://huggingface.co/blog/phonon-small",
      "published": "2026-12-15T09:00:00+09:00",
      "title_ja": "Phononの小型化：12MBから22MBの3つのオープンソース音声合成モデルを公開",
      "summary_ja": "サイズを大幅に軽量化した、オープンソースのText-to-Speech（TTS）モデルの提供。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and NORAD bring more holiday magic to “NORAD Tracks Santa”",
      "summary": "Explore three holiday activities from OpenAI and NORAD in the Holiday Workshop. Dress up an elf, design your own toy, or put your own spin on a classic holiday story.",
      "url": "https://openai.com/index/norad-tracks-santa-2026",
      "published": "2026-12-15T05:00:00+09:00",
      "title_ja": "OpenAIとNORADによる「サンタ追跡」のホリデーマジック",
      "summary_ja": "エルフの着せ替えやストーリー作成など、AIを活用してNORADのサンタ追跡を彩る3つの活動を提供。"
    },
    {
      "lab": "OpenAI",
      "title": "Meet Skydive",
      "summary": "Skydive lets ChatGPT see and operate your Mac in real time. Give it typed or voice instructions and guide it while it works.",
      "url": "https://openai.com/index/meet-skydive",
      "published": "2026-12-15T03:00:00+09:00",
      "title_ja": "Skydiveの紹介",
      "summary_ja": "ChatGPTがMacの画面をリアルタイムで認識・操作できるようにし、文字や音声で指示を出せるツール。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "BAIR at CDC 2026",
      "summary": "The 65th IEEE Conference on Decision and Control (CDC) takes place December 15–18, 2026, at the Hilton Hawaiian Village in Honolulu, Hawaiʻi, preceded by workshops on December 14. Berkeley researchers are presenting 30 papers on topics including safe learning, predictive control, robotics, and multi-agent systems. Browse the day-by-day schedule below for papers with Berkeley-affiliated authors, along with workshop participation and session-chair roles listed in the official program. December 15–18, 2026 Honolulu, Hawaiʻi All times HST · UTC−10 30 Papers With Berkeley-affiliated authors 28 Sess",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/bair-at-cdc-2026/",
      "published": "2026-12-14T18:00:00+09:00",
      "title_ja": "CDC 2026におけるBAIRの研究成果",
      "summary_ja": "第65回制御・意思決定会議にて、バークレー校の研究者が安全な学習やロボティクス等に関する30本の論文を発表。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Scaling Laws for Rosetta Neurons: Universality, Superposition, and Specialization",
      "summary": "Figure 1. A neuron-level scaling law. We study how neuron populations scale using Rosetta Neurons ( Dravid*, Gandelsman* et al., 2023 ): “universal” MLP neurons that recur across different models. We identify these neurons separately within language and vision models, and observe that their population follows a sublinear power law in model size (total number of MLP neurons). This means they grow in absolute count but occupy a shrinking fraction of the total neuron population. We further observe a Neuron Polarization Effect : Rosetta Neurons become more selective with scale, consistent with inc",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/rosetta-neuron-scaling/",
      "published": "2026-12-14T17:00:00+09:00",
      "title_ja": "ロゼッタニューロンのスケーリング則：普遍性、重ね合わせ、そして専門化",
      "summary_ja": "異なるモデル間で共通する「ロゼッタニューロン」が、モデルの規模に応じて選択性を高める現象を解明。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Finite Difference Flow Optimization: RL Post-Training for Flow-Based Image Generators",
      "summary": "Epoch 0 Epoch 50 Results from before and after our human preference RL post-training. No CFG is used in either image. We set out to find a simple, grounded RL post-training method for diffusion image generators. We made a few observations about the structure of diffusion flows that lead to Finite Difference Flow Optimization (FDFO), a new online RL algorithm that reduces variance in the model updates by sampling paired trajectories and pulling the flow velocity in the direction of the more favorable image. In our experiments, FDFO converges faster, reaches higher rewards, and produces fewer ar",
      "url": "https://bair.berkeley.edu/blog/2026/12/13/fdfo/",
      "published": "2026-12-13T18:00:00+09:00",
      "title_ja": "有限差分フロー最適化：フローベース画像生成器のRL事後学習",
      "summary_ja": "ペアリングされた軌道をサンプリングし、望ましい方向へ流速を誘導する高速・高報酬な新しい強化学習アルゴリズム。"
    },
    {
      "lab": "Google Research",
      "title": "10 years: From a landmark paper to one million AI eye screenings",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
      "published": "2026-12-12T02:00:02+09:00",
      "title_ja": "10年：画期的な論文から100万件のAI眼科検診へ",
      "summary_ja": "ヘルスケア・バイオサイエンス分野において、AIを用いた眼科スクリーニングが100万件に達した成果。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Easing power grid congestion",
      "summary": "CANOS-PST and CANOS-Switch help grid operators relieve power grid congestion in milliseconds.",
      "url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
      "published": "2026-12-11T23:59:34+09:00",
      "title_ja": "電力網の混雑を緩和",
      "summary_ja": "CANOS-PSTおよびCANOS-Switchを用いて、ミリ秒単位で電力網の混雑を緩和する技術。"
    },
    {
      "lab": "Hugging Face",
      "title": "Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?",
      "summary": "",
      "url": "https://huggingface.co/blog/training-swarms-part-2",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "スウォーム、ソロ、掲示板、アーティファクトリー：群れに会話をさせる利点",
      "summary_ja": "複数のエージェント（群れ）が互いにコミュニケーションをとることの有効性と、その形態についての考察。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate, robust transcription for real-world audio",
      "summary": "",
      "url": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
      "published": "2026-12-11T02:06:40+09:00",
      "title_ja": "現実世界の音声に対する正確で堅牢な文字起こし",
      "summary_ja": "ノイズ等を含む現実世界の多様な音声データに対して、正確かつ安定した文字起こしを行う技術。"
    },
    {
      "lab": "Google DeepMind",
      "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
      "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "published": "2026-12-10T22:59:25+09:00",
      "title_ja": "AlphaFold Kinome：細胞内配線のマッピング",
      "summary_ja": "タンパク質の3D構造を用い、6つの種にわたって細胞がどのように信号を送るかをマッピングする技術。"
    },
    {
      "lab": "Apple ML",
      "title": "A Unified Framework for Probability Estimation of Data-Dependent Events",
      "summary": "We study the general problem of estimating D(G(S)), the probability that an unknown distribution D assigns to an event determined by a sample S of n i.i.d. draws from D through a known mapping G. The estimation algorithm knows G and S but does not have access to any additional samples from D. This formulation captures classical missing mass, the data-dependent targets of adaptive data analysis and post-selection inference, and the test error of a data-trained predictor, whose estimation was recently studied by Gastpar et al. (2024a,b). Within this framework we examine the two classical…",
      "url": "https://machinelearning.apple.com/research/unified-framework-probability-estimation",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "データ依存事象の確率推定のための統一フレームワーク",
      "summary_ja": "追加サンプルなしに、観測データから特定の事象の確率を推定するための一般的な数学的枠組みの研究。"
    }
  ]
};
