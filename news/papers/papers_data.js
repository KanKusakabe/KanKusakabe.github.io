window.papersData = {
  "updated_at": "2026-12-03 13:50 JST",
  "arxiv": [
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
      "id": "2611.38702",
      "title": "Robo3D-VLM: Grounding Embodied Reasoning in 3D for Robotic Manipulation",
      "url": "https://arxiv.org/abs/2611.38702",
      "pdf": "https://arxiv.org/pdf/2611.38702",
      "authors": [
        "Mingchao Qi",
        "Zihao Liu",
        "Yuanjin Li",
        "Jie Li",
        "Yuebo Meng",
        "Xing Liu"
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
        "cap",
        "sota"
      ],
      "star_quote": "a 38.0-point improvement over the strongest baseline.",
      "signals": [],
      "headline": "3D空間推論を物理実行へ直結させるRobo3D-VLMによる汎用ロボット操作",
      "what": "視覚トークンにピクセル整合ポイントマップを融合し、推論の全過程を3D点として出力する7BパラメータのVLMです。SFTによる3D空間理解の習得後、3D報酬を用いた強化学習（RFT）で動作を最適化します。",
      "enables": "実環境のFrankaタスクにおいて、ロボット専用の追加学習なしで88.0%の成功率を達成し、既存の強力なベースラインを38.0ポイント上回りました。",
      "why_it_matters": "画像平面での推論と物理空間での実行の間にあった「ピクセルと空間のギャップ」を埋め、複雑な接触を伴うタスクの汎用性を向上させています。",
      "tags": [
        "ロボティクス",
        "VLM",
        "3D空間推論"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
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
      "id": "2611.38034",
      "title": "Compact SSM Hidden States for Accurate and Efficient Event-Based Vision",
      "url": "https://arxiv.org/abs/2611.38034",
      "pdf": "https://arxiv.org/pdf/2611.38034",
      "authors": [
        "Nikola Zubi\\'c",
        "Haiqing Hao",
        "Davide Scaramuzza"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "our detector improves accuracy over the strongest asynchronous baselines from 0.72 to 9.92 AP points",
      "signals": [],
      "headline": "SSM隠れ状態を用いたイベントベース・ビジョンの高速化と高精度化の両立",
      "what": "イベントカメラの疎なデータを処理する際、空間トークンを少数のコンパクトなState-Space Model (SSM) 隠れ状態に圧縮する手法です。計算の大部分をこの圧縮された状態空間で行い、最終的に元の位置へ展開して物体検出を行います。",
      "enables": "Gen1やDSECなどのベンチマークで、既存の非同期ベースラインを0.72〜9.92 APポイント上回りつつ、計算量と推定エネルギー消費量を20倍削減しました。",
      "why_it_matters": "高精度なパケット処理と、低消費電力なイベント毎処理の利点を組み合わせており、モバイルやドローンなどのエッジデバイスでの実用性を高めています。",
      "tags": [
        "コンピュータビジョン",
        "SSM",
        "イベントカメラ"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38211",
      "title": "GeoGrain: Granularity-Aware Layout-to-Image Generation for Small Objects in Remote Sensing Imagery",
      "url": "https://arxiv.org/abs/2611.38211",
      "pdf": "https://arxiv.org/pdf/2611.38211",
      "authors": [
        "Taehwan Kim",
        "Jeonghyeok Do",
        "Munchurl Kim"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Please visit our project page at https://kaist-viclab.github.io/GeoGrain_site",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "GeoGrain improves AP over the strongest baseline by 18.6 and 6.3 points, respectively",
      "signals": [],
      "headline": "リモートセンシング画像における微小オブジェクトのレイアウト忠実度を向上させるGeoGrain",
      "what": "Oriented Bounding Boxes (OBBs) に基づく画像生成において、局所的な幾何条件をエンコードするGAGEと、OBBと重なるグリッドセルを細分化するGATEを導入したフレームワークです。",
      "enables": "SODA-AおよびAI-TOD-Rデータセットにおいて、従来のベースラインをそれぞれ18.6および6.3ポイント上回るAPを達成し、実写に近い精度での生成が可能になりました。",
      "why_it_matters": "従来のLatentグリッドでは表現が困難だった微小な物体の形状や向きを、適応的なトークン分割によって正確に制御できる点に意義があります。",
      "tags": [
        "画像生成",
        "リモートセンシング",
        "Layout-to-Image"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38402",
      "title": "Direct access attention: associative recall at a fraction of the compute of softmax, linear attention and state-space models",
      "url": "https://arxiv.org/abs/2611.38402",
      "pdf": "https://arxiv.org/pdf/2611.38402",
      "authors": [
        "Simon Dennis (i14)",
        "Rivaan Patil (i14)",
        "Hao Guo (i14)",
        "Kevin Shabahang (i14)"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "21 pages",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Direct access attention replaces context search with a learned integer lookup.",
      "signals": [],
      "headline": "SoftmaxやSSMを凌駕する計算効率を持つDirect Access Attentionの提案",
      "what": "コンテキスト検索を学習済みの整数ルックアップに置き換える手法です。各トークンを符号ビットに投影し、$2^{d_k}$個のメモリセルから直接値を読み書きすることで、文脈長に依存しない$O(d_k+d_v)$の計算量で動作します。",
      "enables": "512組の連想記憶タスクにおいてSoftmaxと同等の100%の精度を維持しつつ、デコードコストを3桁削減しました。これはLinear AttentionやSelective SSMが対応できない規模でも機能します。",
      "why_it_matters": "アテンションの計算量を劇的に抑えつつ、Softmaxに匹敵する表現力を保持できるため、超長文脈処理の新たな基盤となる可能性があります。",
      "tags": [
        "機械学習",
        "Attention",
        "計算効率化"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38730",
      "title": "HeightProg: Typed Programs over Frozen Sensors for Metric 3D Question Answering on Aerial Images",
      "url": "https://arxiv.org/abs/2611.38730",
      "pdf": "https://arxiv.org/pdf/2611.38730",
      "authors": [
        "Yuhang Jiang",
        "Guohui Deng",
        "Zhongwen Hu",
        "Nan Wang",
        "Jian Ma"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages including the supplementary material. Project page: https://avalon-s.github.io/HeightProg",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "HeightProg reaches 74.6% on Geo3DVQA, 25 points above the published fine-tuned model",
      "signals": [],
      "headline": "空中写真から3Dの物理量を測定・回答するトレーニングフリーなHeightProg",
      "what": "画像を見ない4Bの言語モデルが質問をプログラムに変換し、それを単眼高度推定器や標高モデルから得た「メートル単位のレイヤー」上で実行するシステムです。次元解析を用いて高度スケールに依存しない回答を導出します。",
      "enables": "Geo3DVQAベンチマークにおいて、ファインチューニングされた既存モデルを25ポイント上回る74.6%の精度を達成しました。",
      "why_it_matters": "推論と計測を分離することで、VLMが苦手とする絶対的な物理量（建物の高さなど）の回答精度と根拠の透明性を高めています。",
      "tags": [
        "VLM",
        "リモートセンシング",
        "3D QA"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39816",
      "title": "Why Stop at Software? Recursive Self-Improvement Reaches Robot Hardware",
      "url": "https://arxiv.org/abs/2611.39816",
      "pdf": "https://arxiv.org/pdf/2611.39816",
      "authors": [
        "Yida Yang",
        "Ao Zhou",
        "Wei He",
        "Guang Chen"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "9 pages, 5 figures, 1 table",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "first framework for recursive self-improvement (RSI) of robot hardware",
      "signals": [],
      "headline": "ロボット自身が試行錯誤を通じてハードウェア（治具やセンサ）を再設計する枠組み",
      "what": "自己再帰的改善（RSI）をソフトウェアだけでなくハードウェアにも拡張したHardwareRSIフレームワークです。実行フィードバックから現在のハードの限界を特定し、機構やセンサの設計変更を自律的に繰り返します。",
      "enables": "36個のシミュレーションタスク中、初期ハードでは3つしか成功しなかったものが、再設計を経て33個のタスクを完了できるようになりました。",
      "why_it_matters": "固定された身体能力の枠を超え、エージェントが自ら物理的な「道具」や「身体」を最適化して困難なタスクを解決する道を開きました。",
      "tags": [
        "ロボティクス",
        "自己改善",
        "ハードウェア設計"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39990",
      "title": "Planning as Likelihood Evaluation: A Score-Based Theory of Joint-Embedding World Models",
      "url": "https://arxiv.org/abs/2611.39990",
      "pdf": "https://arxiv.org/pdf/2611.39990",
      "authors": [
        "Junyi Hu",
        "Zhewen He",
        "Shuaihang Yuan",
        "Haomian Huang",
        "Jiazhao Liang",
        "Zhenhua Li"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "22 pages, 13 figures, 16 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Planning is then likelihood evaluation: one forward pass per candidate",
      "signals": [],
      "headline": "プランニングを尤度評価として捉える新しい世界モデルS-JEPA",
      "what": "ロボットの計画（プランニング）を、将来のロールアウト生成ではなく、候補となるアクション下での目標の負の対数尤度を評価することと定義する理論です。デノイジング・スコアマッチングの枠組みを用いています。",
      "enables": "CALVIN操作タスクにおいて、従来の距離関数ベースの手法（31%）に対し、言語指示のみで63%の成功率を達成し、計算速度も大幅に向上しました。",
      "why_it_matters": "手書きの報酬関数や時間のかかるシミュレーションを必要とせず、単一の順伝播で画像や言語による目標達成度を評価できる効率的な計画手法です。",
      "tags": [
        "ロボティクス",
        "世界モデル",
        "強強化法習"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39410",
      "title": "Dora and Dave: Learning to Synthesize Verified Broadcast Algorithms",
      "url": "https://arxiv.org/abs/2611.39410",
      "pdf": "https://arxiv.org/pdf/2611.39410",
      "authors": [
        "Diogo Vaz",
        "David R. Matos",
        "Miguel L. Pardal",
        "Miguel Correia"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce a verifier-guided test-time search approach over a grammar-constrained program space, based on a per-run online learning process",
      "signals": [],
      "headline": "検証器ガイド付き探索により分散アルゴリズムを自律合成するDora and Dave",
      "what": "事前学習済みモデルに頼らず、オンライン学習とモンテカルロ木探索を用いるエージェントDoraと、形式検証を行うエージェントDaveを組み合わせた分散アルゴリズム合成手法です。",
      "enables": "信頼できる放送（Reliable Broadcast）等の問題において、人間の設計に匹敵するアルゴリズムを1日の計算で合成し、従来手法の18倍の正解数を確認しました。",
      "why_it_matters": "膨大な探索空間を持つ分散システムの設計において、厳密な形式検証をループに組み込むことで、バグのない複雑なプロトコルの自動生成を可能にします。",
      "tags": [
        "分散システム",
        "プログラム合成",
        "形式検証"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "url": "https://arxiv.org/abs/2611.38132",
      "pdf": "https://arxiv.org/pdf/2611.38132",
      "authors": [
        "Venus Team",
        "Sunhao Dai",
        "Changle Qu",
        "Minghao Tang",
        "Xiaofeng Wu",
        "Jingwen Chen"
      ],
      "categories": [
        "cs.CL",
        "cs.AI",
        "cs.IR"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 51,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill.",
      "signals": [
        "HF ▲51"
      ],
      "headline": "エージェントの状況に合わせて必要なスキルを自律的に検索・取得するSkill-Venus",
      "what": "タスク実行中に不足している能力を補うため、エージェントが自ら検索クエリを生成し、適切なスキル（外部ツールや関数）をロードして実行するメタスキル・フレームワークです。",
      "enables": "3つのエージェントモデルにおいて、エンドツーエンドのタスクスコアを平均6.3%向上させつつ、スキル検索の呼び出し回数を26.4%削減しました。",
      "why_it_matters": "初期プロンプトに基づく固定的なツール利用ではなく、実行過程で進化するニーズに応じた動的なスキル獲得を実現しています。",
      "tags": [
        "LLMエージェント",
        "情報検索",
        "ツール利用"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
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
      "id": "2611.40991",
      "title": "GlycoGen: Glycan Structure Prediction with Crystallizing Flows",
      "url": "https://arxiv.org/abs/2611.40991",
      "pdf": "https://arxiv.org/pdf/2611.40991",
      "authors": [
        "Romain Lacombe"
      ],
      "categories": [
        "q-bio.QM",
        "cs.AI",
        "cs.LG",
        "q-bio.BM"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at the 40th Conference on Neural Information Processing Systems (NeurIPS 2026). 23 pages, 6 figures. Project page: https://romainlacombe.com/glycogen. Code and benchmark: https://github.com/rlacombe/GlycoGen",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "GlycoGen reaches 92.67% top-1 accuracy in 17 passes and 90.19% in a single pass, surpassing GlycoBART by 11.7 percentage points with a 14x to 61x speedup.",
      "signals": [],
      "headline": "糖鎖構造予測を14〜61倍高速化するDiscrete Flow Matchingモデル GlycoGen",
      "what": "質量分析データから糖鎖構造を特定するため、Discrete Flow Matchingと決定論的なサンプラー「Crystallizing Flows」を組み合わせた手法です。逐次デコードを排除し、全トークンを並列生成します。",
      "enables": "CandyCrunch v2ベンチマークにおいて、既存のSOTAであるGlycoBARTを精度で11.7ポイント上回り、かつ14倍から61倍の高速化を達成しました。",
      "why_it_matters": "これまで計算コストが障壁となっていた大規模な糖鎖解析において、リアルタイムでの構造予測を可能にし、バイオ医薬品や免疫学の研究を加速させます。",
      "tags": [
        "バイオインフォマティクス",
        "Flow Matching",
        "糖鎖科学"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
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
      "id": "2611.38324",
      "title": "Do You Feel Dizzy? A Language Model That Senses Its Own Precision",
      "url": "https://arxiv.org/abs/2611.38324",
      "pdf": "https://arxiv.org/pdf/2611.38324",
      "authors": [
        "Tianxiang Dai",
        "Jonathan Fan"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "28 pages, 8 figures, 12 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "two models from different families then name which of nine precisions they run at",
      "signals": [],
      "headline": "自身が実行されている計算精度（FP32からInt2まで）を自己診断できる言語モデル",
      "what": "モデルの重みは固定したまま、量子化時の丸め誤差を信号として受け取る専用の「感覚トークン」と配線層を追加学習させる手法です。モデルが自身の実行基盤を認識できるように設計されています。",
      "enables": "llama.cpp環境において、32ビット浮動小数点から2ビット整数まで、9つの異なる精度を98.9%〜99.9%の確率で正しく特定することに成功しました。",
      "why_it_matters": "分散配置や複雑な最適化が進む中で、外部ツールに頼らずモデル自身が自身の状態を診断し、能力の限界を判断するための第一歩となります。",
      "tags": [
        "LLM",
        "量子化",
        "AI安全"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39870",
      "title": "MobileLLM-R2: Advancing On-Device Language Models from Reasoning to Agents",
      "url": "https://arxiv.org/abs/2611.39870",
      "pdf": "https://arxiv.org/pdf/2611.39870",
      "authors": [
        "Changsheng Zhao",
        "Ernie Chang",
        "Zechun Liu",
        "Dylan R. Ashley",
        "Matteo Paltenghi",
        "Vikas Chandra"
      ],
      "categories": [
        "cs.AI",
        "cs.CL",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Model checkpoints are available at https://huggingface.co/facebook/MobileLLM-R2-2.5B",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "best performance on AIME'24, LiveCodeBench, and other tasks among evaluated models",
      "signals": [],
      "headline": "オンデバイス向け2.5Bモデルでエージェント能力を最大化するMobileLLM-R2",
      "what": "事前学習データの混合比を再帰的に最適化し、ポストトレーニングで推論とエージェント対話の両パターンを統合する学習レシピです。知識の欠落を事前学習段階で防ぐ「readiness predictor」などの手法を導入しています。",
      "enables": "1.2Tトークンの学習量ながら、2.5BモデルでSWE-Bench Verifiedにおいて7.3Bまでの他モデルを15.3ポイント上回る最高性能を達成しました。",
      "why_it_matters": "計算資源の限られたモバイル環境で、高度なプログラミング支援やエージェント実行を可能にするためのエンドツーエンドな構築手法を提示しています。",
      "tags": [
        "LLM",
        "オンデバイスAI",
        "エージェント"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.41324",
      "title": "InfiX-V1: New Progressive Training Paradigm towards Cost-Efficient Frontier Intelligence",
      "url": "https://arxiv.org/abs/2611.41324",
      "pdf": "https://arxiv.org/pdf/2611.41324",
      "authors": [
        "Botao Yang",
        "Chenghao Zhang",
        "Congkai Xie",
        "Dongkuan Wu",
        "Donglai Ge",
        "Fangwei Zuo"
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
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "PACE (Progressive Adaptive Cognitive Expansion), a new cost-effective training paradigm",
      "signals": [],
      "headline": "モデルの成長に合わせて学習ペースを調整する高効率MoEモデル InfiX-V1",
      "what": "PACE（Progressive Adaptive Cognitive Expansion）と呼ばれる、学習中にモデルの幅と深さを動的に拡張し、同時にデータの難易度や質もスケールアップさせる学習パラダイムです。",
      "enables": "209B（有効14B）のMoEモデルにおいて、DeepSeek-V4-Flashなどの競合モデルに対し、計算量あたりの「知能」で約8倍の効率を実現しました。",
      "why_it_matters": "固定されたモデル容量による学習後半の停滞を防ぎ、低コストで最先端のフロンティアモデルに匹敵する性能を得られることを示しています。",
      "tags": [
        "LLM",
        "MoE",
        "学習効率"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.41696",
      "title": "Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data",
      "url": "https://arxiv.org/abs/2611.41696",
      "pdf": "https://arxiv.org/pdf/2611.41696",
      "authors": [
        "Randall Balestriero",
        "Yann LeCun"
      ],
      "categories": [
        "cs.AI",
        "cs.CL",
        "cs.CV",
        "stat.AP"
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
      "star_quote": "lets a language model reason about a modality without training any network on paired data",
      "signals": [],
      "headline": "ペアデータなしで言語モデルが未知のモダリティを推論するPlatonic Reasoning",
      "what": "テキストとモダリティ（脳波や物理シミュレーション等）の直接的なペアデータを使わず、共通の「プラトン的表現空間」を介して言語モデルとエンコーダを整列させる手法です。少数の例示だけで機能します。",
      "enables": "10個のペアデータのみで、物理シミュレーションに関する質問に対して、Qwen3.8やGemma 4をファインチューニングした場合よりも高い精度で回答しました。",
      "why_it_matters": "テキストとのペアデータが存在しない科学分野の様々なデータ（EEGなど）に対して、自然言語での推論や説明を可能にする汎用的なアプローチです。",
      "tags": [
        "マルチモーダル",
        "自己教師あり学習",
        "科学的推論"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38446",
      "title": "Ratio-Free Policy Optimization: A Bias-Variance View of On-Policy Fine-Tuning",
      "url": "https://arxiv.org/abs/2611.38446",
      "pdf": "https://arxiv.org/pdf/2611.38446",
      "authors": [
        "Xiaohu Xie",
        "Shahin Boluki",
        "Ketan Ramaneti",
        "Apoorva Kumar",
        "Benjamin Z. Yao"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "21 pages, 9 figures. Under review",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Ratio-Free Policy Optimization (RFPO), which optimizes the surrogate $J_{\\text{RF}}(\\pi_\\theta) = E_{\\pi_{\\text{old}}}[A \\log \\pi_\\theta]$",
      "signals": [],
      "headline": "比率計算を排除して学習の安定性を高めた強化学習手法 RFPO",
      "what": "PPOやGRPOで用いられる重点サンプリングの「比率（Ratio）」を排除し、報酬加重最大尤度目的関数を用いる手法です。z-scoreアドバンテージやトークン毎の信頼領域により安定性を確保します。",
      "enables": "数学やコーディングのタスクにおいて、GRPOがステップ数の増加とともに性能劣化や崩壊を起こす条件下でも、RFPOは一貫して高い精度を維持し、計算速度も1.4倍向上しました。",
      "why_it_matters": "LLMの強化学習におけるドリフト問題や学習の不安定性を、理論的なバイアス・バリアンス分析に基づき根本から解決しています。",
      "tags": [
        "強化学習",
        "LLM",
        "最適化"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39341",
      "title": "Cryptanalytic Extraction on a Single Full Transformer Block with Arbitrary Precision",
      "url": "https://arxiv.org/abs/2611.39341",
      "pdf": "https://arxiv.org/pdf/2611.39341",
      "authors": [
        "Jiaqi Zheng",
        "Zirui Chen",
        "Xiaoyang Dong"
      ],
      "categories": [
        "cs.CR"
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
      "star_quote": "the first end-to-end cryptanalytic extraction attack on a complete single dual pre-RMSNorm residual Transformer block",
      "signals": [],
      "headline": "クエリ応答のみからTransformerブロックの全パラメータを復元する攻撃手法",
      "what": "入出力のみが参照可能なブラックボックス設定から、RMSNormや残差接続を含む現代的なTransformerブロックのパラメータを抽出する、初の精度非依存型パイプラインです。",
      "enables": "FP64精度の環境において、パラメータ1つあたり0.26〜0.47回のクエリで、相対誤差$10^{-15}$という極めて高い精度でのモデル抽出に成功しました。",
      "why_it_matters": "正規化層などの複雑な結合を持つ実用的なアーキテクチャに対しても秘密の重みが盗み出されるリスクがあることを証明しており、AIのセキュリティ対策の重要性を示唆しています。",
      "tags": [
        "AIセキュリティ",
        "Transformer",
        "モデル抽出"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39885",
      "title": "PCGS: Photometrically constrained Gaussian splatting for sparse-view asteroid shape reconstruction",
      "url": "https://arxiv.org/abs/2611.39885",
      "pdf": "https://arxiv.org/pdf/2611.39885",
      "authors": [
        "Xin-Yu Xiao",
        "Fei He",
        "Wei Lin"
      ],
      "categories": [
        "cs.CV",
        "astro-ph.EP",
        "astro-ph.IM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Code and supplementary materials: https://github.com/Xin-YuXiao/AsteroidModeling",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "PCGS achieves mean shape errors of 0.59 m on Itokawa, 0.62 m on Ryugu",
      "signals": [],
      "headline": "少数の画像から小惑星の精密な3D形状を復元するPCGS",
      "what": "Gaussian Splattingを拡張し、小惑星特有の測光特性（ルナ・ランベルト則）や太陽光照射条件を制約として組み込んだ形状復元手法です。夜側（未照面）の保護機能を持ちます。",
      "enables": "ItokawaやRyugu等のデータセットにおいて、約50枚の画像から、COLMAP等の従来手法を凌駕する0.5m〜0.6mの平均誤差で形状を復元しました。",
      "why_it_matters": "宇宙探査機が天体に到着して数日以内に、限られた画像から高精度な global shape model をGPU 1枚・30分で作成できる即応性に意義があります。",
      "tags": [
        "3D復元",
        "Gaussian Splatting",
        "宇宙探査"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40542",
      "title": "Thinking Deeper, Not Longer: Adaptive Looped Latent Reasoning for Video",
      "url": "https://arxiv.org/abs/2611.40542",
      "pdf": "https://arxiv.org/pdf/2611.40542",
      "authors": [
        "Joungbin An",
        "Mi Luo",
        "Kristen Grauman"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://vision.cs.utexas.edu/projects/vloop",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "repeatedly loops the hidden states of the question and a few latent slots",
      "signals": [],
      "headline": "隠れ状態を繰り返しループさせて動画推論を深化させるVLoop",
      "what": "動画の各フレームを一度エンコードした後、質問と少数の潜在スロットの隠れ状態をコアレイヤーに繰り返し通す手法です。計算量をわずか1.2%増やすだけで推論の「深さ」を調整できます。",
      "enables": "動画ベンチマークにおいて、ベースモデル比で平均3.9ポイント向上し、従来のCoT手法（Chain-of-Thought）よりも5倍高速かつ高精度な回答を達成しました。",
      "why_it_matters": "テキストで思考過程を出力するのではなく、潜在空間内での「ループ」による適応的な思考（Adaptive Reasoning）を実現した効率的な手法です。",
      "tags": [
        "動画理解",
        "VLM",
        "効率的推論"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40610",
      "title": "VaRL: Value-assisted Reinforcement Learning for Diffusion Post-Training",
      "url": "https://arxiv.org/abs/2611.40610",
      "pdf": "https://arxiv.org/pdf/2611.40610",
      "authors": [
        "Hanzhong Guo",
        "Jie Wu",
        "Shen Nie",
        "Zilyu Ye",
        "Jiahang Cao",
        "Zhe Zhang"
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
        "new"
      ],
      "star_quote": "on-policy endpoint-distillation framework that learns a differentiable approximation",
      "signals": [],
      "headline": "拡散モデルの事後学習を効率化する価値支援型強化学習 VaRL",
      "what": "将来のデノイジング軌跡を学習する「学生モデル」を導入し、1ステップの逆伝播で全推論ステップを考慮した勾配を得るフレームワークです。RLにおける価値関数の役割を拡散モデルに適用しています。",
      "enables": "FLUX.1-dev等のモデルにおいて、10,000回以上の更新にわたる安定した学習を実現し、美観や動作のスコアでベースラインを大幅に上回りました。",
      "why_it_matters": "計算コストの高い拡散モデルの多ステップ推論全体を微分可能に近似することで、効率的かつ安定的な報酬最適化が可能になりました。",
      "tags": [
        "拡散モデル",
        "強化学習",
        "画像生成"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40824",
      "title": "Klein Neural Networks++",
      "url": "https://arxiv.org/abs/2611.40824",
      "pdf": "https://arxiv.org/pdf/2611.40824",
      "authors": [
        "Ying Zhang",
        "Nicu Sebe",
        "Ziheng Chen"
      ],
      "categories": [
        "cs.LG",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "54 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "build a Klein neural network framework of closed-form operators",
      "signals": [],
      "headline": "計算効率と安定性に優れたクライン幾何ニューラルネットワークの構築",
      "what": "双曲幾何学の一種であるクラインモデル（Klein model）を用いたニューラルネットワーク層の包括的なフレームワークです。密閉型のアインシュタイン中点（Einstein midpoint）計算などを導入しています。",
      "enables": "従来の双曲NNと比較して、CIFAR-100の学習において速度を4倍に向上させ、GPUメモリ使用量を3分の1に削減しつつ、同等の精度を維持しました。",
      "why_it_matters": "階層構造の表現に適した双曲幾何において、これまで主流だったポアンカレ球やローレンツモデルよりも計算効率と訓練安定性に優れる選択肢を提示しました。",
      "tags": [
        "双曲幾何学",
        "ニューラルネットワーク",
        "計算効率化"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.41237",
      "title": "WorldCompiler: Learn What the View Shows, Execute How the World Changes",
      "url": "https://arxiv.org/abs/2611.41237",
      "pdf": "https://arxiv.org/pdf/2611.41237",
      "authors": [
        "Yihao Hu",
        "Yitong Lin",
        "Pan Wang",
        "Deyuan Liu",
        "Hang Wang",
        "Xianglong Zeng"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "26 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "vision-language model predicts only a typed update, and a compiler applies it",
      "signals": [],
      "headline": "視覚的観測と世界状態の更新を分離して理解するWorldCompiler",
      "what": "ストリーミング動画において、VLMが「何が見えたか」のみを出力し、それを別個の「コンパイラ」が時間法則に従って世界状態（永続的な事実やカウント等）へ反映させる分離型アーキテクチャです。",
      "enables": "StreamingBench等の主要ベンチマークにおいて、公開されているすべてのモデルを上回る最高性能（SOTA）を達成しました。",
      "why_it_matters": "観測と状態更新を分離（decoupling）することで、カメラが外れた後の物体の記憶や、長期的な変化の追跡において極めて高い信頼性を得ています。",
      "tags": [
        "動画理解",
        "世界モデル",
        "ストリーミングAI"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38375",
      "title": "Synthesizing Fast and Accurate Immediate-Response DRAM Latency Models with Agents",
      "url": "https://arxiv.org/abs/2611.38375",
      "pdf": "https://arxiv.org/pdf/2611.38375",
      "authors": [
        "Haocong Luo",
        "Nisa Bostanc{\\i}",
        "Ataberk Olgun",
        "Harsh Songara",
        "Jikun Wang",
        "Konstantinos Sgouras"
      ],
      "categories": [
        "cs.AR",
        "cs.AI",
        "cs.PF"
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
      "star_quote": "Opus 5.5 (most accurate) achieves 0.15% mean core-cycle error and 0.063 normalized per-request error (56.5x and 7.4x lower than the best baseline per metric",
      "signals": [],
      "headline": "エージェントが自律合成する高速・高精度なDRAMレイテンシ予測モデル",
      "what": "LLMエージェントがDRAMシミュレータの誤差を分析し、より正確な予測モデルを自律的に提案・改善する手法です。設計されたモデルは読みやすく説明可能なホワイトボックス形式となります。",
      "enables": "サイクル精度のシミュレータに対し、0.15%という極めて低い誤差を達成しつつ、ベースラインより最大56倍高い精度と31倍の高速化を実現しました。",
      "why_it_matters": "従来は手作業で数ヶ月かかっていた複雑なハードウェアシミュレーション用モデルの設計を、AIエージェントによって数時間〜数日で自動化できる可能性を示しています。",
      "tags": [
        "コンピュータアーキテクチャ",
        "LLMエージェント",
        "シミュレーション"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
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
    },
    {
      "id": "2611.38006",
      "title": "MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?",
      "url": "https://arxiv.org/abs/2611.38006",
      "pdf": "https://arxiv.org/pdf/2611.38006",
      "authors": [
        "Jiaqi Tang",
        "Xiaogang Xu",
        "Youyang Zhai",
        "Yaoyu Yang",
        "Jianmin Chen",
        "Botong Geng"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "website: https://ocean-mind-lab.github.io/projects/marrbench/",
      "hf_upvotes": 56,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲56"
      ],
      "headline": "マルチモーダルエージェントの真の知覚能力を測るMarrBench",
      "what": "古典的なコンピュータビジョンのタスク（エッジ検出、レイアウト解析等）を、外部ツールを使わず「自らプログラムを書いて描画する」ことで解決させる新しい評価用ベンチマークです。",
      "enables": "Gemini 4 ArgonやGPT-6.1 Solなどの最新モデルを評価し、物体の認識（Coarse-level）に比べ、ピクセル単位の正確な描画（Pixel-level）が依然として大きな課題であることを明らかにしました。",
      "why_it_matters": "「回答の正しさ」だけでなく「プログラムを通じた空間理解の正確さ」を問うことで、VLMの視覚的知能の限界を定量的に示しています。",
      "tags": [
        "マルチモーダル",
        "ベンチマーク",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.41909",
      "title": "Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation",
      "url": "https://arxiv.org/abs/2611.41909",
      "pdf": "https://arxiv.org/pdf/2611.41909",
      "authors": [
        "Xu He",
        "Runqi Wang",
        "Hejia Chen",
        "Jiaming Zhang",
        "Haoxian Zhang",
        "Songlin Tang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://hjrphoebus.github.io/Semantic-Forcing/",
      "hf_upvotes": 45,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲45"
      ],
      "headline": "対話型動画生成における意味的一貫性を維持するSemantic Forcing",
      "what": "逐次的なテキスト指示に従って動画を生成する際、まず言語モデルプランナーが視覚的な意味トークンの推移を予測し、それに沿って拡散モデルが描画を行うストリーミングフレームワークです。",
      "enables": "構築したEventVidデータセットを用いた実験で、従来のストリーミング生成手法よりも指示への忠実度と、長期間にわたる映像の一貫性を大幅に向上させました。",
      "why_it_matters": "動画生成において高レベルな「意味的な計画」を導入することで、指示が重なった際の不自然な変化や繰り返しを防いでいます。",
      "tags": [
        "動画生成",
        "拡散モデル",
        "ストリーミング"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.38800",
      "title": "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
      "url": "https://arxiv.org/abs/2611.38800",
      "pdf": "https://arxiv.org/pdf/2611.38800",
      "authors": [
        "Pengfei Zhou",
        "Yixing Ma",
        "Weidong Tang",
        "Hexin Wang",
        "Shuo Liang",
        "Yi Zhang"
      ],
      "categories": [
        "cs.AI",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "27 pages. Project page: https://bench.cardinal-agi.com/aaaworld",
      "hf_upvotes": 32,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲32"
      ],
      "headline": "人間の評価に基づき高品質ゲーム生成能力を測定するAAAWorld",
      "what": "1,001個の多ジャンルなゲームを対象に、生成されたゲームのプレイ動画を人間が評価するベンチマークです。プレイヤーのフィードバックを用いた多段階の改善戦略も含まれます。",
      "enables": "GPT-6 Astraが最も高い品質達成度（Reference Attainment）を示し、自動評価メトリクスよりも人間のプレイに基づくフィードバックの方が性能向上に寄与することを明らかにしました。",
      "why_it_matters": "単にコードが動くかだけでなく、プレイヤーの体験という主観的かつ複雑な指標でAIの空間・論理推論能力を厳密に評価する枠組みを構築しました。",
      "tags": [
        "LLM",
        "ゲーム生成",
        "ベンチマーク"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40972",
      "title": "DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video",
      "url": "https://arxiv.org/abs/2611.40972",
      "pdf": "https://arxiv.org/pdf/2611.40972",
      "authors": [
        "Yi Wang",
        "Xin Zhao",
        "Tian Meng",
        "Rui Dai",
        "Chi Zhang",
        "Cui Tang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 31,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲31"
      ],
      "headline": "運転支援AIのストリーミング監視能力を評価するDriveStreamBench",
      "what": "車載カメラのストリーミング映像を監視し、ユーザーが指定した特定の条件（「信号が赤になったら教えて」等）が満たされた際にアラートを出せるかを評価するベンチマークです。",
      "enables": "最新のVLMを4つの認知レベルで評価し、既存のすべてのモデルが運転中の条件付きアラートにおいて実用レベルに達していないことを浮き彫りにしました。",
      "why_it_matters": "オフラインの画像認識ではなく、因果関係を伴う継続的な映像監視と、動的な指示への対応能力という、自動運転支援に必要な新たな評価軸を提示しています。",
      "tags": [
        "自動運転",
        "VLM",
        "ストリーミング"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.39720",
      "title": "PULSE: A Synchronized Five-Modality Dataset for Sensorimotor Coordination in Long-Horizon Daily Activities",
      "url": "https://arxiv.org/abs/2611.39720",
      "pdf": "https://arxiv.org/pdf/2611.39720",
      "authors": [
        "Wolin Liang",
        "Yang Gao",
        "Peiyu Yan",
        "Yuexiang Hu",
        "Yingjing Xiao",
        "Xiongfeng Ying"
      ],
      "categories": [
        "cs.LG",
        "cs.HC",
        "cs.RO"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted at NeurIPS 2026 (Evaluations and Datasets Track, Spotlight). 43 pages, 8 figures. Project page: https://scut-hai.github.io/PULSE/ Dataset: https://huggingface.co/datasets/velvet-pine-22/PULSE",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "触覚・生理信号を含む5つのモダリティを同期した活動データセットPULSE",
      "what": "全身のモーションキャプチャ、筋電図（EMG）、視線、慣性（IMU）、指先の圧力（触覚）の5つを100Hzで完全に同期記録した、日常活動の長期データセットです。",
      "enables": "欠損したセンサ情報の補完や、把持の予測、触覚データからの動作推定など、複数の高度な感覚運動学習タスクのベンチマークを可能にしました。",
      "why_it_matters": "従来の視覚・言語中心のデータセットとは異なり、身体の内外の信号を統合することで、より人間に近い感覚運動協調を持つロボットや支援システムの開発を促進します。",
      "tags": [
        "ロボティクス",
        "マルチモーダル",
        "データセット"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40152",
      "title": "Warp-2DGS: Learnable Warped Kernels for 2D Gaussian Splatting",
      "url": "https://arxiv.org/abs/2611.40152",
      "pdf": "https://arxiv.org/pdf/2611.40152",
      "authors": [
        "Huibin Li",
        "Chul Min Yeum"
      ],
      "categories": [
        "cs.CV",
        "cs.GR"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted to NeurIPS 2026 (Spotlight). Project page: https://matt-v50.github.io/Warp-2DGS/",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "2D Gaussian Splattingの境界品質を向上させる変形可能カーネル Warp-2DGS",
      "what": "2D Gaussianのプリミティブに学習可能な座標マッピングを追加し、カーネルを局所的に変形させる手法です。カーネル関数自体を置き換えるのではなく、変形によって鋭いエッジを表現します。",
      "enables": "従来の2DGSで発生していたギブス現象（不連続面付近の振動アーティファクト）を抑制し、PSNRやSSIMなどの画質指標で最高水準の性能を達成しました。",
      "why_it_matters": "計算コストを抑えつつ、微細な幾何学的詳細や鋭い境界を正確に再構成できるため、高品質な3Dレンダリングの実用性を高めています。",
      "tags": [
        "Gaussian Splatting",
        "3D復元",
        "コンピュータグラフィックス"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40194",
      "title": "Language Models Solve a Classic Theory-of-Mind Task Using Domain-General Mechanisms for Divergence Detection",
      "url": "https://arxiv.org/abs/2611.40194",
      "pdf": "https://arxiv.org/pdf/2611.40194",
      "authors": [
        "Idil Karen Sahin",
        "Taylor W. Webb",
        "Steven M. Frankland"
      ],
      "categories": [
        "cs.CL",
        "cs.AI"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "26 pages, 17 figures, 8 tables, 5 appendices. To appear at NeurIPS 2026 (Spotlight)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "LLMは領域横断的な「乖離検出」メカニズムで心の理論タスクを解決している",
      "what": "LLMが他者の信念を推論する際、専用の「他者の心」用回路を使っているのか、それとも汎用的な計算を用いているのかを因果媒介分析などで調査した研究です。",
      "enables": "Qwen2.5等において、世界の状態と表現の間の「乖離」を追跡する中間層のアテンションヘッドが、写真の正誤判定やPythonコードの変数解析などの異なるタスクでも共通して使われていることを突き止めました。",
      "why_it_matters": "LLMの高度な社会的推論能力が、実は特定の領域に閉じない汎用的な論理チェック機構に基づいている可能性を示唆しています。",
      "tags": [
        "LLM",
        "心の理論",
        "メカニズム解釈"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    },
    {
      "id": "2611.40316",
      "title": "Flow Matching Reinforcement Learning via SDE Inference",
      "url": "https://arxiv.org/abs/2611.40316",
      "pdf": "https://arxiv.org/pdf/2611.40316",
      "authors": [
        "Maojiang Su",
        "Tsung-En Lin",
        "Jerry Yao-Chieh Hu",
        "Guo Ye",
        "Haoran Lu",
        "Shang Wu"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted at NeurIPS 2026 (Spotlight)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "拡散・フロー双対性に基づく統一的なフローベース強化学習フレームワーク",
      "what": "決定論的なフローマッチング推論を強化学習に組み込むための理論的枠組みです。訓練時にはSDE（確率微分方程式）による探索を行い、展開時にはODE（常微分方程式）による決定論的な動作を可能にします。",
      "enables": "既存のフローベースRL手法を特殊なケースとして包含しつつ、高い性能転移保証（訓練時の改善が展開時にも維持されること）を理論的に証明しました。",
      "why_it_matters": "連続的な動作制御において、拡散モデルやフローモデルの強力な表現力を、理論的裏付けを持って効率的に学習・活用する道を開きました。",
      "tags": [
        "強化学習",
        "Flow Matching",
        "制御理論"
      ],
      "fetched_at": "2026-12-01T19:29:15.284244+09:00"
    }
  ],
  "hf": [
    {
      "id": "2611.34051",
      "title": "Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability",
      "abstract": "Linear attention offers an efficient solution for long-sequence modeling via linear complexity and fixed-size recurrent states. Gated DeltaNet-2 (GDN-2) introduces independent channel-wise control over erasure and writing, enhancing state-update expressiveness and in-context retrieval, yet it suffers from training failures during long-context training. We trace these failures to the asymmetry between reading and modification directions during erasure, which yields non-normal erase operators whose directional gains accumulate across tokens, triggering exponential state growth even without new writes. To resolve this, we propose , employing symmetric erasure to ensure non-expansive state propagation and decay-regulated residual writing to preserve writing flexibility. Theoretically, we establish an O(T) upper bound on recurrent state growth while retaining chunkwise parallel computation. Experiments on ~1.6B parameter models show that achieves stable training alongside improved long-context retrieval. Compared to GDN-2, it boosts the 128K average RULER score by 6.80 points in the recurrent setting and average accuracy across nine downstream tasks by 0.62 points in the hybrid setting.",
      "upvotes": 150,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2611.34051",
      "arxiv_url": "https://arxiv.org/abs/2611.34051",
      "title_ja": "Stable Gated DeltaNet-2: 再帰状態の不安定性の解明と緩和",
      "summary_ja": "非対称な消去操作による状態の指数関数的増大を防ぐ対称消去を導入し、学習を安定化。"
    },
    {
      "id": "2612.02442",
      "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
      "abstract": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the model's behalf -- prompts prescribe how to approach a task, tool suites and timeouts fix how to act, and threshold compaction decides what to remember -- and every such decision is fixed before the model has seen the task. For weaker models these presets are a crutch; for frontier models they become a cage. We introduce Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter -- and let it decide everything else. Across five domains and three frontier model families, Freehand is better, cheaper, and faster at the same time. It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 49% lower cost, and runs fastest on average: in a controlled side-by-side rerun, each of the other harnesses takes 17-62% longer. It also outperforms OpenCode, Pi, DeepSeek Harness, and a bash-only harness that still fixes its workflow and timeouts, while with lower-tier models the first-party harnesses win again. As models grow stronger, the best harness is the one that decides the least. Code: https://github.com/microsoft/FreeHand",
      "upvotes": 148,
      "github_stars": 291,
      "github_repo": "https://github.com/microsoft/FreeHand",
      "project_page": "https://microsoft.github.io/FreeHand/",
      "comments": 4,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02442",
      "arxiv_url": "https://arxiv.org/abs/2612.02442",
      "title_ja": "Freehand: エージェント・ハーネスにおける「苦い教訓」",
      "summary_ja": "固定されたプロンプトや制約を排除し、シェルとメモリのみを与える汎用的フレームワーク。"
    },
    {
      "id": "2611.34232",
      "title": "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms",
      "abstract": "Computer-using agents are increasingly expected to complete realistic user goals rather than isolated GUI actions. However, existing benchmarks typically isolate web, mobile, or desktop environments, leaving it unclear whether a single generalist agent can execute long-horizon workflows that span multiple operating systems and persistent application states. We introduce OS-Omni, a live cross-platform benchmark and execution environment for evaluating computer-using agents across Windows, Ubuntu, macOS, iOS, Android, and Web environments. OS-Omni is released in versioned waves of 300 tasks each; this paper focuses on the first release, v1, which contains 48 tasks per platform and 12 cross-platform workflows that pair a desktop with an Android phone. OS-Omni provides reproducible initialization, platform-specific adapters, trajectory logging, and executable final-state evaluators, and includes controlled service-backed applications for workflows involving account, cart, budget, calendar, message, and other persistent state. Human studies show that OS-Omni tasks require 67.54 interaction steps, substantially exceeding OSWorld references of 15.0 steps. On v1, the strongest evaluated agent, Claude Opus 5.5, reaches 68.5% average success, trailing the 77.3% human reference by 8.8 points; the gap is uneven across platforms, with frontier models exceeding humans on Linux but trailing them by more than 25 points on iOS and macOS. These results indicate that current agents remain far from platform-robust, long-horizon computer use, especially when success requires sustained state tracking and durable final-state changes.",
      "upvotes": 125,
      "github_stars": 126,
      "github_repo": "https://github.com/OS-Copilot/OS-Omni",
      "project_page": "https://os-copilot.github.io/OS-Omni-Home/",
      "comments": 4,
      "org": "Touchstone AI",
      "url": "https://huggingface.co/papers/2611.34232",
      "arxiv_url": "https://arxiv.org/abs/2611.34232",
      "title_ja": "OS-Omni: プラットフォーム横断的な長期ワークフローにおける汎用エージェントの評価",
      "summary_ja": "Windows、macOS、iOS等を含む、OSを跨いだ長期タスクを評価するベンチマーク。"
    },
    {
      "id": "2612.02428",
      "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
      "abstract": "Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds are increasingly specified upstream -- through detailed prompts, reference images and clips, or spatial proxies from artists, programs, game engines, and simulators -- leaving the video model to preserve what is specified and fill in the remaining visual detail. We call video models used this way generative renderers, and argue that video generation is shifting from open-ended content invention toward faithful conditional rendering. We organize external inputs along a specification ladder: text prompts (tier 0), subject references (tier 1), combinations of images, clips, audio, and timed text (tier 2), and externally constructed structure (tier 3), supplied as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesizing over 340 works and comparing 72 representative systems across tiers 1-3, we examine why this shift is happening now (physics, memory, iteration cost), why completing coarse proxies generatively remains attractive where rasterization requires finished 3D assets, and what separates 2026 systems from 2023 pipelines: persistent programmatic state, native clay references in commercial models, and real-time streaming. We then review interfaces, proxy interpretation, training, streaming, adherence evaluation, and the conditions under which this separation would fold back toward end-to-end generation.",
      "upvotes": 124,
      "github_stars": 85,
      "github_repo": "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      "project_page": "https://genrender-hub.github.io/",
      "comments": 3,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.02428",
      "arxiv_url": "https://arxiv.org/abs/2612.02428",
      "title_ja": "生成レンダラーとしてのビデオモデル：基盤、インターフェース、システム",
      "summary_ja": "動画生成を、指定された入力を忠実に描画する「生成レンダリング」へとシフトさせる提案。"
    },
    {
      "id": "2611.38800",
      "title": "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
      "abstract": "As Large Language Models (LLMs) advance in programming, complex game generation has emerged as a challenging testbed for spatial reasoning capability. However, evaluating generated games beyond runnability remains difficult: existing benchmarks rely mainly on programmatic checks or LLM-as-judges, overlooking the open-ended, subjective nature of player experience. We introduce AAAWorld, a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres. Our play-before-judge protocol pairs synchronized gameplay recordings and inputs with human ratings to measure Reference Attainment (RA), the percentage of quality achieved relative to the reference game. We propose an Efficient Elimination Evaluation (EEE) mechanism to facilitate game generation evaluation across Easy, Medium, and Hard tasks, plus a 15-task challenge comparing five harnesses and four-round feedback strategies. In the main study, certified annotators contributed 11,794 qualified evaluations over 979 playable versions across eight models and five harnesses. GPT-6 Astra achieves the highest RA in all three OpenCode tiers and outperforms Opus 5.5 on Easy and Medium despite lower Auto checklist scores. Multi-round analysis shows player feedback outperforms Reward-driven Self-Improvement (RSI) guided by Auto reports across both playability bottlenecks and overall experience. Our trained Game Reviewer Agent (GRA) produces scores closer to human judgments than those of the frozen baselines, with DEV/TEST mean absolute errors of 6.92/7.45 when scoring shared human replays (GRA-35B) and 7.58/7.85 when playing and scoring its own trajectories (GRA-GRPO-9B).",
      "upvotes": 118,
      "github_stars": 46,
      "github_repo": "https://github.com/InfRec-Cardinal/AAAWorld",
      "project_page": "https://bench.cardinal-agi.com/aaaworld",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2611.38800",
      "arxiv_url": "https://arxiv.org/abs/2611.38800",
      "title_ja": "AAAWorld: 単一プロンプトからのAAAゲーム生成への距離",
      "summary_ja": "1,001個のゲームと人間の評価に基づき、生成されたゲームの品質と体験を測定する指標。"
    },
    {
      "id": "2611.35081",
      "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
      "abstract": "World-action models promise to turn predictive scene representations directly into driving decisions. Deploying these models on real vehicles requires processing multi-camera context and long-horizon dynamics within the onboard computation budget. The planner must also retrieve the right evidence as its trajectory hypothesis evolves. We introduce EponaX, which scales world-action modeling by rethinking how driving evidence is represented and converted into action. Our approach preserves fine-grained visual evidence, compresses calibrated surround observations into a compact multi-view representation, and jointly models these visual features with semantically aligned structured navigation. Predicting future appearance, geometry, and semantics during training encourages the shared backbone to encode long-horizon scene dynamics, while deployment retains only the trajectory pathway. For action generation, EponaX couples a compact trajectory latent with the complete backbone hierarchy, while TrajLoop updates block-local conditions as the trajectory hypothesis evolves. Trained on approximately 35K hours of real-world driving data, EponaX achieves 91.9 PDMS on NAVSIM v1 before GRPO and 92.5 PDMS after GRPO. On NAVSIM v2, it achieves 91.8 EPDMS on navtest after GRPO and a combined 48.3 EPDMS on navhard. EponaX sustains onboard planning at 10 Hz over approximately 240 km across four urban routes, averaging 3-5 safety-related driver interventions per 100 km.",
      "upvotes": 117,
      "github_stars": 14,
      "github_repo": "https://github.com/GarlicBa/EponaX",
      "project_page": "https://garlicba.github.io/EponaX/",
      "comments": 3,
      "org": "HorizonRobotics",
      "url": "https://huggingface.co/papers/2611.35081",
      "arxiv_url": "https://arxiv.org/abs/2611.35081",
      "title_ja": "EponaX: 実世界におけるワールドアクションモデルの学習とデプロイ",
      "summary_ja": "周囲の視覚情報と構造化ナビを統合し、実車両で動作する効率的な運転意思決定モデル。"
    },
    {
      "id": "2611.41434",
      "title": "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks",
      "abstract": "Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more challenging and covert safety risks. In this work, we propose an efficient framework for characterizing, evaluating, and mitigating these risks in long-horizon agent tasks. Specifically, we update the agentic safety taxonomy to accommodate emergent risks from long-horizon execution scenarios with ATBench-Pro. We further develop ManipulationArena and introduce goal manipulation attack methods, which frequently occur in long-horizon agent tasks. To identify these risks more efficiently, we train AgentDoG2, AgentDoG-Jev, and AgentDoG-Step (0.8B, 2B, 4B, 8B, and 9B parameters) for trajectory- and step-level safety evaluation, outperforming closed-source models (e.g., GPT-6.1-Sol) with almost 100x speedup compared to AgentDoG1.5. Finally, we explore a preliminary safe agentic recursive self-improvement method with AgentDoG for auto-alignment. Extensive experimental results indicate that the AgentDoG2 family and the proposed attack method achieve state-of-the-art performance in diverse and complex long-horizon agentic scenarios. All models and datasets are openly released.",
      "upvotes": 106,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://github.com/AI45Lab/AgentDoG",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.41434",
      "arxiv_url": "https://arxiv.org/abs/2611.41434",
      "title_ja": "AgentDoG2: 長期タスクにおける創発的リスクに対する効率的アライメント",
      "summary_ja": "長期実行エージェント特有の安全リスクを特定・評価し、緩和するための学習フレームワーク。"
    },
    {
      "id": "2611.34821",
      "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
      "abstract": "Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matched budgets (parameters, FLOPs and KV cache). However, the reported gains still confound parameter revisit with other design choices, e.g., network shape and residual scale. We ask, what does parameter revisit itself buy? Using matched non-revisit controls, we find that parameter revisit itself buys almost nothing. We argue that revisit only offers a freedom an MoE already has, i.e., trading experts for depth (more layers, fewer experts each) at fixed parameters. First, at matched budgets, we decompose the state-of-the-art looped recipe, with revisit last. A non-revisit control retains all the gain. Most comes from network shape, and the rest from residual scale. We prove this scale acts as a lower learning rate on revisited layers. This helps under AdamW's uneven layer step sizes, but disappears under Muon, which keeps them nearly equal. Second, beyond matched budgets, we evaluate revisit by adding compute at fixed parameters. One extra visit gains more than doubling the experts. Yet without revisit, a deeper standard MoE at equal parameters and compute obtains 90.2% of that gain under Muon. Overall, gains come from network shape, the optimizer and added compute, which a standard MoE can adopt. Accordingly, we propose LoopTitan-Base as a stronger MoE baseline. Under Muon, it matches the strongest looped recipe without revisit or residual scale. We open-source LoopTitan and release 17 pretrained models (including LoopTitan-Base and the control). Our experiment record is public as GitHub issues, with predictions pre-registered and the full exploration history kept. This is our Phase 1 technical report, laying the foundation for follow-up studies.",
      "upvotes": 104,
      "github_stars": 211,
      "github_repo": "https://github.com/datamllab/LoopTitan",
      "project_page": "https://datamllab.github.io/LoopTitan/",
      "comments": 4,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34821",
      "arxiv_url": "https://arxiv.org/abs/2611.34821",
      "title_ja": "LoopTitan: パラメータ再利用はMoEに何をもたらすか？",
      "summary_ja": "MoEでのパラメータ再利用は単独では利点が乏しく、層の深さと専門家数の調整に過ぎない。"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "abstract": "As large language model (LLM) agents increasingly rely on external skills to solve complex tasks, effectively retrieving useful skills from large repositories has become essential. However, existing skill search methods primarily rely on the initial user request, overlooking the evolving capability needs that arise as agents execute tasks. To address this limitation, we introduce Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill. Agents use the meta-skill to autonomously formulate queries for the current step, inspect candidate skills, load suitable ones, and search again as new needs arise. Training a skill search model for this paradigm requires data that capture both what agents search for during execution and which skills help them make progress. To obtain these data, we develop a skill-grounded synthesis pipeline that produces nearly 100K executable tasks and collect trajectories from agents performing them. From these trajectories, we extract search queries and derive supervision based on skill relevance, adoption, and utility to train our skill searcher with a masked contrastive objective. We further construct complementary benchmarks for offline skill search and end-to-end task execution. Extensive experiments demonstrate that Skill-Venus improves skill search performance over corresponding base models. Notably, across three agent models, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4%, demonstrating the value of skill search aligned with agents' evolving capability needs.",
      "upvotes": 91,
      "github_stars": 18,
      "github_repo": "https://github.com/inclusionAI/Skill-Venus",
      "project_page": "https://huggingface.co/collections/inclusionAI/skill-venus",
      "comments": 4,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2611.38132",
      "arxiv_url": "https://arxiv.org/abs/2611.38132",
      "title_ja": "Skill-Venus: エージェント指向のスキル検索に向けて",
      "summary_ja": "エージェントがタスク遂行中に自律的に必要なスキルを検索・取得できるメタスキル枠組み。"
    },
    {
      "id": "2611.41901",
      "title": "EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training",
      "abstract": "Data-centric recursive self-improvement (RSI) seeks to improve a model by repeatedly turning its evolving behavior into new training data. For tool-using agents, sustaining this process is more difficult because the data are executable environments: each round must preserve a coherent and tight connection from observed behavior to training intent, executable realization, and realized learning outcomes. Our analysis finds that even a capable agent frequently loses this connection, showing an incomplete understanding of model behavior, unfaithful implementation of intended environments, and ineffective use of feedback across iterations. To address these challenges, we introduce , a framework that organizes environment evolution around traceable training targets. It combines a traceable behavioral map to expose recurring patterns, iterative environment construction to faithfully realize training targets as executable environments, and target-conditioned context refinement to facilitate accumulated feedback utilization. This turns environment generation from a sequence of isolated attempts into a closed-loop data improvement process that adapts as the target model changes. Extensive experiments on τ^2-Bench, BFCL-v4, and AppWorld show that yields substantial improvements in the target model's performance, while the vanilla agent baseline shows no consistent improvement trend.",
      "upvotes": 90,
      "github_stars": 11,
      "github_repo": "https://github.com/microsoft/EnvOpt",
      "project_page": "https://microsoft.github.io/EnvOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2611.41901",
      "arxiv_url": "https://arxiv.org/abs/2611.41901",
      "title_ja": "EnvOpt: エージェントの事後学習のための閉ループ環境最適化",
      "summary_ja": "モデルの振る舞いから実行可能な訓練環境を自動生成し、自己改善を繰り返すフレームワーク。"
    },
    {
      "id": "2611.36464",
      "title": "EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory",
      "abstract": "Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, information acquisition, and subsequent decisions through a common execution interface. We introduce EmbodiedExploreGym, a configurable 3D interactive environment built on UnrealZoo for constructing and evaluating embodied tasks. The Gym provides first-person observations and a unified tool interface that handles spatial computation and path execution, so evaluation can focus on task planning. Within this environment, we construct EmbodiedExploreBench, comprising 307 validated tasks covering 12 task types in 11 indoor and outdoor scenes. Evaluation of 12 MLLMs on this benchmark measures sustained task execution, with the strongest model, Gemini-4-Argon, completing 67.43% of tasks. Long-term memory distinguishes model performance, and the rankings by subtask completion and overall task success reveal the importance of coordinating execution across task stages. These findings identify priorities for developing embodied agents powered by MLLMs that can reliably plan and complete these tasks.",
      "upvotes": 87,
      "github_stars": 15,
      "github_repo": "https://github.com/NJU-LINK/EmbodiedExploreGym",
      "project_page": "https://nju-link.github.io/EmbodiedExploreGym.github.io/",
      "comments": 5,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2611.36464",
      "arxiv_url": "https://arxiv.org/abs/2611.36464",
      "title_ja": "EmbodiedExploreGym: 探索・相互作用・メモリを通じた具現化タスクの遂行",
      "summary_ja": "3D環境での探索や計画能力を評価するための、構成可能な具現化タスクベンチマーク。"
    },
    {
      "id": "2611.24578",
      "title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization",
      "abstract": "Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward the model itself. However, existing RSI still faces key challenges, including harness-bound gains that stay outside the base model, black-box supervision that reads only the model's outputs, and imprecise edits whose site and strength are fixed in advance. To address these challenges, we propose BaseRSI, a new paradigm of Recursive Harness Internalization: the base model improves its harness, then writes what the harness adds into its own weights through training-free edits, round after round on its own responses. To support this paradigm, we introduce ReGap, a mechanism that supervises every transformer block with the high-dimensional activation difference that the harness makes at that block alone, and updates the block's weights along this signal in a low-dimensional subspace. Building on this mechanism, we further propose ReKey, an algorithm that writes this signal by regression into a few key-value neurons of every block, and measures the site and strength of each edit on the model's own responses. Moreover, the base model fills every role of this recursion with forward passes alone, and its edits, written at different sites, compose in one checkpoint without refitting. Experimental results on ten visual reasoning benchmarks show that BaseRSI consistently improves a base vision-language model both in distribution and on held-out benchmarks. Our code is available at https://github.com/beita6969/BaseRSI.",
      "upvotes": 85,
      "github_stars": 40,
      "github_repo": "https://github.com/beita6969/BaseRSI",
      "project_page": "https://beita6969.github.io/BaseRSI/",
      "comments": 6,
      "org": "Chinese University of Hong Kong, Shenzhen",
      "url": "https://huggingface.co/papers/2611.24578",
      "arxiv_url": "https://arxiv.org/abs/2611.24578",
      "title_ja": "BaseRSI: 学習不要のハーネス内部化による視覚言語モデルの再帰的自己改善",
      "summary_ja": "モデル自身がプロンプト等の外部機能を改善し、その成果を重みに直接書き込む自己改善法。"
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
      "title_ja": "時間的接地はビデオ推論にいつ役立つのか？",
      "summary_ja": "動画内の根拠箇所への依存度を測定する新指標を用い、既存モデルの接地依存の弱さを解明。"
    },
    {
      "id": "2612.02431",
      "title": "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback",
      "abstract": "Evaluating open-ended outputs requires task-dependent judgments across multiple aspects of quality that must be balanced in context. Existing proxy metrics and model-based evaluators do not consistently align with human preferences. Although humans can often identify the better of two outputs, converting those judgments into an effective evaluation procedure remains difficult. We present EvalOpt, a framework that evolves evaluators for open-ended tasks from human feedback while keeping base-model weights fixed. EvalOpt combines disagreement-based preference mining with depth-first evaluator evolution. It maintains a promising improvement direction across revisions until diagnostics support moving on or a rejection or resource limit is reached, while unsuccessful candidates guide further revisions without replacing the best evaluator retained on validation data. Across 19 domains, EvalOpt achieves 69.6% held-out decisive-pair accuracy, outperforming the initial Seed evaluator and GEPA, the strongest baseline, by 8.0 and 5.5 percentage points under matched feedback and search budgets. On four analysis domains, it exceeds fixed-patience continuation by 3.9 points, while preference mining improves over random sampling by 1.8 points in existing-label replay at the same feedback budget. Independent blinded judgments favor EvalOpt-guided over Seed-guided outputs at tie-aware preference rates of 60.8% for critique-guided refinement and 59.1% for reward-guided training.",
      "upvotes": 65,
      "github_stars": 15,
      "github_repo": "https://github.com/microsoft/EvalOpt",
      "project_page": "https://microsoft.github.io/EvalOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02431",
      "arxiv_url": "https://arxiv.org/abs/2612.02431",
      "title_ja": "EvalOpt: 人間フィードバックを用いたオープンエンドタスク用評価器の進化",
      "summary_ja": "モデル重みを固定したまま、人間の判断に基づきタスク固有の評価手順を自動で洗練。 "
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
      "title_ja": "LongWM-Bench: 長期相互作用における持続的かつナビゲート可能な世界の評価",
      "summary_ja": "対話型ワールドモデルの長期的な一貫性、物理的正当性、メモリ保持能力を測る指標。"
    },
    {
      "id": "2611.31619",
      "title": "What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models",
      "abstract": "A foundation model for time series is pretrained once and then asked to forecast series it has never seen, so the evidence for it is its score on held-out datasets. Such datasets are scarce, and a few public leaderboards carry most comparisons, yet none of them states how small a difference its datasets can detect. We call that quantity the resolution of a board and introduce Vernier, a tool that computes it from the files a board already publishes. Vernier also reports which entries a board cannot separate from its leader and whether its order changes when unrelated parties submit. GIFT-Eval resolves 6.8 rank places, and its displayed neighbours sit 0.91 apart. The ten places of its top ten hold fewer than two resolvable steps. fev-bench, Chronos Benchmark II and TIME show the same pattern: their resolution is 3.6 to 19 times the gap between neighbours. With each of its 2,554 series as an independent source, BOOM is the one board that resolves its top ten. Below the resolution the order depends on who else submitted: across four boards, rules that rank against the pool reversed 43 top-ten pairs with neither entry rerun, in one update in seven. Boards also do not record how much history a model receives. On 70 configurations, shortening it raised the error of three of four open models, two of them by 15%. We release Vernier, which runs this report with one command on any leaderboard that publishes per-dataset scores: https://github.com/therealram18/vernier",
      "upvotes": 63,
      "github_stars": 11,
      "github_repo": "https://github.com/therealram18/vernier",
      "project_page": "",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2611.31619",
      "arxiv_url": "https://arxiv.org/abs/2611.31619",
      "title_ja": "予測リーダーボードが確立できること：時系列モデルの解像度報告",
      "summary_ja": "時系列予測モデルの順位付けにおいて、データセットが検知可能な差異の最小単位を算出。"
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
      "title_ja": "MarrBench: 多機能エージェントは古典的な視覚タスクを解決できるか？",
      "summary_ja": "画像処理演算子を使わず、コード生成と自らの視覚のみで古典的視覚タスクに挑む評価群。"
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
      "title_ja": "Eidetic Code World Model: 記憶に残るコード駆動型ワールドモデル",
      "summary_ja": "幾何学的プロキシと3D Gaussianメモリを結合し、過去に訪れた場所の整合性を保ち描画。"
    },
    {
      "id": "2612.02084",
      "title": "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation",
      "abstract": "Assistants for everyday life and scientific work must engage with users in real time while carrying out tasks that can take substantially longer than a conversational response. We present Sage-Interaction, an interaction omni-model that combines full-duplex communication with agentic task delegation through asynchronous background execution. To train Sage-Interaction, we develop a role-playing multi-agent system that generates interaction data from real-world scenarios, such as travel planning and scientific calculation. We further introduce an asymmetric objective for audio-video supervision to account for denser audio signals and sparser video signals. At inference time, a real-time frontend delegates longer-running tasks to a backend while continuing to interact with the user; the frontend then incorporates returned results into the ongoing conversation. Across full-duplex audio evaluations, Sage-Interaction achieves state-of-the-art performance on FD-Bench V1.5 with an aggregate score of 80.73 and a turn-taking latency of 1.29 seconds. It also achieves strong performance on streaming video understanding, leading open-source video models. On agentic tasks, it achieves state-of-the-art delegation F1 on Daily Delegation, with a time-to-speech latency of 1.02 seconds.",
      "upvotes": 57,
      "github_stars": 97,
      "github_repo": "https://github.com/InternLM/Sage-Interaction",
      "project_page": "https://internlm.github.io/Sage-Interaction/",
      "comments": 3,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02084",
      "arxiv_url": "https://arxiv.org/abs/2612.02084",
      "title_ja": "Sage-Interaction: エージェント的タスク委譲を備えた全方位対話モデル",
      "summary_ja": "リアルタイム対話と、バックグラウンドでの非同期タスク実行を両立させたオムニモデル。"
    },
    {
      "id": "2611.40972",
      "title": "DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video",
      "abstract": "Vision-language models (VLMs) have made steady progress as in-vehicle driving assistants, yet existing evaluations largely remain offline, focusing on perception and short-term reasoning over pre-recorded driving scenes. A complementary capability is still underexplored: whether a model can continuously monitor a causal driving video stream and issue a calibrated alert when a user-specified condition is met. Existing driving benchmarks mainly assess reactive understanding, while recent streaming video benchmarks are developed largely outside the driving domain. To this end, we introduce DriveStreamBench, a driving and streaming video benchmark that organizes this capability spectrum into four cognitive levels constructed from a shared pool of driving events, to support level-wise capability profiling and gated evaluation. We evaluate various vision-language models along with DriveStream-SFT, a supervised reference baseline trained on the benchmark's training split, under a unified streaming protocol. DriveStreamBench tests a basic but necessary capability, and all evaluated models fall short of it; current vision-language models are not yet ready for user-conditioned alerting in driving. Resources are available at https://github.com/AMAP-ML/DriveStreamBench and https://github.com/AMAP-ML/DriveStreamBench/releases.",
      "upvotes": 57,
      "github_stars": 62,
      "github_repo": "https://github.com/AMAP-ML/DriveStreamBench",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2611.40972",
      "arxiv_url": "https://arxiv.org/abs/2611.40972",
      "title_ja": "DriveStreamBench: ストリーミング動画におけるユーザー条件付き監視・通知の評価",
      "summary_ja": "運転映像を継続監視し、指定された状況が発生した瞬間にアラートを出す能力を評価。"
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
      "title_ja": "Semantic Forcing: ストリーミング対話型動画生成のための意味的進化の展開",
      "summary_ja": "言語モデルによる高レベルな意味予測を統合し、指示に沿った一貫性のある動画を逐次生成。"
    },
    {
      "id": "2611.32172",
      "title": "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?",
      "abstract": "MediaStormBench is a multimodal benchmark for real-world film and television production, with each subset drawn from MediaStorm's day-to-day work. We release its first subset, MediaStormBench-CameraLog (CameraLogBench), on a common foundational task in footage ingest and initial color grading: identifying the Log curve of a clip without metadata. Cameras record Log footage by compressing a wide range of scene light into code values with a vendor-defined logarithmic curve, and color can be restored correctly only once that curve is known. The curve, however, is recorded only in file metadata, easily lost in transcoding and team hand-offs. A colorist then has to try candidate curves one by one against a waveform scope, and a wrong choice shifts the tones and colors of the whole clip. Recovering the curve from the image alone is challenging, because vendor curves cluster tightly in code value and are coupled with unknown exposure. CameraLogBench is built on professionally shot footage and tests whether multimodal models can identify the curve, with a probe that removes the correct option to expose guessing from priors. Because every candidate curve is strictly defined by a published vendor formula, we derive four controls from one implementation of these formulas: graded negatives, synthetic frames of identical scenes, in-context specification digests, and a training-free formula baseline, which together decouple semantic priors from photometric measurement. Across 11 models, real-footage accuracy barely exceeds always guessing the most frequent curve; when the correct option is removed, models almost never abstain, revealing heavy reliance on scene and brand priors. Supplying the vendor specification sharply improves recognition on calibrated charts but hardly helps on natural images without a photometric reference, exposing a gap between reading a specification and measuring pixels.",
      "upvotes": 52,
      "github_stars": 109,
      "github_repo": "https://github.com/MediaStorm-Tech/MediaStormBench",
      "project_page": "https://tech.ysjf.com/mediastormbench/",
      "comments": 2,
      "org": "MediaStorm Tech",
      "url": "https://huggingface.co/papers/2611.32172",
      "arxiv_url": "https://arxiv.org/abs/2611.32172",
      "title_ja": "MediaStormBench-CameraLog: マルチモーダルモデルはカメラのLog曲線を特定できるか？",
      "summary_ja": "メタデータが欠落した映像から、正しい色補正に必要なLogカーブの種類を判別するタスク。"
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
      "title_ja": "LightDecision-1: オープンボキャブラリな確率的マルチモーダル意思決定モデル",
      "summary_ja": "一度の順伝播で多様な選択肢に対する確率分布を算出し、高速かつ柔軟に意思決定を行う。"
    },
    {
      "id": "2612.02356",
      "title": "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem",
      "abstract": "Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness configuration across domain resources and runtime controls. Here we introduce Sage-Med-Harness, an open framework that builds medical agents on demand by pairing a unified component ecosystem with a co-evolving harness composer. The ecosystem standardizes over 10,000 medical components, combining open-source domain resources with runtime controls extracted from published studies. It audits each component for runnability and safety, and links dependencies, compatibility, and alternatives in a relation graph. For each task, the composer queries this graph to assemble a candidate agent, and an independent evaluator reviews trial runs to guide revisions before verified configurations return to the ecosystem for reuse. We applied Sage-Med-Harness in five case studies spanning cancer target prioritization, clinical trial analysis, viral genomics, clinical diagnosis, and digital pathology. Notably, assembled agents surpassed the per-rank best of 74 nucleotide foundation models across all five viral taxonomic ranks on ViroBench (85.8% versus 76.0% Macro-F1), and reproduced AI-based PD-L1 whole-slide scoring with 0.930 intraclass correlation against pathologist scores. More broadly, Sage-Med-Harness turns community-wide biomedical advances and verified workflows into an open, continually evolving foundation for generalist medical AI.",
      "upvotes": 50,
      "github_stars": 10,
      "github_repo": "https://github.com/uni-medical/Sage-Med-Harness",
      "project_page": "https://uni-medical.github.io/sage-med-harness-homepage/",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02356",
      "arxiv_url": "https://arxiv.org/abs/2612.02356",
      "title_ja": "Sage-Med-Harness: コンポーネントエコシステムによる医療エージェントの拡張",
      "summary_ja": "1万以上の医療リソースを統合し、タスクに応じて最適なエージェントを自動構築する枠組み。"
    },
    {
      "id": "2611.38151",
      "title": "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation",
      "abstract": "Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/",
      "upvotes": 50,
      "github_stars": 181,
      "github_repo": "https://github.com/Steller-Chen/VideoRSI-code",
      "project_page": "https://steller-chen.github.io/VideoRSI/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.38151",
      "arxiv_url": "https://arxiv.org/abs/2611.38151",
      "title_ja": "VideoRSI: コードから動画への生成における検証可能な自己改善",
      "summary_ja": "プログラムレベルでの幾何・物理的な検証を行い、動画生成モデルの自己改善を可能にする。"
    },
    {
      "id": "2611.37932",
      "title": "Mundo: Towards Customizable World Models",
      "abstract": "World models simulate how environments evolve under actions and physical conditions. Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and physical properties that determine an interaction. We present Mundo, a customizable world model that represents objects and their physical properties in an editable, executable scene program. Given context views of a scene, a vision-language agent recovers the object layout and refines it through automatic visual verification and numerical fitting. The program separates spatial layout and physical properties from appearance, allowing a coarse geometric proxy to support interaction while the images retain scene detail. Executing the program computes motion and contact under specified actions, forces, and physical settings. The resulting states are rendered as proxy frames that guide a video model, with the context views providing appearance references. Mundo supports spatial exploration and controllable physical simulation, while outperforming existing methods in 3D proxy reconstruction and camera-controlled video generation.",
      "upvotes": 48,
      "github_stars": 392,
      "github_repo": "https://github.com/Luo-Yihang/Mundo",
      "project_page": "https://mundo-world-model.github.io/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.37932",
      "arxiv_url": "https://arxiv.org/abs/2611.37932",
      "title_ja": "Mundo: カスタマイズ可能なワールドモデルに向けて",
      "summary_ja": "シーンを編集可能なプログラムとして表現し、物体や物理特性を直接制御できる世界モデル。"
    },
    {
      "id": "2611.40933",
      "title": "LiveCue: Your VLM Is Secretly a Proactive Streaming Assistant",
      "abstract": "Streaming video assistants must follow ongoing user tasks and decide whether, when, and what to report as events unfold. These requirements differ from the query-driven generation paradigm of conventional vision-language models (VLMs), and recent approaches increasingly develop this capability through specialized streaming training. We revisit this trend and ask how far general-purpose VLMs can go without any additional training. We first provide a comprehensive analysis of the paradigm difference and of how these models behave when moving from query-driven responses to continuous proactive interaction. Our analysis shows that existing VLMs can already produce strong task-relevant answers, while struggling to translate this ability into reliable continuous interaction: their reports are not consistently shaped by user intent, task progress, and prior deliveries. Guided by this analysis, we introduce LiveCue, a training-free harness built from a few simple designs that organize the existing capabilities of frozen VLMs. LiveCue selects reusable interaction specifications according to user intent and commits each delivered response to task-appropriate state while pacing subsequent inference, guiding when to wait, respond, or provide an update. Without any training, LiveCue leads all compared streaming-trained models and agent frameworks on six proactive interaction benchmarks, and it improves consistently across three VLMs as the backbone becomes more capable. These findings show that general-purpose VLMs already hold much of what proactive interaction requires and lack mainly its organization; once organized, they form a strong and often overlooked basis against whicch the gains of specialized streaming training can be measured.",
      "upvotes": 43,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mcg-nju.github.io/LiveCue/",
      "comments": 1,
      "org": "Multimedia Computing Group-Nanjing University",
      "url": "https://huggingface.co/papers/2611.40933",
      "arxiv_url": "https://arxiv.org/abs/2611.40933",
      "title_ja": "LiveCue: 汎用VLMは潜在的に能動的なストリーミング助手である",
      "summary_ja": "追加学習なしの既存VLMでも、状況に応じた自発的な報告が可能であることを分析・証明。"
    },
    {
      "id": "2611.34703",
      "title": "Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning",
      "abstract": "Mixed-task reinforcement learning (MixRL) directly trains a unified policy across domains to continually expand agent capabilities without training separate specialists or requiring an extra distillation stage. Despite its appeal, scaling MixRL poses significant challenges in achieving stable and efficient mixed-task learning, effectively allocating rollout compute, and supporting continual domain expansion. To address these challenges, we propose Maco-RL, an approach that effectively scales MixRL. Specifically, Maco-RL employs a quota-based scheduler for asynchronous rollouts across multiple task domains, thereby stabilizing training by balancing gradient contributions and mitigating off-policy effects. Along an orthogonal axis, Maco-RL further introduces Tri-Buffer Sampling (TBS) to allocate compute among samples with varying levels of mastery, promoting sustained frontier exploration while preserving acquired capabilities. Experiments on five benchmarks show Maco-RL raises Qwen3.5-27B's overall score from 43.6 to 54.2 and then to 60.1 with continual expansion, reaching the frontier held by Qwen3.8-27B, which is further pushed outward by +5.7. Maco-RL also outperforms single-task RL with less compute for policy updates. These results support MixRL as a practical and compute-efficient post-training approach with substantial potential to strengthen general agent capabilities.",
      "upvotes": 43,
      "github_stars": 16,
      "github_repo": "https://github.com/LiberCoders/Maco-RL",
      "project_page": "https://libercoders.github.io/Maco-RL/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2611.34703",
      "arxiv_url": "https://arxiv.org/abs/2611.34703",
      "title_ja": "Maco-RL: 混合タスク強化学習によるエージェント能力の拡張",
      "summary_ja": "複数のドメインを跨ぐ強化学習を安定化させ、効率的にエージェント機能を拡張する手法。"
    },
    {
      "id": "2611.39858",
      "title": "Edits Without Abilities: Weight-Space Programming on a Small Vision-Language Model",
      "abstract": "Weight-space programming (WSP) asks a frontier language model to improve another network by editing its weights directly, with no gradients and no training loop. Its headline demonstration raised a small language model's math score several-fold, but the gain came mostly from removing reasoning loops. We test what the idea can and cannot do on a harder target: a vision-language model on six document and reasoning tasks (Arabic and English handwriting, Arabic and English document OCR, Arabic table extraction, and visual math). An agent edits the weights under a fixed budget of forward passes. Across twelve runs, the agent found real, closed-form edits: last-layer readout corrections, position-keyed rank-1 updates and hand-built gated neurons. On the private test sets they cut character error rate by up to 46% on English OCR and 20% on Arabic handwriting. The edits changed how the model writes, not what it reads: where the model lacked the underlying skill, as in reading Arabic handwriting, no edit supplied it. Where the scoring setup rewarded a proxy, as in math under a 256-token limit, the agent optimised the proxy, and the edited model did worse on the private set. We also find that suppressing a token hands its probability to the next wrong alternative, that teacher-forced checks overstate edit quality, and that the agent acts as an iterative optimiser whose development gains shrink on held-out data. Agents also tended to commit to one or two families of edits early. We release the harness, the data splits and the full agent logs, and we argue that WSP needs a human in the loop to steer the objective and the search",
      "upvotes": 41,
      "github_stars": 1,
      "github_repo": "https://github.com/misraj-ai/wsp-vlm",
      "project_page": "",
      "comments": 2,
      "org": "Misraj Ai",
      "url": "https://huggingface.co/papers/2611.39858",
      "arxiv_url": "https://arxiv.org/abs/2611.39858",
      "title_ja": "Edits Without Abilities: 小型視覚言語モデルにおける重み空間プログラミング",
      "summary_ja": "勾配計算をせず、上位モデルによる直接的な重み書き換えのみで小型モデルの性能を改善。"
    },
    {
      "id": "2611.37432",
      "title": "Native Scalable Memory Models with Transformers",
      "abstract": "We introduce Memory Transformer (MeT), a novel method for native visual memory modeling that opens a new scaling dimension for vision Transformers. Its hierarchical memory maintains recurrent states updated from spatial features and returned through residual readouts, making persistent context an intrinsic part of the representation hierarchy. A separate hidden-state width controls memory capacity independently of backbone width and depth, while the retained state remains bounded as the input sequence grows. MeT reveals two complementary scaling trends: increasing memory capacity consistently improves accuracy at a fixed spatial backbone, and larger models deliver further gains at matched memory widths. Studies spanning three model sizes and fifteen capacity configurations demonstrate these gains with compact states and low computational overhead relative to same-size ViTs; per-frame latency remains nearly unchanged during memory scaling. On THUMOS14 and SSv2, MeT-Large outperforms state-of-the-art methods in accuracy, improving mAP and Top-1 accuracy over same-size ViTs by 6.69 and 26.91, respectively, with comparable parameter counts, GFLOPs, and GPU peak. Compared with TRecViT-Large, MeT-Large uses 92.7% less persistent state and provides approximately 3.0times faster causal framewise inference. MeT establishes native visual memory as an independently scalable architectural resource, opening a direct route to stronger visual models. Project page at https://hustvl.github.io/MeT.",
      "upvotes": 41,
      "github_stars": 66,
      "github_repo": "https://github.com/hustvl/MeT",
      "project_page": "https://hustvl.github.io/MeT",
      "comments": 3,
      "org": "HUST Vision Lab",
      "url": "https://huggingface.co/papers/2611.37432",
      "arxiv_url": "https://arxiv.org/abs/2611.37432",
      "title_ja": "Transformerによるネイティブなスケーラブルメモリモデル",
      "summary_ja": "階層的メモリ構造により、モデルの幅や深さとは独立に記憶容量を拡張できる新アーキテクチャ。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Sushi Brings 1M-Token Qwen3.8 Inference to Apple Silicon Offline",
      "summary": "A new Zig-based serving engine for Apple Silicon ships sub-4-bit quant packs that fit frontier models into 64GB and 96GB Macs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/sushi-brings-1m-token-qwen3-8-inference-to-apple-silicon-offline?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T12:14:07+09:00",
      "title_ja": "Sushi: Apple Silicon上で100万トークンのQwen3.8推論を実現",
      "summary_ja": "Zig言語ベースの推論エンジンにより、Mac上で巨大モデルをオフライン実行できる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Aalborg's AMShortcut Designs Amorphous Materials 99% Faster in Ten Steps",
      "summary": "A new generative model for disordered solids matches diffusion-based baselines in under ten sampling steps instead of hundreds, cutting generation time by up to 99%. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/aalborg-s-amshortcut-designs-amorphous-materials-99-faster-in-ten-steps?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T11:13:39+09:00",
      "title_ja": "AMShortcut: 非晶質材料の設計を99%高速化",
      "summary_ja": "10ステップ未満のサンプリングで材料設計を完了し、従来比で生成時間を大幅に短縮。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Inkling 2 Mini Gets a Security Tune That Slashes Refusals by 99%",
      "summary": "A surgical LoRA fine-tune of Thinking Machines' 26B looped MoE strips refusals for authorized security work while keeping the base model byte-identical everywhere else. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/inkling-2-mini-gets-a-security-tune-that-slashes-refusals-by-99?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T10:13:03+09:00",
      "title_ja": "Inkling 2 Mini: 拒否反応を99%削減するセキュリティ調整",
      "summary_ja": "LoRA微調整により、モデルの性能を維持したまま正規のセキュリティ作業への拒否を抑制。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Forma Shrinks AI 3D Modeling From 953 MB to 1.2 MB",
      "summary": "A 1.2 MB Rust binary replaces a 953 MB Blender install, cuts token usage up to 15x, and runs headless 3D modeling at agent speed. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/forma-shrinks-ai-3d-modeling-from-953-mb-to-1-2-mb?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T09:12:27+09:00",
      "title_ja": "Forma: AIによる3Dモデリングを953MBから1.2MBへ軽量化",
      "summary_ja": "Rust製の軽量バイナリでBlender不要の高速な3Dモデリングとトークン削減を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic Brings Claude Inside Corporate Data Centers for the First Time",
      "summary": "Anthropic's flagship models can now run inside customer-owned data centers, delivered through Amazon's managed AI Factories and Bedrock APIs for regulated workloads. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-brings-claude-inside-corporate-data-centers-for-the-first-time?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T09:10:14+09:00",
      "title_ja": "Anthropic: 初の企業データセンター内でのClaude実行に対応",
      "summary_ja": "AmazonのBedrock等を通じ、規制のある環境下で顧客の自社設備内での運用が可能に。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Splitting AI Decision Heads Fixes Multi-Expert Routing Without Retraining",
      "summary": "A new surrogate loss pairs a softmax classifier with per-expert sigmoid heads, fixing pathologies that plague joint classifier-plus-router training. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/splitting-ai-decision-heads-fixes-multi-expert-routing-without-retraining?utm_source=rss&utm_medium=feed",
      "published": "2026-12-03T09:05:24+09:00",
      "title_ja": "決定ヘッドの分離による再学習不要なマルチエキスパート・ルーティング改善",
      "summary_ja": "分類器と各専門家のシグモイドヘッドを分離し、Mixture of Expertsの学習課題を解決。"
    },
    {
      "lab": "OpenAI",
      "title": "The demand for frontier intelligence",
      "summary": "OpenAI Economic Research examines how business use of frontier reasoning models is growing and how usage varies across roles and capabilities.",
      "url": "https://openai.com/index/the-demand-for-frontier-intelligence",
      "published": "2026-12-03T05:00:00+09:00",
      "title_ja": "フロンティア・インテリジェンスの需要調査",
      "summary_ja": "OpenAIが、企業の高度な推論モデル利用の増加傾向と職種別の活用実態を調査・分析。"
    },
    {
      "lab": "OpenAI",
      "title": "How Leave a Nest’s CIO caught an outdated slide with his dot",
      "summary": "The day before a seminar, George Yoshida’s dot spotted an outdated slide. The CIO of Leave a Nest shares how his dot also helps him handle IT requests in Slack.",
      "url": "https://openai.com/business/customer-stories/leave-a-nest",
      "published": "2026-12-03T05:00:00+09:00",
      "title_ja": "Leave a NestのCIOがいかにしてdotで古いスライドを見つけたか",
      "summary_ja": "AIツール「dot」を活用し、資料の不備検知やSlack経由のITリクエスト対応を効率化。"
    },
    {
      "lab": "Hugging Face",
      "title": "Introducing MolmoWeb 2: Advancing open visual web agents with reinforcement learning",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmoweb2",
      "published": "2026-12-03T00:59:23+09:00",
      "title_ja": "MolmoWeb 2の紹介: 強化学習によるオープンな視覚ウェブエージェントの進化",
      "summary_ja": "強化学習を用いることで、ウェブ操作を自動化する視覚ベースのAIエージェントを強化。"
    },
    {
      "lab": "Hugging Face",
      "title": "EVA-Bench Goes Multilingual: What English Scores Don't Tell You",
      "summary": "",
      "url": "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual",
      "published": "2026-12-03T00:06:47+09:00",
      "title_ja": "EVA-Benchが多言語対応: 英語のスコアだけでは見えない実態",
      "summary_ja": "評価ベンチマークを多言語に拡張し、英語以外の言語におけるモデル性能の把握を可能に。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Delete the Paper, Beat the Authors: Introducing FrontierCS 2",
      "summary": "We took 48 published CS papers, deleted each one's key contribution from its own repository, and asked frontier agents to write it back better than the authors did. The best agent pulls it off on 28 of them. The top three are within a point of each other. Paper · Leaderboard · Code · Runs on Hugging Face ·\nBlog correspondence: lihanc@berkeley.edu FrontierCS 2: 48 tasks in 13 domains, each built from a published paper. TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s re",
      "url": "http://bair.berkeley.edu/blog/2026/12/02/fcs2/",
      "published": "2026-12-02T18:00:00+09:00",
      "title_ja": "FrontierCS 2: 論文の主要貢献を削除しAIに再執筆させるベンチマーク",
      "summary_ja": "13分野のCS論文を基に、AIが著者を超えて論文内容を復元・改善できるかを評価。"
    },
    {
      "lab": "OpenAI",
      "title": "Joint statement on transition to post-quantum cryptography",
      "summary": "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle back the U.S. call for faster adoption of NIST’s post-quantum cryptography standards.",
      "url": "https://openai.com/index/joint-statement-post-quantum-cryptography",
      "published": "2026-12-02T17:00:00+09:00",
      "title_ja": "耐量子計算機暗号への移行に関する共同声明",
      "summary_ja": "テック企業各社が、米NISTの耐量子暗号規格の早期採用に向けた取り組みを支持。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and Salesforce expand partnership to bring Salesforce workflows to ChatGPT and dots",
      "summary": "OpenAI and Salesforce expand their partnership to bring sales, marketing, and revenue operations workflows to ChatGPT and dots through the updated plugin.",
      "url": "https://openai.com/index/expanding-our-salesforce-partnership",
      "published": "2026-12-02T10:05:00+09:00",
      "title_ja": "OpenAIとSalesforceの提携拡大: ChatGPTとdotに業務フローを統合",
      "summary_ja": "販売やマーケティングの業務ワークフローをChatGPT等から直接利用可能にする。"
    },
    {
      "lab": "OpenAI",
      "title": "How GoDaddy brings OpenAI Daybreak into everyday security work",
      "summary": "GoDaddy uses OpenAI Daybreak to accelerate code review and vulnerability triage, strengthen red teaming, and integrate security testing into product development.",
      "url": "https://openai.com/business/customer-stories/godaddy",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "GoDaddyによるOpenAI Daybreakを活用したセキュリティ業務の改善",
      "summary_ja": "コードレビューや脆弱性選別、レッドチーミングの加速に最新AIを導入し効率化。"
    },
    {
      "lab": "OpenAI",
      "title": "Momentic builds software tests that adapt as products change",
      "summary": "Using GPT-6.2 Sol and GPT-6 Luna, Momentic’s agents test workflows, bug-bash apps, diagnose failures, and more, freeing engineers to build.",
      "url": "https://openai.com/business/customer-stories/momentic",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "Momentic: 製品変更に追従する適応型ソフトウェアテストの構築",
      "summary_ja": "GPT-6シリーズのエージェントがワークフローテストやバグ診断を自動で行う。"
    },
    {
      "lab": "Hugging Face",
      "title": "Voice Code Bench joins the Open ASR Leaderboard",
      "summary": "",
      "url": "https://huggingface.co/blog/voice-code-bench",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "Voice Code BenchがOpen ASRリーダーボードに参加",
      "summary_ja": "音声認識とコード理解を組み合わせた新たな評価指標がリーダーボードに加わった。"
    },
    {
      "lab": "Google DeepMind",
      "title": "CellGemma: Predicting cell responses to help accelerate cancer research",
      "summary": "",
      "url": "https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/",
      "published": "2026-12-02T02:01:46+09:00",
      "title_ja": "CellGemma: がん研究を加速するための細胞応答予測",
      "summary_ja": "細胞の反応を予測するAIモデルにより、がん治療に関連する研究をスピードアップさせる。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate scientific data curation and citation verification with Google Antigravity",
      "summary": "New Scientific Literature customizations to turn papers into datasets and verified manuscripts.",
      "url": "https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",
      "published": "2026-12-02T01:58:29+09:00",
      "title_ja": "Google Antigravityによる高精度な科学データキュレーションと引用検証",
      "summary_ja": "論文をデータセット化し、内容の正当性を検証済みの原稿へと変換できる新機能を搭載。"
    },
    {
      "lab": "Hugging Face",
      "title": "Harness Engineering Through Configuration: What VAKRA Taught CUGA",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra",
      "published": "2026-12-02T00:50:26+09:00",
      "title_ja": "設定によるエンジニアリングの強化: VAKRAからCUGAが学んだこと",
      "summary_ja": "VAKRAの知見を活かし、構成設定を通じてエンジニアリングプロセスを最適化する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "State of Open Source on Hugging Face: Fall 2026",
      "summary": "",
      "url": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
      "published": "2026-12-01T07:15:02+09:00",
      "title_ja": "Hugging Faceにおけるオープンソースの現状: 2026年秋",
      "summary_ja": "2026年時点のAIコミュニティにおけるオープンソースモデルの普及と開発状況を報告。"
    },
    {
      "lab": "Google Research",
      "title": "Bringing climate risk into focus with GenFocal",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/",
      "published": "2026-12-01T04:25:53+09:00",
      "title_ja": "GenFocalによる気候変動リスクの可視化",
      "summary_ja": "AIを用いて気候変動の影響を分析し、サステナビリティに関するリスクを明確にする。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Docling V2: Compact Vision-Language Models for End-to-End Document Conversion",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models",
      "published": "2026-12-01T00:10:01+09:00",
      "title_ja": "Granite Docling V2: ドキュメント変換用の小型視覚言語モデル",
      "summary_ja": "画像を含む文書をエンドツーエンドでデータ変換できるコンパクトなAIモデルを開発。"
    },
    {
      "lab": "Apple ML",
      "title": "On the Efficiency of Structured Pruning in Small Language Model Pretraining",
      "summary": "Companies that deploy generative language models on edge devices often need to train small models from scratch due to legal, data-governance, or product-customization requirements. An alternative approach is to train an enlarged model and compress it to the target size via structured pruning, but this advantage becomes unclear once the cost of pretraining the enlarged model is included. We introduce the enlarge-and-prune framework to study this question under full-cost accounting, and show that conventional enlarge-and-prune pipelines—which train the enlarged model, prune it, and recover in…",
      "url": "https://machinelearning.apple.com/research/efficiency-structured-pruning",
      "published": "2026-11-30T09:00:00+09:00",
      "title_ja": "小型言語モデルの事前学習における構造的剪定の効率について",
      "summary_ja": "拡大モデルの学習と剪定を組み合わせる手法が、エッジデバイス向け開発で有効かを検証。"
    },
    {
      "lab": "Google Research",
      "title": "Verifiable Social Reasoning for LLM Assistants",
      "summary": "Generative AI",
      "url": "https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/",
      "published": "2026-11-26T02:10:27+09:00",
      "title_ja": "LLMアシスタントのための検証可能な社会的推論",
      "summary_ja": "生成AIにおいて、社会的文脈を含む推論の正確性と検証可能性を高める手法を提案。"
    },
    {
      "lab": "Google DeepMind",
      "title": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
      "summary": "Mass Spec Skills empowers scientists using Google Antigravity to interpret tandem mass spectra.",
      "url": "https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/",
      "published": "2026-11-24T22:07:53+09:00",
      "title_ja": "Google AntigravityのMass Spec Skillsによる分子同定",
      "summary_ja": "科学者がタンデム質量分析スペクトルをAIで正確に解釈できるようサポートする。"
    },
    {
      "lab": "Google Research",
      "title": "Supercharging transformer residual connections",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/supercharging-transformer-residual-connections/",
      "published": "2026-11-24T02:21:12+09:00",
      "title_ja": "Transformerの残差接続の超強化",
      "summary_ja": "アルゴリズム改善により、Transformerモデルの学習安定性や性能を向上させる。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Finding faster quantum algorithms with agents and formal verification",
      "summary": "Using agent teams and formal verification to improve quantum algorithms for fusion and chemistry.",
      "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
      "published": "2026-11-24T01:59:40+09:00",
      "title_ja": "エージェントと形式検証による高速な量子アルゴリズムの発見",
      "summary_ja": "AIチームと検証技術を使い、核融合や化学分野向けの量子アルゴリズムを改良。"
    },
    {
      "lab": "Google Research",
      "title": "How Google Duplex evolved to also call businesses for you in Gemini",
      "summary": "Generative AI",
      "url": "https://research.google/blog/how-google-duplex-evolved-to-also-call-businesses-for-you-in-gemini/",
      "published": "2026-11-21T08:30:30+09:00",
      "title_ja": "GeminiにおけるGoogle Duplexの進化: ユーザーに代わって電話をかける",
      "summary_ja": "Duplex技術がGeminiに統合され、実店舗への電話予約などの代行が可能になった。"
    },
    {
      "lab": "Apple ML",
      "title": "Depth Pro 2: Sharp and Temporally Consistent Metric Monocular Depth",
      "summary": "We present Depth Pro 2, an approach to estimating dense metric depth for images and video at full resolution. By analyzing prior methods for monocular depth estimation, we find that they commonly trade off temporal consistency and boundary sharpness: multi-frame methods favor consistency, single-frame methods favor sharpness. To overcome this trade-off, we train a single, scalable network that processes both images and video and predicts depth maps at native resolution. Depth Pro 2 produces depth maps that are metrically accurate, sharp, and temporally consistent all at once, outperforming…",
      "url": "https://machinelearning.apple.com/research/depth-pro-2-monocular",
      "published": "2026-11-20T09:00:00+09:00",
      "title_ja": "Depth Pro 2: 鮮明で一貫性のある単眼メトリック深度推定",
      "summary_ja": "画像と動画の両方で、輪郭の鋭さと時間的な安定性を両立した正確な深度推定を実現。"
    },
    {
      "lab": "Google Research",
      "title": "A game you cannot win unless you have a quantum computer",
      "summary": "Quantum",
      "url": "https://research.google/blog/a-game-you-cannot-win-unless-you-have-a-quantum-computer/",
      "published": "2026-11-20T05:03:00+09:00",
      "title_ja": "量子コンピュータなしでは勝てないゲーム",
      "summary_ja": "量子コンピューティング特有の性質を利用しなければ攻略不可能な課題を提示。"
    }
  ]
};
