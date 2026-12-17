window.papersData = {
  "updated_at": "2026-12-17 10:27 JST",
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
    }
  ],
  "hf": [
    {
      "id": "2612.22573",
      "title": "360°-JEPA: Latent Prediction Is All You Need",
      "abstract": "Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone? On a sphere, 3D camera rotation neither occludes surfaces nor depends on scene depth: every viewing direction retains its physical identity while undergoing nonlinear deformation on the 2D equirectangular grid. Exploiting this exact ray correspondence, 360^circ-JEPA adapts unmodified visual encoders to unlabeled panoramas via a remarkably simple objective---predicting momentum-teacher representations along aligned physical rays, instantiated as either continuous embeddings or learned prototype distributions. One pass over 85k panoramas takes just 1.5 GPU-hours, leaves deployment inference cost unchanged, and more than doubles polar semantic retention while boosting depth accuracy by over 10 points on DINOv3-L. Disentangling target form from coordinate transport reveals that predicting already visible rays across rotated frames drives most of the gain by directly suppressing projection-induced feature drift. Without task priors or architectural customization, the same recipe improves rotated segmentation across 15 of 16 diverse pretrained backbones---and even upgrades task-distilled panoramic encoders---while scaling monotonically across six DINOv3 capacities from 21M to 6.7B parameters to reach 54.98 upright and 54.49 rotated mIoU, virtually closing the orientation gap. Finally, we introduce 360RepBench, evaluating frozen representations across 14 perception, geometric, and restoration tracks powered by our 30,000-pair PanoEnhance-10K dataset.",
      "upvotes": 224,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.22573",
      "arxiv_url": "https://arxiv.org/abs/2612.22573",
      "title_ja": "360°-JEPA: 潜在表現予測こそがすべて",
      "summary_ja": "360度パノラマの幾何学的特性を利用し、ラベルなしデータから物理的な光線に沿った潜在表現を予測するだけで視覚エンコーダを学習させる手法。"
    },
    {
      "id": "2612.18501",
      "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
      "abstract": "Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, including 41 open research problems. Each task establishes a research reference from the literature or verified results and uses a programmatic verifier to measure further progress. The benchmark is validated through domain-expert review, adversarial verifier testing, and trajectory audits. Using OpenPhysics-Bench, we evaluate 20 model-harness configurations across 1,200 autonomous research runs, with a six-hour budget per task. AI agents advance beyond established research references on 30 of the 41 open problems. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. Among them, agents establish optimal distances for seven quantum error-correcting code-table entries, rigorously prove the existence of periodic three-body orbits, and construct a configuration of five equal positive charges with more equilibrium points than conjectured by Maxwell.",
      "upvotes": 148,
      "github_stars": 10,
      "github_repo": "https://github.com/OpenRSI-Foundation/openphysics-bench",
      "project_page": "https://openrsi.foundation/openrsi-physics/#leaderboard",
      "comments": 2,
      "org": "OpenRSI-Physics",
      "url": "https://huggingface.co/papers/2612.18501",
      "arxiv_url": "https://arxiv.org/abs/2612.18501",
      "title_ja": "OpenPhysics-Bench: 物理学の最前線における自律型AI研究の測定",
      "summary_ja": "物理学の未解決問題41件を含む50のタスクで構成される、自律型AIエージェントの科学的研究能力をプログラム検証器で評価するベンチマーク。"
    },
    {
      "id": "2612.16318",
      "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
      "abstract": "We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general capabilities. We target healthcare workflows in which models must interpret evolving evidence, decide what to query, and act in the environment to deliver results. To support this setting, we use a multi-stage pipeline that progressively moves from knowledge acquisition to clinical decision execution: (1) pretraining on mixed medical and general corpora for a broad knowledge foundation, including a curated 2.4T-token medical corpus, (2) midtraining connects clinical evidence, diagnostic reasoning, and agent interaction through diagnostic paths, case reports, and tool-use trajectories, and (3) post-training turns medical reasoning, behavior alignment, and long-horizon interaction into verifiable tasks. LingSante-3.1-flash thus learns evidence-grounded judgment and state-dependent action rather than isolated capabilities. We then integrate capabilities from specialized reinforcement learning into a single model using multi-teacher on-policy distillation (MOPD), addressing both imbalances across tasks and conflicts in teacher supervision, and introduce exploratory MOPD (E-MOPD) to preserve valid student solutions that differ from teacher-preferred formulations. Across extensive evaluations, LingSante-3.1-flash shows strong performance on complex reasoning and agentic tasks in both medical and general domains. Model weights are available at https://huggingface.co/inclusionAI/LingSante-3.1-flash.",
      "upvotes": 118,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 7,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.16318",
      "arxiv_url": "https://arxiv.org/abs/2612.16318",
      "title_ja": "LingSante-3.1-flash: 医療インテリジェンスの最前線を押し広げる",
      "summary_ja": "560Bの総パラメータを持つMoEモデルで、膨大な医療コーパスの学習により一般的な能力を維持しつつ高度な臨床意思決定と推論を実現する。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 110,
      "github_stars": 269,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 4,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3Dコーディング: 基盤、表現、手法、ベンチマーク、および応用",
      "summary_ja": "3Dコンテンツを単なる点群やメッシュではなく、編集やシミュレーションが可能な実行プログラムとして表現する「3Dコーディング」の統一的な体系を提示。"
    },
    {
      "id": "2612.20313",
      "title": "NexTron: Next-Generation Training Engine for Frontier Models",
      "abstract": "The cost of advancing frontier intelligence depends as much on software as on hardware. We present NexTron, Physion Labs' GPU-agnostic training engine, which introduces a new paradigm for model training by breaking the traditional dependence of model scale and training efficiency on GPU memory capacity through a RAM-centric architecture: persistent model states reside in host RAM, while GPU high-bandwidth memory (HBM) holds only the working set of computation. This separation enables larger batches, less recomputation, and longer contexts, while the runtime overlaps data movement and state updates with GPU execution. Across 14 open dense and Mixture-of-Experts (MoE) models spanning 4B to 2.8T parameters on 8 to 224 NVIDIA H100 GPUs, NexTron achieves up to 54.9% Model FLOPs Utilization (MFU) in BF16, scales MoE pre-training to 224 GPUs at 97.5% of linear throughput, and enables full-parameter training of the 2.8T-parameter Kimi-K3.1-Pro at a million-token context length. On the same models, NexTron achieves 1.13--6.6times the per-GPU throughput of NVIDIA's fastest published Megatron Bridge runs, including one using FP8 matrix multiplications, and 3.35--21.4times that of Megatron Core and DeepSpeed ZeRO-3. On eight AMD Instinct MI325X GPUs, the same engine achieves 45.6% MFU, up to 4.44times the throughput of ROCm + Megatron, and 1.22--1.67times its own throughput on eight NVIDIA H200 GPUs. In online reinforcement learning, NexTron achieves 1.3--3.3times the GRPO iteration throughput of veRL and Miles on Qwen3.8-27B using the same 16 GPUs, with GRPO and vLLM rollouts demonstrated across eight models on up to 96 GPUs. Within the same hardware budget, NexTron enables the training of far larger models while extracting substantially more computational performance from existing GPUs.",
      "upvotes": 99,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://physionlabs.ai/nexcloud",
      "comments": 2,
      "org": "Physion Labs Corporation",
      "url": "https://huggingface.co/papers/2612.20313",
      "arxiv_url": "https://arxiv.org/abs/2612.20313",
      "title_ja": "NexTron: 次世代フロンティアモデル訓練エンジン",
      "summary_ja": "モデルの状態をホストRAMに保持し計算時のみGPU HBMを使用するRAM中心アーキテクチャにより、GPUメモリ制限を超えた大規模学習を可能にするエンジン。"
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
      "title_ja": "PyRUA-Coder 1.0: リアルタイムなオープンワールド・ロボット使用エージェントに向けて",
      "summary_ja": "アクションをテキストではなく実行可能コードで表現し、行レベルの注釈を付与することで、推論の冗長さを排除しリアルタイムな汎用操作を実現する手法。"
    },
    {
      "id": "2612.22396",
      "title": "HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds",
      "abstract": "Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video models, namely HiDream-O1-Video and HiDream-A1, as complementary paths toward this objective. HiDream-O1-Video develops learned event coherence through multi-level causal binding at the levels of structure, distribution, and preference: event orchestration, native text--video--audio generation under synchronized audiovisual supervision, and diffusion reinforcement learning with multimodal rewards. It supports content-adaptive 5--20-second generation at 1080p and ranks first on the VBench leaderboard with a Total Score of 89.74. In Artificial Analysis's Image-to-Video arena, HiDream-O1-Video-1.1 ranks fourth without audio (1131 Elo) and ninth with audio (1129 Elo). HiDream-A1 extends the same objective to agentic, programmable, and interactive worlds. A coding agent constructs executable environments, and modify entity states, physical parameters, and behavior rules. Successive interventions update a persistent world state. Semantic rollouts guide video diffusion, while entity-grounded World Memory supports visual continuity. We specifically construct a new API World Bench to evaluate physical consistency, causal response, and counterfactual behavior in video generation across 38 task families and 1,064 episodes.",
      "upvotes": 97,
      "github_stars": 202,
      "github_repo": "https://github.com/HiDream-ai/API-World",
      "project_page": "",
      "comments": 2,
      "org": "HiDream.ai",
      "url": "https://huggingface.co/papers/2612.22396",
      "arxiv_url": "https://arxiv.org/abs/2612.22396",
      "title_ja": "HiDream Video: ネイティブ生成からエージェント、プログラム可能、インタラクティブな世界への物理的・因果的知能の進化",
      "summary_ja": "因果関係の学習と音画同期生成、強化学習を通じて、物理的な一貫性と高い映像品質を両立した1080pのビデオ生成モデル群を提案。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 97,
      "github_stars": 23,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 2,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor: インスタンス中心の生成型ビデオレンダリングのスケーリング",
      "summary_ja": "各オブジェクトに永続的な空間アンカーを割り当てることで、視点変更や物体の動きに対しても外見の矛盾がない一貫したビデオ生成を実現するフレームワーク。"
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
      "title_ja": "大規模基盤モデルにおける潜在的知識の理解と活用",
      "summary_ja": "モデルが学習済みでありながら特定の条件下で正しく表現・利用できない「潜在的知識」を定義し、その形成過程や組織化、活用方法を体系的に分析。"
    },
    {
      "id": "2612.15631",
      "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
      "abstract": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and phrases. Multimodal models typically compress visual and acoustic signals into latent representations and then learn to align them with language. To bridge this semantic gap in different representations, we propose executable code as a shared representation. Its elements specify what to render and expose the parameters that control the result. Building on this insight, we introduce Qwen-SVG, which unifies vision, language, and audio generation in a single code generation problem. CodeLanguage represents multilingual text as typeset characters or calligraphic outlines. CodeImage describes objects with paths and gradients, and CodeVideo specifies how those objects move. To bring speech, sound effects, and music into the same code document, we introduce CodeAudio, a compact representation based on the modified discrete cosine transform. A JavaScript renderer synthesizes the waveform from quantized cosine coefficients, adjustable gains, and band energies stored in the code. Across nine tasks, we demonstrate how a common code-generation formulation supports unified multimodal generation. The homepage link is https://github.com/QwenLM/Qwen-SVG",
      "upvotes": 91,
      "github_stars": 3420,
      "github_repo": "https://github.com/QwenLM/Qwen-SVG",
      "project_page": "https://qwen.ai/blog?id=qwen-svg&show-html=home",
      "comments": 6,
      "org": "Qwen",
      "url": "https://huggingface.co/papers/2612.15631",
      "arxiv_url": "https://arxiv.org/abs/2612.15631",
      "title_ja": "Qwen-SVG: 実行可能コード表現による画像・言語・音声の統合生成",
      "summary_ja": "画像、言語、音声を共通の「実行可能コード」として表現・生成することで、異なるモダリティ間の意味的ギャップを埋め、パラメータ制御を可能にする手法。"
    },
    {
      "id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "abstract": "Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model weights. Instead, we investigate whether coding agents can distill this experience into explicit task skills, which another agent can adapt to a different robot without new data or retraining. To validate this possibility, we introduce OpenSauce, a framework and sharing platform that separates platform-agnostic task skills from platform-bound environment MCPs (interfaces that tell the agent how to operate each platform). We evaluate OpenSauce on sim-to-sim, sim-to-real, and real-to-real transfer across eight simulation platforms and two real robot embodiments. Relative to developing from scratch, skills reduce adaptation time by 33.5-46.5% and token use by 29.8-47.7%, and raise mean test success from 41.1% to 93.3% in sim-to-sim, from 30.0% to 89.4% in sim-to-real, and from 30.0% to 94.4% in real-to-real transfer. Compared with representative vision-language-action and world action models, OpenSauce transfers better across platforms (100% vs. at most 61.3% mean success) and generalizes better under scene perturbations (83.3% vs. at most 70.7%), without demonstrations or GPU training and at over 100x lower adaptation cost (0.88 vs. 192). Moreover, a low-cost open-weight model can adapt a distilled skill at 73.9% lower cost while largely maintaining test success. We also observe that choices familiar from model training, such as when to stop, joint learning across tasks, and example order, affect cost and transfer in distillation. These results suggest that explicit skills are a promising complement to model weights. We release OpenSauce as an open-source robot skill platform and encourage the community to explore this shift from weights to skills.",
      "upvotes": 77,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://robot-opensauce.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.17072",
      "arxiv_url": "https://arxiv.org/abs/2612.17072",
      "title_ja": "My Robot to Yours: ローカルな経験を転送可能なロボットスキルへ変換する",
      "summary_ja": "コーディングエージェントを用いてロボット操作経験を明示的なスキルに蒸留し、新たなデータ学習なしで異なる機体や環境へタスクを適応させるフレームワーク。"
    },
    {
      "id": "2612.19038",
      "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
      "abstract": "Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding, enabling strong performance across various vision tasks. However, most existing MLLMs remain fundamentally 2D-centric. These paradigms are insufficient for spatial intelligence systems that must interact with the physical world, where instructions should relate to objects in 3D. We present ArcheOne-3D, a 3D-native MLLM that extends the MLLM paradigm from 2D image-language understanding to instruction-guided 3D object grounding. Given an image and a natural-language instruction, ArcheOne-3D identifies the objects referred to by the instruction and directly outputs structured 3D bounding boxes. Moreover, it can interpret depth input to further enhance spatial perception. To support this capability, we introduce four natural language instruction-based 3D grounding tasks alongside conventional tasks using labels and 2D prompts, covering semantic reasoning and spatial understanding. We build a large-scale dataset spanning these tasks, containing 858K images and depth maps, 4.69M 3D boxes, and 8.50M instruction-response pairs, with an average of 5.47 boxes per image. Extensive experiments across seven instruction types and four grounding benchmarks show that ArcheOne-3D outperforms specialist monocular 3D grounding models and spatial understanding models, demonstrating strong instruction understanding and spatial localization capabilities. Notably, VLA models built on ArcheOne-3D improve the success rate on RoboTwin2.0 by 4.2%, highlighting its potential for downstream task transformation. The code is available at https://github.com/ArcheOne-AI/ArcheOne-3D.",
      "upvotes": 71,
      "github_stars": 76,
      "github_repo": "https://github.com/ArcheOne-AI/ArcheOne-3D",
      "project_page": "https://archeone-ai.github.io/ArcheOne-3D/",
      "comments": 2,
      "org": "ArcheOne-AI",
      "url": "https://huggingface.co/papers/2612.19038",
      "arxiv_url": "https://arxiv.org/abs/2612.19038",
      "title_ja": "ArcheOne-3D: 野生下におけるあらゆる3Dオブジェクトのグラウンディング",
      "summary_ja": "画像と自然言語の指示から、3D空間上の対象物を直接特定して出力することができる、3Dネイティブなマルチモーダル大規模言語モデル。"
    },
    {
      "id": "2612.22951",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "abstract": "We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Video models generate realistic detail but keep no explicit world state to preserve such changes, whereas coding agents can build and update explicit worlds but cannot practically model every surface and motion in real time. Combining the two requires an interface that agents can construct fast enough to stay ahead of the user and video models can learn from, yet existing proxies such as coarse meshes are slow to build online and costly to pair with real videos for training. Our key insight is that agents only need to specify object-level spatial intent, leaving detailed geometry, appearance, and motion to video priors. Based on this insight, we propose JiT-World, an agentic world model that connects coding agents and a streaming video model through 2D boxes. Agents build 3D boxes and programs for NPCs on demand, and a world engine executes them and projects the boxes into 2D under the user's camera. The video model generates each clip from these 2D boxes together with past clips retrieved by camera pose. Because 2D boxes can be tracked from in-the-wild videos, the video model learns this without expensive 3D annotations or scene reconstruction. Experiments show that JiT-World brings on-demand world construction, persistent user and NPC interaction, and out-of-sight dynamics into one continuously explorable world, which neither video models nor coding agents achieve alone. By delegating world construction and behavior to coding agents and visual realization to video models, JiT-World can directly benefit from future progress in both, with stronger agents building richer and more interactive worlds and stronger video models rendering them more realistically.",
      "upvotes": 64,
      "github_stars": 69,
      "github_repo": "https://github.com/TencentARC/JiT-World",
      "project_page": "https://volcverse.github.io/JiT-World/",
      "comments": 3,
      "org": "ARC Lab, Tencent",
      "url": "https://huggingface.co/papers/2612.22951",
      "arxiv_url": "https://arxiv.org/abs/2612.22951",
      "title_ja": "Just-in-Time Worlds: ユーザーの移動に合わせて成長するエージェント型世界モデル",
      "summary_ja": "ビデオ生成とコード生成を組み合わせ、ユーザーの移動や相互作用に応じて動的に3D空間の状態と外観をリアルタイムに拡張・更新し続けるシステム。"
    },
    {
      "id": "2612.18627",
      "title": "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces",
      "abstract": "Robot-use agents (RUAs) built on large proprietary vision-language models (VLMs) generalize beyond specialist visuomotor policies, yet remain too slow for real-time control due to remote APIs, verbose chain-of-thought (CoT) code, and growing visual histories. Compact open-weight VLMs run far faster but lag sharply on manipulation, while direct training over unconstrained coding obscures what drives generalist control. We study the action-and-feedback layer between a VLM and robot hardware, termed the Agent-Robot Interface (ARI), and uncover a bias-variance trade-off. Missing primitives or closed-loop feedback cause approximation bias, whereas redundant APIs and unconstrained coding inflate finite-data learning variance. Balancing both reveals an inverted-U effect of ARIs favoring a Minimal-Complete ARI (Min ARI) regime near expressivity saturation. Within this regime, manipulation reduces to core primitives governed by semantic-spatial grounding, 3D relative motion, and closed-loop self-correction, enabling zero-shot transfer to unseen benchmarks and physical robots. Guided by these findings, we introduce Lento 1.0, an open-weight RUA built on Qwen3.8-27B at a concrete Min ARI via pure-simulation closed-loop SFT on 6.6k trajectories without RL or real-robot data. Lento internalizes all three capabilities without explicit CoT over compact structured inputs and outputs. At runtime, RUAInfer combines cloud and cloud-edge acceleration to cut turn-to-turn latency. Across eight simulation benchmarks spanning four seen and six unseen splits, six general multimodal benchmarks, and three physical robots covering cluttered manipulation, disturbance recovery, and unseen tasks such as Sudoku, Lento outperforms open-weight RUAs and approaches GPT-6 Astra while preserving general knowledge, achieving 0.89s network-excluded real-world end-to-end latency, over 10x faster than GPT-6 Astra.",
      "upvotes": 58,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://lento-1.github.io",
      "comments": 2,
      "org": "RLinf",
      "url": "https://huggingface.co/papers/2612.18627",
      "arxiv_url": "https://arxiv.org/abs/2612.18627",
      "title_ja": "Lento 1.0: 最小完全インターフェースによるリアルタイム汎用ロボットエージェントの解放",
      "summary_ja": "エージェントとロボットのインターフェースを最適化し、バイアスと分散のトレードオフを調整することで、オープンモデルでのリアルタイムな汎用操作を実現。"
    },
    {
      "id": "2612.21487",
      "title": "Thanks for Failing: Better Test-Time Search from Wrong Attempts",
      "abstract": "Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines. They not only improve inference-time accuracy but also support rejection sampling and search- or verifier-guided trajectory generation for reinforcement learning. For rollout generation, TTS methods often comprise two primitives: independent sampling from a shared context, and sequential sampling conditioned on previous attempts. Recent work finds that independent sampling often outperforms sequential sampling, yet we observe that these two primitives have competing strengths. Independent sampling explores more diverse solutions, but cannot leverage prior failures. Sequential revision depends on prior failures, but becomes less diverse and is often trapped by failed reasoning. We systematically study four methods to combine the predictions of independent and sequential sampling strategies. We propose Failure Logit Extrapolation (FLEx), a simple, training-free, contrastive decoding algorithm that extrapolates the difference between token-level logits generated independently and sequentially. Across six math, coding, and instruction-following benchmarks, and eight models ranging from 4B to 235B parameters, FLEx improves solve@8 over independent sampling by 3.3pp and 11.5pp over sequential sampling on average. On the four mathematics benchmarks, it also increases answer diversity, measured by the fraction of unique answers, by 5.9pp; on problems that all three methods fail to solve, this diversity advantage grows to 7.3pp. Its gains consistently increase as more failed attempts are retained in its context and as more sampling budget is provided. Finally, FLEx directly benefits post-training pipelines. When used for rejection sampling, FLEx-collected trajectories result in higher downstream accuracy than independently sampled trajectories. Project page: https://zwcolin.github.io/flex/",
      "upvotes": 57,
      "github_stars": 14,
      "github_repo": "https://github.com/facebookresearch/flex",
      "project_page": "https://zwcolin.github.io/flex/",
      "comments": 6,
      "org": "Meta",
      "url": "https://huggingface.co/papers/2612.21487",
      "arxiv_url": "https://arxiv.org/abs/2612.21487",
      "title_ja": "Thanks for Failing: 失敗した試行からのより良い推論時探索",
      "summary_ja": "独立した並列サンプリングと、過去の失敗を修正する順次サンプリングを組み合わせ、推論時の探索効率とLLMの精度を向上させる手法。"
    },
    {
      "id": "2612.21728",
      "title": "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models",
      "abstract": "World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation. Yet reconstructing scene appearance does not explicitly constrain the relative 3D positions of the gripper, the object, and the placement target. A depth error of just a few centimeters can lead to a missed grasp or a misplaced object. Geometry can provide complementary supervision, but studying it through estimated targets can conflate the effect of supervision with reconstruction errors. We build on high-quality geometric supervision to study its contribution to policy learning while limiting the influence of estimation errors. In simulation, we construct these targets from ground-truth depth. Our method, AuxGeoWAM, adds an auxiliary geometry diffusion transformer that denoises current and future XYZ point maps conditioned on the backbone's visual features. Fixed asymmetric attention allows geometry to read visual features but prevents the policy from reading geometry tokens throughout training. Geometric gradients thereby supervise the backbone without creating a forward dependency on the auxiliary branch. Removing the branch at inference preserves the original inputs and inference architecture, avoiding additional requirements for accurate geometric observations at deployment. AuxGeoWAM achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0. On LIBERO-Plus, the LIBERO-trained policy outperforms Fast-WAM-Joint by 6.35 percentage points without adaptation. With Clean-only training on RoboTwin, the gains over the same baseline are 6.80 points on Random and 6.46 on Clean. Across four real-world pick-and-place tasks, AuxGeoWAM achieves 75.0% success, 22.5 percentage points above the strongest evaluated baseline. Ablations compare ground-truth XYZ and teacher features under head-only and three-view supervision.",
      "upvotes": 48,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.21728",
      "arxiv_url": "https://arxiv.org/abs/2612.21728",
      "title_ja": "AuxGeoWAM: 世界行動モデルのための補助幾何デノイジング",
      "summary_ja": "ロボット操作の学習において、高品質な幾何学的教師データを用いて3D位置関係の教師を補助的に与えることで、把持や配置の精度を向上させる手法。"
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
      "title_ja": "制御不能なパートナーのタイミング変化におけるロボットポリシーのベンチマークと改善",
      "summary_ja": "人間などの共同作業者の動作タイミングが変化した際、既存のロボット学習モデルの成功率が急落することを指摘し、その頑健性を評価・改善するためのベンチマーク。"
    },
    {
      "id": "2612.17346",
      "title": "Code as Pixels: Language Model Programs for Better Image Diffusion",
      "abstract": "Traditional computer graphics separates building a scene's layout and geometry from rendering it into pixels. By contrast, diffusion and flow-matching models dominate image generation and editing, yet struggle with text, layout, and structure. Natural language prompts cannot specify exact glyphs, counts, or spatial coordinates. Prior work steers generation in latent space via inversion, velocity editing, or attention manipulation, yet entangled latent representations remain hard to control. We argue that precise control belongs instead in explicit pixel space, and introduce Code as Pixels, a training-free framework that guides image diffusion with language model programs. At an intermediate step, we decode the one-step clean latent estimate for a coding agent to inspect and edit pixels, then re-encode and denoise only the modified region. In single-round text-to-image generation, Code as Pixels sets open-source state of the art on six of seven benchmarks, surpassing Qwen-Image and Nano-Banana-Pro overall. Within three refinement rounds, it enables frozen text-to-image models to perform single-turn and drift-free multi-turn editing without fine-tuning, surpassing Nano-Banana-2 and GPT-Image-2. Scaling test-time compute further lifts frozen MiniMax-H3-Image past proprietary Nano-Banana-3. Code as Pixels thus pairs deterministic code for precise control with diffusion for realistic generation and editing.",
      "upvotes": 44,
      "github_stars": 314,
      "github_repo": "https://github.com/Hongyang-Du/code_as_pixels",
      "project_page": "https://hongyang-du.github.io/code_as_pixels/",
      "comments": 3,
      "org": "USC Physical Superintelligence (PSI) Lab",
      "url": "https://huggingface.co/papers/2612.17346",
      "arxiv_url": "https://arxiv.org/abs/2612.17346",
      "title_ja": "Code as Pixels: 画像拡散モデル向上のための言語モデルプログラム",
      "summary_ja": "言語モデルが生成したコードを用いてピクセル空間上で直接制御を行うことで、従来の拡散モデルが苦手とした文字やレイアウトの正確な生成を実現する手法。"
    },
    {
      "id": "2612.11004",
      "title": "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue",
      "abstract": "Natural human-AI interaction in real-world settings is inherently audio-visual and full-duplex: whether speaking or silent, an assistant must continuously integrate incoming audio and visual streams to determine when to change its behavior and when to preserve it. However, existing benchmarks capture only partial interaction dynamics and lack a unified evaluation of both behavioral change and preservation across assistant states and cue modalities. To address this gap, we introduce AV-DuplexBench, a unified benchmark for full-duplex audio-visual interaction. AV-DuplexBench organizes interactions along three orthogonal dimensions: assistant state (speaking vs. silent), cue modality (audio vs. visual), and expected behavior (change vs. preserve), forming a 2x2x2 taxonomy. These eight combinations are further instantiated into nine interaction tasks across 845 curated audio-video clips. Across these tasks, our benchmark employs task-specific metrics to evaluate whether an assistant appropriately changes or preserves its behavior, and aggregates paired change-and-preservation performance via harmonic means into an overall interaction score. Comprehensive evaluations of existing real-time audio-visual interaction systems reveal substantial performance gaps: current models struggle to ground interaction decisions in continuous visual streams, especially while they are speaking, and fail to balance timely behavior change with robust behavior preservation. We hope AV-DuplexBench facilitates the development of more natural and capable full-duplex audio-visual interaction assistants.",
      "upvotes": 41,
      "github_stars": 14,
      "github_repo": "https://github.com/SeerRay-Lab/AV-DuplexBench",
      "project_page": "https://seerray-lab.github.io/AV-DuplexBench/",
      "comments": 2,
      "org": "Xiaomi Research",
      "url": "https://huggingface.co/papers/2612.11004",
      "arxiv_url": "https://arxiv.org/abs/2612.11004",
      "title_ja": "AV-DuplexBench: 全二重方式の音声・視覚対話におけるインタラクション動態の評価",
      "summary_ja": "音声と視覚の情報を統合し、話し中や沈黙中を問わず常に周囲に反応すべきかを判断するAIの「全二重」対話能力を測定するための統一ベンチマーク。"
    },
    {
      "id": "2612.19433",
      "title": "OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems",
      "abstract": "Practical optical character recognition (OCR) should return both the text in an image and its location accurately and efficiently across scenes, documents, and languages. General vision-language models (VLMs) can hallucinate text, struggle with text localization, and are difficult to deploy on edge devices. Dedicated OCR systems such as the first-generation OpenOCR read text more efficiently but remain limited by their model capabilities. General OCR should support multiple recognition paradigms, cover more languages, and maintain high accuracy and fast inference. Achieving these goals requires scalable data construction and efficient task-specific models to advance together. We develop OpenOCRv2, which combines advances in text detection and recognition with a large-scale automated data engine based on heterogeneous model predictions. The data engine aligns the predictions of three heterogeneous annotators at the text-instance level, selects consensus transcriptions while retaining valid text regions, and turns 12M+ diverse images into 60M+ recognition crops and 8M+ detection images. Adding existing open-source data brings the totals to 9M+ detection images and 90M+ recognition crops. OpenOCRv2 pairs a compact 9M-parameter low-rank contour detector with a 37M-parameter autoregressive (AR) recognizer or a 22M-parameter connectionist temporal classification (CTC) recognizer, both based on a strong visual encoder. We compare OpenOCRv2 with eight dedicated OCR systems and seven VLMs on 35 tasks covering end-to-end text spotting, multilingual text reading, short-text and full-page OCR, text grounding, and counting. The AR pipeline ranks among the top three on 29 tasks in the dedicated OCR comparison. With fewer than 50M parameters per pipeline, OpenOCRv2 achieves state-of-the-art general OCR performance while maintaining inference speed comparable to leading systems.",
      "upvotes": 41,
      "github_stars": 20,
      "github_repo": "https://github.com/YesianRohn/OpenOCRv2",
      "project_page": "https://huggingface.co/Yesianrohn/OpenOCRv2",
      "comments": 5,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.19433",
      "arxiv_url": "https://arxiv.org/abs/2612.19433",
      "title_ja": "OpenOCRv2 技術レポート: オープンソース汎用OCRシステムの2.0時代へ",
      "summary_ja": "多様な言語や文書に対し、高精度かつ効率的なテキスト認識と位置特定を可能にする、スケーラブルなデータ構築とタスク特化型モデルを組み合わせたOCRシステム。"
    },
    {
      "id": "2612.18082",
      "title": "CAMEL Framework: A Comprehensive Framework for Scaling Agent Systems and Applications",
      "abstract": "While research on multi-agent systems has shown their potential to handle increasingly complex tasks, we aim to provide a research infrastructure for finding the scaling laws of agents, which we hypothesize emerge from scaling the number of agents, environments, and evolution. Guided by this, we propose CAMEL, a multi-agent framework built on four core principles: evolvability, scalability, statefulness, and code-as-prompt. It provides a suite of plug-and-play modular components, with interfaces designed for both autonomous coding agents and human developers. We empirically evaluate the framework on 30+ benchmarks and applications across several domains, demonstrating its generality and effectiveness. CAMEL is open-sourced under the Apache-2.0 license and has received over 18,000 stars and 2,200 forks.",
      "upvotes": 39,
      "github_stars": 18128,
      "github_repo": "https://github.com/camel-ai/camel",
      "project_page": "https://www.camel-ai.org/",
      "comments": 3,
      "org": "CAMEL-AI.org",
      "url": "https://huggingface.co/papers/2612.18082",
      "arxiv_url": "https://arxiv.org/abs/2612.18082",
      "title_ja": "CAMEL Framework: エージェントシステムと応用をスケーリングするための包括的フレームワーク",
      "summary_ja": "マルチエージェント、環境、進化のスケーリング則を探求するため、モジュール化された構成要素を備えたエージェント開発・研究用インフラ。"
    },
    {
      "id": "2612.18985",
      "title": "Action-Conditioned Video World Model as a Generalist Robotic Data Platform",
      "abstract": "A realistic robot video does not tell a learner which actions were commanded or whether task success was verified. We build Echo-RoboWorld, a robotic data platform that adapts an action-conditioned video world model to head-camera views and projects synchronized end-effector targets into each view to guide both arms. Each audited H-pack pairs the complete generated clip with its original commanded actions and source provenance, without assigning a task success label. On shared WorldArena scenes, Echo-RoboWorld achieves higher aesthetic quality (AQ) and lower FID and FVD than open baselines conditioned on text and an initial frame. In ERWBench's motion-focused evaluation, it outperforms DreamDojo with an Overall score of 75.32 versus 58.79. To probe action following, we hold or reverse the commanded trajectory and generate counterfactual futures from the same initial frame. During continued world-action pretraining at a fixed update count, expanding Mixture-H from 10k to 982k distinct windows monotonically reduces held-out action loss from 0.02561 to 0.00781. In a RoboTwin fine-tuning pilot, replacing 20% of simulator head views raises clean Elo by +52 over simulator-only training, whereas larger quotas hurt clean performance despite gains under randomization. Together, these results point to a single world model as a data platform for both pretraining and task fine-tuning.",
      "upvotes": 39,
      "github_stars": 17,
      "github_repo": "https://github.com/WayneJin0918/Echo-RoboWorld",
      "project_page": "https://waynejin0918.github.io/echo-roboworld-page/",
      "comments": 2,
      "org": "The University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.18985",
      "arxiv_url": "https://arxiv.org/abs/2612.18985",
      "title_ja": "行動条件付きビデオ世界モデルを汎用ロボットデータプラットフォームとして活用する",
      "summary_ja": "指示された行動に応じた高画質なロボット視点映像を生成し、行動ターゲットを同期投影することで、学習に有用な注釈付きデータを生成するプラットフォーム。"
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
      "title_ja": "MiDiVLA: インターネット動画からのマルチスケール分離潜在アクションによるVLAモデルの事前学習",
      "summary_ja": "ラベルなしのネット動画から、複数の時間・空間スケールで潜在的な行動情報を抽出・学習することで、大規模な遠隔操作データに頼らず操作能力を向上させる手法。"
    },
    {
      "id": "2612.14377",
      "title": "MobileRUA: An Agent Framework for Household Mobile Manipulation",
      "abstract": "Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reachability in egocentric views, slow inference precludes high-frequency control, and local views lose room context. We present MobileRUA, a generalist robot-use agent (RUA) framework coupling spatial prompts, offline language priors, and two-tier primitives. MobileRUA projects single-arm reachability masks onto the head view for stance and arm choice, builds a truncated signed distance field (TSDF) map online via simultaneous localization and mapping (SLAM), and pairs goal-level and motion-level primitives to reduce queries while preserving low-level control. Without per-task training or routing, MobileRUA (GPT-6.2-sol) achieves a 0.5485 Q-score and 42.00% success rate on 100 BEHAVIOR-1K tasks, exceeding RoboHarness V2 (0.4572, 26.00%), and reaches a 70.5 five-dimension average on 37 RobotAgentBench tasks, surpassing Codex / Astra 6.2 (62.3).",
      "upvotes": 38,
      "github_stars": 57,
      "github_repo": "https://github.com/kaname-madoka18/MobileRUA",
      "project_page": "https://kaname-madoka18.github.io/mobilerua-page/",
      "comments": 2,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2612.14377",
      "arxiv_url": "https://arxiv.org/abs/2612.14377",
      "title_ja": "MobileRUA: 家庭内モバイル操作のためのエージェントフレームワーク",
      "summary_ja": "空間プロンプト、言語的先験知識、二層の基本動作を組み合わせることで、家庭内での部屋移動を伴う探索と両腕操作を効率的に実行するフレームワーク。"
    },
    {
      "id": "2612.15230",
      "title": "Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement",
      "abstract": "A search agent's open-web capabilities depend not only on model weights but also on its harness, motivating test-time Harness Recursive Self-Improvement (Harness RSI). However, applying existing methods to open-web search presents challenges in verification, attribution, and editing: silent retrieval failures and noisy judge scores undermine verification, coupled layers without a causal ordering complicate failure attribution, and long, noisy execution trajectories make edit effects difficult to predict. We introduce SearchEvo, comprising two components: (1) a seven-layer decomposition that separates three Locked Evaluation Layers (sandbox, zero-cache gateway, and judge) from four causally ordered Evolvable Execution Layers (retrieval tools, evidence memory, loop control, and research planning); and (2) an evolution loop restricted to practice tasks that performs bottom-up diagnosis from judge-independent execution signals, applies ledger-guided single-layer edits, and filters candidates via a three-state acceptance gate. We evaluate SearchEvo on DRACO, ResearchRubrics, BrowseComp, and WideSearch using frozen DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and Qwen3.5-9B backbones. SearchEvo outperforms six external harnesses across model scales, improving DRACO scores by up to 10.1 points over the strongest external baseline, reducing tool calls by a factor of up to 6.9, and lowering end-to-end cost by up to 57%. Under uncapped evolution, DeepSeek-V4.1-Flash-1017 reaches 82.4 on ResearchRubrics and 88.3% accuracy on the full BrowseComp benchmark. These gains also generalize to unseen tasks. Harnesses evolved solely on the DRACO practice set transfer unchanged to ResearchRubrics, yielding zero-shot gains of up to 15.9 points.",
      "upvotes": 37,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://searchevo-ai.github.io/?theme=ink-v-dusk&lang=en",
      "comments": 2,
      "org": "Kling-Keye",
      "url": "https://huggingface.co/papers/2612.15230",
      "arxiv_url": "https://arxiv.org/abs/2612.15230",
      "title_ja": "重みを超えた探索エージェントの再考: 再帰的自己改善によるハーネスの進化",
      "summary_ja": "エージェントを動かす環境（ハーネス）自体を階層的に分解し、再帰的な自己改善を通じて、Web検索などの複雑なタスクにおける実行性能を向上させる手法。"
    },
    {
      "id": "2612.15910",
      "title": "StruC: Structured SVG Generation via Contour Latent Flow",
      "abstract": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couples the learning of these properties within a spatially structured contour representation. An SVG is represented by coarse contour occupancy across ordered layers, together with local contour fragments carrying geometry and appearance attributes. We represent contour geometry through spatially sampled on-contour points, decoupling geometric learning from authored curve parameterizations. Structured latent flow models generate contour support and its associated local content, which is decoded and assembled into editable SVGs supporting open strokes, closed shapes, and compound fills. Experiments on the SVG-Stack dataset show that StruC outperforms the evaluated baselines in structural recovery and editability, while maintaining strong raster fidelity and efficient inference. Project Page: https://mingrui-zhao.github.io/StruC/",
      "upvotes": 37,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mingrui-zhao.github.io/StruC/",
      "comments": 3,
      "org": "Amazon",
      "url": "https://huggingface.co/papers/2612.15910",
      "arxiv_url": "https://arxiv.org/abs/2612.15910",
      "title_ja": "StruC: 輪郭潜在フローによる構造化SVG生成",
      "summary_ja": "ラスター画像から編集可能なSVGを生成する際、層状の輪郭表現と潜在フローを組み合わせることで、形状・属性・描画順序を統合的に学習・生成する手法。"
    },
    {
      "id": "2612.21257",
      "title": "InnovatorVL-v2: A Multimodal Large Language Model for Scientific Discovery and Industry",
      "abstract": "We introduce InnovatorVL-v2, a dense 9B-parameter multimodal model built on Qwen3.5-9B-Base that strengthens both general and scientific understanding through a training pipeline centred on systematic curation of public multimodal corpora. The training pipeline combines data selection, instruction synthesis, mixture optimisation, and token-level credit assignment. Recursive self-improvement guides data scoring and retention-range search for continued pre-training. For supervised fine-tuning, failure-guided synthesis creates evidence-grounded instructions for problem types identified from development-set errors. Accepted synthetic examples are combined with original instructions before joint selection using the same curation procedure. Rank-based mixture optimisation then adapts MergeMix's model-merging proxy to select proportions for the retained data using within-benchmark ranks. For reinforcement learning, we introduce Visual Evidence-Calibrated Reinforcement Learning (VEC-RL), which applies Outcome-Conditioned Visual Credit (OVC) to redistribute sequence-level advantages across tokens. Across 22 benchmarks, InnovatorVL-v2 achieves average scores of 80.18, 59.71, and 61.56 in general, scientific, and spatial understanding, respectively, leading all compared baselines in every category. Relative to Qwen3.5-9B, InnovatorVL-v2 improves general and scientific averages by 3.32 and 17.70 points, respectively, and outperforms it on 21 of the 22 benchmarks.",
      "upvotes": 36,
      "github_stars": 6,
      "github_repo": "https://github.com/turturturturtur/InnovatorVL-v2-eval-harness",
      "project_page": "https://turturturturtur.github.io/innovatorVLv2/",
      "comments": 2,
      "org": "InnovatorLab",
      "url": "https://huggingface.co/papers/2612.21257",
      "arxiv_url": "https://arxiv.org/abs/2612.21257",
      "title_ja": "InnovatorVL-v2: 科学的発見と産業のためのマルチモーダル大規模言語モデル",
      "summary_ja": "科学分野と一般能力の両面を強化した9Bモデル。失敗に基づいた命令合成や再帰的自己改善によるデータ選別パイプラインを用いて学習を最適化。"
    },
    {
      "id": "2612.22942",
      "title": "Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy",
      "abstract": "We present Track Action Model (TAM), which repurposes a pretrained video-diffusion 3D point tracker into a manipulation policy. From a single RGB-D observation and an instruction, TAM forecasts dense 3D scene motion anchored to the initial scene, and its action head reads these motion latents at task-relevant points to predict a complete sequence of robot poses and gripper commands. Trained only on synthetic data, TAM transfers zero-shot to real-world tasks with occlusion, distractors, and pouring, outperforming a video-generation pipeline and a simulation-trained VLM-based policy. With ten demonstrations, it learns new tasks and adapts to layouts where all baselines fail. Keeping dense track supervision during action learning improves both forecasting accuracy and task success.",
      "upvotes": 36,
      "github_stars": 6,
      "github_repo": "https://github.com/cvlab-kaist/TAM",
      "project_page": "https://cvlab-kaist.github.io/TAM",
      "comments": 2,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.22942",
      "arxiv_url": "https://arxiv.org/abs/2612.22942",
      "title_ja": "Track Action Model: 3Dポイントトラッカーを汎用操作ポリシーへ転用する",
      "summary_ja": "既存の動画3Dポイントトラッカーを流用し、物体の動きの予測潜在量からロボットのポーズを決定することで、未知の環境や物体にも適応可能な操作を実現する手法。"
    },
    {
      "id": "2612.16984",
      "title": "Can Coding Agents Build Search Engines?",
      "abstract": "Can coding agents autonomously build effective and efficient search engines in real-world scenarios? To systematically investigate this question, we introduce Search-Engine Bench, the first benchmark for evaluating coding agents' capabilities in search engine development and optimization. Search-Engine Bench comprises 47 realistic tasks spanning the modern search stack, including building and optimizing search pipelines, training backbone models, and developing retrieval-augmented generation systems. Each task separates interactive development on public validation data from isolated evaluation on private held-out queries. We further evaluate representative proprietary and open-weight LLMs paired with widely used coding-agent harnesses. Our experimental results show that, although coding agents can produce executable solutions on most runs, substantial limitations remain in adapting to task-specific requirements, balancing search quality against latency and resource constraints, effectively leveraging validation feedback, and generalizing to unseen queries. These findings highlight key directions for advancing coding agents in autonomous search engine development. We publicly release the complete benchmark data and evaluation toolkit to facilitate future research, and welcome community contributions to continuously expand the benchmark.",
      "upvotes": 36,
      "github_stars": 46,
      "github_repo": "https://github.com/VectorSpaceLab/Search-Engine-Bench",
      "project_page": "https://search-engine-bench.github.io",
      "comments": 5,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.16984",
      "arxiv_url": "https://arxiv.org/abs/2612.16984",
      "title_ja": "コーディングエージェントは検索エンジンを構築できるか？",
      "summary_ja": "検索パイプラインの構築からバックボーンの学習まで、検索エンジンの開発と最適化に関する47の現実的なタスクを通じて、コーディングAIの実戦能力を測るベンチマーク。"
    },
    {
      "id": "2612.24800",
      "title": "Sage Evolve: A Self-Evolving Framework Driven by Blackbox Dynamic Observation",
      "abstract": "Sustaining self-evolving post-training hinges less on training execution than on whether evaluation continuously surfaces genuine capability gaps, as static, exposed benchmarks saturate quickly and invite overfitting or rubric gaming. We present 1.0, an open-source framework built on a dual-loop architecture that pairs model optimization with dynamic capability observation. While observation continuously steers training priorities, its evaluation component, Sage Atlas, evolves independently of training feedback to prevent leakage and gaming. Specifically, Sage Atlas shifts evaluation from fixed tests to dynamic item banks, from single benchmarks to capability matrices, and from white-box exposure to black-box isolation, backed by causal consistency checks, fixed anchors, and versioned archival. On the execution side, turns diagnostics into iterative updates via experiment-tree memory, strict data gates, and cross-round skill distillation. Applied to a 35B-parameter MoE model (3B active), Sage-Evolve-35B-A3B outperforms multi-generation baselines, with gains transferring strongly to public benchmarks---reaching 97.8 on RULER 128K, 95.8 on MRCR v2 256K, and 84.2 on IFBench.",
      "upvotes": 35,
      "github_stars": 37,
      "github_repo": "https://github.com/InternLM/Sage-Evolve",
      "project_page": "https://sage-evolve.github.io/",
      "comments": 4,
      "org": "Intern Large Models",
      "url": "https://huggingface.co/papers/2612.24800",
      "arxiv_url": "https://arxiv.org/abs/2612.24800",
      "title_ja": "Sage Evolve: ブラックボックス動的観測による自己進化フレームワーク",
      "summary_ja": "固定されたテストではなく、学習フィードバックから独立して進化する「動的な能力観測」を通じて、モデルの真の弱点を突くことで自己進化の停滞を防ぐフレームワーク。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Brown University's sCSSMs Beat FlashAttention by 14x on Video Reasoning",
      "summary": "A new state space primitive moves convolutional recurrence into the frequency domain, matching human visual reasoning while cutting compute and parameters. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/brown-university-s-scssms-beat-flashattention-by-14x-on-video-reasoning?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T09:01:58+09:00",
      "title_ja": "ブラウン大学のsCSSMがビデオ推論でFlashAttentionを14倍上回る",
      "summary_ja": "畳み込みリカレンスを周波数領域に移行させ、計算量とパラメータを削減しつつ人間の視覚的推論に匹敵する性能を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "UkisAI's Swift Qwen4 Slashes Reasoning Tokens by 54% Without Losing Accuracy",
      "summary": "UkisAI's Swift Qwen4-35B-A3B cuts thinking tokens by over half while beating its Qwen4 base on coding, math, and agent benchmarks. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ukisai-s-swift-qwen4-slashes-reasoning-tokens-by-54-without-losing-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T08:01:46+09:00",
      "title_ja": "UkisAIのSwift Qwen4、精度を維持しつつ推論トークンを54%削減",
      "summary_ja": "Qwen4ベースの性能を上回りつつ、コーディングや数学などのベンチマークで思考トークンを半分以下にカット。"
    },
    {
      "lab": "AlphaSignal",
      "title": "TypeSafe Locks Jev 1.16 Into a Two-Year Support Window",
      "summary": "TypeSafe AI ships Jev 1.16 as its first long-term support decision model, with a 262K context, image input, workspaces, and a 50 percent launch discount. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/typesafe-locks-jev-1-16-into-a-two-year-support-window?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T07:43:43+09:00",
      "title_ja": "TypeSafe、Jev 1.16に2年間の長期サポート期間を設定",
      "summary_ja": "262Kコンテキストや画像入力に対応した初の長期サポート決定モデルを、50%割引の特別価格で提供。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Epoch Spent $4.5M Proving AI Swarms Can Crack Unsolved Math",
      "summary": "Epoch AI spent $4.5M letting GPT-6 Astra and GPT-6.2 Astra attack 68 open Erdős problems, and found inference returns did not plateau. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/epoch-spent-4-5m-proving-ai-swarms-can-crack-unsolved-math?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T07:11:24+09:00",
      "title_ja": "Epoch、AIスウォームによる未解決数学問題への挑戦に450万ドルを投資",
      "summary_ja": "GPT-6 Astra等が68件のエルデシュ問題を攻撃し、推論のリターンが頭打ちにならないことを証明。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Meta Releases Muse Video 2 to Turn Reference Images Into Editable Sequences",
      "summary": "Meta's second-generation media models generate 30-second clips with native audio, extend shots seamlessly, and support natural-language video-to-video editing. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/meta-releases-muse-video-2-to-turn-reference-images-into-editable-sequences?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T07:08:26+09:00",
      "title_ja": "Meta、参照画像から編集可能な動画を生成するMuse Video 2を公開",
      "summary_ja": "30秒のクリップ生成、音声対応、自然言語によるビデオ編集が可能な第2世代のメディアモデル。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Luwu Dynamics Releases XGO-Duck, a Printable Open-Source Biped Anyone Can Build",
      "summary": "Luwu Dynamics open-sourced XGO-Duck, a 3D-printable bipedal robot that rebuilds Pollen Robotics' Microduck around the Arduino UNO Q and Feetech servos. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/luwu-dynamics-releases-xgo-duck-a-printable-open-source-biped-anyone-can-build?utm_source=rss&utm_medium=feed",
      "published": "2026-12-17T07:01:35+09:00",
      "title_ja": "Luwu Dynamics、自作可能なオープンソースの2足歩行ロボ「XGO-Duck」を発売",
      "summary_ja": "3Dプリント可能でArduino UNO Qを中心に構築された、誰でも組み立てられるオープンソースのロボット。"
    },
    {
      "lab": "Google Research",
      "title": "Building planetary resilience against disease outbreaks",
      "summary": "Earth AI",
      "url": "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/",
      "published": "2026-12-17T06:50:44+09:00",
      "title_ja": "感染症流行に対する惑星規模の回復力の構築",
      "summary_ja": "地球規模のAIを活用した、病気の発生に対するレジリエンス（回復力）の構築に関する取り組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/",
      "published": "2026-12-17T05:03:38+09:00",
      "title_ja": "Gemini Live 1とGemini Live Duplex 1による自然な会話の最前線",
      "summary_ja": "Gemini Live 1およびDuplex 1を用いて、自然な会話体験の限界を押し広げる試み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Advancing frontier cyber defense with Gemini Titanium",
      "summary": "",
      "url": "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/",
      "published": "2026-12-17T01:00:35+09:00",
      "title_ja": "Gemini Titaniumによる最先端のサイバー防御の進展",
      "summary_ja": "Gemini Titaniumを活用して、サイバーセキュリティの防御技術を最先端へと進化させる。"
    },
    {
      "lab": "Hugging Face",
      "title": "Hugging Face Memo Series",
      "summary": "",
      "url": "https://huggingface.co/blog/huggingface/hugging-face-memo-series-security",
      "published": "2026-12-16T21:20:44+09:00",
      "title_ja": "Hugging Face メモシリーズ",
      "summary_ja": "Hugging Faceが公開しているAIやテックに関するメモ形式のブログシリーズ。"
    },
    {
      "lab": "OpenAI",
      "title": "How Deutsche Telekom turns conversation into connection",
      "summary": "Discover how Deutsche Telekom uses OpenAI models and Codex to build real-time AI translation into phone calls, breaking language barriers and accelerating innovation.",
      "url": "https://openai.com/business/customer-stories/deutsche-telekom-iaw",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "ドイツテレコムがいかにして会話を繋がりに変えるか",
      "summary_ja": "OpenAIモデルとCodexを活用し、電話通話にリアルタイムAI翻訳を組み込んで言語の壁を打破。"
    },
    {
      "lab": "OpenAI",
      "title": "How Brex is testing Daybreak to speed up security reviews",
      "summary": "Brex is testing Daybreak in application security. Its Head of Trust shares what engineers learned about prioritizing alerts during early reviews.",
      "url": "https://openai.com/business/customer-stories/brex-daybreak-security-reviews",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "Brexによるセキュリティレビュー高速化のためのDaybreakテスト事例",
      "summary_ja": "Daybreakをアプリケーションセキュリティでテストし、アラートの優先順位付けについて検証。"
    },
    {
      "lab": "Apple ML",
      "title": "PhotoPeel: Decomposing Photos into Multiple Layers",
      "summary": "Image layer decomposition converts an image into editable RGBA foreground layers and a background image. However, pretrained diffusion models typically use VAEs that encode only RGB images. Most decomposition methods therefore train a specialized RGBA-VAE or an additional alpha decoder, which adds a separate training stage before adapting the diffusion backbone. We introduce PhotoPeel, which adapts a pretrained diffusion transformer for multi-layer decomposition while keeping its original RGB-VAE frozen. Representing each foreground alpha matte as a grayscale image allows the same VAE to…",
      "url": "https://machinelearning.apple.com/research/photopeel-layer-decomposition",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "PhotoPeel：写真を複数のレイヤーに分解する手法",
      "summary_ja": "既存のRGB-VAEを固定したまま、拡散トランスフォーマーを適応させ編集可能な複数レイヤーに画像を分解。"
    },
    {
      "lab": "Hugging Face",
      "title": "tokenizers v1.0.0: Faster. Correct. Everywhere.",
      "summary": "",
      "url": "https://huggingface.co/blog/tokenizers-v1-release",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "tokenizers v1.0.0：より速く、正確に、どこでも利用可能に",
      "summary_ja": "速度、正確性、汎用性を向上させたtokenizersのバージョン1.0.0がリリース。"
    },
    {
      "lab": "Google Research",
      "title": "Google Research 2026: Asking bold questions, accelerating breakthroughs",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/asking-bold-questions-accelerating-breakthroughs/",
      "published": "2026-12-16T05:59:00+09:00",
      "title_ja": "Google Research 2026：大胆な問いを立て、突破口を加速させる",
      "summary_ja": "2026年に向けたアルゴリズムと理論に関する大胆な研究とブレイクスルーの加速について。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Lyria 4: Evolving music generation into co-production",
      "summary": "",
      "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/",
      "published": "2026-12-16T03:01:30+09:00",
      "title_ja": "Lyria 4：音楽生成から共同制作への進化",
      "summary_ja": "音楽生成技術が単なる生成を超え、人間との共同制作（コープロダクション）へと進化。"
    },
    {
      "lab": "Hugging Face",
      "title": "NVIDIA Kumo-Labs Tabular Language Prediction Model Brings Tabular In-Context Learning to LLMs",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model",
      "published": "2026-12-16T03:00:53+09:00",
      "title_ja": "NVIDIA Kumo-Labs 表形式言語予測モデルによる表形式のインコンテキスト学習",
      "summary_ja": "LLMにおいて表形式データのインコンテキスト学習（ICL）を可能にする予測モデルを導入。"
    },
    {
      "lab": "OpenAI",
      "title": "Dynamic Weird Machine Programming",
      "summary": "OpenAI used GPT-6 Cyber and dynamic weird machine programming to assess an NGINX HTTP/2 vulnerability. Some flaws may be more reliably exploitable than previously thought.",
      "url": "https://openai.com/index/dynamic-weird-machine-programming",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "動的ウィアードマシンプログラミング",
      "summary_ja": "GPT-6 Cyberを用い、NGINXの脆弱性が以前の想定よりも高い信頼性で悪用可能であることを評価。"
    },
    {
      "lab": "OpenAI",
      "title": "The judgement bubble",
      "summary": "Hemanth Asirvatham and Elliott Mokski explore why the cost of taking advice leaves room for human judgement, even with superintelligent AI.",
      "url": "https://openai.com/index/the-judgement-bubble",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "判断力のバブル",
      "summary_ja": "超知能AIが存在する世界でも、助言を受け入れるコストの観点から人間の判断の余地が残る理由を考察。"
    },
    {
      "lab": "Google DeepMind",
      "title": "How Gemini 4 is helping scientists accelerate their research",
      "summary": "",
      "url": "https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/",
      "published": "2026-12-16T02:53:30+09:00",
      "title_ja": "Gemini 4がいかに科学者の研究加速を支援しているか",
      "summary_ja": "科学分野の研究開発プロセスを加速させるためのGemini 4の活用事例と成果。"
    },
    {
      "lab": "Hugging Face",
      "title": "Ash drives a real robot arm from an 8 GB Jetson, with skills learned in simulation",
      "summary": "",
      "url": "https://huggingface.co/blog/MultiverseComputingCAI/ash-on-a-real-robot-arm",
      "published": "2026-12-16T00:47:52+09:00",
      "title_ja": "Ashが8GBのJetsonを用い、シミュレーションで学んだスキルで実ロボット腕を制御",
      "summary_ja": "限られた計算資源のJetson上で、シミュレーション学習済みのスキルを使い実機ロボットを駆動。"
    },
    {
      "lab": "Hugging Face",
      "title": "Building Robust and Domain-Adapted Tabular Foundation Models",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/rad-tfm",
      "published": "2026-12-16T00:13:08+09:00",
      "title_ja": "堅牢でドメイン適応した表形式基盤モデルの構築",
      "summary_ja": "特定のドメインに適応し、堅牢性を備えた表形式データの基盤モデル（Foundation Model）の構築。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Gemini Decision 2: A frontier decision model",
      "summary": "",
      "url": "https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/",
      "published": "2026-12-15T18:55:26+09:00",
      "title_ja": "Gemini Decision 2：最先端の意思決定モデル",
      "summary_ja": "複雑な判断や意思決定に特化したGeminiシリーズの最先端フロンティアモデル。"
    },
    {
      "lab": "OpenAI",
      "title": "How Meesho lets AI clear low-risk pull requests",
      "summary": "Built with GPT‑6.1 Sol and the Codex SDK, Meesho’s code review system checks for proven bugs and flags higher-risk changes for human review.",
      "url": "https://openai.com/business/customer-stories/meesho-code-review-codex",
      "published": "2026-12-15T17:00:00+09:00",
      "title_ja": "Meesho、AIによる低リスクなプルリクエストの自動承認を実現",
      "summary_ja": "GPT-6.1 SolとCodexを活用し、バグのチェックを行いリスクの高い変更のみを人間が査読する体制を構築。"
    },
    {
      "lab": "OpenAI",
      "title": "AI use is accelerating. So is the gap between companies.",
      "summary": "Enterprise AI use more than doubled in 2026, and agents spread across industries. See how frontier firms work with AI and how to prepare for agentic enterprises in 2027.",
      "url": "https://openai.com/index/enterprise-ai-in-2027",
      "published": "2026-12-15T15:00:00+09:00",
      "title_ja": "AI利用の加速と企業間格差の拡大",
      "summary_ja": "2026年に企業でのAI活用が倍増する中、先行企業と他社の差が広がる現状と2027年への備え。"
    },
    {
      "lab": "Hugging Face",
      "title": "Introducing Diffusers.js: local image, video and music generation in your browser",
      "summary": "",
      "url": "https://huggingface.co/blog/diffusersjs",
      "published": "2026-12-15T09:00:00+09:00",
      "title_ja": "Diffusers.jsの紹介：ブラウザ上で画像・動画・音楽をローカル生成",
      "summary_ja": "JavaScriptライブラリを用いて、外部サーバーを介さずブラウザ内でマルチメディア生成が可能に。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "BAIR at CDC 2026",
      "summary": "The 65th IEEE Conference on Decision and Control (CDC) takes place December 15–18, 2026, at the Hilton Hawaiian Village in Honolulu, Hawaiʻi, preceded by workshops on December 14. Berkeley researchers are presenting 30 papers on topics including safe learning, predictive control, robotics, and multi-agent systems. Browse the day-by-day schedule below for papers with Berkeley-affiliated authors, along with workshop participation and session-chair roles listed in the official program. December 15–18, 2026 Honolulu, Hawaiʻi All times HST · UTC−10 30 Papers With Berkeley-affiliated authors 28 Sess",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/bair-at-cdc-2026/",
      "published": "2026-12-14T18:00:00+09:00",
      "title_ja": "CDC 2026におけるBAIRの活動",
      "summary_ja": "第65回IEEE意思決定制御会議にて、安全な学習やロボティクスに関する30本の論文をバークレーの研究者が発表。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Scaling Laws for Rosetta Neurons: Universality, Superposition, and Specialization",
      "summary": "Figure 1. A neuron-level scaling law. We study how neuron populations scale using Rosetta Neurons ( Dravid*, Gandelsman* et al., 2023 ): “universal” MLP neurons that recur across different models. We identify these neurons separately within language and vision models, and observe that their population follows a sublinear power law in model size (total number of MLP neurons). This means they grow in absolute count but occupy a shrinking fraction of the total neuron population. We further observe a Neuron Polarization Effect : Rosetta Neurons become more selective with scale, consistent with inc",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/rosetta-neuron-scaling/",
      "published": "2026-12-14T17:00:00+09:00",
      "title_ja": "ロゼッタニューロンのスケーリング則：普遍性、重ね合わせ、専門化",
      "summary_ja": "異なるモデル間で共通する「普遍的ニューロン」が、モデルの大型化に伴い数は増えるが割合は減る法則を特定。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Finite Difference Flow Optimization: RL Post-Training for Flow-Based Image Generators",
      "summary": "Epoch 0 Epoch 50 Results from before and after our human preference RL post-training. No CFG is used in either image. We set out to find a simple, grounded RL post-training method for diffusion image generators. We made a few observations about the structure of diffusion flows that lead to Finite Difference Flow Optimization (FDFO), a new online RL algorithm that reduces variance in the model updates by sampling paired trajectories and pulling the flow velocity in the direction of the more favorable image. In our experiments, FDFO converges faster, reaches higher rewards, and produces fewer ar",
      "url": "https://bair.berkeley.edu/blog/2026/12/13/fdfo/",
      "published": "2026-12-13T18:00:00+09:00",
      "title_ja": "有限差分フロー最適化：フローベース画像生成器のRLポストトレーニング",
      "summary_ja": "対の軌道をサンプリングし分散を抑える新しいRLアルゴリズムにより、画像生成の収束速度と報酬を向上。"
    },
    {
      "lab": "Google Research",
      "title": "10 years: From a landmark paper to one million AI eye screenings",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
      "published": "2026-12-12T02:00:02+09:00",
      "title_ja": "10年：画期的な論文から100万件のAI眼科検診へ",
      "summary_ja": "ヘルスケア分野における10年間の歩みを経て、AIを用いた眼科スクリーニングが100万件に到達。"
    }
  ]
};
