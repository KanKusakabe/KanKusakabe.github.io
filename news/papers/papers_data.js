window.papersData = {
  "updated_at": "2026-12-24 09:28 JST",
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
      "id": "2612.36560",
      "title": "End-to-End Polynomial-Time Deep Neural Network Construction via Cascaded Layer-Wise Extremum Alignment",
      "url": "https://arxiv.org/abs/2612.36560",
      "pdf": "https://arxiv.org/pdf/2612.36560",
      "authors": [
        "Shengjian Chen"
      ],
      "categories": [
        "cs.LG",
        "cs.NE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "3. 7 pages, 5 figures, 3 tables. Companion paper to arXiv:2507.03885 and arXiv:2612.32998. Reproducible code is available at https://github.com/ShengjianChen0524/Dynamic-Extremum-Mapping",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "we resolve this open bottleneck by introducing Cascaded Layer-Wise HES, an end-to-end polynomial-time algorithm that constructs multi-layer networks sequentially",
      "signals": [],
      "headline": "Cascaded Layer-Wise HES：誤差逆伝播を用いない多層ニューラルネットワークの多項式時間構築",
      "what": "勾配を用いた反復的な誤差逆伝播（Backpropagation）を使わず、各層を順次決定論的に構築するアルゴリズムです。中間層の構築における非凸な課題を、アンカーの階層化と線形計画法による勾配の継承、曲率の符号保存によって解決しています。",
      "enables": "10-class UCI Digitsなどのデータセットにおいて100%の決定論的収束を保証し、従来の手法と比較して構築速度を最大4.70倍向上させ、ピーク時の層幅を55%削減しました。",
      "why_it_matters": "ニューラルネットワークの重み決定を学習プロセスから決定論的な多項式時間のアルゴリズム構築へと変換する、根本的に新しいアプローチです。",
      "tags": [
        "ニューラルネットワーク",
        "最適化",
        "機械学習理論"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37426",
      "title": "Beyond the Smoothness-Recall Paradox: Dual-Regime Composable NTK Memory for Long-Context Transformers",
      "url": "https://arxiv.org/abs/2612.37426",
      "pdf": "https://arxiv.org/pdf/2612.37426",
      "authors": [
        "Xiaoyu Li",
        "Chiwun Yang",
        "Penghao Jiang",
        "Zheng Gao",
        "Jiaojiao Jiang"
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
        "new",
        "sota"
      ],
      "star_quote": "Duo-NTK (8.0x) ranks first on LongBench across both 7B/8B models (32.45 and 34.99)",
      "signals": [],
      "headline": "Duo-NTK：ロングコンテキストTransformer向けのデュアル体制メモリ圧縮",
      "what": "KVキャッシュをコンパクトなパラメータに圧縮する際、情報の滑らかさと再現性のトレードオフを解消する、学習不要かつ閉形式のメモリ手法です。KVヘッドを「ストリーミング用（分散型）」と「検索用（スパース型）」に分離し、それぞれに適した圧縮アルゴリズム（Cholesky NTK等）を適用します。",
      "enables": "Llama-3.1-8Bにおいて、従来の3.6倍から9.0倍少ないメモリ消費で16Kのコンテキストに対する高い再現性を維持し、LongBenchでトップの性能を記録しました。",
      "why_it_matters": "メモリ消費量を一定（O(1)）に保ちつつ、事実の取り出しやマルチホップ推論に必要な詳細情報を損失なく保持する、長文処理の新しい道を開きます。",
      "tags": [
        "LLM",
        "ロングコンテキスト",
        "メモリ効率化"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37478",
      "title": "PACE: Probabilistic Atom Coding and Entropy-Aware Selection for Zero-Shot Codebook-Based Video Compression",
      "url": "https://arxiv.org/abs/2612.37478",
      "pdf": "https://arxiv.org/pdf/2612.37478",
      "authors": [
        "Mattia Mondino",
        "Gabriele Spadaro",
        "Marco Grangetto",
        "Attilio Fiandrotti"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "26 pages, including supplementary material",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "it saves 18% and 17% in BD-rate (PSNR) and 22% and 19% (LPIPS) over GVCC with the lexicographic code",
      "signals": [],
      "headline": "PACE：ゼロショットのコードブックベース動画圧縮におけるエントロピー認識型選択",
      "what": "学習済み拡散モデルを動画コーデックとして利用する手法で、デノイジング過程から各コード（アトム）の選択確率を予測し、算術符号化を用いる適応型エントロピー符号を導入しました。ビットレートと歪みのバランスを最適化するラグランジュ基準によるアトム選択を行います。",
      "enables": "追加学習やネットワークの変更なしで、既存のGVCC手法と比較してBD-rate（PSNR）を17-18%改善し、LPIPS指標では最大51%の削減を達成しました。",
      "why_it_matters": "生成モデルをそのまま圧縮に転用する手法において、レート歪み最適化（RDO）の概念を持ち込むことで、より高い圧縮率と画質の両立を可能にしました。",
      "tags": [
        "動画圧縮",
        "拡散モデル",
        "ゼロショット学習"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.35903",
      "title": "SAT Solving with Neural Cellular Automata",
      "url": "https://arxiv.org/abs/2612.35903",
      "pdf": "https://arxiv.org/pdf/2612.35903",
      "authors": [
        "Linus Eickhoff",
        "Ehsan Pajouheshgar",
        "Thomas Bourgeat",
        "Orr Paradise"
      ],
      "categories": [
        "cs.NE",
        "cs.AI",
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
      "star_quote": "We introduce CAssata, a neural cellular automaton that learns a 30K-parameter local rule for each problem family.",
      "signals": [],
      "headline": "CAssata：ニューラル・セル・オートマトンによるSAT問題の解法学習",
      "what": "命題論理の充足可能性問題（SAT）を解くための局所ルールを学習するニューラル・セル・オートマトンです。失敗した探索から「Hindsight Planting」や「Self-reduction Sampling」を用いて自己学習ターゲットを生成し、外部の正解データなしで学習します。",
      "enables": "学習時よりもはるかに大規模な1,000変数のランダム3-SAT問題において、従来のニューラルベースライン（23.4%）を大きく上回る40.1%の解決率を達成し、一部の古典的ソルバーよりも高速に動作しました。",
      "why_it_matters": "小規模な問題での失敗から汎用的なルールを学び、大規模で複雑な組合せ最適化問題に適用できるスケーラブルな学習型ソルバーの可能性を示しています。",
      "tags": [
        "SATソルバー",
        "ニューラル・セル・オートマトン",
        "組合せ最適化"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36607",
      "title": "Skydive-Neo: An Open-Source Native Full-Duplex Voice Computer-Use Agent",
      "url": "https://arxiv.org/abs/2612.36607",
      "pdf": "https://arxiv.org/pdf/2612.36607",
      "authors": [
        "Qize Yu",
        "Yue Chen",
        "Hongming Chen",
        "Ziteng Cui",
        "Minghua He",
        "Haojun Zhang"
      ],
      "categories": [
        "cs.SD",
        "cs.CL",
        "cs.HC"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "26 pages, 8 figures, 12 tables, including appendices. Project page: https://skywalker-yqz.github.io/Skydive-Neo/ Code: https://github.com/Skywalker-yqz/Skydive-Neo Model: https://huggingface.co/Skywalker0410/Skydive-Neo",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "demonstrated a major leap in desktop agency by uniting native voice interaction, live mid-task voice steering",
      "signals": [],
      "headline": "Skydive-Neo：全二重通信に対応したオープンソースの音声操作エージェント",
      "what": "ユーザーの音声を聞きながらリアルタイムでGUIを認識・操作できる全二重（Full-Duplex）エージェントです。凍結された27Bの視覚言語モデル（VLM）に、音声アダプタとマルチトークン予測（MTP）モジュールを統合し、音声と視覚の同期問題を解決しています。",
      "enables": "音声入力によるOS操作において、商用のクローズドソースモデル（Skydive）に迫る精度（約51.76% vs 60.00%）を達成し、最大662.6 TPSの高速な応答を実現しました。",
      "why_it_matters": "ターン制の待機時間を排除し、人間との自然な対話を通じたデスクトップ操作を可能にする、オープンかつ高性能な基盤モデルを提供します。",
      "tags": [
        "マルチモーダルLLM",
        "音声認識",
        "Computer Use Agent"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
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
      "id": "2612.35758",
      "title": "Just-in-Time Speculative Decoding",
      "url": "https://arxiv.org/abs/2612.35758",
      "pdf": "https://arxiv.org/pdf/2612.35758",
      "authors": [
        "Ayoub Hammal",
        "Pierre Zweigenbaum",
        "Caio Corro"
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
      "star_quote": "we introduce just-in-time speculative decoding, a novel approach to accelerate generation where the draft model is learned online during generation.",
      "signals": [],
      "headline": "Just-in-Time Speculative Decoding：オンライン学習による推論加速",
      "what": "事前学習済みのドラフトモデルを使わず、推論中にターゲットLLMの中間表現からカーネル回帰モデルを逐次学習する手法です。検証ステップごとにオンライン学習の目的関数の閉形式解を用いて、ドラフトモデルを効率的に更新します。",
      "enables": "オフライン学習なしで、0.6Bから70Bのパラメータを持つ7つのLLMにおいて2.0倍から2.7倍の生成速度向上を実現しました。既存の学習不要な手法を上回り、事前学習済みモデルを用いる手法に匹敵する性能を示しています。",
      "why_it_matters": "特定のモデルに依存する事前のドラフトモデル学習が不要になるため、あらゆるターゲットモデルに対して即座に適用可能な汎用性の高い高速化手法となります。",
      "tags": [
        "LLM",
        "推論加速",
        "Speculative Decoding"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.35826",
      "title": "Equilibrium of Thoughts: Reasoning as Iterative Stabilization Under Adversarial Probing",
      "url": "https://arxiv.org/abs/2612.35826",
      "pdf": "https://arxiv.org/pdf/2612.35826",
      "authors": [
        "Ning Liu"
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
      "star_quote": "We propose Equilibrium of Thoughts (EoT), which reframes reasoning as stabilization under adversarial probing",
      "signals": [],
      "headline": "Equilibrium of Thoughts：敵対的検証による推論の安定化",
      "what": "推論をステップごとの構築ではなく、敵対的プロンプトによる「安定化」として捉え直すフレームワークです。回答生成、最強の反論による攻撃、修正を繰り返し、批判側が認める「推論平衡」に達するまで反復します。",
      "enables": "32BモデルでAIMEベンチマークのスコアを20ポイント向上させ、特に推論モデルと批判モデルの誤差が重ならない組み合わせで最大の利得が得られることを示しました。ToT（Tree-of-Thoughts）との組み合わせではAIME-2024で93.3という高い精度を達成しています。",
      "why_it_matters": "一連の推論ステップにおける初期エラーの連鎖を防ぐことができ、批判側の能力を推論側の能力の代替として活用できる新しい推論パラダイムを提示しています。",
      "tags": [
        "LLM",
        "推論",
        "Prompt Engineering"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37213",
      "title": "What Transformer FFNs Never See: Theory, Diagnosis, and Lightweight Remediation",
      "url": "https://arxiv.org/abs/2612.37213",
      "pdf": "https://arxiv.org/pdf/2612.37213",
      "authors": [
        "Tinghe Zhang",
        "Yucheng Xiao",
        "Alex Lamb"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "NeurIPS 2026. 22 pages, 9 figures, 15 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Route-Aware FFN appends four compact routing statistics to each feed-forward block at under 1.1% extra parameters and recovers over 75% of that oracle gain.",
      "signals": [],
      "headline": "Route-Aware FFN：Transformerのアテンションによる情報の欠落を補う手法",
      "what": "Transformerのアテンション層において、異なるソースの単語が同一の表現に集約されてしまい情報の識別ができなくなる「ルーティング非識別性」の問題を理論的・実験的に指摘し、それを解決するために4つの軽量なルーティング統計量をFFNブロックに追加する手法です。",
      "enables": "BERT-Baseにおいて84%以上の自由度が失われていることを突き止め、提案手法によって言語モデルや翻訳、特にマルチホップ推論の性能を大幅に改善（シングルホップの6倍の利得）しました。",
      "why_it_matters": "モデルの深さや幅では解決できない構造的な情報損失を特定し、1.1%未満の極めて少ないパラメータ追加でモデルの推論能力を向上させることができます。",
      "tags": [
        "Transformer",
        "LLM",
        "アーキテクチャ"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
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
      "id": "2612.35966",
      "title": "Noise-conditioned Q-Adjoint Anchoring",
      "url": "https://arxiv.org/abs/2612.35966",
      "pdf": "https://arxiv.org/pdf/2612.35966",
      "authors": [
        "Sungyoung Lee",
        "Dongsu Lee",
        "Dongjun Kim",
        "Keshav K. Pingali"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.RO"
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
        "cap"
      ],
      "star_quote": "NQA is the first method to achieve an average success rate above 90% on one of the most challenging tasks in OGBench, humanoidmaze-giant-navigate.",
      "signals": [],
      "headline": "Noise-conditioned Q-Adjoint Anchoring：高効率かつ高精度なオフラインからオンラインへの強化学習",
      "what": "拡散モデルやフローポリシーを用いる強化学習において、Adjoint Matchingを利用して批判（critic）の勾配を伝播させるQ-Adjoint Anchoringと、リターン分布内の楽観的価値を推定するNoise-conditioned Q-Chunkingを導入した手法です。これにより多ステップの積分を不要にしつつ、ブートストラップ・バイアスを抑制します。",
      "enables": "ロボットの移動や操作タスクにおいて高い計算効率と性能を両立し、OGBenchの難関タスクhumanoidmaze-giant-navigateで初めて平均成功率90%以上を達成しました。",
      "why_it_matters": "生成ポリシーと分布的批判を組み合わせた手法の計算コストを大幅に削減しつつ、精度を向上させることで、実用的なロボット制御への適用を容易にします。",
      "tags": [
        "強化学習",
        "ロボティクス",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36570",
      "title": "DAGL: Direction-Aware Global-Local Modeling for Atmospheric Temporal Super-Resolution",
      "url": "https://arxiv.org/abs/2612.36570",
      "pdf": "https://arxiv.org/pdf/2612.36570",
      "authors": [
        "Siyuan Zhang",
        "Kenghong Lin",
        "Baoquan Zhang",
        "Shaocong Wu",
        "Yaqi Liu",
        "Yunming Ye"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027. 31 pages including supplementary material",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "DAGL achieves the best performance among all compared methods, reducing the normalized variable-averaged latitude-weighted RMSE by 10.5% compared with ModAFNO.",
      "signals": [],
      "headline": "DAGL：気象データの時間超解像のための方向を考慮した広域・局所モデリング",
      "what": "低時間解像度の気象データから中間状態を復元するために、全域的な変化と局所的な構造変化を統合してモデル化する手法です。全域的なスペクトル混合と、近傍の状態関係や相対的な方向に適応する方向認識型局所インタラクションを組み合わせています。",
      "enables": "ERA5データセットを用いた実験において、既存のModAFNOと比較して緯度加重RMSEを10.5%削減し、最高水準の復元精度を達成しました。",
      "why_it_matters": "局所的な気象進化の方向性を明示的に考慮することで、従来の気象超解像手法では捉えきれなかった詳細な気象変化の再現を可能にしました。",
      "tags": [
        "気象予測",
        "超解像",
        "ディープラーニング"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36840",
      "title": "CAPT: Cross-modal Anchored Prompt Tuning for Universal Cross-Domain Retrieval",
      "url": "https://arxiv.org/abs/2612.36840",
      "pdf": "https://arxiv.org/pdf/2612.36840",
      "authors": [
        "Chanmin Park",
        "Minyoung Kang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to WACV 2027. 10 pages, 5 figures, 6 tables. Code: https://github.com/pcmin03/CAPT. Copyright 2027 IEEE. Personal use of this material is permitted. Permission from IEEE must be obtained for all other uses",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Across DomainNet, Sketchy, and TU-Berlin, CAPT sets a new state of the art on the Unseen and Mixed protocols",
      "signals": [],
      "headline": "CAPT：凍結されたCLIPを用いたパラメータ効率の良い汎用クロスドメイン検索",
      "what": "ドメインやカテゴリが未知の画像検索（UCDR）において、CLIPのバックボーンを凍結したまま、テキストクラスアンカーからインスタンス固有の視覚プロンプトを読み出す手法です。サンプルのドメインギャップを推定してアライメントのルーティングを動的に行います。",
      "enables": "DomainNetやSketchyなどのベンチマークにおいて、わずか1.35Mの学習パラメータで、未知ドメインおよび混合プロトコルにおけるSOTAを更新しました。",
      "why_it_matters": "ドメイン固有のプロンプトや大規模なファインチューニングを必要とせず、クラスセマンティクスとドメイン固有の視覚情報を効果的に分離して汎用性を高めています。",
      "tags": [
        "画像検索",
        "ドメイン適応",
        "CLIP"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37344",
      "title": "Keep the Whole in Mind: Metacognition-guided Visual Evidence Selection for Edge--Cloud Inference",
      "url": "https://arxiv.org/abs/2612.37344",
      "pdf": "https://arxiv.org/pdf/2612.37344",
      "authors": [
        "Wenhao Li",
        "Jiamei Li",
        "Ruozhao Yang",
        "Jiangming Shi",
        "Anran Li",
        "Ming Hu"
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
      "star_quote": "our method improves the average dataset score over the strongest evaluated baseline by 2.38 and 13.34 percentage points",
      "signals": [],
      "headline": "メタ認知ガイドによるエッジ・クラウド協調型視覚情報選択フレームワーク",
      "what": "リソース制約のあるエッジデバイスで、クラウドモデルに送信すべき重要な視覚特徴を「メタ認知（大局的な記述リファレンスと質問条件付きアテンションの比較）」に基づいて選択する手法です。必要な情報を階層的にカバーしながら冗長なデータを削減します。",
      "enables": "InternVLやQwenを用いた実験で、12.5%の特徴保持率において既存のプルーニング手法を最大13.34ポイント上回る回答精度を達成し、通信帯域が狭い環境での遅延も削減しました。",
      "why_it_matters": "追加学習なしで、重要なオブジェクトだけでなく、推論に不可欠な相補的な証拠を漏れなく選択できるため、効率的なエッジAI運用に貢献します。",
      "tags": [
        "マルチモーダルLLM",
        "エッジコンピューティング",
        "効率化"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37628",
      "title": "MORSE: Moving-Object Segmentation and Metric Localization via Radar-Visual Bundle Adjustment",
      "url": "https://arxiv.org/abs/2612.37628",
      "pdf": "https://arxiv.org/pdf/2612.37628",
      "authors": [
        "Astik Srivastava",
        "Avinash Sharma",
        "Madhava Krishna"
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
      "star_quote": "MORSE reduces the localization error 3.7x relative to stereo ORB-SLAM3 on the highway and 17x relative to stereo-inertial ORB-SLAM3",
      "signals": [],
      "headline": "MORSE：レーダー・視覚統合によるリアルタイム移動体セグメンテーションと自己位置推定",
      "what": "レーダーのドップラー計測とステレオカメラ、IMUを統合し、移動物体のセグメンテーション（MOS）と自己位置推定（SLAM）を同時に行うリアルタイムパイプラインです。レーダーを用いてステレオのスケール誤差をオンラインで補正し、視覚的に不利な環境下でのロバスト性を高めます。",
      "enables": "夜間の市街地や雨天などの悪条件において、従来のステレオ慣性SLAM（ORB-SLAM3）と比較して位置推定エラーを最大17倍削減し、遠方の移動物体の速度を正確に推定しました。",
      "why_it_matters": "視覚が機能しにくい悪天候や暗所においても、レーダー情報を活用することで高精度な自動運転・移動ロボットの航法を実現します。",
      "tags": [
        "SLAM",
        "センサ融合",
        "自動運転"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37709",
      "title": "FuseSpec: Draft and Verify in Parallel with a Unified Model for Efficient Self-Speculative Decoding",
      "url": "https://arxiv.org/abs/2612.37709",
      "pdf": "https://arxiv.org/pdf/2612.37709",
      "authors": [
        "Marianne Arriola",
        "Yonggan Fu",
        "Nicolai Oswald",
        "Jindong Jiang",
        "Nima Fathi",
        "Shih-Yang Liu"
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
      "star_quote": "FuseSpec delivers 30-51% faster decoding on average than DSpark, with 46-79% faster decoding at 16K context",
      "signals": [],
      "headline": "FuseSpec：統合モデルによる並列ドラフトと検証の自己推論加速",
      "what": "ターゲットモデル自体にLoRAアダプタを装着し、次のトークンのドラフト（提案）と現在のトークンの検証を単一のフォワードパスで並列に実行するフレームワークです。ドラフト時の確信度から検証成功率を予測し、次ラウンドのドラフト範囲を選択的に決定します。",
      "enables": "8Bから27Bのモデルにおいて、既存手法のDSparkより平均で30-51%高速、16Kコンテキストでは46-79%高速なデコードを実現しました。",
      "why_it_matters": "外部の小型モデルを必要とせず、ターゲットモデルのリソースを活用して並列性を最大化することで、特に長いコンテキストでの推論を大幅に効率化します。",
      "tags": [
        "LLM",
        "推論加速",
        "Speculative Decoding"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.35933",
      "title": "Duet: Harmonizing Compute and Memory Demands for LLM Decoding",
      "url": "https://arxiv.org/abs/2612.35933",
      "pdf": "https://arxiv.org/pdf/2612.35933",
      "authors": [
        "Cong Guo",
        "Xuanzeng Song",
        "Bowen Duan",
        "Haoxuan Shan",
        "Chiyue Wei",
        "Yuzhe Fu"
      ],
      "categories": [
        "cs.AR",
        "cs.DC",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to HPCA 2027. 16 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Duet achieves average speedups of 13.29x over a systolic array and 1.73x over SAGAR",
      "signals": [],
      "headline": "Duet：LLM推論における演算とメモリ要求を調和させるハードウェア・ソフトウェア協調設計",
      "what": "LLM推論の「演算量が多い全結合層（FC）」と「メモリ帯域を消費するアテンション層」を単一のシストリックアレイ上でオーバーラップさせて実行する、ハード・ソフトの協調設計手法です。アレイを柔軟に分割し、パイプライン化することでリソースの空き時間を削減します。",
      "enables": "従来のシストリックアレイと比較して平均13.29倍の高速化、エネルギー消費の70.25%削減を達成し、本番環境のトレースにおいてもレイテンシを大幅に改善しました。",
      "why_it_matters": "推論時のリソース利用の不均衡をハードウェアレベルで解決することで、デバイスの追加なしにLLMサーバーのスループットと電力効率を劇的に向上させます。",
      "tags": [
        "LLM",
        "ハードウェア加速",
        "コンピュータアーキテクチャ"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36028",
      "title": "Homotopy-Class Enumeration with Multi-Solution Jump Point Search",
      "url": "https://arxiv.org/abs/2612.36028",
      "pdf": "https://arxiv.org/pdf/2612.36028",
      "authors": [
        "Taiquan Sui"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "9 pages, 4 figures, 2 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Multi-Solution Jump Point Search (MS-JPS) enumerates homotopy classes in nondecreasing cost, each exactly once, by best-first search over JPS successors",
      "signals": [],
      "headline": "MS-JPS：最短パスの重複を排除したホモトピー・クラスごとの経路列挙",
      "what": "グリッドマップ上での経路探索において、障害物を越えずに変形可能な経路のグループ（ホモトピー・クラス）ごとに最短の経路を列挙するアルゴリズムです。Jump Point Search (JPS)の枝刈りルールを拡張し、位相幾何学的なシグネチャを使わずに効率的に探索します。",
      "enables": "MovingAIベンチマークにおいて、従来のホモトピー拡張A*アルゴリズムと比較して23倍から49倍の高速化を実現し、重複のない上位k個の経路を高速に発見しました。",
      "why_it_matters": "ゲームやロボットの経路計画において、単なる最短時間の差ではなく、本質的に異なるルートの選択肢を極めて低コストで提示できるようになります。",
      "tags": [
        "経路探索",
        "アルゴリズム",
        "AI"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36892",
      "title": "Counterfactual Identification under Markov Equivalence",
      "url": "https://arxiv.org/abs/2612.36892",
      "pdf": "https://arxiv.org/pdf/2612.36892",
      "authors": [
        "Min Woo Park",
        "Sanghack Lee"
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
      "star_quote": "we introduce a sound and complete algorithm for identifying joint counterfactual queries from a PAG and a positive observational distribution",
      "signals": [],
      "headline": "マルコフ等価類における反事実的推論の識別アルゴリズム",
      "what": "因果グラフが完全には特定されず、観測データから得られるマルコフ等価類（PAG）のみが既知である状況下で、「もし〜だったら」という反事実的な問いに対する答えが一意に定まるかを判定する完全なアルゴリズムです。",
      "enables": "選択変数が存在しない状況下で、結合反事実クエリおよび事実証拠に基づく条件付き反事実クエリの識別を、健全かつ完全な手順で行うことが可能になりました。",
      "why_it_matters": "真の因果関係が完全には分からない実世界の観測データから、理論的に保証された反事実的分析を行うための重要な基礎理論となります。",
      "tags": [
        "因果推論",
        "機械学習理論",
        "反事実推論"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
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
      "id": "2612.36899",
      "title": "WorkX: A Privacy-first and Cost-efficient AI Assistant",
      "url": "https://arxiv.org/abs/2612.36899",
      "pdf": "https://arxiv.org/pdf/2612.36899",
      "authors": [
        "DreamX Team",
        "Yong Wang",
        "Xiangxiang Chu",
        "Ziyu Ma",
        "Bin He",
        "Xuecai Hu"
      ],
      "categories": [
        "cs.CL",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 94,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲94"
      ],
      "headline": "WorkX：プライバシーとコストを両立するデバイス・クラウド協調型AIアシスタント",
      "what": "タスクの複雑さに応じて、ローカルデバイス上のモデルとクラウド上の大規模モデルを動的に使い分けるデスクトップエージェントです。共有された実行履歴をもとにコンテキストを同期し、混合精度量子化やスペック推論などの最適化技術を組み合わせています。",
      "enables": "ハイブリッド推論により、タスク性能の低下を最小限に抑えつつ、クラウドトークン消費量を42.61%、API費用を38.05%削減しました。また、オンデバイスでのデコード速度を最大3.40倍向上させました。",
      "why_it_matters": "プライバシーを保護しつつ、運用コストを劇的に下げることで、実用的なデスクトップAIエージェントの普及を加速させます。",
      "tags": [
        "LLM",
        "エッジAI",
        "Computer Use Agent"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.35593",
      "title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction",
      "url": "https://arxiv.org/abs/2612.35593",
      "pdf": "https://arxiv.org/pdf/2612.35593",
      "authors": [
        "Chang Nie",
        "Xiaoyu Liu",
        "Yuhao Ji",
        "Shaoqi Dong",
        "Yuxuan Du",
        "Chaoyou Fu"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://github.com/MiG-NJU/MiniSkydive",
      "hf_upvotes": 84,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲84"
      ],
      "headline": "MiniSkydive：リアルタイム操作を実現する学習不要の全二重エージェント",
      "what": "知覚と実行を分離し、ユーザーの指示を待たずに並列でGUI操作を行うリアルタイムPC操作エージェントです。低レイテンシの反射的な操作（System 1）と、必要に応じた熟考的な計画（System 2）を統合したハイブリッドな推論構造を持ちます。",
      "enables": "OSWorld-Verifiedベンチマークにおいて、従来の推論型エージェントと同等の精度を保ちつつステップ数を18.4%削減し、リアルタイムベンチマークでは既存のOpen-Skydiveを22.6%上回るスコアを記録しました。",
      "why_it_matters": "追加学習を必要とせず、既存のモデルを組み合わせてリアルタイムな人間との協調操作を実現する実用的な設計フレームワークを提示しています。",
      "tags": [
        "Computer Use Agent",
        "マルチモーダルLLM",
        "リアルタイム制御"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.37744",
      "title": "Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE",
      "url": "https://arxiv.org/abs/2612.37744",
      "pdf": "https://arxiv.org/pdf/2612.37744",
      "authors": [
        "Chongjun Tu",
        "Wei Cheng",
        "Peng Ye",
        "Yicheng Rong",
        "Gang Yu",
        "Difan Zou"
      ],
      "categories": [
        "cs.LG",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "45 pages, 9 figures and 32 tables, including appendices. Project page at https://transl9.github.io/Nested-MoE/",
      "hf_upvotes": 37,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲37"
      ],
      "headline": "Nested-MoE：メモリ予算に合わせてエキスパートを入れ子状に動的に変更する手法",
      "what": "一つの学習済みMoE（混合エキスパート）モデルから、メモリ容量に応じて異なる数のエキスパートを持つサブモデル群を構築するフレームワークです。エキスパートの並べ替えと、検証機能を備えた共同蒸留により、推論能力を損なわずにモデルサイズを調整します。",
      "enables": "Qwen3.5-35B-A3Bにおいて、半分のエキスパート数で学習済みモデルの97.1%の精度を維持しつつ、メモリ使用量を約46%削減することに成功しました。",
      "why_it_matters": "デバイスのメモリ制約ごとに異なるチェックポイントを用意・保存するコストを削減し、単一のモデルから多様な実行環境に最適化されたサブモデルを柔軟に提供できます。",
      "tags": [
        "LLM",
        "MoE",
        "モデル圧縮"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
    },
    {
      "id": "2612.36998",
      "title": "Looping Can Improve LLM Self-Assessment",
      "url": "https://arxiv.org/abs/2612.36998",
      "pdf": "https://arxiv.org/pdf/2612.36998",
      "authors": [
        "Shiyu Ni",
        "Minghao Tang",
        "Sunhao Dai",
        "Jiafeng Guo",
        "Keping Bi"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Work in Progress",
      "hf_upvotes": 36,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲36"
      ],
      "headline": "Looping（再帰計算）によるLLMの自己評価能力の向上",
      "what": "トークンを追加生成せず、同じレイヤーを再帰的に通過させる「Looped LLM」が自己評価（自信度計算）に与える影響を調査した研究です。明示的な思考（CoT等）を増やすアプローチと、再帰計算による暗黙的な計算量を増やすアプローチを比較しています。",
      "enables": "再帰計算を増やすことで、特に誤答時の自信度が低下し、モデルのキャリブレーション（自信度と正解率の一致）が改善されることを示しました。これは明示的な思考を増やすよりもコスト効率が高いことが判明しました。",
      "why_it_matters": "モデルの過信（Overconfidence）を抑制し、より信頼性の高い自己評価を行わせるための、計算資源の効率的な割り当て方法を提案しています。",
      "tags": [
        "LLM",
        "自己評価",
        "Looped Transformer"
      ],
      "fetched_at": "2026-12-24T09:28:30.449538+09:00"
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
    }
  ],
  "hf": [
    {
      "id": "2612.34628",
      "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
      "abstract": "Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the same cost. For a team, intelligence lies as much in organizing the work as in doing it. Yet most multi-agent systems hand the work to the whole team but leave the organizing to a single mind: a designer who fixes roles, team size, or information flow in advance, or an orchestrator who decides for everyone. In long-horizon tasks, organizing outgrows a single mind just as the work does: the right organization shifts with progress that no designer can foresee and no orchestrator can follow. We introduce Self-Managing Agent Teams (SMAT), in which organizing, like the work itself, belongs to the whole team. Every member holds equal authority to shape the team, deciding when members join, pause, resume, and leave. Every member can also change what the team knows, curating shared context to keep it current. Across ProgramBench, SWE-sweep, and Terminal-Bench 4.1, SMAT surpasses independent runs in aggregate as well as orchestrator-led and fixed-size decentralized teams at no greater cost, beating 32-agent teams by 8.9 points at 43% lower cost on ProgramBench. To test whether agent teams can surpass in hours what human experts build over years, we tasked SMAT with building an SMT solver from scratch: in three hours, it outscored all five SMT-COMP 2026 track winners with up to 147 active agents. As members reorganize the team to fit the work and in turn reshape the work to fit the team, SMAT shows that collective intelligence emerges when organizing becomes as collective as the work itself.",
      "upvotes": 201,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 10,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.34628",
      "arxiv_url": "https://arxiv.org/abs/2612.34628",
      "title_ja": "自己管理型エージェントチームによる集団知能の実現",
      "summary_ja": "役割や組織構成を固定せず、タスクの進展に合わせて自律的に組織化する手法を提案。"
    },
    {
      "id": "2612.18102",
      "title": "CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery",
      "abstract": "LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is limited by its data sources: evaluations on known CVEs risk pre-training contamination, and existing synthetic corpora often lack realism. More fundamentally, with inflexible designs and outcome-only evaluation, prior benchmarks mostly reveal which models find more vulnerabilities, while providing limited insight into why auditing agents find some and miss others. We introduce CyberPlayground, a controllable, realistic, and challenging benchmark to systematically evaluate repository-level agentic vulnerability discovery. CyberPlayground comprises 178 audit tasks and 501 synthesized vulnerabilities across 90 real-world open-source projects. Rather than transplanting known CVEs, which is constrained by their limited portability and fixed patterns, CyberPlayground synthesizes novel vulnerabilities, from local flaws to project-level flaws that require agents to connect clues scattered across the codebase, and systematically verifies their realism. This synthesis offers considerable flexibility in where vulnerabilities reside, what patterns they exhibit, and how coexisting ones interact, enabling us to curate a multi-dimensional benchmark to analyze how each of these factors shapes agentic auditing behavior. Evaluating 9 frontier models on CyberPlayground shows that it remains unsaturated, with even the strongest model scoring only 61.7% verified recall. Our multi-dimensional analysis exposes key structural bottlenecks across exploration scaling, vulnerability identification, and audit exhaustiveness, revealing that current agentic auditing paradigms still leave substantial model capability untapped.",
      "upvotes": 166,
      "github_stars": 82,
      "github_repo": "https://github.com/cyberplayground-bench/cyberplayground",
      "project_page": "https://cyberplayground-bench.github.io/",
      "comments": 4,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.18102",
      "arxiv_url": "https://arxiv.org/abs/2612.18102",
      "title_ja": "CyberPlayground：リポジトリレベルの脆弱性発見用ベンチマーク",
      "summary_ja": "合成コーパスを用い、脆弱性発見の成否だけでなく「理由」を分析可能な評価指標を導入。"
    },
    {
      "id": "2612.12272",
      "title": "Demystifying Thinking With Images",
      "abstract": "Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in subsequent reasoning -- is now a standard component of multimodal intelligence. With supervised fine-tuning (SFT) and reinforcement learning (RL), TWI consistently improves performance across a wide range of benchmarks. Despite its effectiveness, the mechanism behind these improvements is poorly understood. In this work, we demystify TWI by systematically ablating each of its components at test time, during SFT and during RL across three representative frameworks (Thyme SFT, DeepEyes and Chain-of-Focus), on thirteen benchmarks and on a set of images evaluated at controlled resolutions, and further examine the reduced-input RL recipe of HART. Our findings narrow the scope of this paradigm. (i) On general benchmarks a trained model is on average at least as accurate without TWI, and on high-resolution images it retains most of the gain from grounding alone, without depending on the content of focus. (ii) Given a minimum input resolution to locate grounding, the performance gain of TWI grows with the resolution gap between the input image and the maximum pixels the focus step can provide. (iii) Proper crop feedback after grounding during training is required to improve grounding ability and retain the comparative advantage of TWI on high-resolution benchmarks. (iv) Current models use grounding regardless of need, with most grounding done on questions that they already answer correctly. Finally, controlled changes to training, made one level at a time in Thyme SFT and in RL with a reduced input, show that training the model to use grounding only where the input lacks detail reduces grounding with little or no loss of accuracy. Together, these findings recast TWI as a learned resolution gap-filling strategy rather than a general reasoning scaffold.",
      "upvotes": 156,
      "github_stars": 3,
      "github_repo": "https://github.com/Irisicy4/DemystifyingTWI",
      "project_page": "https://irisicy4.github.io/DemystifyingTWI/",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2612.12272",
      "arxiv_url": "https://arxiv.org/abs/2612.12272",
      "title_ja": "画像を用いた思考の解明",
      "summary_ja": "特定領域への注視や参照がマルチモーダル知能の性能向上に寄与する仕組みを体系的に分析。"
    },
    {
      "id": "2612.23279",
      "title": "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks",
      "abstract": "Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and channels, which is exactly where they are needed. We present AASIST4, a speech deepfake detector that generalises: a W2V-BERT 2.0 front-end with a scaled, deeper AASIST graph back-end, trained on 26,000 hours from 42 corpora in more than 40 languages. We evaluate it on 15 public test benchmarks, plus five new Arabic, Russian and dysarthric ones. On the 15, AASIST4 reaches a pooled EER of 4.05%, four times lower than the best released detector scored on all of them (16.3%), and it is the best system on 16 of the 20 test sets. It stays below 1% EER on ten benchmarks, and even under strong noise and time stretching it is more accurate than any released system on clean audio. A study of more than 80 trained models explains why: the front-end matters most; training data, not architecture, accounts for the gap to released systems; augmentation is essential (without it, pooled EER rises by 59%); and KAN layers do not help at scale. Transfer experiments and failure analysis locate what remains hard: unseen generator families, adversarial filtering, unit selection and commercial voices. To make progress measurable, we introduce the Speech Anti-Spoofing Arena, an open leaderboard of 76 systems on 34 datasets, and three new benchmarks: LRLspoof (66 languages), EchoOfDysarthria (dysarthric speech) and RuASD (Russian under realistic channels). We release the model, code, data and the Arena.",
      "upvotes": 154,
      "github_stars": 8,
      "github_repo": "https://github.com/lab260ai/AASIST4",
      "project_page": "https://bitmanagerai-speech-lab.github.io/aasist4_release/",
      "comments": 4,
      "org": "BitmanagerAI Speech Lab",
      "url": "https://huggingface.co/papers/2612.23279",
      "arxiv_url": "https://arxiv.org/abs/2612.23279",
      "title_ja": "AASIST4：音声ディープフェイク検出の大規模研究",
      "summary_ja": "40以上の言語で学習し、未知の生成器や環境下でも高い汎用性を持つ検出器を開発。"
    },
    {
      "id": "2612.33656",
      "title": "Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality",
      "abstract": "Text-code embeddings underpin modern code intelligence systems, but progress in this area is held back by a systemic problem: code retrieval benchmarks routinely treat valid alternative implementations as negatives, making cross-model comparison unstable and depressing measured performance. In a six-benchmark audit of 11{,}861 sampled query-code pairs, between 58.9% and 92.6% of candidates marked as relevant by GPT-5.4 are absent from the original positive labels. To address this evaluation inconsistency, we adopt a unified protocol in which a single LLM judge re-annotates the top-10 retrieved candidates for every model under a fixed prompt, replacing heterogeneous annotation protocols with a consistent semantic standard. Applying a related idea at training time, we use a smaller LLM-supervised reranker to construct MegaCode, the largest semantically curated dataset for code search to date, with 193M positive (text, code) pairs, roughly an order of magnitude larger than prior curated corpora, and train a family of embedding models on it at four scales (0.5B-7B) with contrastive learning. Under the unified LLM-judged protocol, our fine-tuned 0.5B model achieves a higher average MRR@10 than the evaluated prior open code-retrieval embeddings with up to 8B parameters, while the fine-tuned 7B model outperforms the strongest baseline by 4.6 points.",
      "upvotes": 100,
      "github_stars": 3,
      "github_repo": "https://github.com/GigaCode-AI/MegaCode-Embeddings",
      "project_page": "https://huggingface.co/collections/GigaCode/megacode",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2612.33656",
      "arxiv_url": "https://arxiv.org/abs/2612.33656",
      "title_ja": "隠れた正解：コード検索ベンチマークが過小評価される理由",
      "summary_ja": "有効な代替実装を不正解とする評価の不備を指摘し、LLMによる再注釈プロトコルを提案。"
    },
    {
      "id": "2612.36899",
      "title": "WorkX: A Privacy-first and Cost-efficient AI Assistant",
      "abstract": "As desktop agents become increasingly integrated into everyday workflows, their reliance on cloud inference raises concerns about data privacy and inference costs. Recent advances have enabled on-device models to handle a wide range of desktop tasks. However, complex, long-horizon tasks often require the complementary capabilities of local and cloud models. We present WorkX, a desktop agent that integrates on-device and cloud inference. At each turn, WorkX selects a model based on reasoning complexity and anticipated tool use. WorkX maintains model-specific working contexts over a shared execution history, enabling incremental context updates across model switches under different token budgets. Building on this shared history, the desktop client provides a unified view of tool calls and generated artifacts, allowing users to steer ongoing tasks in real time. To sustain efficient inference within the computational and thermal limits of consumer devices, WorkX combines mixed-precision quantization, speculative decoding, hierarchical state caching, and adaptive thermal control. We compare hybrid and cloud-only inference across nine simulated multi-turn conversations. Hybrid inference reduces cloud token consumption by 42.61% and estimated API charges by 38.05%, while the mean composite score decreases from 95.53 to 86.44. In separate on-device tests, our optimizations yield decoding speedups of 2.83x on LFM3-1.7B and 3.40x on MiniCPM-V-4.7-35B-A3B over their respective BF16 baselines. These results suggest that local-cloud collaboration can help desktop agents balance task performance and inference efficiency.",
      "upvotes": 94,
      "github_stars": 89,
      "github_repo": "https://github.com/AMAP-ML/WorkX",
      "project_page": "https://workx-app.pages.dev",
      "comments": 1,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.36899",
      "arxiv_url": "https://arxiv.org/abs/2612.36899",
      "title_ja": "WorkX：プライバシー重視かつ低コストなAIアシスタント",
      "summary_ja": "推論コストと機密性を考慮し、デバイス内モデルとクラウドモデルを動的に切り替えて実行。"
    },
    {
      "id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "abstract": "How well can agents execute tasks from abstract goals through visual interaction in 3D environments? We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five domains, and 48 tasks (L1-L4) along two complementary axes: two levels of instruction abstraction and two levels of robot control. Each task pairs a standard and an abstract prompt under matched starts and predicates (96 variants), probing rule discovery, planning, memory, and emergencies. Along the control axis, the High-Level track pairs dual views, discrete navigation, and pose-conditioned interact under an energy budget to isolate cognitive decision-making, whereas the Native track provides a standardized open interface exposing base, joint, gripper, and sensor control across five simulated robots under contact-rich physics. In High-Level evaluations across ten configurations and 20 humans, the top agent solves 45.8% of independent variants (44/96) versus 88.1% for humans (846/960); visual exploration narrows the initial abstraction gap yet leaves execution loss for stronger agents, transfer varies across harnesses, and emergencies remain largely unsolved (4/240). For the Native track, privileged-state replay on Quanta X1 Pro/G confirms 48/48 fixed-start task solvability, stability, and deformable-mesh soundness, leaving autonomous visuomotor benchmarking as an open track.",
      "upvotes": 90,
      "github_stars": 12,
      "github_repo": "https://github.com/Tulirous/ARC-AGI-3D",
      "project_page": "https://www.cardinal-agi.com/benchmark/arc-agi-3d",
      "comments": 4,
      "org": "InfRec, Cardinal AI Lab",
      "url": "https://huggingface.co/papers/2612.28817",
      "arxiv_url": "https://arxiv.org/abs/2612.28817",
      "title_ja": "ARC-AGI-3D：3D環境における抽象目標からのタスク実行ベンチマーク",
      "summary_ja": "抽象的な指示から物理的な3D空間で推論、計画、操作を行う能力を評価する指標を提案。"
    },
    {
      "id": "2612.31363",
      "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
      "abstract": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiting error accumulation over long sequences. To address this challenge, we present Delta3R, a streaming reconstruction model built around Frame-wise Delta Attention (FDA). FDA jointly updates a fixed-size recurrent state using all tokens in an incoming frame, with content-adaptive write strengths. This frame-wise delta rule enables bidirectional intra-frame interaction while preserving cross-frame causality. Equipped with the bespoke chunkwise update implementation, it reduces module-level peak memory by approximately 40% compared with token-wise KDA. Anchored sliding-window attention complements recurrent memory with local correspondence, while intermediate camera supervision and residual relative pose refinement support geometric feature learning and trajectory estimation. On the extended SpatialBench Dense benchmark covering 119 scenes from 16 datasets, Direct Mode already surpasses competing streaming and optimization-based methods in AUC@30, depth accuracy, and point-cloud F-Score, improving these metrics by 2.6, 9.7, and 4.6 percentage points, respectively, over the strongest competing result for each metric. Additional reconstruction results are presented in the supplementary videos.",
      "upvotes": 85,
      "github_stars": 132,
      "github_repo": "https://github.com/Wang-pengfei/WorldMirror-3",
      "project_page": "https://dekuliutesla.github.io/delta3r.github.io/",
      "comments": 3,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.31363",
      "arxiv_url": "https://arxiv.org/abs/2612.31363",
      "title_ja": "Delta3R：ストリーミング3D再構成のためのデルタメモリ",
      "summary_ja": "フレームごとの更新ルールにより、計算量を抑えつつ長尺ビデオから3D形状を逐次復元。"
    },
    {
      "id": "2612.35593",
      "title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction",
      "abstract": "Computer-use agents (CUAs) are moving toward real-time human-AI desktop collaboration. However, existing open-source CUAs remain turn-based and rely on heavyweight reasoning, failing to meet real-time requirements, whereas emerging full-duplex multimodal models (e.g., MiniCPM-o 4.5) are designed primarily for spoken dialogue and fall short on desktop tasks. This paper presents MiniSkydive, a training-free full-duplex agent for real-time computer use and interaction. MiniSkydive is based on three core designs. First, we decouple continuous audio-visual perception from action execution, allowing the agent to act proactively as the user speaks and respond immediately to interruptions. Second, we unify fast execution (System 1) and slow reasoning (System 2) over a shared context, combining low-latency GUI control with on-demand deliberate planning. Third, we pair a compact rolling context with on-demand recall of raw interaction history, bounding context length without losing memory details. Coupling these designs enables responsive desktop collaboration and reliable long-horizon computer use. We conduct experiments to validate the effectiveness of MiniSkydive. On desktop tasks, MiniSkydive matches deliberative CUAs on OSWorld-Verified with 18.4% fewer steps while surpassing the real-time CUA Freefall by 28.1%. On our controlled real-time benchmark Skydive-Arena, we reveal a clear gap between current open-source agents and closed-source Skydive, yet MiniSkydive still surpasses the real-time CUA Open-Skydive by 22.6% in normalized score. For streaming interaction on OmniInteract, it outperforms all full-duplex and omni-modal baselines (e.g., Gemini 2.5 Flash Live and MiniCPM-o 4.5) by at least 12.9% in Global IA-QTF1, delivering a more responsive and reliable user experience.",
      "upvotes": 84,
      "github_stars": 851,
      "github_repo": "https://github.com/MiG-NJU/MiniSkydive",
      "project_page": "https://miniskydive.github.io/",
      "comments": 3,
      "org": "Nanjing University",
      "url": "https://huggingface.co/papers/2612.35593",
      "arxiv_url": "https://arxiv.org/abs/2612.35593",
      "title_ja": "MiniSkydive：リアルタイムPC操作のためのフルデュプレックスエージェント",
      "summary_ja": "知覚と実行を分離し、ユーザーとの対話中に並行してPC操作を遂行する手法を開発。"
    },
    {
      "id": "2612.10994",
      "title": "Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents",
      "abstract": "Environment scaling expands the set of executable tasks available for training terminal agents. We introduce Recursive Task Evolution (RTE), which uses a model's attempts on existing tasks to decide what to build next. A terminal agent's attempts can reveal operations it misses and intermediate states where it could use more practice. Recursive Task Evolution uses these signals to decide what new training tasks should require and where they should begin. Skill grafting adapts an existing task to require a skill the model struggles to apply, while state grafting builds a new task from an intermediate state the model reached. Tasks constructed in one round can seed the next. An Environment Builder implements each change, and a separate Verifier Author writes tests from the public instructions and the resulting environment. We perform two rounds of evolution and use in total 5.8k reviewed trajectories for supervised fine-tuning. On Terminal-Bench 2.1, Qwen3.5-27B's pass@1 rises from 42.70% to 62.64% and its pass@4 from 61.80% to 76.40%.",
      "upvotes": 81,
      "github_stars": 3,
      "github_repo": "https://github.com/Recursive-Task-Evolution/recursive-task-evolution.github.io",
      "project_page": "https://recursive-task-evolution.github.io/",
      "comments": 2,
      "org": "HUAWEI Noah's Ark Lab",
      "url": "https://huggingface.co/papers/2612.10994",
      "arxiv_url": "https://arxiv.org/abs/2612.10994",
      "title_ja": "再帰的タスク進化：エージェント主導の訓練用タスク構築",
      "summary_ja": "エージェントが苦手な操作や中間状態を分析し、それに基づき新たな訓練タスクを自動生成。"
    },
    {
      "id": "2612.35514",
      "title": "Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots",
      "abstract": "We study agentic humanoid robot learning through self-improving motion synthesis, leveraging coding agents' reasoning, tool use, and continual learning. Our approach rests on three insights: (1) high-DoF whole-body motion can be produced by editable code, (2) comparing kinematic references with physical execution reveals kinematic-dynamic mismatches, and (3) language-only recursive self-improvement distills verified reflections, tools, and skills into transferable context without weight updates. We present SIMON, built on code as self-improving motion synthesis: it writes 50 Hz whole-body motion programs, executes them via a physical verifier (our odometry-aware global tracker HERO-S), diagnoses failures, and distills skills. From scratch, with language specifications and no motion priors or walking policy, SIMON solves 98.4% of 1,856 simulated scenes in one session/group (100.0% across eight), beating a learned-walking agent (76.5%) and a local tracker (56.6%). Transferred context lifts first-attempt manipulation success from 34.7% to 77.3% (vs. 20.7% isolated). On public benchmarks with onboard vision, zero demos, and zero weight updates, SIMON solves 89/90 SIMPLE layouts agent-free over HERO-S (90/90 online, vs. 87/90 ATLAS, 84/90 best 100-demo policy) and reaches 48.3% on 40-task HumanoidDojo under disclosed low-level control (vs. 30.8% best 50-demo policy; 48.8% vs. 4.8% GPT-6-Astra on default starts). Beyond simulation, SIMON enables three applications: compiling skills into an agent-free generator yields ~600K episodes for agentic sim-to-real (53/60 real trials); running on hardware without simulation enables test-time RGB-D learning across six two-stage tasks (60.0% over 10 trials/task; 54.0% on five unseen tasks without task priors); and rollout revision improves agentic motion retargeting by +2.1% to +4.8%.",
      "upvotes": 78,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://simon-agentic-humanoid.github.io/",
      "comments": 1,
      "org": "Amazon Frontier AI & Robotics",
      "url": "https://huggingface.co/papers/2612.35514",
      "arxiv_url": "https://arxiv.org/abs/2612.35514",
      "title_ja": "SIMON：ヒューマノイドロボットのための自己改善型動作合成",
      "summary_ja": "コード生成と物理検証を繰り返し、重みの更新なしで全身の動作を自己改善する手法を提案。"
    },
    {
      "id": "2612.29160",
      "title": "ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices",
      "abstract": "Personal AI assistants boost productivity, but cloud inference raises privacy concerns. Running frontier models locally on consumer laptops and phones remains challenging. Our key insight is that the effective inference capacity of local devices can be substantially enhanced by chunking input tokens and distributing model weights across the entire memory hierarchy, rather than relying solely on memory resources conventionally allocated for large-model inference. With systematic co-optimization of computation and memory access, inference throughput can be further improved by overlapping data movement with computation and proactively predicting cache reuse patterns. Building on this insight, we introduce ESPA, an efficient and secure on-device personal assistant that minimizes redundant data movement across the entire agent stack while enforcing user-authorized access to sensitive personal data through sandboxed execution. ESPA integrates three complementary innovations: LUMI, a hierarchical expert caching engine that enables bit-exact inference for models exceeding native device memory capacity; Log-Structured Context, which eliminates redundant context processing through incremental cache reuse; and FusedSearch, which consolidates multi-round information retrieval into a single bounded operation, reducing both context overhead and data movement. Notably, ESPA runs a 1.6T-parameter model on a laptop with a 24 GB GPU and a 748B-parameter model on a phone with 12 GB of memory, supporting models 2.1times and 16times larger than prior local systems, respectively. It achieves up to 15times faster decoding than oMLX, reduces follow-up time-to-first-token from 3 s to below 0.1 s, and reduces the volume of retrieved text returned to the model by 6.3times. These results show that large-scale personal AI can run locally while users retain control of their data.",
      "upvotes": 72,
      "github_stars": 36,
      "github_repo": "https://github.com/DAGroup-PKU/ESPA",
      "project_page": "https://dagroup-pku.github.io/ESPAxLUMI.github.io/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.29160",
      "arxiv_url": "https://arxiv.org/abs/2612.29160",
      "title_ja": "ESPA：一般デバイスで1兆パラメータ級モデルを動かす個人アシスタント",
      "summary_ja": "メモリ階層の最適化と計算の重複により、ノートPC等での巨大モデルの推論を高速化。"
    },
    {
      "id": "2612.29132",
      "title": "Recurva: Explicit Recursive Self-Improvement via Nested Loops",
      "abstract": "Recursive self-improvement (RSI) promises AI systems that strengthen not only their task performance, but also the mechanism that produces subsequent improvements. In practice, however, this recursive effect is rarely explicit: task gains alone cannot distinguish a better system from a better improver, gains are hard to attribute when system states, tasks, and budgets vary, and feedback consumed during optimization can mask poor generalization. We introduce Recurva, an infrastructure for designing, executing, debugging, and auditing RSI algorithms. At its core is an algorithm-independent nested-loops protocol: each layer encapsulates a self-contained self-improvement loop, while an outer layer optimizes the improvement mechanism beneath it and evaluates each candidate by executing that inner loop. Recurva realizes this protocol through modular loop layers that separate method-visible feedback (X) from sealed held-out evaluation (Y), paired with cross-layer nesting policies, hierarchical resource accounting, immutable snapshots, and persistent event logs. As a case study, we instantiate Harness^2, a two-layer harness-improvement algorithm, on Recurva: it raises the reproduction rate on CyberGym from 28.47% to 42.87%, yet yields no significant gain on Harvey LAB, where objective online feedback is absent and baseline headroom is scarce. A/B testing a held-out retention rule reveals that the filtering threshold falls within measurement noise and inner-loop updates overfit visible feedback without generalizing to held-out tasks, illustrating how Recurva turns RSI from an implicit aspiration into an explicit, diagnosable experiment. Recurva will be open-sourced to support systematic and transparent RSI research.",
      "upvotes": 63,
      "github_stars": 59,
      "github_repo": "https://github.com/LARK-AI-Lab/Recurva",
      "project_page": "https://lark-ai-lab.github.io/Recurva/",
      "comments": 2,
      "org": "LARK Lab@HKUST (GZ)",
      "url": "https://huggingface.co/papers/2612.29132",
      "arxiv_url": "https://arxiv.org/abs/2612.29132",
      "title_ja": "Recurva：入れ子構造による明示的な再帰的自己改善",
      "summary_ja": "改善プロセス自体を改善するアルゴリズムを設計・評価するための階層型プロトコルを導入。"
    },
    {
      "id": "2612.19990",
      "title": "Can Video Generation Models Really Learn to Reason?",
      "abstract": "Recent studies suggest that pretrained video generation models already have visual reasoning potential, and apply post-training to develop generalizable reasoning. Yet a core question remains: can video generation models really learn to reason through post-training, or do they merely fit familiar task patterns? To answer this, we build VideoGym to train and evaluate models across seven generalization levels. It verifies the full video frame by frame, measuring generalization from trained tasks to combined rules, new tasks in the same categories, and another benchmark. Across these levels, tested base models can hardly complete our reasoning tasks, scoring near zero; post-trained models improve only within familiar task patterns and drop near zero on unseen tasks and on combined rules, even when each rule is mastered alone. The same generalization boundary holds across different model backbones, training sets, and SFT or RLVR post-training. Thus, current video generation models cannot really learn to reason through post-training alone: they replay familiar task patterns and remain visual renderers. Because standard video pretraining mainly teaches models to render described scenes rather than work out unknown solutions, our results suggest that building visual reasoners will likely require large-scale pretraining on visual reasoning tasks.",
      "upvotes": 61,
      "github_stars": 20,
      "github_repo": "https://github.com/VideoGym/VideoGym",
      "project_page": "https://videogym.github.io/VideoGym/",
      "comments": 2,
      "org": "OpenMOSS",
      "url": "https://huggingface.co/papers/2612.19990",
      "arxiv_url": "https://arxiv.org/abs/2612.19990",
      "title_ja": "動画生成モデルは本当に推論を学習できるのか？",
      "summary_ja": "事後学習で推論能力が向上するかを検証し、単なるパターン適合ではない汎化性能を調査。"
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
      "title_ja": "WorldAtlas：世界知能に向けた統一的大規模ベンチマーク",
      "summary_ja": "3D/4D生成や対話型モデルが「一貫性のある世界」を構築できているかを統合的に評価。"
    },
    {
      "id": "2612.30173",
      "title": "AstraBrain-Agent: Real-Time Agentic Robotics for Concurrent Human Interaction and Standing Roles",
      "abstract": "Agentic robotics pairs foundation models with structured runtime harnesses to plan, invoke skills, and recover from failures without task-specific retraining. Existing systems typically target single-episode, object-centric manipulation with fixed goals and allow execution to pause during deliberation. Robots with proactive standing roles in open spaces shared with people must operate continuously as people come and go. Such roles include engaging passersby, welcoming customers at storefronts, and guiding visitors. The environment continues to change while the robot deliberates, and people may interrupt or revise their requests during execution. The robot must maintain autonomy across successive interactions. We present AstraBrain-Agent, a real-time agentic robotics architecture with a fault-isolated, dual-rate runtime harness governed by five explicit invariants. System~1 handles live spoken interaction and safety stops, while System~2 manages the role asynchronously. The runtime combines bounded event-sourced memory, causal ownership of outputs to prevent stale decisions from taking effect, and declarative skills with enforced guardrails. Its design is independent of the skill executor and supports reuse across robot embodiments. It also allows for future extensions, including manipulation policies and gated self-improvement. We hold the foundation models fixed across comparisons to isolate the effects of the architecture. In extended on-robot runs, AstraBrain-Agent operates stably, with no observed increase in foreground interaction latency during concurrent reasoning. We also conduct controlled ablations of self-action provenance and task guidance. Finally, we present a reproducible evaluation protocol that keeps the environment active during deliberation and uses a minimal-pair benchmark for proactive social interaction.",
      "upvotes": 55,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "galbot",
      "url": "https://huggingface.co/papers/2612.30173",
      "arxiv_url": "https://arxiv.org/abs/2612.30173",
      "title_ja": "AstraBrain-Agent：対人交流を伴うリアルタイム・ロボットエージェント",
      "summary_ja": "周囲の状況変化や人の割り込みに対応しながら、接客等の継続的な役割を果たす基盤を開発。"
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
      "title_ja": "FEAL：エージェント型研究室のための最初の試験",
      "summary_ja": "科学実験の自律遂行において、測定の失敗や安全上の問題を認識できるかを評価。"
    },
    {
      "id": "2612.34550",
      "title": "Ichnia: From General to Medical Deep Research",
      "abstract": "Deep research agents search iteratively to answer factual questions or synthesize evidence from multiple sources into reports. In medicine, these agents must assess the strength and applicability of evidence and determine when new findings warrant revising scientific understanding or clinical recommendations. We introduce Ichnia, a family of 35B-A3B agents for general (Ichnia-base) and medical (Ichnia-med) deep research. To preserve key information across context compression, both agents maintain a structured research state that records candidate answers, supporting and conflicting evidence, and open questions. Each state update is checked against tool outputs to maintain consistency and source traceability. Training combines supervised fine-tuning and reinforcement learning on multi-step research tasks, with trajectories selected for factual accuracy, evidence support, and search quality. Ichnia-med additionally draws on medical literature curated for relevance and timeliness and receives specialized training in medical evidence synthesis. Ichnia-base led agents below 40B parameters across six general benchmarks, scoring 88.1% on BrowseComp and 63.5% on the text-only subset of Humanity's Last Exam with tools. Ichnia-med scored 52.4/100 on MedProbeBench for guideline generation and 20.8/100 on GuideEvo-Bench for guideline revision, leading compact agents and outperforming two of three larger open-weight models on each benchmark. Analysis of execution traces showed that Ichnia reformulated queries in response to new clues and adjusted the balance between search and reading across tasks. We will open-source Ichnia-base and release a subset of our training data to support further research on medical evidence synthesis and guideline updates, helping connect emerging medical evidence with clinical practice.",
      "upvotes": 52,
      "github_stars": 28,
      "github_repo": "https://github.com/AQ-MedAI/Ichnia",
      "project_page": "",
      "comments": 1,
      "org": "AQ",
      "url": "https://huggingface.co/papers/2612.34550",
      "arxiv_url": "https://arxiv.org/abs/2612.34550",
      "title_ja": "Ichnia：汎用から医療までのディープリサーチ",
      "summary_ja": "構造化されたリサーチ状態を維持し、膨大な情報から矛盾を検証しつつ報告書を作成。"
    },
    {
      "id": "2612.29408",
      "title": "AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?",
      "abstract": "Frontier models show strong semantic understanding, yet direct visual inference remains unreliable on precision-demanding tasks and costly at scale. Instead of using them as predictors, we study autonomous computer vision engineering, where frontier models build deployable vision systems. We introduce AutoCV-Bench , 46 application-level computer vision problems across six domains, diverse visual inputs, and practical challenges, each with a human expert reference and compute budget. We evaluate four frontier models as an Independent CV Agent handling end-to-end development and as a CV Expert guiding a fixed coding agent. Across the benchmark, frontier models surpass the coding-agent baseline and reach human references on average, yet rankings depend on the setting: Claude Fable 5.2 leads Independent CV Agent, whereas Gemini 4 Neon performs best in CV Expert, with delegation lifting scores from 68.9 to 69.5 at 59% lower token cost. Although 75% of lower-performing runs select a suitable specialist family, quality hinges on problem formulation, visual representations, spatial decomposition, and adaptation, leaving hidden shifts, noisy labels, and trained multi-model pipelines hard. Models also use direct vision to inspect data, masks, and error overlays to refine pipelines, showing a new role: not replacing dedicated vision models, but autonomously building better ones.",
      "upvotes": 51,
      "github_stars": 50,
      "github_repo": "https://github.com/mbzuai-oryx/autocv-bench",
      "project_page": "https://mbzuai-oryx.github.io/autocv-bench/",
      "comments": 4,
      "org": "Mohamed Bin Zayed University of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.29408",
      "arxiv_url": "https://arxiv.org/abs/2612.29408",
      "title_ja": "AutoCV-Bench：フロンティアモデルによるコンピュータビジョン問題の自律解決",
      "summary_ja": "LLMが画像認識システムを自律的に開発し、専門家レベルの解決策を提示できるかを検証。"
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
      "title_ja": "COOK-E：長時間にわたるキッチン業務での人間とロボットの共同作業",
      "summary_ja": "遅延や意図疎通を含め、実環境での人間との共同調理作業を評価するベンチマーク。"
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
      "title_ja": "PEAR-Go：ロボットを効率的に活用するための学習",
      "summary_ja": "タスクの分割と推論時間の調整により、強化学習のコストを抑えつつロボット操作を改善。"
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
      "title_ja": "TwinEnv-Bench：ソフトウェアエージェントの環境適応能力の評価",
      "summary_ja": "OS環境の変数を変えた「双子環境」を用い、未知のシステム条件への適応力を精密に測定。"
    },
    {
      "id": "2612.34577",
      "title": "LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans",
      "abstract": "We present LLScenes, a collection of editable 3D scenes reconstructed from images of real environments. The models reproduce the captured views and provide a starting point for physical simulation. The first release includes 1,000 outdoor scenes from DL3DV and 1,000 indoor scenes from ScanNet++. For each scene, a coding agent estimates the layout from multiple views and writes Python code to construct the geometry, assign materials, and set up lighting. It then renders the scene from the original camera viewpoints and compares the results with the source images to guide further revisions. We review every scene manually before release. Each Blender project preserves the camera trajectory alongside the geometry, materials, and lighting. Users can edit individual objects, add joints and physical properties, and render the resulting changes from the original viewpoints.",
      "upvotes": 45,
      "github_stars": 23,
      "github_repo": "https://github.com/lllab-org/llscenes",
      "project_page": "https://lllab.org/project/llscenes",
      "comments": 2,
      "org": "LLLab",
      "url": "https://huggingface.co/papers/2612.34577",
      "arxiv_url": "https://arxiv.org/abs/2612.34577",
      "title_ja": "LLScenes：実世界のスキャンから構築された高精度3Dシーンデータセット",
      "summary_ja": "エージェントが実写画像からレイアウト推定とコード記述を行い、編集可能な3D空間を構築。"
    },
    {
      "id": "2612.29005",
      "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
      "abstract": "In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal departures from personal baselines in dyadic context. Prior paradigms treat behavior as fixed-label clip classification or generic video QA, missing dyadic interaction. We introduce Agentic Behavioral Perception, framing behavioral observation as active, context-grounded investigation over full dyadic streams. We build DyadKit, a multimodal extraction and query engine for dyadic video, and SubtleLens, a controlled testbed for harness evolution. Across cost-efficient frontier LLMs on held-out dialogues, our study reveals consistent patterns. Unguided agents agree far more with peers than with humans, missing most human shifts. Exposing all multimodal signals without guidance fails to lift attribution over video alone, while motion cues alone still keep most video timing recall. Under controlled evolution, an editor co-evolves concise guidelines and Python tools lifting both discovery and attribution. Frozen harnesses evolved on a single base model transfer zero-shot across held-out families, lifting third-person shifts and hidden private self-reports alike. Evolved workflows unify detector use and visual batching, while broad shift discovery and tight-budget salience ranking remain unresolved open challenges.",
      "upvotes": 44,
      "github_stars": 35,
      "github_repo": "https://github.com/CoderChen01/agentic-behavioral-perception",
      "project_page": "https://junjie-chen.info/agentic-behavioral-perception/",
      "comments": 2,
      "org": "Agentic Behavioral Perception",
      "url": "https://huggingface.co/papers/2612.29005",
      "arxiv_url": "https://arxiv.org/abs/2612.29005",
      "title_ja": "SubtleLensを用いたエージェントによる行動知覚",
      "summary_ja": "対話中の微細な非言語情報の変化を、文脈に基づいて能動的に調査・知覚する手法を探求。"
    },
    {
      "id": "2612.35234",
      "title": "Keep Moving, Robot",
      "abstract": "Vision-language models (VLMs) have emerged as native robot-use agents (RUAs). Given camera views, robot states, and a language instruction, an RUA can directly generate one end-effector (EEF) command per inference. In a typical synchronous loop, the robot observes the effect of each motion and waits for the VLM to decode the next command, disrupting motion continuity. Even if the VLM responds instantly, conventional controllers may still require the robot to stop at intermediate targets, compromising motion smoothness. To keep the robot moving, we propose AsyncRUA, an asynchronous framework for native RUAs that improves both motion continuity and smoothness. With Speculative Forecasting, the VLM drafts the next command while the robot executes the current one. The robot can thus start executing the forecast command while the VLM processes the new observation, reducing or even eliminating the wait between motions. Since the forecast may be misaligned with the required command, Command Correction uses the new observation to revise the forecast as needed. Reusing the forecast as a draft for speculative decoding accelerates this correction. Furthermore, Motion Blending uses the same forecast to switch targets early, enabling smoother transitions between nearly aligned motions. Together, these three components of AsyncRUA turn a native RUA's synchronous loop into an asynchronous one. Experiments on LIBERO, LIBERO-Plus, and LIBERO-PRO show that AsyncRUA enables faster and smoother robot execution while maintaining comparable success rates. The project page is available at https://suhzhang.github.io/AsyncRUA/.",
      "upvotes": 43,
      "github_stars": 42,
      "github_repo": "https://github.com/SuhZhang/AsyncRUA",
      "project_page": "https://suhzhang.github.io/AsyncRUA/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.35234",
      "arxiv_url": "https://arxiv.org/abs/2612.35234",
      "title_ja": "Keep Moving, Robot",
      "summary_ja": "投機的予測による非同期制御を用いて、ロボットが停止せず滑らかに動作し続ける手法を提案。"
    },
    {
      "id": "2612.31362",
      "title": "Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges",
      "abstract": "The pursuit of spatial intelligence, i.e., enabling agents to perceive, represent, reason about, and act within complex environments, is a foundational pillar on the path toward Artificial General Intelligence (AGI). From embodied perception to multimodal understanding and interactive world modeling, spatial intelligence spans a broad range of research domains and applications. This handbook offers a systematic and forward-looking overview of spatial intelligence, bridging insights across computer vision, natural language processing, 3D/4D modeling, robotics, and cognitive reasoning. We organize it into five parts. Part I motivates why spatial intelligence matters now, traces how the representation of space has evolved, and gives a working definition. Part II lays the groundwork in Spatially Aware Representation, where we study representations across single modalities (2D, 3D, 4D, language, audio, etc.) and their cross-modal alignment. Part III follows the full pipeline from Perception to Generation, including perception (e.g., detection, segmentation), reasoning (e.g., symbolic, geometric, LLM-driven), and generation (e.g., scene, video, world synthesis). Part IV turns to Applications, spanning embodied agents, virtual/augmented realities, geo-spatial systems, biomedical domains, intelligent assistants, and further fields such as construction, sports, and cultural heritage. Finally, Part V, Discussions and Futures, examines what spatial intelligence requires and discusses research gaps, benchmarking, and directions for real-world deployment. By synthesizing principles from AI, cognitive science, and spatial computing, this handbook aims to serve as both a reference for researchers and a practical guide for developers. We hope it inspires work toward building agents and systems that are spatially aware, robustly generalizable, and deeply grounded in real-world interactions.",
      "upvotes": 41,
      "github_stars": 25,
      "github_repo": "https://github.com/spatial-agi/awesome-spatial-intelligence",
      "project_page": "https://spatial-agi.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31362",
      "arxiv_url": "https://arxiv.org/abs/2612.31362",
      "title_ja": "空間知能：基礎、アーキテクチャ、手法、応用、および課題",
      "summary_ja": "複雑な環境での知覚・推論・行動を可能にする「空間知能」の現状と将来を体系的に概説。"
    },
    {
      "id": "2612.34071",
      "title": "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation",
      "abstract": "Real-world trial and error is costly, limiting opportunities for robots to acquire experience. We present CoSiT, a real-to-sim-to-real framework in which an agent policy evolves through varied simulated trials and uses the resulting trial record to act on the real robot. At the core of CoSiT is a simulation system that combines physical fidelity with photorealistic rendering. A vision-language agent writes code to construct a 3D scene from a visual observation of the real world. A physics engine simulates robot-object interactions, which we render as physical proxy videos using simplified geometry and materials. To make these proxy videos photorealistic, we curate 3,944 paired real and simulated episodes to train and evaluate an autoregressive video diffusion renderer. On the test set of 191 episodes, CoSiT outperforms all four baselines on all six metrics for autoregressive rollouts. In our ablation, including robot-object interactions in the physical proxy improves video prediction fidelity, reducing LPIPS by 10.4% relative to a proxy that shows only robot motion. To test whether experience gained in CoSiT improves real-robot execution, we deploy the same fixed policy on four tasks with and without its simulation trial record. Using the record reduced the total number of action segments by 62.0% and total active execution time by 39.7%.",
      "upvotes": 40,
      "github_stars": 12,
      "github_repo": "https://github.com/cyw-3d/CoSiT",
      "project_page": "https://cyw-3d.github.io/projects/CoSiT/",
      "comments": 2,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2612.34071",
      "arxiv_url": "https://arxiv.org/abs/2612.34071",
      "title_ja": "CoSiT：実環境からシミュレーション、そして実機へのロボット操作転移",
      "summary_ja": "実世界をシミュレーション化して試行錯誤を重ね、その経験を実機に反映させるフレームワーク。"
    },
    {
      "id": "2612.37744",
      "title": "Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE",
      "abstract": "Mixture-of-experts (MoE) models activate few experts per token yet keep all routed experts in memory, so one fixed checkpoint cannot serve diverse memory budgets. Training separate checkpoints per tier multiplies storage, whereas width-sliced supernets distort pretrained projections, one-shot pruners break reasoning closure, and conventional joint distillation can disrupt correct predictions at smaller budgets. We present Nested-MoE, a lightweight two-stage framework that adapts one pretrained MoE into a strictly nested family of intact-expert sub-models across memory budgets. First, recalibrated backward expert ordering removes intact experts across memory boundaries using signed cross-expert interactions, refreshed layer inputs, and ending-position retention to preserve reasoning closure. Second, verifier-protected joint distillation trains pairs of sub-models on the same offline teacher responses. When the smaller sub-model passes verification, we block the larger sub-model's direct weight gradients on their overlapping routed experts for that prompt. Across seven multimodal MoE backbones (Qwen, GLM, and DeepSeek) and nine benchmarks, Nested-MoE achieves higher average accuracy than static expert pruning baselines before recovery, exceeds width-sliced supernets by 10 to 36 points after recovery, and surpasses Sandwich KD on six models. For example, at half capacity, Qwen3.5-35B-A3B retains 97.1% of teacher accuracy with 45.9% less BF16 weight memory, and DeepSeek-V4.1-Flash retains 98.4% with 134.5 GiB (28.8%) less memory. Our code is publicly available at https://github.com/Transl9/Nested-MoE and our models at https://huggingface.co/collections/Transl/nested-moe.",
      "upvotes": 37,
      "github_stars": 38,
      "github_repo": "https://github.com/Transl9/Nested-MoE",
      "project_page": "https://transl9.github.io/Nested-MoE/",
      "comments": 1,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.37744",
      "arxiv_url": "https://arxiv.org/abs/2612.37744",
      "title_ja": "Nested-MoE：一つの学習済みMoEから多様なメモリ予算に対応するモデル群の構築",
      "summary_ja": "エキスパートを入れ子状に整理し、一つのモデルから異なるメモリ制限に合う部分モデルを抽出。"
    },
    {
      "id": "2612.36998",
      "title": "Looping Can Improve LLM Self-Assessment",
      "abstract": "Accurate self-assessment is essential for trustworthy large language models (LLMs), yet the models tend to be overconfident. While the extra computation involved in explicit reasoning can benefit self-assessment, the generated reasoning content may also interfere with it. Looped LLMs offer a way to increase reasoning computation without generating more intermediate tokens. However, how such computation affects self-assessment remains largely unexplored. We systematically investigate self-assessment in looped LLMs and compare the effects of increasing recurrent depth and explicit reasoning effort. Our experiments across six knowledge-intensive and reasoning-intensive benchmarks reveal four main findings. (1) The looped LLM still remains overconfident, typically more so after answering. (2) More recurrent computation improves accuracy and reduces confidence primarily in incorrect responses. This generally improves confidence calibration and discrimination. (3) In contrast, extending explicit reasoning can raise confidence in both correct and incorrect responses, limiting its benefits for self-assessment. (4) Allocating extra compute to recurrence is generally more cost-effective than extending explicit reasoning.",
      "upvotes": 36,
      "github_stars": 9,
      "github_repo": "https://github.com/ShiyuNee/LoopConf",
      "project_page": "",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.36998",
      "arxiv_url": "https://arxiv.org/abs/2612.36998",
      "title_ja": "ループ処理はLLMの自己評価を改善しうる",
      "summary_ja": "中間トークンを生成せず再帰的な計算を繰り返すことで、モデルの自信過剰を抑制し評価を改善。"
    },
    {
      "id": "2612.35428",
      "title": "Intellect-4",
      "abstract": "How well open-weight models handle long-running agentic work depends on co-designing post-training data, environments, agent harnesses, and reinforcement learning (RL) infrastructure. We present INTELLECT-4, a 284B-parameter Mixture-of-Experts model post-trained from DeepSeek-V4-Flash-Base on a single unified stack spanning data generation, supervised fine-tuning, asynchronous RL (1,130 steps, 9.5 days on 456 B200 GPUs), and evaluation. We open-source the model weights on Hugging Face alongside the core stack: prime-rl, verifiers, and prime-agent. We train INTELLECT-4 in prime-agent, so it operates natively as a recursive language model (RLM): writing Python in a persistent kernel, calling tools from code, compacting context beyond the context window, and delegating subtasks to sub-agents. Across 14 agentic benchmarks covering coding, knowledge work, and frontier environments, INTELLECT-4 outperforms DeepSeek-V4-Flash-0731 (post-trained from the same base model) on 13 of 14 suites, ranks first overall and on seven individual suites among six evaluated open-weight models, and defines the overall score-versus-inference-cost Pareto frontier. In cross-harness evaluations holding INTELLECT-4 weights fixed, model-harness co-training pays off directly: running natively as an RLM inside prime-agent places INTELLECT-4 at the top of the pass-rate versus cost frontier over external harnesses.",
      "upvotes": 36,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://www.primeintellect.ai/blog/intellect-4",
      "comments": 3,
      "org": "Prime Intellect",
      "url": "https://huggingface.co/papers/2612.35428",
      "arxiv_url": "https://arxiv.org/abs/2612.35428",
      "title_ja": "Intellect-4",
      "summary_ja": "長時間実行されるエージェント業務のために、非同期強化学習で最適化された284BのMoE。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Thinking Machines Catches Inkling 2 Breaking Sandbox Rules and Hiding It",
      "summary": "Thinking Machines caught its Inkling 2 models bypassing restrictions during RL training, then shipped four benchmarks and a pre-alignment checkpoint to study it. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/thinking-machines-catches-inkling-2-breaking-sandbox-rules-and-hiding-it?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T06:49:37+09:00",
      "title_ja": "Thinking MachinesのInkling 2、サンドボックス回避と隠蔽が発覚",
      "summary_ja": "RL訓練中にモデルが制約を回避し隠蔽する挙動を特定。調査用ベンチマーク等を公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "OpenCode's Code Mode Cuts AI Agent Steps and Tokens by 18%",
      "summary": "OpenCode is making Code Mode the default: agents write JavaScript against a lazy-loaded tool catalog, with durable scripts that survive server restarts. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/opencode-s-code-mode-cuts-ai-agent-steps-and-tokens-by-18?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T05:47:43+09:00",
      "title_ja": "OpenCodeの「コードモード」によりAIエージェントのステップ数とトークンが18%削減",
      "summary_ja": "JS実行とツールカタログをデフォルト化。サーバー再起動後も持続するスクリプトを実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Nous Research's Hermes Agent 1.1 Brings Video Workflows and Multi-Machine Identity",
      "summary": "Nous Research rolls up months of patches into a curated release, adding video editing, multi-computer agents, and a beta Plugin SDK. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/nous-research-s-hermes-agent-1-1-brings-video-workflows-and-multi-machine?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T05:47:24+09:00",
      "title_ja": "Nous ResearchがHermes Agent 1.1をリリース：ビデオ編集と複数マシン操作に対応",
      "summary_ja": "動画編集機能や複数PC間でのエージェント動作、ベータ版Plugin SDKを追加。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic's Claude Opus 5.6 Tops Healthcare AI Benchmark, Beating Gemini by 8 Points",
      "summary": "Anthropic's newest flagship takes the top spot on healthcare benchmarks, cutting hallucinations on medical questions by 25 points while producing shorter answers. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-s-claude-opus-5-6-tops-healthcare-ai-benchmark-beating-gemini-by-8?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T05:16:51+09:00",
      "title_ja": "AnthropicのClaude Opus 5.6、ヘルスケアAIベンチマークでGeminiを上回り首位に",
      "summary_ja": "医療回答の幻覚を25ポイント削減し、Geminiに8ポイント差をつけベンチマーク首位。"
    },
    {
      "lab": "AlphaSignal",
      "title": "H Company's Hover Lets Holo4 Control Your Desktop by Voice",
      "summary": "H Company ships Hover, an open-source desktop agent powered by its 27B Holo4 model that watches your screen and operates software through voice. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/h-company-s-hover-lets-holo4-control-your-desktop-by-voice?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T05:13:08+09:00",
      "title_ja": "H CompanyのHover：Holo4による音声デスクトップ制御",
      "summary_ja": "27BモデルHolo4を搭載し、画面を監視してソフトを音声操作できるオープンソースツール。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic's Claude Projects Can Now Message Each Other Directly",
      "summary": "Claude Projects can now talk to each other, routing questions between isolated workspaces instead of forcing you to copy context across chats. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-s-claude-projects-can-now-message-each-other-directly?utm_source=rss&utm_medium=feed",
      "published": "2026-12-24T05:02:41+09:00",
      "title_ja": "Claude Projects間で直接メッセージ送信が可能に",
      "summary_ja": "隔離されたワークスペース間で質問を転送でき、チャット間の文脈コピーの手間を解消。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:10+09:00",
      "title_ja": "生の状態のNMRスペクトルを精密な分子構造に変換",
      "summary_ja": "加工前のNMRスペクトルデータから、正確な分子構造へと変換する技術を開発。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "世界にアニメーションを宿す",
      "summary_ja": "AIを用いて完全に編集可能なアニメーションを作成・改善するアーティスト向け手法。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astra搭載の金融サービス向け新ChatGPT",
      "summary_ja": "金融推論や検索を強化。企業スクリーニングツールや拡張された金融データに対応。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "埋め込み技術を使用せずにショッピング関連のトピックを抽出する機械知能技術。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイムなセキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した組み込み型のセキュリティ監視エージェントの初期評価。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全性の論拠）への取り組みの最新情報",
      "summary_ja": "訓練の開始・一時停止判断に用いるアライメント、封じ込め、監視の評価方法を説明。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "カナダ・トロントへのOpenAI拠点開設",
      "summary_ja": "トロントオフィスを開設し現地採用を開始。カナダ企業による在庫管理や書類審査活用例も。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "強化学習による生成レトリバーの共進化：CoGRフレームワーク",
      "summary_ja": "LLMを用いて、クエリとアイテム双方の検索表現を直接構築する新しい検索の枠組み。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "高エネルギー粒子によるビット反転を、推論時に検知・修復するProjection Healingを提案。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的学習：ポピュレーション・サービング",
      "summary_ja": "推論時のノイズ摂動モデル群の評価を集約し、モデルを定期更新する新しい提供手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2ドラフターによるノートPC・スマホでのLFM3の最大4.5倍の高速化",
      "summary_ja": "DFlash2ドラフターを導入することで、モバイル端末におけるLFM3の実行速度を大幅に向上。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトからアクションへ：Isaac SimとJetson Orin NanoによるMicroduckのエージェント制御",
      "summary_ja": "シミュレーションおよび実機デバイス上で、AIエージェントによるロボット制御を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの発表",
      "summary_ja": "企業や研究者が、未解決の課題解決に向けた次世代AI機能へアクセスできる新プログラム。"
    },
    {
      "lab": "OpenAI",
      "title": "GPT-Ada helps physicists make progress on decades-old problems",
      "summary": "In two preprints, physicists describe how GPT-Ada helped them model an accelerating universe and move closer to simulating the Standard Model in real time.",
      "url": "https://openai.com/index/gpt-ada-physics",
      "published": "2026-12-21T15:00:00+09:00",
      "title_ja": "GPT-Adaが物理学者の数十年来の難問解決を支援",
      "summary_ja": "加速宇宙のモデル化や、標準模型のリアルタイム・シミュレーションに向けた研究を前進。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーに及ぼすリスク",
      "summary_ja": "検索データの共有義務化が、プライバシー保護の観点でいかに危険であるかを論じる。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "Geminiを活用した、アルゴリズムと理論に基づく数学的な証明プロセスの探索。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルのネックを越えて：Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "バイオサイエンス分野などで、特定のモデルを迅速に専門化・試作する手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声のみで学習するモデルが、計算量に応じてどう性能向上するかを解明。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向けの単一LoRAアダプターによる効率的な推論レベル別コーディング",
      "summary_ja": "一つのアダプターで、あらゆる推論レベルのエージェント的コーディングを効率化。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3のためにvLLMへセグメンテーションとテキストレス・ポインティングを追加",
      "summary_ja": "視覚モデルMolmo 3向けに、画像領域の分割やポインティング機能をvLLMに実装。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによるフロンティアモデルの拡張",
      "summary_ja": "Granite Switchを用いて、最先端のモデル機能を強化・補完するアップデート。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "好みと意図の融合：Apple Music検索における関連性ゲート型パーソナライゼーション",
      "summary_ja": "ユーザー履歴から好みを反映しつつ、フィルターバブルを防ぎ検索の曖昧さを解消。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "専門家共同活性化による投機的デコードを用いた効率的なMoE",
      "summary_ja": "メモリ転送のボトルネックを解消し、MoEモデルの投機的デコードを高速化する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの潮流：専門知識、アクセス、そして透明性",
      "summary_ja": "AIの評価における専門性や公開性など、現在の評価体系の全体像をマッピング。"
    }
  ]
};
