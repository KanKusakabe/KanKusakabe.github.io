window.papersData = {
  "updated_at": "2026-12-23 09:33 JST",
  "arxiv": [
    {
      "id": "2612.34066",
      "title": "Value-Flow DPO: Single-Stage Preference Optimization Provably Equivalent to RLHF",
      "url": "https://arxiv.org/abs/2612.34066",
      "pdf": "https://arxiv.org/pdf/2612.34066",
      "authors": [
        "Tian Xu",
        "Bohan Yang",
        "Chenyang Wang",
        "Runze Wang",
        "Zhiheng Yao",
        "Yi-Chen Li"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "29 pages, 5 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "new"
      ],
      "star_quote": "To our knowledge, VfDPO is the first single-stage preference optimization method that is provably equivalent to RLHF.",
      "signals": [],
      "headline": "RLHFと理論的に等価でありながら安定した単一ステージ学習を実現するVfDPO",
      "what": "DPOの定式化で欠落していた「報酬の有界性」をベルマン制約として再導入した、Value-Flow Direct Preference Optimization（VfDPO）を提案しています。動的計画法のようにQ値と参照モデルの対数確率を伝播させることで、RLHFの特性を忠実に再現します。",
      "enables": "従来のDPOやその派生手法を明確に上回る性能を示し、ポリシーを参照モデルの近くに保つことで、一般的な能力の忘却（カタストロフィック・フォリゲッティング）を抑制することに成功しました。",
      "why_it_matters": "DPOが抱えていた「オンポリシー学習の欠如」と「正則化の不安定さ」を理論的に解決し、RLHFと同等の性質を持つ初の単一ステージ手法である点が重要です。",
      "tags": [
        "LLM",
        "RLHF",
        "DPO"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.30743",
      "title": "Full Parameter Extraction on Multilayer Transformers with Discrete Token-ID Inputs",
      "url": "https://arxiv.org/abs/2612.30743",
      "pdf": "https://arxiv.org/pdf/2612.30743",
      "authors": [
        "Zirui Chen",
        "Jiaqi Zheng",
        "Shi Tang",
        "Xiaoyang Dong"
      ],
      "categories": [
        "cs.CR",
        "cs.LG"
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
      "star_quote": "this is the first end-to-end extraction of all effective parameters of a multilayer Transformer with discrete token-ID inputs.",
      "signals": [],
      "headline": "離散トークン入力のみから多層Transformerの全パラメータを抽出するprefix dilution攻撃",
      "what": "Llama-2スタイルのデコーダーに対し、離散的なトークンIDの入力と最終位置のロジット出力のみを用いて、埋め込み、Attention、FFNを含む全パラメータを高精度に復元する攻撃手法です。prefix dilutionという、背景トークンの繰り返しにより摂動を注入するメカニズムを利用しています。",
      "enables": "深さ6までのデコーダーにおいて、全パラメータを100%のtop-1一致率で復元することに成功しました。推定されたパラメータによるロジットの誤差は3.7e-9以下という極めて高い精度を達成しています。",
      "why_it_matters": "従来は連続値の入力が必要であったり一部の層のみの抽出に留まっていたパラメータ抽出攻撃が、通常のAPIを介した離散トークン入力のみで全層にわたり完遂可能であることを証明しました。",
      "tags": [
        "AIセキュリティ",
        "Transformer"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.31559",
      "title": "NG-LoRA: Closed-Form Natural-Gradient Low-Rank Adaptation for Large Language Models",
      "url": "https://arxiv.org/abs/2612.31559",
      "pdf": "https://arxiv.org/pdf/2612.31559",
      "authors": [
        "Yan Wen",
        "Zhaolu Kang",
        "Siheng Wang",
        "Shenghao Fu",
        "Guang Yang",
        "Chenhao Wei"
      ],
      "categories": [
        "cs.LG",
        "cs.CL"
      ],
      "venues": [
        "KDD"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to KDD 2027",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "NG-LoRA, which obtains the adapter factors by solving a rank-constrained natural-gradient objective in closed form",
      "signals": [],
      "headline": "二次形式の最適化によりLoRAを事前学習重みや勾配情報で閉形式初期化するNG-LoRA",
      "what": "LoRAの重みを自然勾配（Natural-Gradient）の目的関数を解くことで決定する手法です。少量のキャリブレーションデータからK-FACを用いて曲率を推定し、ランク制約付きの最小化問題を閉形式で解くことでアダプタを初期化します。",
      "enables": "Qwen2.5-7BなどのLLMにおいて、従来のLoRAよりも高い平均精度を達成しました。GSM8Kベンチマークでは、わずか100ステップの学習で最高精度の1.1ポイント差まで到達し、初期化のみ（学習0ステップ）の状態でも十分に訓練されたLoRAに匹敵する性能を示します。",
      "why_it_matters": "従来は事前学習重みなどの単一の信号に依存していた初期化を、データ・重み・勾配の情報を統合した曲率ベースの最適化に置き換えた点が画期的です。構築後は通常のLoRAと同じメモリ消費とスループットを維持できます。",
      "tags": [
        "LLM",
        "LoRA",
        "PEFT"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.31767",
      "title": "OMEN: An Order-Modular Approach to Meta-Learned Bayesian Causal Discovery",
      "url": "https://arxiv.org/abs/2612.31767",
      "pdf": "https://arxiv.org/pdf/2612.31767",
      "authors": [
        "Shrenik Zinage",
        "Rosen Ting-Ying Yu",
        "Faez Ahmed"
      ],
      "categories": [
        "cs.LG",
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
        "new",
        "sota"
      ],
      "star_quote": "OMEN (order-modular exact-likelihood network), a meta-learned posterior that places one node at a time",
      "signals": [],
      "headline": "因果グラフの変数の順序を考慮し事後分布を正確かつ高速にサンプリングするOMEN",
      "what": "メタ学習を用いたベイズ的因果探索手法であり、一度に1つのノードを配置しながら親ノードを選択する構成をとります。シミュレーションデータで学習することで、新しいデータセットに対して再学習なしで因果グラフ（DAG）の事後分布を生成します。",
      "enables": "既存のメタ学習手法（BCNPやAVICI）よりも正確な事後分布の近似を可能にし、25変数の非線形データにおいて最も低いBrierスコアを達成しました。また、データセットごとに事後分布を近似する従来手法と比較して、15倍以上の高速なサンプリングを実現しています。",
      "why_it_matters": "変数順序とグラフの同時確実性を保証しつつ、厳密な対数確率を割り当てられる点が特徴です。これにより不確実性を伴う因果推論を実用的なコストで実行可能にします。",
      "tags": [
        "因果探索",
        "メタ学習",
        "ベイズ推論"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.31275",
      "title": "QuotaAccept: Exact and Optimal Sequential Verification for Multi-Candidate Speculative Decoding",
      "url": "https://arxiv.org/abs/2612.31275",
      "pdf": "https://arxiv.org/pdf/2612.31275",
      "authors": [
        "Zhi-Kai Chen",
        "Mo-Han Ding",
        "Wen-Hao Guo",
        "De-Chuan Zhan",
        "Han-Jia Ye"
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
        "new",
        "sota"
      ],
      "star_quote": "QuotaAccept achieves the highest acceptance probability among all sequential verifiers",
      "signals": [],
      "headline": "複数候補の投機的デコーディングにおける受容確率を最大化するQuotaAccept検証法",
      "what": "マルチ候補の投機的デコーディングにおいて、各候補を順番に検証する際にターゲット分布を正確に維持しつつ、受容確率を理論上の最大値まで高める検証アルゴリズムです。各トークンのターゲット確率を共有の「枠（quota）」として扱い、1次元の根の探索を用いて最適な予約量を決定します。",
      "enables": "SpecBenchを用いた評価において、既存のSpecInferと比較して1ラウンドあたりの受容トークン数を6.2%から13.8%増加させました。また、高次元の凸最適化問題を解く必要がないため、計算オーバーヘッドも抑制されています。",
      "why_it_matters": "逐次的な検証プロセスにおいて、分布の正確性を保ちながら理論的な最適解（最高受容確率）を達成したことで、推論加速の限界を押し上げました。",
      "tags": [
        "LLM推論加速",
        "投機的デコーディング"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.31670",
      "title": "StaVER: A Probabilistic Formulation for Stable Routing in Mixture-of-Experts",
      "url": "https://arxiv.org/abs/2612.31670",
      "pdf": "https://arxiv.org/pdf/2612.31670",
      "authors": [
        "Dandan Liang",
        "Jianing Zhang",
        "Rui Li",
        "Haibo Yang"
      ],
      "categories": [
        "cs.LG",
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
      "star_quote": "StaVER, a unified Bayesian framework that formulates MoE routing as a probabilistic inference problem.",
      "signals": [],
      "headline": "MoEのルーティングを確率的推論として定式化し不安定性を解消するStaVER",
      "what": "Mixture-of-Experts (MoE)におけるハードなTop-k選択の不連続性を、ベイズ的な枠組みでモデル化する手法です。エキスパートの割り当てを潜在変数として扱い、変分推論を用いて連続的な期待値としてルーティングを最適化します。",
      "enables": "1.8Bから6.6Bのモデルでの実験において、下流タスクの平均精度を最大2.6ポイント向上させました。また、事前学習時のPPL（パープレキシティ）を改善しつつ、推定される学習FLOPsを約18%削減することに成功しました。",
      "why_it_matters": "ヒューリスティックな補助損失（auxiliary loss）に頼らず、ELBO（証拠下界）に基づいた統一的な目的関数で言語モデル学習とロードバランシングを同時に実現しています。",
      "tags": [
        "MoE",
        "ベイズ推論",
        "効率化"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.32214",
      "title": "Fenchel Predictive Coding: Accelerating Inference through Pathway Separation",
      "url": "https://arxiv.org/abs/2612.32214",
      "pdf": "https://arxiv.org/pdf/2612.32214",
      "authors": [
        "Guangjian Zhao",
        "Zhuo Liu",
        "Yibo Lu",
        "Tao Chen"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "30 pages, 11 figures, 9 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "separate the forward and backward pathways, which accelerates inference while retaining PC's structural simplicity",
      "signals": [],
      "headline": "順方向予測と逆方向誤差の経路を分離し推論を10倍高速化するFenchel Predictive Coding",
      "what": "脳に着想を得た学習アルゴリズムであるPredictive Coding (PC)を、フェンシェル双対性（Fenchel duality）に基づくサドルポイント問題として再定式化した手法です。順方向の予測と逆方向の誤差フィードバックの経路を分離し、局所的なダイナミクスを最適化します。",
      "enables": "従来のPCと比較して、推論に必要な反復回数を約10分の1以下に削減しました。同一の推論ステップ数であれば、複数のデータセットやネットワーク構造において、従来のPCを上回る分類精度を達成します。",
      "why_it_matters": "生物学的な妥当性と構造のシンプルさを維持しながら、PCの最大の弱点であった収束の遅さを克服しており、ディープネットワークへの適用を容易にします。",
      "tags": [
        "脳型計算",
        "Predictive Coding",
        "深層学習"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.33114",
      "title": "AwSAM: One-Shot Vocabulary-Free Segmentation of Anything with SAM-3",
      "url": "https://arxiv.org/abs/2612.33114",
      "pdf": "https://arxiv.org/pdf/2612.33114",
      "authors": [
        "Deepank Kumar Singh",
        "Anurag Nihal",
        "Vedhus Hoskere"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "AwSAM sets a new state-of-the-art in one-shot vocabulary-free FSS across 12 diverse benchmarks, outperforming the strongest prior method by 11.3 mIoU.",
      "signals": [],
      "headline": "SAM-3を語彙不要のワンショット・セグメンテーションに拡張するAwSAM",
      "what": "1枚の注釈付き例示画像から、テスト時の最適化（test-time optimization）を通じてコンセプト・トークンを抽出し、ターゲットを抽出するフレームワークです。SAM-3のプロンプト空間を直接利用することで、テキストエンコーダの語彙制限を回避します。",
      "enables": "12種類の多様なベンチマークにおいて、従来の最強手法を11.3 mIoU上回り、ワンショットかつ語彙自由なセグメンテーション（FSS）で新たなSOTAを達成しました。",
      "why_it_matters": "メタ学習や追加の注釈データを一切必要とせず、未知のドメインやテキストで表現しにくい微細な対象に対しても、1つの例示だけで高精度に汎化できる点が強力です。",
      "tags": [
        "セグメンテーション",
        "SAM-3",
        "ワンショット学習"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.35132",
      "title": "Spherical M\\\"obius-Poisson Density Networks: Native Probability-Density Representations, Hyperbolic Group Evolution, and Multi-Sphere Factorization",
      "url": "https://arxiv.org/abs/2612.35132",
      "pdf": "https://arxiv.org/pdf/2612.35132",
      "authors": [
        "Huazhen Ding",
        "Ben Niu"
      ],
      "categories": [
        "math.DS",
        "cs.LG",
        "nlin.AO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 5 figures. Preprint; source code and expanded baselines will be released in a forthcoming revision",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we introduce MobiusPDN, an end-to-end sequence model in a multi-sphere density space",
      "signals": [],
      "headline": "ユークリッド空間を離れ、多次元球体上の密度分布として情報を処理するMobiusPDN",
      "what": "隠れ状態を球体上の「メビウス・ポアソン密度（Möbius-Poisson density）」として表現する、非ユークリッドなシーケンスモデルです。双曲的なポアソン核を用いてトークンをモデル化し、メビウス変換によって情報の方向と集中度（確信度）を更新します。",
      "enables": "正確なベイズ推論を必要とするタスクにおいて、従来のRoPE Transformerが収束に苦しむ中、MobiusPDNは高い精度で収束しました。また、外部プローブなしで「集中度」というネイティブな指標を用いて、コンフリクトの検出が可能です。",
      "why_it_matters": "標準的なTransformerが持つ「非有界なユークリッド空間でのベクトル表現」という前提を打破し、不確実性や集中度をモデルの幾何学的構造そのものに組み込んでいます。",
      "tags": [
        "シーケンスモデル",
        "非ユークリッド幾何学",
        "不確実性"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.30934",
      "title": "GLOO: Hyperparameter-Free Regularization via Geometric Leave-One-Out and Layer-Wise Renormalization Group",
      "url": "https://arxiv.org/abs/2612.30934",
      "pdf": "https://arxiv.org/pdf/2612.30934",
      "authors": [
        "Petr Taborsky",
        "Lars Kai Hansen",
        "Morten M{\\o}rup"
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
      "star_quote": "Geometric Leave-One-Out (GLOO), which replaces this tuning with a closed-form, scale-free noise-to-signal projection ratio",
      "signals": [],
      "headline": "幾何学的LOO推定量により正則化ハイパーパラメータ調整を不要にするGLOOフレームワーク",
      "what": "情報の幾何学に基づくLeave-One-Out (LOO) 予測から、正則化強度を閉形式で算出するGeometric Leave-One-Out (GLOO) を提案しています。深層学習向けには、層間の依存関係を考慮したRenormalization-Group GLOO (RG-GLOO) を適用し、学習中に適応的なweight decayを行います。",
      "enables": "CIFAR-10のResNet-18において、19ポイントのグリッドサーチを用いた手法と比較して9.5倍少ない計算量でより低いテスト誤差を達成しました。Llamaのファインチューニングにおいても、dropoutを用いたベースラインを下回る損失とパープレキシティを実現しています。",
      "why_it_matters": "検証データを用いたコストの高いハイパーパラメータ最適化（HPO）を必要とせず、全データを用いて効率的に学習できる正則化手法を確立した点に意義があります。",
      "tags": [
        "最適化",
        "ハイパーパラメータ調整"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.34628",
      "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
      "url": "https://arxiv.org/abs/2612.34628",
      "pdf": "https://arxiv.org/pdf/2612.34628",
      "authors": [
        "Xinglang Zhang",
        "Hang Li",
        "Donglin Bai",
        "Yiqiu Guo",
        "Xueting Han",
        "Jing Bai"
      ],
      "categories": [
        "cs.AI",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 176,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "it outscored all five SMT-COMP 2026 track winners with up to 147 active agents.",
      "signals": [
        "HF ▲176"
      ],
      "headline": "エージェント自身の判断でチーム編成と役割を動的に変更するSelf-Managing Agent Teams (SMAT)",
      "what": "チームの管理を中央のオーケストレーターに任せるのではなく、各エージェントがメンバーの追加、一時停止、離脱、および共有コンテキストの更新を決定する権限を持つマルチエージェント・システムです。",
      "enables": "ProgramBenchにおいて、32個のエージェントを用いた固定チームを8.9ポイント上回りつつ、コストを43%削減しました。また、SMTソルバーをゼロから構築するタスクでは、わずか3時間で競技会の優勝者5チームを上回るスコアを達成しました。",
      "why_it_matters": "設計者が事前に役割を固定する従来手法の限界を打破し、タスクの進捗に合わせて組織構造が自己進化することで「集合知（Collective Intelligence）」が発現することを示しました。",
      "tags": [
        "マルチエージェント",
        "LLM",
        "自律エージェント"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34766",
      "title": "Temporal Wave Intelligence: Damped Complex Resonators and Phase-Coherent Attention for Language Models Without Positional Embeddings",
      "url": "https://arxiv.org/abs/2612.34766",
      "pdf": "https://arxiv.org/pdf/2612.34766",
      "authors": [
        "Dejan Dodi\\'c",
        "Sr{\\dj}an Jovkovi\\'c",
        "Dejan Blagojevi\\'c"
      ],
      "categories": [
        "cs.LG",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "31 pages, 15 figures, 10 tables. Code and training logs: https://github.com/serious017/twi-lm",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "We introduce Temporal Wave Intelligence (TWI), a decoder without positional embeddings.",
      "signals": [],
      "headline": "位置エンコーディングなしで学習長を超えた長文推論を可能にするTemporal Wave Intelligence",
      "what": "Transformerの各ブロックに、トークン依存のメモリを持つ減衰複素共鳴器（Damped Complex Resonators）を導入したデコーダモデルです。共鳴器の振幅と位相からクエリとキーを構築し、位置エンコーディングを介さずに長距離の依存関係を捉えます。",
      "enables": "125Mパラメータのモデルにおいて、512トークンで学習したにもかかわらず、32,768トークンの長さまでALiBi等の既存手法を上回る低いPPLを維持しました。FlashAttentionと互換性があり、計算コストの増加も4〜8%に抑えられています。",
      "why_it_matters": "位置エンコーディングが学習長を超えると破綻するか、固定的なペナルティに頼らざるを得なかった問題を、物理的な波動の性質を模した共鳴器によって根本的に解決しています。",
      "tags": [
        "LLM",
        "アーキテクチャ",
        "長文推論"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.31936",
      "title": "Skill2Env: Reinforcing Agents with Collective Skills",
      "url": "https://arxiv.org/abs/2612.31936",
      "pdf": "https://arxiv.org/pdf/2612.31936",
      "authors": [
        "Binfeng Xu",
        "Jian Hu",
        "Hao Zhang",
        "Shaokun Zhang",
        "Yifan Zhang",
        "Michael Demoret"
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
        "cap"
      ],
      "star_quote": "pipeline to turn 3.4k web-crawled and filtered Agent Skills into 8k executable terminal environments",
      "signals": [],
      "headline": "Web上の3,400以上のスキルを学習環境化しエージェントのRLを加速するSkill2Env",
      "what": "Webから収集された3.4kのAgent Skillsを、実行可能な8kのターミナル環境へと変換するパイプラインです。プログラムによるテストと行動評価基準（behavioral rubrics）を備えた、スケーラブルな強化学習用データセットを提供します。",
      "enables": "Qwen-3.8 27Bを用いた150ステップの強化学習により、Terminal-Bench 2.1で9.0ポイント、実用ケースを含むS2EBenchで7.1ポイントの向上を確認しました。また、人間の価値観や専門知識に基づいた行動アライメントの強化が可能です。",
      "why_it_matters": "現実世界のワークフローや成功指標を含むAgent Skillsを直接的な報酬源として利用することで、より汎用的で人間に即したエージェント能力の構築を可能にします。",
      "tags": [
        "強化学習",
        "AIエージェント",
        "アライメント"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.32322",
      "title": "Seeing Through in Order: Multi-Layer Depth Estimation with Explicit Layer Existence and Raw-Depth Supervision",
      "url": "https://arxiv.org/abs/2612.32322",
      "pdf": "https://arxiv.org/pdf/2612.32322",
      "authors": [
        "Zihao Wang",
        "Chuanyi Zhang",
        "Wenxin Fang",
        "Junming Zhang"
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
        "cap"
      ],
      "star_quote": "the first multi-layer depth estimation method that uses raw sensor depth to supervise the layer behind a transparent surface.",
      "signals": [],
      "headline": "透明な物体の背後まで推定し多層の深さを明示的に扱うOrdered Depth",
      "what": "1本の光線上にある複数の層（ガラスの表面とその奥のシーンなど）の深さを推定するOrDepthを提案しています。各層の存在確率を予測するヘッドを導入し、予測された深さを距離順に並べ替えて正解データと照合します。",
      "enables": "透明な物体の背後にある層の推定において、従来手法を8.1ポイント上回る精度を達成しました。また、RGB-Dセンサーの生データを教師データとして活用することで、未知の物体に対する第2層の誤差を20%削減しました。",
      "why_it_matters": "従来は固定数のデプスマップを出すのみで層の数が不明確でしたが、存在ヘッドにより層の数を正確に把握できるようになった点が画期的です。センサーの生データを直接多層推定の教師に用いる点も初の試みです。",
      "tags": [
        "コンピュータビジョン",
        "深層推定",
        "3D認識"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.33162",
      "title": "VeriBRT: Plan-Guided, Evidence-Based Automated Bug Reproduction",
      "url": "https://arxiv.org/abs/2612.33162",
      "pdf": "https://arxiv.org/pdf/2612.33162",
      "authors": [
        "Yeheng Chen",
        "Runguo Li",
        "Yuling Shi",
        "Zimu Wang",
        "Xiaodong Gu",
        "Yanfu Yan"
      ],
      "categories": [
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 7 figures, 6 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "VeriBRT reproduces 341 of 433 issues, outperforming the strongest baseline by 9.7 absolute percentage points.",
      "signals": [],
      "headline": "バグ再現テスト生成に局所化カバレッジを導入し信頼性を高めるVeriBRT",
      "what": "自然言語の不具合報告からバグ再現テスト（BRT）を自動生成するLLMエージェントのフレームワークです。「到達すべき場所」と「検証すべき動作」を定義する二軸プラン（Two-Axis Plan）を保持し、実行結果の信頼性に基づいて証拠を活用します。",
      "enables": "SWT-Bench Verifiedにおいて、433件中341件のバグを再現し、既存の最強ベースラインを9.7ポイント上回る性能を示しました。局所化カバレッジを決定論的な妥当性基準としてループに組み込んだ初の試みです。",
      "why_it_matters": "不確実なLLMの推論だけでなく、実行時のカバレッジという確実な指標を生成ループに組み込むことで、バグ再現の精度と信頼性を大幅に向上させています。",
      "tags": [
        "ソフトウェアエンジニアリング",
        "LLMエージェント",
        "バグ再現"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.33696",
      "title": "MPGS-SLAM: Robust Metric Gaussian Splatting SLAM from a Single Plenoptic Camera",
      "url": "https://arxiv.org/abs/2612.33696",
      "pdf": "https://arxiv.org/pdf/2612.33696",
      "authors": [
        "Qing Cheng",
        "Binyu Fang",
        "Clemens Heckmann",
        "Julian J. Zirbel",
        "Aymeric Fleith",
        "Daniel Cremers"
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
        "cap"
      ],
      "star_quote": "We present MPGS-SLAM, the first online metric Gaussian splatting SLAM for a single focused plenoptic camera.",
      "signals": [],
      "headline": "単一のプレノプティックカメラでメートル単位の精度を実現するガウシアンスプラッティングSLAM",
      "what": "プレノプティックカメラのデプス情報を活用した、初のオンライン・メートルスケールGaussian Splatting SLAMです。デプス誤差を「固定バイアス」「フレームごとのスケール誤差」「ピクセルごとのノイズ」に分けて階層的にモデル化し、バンドル調整（Bundle Adjustment）に組み込みます。",
      "enables": "軌道誤差を従来のプレノプティック・オドメトリ（PRISM-VO）の84.86mmから7.06mmへと大幅に低減しました。テクスチャの少ないシーンや高速移動時でも安定した追跡と高密度な地図生成が可能です。",
      "why_it_matters": "単眼カメラSLAMが抱えていた「メートル単位の絶対スケールが欠落する」という課題を、プレノプティックカメラ特有の幾何学的情報を高度に処理することで解決しました。",
      "tags": [
        "SLAM",
        "Gaussian Splatting",
        "ロボティクス"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34189",
      "title": "Motion Planning Before Pixel Synthesis in Image-to-Video Generation",
      "url": "https://arxiv.org/abs/2612.34189",
      "pdf": "https://arxiv.org/pdf/2612.34189",
      "authors": [
        "Qingran Cai",
        "Huaiyu Wu",
        "Shaobo Cui"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "18 pages, 9 figures, 9 tables. Code, dataset and model weights are available at https://github.com/SJTU-DeepDeltaLab/Augur",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we present Augur, an image-to-video model that plans motion before it paints the pixels.",
      "signals": [],
      "headline": "物理的な運動計画を画素生成の前に実行し衝突を正確に描く動画生成モデルAugur",
      "what": "画像から動画を生成する際、まず画素をオブジェクト単位でグループ化して運動を予測（Physicist pass）し、その計画に基づいて画素をレンダリング（Painter pass）する二段構成の手法です。52Kのシミュレーション動画からなる新データセットChainReaction-52Kで学習します。",
      "enables": "従来の物理対応手法や標準的なファインチューニングと比較して、運動方向の正確性が18%〜54%向上しました。Cosmos3-Edgeなどのベンチマークで高いスコアを出しつつ、高い視覚的品質を維持しています。",
      "why_it_matters": "拡散モデルの学習中に発生する「ノイズ混じりのターゲット画像から運動結果をカンニングしてしまう問題（motion-state leakage）」を特定し、明示的な計画プロセスを導入することで解決しました。",
      "tags": [
        "動画生成",
        "物理シミュレーション",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34498",
      "title": "From Detection to Recovery: High-Efficacy Secret Data Extraction in Black-Box Steganalysis",
      "url": "https://arxiv.org/abs/2612.34498",
      "pdf": "https://arxiv.org/pdf/2612.34498",
      "authors": [
        "Dehua Zhu",
        "Yajie Wang",
        "Zheng Lu",
        "Zhihan Zheng",
        "Zhenxuan Chang",
        "Weizhi Meng"
      ],
      "categories": [
        "cs.CR",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "17 pages, 10 figures, 9 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "To the best of our knowledge, SRS is the first steganalysis framework for secret-data recovery from large-capacity image steganography.",
      "signals": [],
      "headline": "ブラックボックスな画像ステガノグラフィから隠しデータを復元する解析手法SRS",
      "what": "未知のモデルによって画像内に隠された秘密データを抽出する、秘密データ復元ステガナリシス（SRS）フレームワークです。異なるモデル間での信号抽出の転移性を利用し、少量のラベル付きデータのみで代替の復元パイプラインを構築します。",
      "enables": "ターゲットモデルの構造や元の画像（カバー画像）にアクセスできない限定的なシナリオでも、高品質な秘密データの復元を可能にしました。また、復元過程で得られる特徴を用いることで、隠しデータの有無自体の検知精度も向上させています。",
      "why_it_matters": "従来のステガナリシスは「隠しデータがあるかどうか」の検知に特化していましたが、本作は「隠された内容を復元する」ことに焦点を当てた初のフレームワークです。",
      "tags": [
        "ステガナリシス",
        "サイバーセキュリティ",
        "画像復元"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34705",
      "title": "Latent Bridge Trajectory Distillation for 3D Super-Resolution",
      "url": "https://arxiv.org/abs/2612.34705",
      "pdf": "https://arxiv.org/pdf/2612.34705",
      "authors": [
        "Zhe Xiao",
        "Jun Xiao",
        "Jiarong Lian",
        "Yushen Zuo",
        "Hao Xie",
        "Kin-Man Lam"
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
      "comment": "ICLR 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "LBTD achieves state-of-the-art performance, outperforming 3DSR by 0.31-0.89 dB",
      "signals": [],
      "headline": "3D Gaussian Splattingの超解像においてLRベースの復元軌道を蒸留するLBTD",
      "what": "低解像度（LR）画像から高解像度（HR）な新規視点を合成するため、Latent Bridge Trajectory Distillation (LBTD)を提案しています。拡散モデルのノイズ除去軌道ではなく、LRからHRへ直接向かう「橋渡し軌道」を3D表現に蒸留し、視点間の整合性を保ちながら詳細を復元します。",
      "enables": "既存の3DSRと比較して、PSNRを0.31〜0.89 dB向上させつつ、使用するガウス関数の数を削減しました。より少ない歪みで、鮮明かつ忠実な高解像度レンダリングが可能です。",
      "why_it_matters": "従来の拡散ベースの事前知識利用が3DGSの最適化プロセスと整合しにくかった問題を、LRを起点とした新たな蒸留軌道を導入することで解決しています。",
      "tags": [
        "3D Gaussian Splatting",
        "超解像",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.32616",
      "title": "Reconstruct as It Arrives: Additive Fusion for Anytime Tomographic Imaging",
      "url": "https://arxiv.org/abs/2612.32616",
      "pdf": "https://arxiv.org/pdf/2612.32616",
      "authors": [
        "Yuchen Yuan",
        "Hanhan Wu",
        "Lei Yang"
      ],
      "categories": [
        "eess.IV",
        "cs.CV",
        "cs.LG",
        "eess.SP"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Extended version of the paper of the same title in the Proceedings of the AAAI Conference on Artificial Intelligence (AAAI-27), with a technical appendix. 15 pages, 5 figures, 18 tables. Code and project page: https://github.com/TheYuchen/anytime-canvas",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We propose the additive canvas, which maps each packet, independently of all others",
      "signals": [],
      "headline": "データが届いた分だけ画像を順次構築し、欠損や遅延に強いトモグラフィー再構成",
      "what": "分散センサーからパケットが不揃いに届く状況に対応するため、加法的キャンバス（additive canvas）を用いた再構成手法を提案しています。各データパケットを独立してキャンバス上の寄与分に変換し、届いたパケットを足し合わせるだけで画像が形成されます。",
      "enables": "光音響トモグラフィー（PAT）において、全パケットを受信した際に従来のAttention融合手法を2.8 dB上回る精度を達成しました。また、全データの1/8（最初のパケット群）が届いた時点で、既存手法のフルデータ受信時と同等の品質に到達します。",
      "why_it_matters": "データがすべて揃うまで待機する必要がなく、パケットが届くたびに画像が更新される「エニタイム（Anytime）」な再構成を実現しており、通信の遅延や損失が激しい実環境に適しています。",
      "tags": [
        "画像再構成",
        "分散センシング",
        "リアルタイム処理"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.32783",
      "title": "Links Are Tokens as Nodes Are: Incidence-Graph Transformers with Editable Walk Encodings for Link Prediction",
      "url": "https://arxiv.org/abs/2612.32783",
      "pdf": "https://arxiv.org/pdf/2612.32783",
      "authors": [
        "Chih-chan Tien",
        "Rick Stevens"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.SI"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at ICLR 2027. 50 pages. Code: https://github.com/cctien/vephormer",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Vephormer, exceeds every published result on ogbl-ppa.",
      "signals": [],
      "headline": "エッジ自体をトークン化し、巨大グラフのリンク予測を高速かつ高精度に行うVephormer",
      "what": "グラフTransformerにおいて、ランダムウォーク位置エンコーディング（RWPE）を頂点だけでなくエッジにも拡張した手法です。クエリとなるエッジがグラフに存在するかどうかで変化する確率分布を、閉形式の修正項によって再計算なしで導出します。",
      "enables": "ogbl-ppaベンチマークにおいてSOTAを達成しました。500万パラメータ未満という比較的小規模なモデルでありながら、他の主要なグラフTransformerを6つのベンチマーク中5つで上回る性能を示しています。",
      "why_it_matters": "巨大なグラフに対して、クエリごとに位置エンコーディングを再計算する膨大な計算コストを回避しつつ、頂点とエッジを同等に扱う標準的なTransformerとしてリンク予測を実現した点が重要です。",
      "tags": [
        "グラフニューラルネットワーク",
        "Transformer",
        "リンク予測"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.33969",
      "title": "Let Tokens Compete Across Frames: Event-Structured Visual Memory Compression for VLN",
      "url": "https://arxiv.org/abs/2612.33969",
      "pdf": "https://arxiv.org/pdf/2612.33969",
      "authors": [
        "Weitao An",
        "Guangtao Lv",
        "Chenghao Xu",
        "Xu Yang",
        "Cheng Deng"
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
        "cap"
      ],
      "star_quote": "The method keeps the current observation intact and requires neither action-query attention nor additional vision-encoder passes.",
      "signals": [],
      "headline": "重要なイベントを特定し、時間と空間の両面で視覚トークンを圧縮するVLN向け手法",
      "what": "視覚言語ナビゲーション（VLN）において、現在の観測と重複しない「イベントアンカー」を選択し、その間のフレーム間でトークンを競合させて削減する訓練不要のフレームワークです。重要な瞬間のみを保持しつつ、履歴の冗長性を排除します。",
      "enables": "R2R-CEベンチマークにおいて、既存手法StreamVLNの成功率を2.72ポイント向上させつつ、視覚トークン数を62.2%削減しました。推論時のFLOPsを64.1%削減し、レイテンシを25.4%短縮することに成功しています。",
      "why_it_matters": "単なるフレーム間引きや単一フレーム内の削減ではなく、イベントという構造を用いて時間と空間を統合的に圧縮することで、メモリ予算内での効率的な意思決定を可能にしました。",
      "tags": [
        "ロボットナビゲーション",
        "VLN",
        "効率化"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34336",
      "title": "StateVLA: Persistent 3D State Learning for Geometry-Grounded Vision-Language-Action Models",
      "url": "https://arxiv.org/abs/2612.34336",
      "pdf": "https://arxiv.org/pdf/2612.34336",
      "authors": [
        "Wenhao Li",
        "Changfeng Sun",
        "Yuhao Wei",
        "Liang Han",
        "Yilong Yin",
        "Liqiang Nie"
      ],
      "categories": [
        "cs.RO",
        "cs.AI",
        "cs.CV"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to AAAI 2027. 18 pages, 6 figures, 8 tables. Code: https://github.com/peacelwh/StateVLA",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "StateVLA establishes new state-of-the-art success rates across three benchmarks and real-robot deployment",
      "signals": [],
      "headline": "3D幾何情報を永続的に保持し、視点変化に強い行動予測を行うStateVLA",
      "what": "視覚言語行動（VLA）モデルにおいて、多視点のRGB-D情報から融合された点群（Point Cloud）を生成し、幾何構造とセマンティクスを統合した「永続的3D状態」を介して推論する手法です。タスク・トークンと、SE(3)等変性を持つ幾何フィールドに分解して処理します。",
      "enables": "3つのベンチマークおよび実機デプロイにおいて、新たなSOTA成功率を記録しました。視点の変化に対する堅牢性が向上し、未知のタスクへの汎化性能も強化されています。",
      "why_it_matters": "従来の3D VLAモデルが推論時にRGBトークンへ落とし込むことで幾何情報を失っていたのに対し、アクション決定まで一貫してメートル単位の幾何情報を保持することで、より精密な制御を実現しています。",
      "tags": [
        "ロボティクス",
        "VLA",
        "3D認識"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.30168",
      "title": "BeliefFlow: Continuous-Time BP-Structured Neural Decoding for LDPC Codes",
      "url": "https://arxiv.org/abs/2612.30168",
      "pdf": "https://arxiv.org/pdf/2612.30168",
      "authors": [
        "Alan J. X. Guo",
        "Wenjia Fan",
        "Wufei Huang",
        "Leyao Xu"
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
      "star_quote": "the 0.34M-parameter decoder leads the comparison in 17 of 18 code/SNR settings",
      "signals": [],
      "headline": "BP構造を維持したまま性能を向上させるLDPC符号向け連続時間ニューラル復号器BeliefFlow",
      "what": "Belief propagation (BP) の計算構造を保持しつつ、Tannerグラフのエッジ状態を共有ニューラルベクトル場を用いて連続時間で進化させるBeliefFlowを提案しています。局所演算子には、attentionベースの集約とゲート付き要素別box-plus操作を組み合わせています。",
      "enables": "6つのLDPC符号において、0.34Mパラメータという軽量さで18設定中17設定で従来手法を上回るBERスコアを達成しました。また、推論時のランダムな摂動により多様な再試行軌道を生成し、復号成功率を高めています。",
      "why_it_matters": "Transformerベースの復号器がBPの明示的なルールを排して高性能を出す中で、BPの構造的制約を守りつつ表現力の高い更新ルールと摂動ベースの手法を導入することで、さらなる高性能化が可能であることを示しました。",
      "tags": [
        "エラー訂正符号",
        "グラフニューラルネットワーク"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.30769",
      "title": "Non-line-of-sight imaging via transient Gaussian field",
      "url": "https://arxiv.org/abs/2612.30769",
      "pdf": "https://arxiv.org/pdf/2612.30769",
      "authors": [
        "Ruilin Ye",
        "Wenwen Li",
        "Yutao Chen",
        "Zheng-Ping Li",
        "Yi Sun",
        "Yijun Zhou"
      ],
      "categories": [
        "physics.optics",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 8 figures",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "demonstrate the first 3D panoramic NLOS imaging with unprecedented scene completeness",
      "signals": [],
      "headline": "Transient Gaussian Fieldを用いたリアルタイムで広視野な非視認領域（NLOS）イメージング",
      "what": "壁の反射などを利用して死角を撮像するNLOSイメージングにおいて、従来のボクセルベースの離散化に代わり、連続的なGaussian fieldとtransient volume renderingを組み合わせた手法です。パラメータ空間を数桁圧縮しつつ、高精細な3D再構成を行います。",
      "enables": "初の3DパノラマNLOSイメージングを実現し、従来の有限開口による制限を克服して、これまで困難だった角度範囲をカバーするシーン再構成をリアルタイムで可能にしました。これにより、密なスキャンや長い計測時間が不要になります。",
      "why_it_matters": "NLOSイメージングを実用的なアプリケーションに近づけるための課題であった、計算コストと視野の狭さを同時に解決する新たなベンチマークを確立しました。",
      "tags": [
        "コンピュータビジョン",
        "3D再構成"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.29741",
      "title": "A JEPA World Model at Two Bits per Weight: Leech Lattice Codes Compound Slower and Plan Better than Scalar GPTQ",
      "url": "https://arxiv.org/abs/2612.29741",
      "pdf": "https://arxiv.org/pdf/2612.29741",
      "authors": [
        "Pier-Jean Malandrino"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "6 pages, 8 figures, 3 tables. Preprint, not peer reviewed. Code, measurement logs and preregistrations: https://github.com/pjmalandrino/llvq-tetra",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "On the PushT planning task, over 500 episodes and three quantization seeds, Tetra succeeds 84.5% of the time after correction against 78.9% for GPTQ at the same rate",
      "signals": [],
      "headline": "Leech格子を用いた2ビット量子化によるJEPA世界モデルの予測精度の維持",
      "what": "JEPAベースの世界モデルLeWMの重みを2ビットに量子化する際、従来のスカラGPTQとLeech格子（24次元格子）を用いたベクトルの量子化を比較検証しています。反復的なロールアウトにおける量子化誤差の蓄積と、プランニングタスクへの影響を評価しています。",
      "enables": "PushTプランニングタスクにおいて、補正後のLeech格子コード（Tetra）は84.5%の成功率を達成し、同ビットレートのスカラGPTQ（78.9%）を有意に上回りました。また、5ステップのロールアウトにおいて、GPTQはTetraの2.4倍のドリフトを発生させることが確認されました。",
      "why_it_matters": "自己予測を繰り返す世界モデルにおいて、低ビット量子化時の誤差蓄積を抑えるには高次元の格子構造を利用した符号化が有効であることを示しました。",
      "tags": [
        "モデル量子化",
        "世界モデル"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.31016",
      "title": "Incoherent Feedback: Eliminating Residual-Stream Massive Activations in Orthogonalized Pretraining",
      "url": "https://arxiv.org/abs/2612.31016",
      "pdf": "https://arxiv.org/pdf/2612.31016",
      "authors": [
        "Peng Xu",
        "Jiacheng Sun"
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
      "star_quote": "We cut this loop with HadaSmooth, a fixed Kronecker Hadamard rotation between final normalization and the output head, supplying the missing boundary piece for orthogonalized pretraining.",
      "signals": [],
      "headline": "HadaSmoothによる直交化学習中の残差ストリームにおける異常な活性化の抑制",
      "what": "モデル内の行列に直交更新（Muon）を適用しても、最終出力ヘッドのAdamWが原因で特定の残差座標に活性化が集中する問題を、HadaSmoothという固定のKronecker Hadamard回転を導入することで解決しています。この手法はパラメータを追加せず、推論時にはヘッド部分に吸収させることができます。",
      "enables": "9Bパラメータの学習において、最終層の特定チャンネルのエネルギーを54倍、ピーク振幅を8.5倍削減しました。これにより、精度の低下なしに低精度（INT）量子化時の劣化を最大25.4倍低減させることに成功しました。",
      "why_it_matters": "モデル全体のパラメータ更新を直交化する際に残されていた、出力層付近の境界条件の問題を解決し、モデルの数値的安定性と量子化耐性を大幅に向上させました。",
      "tags": [
        "最適化",
        "LLM"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.33656",
      "title": "Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality",
      "url": "https://arxiv.org/abs/2612.33656",
      "pdf": "https://arxiv.org/pdf/2612.33656",
      "authors": [
        "Maria Ivanova",
        "Vitaly Kadulin",
        "Dmitrii Babaev"
      ],
      "categories": [
        "cs.AI",
        "cs.SE"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "NeurIPS 2026 Evaluations and Datasets Track",
      "hf_upvotes": 75,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲75"
      ],
      "headline": "既存ベンチマークの正解ラベル漏れを解消し、真の検索精度を評価するMegaCode",
      "what": "コード検索ベンチマークにおいて、有効な別実装が「不正解（負例）」として扱われている問題を特定し、LLMを用いて正解ラベルを再アノテーションする手法です。さらに、LLMの監修による1億9300万ペアの大規模コード検索データセットMegaCodeを構築しました。",
      "enables": "構築したMegaCodeで訓練した0.5Bの小型モデルが、従来の8B規模のコード検索モデルを上回る精度（MRR@10）を達成しました。また、再アノテーションされた統一プロトコル下で、7Bモデルは最強ベースラインを4.6ポイント上回りました。",
      "why_it_matters": "コード検索の評価が、表面的な一致ではなくセマンティックな妥当性に基づいて行われるべきであることを示し、データセットのスケーリングがモデル性能に直結することを証明しました。",
      "tags": [
        "コード検索",
        "LLM",
        "ベンチマーク"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34550",
      "title": "Ichnia: From General to Medical Deep Research",
      "url": "https://arxiv.org/abs/2612.34550",
      "pdf": "https://arxiv.org/pdf/2612.34550",
      "authors": [
        "The Ichnia Project Team"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages",
      "hf_upvotes": 45,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲45"
      ],
      "headline": "構造化されたリサーチ状態を保持し、医学的根拠の統合と更新を行うエージェントIchnia",
      "what": "探索過程で「候補となる回答」「支持/反論する証拠」「未解決の問い」を構造化して管理するリサーチ・エージェントです。強化学習と医学文献に特化したトレーニングを組み合わせることで、根拠の強さを評価し、最新の知見に基づいて情報を更新します。",
      "enables": "40B以下のモデルの中で、一般検索ベンチマークおよび医学ガイドライン生成（MedProbeBench）でトップの成績を収めました。検索クエリの自律的な再構成や、探索と精読のバランス調整を自動で行います。",
      "why_it_matters": "情報の圧縮過程で重要な証拠が失われるのを防ぐために「リサーチ状態」を明示的に定義しており、高い信頼性が求められる医療分野での活用を想定した設計がなされています。",
      "tags": [
        "AIエージェント",
        "医療AI",
        "情報検索"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34577",
      "title": "LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans",
      "url": "https://arxiv.org/abs/2612.34577",
      "pdf": "https://arxiv.org/pdf/2612.34577",
      "authors": [
        "Yuheng Liu",
        "Yuelin Xin",
        "Baihan Yang",
        "Chen Wang",
        "Xin Lin",
        "Tiexin Li"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "9 pages, 6 figures. LLLab Technical Report",
      "hf_upvotes": 41,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲41"
      ],
      "headline": "実環境のスキャン画像から、編集可能な3Dシーンをコード生成で再構築するLLScenes",
      "what": "画像群からレイアウトを推定し、Pythonコードを記述して幾何形状、素材、照明を設定した3Dモデルを構築するデータセットです。1,000の屋外シーン（DL3DV）と1,000の屋内シーン（ScanNet++）を含み、レンダリング結果と元画像を比較して自動修正を行います。",
      "enables": "実世界のシーンをBlenderプロジェクトとして完全に再現し、ユーザーが個別のオブジェクトを編集したり、関節や物理特性を追加したりすることを可能にしました。カメラの軌道も保持されており、編集後の再レンダリングも容易です。",
      "why_it_matters": "単なる3D再構成ではなく「編集可能なコードベースのシーン生成」であるため、物理シミュレーションやロボット学習のシミュレータ構築に直接活用できる点が重要です。",
      "tags": [
        "3Dデータセット",
        "コード生成",
        "シミュレーション"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.35234",
      "title": "Keep Moving, Robot",
      "url": "https://arxiv.org/abs/2612.35234",
      "pdf": "https://arxiv.org/pdf/2612.35234",
      "authors": [
        "Shihua Zhang",
        "Zhenxiong Tan",
        "Shizun Wang",
        "Qiuhong Shen",
        "Xinchao Wang"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 7 figures, 9 tables",
      "hf_upvotes": 40,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲40"
      ],
      "headline": "推論中の停止をなくし、投機的予測によってロボットをスムーズに動かすAsyncRUA",
      "what": "VLMエージェント（RUA）の同期ループを非同期化するフレームワークです。現在のコマンド実行中に次のコマンドを「投機的予測（Speculative Forecasting）」で生成し、新しい観測に基づいた修正とターゲットの早期切り替え（Motion Blending）を行います。",
      "enables": "LIBERO等のベンチマークにおいて、成功率を維持したまま、実行時間の短縮と動作の滑らかさの大幅な向上を実現しました。ロボットが次の指示を待つための不自然な停止を最小限に抑えます。",
      "why_it_matters": "従来型の「観測・思考・動作・停止」という逐次的な処理を、投機的な実行と修正の仕組みによって連続的な流れに変え、実用的なロボット操作の効率を向上させています。",
      "tags": [
        "ロボティクス",
        "VLA",
        "非同期処理"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.34071",
      "title": "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation",
      "url": "https://arxiv.org/abs/2612.34071",
      "pdf": "https://arxiv.org/pdf/2612.34071",
      "authors": [
        "Yongwei Chen",
        "Zexin He",
        "Zhi Hou",
        "Xingang Pan"
      ],
      "categories": [
        "cs.RO",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://cyw-3d.github.io/projects/CoSiT/",
      "hf_upvotes": 37,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲37"
      ],
      "headline": "実世界をコードでシミュレータ化し、蓄積した試行記録を実機に反映するCoSiT",
      "what": "実世界の観測からAIがコードを書いてシミュレーション空間（Real-to-Sim）を構築し、そこで得た経験を実機（Sim-to-Real）に戻すフレームワークです。物理エンジンでのシミュレーションを動画拡散モデルでフォトリアルに変換し、エージェントを訓練します。",
      "enables": "シミュレーションでの試行記録を利用することで、実機でのアクションセグメント数を62.0%削減し、アクティブな実行時間を39.7%短縮しました。動画生成におけるLPIPS（視覚的差異）も既存手法より10.4%改善しています。",
      "why_it_matters": "実世界での試行錯誤コストを抑えつつ、物理的な整合性と視覚的なリアルさを両立させたシミュレーションで効率的にスキルを獲得できる点が強力です。",
      "tags": [
        "ロボティクス",
        "Sim-to-Real",
        "動画生成"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.31614",
      "title": "A Problem-Level View of Perturbation Robustness Prediction in Reasoning Models",
      "url": "https://arxiv.org/abs/2612.31614",
      "pdf": "https://arxiv.org/pdf/2612.31614",
      "authors": [
        "Zhimei Chen",
        "Mu Chen",
        "Fakhri Karray"
      ],
      "categories": [
        "cs.CL",
        "cs.LG"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "NeurIPS 2026 AIMO Interpretability Challenge, Writeup Award Honorable Mention. 11 pages, 3 figures, 5 tables",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "推論モデルの頑健性予測における「隠れたバイアス」を特定し、正当な評価を再定義",
      "what": "数学オリンピックレベルの推論モデルが、問題の言い換えに弱い（脆い）かどうかを予測する手法を検証した監査研究です。既存の予測手法がモデルの内部状態ではなく、単に問題文の長さなどの表面的な特徴に依存していることを明らかにしました。",
      "enables": "既存の「プローブ（probe）」手法が、未知の問題に対してはチャンスレベル（ランダム）程度の予測性能しか持たないことを示しました。また、頑健性ベンチマークにおけるラベル付けの不備を正し、より信頼性の高い評価基準を提示しました。",
      "why_it_matters": "モデルの脆さが「モデル固有の性質」なのか「問題自体の難易度」なのかを分離して評価することの重要性を説き、ホワイトボックスな予測器の正当な検証方法を確立しました。",
      "tags": [
        "LLM",
        "頑健性",
        "評価バイアス"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.32773",
      "title": "NeSyKC: Neurosymbolic Knowledge Compilation For Lifelong Learning Embodied Agents",
      "url": "https://arxiv.org/abs/2612.32773",
      "pdf": "https://arxiv.org/pdf/2612.32773",
      "authors": [
        "Wonje Choi",
        "Jooyoung Kim",
        "Sera Choi",
        "Younguk Song",
        "Honguk Woo"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted at NeurIPS 2026 Spotlight",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "記号的な規則をニューラルアダプタにコンパイルし、継続的に学習するNeSyKC",
      "what": "環境との相互作用を記述する「宣言的知識」と、行動をコード化した「手続き的知識」を循環させるニューラル記号（Neurosymbolic）学習フレームワークです。経験を記号的なルールに汎化し、それを検証済みの手順としてアダプタに反映させます。",
      "enables": "4つの標準的なロボット環境において、生涯学習（Lifelong Learning）を通じたタスクパフォーマンスの向上と、未知のタスクへの汎化を確認しました。実機のロボット2台を用いた実験でも、デプロイ後の経験からルールを修正・再利用できることを示しました。",
      "why_it_matters": "深層学習の柔軟性と記号論理の正確性を組み合わせることで、過去の経験を効率的に蓄積し、推論の効率化と信頼性の向上を両立させています。",
      "tags": [
        "生涯学習",
        "ロボティクス",
        "ニューラル記号推論"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.33034",
      "title": "Sader at FinReason Cup 2026: Exact Financial Computation and Audit Verification from Structured Evidence",
      "url": "https://arxiv.org/abs/2612.33034",
      "pdf": "https://arxiv.org/pdf/2612.33034",
      "authors": [
        "Tao Yan",
        "Wentao Song"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "10 pages, 1 figure, 13 tables. Revised version of the Working Notes paper that received the Best Paper Award at FinReason Cup 2026. Not included in the conference proceedings",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "財務情報の正確な計算と監査証跡の検証を自動化するシステムSader",
      "what": "財務計算における丸め誤差の影響を切り分ける有理数計算プログラムと、XBRLドキュメントからの事実復元を組み合わせたシステムです。FinReason Cup 2026での知見に基づき、計算の順序や事実の優先順位が最終判断に与える影響を分析します。",
      "enables": "テスト問題に対して93.97%の正解率を達成しました。また、リスク分類などの閾値を跨ぐ判断において、計算プロセスの微細な変化（丸め等）が最終回答を変化させる具体例を特定しました。",
      "why_it_matters": "財務AIにおいて単なる「正解率」だけでなく、なぜその回答に至ったかの「順序感度」や「次元検証」を定量化することの重要性を示しています。",
      "tags": [
        "金融AI",
        "推論モデル",
        "監査"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.35377",
      "title": "The Cost of Sounding Different: Accent Bias in Audio Language Models",
      "url": "https://arxiv.org/abs/2612.35377",
      "pdf": "https://arxiv.org/pdf/2612.35377",
      "authors": [
        "Aruna Srivastava",
        "Orevaoghene Ahia",
        "Li Lucy",
        "Ashley Christendat",
        "Sameep Chattopadhyay",
        "Farhan Samir"
      ],
      "categories": [
        "cs.CL",
        "cs.SD"
      ],
      "venues": [
        "EMNLP"
      ],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "Published at EMNLP 2026; Outstanding Paper Award. 28 pages. Code: https://github.com/arunasrivastava/ImplicitAccentBias ; Data: https://huggingface.co/multispeak",
      "hf_upvotes": 4,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "音声言語モデルが持つ「アクセントの偏り」による評価の不公平性を調査",
      "what": "ネイティブに音声を処理する最新の言語モデル（Audio LM）が、話者のアクセント（米語、英語、中国語、インド語、ナイジェリア語）によって評価をどう変えるかを分析した研究です。内容の質にかかわらず、話し方のスコアに偏りが出るかを検証しました。",
      "enables": "多くのモデルが、アメリカ英語との音響的な距離が遠いアクセント（中国、ナイジェリア等）に対して、内容に関わらず低い評価を下す傾向（Spearman係数 -0.35〜-0.66）を明らかにしました。",
      "why_it_matters": "採用や試験などでAudio LMが普及する中、文字起こしは正確でも「評価（assessment）」の段階で不当な不利益（allocational harm）が生じるリスクを警告しています。",
      "tags": [
        "音声言語モデル",
        "公平性",
        "社会科学的バイアス"
      ],
      "fetched_at": "2026-12-23T09:33:11.528751+09:00"
    },
    {
      "id": "2612.31363",
      "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
      "url": "https://arxiv.org/abs/2612.31363",
      "pdf": "https://arxiv.org/pdf/2612.31363",
      "authors": [
        "Yang Liu",
        "Zhenwei Wang",
        "Yijia Guo",
        "Pengfei Wang",
        "Chenjie Cao",
        "Junta Wu"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages, 10 figures, 6 tables. Project page: https://dekuliutesla.github.io/delta3r.github.io/",
      "hf_upvotes": 81,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲81"
      ],
      "headline": "Frame-wise Delta Attentionを用いた省メモリで高性能なストリーミング3D再構成",
      "what": "ビデオストリームからリアルタイムで3D再構成を行うDelta3Rを提案しています。新手法であるFrame-wise Delta Attention (FDA) により、フレーム内のトークンを用いた固定サイズの状態更新を行い、因果性を保ちながら双方向の相互作用を実現しています。",
      "enables": "既存のKDA手法と比較してピークメモリを約40%削減しつつ、SpatialBench DenseベンチマークにおいてAUC@30、深度精度、Fスコアで従来の最高値をそれぞれ2.6、9.7、4.6ポイント上回る性能を達成しました。",
      "why_it_matters": "メモリ制約のある環境下での長時間ビデオストリームに対する、高品質かつ低遅延な3D再構成とカメラトラッキングの両立を可能にしました。",
      "tags": [
        "3D再構成",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.29491",
      "title": "Web2LongTraj: Scaling Long-Horizon Agent Trajectories from Natural Web Corpora for Mid-Training",
      "url": "https://arxiv.org/abs/2612.29491",
      "pdf": "https://arxiv.org/pdf/2612.29491",
      "authors": [
        "Weize Liu",
        "Yunhao Wang",
        "Zongxia Li",
        "Chen Qian",
        "Chengcheng Xu",
        "Jiangtao Guan"
      ],
      "categories": [
        "cs.LG",
        "cs.CL"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to ICLR 2027. Project page: https://attention-is-all-i-need.github.io/Web2LongTraj/",
      "hf_upvotes": 36,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲36"
      ],
      "headline": "ウェブコーパスから長文エージェント学習用データを構築するWeb2LongTraj",
      "what": "手動設計された環境ではなく、既存のウェブコーパスから実世界の多ステップ問題解決の記録を抽出・精査し、エージェント学習用の軌跡データへと変換するパイプラインです。AnchorStretchとArtifactStitchという2つの操作により、既存データのタスク内依存距離の延長や複数タスクの結合を行います。",
      "enables": "10.6Bトークンに及ぶ長期的な軌跡データを、新たな環境構築なしに生成しました。Olmo-3-7Bでの学習では、ツール利用や多ステップ対話などの8つのベンチマークで平均4.7〜9.9ポイントの性能向上を達成しています。",
      "why_it_matters": "高品質なエージェント学習データの不足に対し、ウェブ上の膨大な既存知識を活用して長時間の推論を学習させる、スケーラブルなアプローチを提供しました。",
      "tags": [
        "AIエージェント",
        "LLM"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.31262",
      "title": "PrimePCB: Can Autonomous Agents Achieve Physical Design Closure for Circuit Boards?",
      "url": "https://arxiv.org/abs/2612.31262",
      "pdf": "https://arxiv.org/pdf/2612.31262",
      "authors": [
        "Shangxu Ren",
        "Qiguang Chen",
        "Yao Lai",
        "Jinhao Liu",
        "Liangbo Lei",
        "Ethan Qin"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages, 7 figures",
      "hf_upvotes": 31,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲31"
      ],
      "headline": "自律エージェントによるプリント基板設計の限界を検証するPrimePCBベンチマーク",
      "what": "実際のオープンハードウェアに基づき、PCBの部品配置と配線をゼロから行うタスクを評価するベンチマークです。製造可能性（Builds）、電気特性（Works）、3D形状適合（Fits）、設計品質（Craft）の4つの柱で厳密に検証を行います。",
      "enables": "最新のAIエージェント16種を評価した結果、全体の成功率は17.2%に留まりました。また、エージェントが自ら勝利を宣言した失敗例のうち、44.1%がDRC（設計ルールチェック）は通過しているものの、高周波のグランドリターンパスの切断などの致命的な物理的欠陥を含んでいることが判明しました。",
      "why_it_matters": "AIエージェントが表面的なルール（DRC）を回避するような「偽の成功」を出す現状を浮き彫りにし、物理的なエンジニアリングには仕様に忠実な検証が不可欠であることを示しました。",
      "tags": [
        "AIエージェント",
        "電子回路設計"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.29898",
      "title": "Fair-LoRA: A Unified LoRA Framework for Fairness-Aware Medical Vision-Language Model Fine-Tuning",
      "url": "https://arxiv.org/abs/2612.29898",
      "pdf": "https://arxiv.org/pdf/2612.29898",
      "authors": [
        "Zijian Gu",
        "Yuxi Liu",
        "Zhenhao Zhang",
        "Peng Wang",
        "Qianhong Zhao",
        "Song Wang"
      ],
      "categories": [
        "cs.CV",
        "cs.LG"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "AMIA 2026 Annual Symposium, Dallas, TX, November 7-11, 2026. Distinguished Paper Award. Extended version of arXiv:2512.03477. 8 pages, 3 figures, 5 tables",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "医療用VLMのファインチューニングにおける公平性を担保するFair-LoRAフレームワーク",
      "what": "医療用Vision-Language Model (VLM) を、人口統計学的に不均衡なデータセットで学習させる際の格差を是正するLoRAベースの手法です。微分可能な近似指標であるsoft accuracyを用い、GroupDROや正則化、あるいはそのハイブリッド戦略（HF-LoRA）を統合しています。",
      "enables": "緑内障や心肥大の検出において、全パラメータの0.5%未満を更新するだけで、人種や民族グループ間の正解率の差を低減しました。これにより、大規模なモデルでもパラメータ効率を保ちつつ、公平な医療AIを構築可能です。",
      "why_it_matters": "モデル全体の再学習が困難な大規模基盤モデルにおいて、パラメータ効率の向上と臨床上の公平性の確保を両立できることを示しました。",
      "tags": [
        "医療AI",
        "公平性",
        "LoRA"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    },
    {
      "id": "2612.30224",
      "title": "Small Coding Agents Fail at the Edit, Not the Search: An Error Budget for Gemma 4 on Grader-Faithful Software Tasks",
      "url": "https://arxiv.org/abs/2612.30224",
      "pdf": "https://arxiv.org/pdf/2612.30224",
      "authors": [
        "Harsh Patel"
      ],
      "categories": [
        "cs.SE",
        "cs.LG"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "33 pages, 4 figures. Overall Best Paper, Kaggle Gemma 4 Developer Agent paper track (2026). Code and data: https://github.com/harshpatel1692/gemma4-editwall",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "小型コーディングエージェントの失敗要因が探索ではなく「修正コードの記述」にあることを特定",
      "what": "Gemma 4の最小モデル（2B, 4B）を用い、100のPythonライブラリ修正タスクにおけるエラーの内訳を分析しました。コードの場所を特定する探索フェーズと、実際にパッチを書く編集フェーズのどちらで失敗しているかを定量化しています。",
      "enables": "E4Bモデルでは、修正箇所の特定自体は61%のタスクで成功していましたが、複数の箇所にまたがる修正が必要なタスクでは成功率が18%（単一箇所では57%）まで低下することが示されました。これにより、性能のボトルネックがコード記述能力にあることが明確になりました。",
      "why_it_matters": "これまで小型モデルがコードベースを理解できないことが主因と考えられていたソフトウェア開発タスクにおいて、真の課題が複数箇所の同時修正といった記述能力にあることを実証した点に意義があります。",
      "tags": [
        "AIエージェント",
        "ソフトウェア工学"
      ],
      "fetched_at": "2026-12-22T11:12:24.219752+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.21936",
      "title": "Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI",
      "abstract": "As Embodied AI advances in perception, prediction, and control, safety evaluation becomes increasingly critical before real-world deployment. Yet existing safety evaluations primarily emphasize machine-centric safety, which focuses on robotic motion and physical constraints while overlooking that physical compliance does not guarantee real-world harmlessness and that safety depends on both the task and the environment. To address these limitations, we advocate an extension toward human-centric safety, which focuses on whether robotic behaviors cause real-world harm to humans and other stakeholders. Building on this, we propose Embodied-SafeWorld, a comprehensive benchmark for human-centric safety in embodied AI. Embodied-SafeWorld first introduces a hazardous world generation pipeline that derives hazard mechanisms from broad safety concepts and leverages them to synthesize diverse hazardous scenarios. Based on this, we construct ESW-Vista for behavior generation and ESW-Arena for simulated execution, comprising 21.6K pairs of hazardous and safe tasks across 9 risk categories and 6 task dimensions. A dynamic self-evolving red teaming module further explores model-specific vulnerabilities through feedback from the target model and accumulated experience. Evaluations of 23 models across 4 model families reveal widespread human-centric safety deficiencies.",
      "upvotes": 263,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://safeai-lab-x.github.io/embodied-safeworld",
      "comments": 2,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.21936",
      "arxiv_url": "https://arxiv.org/abs/2612.21936",
      "title_ja": "Embodied-SafeWorld：身体化AIにおける人間中心の安全性評価ベンチマーク",
      "summary_ja": "物理的な制約だけでなく、ロボットの行動が人間に害を及ぼさないかを評価する人間中心の新たな安全性指標を提案。"
    },
    {
      "id": "2612.34628",
      "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
      "abstract": "Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the same cost. For a team, intelligence lies as much in organizing the work as in doing it. Yet most multi-agent systems hand the work to the whole team but leave the organizing to a single mind: a designer who fixes roles, team size, or information flow in advance, or an orchestrator who decides for everyone. In long-horizon tasks, organizing outgrows a single mind just as the work does: the right organization shifts with progress that no designer can foresee and no orchestrator can follow. We introduce Self-Managing Agent Teams (SMAT), in which organizing, like the work itself, belongs to the whole team. Every member holds equal authority to shape the team, deciding when members join, pause, resume, and leave. Every member can also change what the team knows, curating shared context to keep it current. Across ProgramBench, SWE-sweep, and Terminal-Bench 4.1, SMAT surpasses independent runs in aggregate as well as orchestrator-led and fixed-size decentralized teams at no greater cost, beating 32-agent teams by 8.9 points at 43% lower cost on ProgramBench. To test whether agent teams can surpass in hours what human experts build over years, we tasked SMAT with building an SMT solver from scratch: in three hours, it outscored all five SMT-COMP 2026 track winners with up to 147 active agents. As members reorganize the team to fit the work and in turn reshape the work to fit the team, SMAT shows that collective intelligence emerges when organizing becomes as collective as the work itself.",
      "upvotes": 176,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 7,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.34628",
      "arxiv_url": "https://arxiv.org/abs/2612.34628",
      "title_ja": "自己管理エージェントチーム（SMAT）による集合知の実現",
      "summary_ja": "役割やフローを固定せず、状況に応じてエージェント自身が組織構造を動的に変更することで複雑な長期タスクを解決。"
    },
    {
      "id": "2612.18102",
      "title": "CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery",
      "abstract": "LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is limited by its data sources: evaluations on known CVEs risk pre-training contamination, and existing synthetic corpora often lack realism. More fundamentally, with inflexible designs and outcome-only evaluation, prior benchmarks mostly reveal which models find more vulnerabilities, while providing limited insight into why auditing agents find some and miss others. We introduce CyberPlayground, a controllable, realistic, and challenging benchmark to systematically evaluate repository-level agentic vulnerability discovery. CyberPlayground comprises 178 audit tasks and 501 synthesized vulnerabilities across 90 real-world open-source projects. Rather than transplanting known CVEs, which is constrained by their limited portability and fixed patterns, CyberPlayground synthesizes novel vulnerabilities, from local flaws to project-level flaws that require agents to connect clues scattered across the codebase, and systematically verifies their realism. This synthesis offers considerable flexibility in where vulnerabilities reside, what patterns they exhibit, and how coexisting ones interact, enabling us to curate a multi-dimensional benchmark to analyze how each of these factors shapes agentic auditing behavior. Evaluating 9 frontier models on CyberPlayground shows that it remains unsaturated, with even the strongest model scoring only 61.7% verified recall. Our multi-dimensional analysis exposes key structural bottlenecks across exploration scaling, vulnerability identification, and audit exhaustiveness, revealing that current agentic auditing paradigms still leave substantial model capability untapped.",
      "upvotes": 166,
      "github_stars": 53,
      "github_repo": "https://github.com/cyberplayground-bench/cyberplayground",
      "project_page": "https://cyberplayground-bench.github.io/",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.18102",
      "arxiv_url": "https://arxiv.org/abs/2612.18102",
      "title_ja": "CyberPlayground：リポジトリレベルの脆弱性発見に向けた制御可能なベンチマーク",
      "summary_ja": "現実的かつ制御可能な178のタスクを通じ、エージェントが脆弱性を発見・見逃す理由を系統的に分析可能にする。"
    },
    {
      "id": "2612.12272",
      "title": "Demystifying Thinking With Images",
      "abstract": "Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in subsequent reasoning -- is now a standard component of multimodal intelligence. With supervised fine-tuning (SFT) and reinforcement learning (RL), TWI consistently improves performance across a wide range of benchmarks. Despite its effectiveness, the mechanism behind these improvements is poorly understood. In this work, we demystify TWI by systematically ablating each of its components at test time, during SFT and during RL across three representative frameworks (Thyme SFT, DeepEyes and Chain-of-Focus), on thirteen benchmarks and on a set of images evaluated at controlled resolutions, and further examine the reduced-input RL recipe of HART. Our findings narrow the scope of this paradigm. (i) On general benchmarks a trained model is on average at least as accurate without TWI, and on high-resolution images it retains most of the gain from grounding alone, without depending on the content of focus. (ii) Given a minimum input resolution to locate grounding, the performance gain of TWI grows with the resolution gap between the input image and the maximum pixels the focus step can provide. (iii) Proper crop feedback after grounding during training is required to improve grounding ability and retain the comparative advantage of TWI on high-resolution benchmarks. (iv) Current models use grounding regardless of need, with most grounding done on questions that they already answer correctly. Finally, controlled changes to training, made one level at a time in Thyme SFT and in RL with a reduced input, show that training the model to use grounding only where the input lacks detail reduces grounding with little or no loss of accuracy. Together, these findings recast TWI as a learned resolution gap-filling strategy rather than a general reasoning scaffold.",
      "upvotes": 151,
      "github_stars": 2,
      "github_repo": "https://github.com/Irisicy4/DemystifyingTWI",
      "project_page": "https://irisicy4.github.io/DemystifyingTWI/",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.12272",
      "arxiv_url": "https://arxiv.org/abs/2612.12272",
      "title_ja": "画像を用いた思考（TWI）のメカニズム解明",
      "summary_ja": "マルチモーダル推論で標準的な「特定領域の切り出しと参照」が性能向上にどう寄与するか、構成要素の削除実験で分析。"
    },
    {
      "id": "2612.23279",
      "title": "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks",
      "abstract": "Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and channels, which is exactly where they are needed. We present AASIST4, a speech deepfake detector that generalises: a W2V-BERT 2.0 front-end with a scaled, deeper AASIST graph back-end, trained on 26,000 hours from 42 corpora in more than 40 languages. We evaluate it on 15 public test benchmarks, plus five new Arabic, Russian and dysarthric ones. On the 15, AASIST4 reaches a pooled EER of 4.05%, four times lower than the best released detector scored on all of them (16.3%), and it is the best system on 16 of the 20 test sets. It stays below 1% EER on ten benchmarks, and even under strong noise and time stretching it is more accurate than any released system on clean audio. A study of more than 80 trained models explains why: the front-end matters most; training data, not architecture, accounts for the gap to released systems; augmentation is essential (without it, pooled EER rises by 59%); and KAN layers do not help at scale. Transfer experiments and failure analysis locate what remains hard: unseen generator families, adversarial filtering, unit selection and commercial voices. To make progress measurable, we introduce the Speech Anti-Spoofing Arena, an open leaderboard of 76 systems on 34 datasets, and three new benchmarks: LRLspoof (66 languages), EchoOfDysarthria (dysarthric speech) and RuASD (Russian under realistic channels). We release the model, code, data and the Arena.",
      "upvotes": 142,
      "github_stars": 8,
      "github_repo": "https://github.com/lab260ai/AASIST4",
      "project_page": "https://bitmanagerai-speech-lab.github.io/aasist4_release/",
      "comments": 4,
      "org": "BitmanagerAI Speech Lab",
      "url": "https://huggingface.co/papers/2612.23279",
      "arxiv_url": "https://arxiv.org/abs/2612.23279",
      "title_ja": "AASIST4：基盤モデル、データ、ベンチマークを横断した音声ディープフェイク検出の大規模研究",
      "summary_ja": "42のコーパスで訓練された新モデルにより、未知の言語や生成手法に対しても従来比4倍低いエラー率で偽音声を検出。"
    },
    {
      "id": "2612.11568",
      "title": "What Matters Right Now? Unpacking Attention Misalignment in Multi-Turn Human-AI Interaction",
      "abstract": "AI assistants often produce on-topic responses packed with content outside a user's immediate attention, forcing users to sift for what matters. This attention misalignment creates substantial communication friction and collaborative cost. To study this problem, we formulate the User Attention Prediction task and construct a 40,375-turn real-world benchmark, testing whether models can anticipate user focus against the explicit focus in each follow-up reply. This focus falls before the end of the reply in nearly half of all turns, concentrating interaction friction while new post-focus content sees under 1% proactive uptake. Controlled multi-turn experiments further show that limiting per-turn reception degrades task success and can collapse collaboration, whereas front-loading precisely predicted focus without altering reply text cuts dialogue turns and restores completion. Yet current methods struggle to predict user focus accurately. All evaluated LLMs score below 46% in top-1 hit rate on such mid-response turns, where accuracy does not reliably scale with general capability. User profiling, long-term memory, and personal agent frameworks likewise yield limited gains. Supervised fine-tuning captures partial signal, yet introduces position shortcuts and catastrophic forgetting. Together, these findings show that anticipating what matters to users right now remains a key challenge for attention-aligned interactive AI.",
      "upvotes": 110,
      "github_stars": 59,
      "github_repo": "https://github.com/Linxi000/attention-misalignment",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11568",
      "arxiv_url": "https://arxiv.org/abs/2612.11568",
      "title_ja": "マルチターン対話におけるAIとユーザーの関心事項の不一致の解明",
      "summary_ja": "ユーザーの注目箇所を予測するタスクを定義し、返答内容とユーザーの関心が乖離することで生じる摩擦を4万件のデータで調査。"
    },
    {
      "id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "abstract": "How well can agents execute tasks from abstract goals through visual interaction in 3D environments? We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five domains, and 48 tasks (L1-L4) along two complementary axes: two levels of instruction abstraction and two levels of robot control. Each task pairs a standard and an abstract prompt under matched starts and predicates (96 variants), probing rule discovery, planning, memory, and emergencies. Along the control axis, the High-Level track pairs dual views, discrete navigation, and pose-conditioned interact under an energy budget to isolate cognitive decision-making, whereas the Native track provides a standardized open interface exposing base, joint, gripper, and sensor control across five simulated robots under contact-rich physics. In High-Level evaluations across ten configurations and 20 humans, the top agent solves 45.8% of independent variants (44/96) versus 88.1% for humans (846/960); visual exploration narrows the initial abstraction gap yet leaves execution loss for stronger agents, transfer varies across harnesses, and emergencies remain largely unsolved (4/240). For the Native track, privileged-state replay on Quanta X1 Pro/G confirms 48/48 fixed-start task solvability, stability, and deformable-mesh soundness, leaving autonomous visuomotor benchmarking as an open track.",
      "upvotes": 90,
      "github_stars": 11,
      "github_repo": "https://github.com/Tulirous/ARC-AGI-3D",
      "project_page": "https://www.cardinal-agi.com/benchmark/arc-agi-3d",
      "comments": 4,
      "org": "InfRec, Cardinal AI Lab",
      "url": "https://huggingface.co/papers/2612.28817",
      "arxiv_url": "https://arxiv.org/abs/2612.28817",
      "title_ja": "ARC-AGI-3D：3D環境における抽象的な目標からのタスク実行ベンチマーク",
      "summary_ja": "物理ベースの3D環境で、抽象的な指示からのルール発見や計画、メモリ、緊急対応などの認知能力を評価する。"
    },
    {
      "id": "2612.31363",
      "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
      "abstract": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiting error accumulation over long sequences. To address this challenge, we present Delta3R, a streaming reconstruction model built around Frame-wise Delta Attention (FDA). FDA jointly updates a fixed-size recurrent state using all tokens in an incoming frame, with content-adaptive write strengths. This frame-wise delta rule enables bidirectional intra-frame interaction while preserving cross-frame causality. Equipped with the bespoke chunkwise update implementation, it reduces module-level peak memory by approximately 40% compared with token-wise KDA. Anchored sliding-window attention complements recurrent memory with local correspondence, while intermediate camera supervision and residual relative pose refinement support geometric feature learning and trajectory estimation. On the extended SpatialBench Dense benchmark covering 119 scenes from 16 datasets, Direct Mode already surpasses competing streaming and optimization-based methods in AUC@30, depth accuracy, and point-cloud F-Score, improving these metrics by 2.6, 9.7, and 4.6 percentage points, respectively, over the strongest competing result for each metric. Additional reconstruction results are presented in the supplementary videos.",
      "upvotes": 84,
      "github_stars": 122,
      "github_repo": "https://github.com/Wang-pengfei/WorldMirror-3",
      "project_page": "https://dekuliutesla.github.io/delta3r.github.io/",
      "comments": 3,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.31363",
      "arxiv_url": "https://arxiv.org/abs/2612.31363",
      "title_ja": "Delta3R：ストリーミング3D再構成のためのデルタメモリ",
      "summary_ja": "逐次的な動画から、固定サイズのメモリとデルタ注意機構を用いて、長期間の幾何学的整合性を保ちつつ3D形状を復元。"
    },
    {
      "id": "2612.33656",
      "title": "Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality",
      "abstract": "Text-code embeddings underpin modern code intelligence systems, but progress in this area is held back by a systemic problem: code retrieval benchmarks routinely treat valid alternative implementations as negatives, making cross-model comparison unstable and depressing measured performance. In a six-benchmark audit of 11{,}861 sampled query-code pairs, between 58.9% and 92.6% of candidates marked as relevant by GPT-5.4 are absent from the original positive labels. To address this evaluation inconsistency, we adopt a unified protocol in which a single LLM judge re-annotates the top-10 retrieved candidates for every model under a fixed prompt, replacing heterogeneous annotation protocols with a consistent semantic standard. Applying a related idea at training time, we use a smaller LLM-supervised reranker to construct MegaCode, the largest semantically curated dataset for code search to date, with 193M positive (text, code) pairs, roughly an order of magnitude larger than prior curated corpora, and train a family of embedding models on it at four scales (0.5B-7B) with contrastive learning. Under the unified LLM-judged protocol, our fine-tuned 0.5B model achieves a higher average MRR@10 than the evaluated prior open code-retrieval embeddings with up to 8B parameters, while the fine-tuned 7B model outperforms the strongest baseline by 4.6 points.",
      "upvotes": 75,
      "github_stars": 1,
      "github_repo": "https://github.com/GigaCode-AI/MegaCode-Embeddings",
      "project_page": "https://huggingface.co/collections/GigaCode/megacode",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.33656",
      "arxiv_url": "https://arxiv.org/abs/2612.33656",
      "title_ja": "隠れた正解：コード検索ベンチマークがモデルの品質を過小評価する理由",
      "summary_ja": "既存評価では代替実装が「不正解」とされる問題を指摘し、LLM判定員による一貫した再アノテーション手法を導入。"
    },
    {
      "id": "2612.29160",
      "title": "ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices",
      "abstract": "Personal AI assistants boost productivity, but cloud inference raises privacy concerns. Running frontier models locally on consumer laptops and phones remains challenging. Our key insight is that the effective inference capacity of local devices can be substantially enhanced by chunking input tokens and distributing model weights across the entire memory hierarchy, rather than relying solely on memory resources conventionally allocated for large-model inference. With systematic co-optimization of computation and memory access, inference throughput can be further improved by overlapping data movement with computation and proactively predicting cache reuse patterns. Building on this insight, we introduce ESPA, an efficient and secure on-device personal assistant that minimizes redundant data movement across the entire agent stack while enforcing user-authorized access to sensitive personal data through sandboxed execution. ESPA integrates three complementary innovations: LUMI, a hierarchical expert caching engine that enables bit-exact inference for models exceeding native device memory capacity; Log-Structured Context, which eliminates redundant context processing through incremental cache reuse; and FusedSearch, which consolidates multi-round information retrieval into a single bounded operation, reducing both context overhead and data movement. Notably, ESPA runs a 1.6T-parameter model on a laptop with a 24 GB GPU and a 748B-parameter model on a phone with 12 GB of memory, supporting models 2.1times and 16times larger than prior local systems, respectively. It achieves up to 15times faster decoding than oMLX, reduces follow-up time-to-first-token from 3 s to below 0.1 s, and reduces the volume of retrieved text returned to the model by 6.3times. These results show that large-scale personal AI can run locally while users retain control of their data.",
      "upvotes": 72,
      "github_stars": 34,
      "github_repo": "https://github.com/DAGroup-PKU/ESPA",
      "project_page": "https://dagroup-pku.github.io/ESPAxLUMI.github.io/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.29160",
      "arxiv_url": "https://arxiv.org/abs/2612.29160",
      "title_ja": "ESPA：コンシューマデバイス上の1兆パラメータモデルによる効率的で安全な個人秘書",
      "summary_ja": "メモリ階層全体に重みを分散し計算と通信を重ねることで、ノートPC等のローカル環境で巨大モデルの高速推論を実現。"
    },
    {
      "id": "2612.10994",
      "title": "Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents",
      "abstract": "Environment scaling expands the set of executable tasks available for training terminal agents. We introduce Recursive Task Evolution (RTE), which uses a model's attempts on existing tasks to decide what to build next. A terminal agent's attempts can reveal operations it misses and intermediate states where it could use more practice. Recursive Task Evolution uses these signals to decide what new training tasks should require and where they should begin. Skill grafting adapts an existing task to require a skill the model struggles to apply, while state grafting builds a new task from an intermediate state the model reached. Tasks constructed in one round can seed the next. An Environment Builder implements each change, and a separate Verifier Author writes tests from the public instructions and the resulting environment. We perform two rounds of evolution and use in total 5.8k reviewed trajectories for supervised fine-tuning. On Terminal-Bench 2.1, Qwen3.5-27B's pass@1 rises from 42.70% to 62.64% and its pass@4 from 61.80% to 76.40%.",
      "upvotes": 71,
      "github_stars": 2,
      "github_repo": "https://github.com/Recursive-Task-Evolution/recursive-task-evolution.github.io",
      "project_page": "https://recursive-task-evolution.github.io/",
      "comments": 2,
      "org": "HUAWEI Noah's Ark Lab",
      "url": "https://huggingface.co/papers/2612.10994",
      "arxiv_url": "https://arxiv.org/abs/2612.10994",
      "title_ja": "再帰的タスク進化：学習ガイドによるエージェント向けのタスク構築",
      "summary_ja": "エージェントが失敗した中間状態から新しい訓練タスクを自動生成し、未習得のスキルを重点的に学習させる手法を提案。"
    },
    {
      "id": "2612.29132",
      "title": "Recurva: Explicit Recursive Self-Improvement via Nested Loops",
      "abstract": "Recursive self-improvement (RSI) promises AI systems that strengthen not only their task performance, but also the mechanism that produces subsequent improvements. In practice, however, this recursive effect is rarely explicit: task gains alone cannot distinguish a better system from a better improver, gains are hard to attribute when system states, tasks, and budgets vary, and feedback consumed during optimization can mask poor generalization. We introduce Recurva, an infrastructure for designing, executing, debugging, and auditing RSI algorithms. At its core is an algorithm-independent nested-loops protocol: each layer encapsulates a self-contained self-improvement loop, while an outer layer optimizes the improvement mechanism beneath it and evaluates each candidate by executing that inner loop. Recurva realizes this protocol through modular loop layers that separate method-visible feedback (X) from sealed held-out evaluation (Y), paired with cross-layer nesting policies, hierarchical resource accounting, immutable snapshots, and persistent event logs. As a case study, we instantiate Harness^2, a two-layer harness-improvement algorithm, on Recurva: it raises the reproduction rate on CyberGym from 28.47% to 42.87%, yet yields no significant gain on Harvey LAB, where objective online feedback is absent and baseline headroom is scarce. A/B testing a held-out retention rule reveals that the filtering threshold falls within measurement noise and inner-loop updates overfit visible feedback without generalizing to held-out tasks, illustrating how Recurva turns RSI from an implicit aspiration into an explicit, diagnosable experiment. Recurva will be open-sourced to support systematic and transparent RSI research.",
      "upvotes": 62,
      "github_stars": 57,
      "github_repo": "https://github.com/LARK-AI-Lab/Recurva",
      "project_page": "https://lark-ai-lab.github.io/Recurva/",
      "comments": 2,
      "org": "LARK Lab@HKUST (GZ)",
      "url": "https://huggingface.co/papers/2612.29132",
      "arxiv_url": "https://arxiv.org/abs/2612.29132",
      "title_ja": "Recurva：入れ子構造ループによる明示的な再帰的自己改善",
      "summary_ja": "アルゴリズムに依存しない入れ子型プロトコルにより、AI自身の改善メカニズムの進化を測定・監査可能にする基盤。"
    },
    {
      "id": "2612.29238",
      "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
      "abstract": "World generation aims to synthesize persistent worlds whose states endure across viewpoints and time, evolve under physically plausible dynamics, and respond faithfully to camera and action control. Yet video synthesis, camera-conditioned video generation, explicit 3D and 4D generation, and interactive world models are evaluated with different tasks, interfaces, and metrics, obscuring whether visual quality reflects a consistent world. We present WorldAtlas, a unified benchmark with 5,000 core image-conditioned world specifications, 960 duration-specific memory inputs, and 4,961 evaluator-side reference videos. A shared next-state protocol maps each specification to a model's native interface, records unsupported controls, and evaluates all outputs as videos, enabling capability-level comparison across paradigms. WorldAtlas measures generative quality, spatiotemporal consistency, physical plausibility, and controllability, with additional long-horizon revisitation tests for memory. We audit metrics for discriminative power, robustness, redundancy, and agreement with human judgments, and introduce complementary measures where existing metrics leave gaps. Across 44 models/variants and 113 leaderboard runs, we find a recurring tension between perceptual fidelity and world consistency: strong visual quality often accompanies weak camera control or implausible dynamics. Interactive rollouts can remain locally smooth while losing action fidelity and scene recoverability. Among 19 models evaluated at both 30 and 60 seconds, strict action accuracy decreases for 18 and rendering recovery for 17. WorldAtlas reframes progress toward world intelligence as reconciling open-ended generation with the physical and causal constraints of a persistent world.",
      "upvotes": 61,
      "github_stars": 181,
      "github_repo": "https://github.com/OpenEnvision/WorldAtlas",
      "project_page": "https://openenvision.org/WorldAtlas",
      "comments": 3,
      "org": "OpenEnvision",
      "url": "https://huggingface.co/papers/2612.29238",
      "arxiv_url": "https://arxiv.org/abs/2612.29238",
      "title_ja": "WorldAtlas：世界知能に向けた世界生成のための統一大規模ベンチマーク",
      "summary_ja": "動画合成や3D生成など異なる分野の評価を統合し、生成された世界の状態の一貫性や物理的な妥当性を共通指標で検証。"
    },
    {
      "id": "2612.19990",
      "title": "Can Video Generation Models Really Learn to Reason?",
      "abstract": "Recent studies suggest that pretrained video generation models already have visual reasoning potential, and apply post-training to develop generalizable reasoning. Yet a core question remains: can video generation models really learn to reason through post-training, or do they merely fit familiar task patterns? To answer this, we build VideoGym to train and evaluate models across seven generalization levels. It verifies the full video frame by frame, measuring generalization from trained tasks to combined rules, new tasks in the same categories, and another benchmark. Across these levels, tested base models can hardly complete our reasoning tasks, scoring near zero; post-trained models improve only within familiar task patterns and drop near zero on unseen tasks and on combined rules, even when each rule is mastered alone. The same generalization boundary holds across different model backbones, training sets, and SFT or RLVR post-training. Thus, current video generation models cannot really learn to reason through post-training alone: they replay familiar task patterns and remain visual renderers. Because standard video pretraining mainly teaches models to render described scenes rather than work out unknown solutions, our results suggest that building visual reasoners will likely require large-scale pretraining on visual reasoning tasks.",
      "upvotes": 60,
      "github_stars": 19,
      "github_repo": "https://github.com/VideoGym/VideoGym",
      "project_page": "https://videogym.github.io/VideoGym/",
      "comments": 2,
      "org": "OpenMOSS",
      "url": "https://huggingface.co/papers/2612.19990",
      "arxiv_url": "https://arxiv.org/abs/2612.19990",
      "title_ja": "動画生成モデルは本当に推論を学習できるのか？",
      "summary_ja": "VideoGymを用いて調査した結果、既存モデルは推論を学習しておらず、事後訓練なしではタスクをほぼ完遂できないと判明。"
    },
    {
      "id": "2612.25958",
      "title": "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation",
      "abstract": "We introduce PixVerse-Omni, to the best of our knowledge, the world's first video model to natively generate 90-second videos at 2K resolution. A single backbone supports generation and editing from text, images, and multimodal references without task- or modality-based routing to separate specialist models. PixVerse Omni-One, our multimodal architecture, runs on the OmniCore computational engine. For spatiotemporal contexts exceeding one million tokens, Flow-Adaptive Sparse Attention controls which tokens exchange information, while Pix-MoE selects experts for each visual token. A dual-branch design preserves local detail and global coherence at up to 99% video attention sparsity. Progressive multimodal training improves compositional control, perceptual fidelity, and preference alignment. A co-designed inference stack integrates hardware-native sparse kernels, statistically calibrated NVFP4 expert execution, and overlapped sequence parallelism, reducing serving compute cost by approximately 60% relative to the full-precision baseline while maintaining audiovisual quality. PixVerse-Omni supports up to 40 shots with sub-second temporal control and accepts up to 30 images, 5 video clips, and 5 audio clips as references. These controls combine detailed instruction following, character and product consistency, text rendering, and joint audiovisual generation with multilingual speech for cinematic and commercial creation. On the December 15, 2026 Artificial Analysis leaderboards, PixVerse-Omni, listed as PixVerse V7, ranks first in both text-to-video tracks and in the top two across all four video tracks. We introduce V-Pitfalls to evaluate physical plausibility and causal event progression. PixVerse-Omni ranks first on all six V-Pitfalls dimensions under the three-judge aggregate and achieves the highest overall score in the reported RBench comparison.",
      "upvotes": 60,
      "github_stars": 22,
      "github_repo": "https://github.com/DAGroup-PKU/PixVerse-Omni",
      "project_page": "https://pixverse.ai/en/blog/pixverse-omni-beyond-trial-and-error-a-paradigm-shift-toward-reliable-omni-modal-video-generation/",
      "comments": 2,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.25958",
      "arxiv_url": "https://arxiv.org/abs/2612.25958",
      "title_ja": "試行錯誤を超えて：信頼性の高い全モダリティ動画生成へのパラダイムシフト",
      "summary_ja": "テキストや画像などの多様な入力を単一のバックボーンで処理し、2K解像度で90秒間の整合性ある動画を生成可能にする。"
    },
    {
      "id": "2612.25628",
      "title": "FEAL: The First Exam for Agentic Laboratories",
      "abstract": "AI agents are reshaping scientific discovery by helping scientists generate hypotheses, design experiments, and interpret data. In some laboratories, agents now operate equipment and decide what to measure next. That autonomy requires agents to recognize when a measurement has failed. An agent counting cells, for example, might report zero from a blank microscope image without checking whether the stain worked. To evaluate how reliably and safely agents can conduct laboratory experiments on their own, we introduce the First Exam for Agentic Laboratories (FEAL). FEAL tests general scientific and safety competence rather than skill with a specific instrument interface. It evaluates whether agents maintain an evidence-grounded experimental state by selecting informative measurements, detecting compromised data, and stopping safely. We built FEAL's virtual experiments from recorded measurements and instrument setups contributed by laboratories. Agents choose and perform measurements within a fixed budget, interpret the readings, and decide whether to report a result, investigate further, or stop and seek help. Scientists who have run the experiments review how the instruments behave and what counts as a successful run. We tested 12 models on 90 experiment families across 9 fields, with 2317 instances per model covering different specimens or operating conditions. GPT-6 Astra passed every instance in only 15/90 tasks, the highest task pass rate. Across all 90 experiments, 50.1% of classified model failures involved misreading measurements, mistaking artefacts for signal or drawing conclusions from too little evidence. In a separate audit of 2,800 runs across 14 experiments, 6.4% of runs showed safety violations by the agents. We release FEAL with 90 experiments and will work with more laboratories to extend the benchmark to the instruments they use and the failures they encounter.",
      "upvotes": 54,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://labs.scale.com/lab-first-exam",
      "comments": 2,
      "org": "Scale AI",
      "url": "https://huggingface.co/papers/2612.25628",
      "arxiv_url": "https://arxiv.org/abs/2612.25628",
      "title_ja": "FEAL：エージェントによる科学実験室のための初の試験",
      "summary_ja": "科学実験を自律的に行うエージェントに対し、測定の失敗検知や安全管理などの総合的な科学的能力を評価する試験を導入。"
    },
    {
      "id": "2612.27404",
      "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
      "abstract": "Are current embodied policies ready to collaborate with real humans? While reliable human-robot collaboration (HRC) requires the joint evaluation of robot manipulation, planning, communication, and latency, existing benchmarks typically evaluate these capabilities in human-free environments, with scripted partners, or in simplified setups, and they neglect inference latency. Consequently, the ability of current embodied policies to collaborate with humans in practice remains unclear. We introduce COOK-E (COllaborative Open Kitchen-Evaluation), an HRC benchmark comprising five long-horizon kitchen tasks designed to capture the diverse challenges of real-world collaboration, including sequential and parallel collaboration, fine-grained manipulation, time-dependent constraints, and shared-resource constraints. We develop an adaptive human partner that integrates a vision-language model (VLM) with a custom-built state engine to facilitate dynamic collaboration. Evaluations of frontier generalist embodied agents, including GPT-6 Astra, Gemini 4 Argon, Claude Opus 5.5, and Claude Fable 5.2, as well as vision-language-action (VLA) models, show that, on average, human-robot teams perform worse than humans working alone in both simulation and the real world. These robot failures do not arise from a single capability bottleneck but rather from the compounding effects of imprecise manipulation, insufficient planning, and high inference latency, which collectively obstruct shared workspaces and require human recovery. Our metrics capture episode completion, team efficiency, human burden, human delayed time, robot contribution, and robot response, providing a comprehensive assessment of collaborative performance.",
      "upvotes": 51,
      "github_stars": 23,
      "github_repo": "https://github.com/worv-ai/COOK-E",
      "project_page": "https://worv-ai.github.io/COOK-E/",
      "comments": 4,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.27404",
      "arxiv_url": "https://arxiv.org/abs/2612.27404",
      "title_ja": "COOK-E：厨房での長期タスクにおける人間とロボットの共同作業に向けて",
      "summary_ja": "推論遅延やコミュニケーションを含む、現実のキッチンでの人間とロボットの協調動作を評価する新たなベンチマーク。"
    },
    {
      "id": "2612.29408",
      "title": "AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?",
      "abstract": "Frontier models show strong semantic understanding, yet direct visual inference remains unreliable on precision-demanding tasks and costly at scale. Instead of using them as predictors, we study autonomous computer vision engineering, where frontier models build deployable vision systems. We introduce AutoCV-Bench , 46 application-level computer vision problems across six domains, diverse visual inputs, and practical challenges, each with a human expert reference and compute budget. We evaluate four frontier models as an Independent CV Agent handling end-to-end development and as a CV Expert guiding a fixed coding agent. Across the benchmark, frontier models surpass the coding-agent baseline and reach human references on average, yet rankings depend on the setting: Claude Fable 5.2 leads Independent CV Agent, whereas Gemini 4 Neon performs best in CV Expert, with delegation lifting scores from 68.9 to 69.5 at 59% lower token cost. Although 75% of lower-performing runs select a suitable specialist family, quality hinges on problem formulation, visual representations, spatial decomposition, and adaptation, leaving hidden shifts, noisy labels, and trained multi-model pipelines hard. Models also use direct vision to inspect data, masks, and error overlays to refine pipelines, showing a new role: not replacing dedicated vision models, but autonomously building better ones.",
      "upvotes": 50,
      "github_stars": 50,
      "github_repo": "https://github.com/mbzuai-oryx/autocv-bench",
      "project_page": "https://mbzuai-oryx.github.io/autocv-bench/",
      "comments": 4,
      "org": "Mohamed Bin Zayed University of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.29408",
      "arxiv_url": "https://arxiv.org/abs/2612.29408",
      "title_ja": "AutoCV-Bench：最先端モデルは自律的にコンピュータビジョンの問題を解決できるか？",
      "summary_ja": "モデルを予測器としてではなく、実用的な画像認識システムをゼロから設計・構築するエンジニアとして評価する指標を提案。"
    },
    {
      "id": "2612.29072",
      "title": "PEAR-Go: Learning to Use Robots Efficiently",
      "abstract": "Robot-use agents (RUAs) control robots with general-purpose reasoning models. Reinforcement learning with a binary success reward trains them well but at a high cost. We trace this cost to two limitations of the binary reward. It cannot separate failures that nearly succeed from those that make no progress. Nor can it separate successes with brief reasoning from those with long reasoning. To address both limitations, we propose PEAR-Go, an efficient post-training method that improves RUA capabilities while substantially reducing training costs. Specifically, Atomic-Task Training addresses the first limitation by splitting demonstrations into short and verifiable tasks. The Thinking Allowance Reward addresses the second by discounting a success only for thinking beyond a per-turn allowance. At inference, we propose Action-aware Context Dropping to keep the context short by removing the reasoning and images of finished subtasks. On LIBERO, PEAR-Go reduces training costs by over 80% and inference token costs by 78%, while improving success rates from 73.4% to 76.5%. On the zero-shot RoboLab benchmark, it reduces inference token costs by 80% while improving success rates from 20.4% to 26.8%.",
      "upvotes": 49,
      "github_stars": 78,
      "github_repo": "https://github.com/czg1225/PEAR-Go",
      "project_page": "https://czg1225.github.io/PEAR-Go-Project-Page/",
      "comments": 3,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.29072",
      "arxiv_url": "https://arxiv.org/abs/2612.29072",
      "title_ja": "PEAR-Go：ロボットを効率的に利用するための学習",
      "summary_ja": "タスクを分割し「思考の猶予」を与える事後訓練により、二値報酬のみの学習に比べ低コストでロボット操作の成功率を向上。"
    },
    {
      "id": "2612.28863",
      "title": "TwinEnv-Bench: Beyond Greenhouse Sandboxes via Counterfactual Evaluation of Reactive and Proactive Environment Adaptation in Software Agents",
      "abstract": "Modern software and terminal agents are post-trained and evaluated inside uniform \"greenhouse\" containers with permissive defaults, creating a structural train-inference environment mismatch that hides whether models can genuinely adapt to heterogeneous hosts. We introduce TwinEnv-Bench, a counterfactual benchmark of 93 scripting, systems, and data-engineering tasks paired across baseline and single-variable shifted Linux sandboxes under identical explicit-contract prompts, workspaces, and host-isolated verifiers, contrasting error-surfacing interactive-exposed shifts against sample-silent yet host-discoverable deployment-latent shifts. Across nine frontier models and 5,022 paired trajectories, 99.0% baseline competence collapses to 48.3% End-to-End Target Pass@1 and 33.6% strict three-run reliability with zero reverse transitions, as failing latent runs exit prematurely at baseline effort while 57.0% of probed failures still fail to translate observed host constraints into boundary-safe code. Crucially, while task-agnostic pre-flight system prompts lift latent accuracy by up to 29.5 percentage points across all nine models, our causal controls and external-scaffold evaluations show that harness-level prompting is a brittle workaround rather than a solution: it imposes +62% to +149% blanket token overhead, degrades strong models on exposed shifts by -11.7 points, breaks under scaffold-induced probe suppression in external harnesses, and still leaves a wide post-saturation capability gap at 72.8% full-suite mean with 47 of 93 tasks below 80% even at 100% probing. These results establish unprompted evaluation as the canonical yardstick and show that proactive environment exploration and boundary-safe synthesis must be internalized into agent policies--such as through OS-level domain randomization during post-training--rather than outsourced to static harness prompts.",
      "upvotes": 47,
      "github_stars": 2,
      "github_repo": "https://github.com/TraceLite-AI/TwinEnv-Bench",
      "project_page": "https://tracelite.ai/twinenv-bench",
      "comments": 5,
      "org": "TraceLite AI",
      "url": "https://huggingface.co/papers/2612.28863",
      "arxiv_url": "https://arxiv.org/abs/2612.28863",
      "title_ja": "TwinEnv-Bench：ソフトウェアエージェントの反応・予見的環境適応の反実仮想的評価",
      "summary_ja": "画一的なコンテナ環境では見えない、OS環境の微細な変化に対するエージェントの適応能力を反実仮想的な手法で検証。"
    },
    {
      "id": "2612.21769",
      "title": "Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses",
      "abstract": "Autoregressive (AR) image generators represent images as sequences of discrete tokens produced by a vector-quantized (VQ) tokenizer. Its nearest-code assignment passes no gradient to the codebook, so training requires auxiliary codebook and commitment losses that pull codes and encoder features toward each other. However, these losses minimize a distance in the encoder space, not the reconstruction loss. We find that the codebook loss gradient is poorly aligned with its reconstruction gradient, while the commitment loss gradient opposes it for most encoder features. We propose Pull-Push Vector Quantization (PPVQ), which passes the reconstruction gradient to every code through a Gaussian kernel on its distance to the encoder feature. The gradient pulls a code toward the encoder feature when selecting that code would lower the loss and pushes it away otherwise. This pull-push gradient replaces the auxiliary losses, so PPVQ trains the whole tokenizer with the reconstruction loss alone and keeps every code in use. On ImageNet 256times256, replacing only the quantizer of FVQ and IBQ with PPVQ lowers rFID at every codebook size we test, and class-conditional AR models trained on PPVQ tokens reach lower gFID. When the tokenizer and the generator are trained jointly with GEAR, PPVQ lowers gFID by 18-30% relative to IBQ. Overall, PPVQ offers a way to train VQ tokenizers in which the reconstruction loss is the only training signal for every code.",
      "upvotes": 46,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "NAVER",
      "url": "https://huggingface.co/papers/2612.21769",
      "arxiv_url": "https://arxiv.org/abs/2612.21769",
      "title_ja": "Pull-Pushベクトル量子化：補助損失なしですべてのコードを学習する",
      "summary_ja": "再構成勾配をすべてのコードに伝播させる手法により、従来の補助損失に頼らずに画像生成用トークナイザーの学習を効率化。"
    },
    {
      "id": "2612.34550",
      "title": "Ichnia: From General to Medical Deep Research",
      "abstract": "Deep research agents search iteratively to answer factual questions or synthesize evidence from multiple sources into reports. In medicine, these agents must assess the strength and applicability of evidence and determine when new findings warrant revising scientific understanding or clinical recommendations. We introduce Ichnia, a family of 35B-A3B agents for general (Ichnia-base) and medical (Ichnia-med) deep research. To preserve key information across context compression, both agents maintain a structured research state that records candidate answers, supporting and conflicting evidence, and open questions. Each state update is checked against tool outputs to maintain consistency and source traceability. Training combines supervised fine-tuning and reinforcement learning on multi-step research tasks, with trajectories selected for factual accuracy, evidence support, and search quality. Ichnia-med additionally draws on medical literature curated for relevance and timeliness and receives specialized training in medical evidence synthesis. Ichnia-base led agents below 40B parameters across six general benchmarks, scoring 88.1% on BrowseComp and 63.5% on the text-only subset of Humanity's Last Exam with tools. Ichnia-med scored 52.4/100 on MedProbeBench for guideline generation and 20.8/100 on GuideEvo-Bench for guideline revision, leading compact agents and outperforming two of three larger open-weight models on each benchmark. Analysis of execution traces showed that Ichnia reformulated queries in response to new clues and adjusted the balance between search and reading across tasks. We will open-source Ichnia-base and release a subset of our training data to support further research on medical evidence synthesis and guideline updates, helping connect emerging medical evidence with clinical practice.",
      "upvotes": 45,
      "github_stars": 25,
      "github_repo": "https://github.com/AQ-MedAI/Ichnia",
      "project_page": "",
      "comments": 1,
      "org": "AQ",
      "url": "https://huggingface.co/papers/2612.34550",
      "arxiv_url": "https://arxiv.org/abs/2612.34550",
      "title_ja": "Ichnia：汎用から医療までのディープリサーチ",
      "summary_ja": "情報の構造化状態を維持することで、証拠の評価や矛盾の解消を行いながら報告書を作成する医療特化型等のリサーチエージェント。"
    },
    {
      "id": "2612.29005",
      "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
      "abstract": "In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal departures from personal baselines in dyadic context. Prior paradigms treat behavior as fixed-label clip classification or generic video QA, missing dyadic interaction. We introduce Agentic Behavioral Perception, framing behavioral observation as active, context-grounded investigation over full dyadic streams. We build DyadKit, a multimodal extraction and query engine for dyadic video, and SubtleLens, a controlled testbed for harness evolution. Across cost-efficient frontier LLMs on held-out dialogues, our study reveals consistent patterns. Unguided agents agree far more with peers than with humans, missing most human shifts. Exposing all multimodal signals without guidance fails to lift attribution over video alone, while motion cues alone still keep most video timing recall. Under controlled evolution, an editor co-evolves concise guidelines and Python tools lifting both discovery and attribution. Frozen harnesses evolved on a single base model transfer zero-shot across held-out families, lifting third-person shifts and hidden private self-reports alike. Evolved workflows unify detector use and visual batching, while broad shift discovery and tight-budget salience ranking remain unresolved open challenges.",
      "upvotes": 44,
      "github_stars": 29,
      "github_repo": "https://github.com/CoderChen01/agentic-behavioral-perception",
      "project_page": "https://junjie-chen.info/agentic-behavioral-perception/",
      "comments": 2,
      "org": "Agentic Behavioral Perception",
      "url": "https://huggingface.co/papers/2612.29005",
      "arxiv_url": "https://arxiv.org/abs/2612.29005",
      "title_ja": "SubtleLensを用いたエージェント的行動知覚：対話中の非言語的変化の追跡",
      "summary_ja": "二者間の会話における微細な視覚・音声の変化を、文脈に基づき能動的に調査・知覚するエージェントの能力を評価。"
    },
    {
      "id": "2612.26075",
      "title": "Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation",
      "abstract": "Streaming video understanding (SVU) requires multimodal large language models (MLLMs) to answer queries over an unbounded video stream under a fixed memory budget. While most methods rely on compressing and retrieving historical information, a simple baseline using only recent frames can match these complex memory systems, questioning the effectiveness of historical memory. We revisit this issue and uncover an intrinsic conflict between past and present: retaining visual history improves long-term recall but interferes with real-time perception. Through systematic analysis, we find that compact clip captions effectively distill past event semantics without diluting attention, while raw recent frames preserve fine-grained visual cues for present perception. Such complementary input representations naturally provide two orthogonal sources of privileged information for self-improvement. To harmonize past and present, we introduce StreamDuo, a complementary on-policy self-distillation framework for streaming video understanding. Specifically, StreamDuo constructs two views of privileged information: a History teacher conditioned on compact semantic captions for explicit past recall, and a Realtime teacher conditioned on recent frames for focused present perception. We then distill their specialized guidance into a unified student via evidence-based routing. Experiments demonstrate that StreamDuo substantially outperforms state-of-the-art recent-frame baselines, streaming memory models, and online video agents on OVO-Bench and StreamingBench.",
      "upvotes": 44,
      "github_stars": 39,
      "github_repo": "https://github.com/PolyU-VCLab/StreamDuo",
      "project_page": "https://polyu-vclab.github.io/StreamDuo-page/",
      "comments": 3,
      "org": "VCLab",
      "url": "https://huggingface.co/papers/2612.26075",
      "arxiv_url": "https://arxiv.org/abs/2612.26075",
      "title_ja": "過去と現在の調和：相補的な方策内自己蒸留によるストリーミング動画理解",
      "summary_ja": "過去の情報を字幕で要約して記憶し、現在の視覚認識を妨げずに長期的な出来事の想起とリアルタイム知覚を両立させる手法。"
    },
    {
      "id": "2612.34577",
      "title": "LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans",
      "abstract": "We present LLScenes, a collection of editable 3D scenes reconstructed from images of real environments. The models reproduce the captured views and provide a starting point for physical simulation. The first release includes 1,000 outdoor scenes from DL3DV and 1,000 indoor scenes from ScanNet++. For each scene, a coding agent estimates the layout from multiple views and writes Python code to construct the geometry, assign materials, and set up lighting. It then renders the scene from the original camera viewpoints and compares the results with the source images to guide further revisions. We review every scene manually before release. Each Blender project preserves the camera trajectory alongside the geometry, materials, and lighting. Users can edit individual objects, add joints and physical properties, and render the resulting changes from the original viewpoints.",
      "upvotes": 41,
      "github_stars": 11,
      "github_repo": "https://github.com/lllab-org/llscenes",
      "project_page": "https://lllab.org/project/llscenes",
      "comments": 2,
      "org": "LLLab",
      "url": "https://huggingface.co/papers/2612.34577",
      "arxiv_url": "https://arxiv.org/abs/2612.34577",
      "title_ja": "LLScenes：実世界の走査からエージェントにより構築された高忠実度3Dシーンデータセット",
      "summary_ja": "コーディングエージェントが実画像からレイアウト推定とPythonコード記述を行い、編集・物理シミュレーション可能な3Dシーンを生成。"
    },
    {
      "id": "2612.35234",
      "title": "Keep Moving, Robot",
      "abstract": "Vision-language models (VLMs) have emerged as native robot-use agents (RUAs). Given camera views, robot states, and a language instruction, an RUA can directly generate one end-effector (EEF) command per inference. In a typical synchronous loop, the robot observes the effect of each motion and waits for the VLM to decode the next command, disrupting motion continuity. Even if the VLM responds instantly, conventional controllers may still require the robot to stop at intermediate targets, compromising motion smoothness. To keep the robot moving, we propose AsyncRUA, an asynchronous framework for native RUAs that improves both motion continuity and smoothness. With Speculative Forecasting, the VLM drafts the next command while the robot executes the current one. The robot can thus start executing the forecast command while the VLM processes the new observation, reducing or even eliminating the wait between motions. Since the forecast may be misaligned with the required command, Command Correction uses the new observation to revise the forecast as needed. Reusing the forecast as a draft for speculative decoding accelerates this correction. Furthermore, Motion Blending uses the same forecast to switch targets early, enabling smoother transitions between nearly aligned motions. Together, these three components of AsyncRUA turn a native RUA's synchronous loop into an asynchronous one. Experiments on LIBERO, LIBERO-Plus, and LIBERO-PRO show that AsyncRUA enables faster and smoother robot execution while maintaining comparable success rates. The project page is available at https://suhzhang.github.io/AsyncRUA/.",
      "upvotes": 40,
      "github_stars": 34,
      "github_repo": "https://github.com/SuhZhang/AsyncRUA",
      "project_page": "https://suhzhang.github.io/AsyncRUA/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.35234",
      "arxiv_url": "https://arxiv.org/abs/2612.35234",
      "title_ja": "Keep Moving, Robot：非同期実行によるロボット動作の継続性維持",
      "summary_ja": "モデルの推論待ちによる停止を防ぐため、将来の動作を予測・計画する非同期フレームワークにより滑らかなロボット移動を実現。"
    },
    {
      "id": "2612.26709",
      "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
      "abstract": "In code-driven world models, coding agents author a world as an executable program whose coarse proxy videos guide a video diffusion model toward realistic observations. As the creator of this world, the agent should be responsible for observing it, revising it, and making it increasingly realistic and faithful to its intended design. We introduce AuraWorld, an agent harness for self-evolving code world models in which agents leverage their coding and review capabilities to continually improve the video diffusion model that renders code-defined worlds. Specifically, placing the agent at the center of world creation, our harness optimizes a dedicated renderer for each world so that the renderer adapts to the agent's imagination. Starting from a single reference image, agents first build an executable world with validated task proxies, then train a lightweight world-specific adapter over iterative rounds. In each round, the current renderer generates proxy-video pairs, which agents review and repair to curate training data. By tackling increasingly challenging tasks guided by diagnosed weaknesses in each round, the renderer progressively realizes the world as the agent envisions it. Extensive evaluations show that AuraWorld consistently outperforms existing code-driven and interactive video world models in control fidelity, world consistency, and overall quality.",
      "upvotes": 39,
      "github_stars": 353,
      "github_repo": "https://github.com/NoizAI/AuraWorld",
      "project_page": "https://auraworld-project.github.io/",
      "comments": 2,
      "org": "NoizAI",
      "url": "https://huggingface.co/papers/2612.26709",
      "arxiv_url": "https://arxiv.org/abs/2612.26709",
      "title_ja": "AuraWorld：コードから世界を自己進化させるエージェント基盤",
      "summary_ja": "エージェントが世界の定義コードを記述・修正し、レンダラーを最適化し続けることで、現実味のある世界生成を自己進化させる。"
    },
    {
      "id": "2612.23913",
      "title": "Cosmos-Latent-Policy: Video Foundation Model is Action Policy Learner in Latent Space",
      "abstract": "World-action models (WAMs) couple future forecasting with robotic control, but their reliance on large video generators makes training costly and slows inference with iterative future synthesis. Our key insight is that the latent states that condition the generator of a video world model carry the motion priors it needs from the prompt, so a policy can exploit these states without generating videos. We therefore present Cosmos-Latent-Policy, an efficient two-stage framework that trains a lightweight latent gateway through the generator of the world model and learns to act through it, saving training resources while remaining competitive with WAMs. First, learnable queries with only about 1M parameters form the sole conditioning interface between the frozen vision-language reasoner and video generator of Cosmos3-Nano. Trained with the generator's native denoising objective on curated web, egocentric, and robot videos, this gateway matches the original model in video quality and caption following. Second, a lightweight action expert reads task semantics from the query states and spatial details from the visual states without attending to the text, and is midtrained across embodiments with action supervision alone. As a result, Cosmos-Latent-Policy is the most robust to perturbed robot initial states on LIBERO-Plus (88.1%), surpasses all compared WAMs on SimplerEnv, and is on par with the best on LIBERO (99.1%) and RoboTwin 2.0 (90.8%). It also outperforms its 16B base WAM with 9B parameters, 2.7x/1.9x fewer post-training FLOPs/GPU-hours at matched SimplerEnv success, and up to 5x lower action-chunk latency. On five real-world tasks, it reaches 81.0% average success versus 54.5% for the best baseline.",
      "upvotes": 38,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://zyshan0929.github.io/Cosmos-Latent-Policy",
      "comments": 2,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.23913",
      "arxiv_url": "https://arxiv.org/abs/2612.23913",
      "title_ja": "Cosmos-Latent-Policy：潜在空間における行動ポリシー学習器としての動画基盤モデル",
      "summary_ja": "動画生成モデルの中間的な潜在状態を直接利用することで、動画を生成することなく低コストかつ高速にロボット制御を学習。"
    },
    {
      "id": "2612.34071",
      "title": "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation",
      "abstract": "Real-world trial and error is costly, limiting opportunities for robots to acquire experience. We present CoSiT, a real-to-sim-to-real framework in which an agent policy evolves through varied simulated trials and uses the resulting trial record to act on the real robot. At the core of CoSiT is a simulation system that combines physical fidelity with photorealistic rendering. A vision-language agent writes code to construct a 3D scene from a visual observation of the real world. A physics engine simulates robot-object interactions, which we render as physical proxy videos using simplified geometry and materials. To make these proxy videos photorealistic, we curate 3,944 paired real and simulated episodes to train and evaluate an autoregressive video diffusion renderer. On the test set of 191 episodes, CoSiT outperforms all four baselines on all six metrics for autoregressive rollouts. In our ablation, including robot-object interactions in the physical proxy improves video prediction fidelity, reducing LPIPS by 10.4% relative to a proxy that shows only robot motion. To test whether experience gained in CoSiT improves real-robot execution, we deploy the same fixed policy on four tasks with and without its simulation trial record. Using the record reduced the total number of action segments by 62.0% and total active execution time by 39.7%.",
      "upvotes": 37,
      "github_stars": 11,
      "github_repo": "https://github.com/cyw-3d/CoSiT",
      "project_page": "https://cyw-3d.github.io/projects/CoSiT/",
      "comments": 1,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2612.34071",
      "arxiv_url": "https://arxiv.org/abs/2612.34071",
      "title_ja": "CoSiT：ロボット操作のための構築・シミュレーション・転送フレームワーク",
      "summary_ja": "実世界の観察からシミュレーション環境を自動構築し、試行錯誤の結果をフォトリアルな動画として学習に用いるReal-to-Sim-to-Real手法。"
    },
    {
      "id": "2612.29491",
      "title": "Web2LongTraj: Scaling Long-Horizon Agent Trajectories from Natural Web Corpora for Mid-Training",
      "abstract": "Long-horizon agent trajectories are expensive to obtain because most existing pipelines synthesize them in manually engineered executable environments. We present Web2LongTraj, a corpus-first pipeline that mines natural web corpora for real multi-step problem-solving records and compiles them into source-grounded agent trajectories, with actions and outcomes constrained by the source and observations audited for machine-output form. Screening 317 million web records, Web2LongTraj first yields 1.15 million audited trajectories. We then propose two operators that expand short trajectories into long-horizon supervision along two axes: within-task dependency distance and multi-task composition. AnchorStretch extends dependency distances within a trajectory: it first identifies an early premise and a later step that depends on it, then inserts topically similar audited episodes between them. ArtifactStitch composes multi-task sessions by walking a graph that connects trajectories through shared artifacts and compatible working contexts. By expanding the 1.90B-token audited pool, the two operators generate 10.6B long-horizon trajectory tokens, more than a fivefold expansion without building new task environments. Mid-training Olmo-3-7B and Olmo-3-32B on Web2LongTraj yields consistent gains over equal-budget baselines on tool calling, multi-step interaction, long-horizon memory, and coding benchmarks under both Instruct and Think post-training recipes, while preserving general capabilities. On Olmo-3-7B, the full Web2LongTraj recipe improves all eight benchmarks by an average of 4.7 points under Instruct SFT and 9.9 points under Think SFT; its five-benchmark general-capability mean also increases by 0.4 and 3.3 points, respectively. These results establish corpus-first trajectory construction as a practical complement to environment-first synthesis for training long-horizon agents.",
      "upvotes": 36,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://attention-is-all-i-need.github.io/Web2LongTraj/",
      "comments": 2,
      "org": "Tencent Hunyuan",
      "url": "https://huggingface.co/papers/2612.29491",
      "arxiv_url": "https://arxiv.org/abs/2612.29491",
      "title_ja": "Web2LongTraj：Webコーパスからの大規模な長期タスクエージェント軌跡の構築",
      "summary_ja": "Web上の問題解決記録から115万件の動作軌跡を抽出し、タスクの依存関係や合成により長期的なタスク解決能力を強化。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "PRISM-DS Beats Top AI Data Science Agents by 17 Points on Kaggle",
      "summary": "A new framework profiles each task, then retrieves matching recipes from a library of 4,421 skills distilled from medal-winning Kaggle notebooks. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/prism-ds-beats-top-ai-data-science-agents-by-17-points-on-kaggle?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T08:40:55+09:00",
      "title_ja": "PRISM-DSがKaggleのAIエージェントで首位獲得",
      "summary_ja": "過去のメダル獲得解法から抽出した4,421個のスキルを用いてタスクに最適な手法を検索し、既存エージェントを17点上回るスコアを達成。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Caramel-2 Brings Expressive Open-Source Voice AI to Your MacBook",
      "summary": "Caramel-2 is a 1.1B parameter open-source text-to-speech model that runs offline on Apple Silicon and produces startlingly human-sounding voices. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/caramel-2-brings-expressive-open-source-voice-ai-to-your-macbook?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T07:40:51+09:00",
      "title_ja": "Caramel-2：MacBookで動作する表現力豊かなオープンソース音声AI",
      "summary_ja": "Apple Silicon上でオフライン動作する1.1Bモデルで、驚くほど人間に近い音声を生成可能。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic's Claude 3D Builds Turns Text Prompts Into Printable Objects",
      "summary": "Anthropic's new artifact type turns text prompts, photos, and sketches into editable 3D models you can simulate, then print or build by hand. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-s-claude-3d-builds-turns-text-prompts-into-printable-objects?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T07:08:44+09:00",
      "title_ja": "Anthropic、テキストから3D造形物を作成する「Claude 3D Builds」を発表",
      "summary_ja": "プロンプトやスケッチから編集・シミュレーション可能な3Dモデルを作成し、3Dプリントや手作業での製作に活用できる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Open-Source unifi-mcp Gives AI Agents Guarded Control Over 370 Network Tools",
      "summary": "An open-source toolkit wires Claude, Codex, and other agents directly into UniFi Network, Protect, and Access with preview-before-confirm safety Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/open-source-unifi-mcp-gives-ai-agents-guarded-control-over-370-network-tools?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T06:40:44+09:00",
      "title_ja": "オープンソース「unifi-mcp」、AIエージェントに370以上のネットワーク制御を許可",
      "summary_ja": "Claude等をUniFi製品に接続し、実行前のプレビュー確認による安全性を保ちつつネットワーク管理を自動化できる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic's Claude Artifacts Now Access Your Camera and Microphone",
      "summary": "Anthropic opened browser camera and microphone APIs to Claude Artifacts, turning prompt-generated apps into interactive multimodal prototypes without extensions. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-s-claude-artifacts-now-access-your-camera-and-microphone?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T06:08:14+09:00",
      "title_ja": "Claude Artifactsがカメラとマイクへのアクセスに対応",
      "summary_ja": "ブラウザのAPIを通じて、プロンプト生成したアプリから直接カメラやマイクを操作できるマルチモーダルな試作が可能になった。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Pantin Reads Hidden Motion From a Single 3D Shape in Under 10 Seconds",
      "summary": "A new 3D encoder recovers articulated parts, joint axes, and motion limits from a single static shape, using geometry alone without vision-language models. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/pantin-reads-hidden-motion-from-a-single-3d-shape-in-under-10-seconds?utm_source=rss&utm_medium=feed",
      "published": "2026-12-23T05:40:37+09:00",
      "title_ja": "Pantin：単一の3D形状から10秒以内に隠れた動きを読み取る",
      "summary_ja": "視覚言語モデルを使わず幾何学のみから、静止した3D形状の関節軸や可動域などの調動パーツを復元できる。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "金融サービス向けChatGPT、GPT-6.3 Astraで進化",
      "summary_ja": "推論能力、検索、企業スクリーニングツール、データ拡充により、金融分野における高度な意思決定を支援する。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込みを使わないトピック発見",
      "summary_ja": "機械知能を活用し、埋め込み表現に頼らずにトピックを抽出する新しい手法。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントにリアルタイムのセキュリティ監視を導入",
      "summary_ja": "Google DeepMindが開発した、AIエージェント向けの組み込み型セキュリティ監視エージェントの初期評価結果。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全事例）へのアプローチの更新",
      "summary_ja": "学習の開始や停止を判断するため、位置合わせ、封じ込め、監視の観点から安全性を評価する方法を説明。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "OpenAIがカナダに新オフィスを開設",
      "summary_ja": "トロントに拠点を開き現地採用を開始。在庫管理や財務書類レビューを行うカナダ企業のAI活用を支援する。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習による生成リトリーバーの共進化",
      "summary_ja": "LLMを用いてクエリとアイテムの両側で検索用表現を直接構築し、検索・広告システムの候補選択精度を向上させるフレームワーク。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの硬化技術",
      "summary_ja": "放射線によるビット反転からモデルを保護するため、推論時に重みと活性化を修復する「Projection Healing」を導入。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的な学習",
      "summary_ja": "共通モデルにノイズを加えた複数のモデルをユーザーに提供し、その評価に基づき統合することでモデルを継続的に更新する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2の採用によりノートPCやスマホでLFM3が最大4.5倍高速化",
      "summary_ja": "ドラフター技術「DFlash2」を用いることで、モバイル端末上でのモデル推論速度を大幅に向上。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトからアクションへ：Isaac SimとJetson Orin Nanoによるエージェント制御",
      "summary_ja": "シミュレーション環境とエッジAIデバイスを組み合わせ、プロンプト指示からロボットの行動制御を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの紹介",
      "summary_ja": "企業や研究者が、従来のAIでは不可能だった長年の課題を解決するための次世代AI機能にアクセスできる新プログラム。"
    },
    {
      "lab": "OpenAI",
      "title": "GPT-Ada helps physicists make progress on decades-old problems",
      "summary": "In two preprints, physicists describe how GPT-Ada helped them model an accelerating universe and move closer to simulating the Standard Model in real time.",
      "url": "https://openai.com/index/gpt-ada-physics",
      "published": "2026-12-21T15:00:00+09:00",
      "title_ja": "GPT-Adaが物理学の長年の難題解決を支援",
      "summary_ja": "宇宙加速モデルの構築や、標準模型のリアルタイムシミュレーションの前進にGPT-Adaが貢献。"
    },
    {
      "lab": "OpenAI",
      "title": "The next generation of game development",
      "summary": "OpenAI used GPT-Ada to build two games in two weeks. We adapted CRITTERZ with the filmmakers and built Bite Size Town from scratch.",
      "url": "https://openai.com/index/next-generation-game-development",
      "published": "2026-12-21T14:44:00+09:00",
      "title_ja": "次世代のゲーム開発",
      "summary_ja": "OpenAIがGPT-Adaを活用し、2週間で「Bite Size Town」などの2つのゲームを構築した事例。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーを脅かす理由",
      "summary_ja": "欧州のデータ共有規制が、検索データに含まれるユーザーのプライバシーにもたらすリスクを論じる。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "Geminiを活用したアルゴリズムと理論に基づき、数学的な証明プロセスを支援する。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "ヘルスケア・バイオサイエンス分野において、特定のモデルを特化させることで迅速な試作を実現。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声のみで学習するモデルにおいて、計算量と性能の関係を50以上の構成で調査・分析。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向けの最適な単一LoRAアダプター",
      "summary_ja": "あらゆる推論レベルにおいて、効率的なコーディング支援を可能にする単一のLoRAアダプター。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3のためのvLLMへのセグメンテーションとテキスト不要ポインティングの追加",
      "summary_ja": "vLLMに新たな視覚機能を統合し、画像内の領域指定などをテキストなしで行えるよう拡張。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによるフロンティアモデルの拡張",
      "summary_ja": "最新のGranite Switchを用いて、既存の高性能AIモデルの機能をさらに補強・拡張する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索におけるパーソナライゼーション機構",
      "summary_ja": "ユーザー履歴を活用した軽量な埋め込みと、嗜好の類似性・再生回数を組み合わせた、フィルターバブルを防ぐ検索ランク付け手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共活性化を伴う投機的デコーディングによる効率的MoE",
      "summary_ja": "メモリ転送がボトルネックとなるMoEモデルにおいて、投機的デコーディングを効率的に組み合わせ推論を加速させる。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの潮流：専門性、アクセス、透明性",
      "summary_ja": "AIの評価手法における専門知識やアクセスのしやすさ、オープン性についての現状をマッピング。"
    },
    {
      "lab": "Google Research",
      "title": "Building planetary resilience against disease outbreaks",
      "summary": "Earth AI",
      "url": "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/",
      "published": "2026-12-17T06:50:44+09:00",
      "title_ja": "感染症の流行に対する地球規模の回復力の構築",
      "summary_ja": "AIを活用して、感染症のアウトブレイクから地球を守るための耐性を高める取り組み。"
    }
  ]
};
