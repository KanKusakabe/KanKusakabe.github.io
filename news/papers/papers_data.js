window.papersData = {
  "updated_at": "2026-12-01 19:29 JST",
  "arxiv": [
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
      "upvotes": 148,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2611.34051",
      "arxiv_url": "https://arxiv.org/abs/2611.34051",
      "title_ja": "Stable Gated DeltaNet-2: 再帰状態の不安定性の理解と緩和",
      "summary_ja": "対称的な消去操作を導入し、長文脈学習時の再帰状態の指数関数的増加を抑え安定化。"
    },
    {
      "id": "2611.34232",
      "title": "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms",
      "abstract": "Computer-using agents are increasingly expected to complete realistic user goals rather than isolated GUI actions. However, existing benchmarks typically isolate web, mobile, or desktop environments, leaving it unclear whether a single generalist agent can execute long-horizon workflows that span multiple operating systems and persistent application states. We introduce OS-Omni, a live cross-platform benchmark and execution environment for evaluating computer-using agents across Windows, Ubuntu, macOS, iOS, Android, and Web environments. OS-Omni is released in versioned waves of 300 tasks each; this paper focuses on the first release, v1, which contains 48 tasks per platform and 12 cross-platform workflows that pair a desktop with an Android phone. OS-Omni provides reproducible initialization, platform-specific adapters, trajectory logging, and executable final-state evaluators, and includes controlled service-backed applications for workflows involving account, cart, budget, calendar, message, and other persistent state. Human studies show that OS-Omni tasks require 67.54 interaction steps, substantially exceeding OSWorld references of 15.0 steps. On v1, the strongest evaluated agent, Claude Opus 5.5, reaches 68.5% average success, trailing the 77.3% human reference by 8.8 points; the gap is uneven across platforms, with frontier models exceeding humans on Linux but trailing them by more than 25 points on iOS and macOS. These results indicate that current agents remain far from platform-robust, long-horizon computer use, especially when success requires sustained state tracking and durable final-state changes.",
      "upvotes": 124,
      "github_stars": 125,
      "github_repo": "https://github.com/OS-Copilot/OS-Omni",
      "project_page": "https://os-copilot.github.io/OS-Omni-Home/",
      "comments": 4,
      "org": "Touchstone AI",
      "url": "https://huggingface.co/papers/2611.34232",
      "arxiv_url": "https://arxiv.org/abs/2611.34232",
      "title_ja": "OS-Omni: 複数プラットフォームにまたがる長期ワークフローのベンチマーク",
      "summary_ja": "Web、Windows、Android等を含むクロスプラットフォームでのエージェント性能を評価。"
    },
    {
      "id": "2611.37432",
      "title": "Native Scalable Memory Models with Transformers",
      "abstract": "We introduce Memory Transformer (MeT), a novel method for native visual memory modeling that opens a new scaling dimension for vision Transformers. Its hierarchical memory maintains recurrent states updated from spatial features and returned through residual readouts, making persistent context an intrinsic part of the representation hierarchy. A separate hidden-state width controls memory capacity independently of backbone width and depth, while the retained state remains bounded as the input sequence grows. MeT reveals two complementary scaling trends: increasing memory capacity consistently improves accuracy at a fixed spatial backbone, and larger models deliver further gains at matched memory widths. Studies spanning three model sizes and fifteen capacity configurations demonstrate these gains with compact states and low computational overhead relative to same-size ViTs; per-frame latency remains nearly unchanged during memory scaling. On THUMOS14 and SSv2, MeT-Large outperforms state-of-the-art methods in accuracy, improving mAP and Top-1 accuracy over same-size ViTs by 6.69 and 26.91, respectively, with comparable parameter counts, GFLOPs, and GPU peak. Compared with TRecViT-Large, MeT-Large uses 92.7% less persistent state and provides approximately 3.0times faster causal framewise inference. MeT establishes native visual memory as an independently scalable architectural resource, opening a direct route to stronger visual models. Project page at https://hustvl.github.io/MeT.",
      "upvotes": 118,
      "github_stars": 13,
      "github_repo": "https://github.com/hustvl/MeT",
      "project_page": "https://hustvl.github.io/MeT",
      "comments": 2,
      "org": "HUST Vision Lab",
      "url": "https://huggingface.co/papers/2611.37432",
      "arxiv_url": "https://arxiv.org/abs/2611.37432",
      "title_ja": "Transformersを用いたネイティブでスケーラブルなメモリモデル",
      "summary_ja": "独自の隠れ状態幅でメモリ容量を制御し、一定の計算量で視覚的文脈を保持・拡張可能。"
    },
    {
      "id": "2611.35081",
      "title": "EponaX: Recipes for Training and Deploying World-Action Models in the Real World",
      "abstract": "World-action models promise to turn predictive scene representations directly into driving decisions. Deploying these models on real vehicles requires processing multi-camera context and long-horizon dynamics within the onboard computation budget. The planner must also retrieve the right evidence as its trajectory hypothesis evolves. We introduce EponaX, which scales world-action modeling by rethinking how driving evidence is represented and converted into action. Our approach preserves fine-grained visual evidence, compresses calibrated surround observations into a compact multi-view representation, and jointly models these visual features with semantically aligned structured navigation. Predicting future appearance, geometry, and semantics during training encourages the shared backbone to encode long-horizon scene dynamics, while deployment retains only the trajectory pathway. For action generation, EponaX couples a compact trajectory latent with the complete backbone hierarchy, while TrajLoop updates block-local conditions as the trajectory hypothesis evolves. Trained on approximately 35K hours of real-world driving data, EponaX achieves 91.9 PDMS on NAVSIM v1 before GRPO and 92.5 PDMS after GRPO. On NAVSIM v2, it achieves 91.8 EPDMS on navtest after GRPO and a combined 48.3 EPDMS on navhard. EponaX sustains onboard planning at 10 Hz over approximately 240 km across four urban routes, averaging 3-5 safety-related driver interventions per 100 km.",
      "upvotes": 112,
      "github_stars": 9,
      "github_repo": "https://github.com/GarlicBa/EponaX",
      "project_page": "https://garlicba.github.io/EponaX/",
      "comments": 3,
      "org": "HorizonRobotics",
      "url": "https://huggingface.co/papers/2611.35081",
      "arxiv_url": "https://arxiv.org/abs/2611.35081",
      "title_ja": "EponaX: 実世界でのWorld-Actionモデルの学習とデプロイの手法",
      "summary_ja": "多眼視覚情報を圧縮し、構造化ナビゲーションと統合して実車での行動決定を実現。"
    },
    {
      "id": "2611.30634",
      "title": "Rewirable Circuits in Transformers with Loom Attention",
      "abstract": "We propose loom attention, which allows a Transformer to dynamically rewire its circuits at every token by interweaving a head's vertical attention over the outputs of earlier heads (to obtain its query, key and value) with its horizontal attention over tokens. We instantiate vertical attention efficiently with normalized and gated linear attention over a per-token matrix memory, which stores the compressed head outputs and serves as a second residual stream. This yields LoomFormer, a dual-stream architecture that splits control and content between the vector and matrix streams. Across model sizes and training token budgets in language modeling and downstream tasks, LoomFormer matches Transformers trained with over 3x compute and recent residual-stream baselines (HC/mHC, MUDDFormer, AttnRes) trained with ~1.7-2.8x. For example, trained on the same 300B tokens with only 2% extra FLOPs, LoomPythia-2.8B achieves ~1.6x the average downstream gain of mHC-Pythia-2.8B over Pythia-2.8B, and matches (0-shot) or surpasses (5-shot) Pythia-12B. Code is available at https://github.com/Caiyun-AI/LoomFormer",
      "upvotes": 99,
      "github_stars": 23,
      "github_repo": "https://github.com/Caiyun-AI/LoomFormer",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.30634",
      "arxiv_url": "https://arxiv.org/abs/2611.30634",
      "title_ja": "Loom AttentionによるTransformerの再配線可能な回路",
      "summary_ja": "垂直方向の注意機構を用いて回路を動的に再配線し、計算効率と表現力を両立。"
    },
    {
      "id": "2611.24578",
      "title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization",
      "abstract": "Recursive self-improvement (RSI) is moving from the harness of prompts and tools around a base model toward the model itself. However, existing RSI still faces key challenges, including harness-bound gains that stay outside the base model, black-box supervision that reads only the model's outputs, and imprecise edits whose site and strength are fixed in advance. To address these challenges, we propose BaseRSI, a new paradigm of Recursive Harness Internalization: the base model improves its harness, then writes what the harness adds into its own weights through training-free edits, round after round on its own responses. To support this paradigm, we introduce ReGap, a mechanism that supervises every transformer block with the high-dimensional activation difference that the harness makes at that block alone, and updates the block's weights along this signal in a low-dimensional subspace. Building on this mechanism, we further propose ReKey, an algorithm that writes this signal by regression into a few key-value neurons of every block, and measures the site and strength of each edit on the model's own responses. Moreover, the base model fills every role of this recursion with forward passes alone, and its edits, written at different sites, compose in one checkpoint without refitting. Experimental results on ten visual reasoning benchmarks show that BaseRSI consistently improves a base vision-language model both in distribution and on held-out benchmarks. Our code is available at https://github.com/beita6969/BaseRSI.",
      "upvotes": 91,
      "github_stars": 31,
      "github_repo": "https://github.com/beita6969/BaseRSI",
      "project_page": "https://beita6969.github.io/BaseRSI/",
      "comments": 6,
      "org": "Chinese University of Hong Kong, Shenzhen",
      "url": "https://huggingface.co/papers/2611.24578",
      "arxiv_url": "https://arxiv.org/abs/2611.24578",
      "title_ja": "BaseRSI: 学習不要な内部化による基盤視覚言語モデルの再帰的自己改善",
      "summary_ja": "モデル自身の応答を学習不要な編集で重みに反映し、プロンプト等の外部補助を内部化。"
    },
    {
      "id": "2611.34575",
      "title": "Sage-Med: Scaling Medical Multimodal Intelligence",
      "abstract": "Establishing effective scaling laws for medical multimodal large language models (MLLMs) remains a persistent and fundamental challenge. Our systematic evaluation shows that existing medical MLLMs tend to underperform frontier general-purpose MLLMs across a range of medical tasks, while scaling model size primarily improves text capabilities rather than multimodal perception, and enabling reasoning modes fails to close this visual gap. To investigate how medical multimodal intelligence scales in practice, we introduce Sage-Med-Preview, a 35B-parameter medical multimodal model with 3B activated parameters, built by combining stage-specific curation over 322.7 million candidate records with a progressive training curriculum spanning medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning. Across this curriculum, progressive supervised refinement and adaptive reinforcement learning yield consistent stage-wise gains, substantially advancing both specialized visual understanding and medical language capabilities. Evaluated against 77 competing models across 238 clinical tasks spanning 61 public and 13 private multi-center benchmarks in more than 40 modalities, Sage-Med-Preview achieves an average score of 58.26% on the 31 public multimodal benchmarks. It outperforms the state-of-the-art open-source medical model Hulu-Med-235B-A22B at 50.99% and the general scientific model Intern-S2-Preview at 52.24%, and approaches the advanced proprietary model GPT-6.2-Sol across multiple tasks such as comprehensive multimodal understanding, report generation, and visual grounding. Although substantial challenges remain in complex medical reasoning and multi-step clinical workflows, this report provides empirical evidence, actionable data and training recipes, and a rigorous benchmark toward scalable clinical multimodal intelligence.",
      "upvotes": 88,
      "github_stars": 35,
      "github_repo": "https://github.com/Sage-Med/Sage-Med-Preview",
      "project_page": "https://sage-med-preview.github.io/",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34575",
      "arxiv_url": "https://arxiv.org/abs/2611.34575",
      "title_ja": "Sage-Med: 医療マルチモーダル知能のスケーリング",
      "summary_ja": "322.7Mの記録から精査したデータで学習し、医療分野の視覚理解と推論能力を向上。"
    },
    {
      "id": "2611.34923",
      "title": "Mixture-of-Loops Transformer",
      "abstract": "Looped Transformers boost expressivity by reusing shared layers across loops, yet at the cost of efficiency. Pushing their expressivity-efficiency frontier requires rethinking the core mechanism connecting adjacent loops: What should be passed as a Transformer loops? We introduce Mixture-of-Loops Transformer (MoLT), whose Mixture-of-Loops Attention (MoLA) uses keys and values (KV) as memory for selective reuse across depths and loops. Under loop residual, MoLT-R retains the residual stream and reads local KV across loops for expressivity. Under loop KV, MoLT-KV instead restarts from embeddings and reads current-loop local KV with preceding-loop memory KV at earlier positions for efficiency. MoLT-KV eliminates same-position cross-loop dependence and, paired with loop forcing for parallel training, unlocks single-traversal Mixture-of-Loops (MoL) decoding beyond the training loop horizon. To balance efficiency and quality, we introduce U-shaped MoLT (U-MoLT), which separates memory construction from prediction readout and skips unused decoder traversals without changing predictions. In 400B-token pretraining, U-MoLT outperforms OLMo3 across 700M/1.5B dense and 3B MoE models, achieving 1.7x validation cross-entropy (CE) token efficiency at 700M while improving 3B MoE 10-domain perplexity by 0.75 and 10-task accuracy by 2.1 percentage points. In 100B-token continued pretraining of Qwen3.5-0.8B-Base, our U-MoLT adaptation lowers CE on all 11 domains over the matched baseline with 1.4x mean token efficiency. At inference, U-MoLT with MoL-Hybrid-2 matches non-looped OLMo3 latency at 996.6 vs. 1,000.6 ms on S-size (~113M) models. Code is available at https://github.com/hustvl/MoLT",
      "upvotes": 87,
      "github_stars": 158,
      "github_repo": "https://github.com/hustvl/MoLT",
      "project_page": "https://github.com/hustvl/MoLT",
      "comments": 2,
      "org": "ByteDance Seed",
      "url": "https://huggingface.co/papers/2611.34923",
      "arxiv_url": "https://arxiv.org/abs/2611.34923",
      "title_ja": "Mixture-of-Loops Transformer",
      "summary_ja": "KVキャッシュをメモリとして再利用し、層の共有による効率性と表現力の限界を打破。"
    },
    {
      "id": "2611.30844",
      "title": "DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers",
      "abstract": "Diffusion Transformers (DiTs) scale model capacity by increasing both parameter count and computation. Mixture-of-Experts (MoE) variants expand parameter capacity while keeping per-token computation roughly fixed, but still require substantial parameter storage. In this paper, we propose Dynamic Looped MoE DiT (DyLoMo-DiT), which reuses parameters rather than adding them: a weight-shared loop repeatedly applies the middle layers, while sparse experts allocate parameter capacity across tokens. This design deepens the network without adding parameters, freeing the parameter budget for other uses, such as more experts or more distinct layers. It also allocates compute dynamically, varying the number of passes across noise levels. Experiments show that DyLoMo-DiT makes more effective use of parameter and compute budgets, with further gains from assigning more passes to low-noise steps. On ImageNet 256times256, DyLoMo-DiT reduces FID by 11-24% relative to DiT and 36-56% relative to DiT-MoE at matched parameter and compute budgets. For text-to-image generation, a scaled DyLoMo-DiT achieves a higher GenEval score than FLUX.1 (0.714 vs. 0.673), with less than one tenth of its active parameters (1.05B vs. 12B).",
      "upvotes": 78,
      "github_stars": 88,
      "github_repo": "https://github.com/OneBoxCream/DyLoMo-DiT",
      "project_page": "https://oneboxcream.github.io/DyLoMo-DiT/",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2611.30844",
      "arxiv_url": "https://arxiv.org/abs/2611.30844",
      "title_ja": "DyLoMo-DiT: 動的ループ型混合専門家拡散Transformer",
      "summary_ja": "重み共有ループとMoEを組み合わせ、パラメータを増やさずにモデルの深さを拡張。"
    },
    {
      "id": "2611.34821",
      "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
      "abstract": "Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matched budgets (parameters, FLOPs and KV cache). However, the reported gains still confound parameter revisit with other design choices, e.g., network shape and residual scale. We ask, what does parameter revisit itself buy? Using matched non-revisit controls, we find that parameter revisit itself buys almost nothing. We argue that revisit only offers a freedom an MoE already has, i.e., trading experts for depth (more layers, fewer experts each) at fixed parameters. First, at matched budgets, we decompose the state-of-the-art looped recipe, with revisit last. A non-revisit control retains all the gain. Most comes from network shape, and the rest from residual scale. We prove this scale acts as a lower learning rate on revisited layers. This helps under AdamW's uneven layer step sizes, but disappears under Muon, which keeps them nearly equal. Second, beyond matched budgets, we evaluate revisit by adding compute at fixed parameters. One extra visit gains more than doubling the experts. Yet without revisit, a deeper standard MoE at equal parameters and compute obtains 90.2% of that gain under Muon. Overall, gains come from network shape, the optimizer and added compute, which a standard MoE can adopt. Accordingly, we propose LoopTitan-Base as a stronger MoE baseline. Under Muon, it matches the strongest looped recipe without revisit or residual scale. We open-source LoopTitan and release 17 pretrained models (including LoopTitan-Base and the control). Our experiment record is public as GitHub issues, with predictions pre-registered and the full exploration history kept. This is our Phase 1 technical report, laying the foundation for follow-up studies.",
      "upvotes": 77,
      "github_stars": 149,
      "github_repo": "https://github.com/datamllab/LoopTitan",
      "project_page": "https://datamllab.github.io/LoopTitan/",
      "comments": 1,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34821",
      "arxiv_url": "https://arxiv.org/abs/2611.34821",
      "title_ja": "LoopTitan: パラメータの再訪問は混合専門家モデルに何をもたらすか？",
      "summary_ja": "パラメータ再利用の効果を検証し、それが専門家数と深さのトレードオフに過ぎないと指摘。"
    },
    {
      "id": "2611.34813",
      "title": "Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models",
      "abstract": "Video generation models are increasingly evaluated as visual reasoners: given a first frame and a natural-language prompt, can the model produce the video in which the specified task is carried out? The paradigm is considered advantageous because the reasoning is native to the visual medium, unfolding directly in the frames rather than through language or code. Whether this native route is in fact the more reliable path to visual reasoning has not been tested against a symbolic alternative under the same conditions. We therefore pose the same tasks, with identical inputs, output specification and evaluator, to both media: rather than denoising pixels, a coding agent writes a program that renders the answer video, which an unmodified rule-based evaluator scores. On VBVR-Pro-Bench (Xu et al., 2026), a 500-instance suite spanning five cognitive categories with symbolic ground truth, the agent receives the same first frame and prompt as the video model, with no access to ground truth, metadata or generation models, and one attempt per instance. Three closed-model agents (Codex with gpt-6-astra, Claude Code with Fable 5.1 and Gemini CLI with Gemini 3.1 Pro) score 0.923, 0.894 and 0.893, each more than 0.22 above the strongest video model. Among 23 runnable open-weight models, the best, GLM-5, reaches 0.572, above all video models except the RL-trained one. Together, we show that for tasks whose solutions can be computed from a first frame and a prompt, program synthesis is currently a substantially more reliable route to visual reasoning than video generation. We further distinguish depictive programs, which navigate the image to recover a transferable scheme, from propositional programs, which operate on hard-coded values, revealing how visual reasoning unfolds in agent-written programs and what it implies for its nature of reasoning in general.",
      "upvotes": 76,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://solve-vision-with-code.com/",
      "comments": 6,
      "org": "Carnegie Mellon University",
      "url": "https://huggingface.co/papers/2611.34813",
      "arxiv_url": "https://arxiv.org/abs/2611.34813",
      "title_ja": "コードによる視覚解決: コーディングエージェントはビデオモデルより強力な視覚推論者か",
      "summary_ja": "ピクセル生成ではなくコード実行で視覚推論を行う方が、正確で信頼性が高いことを実証。"
    },
    {
      "id": "2611.28878",
      "title": "Eidetic Code World Model",
      "abstract": "Executable code can preserve a world's structural layout, yet video renderers frequently alter the appearance of previously visited places once they leave the camera view. We present Paintress, a code-conditioned world model that couples an executable geometric proxy with an independently parameterized 3D Gaussian appearance memory in a shared metric coordinate frame. While the proxy enforces structural and visibility constraints, 3D Gaussians capture the visual realization synthesized by emitted observations. To balance stable incremental fusion with consistent readout, Paintress separates writing from reading: newly emitted frames update a persistent raw Gaussian map under confidence-gated selection, whereas a cloned reader copy is globally refined against the observation archive and rendered with coverage masks to condition generation. We also introduce Expedition-33, a benchmark for generated-appearance retention across 11 static scenes, five route families, and 15, 30, and 60 s target absences (165 settings per system). Excluded from the opening image, targets are synthesized during a shared prefix and scored against each system's own first visit at matched return cameras. Across ten systems (1,650 videos), Paintress achieves 0.1220 ROI-LPIPS, 0.0613 MAE, and 52.12% detail retention (vs. 0.2731, 0.1401, and 10.91% for CWM), with lower discrepancy at 60 s (0.1630) than CWM, AgentGarten, and Lyra 2.0 achieve at 15 s.",
      "upvotes": 75,
      "github_stars": 1,
      "github_repo": "https://github.com/Gabrielinger/Eidetic-Code-World-Model",
      "project_page": "https://gabrielinger.github.io/Eidetic-Code-World-Model/",
      "comments": 2,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2611.28878",
      "arxiv_url": "https://arxiv.org/abs/2611.28878",
      "title_ja": "Eidetic Code World Model",
      "summary_ja": "幾何学的プロキシと3D Gaussianメモリを統合し、一貫性のある3D世界生成を実現。"
    },
    {
      "id": "2611.31205",
      "title": "ACAP: Asynchronous Coding Agents for Efficient Robot Control",
      "abstract": "Coding agents can construct and revise robot behavior during execution, but using one agent for the whole robot can delay otherwise independent work. We introduce Asynchronous Coding Agents as Policy (ACAP), an asynchronous framework that organizes one robot as a team of persistent agents. Each member reasons and acts for a configurable control group, such as an arm with its gripper or the torso and chassis, enabling asynchronous reasoning and execution. However, different robot components often have physical dependencies that require coordination. To address this challenge, ACAP introduces a hyper-agent that assigns tasks, coordinates dependencies, and dynamically allocates control between the lead and member agents. This allows independent work to progress concurrently while supporting tightly coupled manipulation when necessary. Across 72 real-world rollouts covering 25 task/platform settings, ACAP reduces task-balanced time cost by 28.2% compared with a single-agent Direct Policy, with improvements across Fully Parallel, Parallel-Sequential, and Collaborative tasks. Across all eight Collaborative settings, ACAP also achieves lower mean time cost than Fixed Delegation, where only member agents can control their assigned groups. An additional 90-rollout study shows lower mean 30-minute-capped time cost than Direct on all six tasks. We further demonstrate mobile manipulation using the same member interface for chassis and torso control. We present the framework and a real-world rollout dataset containing observations, generated programs, actions, and feedback to support research on how coding agents reason and act in the physical world.",
      "upvotes": 69,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://projects.zxhezexin.com/acap",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.31205",
      "arxiv_url": "https://arxiv.org/abs/2611.31205",
      "title_ja": "ACAP: 効率的なロボット制御のための非同期コーディングエージェント",
      "summary_ja": "ロボットの各部位を独立したエージェントが制御し、非同期かつ協調的な動作を可能にする。"
    },
    {
      "id": "2611.25403",
      "title": "Antom 3-in-1 Transformer: A Payment Foundation Model",
      "abstract": "We report the development of Antom 3-in-1 Transformer, a payment foundation model that integrates sequence, tabular, and graph representations for payment risk detection. The model contains approximately 7B parameters, with approximately 1.7B activated per task route. Antom 3-in-1 Transformer is pretrained to learn reusable behavioral and relational representations, primarily on Ant International's internal payment data. In a cross-business transfer experiment, pretraining improves the target business metric by 34.5% over the same architecture trained from scratch. With only 25% of the training labels, the pretrained model outperforms the full-label scratch baseline in Average Precision (AP) and Recall@0.5% on different merchant domains. In a four-month online experiment on Ant International's billion-scale payment platform, the model reduced the overall loss rate by 37.88% relative to XGB-Online.",
      "upvotes": 69,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "ant-international",
      "url": "https://huggingface.co/papers/2611.25403",
      "arxiv_url": "https://arxiv.org/abs/2611.25403",
      "title_ja": "Antom 3-in-1 Transformer: 決済基盤モデル",
      "summary_ja": "系列、表、グラフ情報を統合した7Bモデルで、決済リスク検知の精度を大幅に向上。"
    },
    {
      "id": "2611.28947",
      "title": "Don't Sleep, Keep Watch: Proactive Perception for Computer-Use Agents",
      "abstract": "Computer-use agents (CUAs) built on vision-language models are increasingly entrusted with long-horizon tasks in live desktop, web, and mobile environments, where the screen keeps changing on its own. However, current CUAs lack real-time situational awareness: they perceive the environment through discrete snapshots, and the substantial inference latency of VLMs, compounded by highly dynamic interfaces, opens a perception-action gap in which the observed state frequently becomes stale before the corresponding action is executed. To bridge this gap, we present NightWatch, a plug-and-play framework that endows any CUA with continuous, temporally grounded perception without changing the agent's model, prompt, or action space. NightWatch couples the VLM agent with NightWatch-0.8B, a lightweight System-1 model that performs streaming monitoring of the interface state and keeps the agent synchronized with the evolving environment at low computational cost and latency, thereby grounding each decision in the current state rather than an outdated snapshot and reducing both stale actions and idle waiting while preserving task success. Experiments on desktop and dynamic web environments (OSWorld-Verified and DynaCU-Bench) show that NightWatch, driven by a watcher of only 0.8B parameters, reduces non-reasoning wall-clock time by 33% and wasted time by 53% on OSWorld while keeping task success on par, raises success on DynaCU-Bench from 39.5% to 44.2% with the large VLM agent, and is more efficient than passive-watching baselines such as AOI and PUSV under the same screenshot-only input, as well as a System-1 decision model more than 30times its size. Overall, NightWatch demonstrates that the timing of perception is as critical as its content, marking a step toward agents that maintain continuous awareness of their environment rather than perceiving it turn by turn.",
      "upvotes": 67,
      "github_stars": 5,
      "github_repo": "https://github.com/SuJQ0722/NightWatch",
      "project_page": "https://sujq0722.github.io/NightWatch/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2611.28947",
      "arxiv_url": "https://arxiv.org/abs/2611.28947",
      "title_ja": "Don't Sleep, Keep Watch: コンピュータ利用エージェントのための能動的知覚",
      "summary_ja": "動的な画面変化を連続的に捉える枠組みで、VLMの推論遅延による知覚の乖離を解消。"
    },
    {
      "id": "2611.32884",
      "title": "Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe",
      "abstract": "AI agents working on long tasks often commit to an answer before they have enough evidence, a behavior called laziness. In our evaluations, they frequently commit even while their stated belief still names several possible answers. An outcome reward at the end of the episode scores only the final answer, so it cannot teach the agent when to commit, because a lucky guess receives the same reward as an answer backed by evidence. During training, however, the simulator can compute the exact posterior over the answer at every step and tell whether the evidence is already enough. We propose Reinforcement Learning with Verifiable Beliefs (RLVB), which rewards the agent for taking further steps while this posterior still allows several answers and for committing once the evidence is sufficient. The reward needs no judge, critic or reward model, and it never reads the belief line the agent writes before each action. We also introduce Pro Worlds, a benchmark of visual puzzles where the agent views a large world through a small window. We evaluate three vision-language models on three benchmarks, two of which are never seen in training. RLVB improves the base model in all nine settings, by 17.1% on average. Under the outcome reward, GRPO and PPO fall below the base model on average. RLVB also outperforms PPO with a process reward from an LLM judge by 9.3% on average while using 1.6 times fewer GPU-hours. The trained agent answers with sufficient evidence in 51%, 12% and 74% of the episodes on the three benchmarks, against 8%, 0.4% and 36% for the base model. Its accuracy gain therefore comes from answering more often at high levels of evidence. The belief line shows how the agent reaches this evidence: it acts on its own belief. It commits at only 0.1 to 2.2% of the turns at which the evidence is insufficient and its line still names several answers, against 3 to 68% for the base model.",
      "upvotes": 66,
      "github_stars": 33,
      "github_repo": "https://github.com/declare-lab/RLVB",
      "project_page": "https://declare-lab.github.io/RLVB/?case=tabletop_cups&m=rlvb_grpo&s=0",
      "comments": 10,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2611.32884",
      "arxiv_url": "https://arxiv.org/abs/2611.32884",
      "title_ja": "怠惰なエージェントは信念に反して答える: 検証可能な信念を用いた強化学習",
      "summary_ja": "根拠不足での早すぎる回答を「怠惰」と定義し、事後確率に基づき証拠収集を促す学習法。"
    },
    {
      "id": "2611.31619",
      "title": "What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models",
      "abstract": "A foundation model for time series is pretrained once and then asked to forecast series it has never seen, so the evidence for it is its score on held-out datasets. Such datasets are scarce, and a few public leaderboards carry most comparisons, yet none of them states how small a difference its datasets can detect. We call that quantity the resolution of a board and introduce Vernier, a tool that computes it from the files a board already publishes. Vernier also reports which entries a board cannot separate from its leader and whether its order changes when unrelated parties submit. GIFT-Eval resolves 6.8 rank places, and its displayed neighbours sit 0.91 apart. The ten places of its top ten hold fewer than two resolvable steps. fev-bench, Chronos Benchmark II and TIME show the same pattern: their resolution is 3.6 to 19 times the gap between neighbours. With each of its 2,554 series as an independent source, BOOM is the one board that resolves its top ten. Below the resolution the order depends on who else submitted: across four boards, rules that rank against the pool reversed 43 top-ten pairs with neither entry rerun, in one update in seven. Boards also do not record how much history a model receives. On 70 configurations, shortening it raised the error of three of four open models, two of them by 15%. We release Vernier, which runs this report with one command on any leaderboard that publishes per-dataset scores: https://github.com/therealram18/vernier",
      "upvotes": 62,
      "github_stars": 11,
      "github_repo": "https://github.com/therealram18/vernier",
      "project_page": "",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2611.31619",
      "arxiv_url": "https://arxiv.org/abs/2611.31619",
      "title_ja": "予測リーダーボードが確立できるもの: ゼロショット時系列モデルの解像度報告",
      "summary_ja": "時系列モデル評価の精度（解像度）を算出するツールを導入し、既存評価の限界を可視化。"
    },
    {
      "id": "2611.36088",
      "title": "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
      "abstract": "Short-term visual quality and action following offer limited evidence of whether an interactive world model remains reliable during extended use. We introduce LongWM-Bench, a benchmark of 300 tasks with target rollout durations of 60-180 seconds. Two task suites evaluate sustained control and revisit memory through combined inputs, repeated changes in control, and six families of trajectories with delayed and repeated revisits. We combine automatic visual and motion measurements with checklists tailored to each scene to assess visual quality, temporal consistency, revisit retention, physical and causal validity, and camera responses to actions. Evaluating 12 interactive world models reveals distinct capability profiles: models with similar appearance consistency differ substantially in revisit retention, while accurate camera responses can coexist with weak physical and causal validity. Coherent scene evolution remains a common weakness in our evaluation. These findings highlight the need to evaluate whether generated worlds remain controllable, retain previously observed content, and evolve coherently throughout interaction.",
      "upvotes": 61,
      "github_stars": 8,
      "github_repo": "https://github.com/NJU-LINK/LongWM-Bench",
      "project_page": "https://github.com/NJU-LINK/LongWM-Bench",
      "comments": 3,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2611.36088",
      "arxiv_url": "https://arxiv.org/abs/2611.36088",
      "title_ja": "LongWM-Bench: 長期対話における永続的かつナビゲート可能な世界のベンチマーク",
      "summary_ja": "長時間（60-180秒）の操作や場所の再訪を通じ、インタラクティブ世界モデルを評価。"
    },
    {
      "id": "2611.36464",
      "title": "EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory",
      "abstract": "Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, information acquisition, and subsequent decisions through a common execution interface. We introduce EmbodiedExploreGym, a configurable 3D interactive environment built on UnrealZoo for constructing and evaluating embodied tasks. The Gym provides first-person observations and a unified tool interface that handles spatial computation and path execution, so evaluation can focus on task planning. Within this environment, we construct EmbodiedExploreBench, comprising 307 validated tasks covering 12 task types in 11 indoor and outdoor scenes. Evaluation of 12 MLLMs on this benchmark measures sustained task execution, with the strongest model, Gemini-4-Argon, completing 67.43% of tasks. Long-term memory distinguishes model performance, and the rankings by subtask completion and overall task success reveal the importance of coordinating execution across task stages. These findings identify priorities for developing embodied agents powered by MLLMs that can reliably plan and complete these tasks.",
      "upvotes": 60,
      "github_stars": 3,
      "github_repo": "https://github.com/NJU-LINK/EmbodiedExploreGym",
      "project_page": "https://nju-link.github.io/EmbodiedExploreGym.github.io/",
      "comments": 1,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2611.36464",
      "arxiv_url": "https://arxiv.org/abs/2611.36464",
      "title_ja": "EmbodiedExploreGym: 探索・対話・メモリを通じた身体的タスクの完遂",
      "summary_ja": "3D環境での探索から意思決定までを一貫して評価できる、構成可能なタスク環境を提供。"
    },
    {
      "id": "2611.34237",
      "title": "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation",
      "abstract": "Code-driven video generation asks a coding agent to write and run rendering programs. This gives exact control over typography, data visualizations, synchronized audio, and multi-shot scenes, and it leaves an editable project behind. A program that exits cleanly can still render overlapping labels, a camera aimed away from its subject, broken object interactions, or narration that drifts out of sync, and none of these raise a runtime error. Feeding rendered frames and audio back into the coding session bloats its long-horizon context, while critiquing only the finished full-resolution render turns early design mistakes into costly rewrites. We introduce VibeVideoAgent, a training-free framework that lets coding agents inspect their drafts throughout production. Multimodal perception runs in short-lived contexts kept apart from the coder and returns compact, grounded Findings. Seven primitives operate on a unified multi-clock representation of assets and drafts: they explore media from coarse to fine, verify quoted requirements with evidence from every required modality, compare a draft with a reference or an earlier revision on separate clocks, and measure stream signals locally. A lightweight staged protocol has the agent test its riskiest decision on a minimal preview first. On all 239 VibeVideoBench tasks, with matched agent runtimes and a fixed perception model, VibeVideoAgent improves holistic audiovisual quality (L3) for Claude Opus 5.5 (4.03 -> 4.43, while L2 rubric compliance rises from 98.87% to 99.35%), GPT-6 Astra (4.03 -> 4.27), and Claude Sonnet 5.5 (3.97 -> 4.10), with the largest gains in audio-visual synchronization (up to +0.56). Controlled ablations show that each component contributes, and trajectory audits show that the granularity of code edits governs the trade-off between rubric adherence and perceptual quality.",
      "upvotes": 60,
      "github_stars": 18,
      "github_repo": "https://github.com/Kling-Keye/VibeVideoAgent",
      "project_page": "",
      "comments": 5,
      "org": "Kling-Keye",
      "url": "https://huggingface.co/papers/2611.34237",
      "arxiv_url": "https://arxiv.org/abs/2611.34237",
      "title_ja": "VibeVideoAgent: コード駆動型ビデオ生成の知覚ループの閉鎖",
      "summary_ja": "レンダリング結果をフィードバックし、視覚・音声の不整合を修正する学習不要な手法。"
    },
    {
      "id": "2611.38006",
      "title": "MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?",
      "abstract": "Multimodal agents increasingly do visual work, yet their vision is evaluated by answering questions about images or by computing results with operators and pretrained models, which credits a stated answer or the tools rather than the agent's own perception. We introduce MarrBench, which poses classic vision tasks to generalist agents under one rule: the image reaches only the model's vision encoder, and the result map must be drawn by a program the agent writes, re-executed without images and scored against hidden ground truth. The suite comprises 54 tasks in eight families: detecting edges and restoring strokes; grouping pixels into parts and instances; separating surfaces, reflectance, and illumination; inferring occluded structure; estimating motion and cross-frame correspondence; restoring warped or degraded images; parsing layouts and graphics; and extracting structures from scientific imagery. Each task is scored by two to five checkpoints with fixed task-specific weights that prioritize the defining pixel geometry of dense outputs. Across ten high-effort multimodal models, Gemini 4 Argon leads with 65.2/100, followed by Claude Opus 5.5 and GPT-6.1 Sol at 60.2. Every model earns 14.0--36.4 points more coarse- than pixel-level credit within the same tasks, so recognition remains substantially easier than pixel delineation.",
      "upvotes": 56,
      "github_stars": 6,
      "github_repo": "https://github.com/OceanMind-Lab/MarrBench",
      "project_page": "https://ocean-mind-lab.github.io/projects/marrbench/",
      "comments": 3,
      "org": "HKUST",
      "url": "https://huggingface.co/papers/2611.38006",
      "arxiv_url": "https://arxiv.org/abs/2611.38006",
      "title_ja": "MarrBench: マルチモーダルエージェントは古典的な視覚タスクを解決できるか？",
      "summary_ja": "エージェント自身の知覚で描画プログラムを書かせ、エッジ検出等の基礎視覚能力を評価。"
    },
    {
      "id": "2611.30962",
      "title": "Self-Evolving Evaluation Environments for Computer-Use Agents",
      "abstract": "Computer-use agents (CUAs) are rapidly improving, yet their evaluation remains largely static. Existing benchmarks provide a strong foundation, but fixed difficulty ceilings, limited feature coverage, and coarse aggregate scores progressively weaken their discriminative and diagnostic value. We introduce CUA-SEE, a closed-loop evaluation environment that co-evolves tasks and executable verifiers from rollout evidence. It disentangles three objectives: benchmark evolution expands evaluation scope through cohort-calibrated difficulty and coverage growth; diagnostic evolution increases resolution through agent-conditional capability-boundary probes; and verifier evolution improves precision by translating changing requirements into state-grounded checkpoints with adversarial validation. Across multiple agents, applications, and rounds, CUA-SEE generates challenging, measurable tasks while preserving process-level evidence. Our results position adaptive evaluation as a scalable counterpart to self-evolving agents, continuously tracking what agents can do, where their boundaries lie, and how reliably progress is measured.",
      "upvotes": 54,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "Tongyi-MAI",
      "url": "https://huggingface.co/papers/2611.30962",
      "arxiv_url": "https://arxiv.org/abs/2611.30962",
      "title_ja": "コンピュータ利用エージェントのための自己進化型評価環境",
      "summary_ja": "エージェントの能力に合わせてタスクと検証器を共進化させ、評価の飽和を防ぐ仕組み。"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "abstract": "As large language model (LLM) agents increasingly rely on external skills to solve complex tasks, effectively retrieving useful skills from large repositories has become essential. However, existing skill search methods primarily rely on the initial user request, overlooking the evolving capability needs that arise as agents execute tasks. To address this limitation, we introduce Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill. Agents use the meta-skill to autonomously formulate queries for the current step, inspect candidate skills, load suitable ones, and search again as new needs arise. Training a skill search model for this paradigm requires data that capture both what agents search for during execution and which skills help them make progress. To obtain these data, we develop a skill-grounded synthesis pipeline that produces nearly 100K executable tasks and collect trajectories from agents performing them. From these trajectories, we extract search queries and derive supervision based on skill relevance, adoption, and utility to train our skill searcher with a masked contrastive objective. We further construct complementary benchmarks for offline skill search and end-to-end task execution. Extensive experiments demonstrate that Skill-Venus improves skill search performance over corresponding base models. Notably, across three agent models, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4%, demonstrating the value of skill search aligned with agents' evolving capability needs.",
      "upvotes": 51,
      "github_stars": 5,
      "github_repo": "https://github.com/inclusionAI/Skill-Venus",
      "project_page": "https://huggingface.co/collections/inclusionAI/skill-venus",
      "comments": 2,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2611.38132",
      "arxiv_url": "https://arxiv.org/abs/2611.38132",
      "title_ja": "Skill-Venus: エージェント志向のスキル検索に向けて",
      "summary_ja": "タスク実行中に生じる新たな能力需要に基づき、最適なスキルを自律的に検索・取得。"
    },
    {
      "id": "2611.37375",
      "title": "LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model",
      "abstract": "A visual agent acts on what it sees, and needs to observe at each step to make fast and scene-grounded decisions. However, existing System-1 decision models risk disrupting visual-semantic representations through reused vocabulary tokens, struggle to capture option interactions without order sensitivity, and scale poorly to large option sets. Thus, we introduce LightDecision-1, a family of 4B and 27B open-vocabulary multimodal System-1 decision models that produce a probability distribution over a variable set of natural-language options in a single forward pass. These options can describe actions or answers. Specifically, the backbone encodes each option in a separate branch that shares the same multimodal state and query. A permutation-equivariant attention head compares options jointly so that reordering the options preserves the probability assigned to each one. During the post-training phase, we first apply supervised fine-tuning on hard and soft labels to establish the decision format. Then, we apply reinforcement learning for calibrated decisions with unbiased gradient estimates, sampling multiple options in parallel to improve calibration and training efficiency. Extensive experiments show strong results at both scales. Notably, the 27B model achieves 41.33% progress on GameWorld and 48.67% success on EmbodiedBench-Habitat, exceeding the strongest baselines by 5.3 and 1.3 points. Further analyses confirm sub-second latency, superior calibration, order invariance, action-set scaling, and inference speedup.",
      "upvotes": 50,
      "github_stars": 27,
      "github_repo": "https://github.com/LightDecision/lightdecision-1",
      "project_page": "https://lightdecision.github.io/",
      "comments": 4,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2611.37375",
      "arxiv_url": "https://arxiv.org/abs/2611.37375",
      "title_ja": "LightDecision-1: オープンボキャブラリな確率的マルチモーダル意思決定モデル",
      "summary_ja": "任意の選択肢に対する確率分布を1パスで生成し、高速かつ柔軟な意思決定を実現。"
    },
    {
      "id": "2611.32172",
      "title": "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?",
      "abstract": "MediaStormBench is a multimodal benchmark for real-world film and television production, with each subset drawn from MediaStorm's day-to-day work. We release its first subset, MediaStormBench-CameraLog (CameraLogBench), on a common foundational task in footage ingest and initial color grading: identifying the Log curve of a clip without metadata. Cameras record Log footage by compressing a wide range of scene light into code values with a vendor-defined logarithmic curve, and color can be restored correctly only once that curve is known. The curve, however, is recorded only in file metadata, easily lost in transcoding and team hand-offs. A colorist then has to try candidate curves one by one against a waveform scope, and a wrong choice shifts the tones and colors of the whole clip. Recovering the curve from the image alone is challenging, because vendor curves cluster tightly in code value and are coupled with unknown exposure. CameraLogBench is built on professionally shot footage and tests whether multimodal models can identify the curve, with a probe that removes the correct option to expose guessing from priors. Because every candidate curve is strictly defined by a published vendor formula, we derive four controls from one implementation of these formulas: graded negatives, synthetic frames of identical scenes, in-context specification digests, and a training-free formula baseline, which together decouple semantic priors from photometric measurement. Across 11 models, real-footage accuracy barely exceeds always guessing the most frequent curve; when the correct option is removed, models almost never abstain, revealing heavy reliance on scene and brand priors. Supplying the vendor specification sharply improves recognition on calibrated charts but hardly helps on natural images without a photometric reference, exposing a gap between reading a specification and measuring pixels.",
      "upvotes": 50,
      "github_stars": 83,
      "github_repo": "https://github.com/MediaStorm-Tech/MediaStormBench",
      "project_page": "https://tech.ysjf.com/mediastormbench/",
      "comments": 2,
      "org": "MediaStorm Tech",
      "url": "https://huggingface.co/papers/2611.32172",
      "arxiv_url": "https://arxiv.org/abs/2611.32172",
      "title_ja": "MediaStormBench-CameraLog: マルチモーダルモデルはカメラのLogカーブを特定できるか？",
      "summary_ja": "映像制作の実務に基づく、メタデータのない素材からLog特性を識別する能力を評価。"
    },
    {
      "id": "2611.34941",
      "title": "Improving and Expanding Video Editing Capabilities Without Videos",
      "abstract": "Image editing models can follow a wide range of instructions, but video editing models still lag behind, limited in part by the difficulty of collecting paired source and edited videos. Is it possible to transfer advanced image editing capabilities to video editors without new paired videos? We introduce Image-to-Video Transfer (I2VT), which improves pretrained video editors and expands them to new editing tasks using an image editor. It enables efficient post-training with no architectural changes and no new videos, using only individual images. Our key idea is to let the video editor role-play as an image editor: it edits an image as a one-frame video, with the image editor guiding the video editor's predictions at each denoising step. Although the video editor sees only single images during training, at test time it applies the improved and expanded capabilities to whole video clips while preserving temporal consistency. To push the boundaries of video editing, we introduce OpenVE++, an extension of OpenVE-Bench that adds four new editing tasks useful for video production, including action changes, expression changes, body movements, and scene relighting. Our experiments across three different video editors show that I2VT improves existing editing capabilities and expands them to new tasks, and our models achieve state-of-the-art (SOTA) performance on both OpenVE-Bench and OpenVE++.",
      "upvotes": 49,
      "github_stars": 54,
      "github_repo": "https://github.com/HorizonWind2004/i2v-transfer",
      "project_page": "https://i2v-transfer.github.io/",
      "comments": 3,
      "org": "Carnegie Mellon University School of Computer Science",
      "url": "https://huggingface.co/papers/2611.34941",
      "arxiv_url": "https://arxiv.org/abs/2611.34941",
      "title_ja": "動画なしで動画編集機能を向上・拡張する",
      "summary_ja": "静止画編集モデルを動画編集のガイド役として活用し、動画データなしで機能を転移。"
    },
    {
      "id": "2611.41909",
      "title": "Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation",
      "abstract": "Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible cross-event transitions and repetitive within-event behaviors, lacking explicit semantic reasoning and long-horizon planning. We introduce Semantic Forcing, a streaming framework that integrates high-level semantic evolution modeling into causal video synthesis. An autoregressive language model planner continuously predicts spatiotemporally aligned visual semantic tokens, with context-aware chain-of-thought reasoning to bridge incoming instructions with evolving visual context. In parallel, a causal diffusion transformer renderer synthesizes video chunks from streaming semantics, leveraging semantic-guided memory retrieval for long-range consistency. To support training, we construct EventVid, an event-centric dataset comprising 2.5M single-event and 245K multi-event videos with fine-grained annotations. Experiments demonstrate superior semantic coherence, instruction following, and visual quality over existing streaming approaches.",
      "upvotes": 45,
      "github_stars": 2,
      "github_repo": "https://github.com/KlingAIResearch/Semantic-Forcing",
      "project_page": "https://hjrphoebus.github.io/Semantic-Forcing/",
      "comments": 1,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2611.41909",
      "arxiv_url": "https://arxiv.org/abs/2611.41909",
      "title_ja": "Semantic Forcing: ストリーミング対話型ビデオ生成のための意味進化の展開",
      "summary_ja": "言語モデルが視覚意味トークンを予測し、指示に応じた一貫性のある動画を逐次生成。"
    },
    {
      "id": "2611.33144",
      "title": "PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents",
      "abstract": "Learning for dexterous manipulation is limited by the scarcity of high-quality demonstrations: retargeting from human video is imprecise, teleoperation gives no force feedback to the operator, and exoskeleton-based collection is hard to scale up. We present PyRUA-Dex, a framework that enables coding agents to develop dexterous manipulation through programmatic policy, without the need of demonstrations. The programmatic policy is developed in two stages: during exploration, multiple agents explore in parallel for task skills and ways to compose them, and a distilling agent condenses the successful attempts into a task library and one program. During refinement, this program is improved through randomized layouts for enhanced robustness and execution efficiency. In simulated environments, PyRUA-Dex achieves SOTA on Bench2Dex with a score of 72.9 and reaches 81.0% success on DexJoCo under full randomization, ahead of every trained policy on both benchmarks. In real world experiments on a bimanual platform with two 22-DoF hands, PyRUA-Dex learns to play piano, write calligraphy, and other tasks efficiently: learning a new piece from sheet music takes as little as 30 minutes. These results suggest that PyRUA-Dex is an effective framework for developing dexterous manipulation policies with coding agents in the absence of high quality dexterous manipulation demonstrations.",
      "upvotes": 44,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://vme0522.github.io/PyRUA-Dex/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2611.33144",
      "arxiv_url": "https://arxiv.org/abs/2611.33144",
      "title_ja": "PyRUA-Dex: コーディングエージェントによる器用な両手操作のプログラム政策学習",
      "summary_ja": "デモ動画不要で、エージェントの自律探索により複雑な操作コードを段階的に構築・最適化。"
    },
    {
      "id": "2611.28649",
      "title": "S-Mind: Internalizing Multi-View Geometry for Spatial Intelligence",
      "abstract": "Spatial intelligence, the ability to reason about 3D space from visual observations, becomes essential as multimodal large language models (MLLMs) move into the physical world. Beyond perceiving each view, it rests on two cornerstones of human cognition: fusing multiple views into one coherent 3D scene and mentally transforming that scene to new viewpoints as reasoning unfolds. Yet our spatial probes reveal that MLLMs largely lack both capabilities, even after spatial fine-tuning. We therefore present S-Mind, which internalizes multi-view geometry within the MLLM through a compact set of spatial tokens. It supervises these tokens to hold the fused 3D scene and re-emits them to re-express this scene from every viewpoint the reasoning adopts. Across four spatial benchmarks, S-Mind improves its Qwen3.5 backbones by up to 22.26 points and surpasses frontier general models such as GPT-6-Astra (+0.45), Kimi-K3.1-Pro (+1.97), and GLM-5.3-Flash (+7.80) in average accuracy. Moreover, the same probes confirm that it acquires both capabilities, reaching fusion and transformation accuracies of 65.11% and 82.17%, against at most 16.02% and 37.28% for the baselines. At inference, S-Mind also runs about 100x faster than a tool-based agent on the same backbone. Instilled through these spatial tokens during training, spatial capability becomes intrinsic to the backbone and persists even when the tokens are withheld, offering a promising path toward spatial intelligence in MLLMs.",
      "upvotes": 43,
      "github_stars": 14,
      "github_repo": "https://github.com/KANABOON1/S-Mind",
      "project_page": "https://kanaboon1.github.io/S-Mind/",
      "comments": 3,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2611.28649",
      "arxiv_url": "https://arxiv.org/abs/2611.28649",
      "title_ja": "S-Mind: 空間知能のための多視点幾何学の内在化",
      "summary_ja": "空間トークンを介して3Dシーンを内部に融合・保持し、自由な視点変換や推論を可能にする。"
    },
    {
      "id": "2611.34703",
      "title": "Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning",
      "abstract": "Mixed-task reinforcement learning (MixRL) directly trains a unified policy across domains to continually expand agent capabilities without training separate specialists or requiring an extra distillation stage. Despite its appeal, scaling MixRL poses significant challenges in achieving stable and efficient mixed-task learning, effectively allocating rollout compute, and supporting continual domain expansion. To address these challenges, we propose Maco-RL, an approach that effectively scales MixRL. Specifically, Maco-RL employs a quota-based scheduler for asynchronous rollouts across multiple task domains, thereby stabilizing training by balancing gradient contributions and mitigating off-policy effects. Along an orthogonal axis, Maco-RL further introduces Tri-Buffer Sampling (TBS) to allocate compute among samples with varying levels of mastery, promoting sustained frontier exploration while preserving acquired capabilities. Experiments on five benchmarks show Maco-RL raises Qwen3.5-27B's overall score from 43.6 to 54.2 and then to 60.1 with continual expansion, reaching the frontier held by Qwen3.8-27B, which is further pushed outward by +5.7. Maco-RL also outperforms single-task RL with less compute for policy updates. These results support MixRL as a practical and compute-efficient post-training approach with substantial potential to strengthen general agent capabilities.",
      "upvotes": 41,
      "github_stars": 14,
      "github_repo": "https://github.com/LiberCoders/Maco-RL",
      "project_page": "https://libercoders.github.io/Maco-RL/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2611.34703",
      "arxiv_url": "https://arxiv.org/abs/2611.34703",
      "title_ja": "Maco-RL: 混合タスク強化学習によるエージェント能力の拡張",
      "summary_ja": "複数ドメインを同時に学習する際の勾配バランスを最適化し、安定した能力拡張を実現。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "OmniVTA Gives Robots a 60 Hz Reflex to Feel and Fix Contact Errors",
      "summary": "A 21,879-trajectory visuo-tactile dataset and a slow-fast world model that lets a robot feel its way through wiping, peeling, and assembly Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/omnivta-gives-robots-a-60-hz-reflex-to-feel-and-fix-contact-errors?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T13:28:56+09:00",
      "title_ja": "OmniVTA：ロボットに60Hzの反射神経を与える視覚・触覚モデル",
      "summary_ja": "大規模な視覚・触覚データセットと世界モデルにより、ロボットが接触エラーを感じ取り、拭き取りや組み立てを修正可能にする。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Open-Source nvdriver Pushes NVIDIA's V100 Past 1 TB/s in Rust",
      "summary": "A clean-room Rust rewrite of NVIDIA's Linux kernel driver removes software locks on P2P, NVENC, vGPU, and unlocks V100 HBM2 clocks. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/open-source-nvdriver-pushes-nvidia-s-v100-past-1-tb-s-in-rust?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T12:28:21+09:00",
      "title_ja": "Rust製のオープンソースnvdriver、NVIDIA V100で1TB/s超を実現",
      "summary_ja": "Rustでの書き換えによりP2P等の制限を解除し、V100のHBM2クロックを解放して性能を最大限に引き出す。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Baidu's Unlimited SVG Turns Any Image Into Editable Vector Code",
      "summary": "Baidu open sourced a 0.5B active parameter multimodal model that converts complex images, CAD drawings, and blueprints into clean, editable SVG code. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/baidu-s-unlimited-svg-turns-any-image-into-editable-vector-code?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T11:43:44+09:00",
      "title_ja": "BaiduのUnlimited SVG：あらゆる画像を編集可能なベクターコードに変換",
      "summary_ja": "複雑な画像やCAD図面を、クリーンで編集可能なSVGコードへ変換する0.5Bパラメータのマルチモーダルモデルを公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "StepFun's Step 5 Beats Rivals on Price With 36% Cheaper AI Reasoning",
      "summary": "StepFun's 600B parameter MoE model scores 40 on the Intelligence Index while cutting cost per task 36% through dramatic token efficiency gains Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/stepfun-s-step-5-beats-rivals-on-price-with-36-cheaper-ai-reasoning?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T11:07:11+09:00",
      "title_ja": "StepFunのStep 5、推論コストを36%削減し競合を圧倒",
      "summary_ja": "600BパラメータのMoEモデルにより、高い知能スコアを維持しつつ、トークン効率の向上でタスクあたりのコストを大幅に削減。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Sakana AI Puts Fugu and Namazu Behind One Enterprise API",
      "summary": "Sakana AI opens an enterprise-grade, OpenAI-compatible API platform for its Fugu orchestrator and Japanese-tuned Namazu model, with Hitachi and Fujisoft as launch customers. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/sakana-ai-puts-fugu-and-namazu-behind-one-enterprise-api?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T11:05:58+09:00",
      "title_ja": "Sakana AI、FuguとNamazuを統合したエンタープライズAPIを提供開始",
      "summary_ja": "OpenAI互換のAPIを通じて、オーケストレーターFuguや日本語特化モデルNamazuを企業向けに提供。日立らが導入。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Max Planck's CFM Breaks Open CLIP's Black Box With Named Visual Concepts",
      "summary": "A new vision model from Max Planck researchers decomposes CLIP features into named, spatially localized concepts that explain classification, segmentation, and captioning decisions. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/max-planck-s-cfm-breaks-open-clip-s-black-box-with-named-visual-concepts?utm_source=rss&utm_medium=feed",
      "published": "2026-12-01T10:26:57+09:00",
      "title_ja": "Max PlanckのCFM、命名された視覚概念でCLIPのブラックボックスを解明",
      "summary_ja": "CLIPの機能を空間的に特定された命名概念に分解し、分類やセグメンテーションの判断理由を説明可能にする新視覚モデル。"
    },
    {
      "lab": "Hugging Face",
      "title": "State of Open Source on Hugging Face: Fall 2026",
      "summary": "",
      "url": "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
      "published": "2026-12-01T07:15:02+09:00",
      "title_ja": "Hugging Faceにおけるオープンソースの現状：2026年秋",
      "summary_ja": "Hugging Faceプラットフォーム上でのオープンソース開発の最新状況を報告。"
    },
    {
      "lab": "Google Research",
      "title": "Bringing climate risk into focus with GenFocal",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/",
      "published": "2026-12-01T04:25:53+09:00",
      "title_ja": "GenFocalで気候リスクに焦点を当てる",
      "summary_ja": "気候とサステナビリティの文脈において、GenFocalを用いて気候変動リスクを可視化する取り組み。"
    },
    {
      "lab": "Hugging Face",
      "title": "Introducing Olmicro: Small, efficient hybrid models built in the open",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/olmicro",
      "published": "2026-12-01T01:17:39+09:00",
      "title_ja": "Olmicroの紹介：オープンに構築された小型で効率的なハイブリッドモデル",
      "summary_ja": "オープンな環境で開発された、効率性を重視した小型のハイブリッドAIモデルの紹介。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Docling V2: Compact Vision-Language Models for End-to-End Document Conversion",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models",
      "published": "2026-12-01T00:10:01+09:00",
      "title_ja": "Granite Docling V2：文書変換のためのコンパクトな視覚言語モデル",
      "summary_ja": "エンドツーエンドのドキュメント変換を実現する、IBMのコンパクトな視覚言語モデルの最新版。"
    },
    {
      "lab": "Hugging Face",
      "title": "AutoFA: Towards Targeted AI Improvement",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/autofa",
      "published": "2026-11-30T22:56:10+09:00",
      "title_ja": "AutoFA：AIの的を絞った改善に向けて",
      "summary_ja": "AIモデルの特定の側面をターゲットにして性能を向上させるための新たなアプローチ。"
    },
    {
      "lab": "Hugging Face",
      "title": "Edge AI in wonderland",
      "summary": "",
      "url": "https://huggingface.co/blog/Arm/edge-ai-in-wonderland",
      "published": "2026-11-30T20:16:32+09:00",
      "title_ja": "不思議の国のエッジAI",
      "summary_ja": "エッジデバイス上でのAI活用に関する技術解説や展望。"
    },
    {
      "lab": "OpenAI",
      "title": "Netomi unlocks the agentic web for the enterprise",
      "summary": "Netomi’s Agentic Digital Experience Studio uses OpenAI’s frontier intelligence to shape a brand’s digital world as each customer explores it.",
      "url": "https://openai.com/business/customer-stories/netomi-2026",
      "published": "2026-11-30T17:00:00+09:00",
      "title_ja": "Netomi、企業向けのエージェンティック・ウェブを解放",
      "summary_ja": "OpenAIの知能を活用し、顧客の探索に合わせてブランドのデジタル体験をリアルタイムに形成するスタジオを提供。"
    },
    {
      "lab": "OpenAI",
      "title": "People must remain in control of the future",
      "summary": "OpenAI proposes a starting point for shared AI safety standards to help ensure people remain in control as AI becomes more capable.",
      "url": "https://openai.com/index/people-must-remain-in-control-of-the-future",
      "published": "2026-11-30T09:00:00+09:00",
      "title_ja": "人類が未来の主導権を握り続けるために",
      "summary_ja": "AIの能力向上に伴い、人間が制御を維持することを保証するための共通の安全基準の出発点をOpenAIが提案。"
    },
    {
      "lab": "OpenAI",
      "title": "Smart Biz iT builds a cyber coach for small businesses with dots",
      "summary": "Founder Shawn Thornton’s dot coordinates tasks and follow-ups and catches issues, helping his small team serve clients while developing SecuriNav.",
      "url": "https://openai.com/business/customer-stories/smart-biz-it-dots",
      "published": "2026-11-30T09:00:00+09:00",
      "title_ja": "Smart Biz iT、dotsで中小企業向けサイバーコーチを構築",
      "summary_ja": "AIエージェントのdotがタスク調整や問題検知を行い、小規模チームでのクライアント対応と開発の両立を支援。"
    },
    {
      "lab": "Hugging Face",
      "title": "Taking Trainium3 to the Track: Generating Videos with LTX-2.5",
      "summary": "",
      "url": "https://huggingface.co/blog/video-trainium3",
      "published": "2026-11-27T09:00:00+09:00",
      "title_ja": "Trainium3を実戦投入：LTX-2.5による動画生成",
      "summary_ja": "AWSのTrainium3チップを活用し、LTX-2.5モデルを用いた動画生成のパフォーマンスを実証。"
    },
    {
      "lab": "Google Research",
      "title": "Verifiable Social Reasoning for LLM Assistants",
      "summary": "Generative AI",
      "url": "https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/",
      "published": "2026-11-26T02:10:27+09:00",
      "title_ja": "LLMアシスタントのための検証可能な社会的推論",
      "summary_ja": "生成AIにおけるLLMアシスタントが、社会的な文脈で検証可能な推論を行うための技術的検討。"
    },
    {
      "lab": "Google DeepMind",
      "title": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
      "summary": "Mass Spec Skills empowers scientists using Google Antigravity to interpret tandem mass spectra.",
      "url": "https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/",
      "published": "2026-11-24T22:07:53+09:00",
      "title_ja": "スペクトルから構造へ：Google Antigravityによる分子特定",
      "summary_ja": "Mass Spec Skillsを用いて、タンデム質量分析スペクトルの解釈を支援し、科学者の分子構造特定を加速。"
    },
    {
      "lab": "OpenAI",
      "title": "GPT-6 models demonstrate intrinsic protein-design capabilities",
      "summary": "GPT-6 models design protein structures and sequences using reasoning and code. Lab tests found evidence of binding across five targets.",
      "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities",
      "published": "2026-11-24T22:00:00+09:00",
      "title_ja": "GPT-6モデルがタンパク質設計における固有の能力を実証",
      "summary_ja": "推論とコードを用いてタンパク質構造を設計。実験により5つの標的に対する結合の証拠が確認された。"
    },
    {
      "lab": "OpenAI",
      "title": "Searching for distant planets with Astra",
      "summary": "See how two amateur astronomers used Codex and Astra to find potential exoplanets in public data from NASA’s Kepler and TESS space telescopes.",
      "url": "https://openai.com/index/searching-for-distant-planets-with-astra",
      "published": "2026-11-24T20:00:00+09:00",
      "title_ja": "Astraによる遠方惑星の探索",
      "summary_ja": "アマチュア天文家がCodexとAstraを使用し、NASAの衛星データから太陽系外惑星の候補を発見。"
    },
    {
      "lab": "OpenAI",
      "title": "How Intentful uses dots to make more time for growth",
      "summary": "Marina Petrova’s dot Aria helps research websites and build proposals, while proactively flagging messages and resolving issues.",
      "url": "https://openai.com/business/customer-stories/intentful-dots",
      "published": "2026-11-24T09:00:00+09:00",
      "title_ja": "Intentfulがdotsを利用して成長時間を創出する方法",
      "summary_ja": "AIエージェントのAriaがWebリサーチや提案書作成を行い、メッセージのフラグ立てや問題解決を自律的に実行。"
    },
    {
      "lab": "Google Research",
      "title": "Supercharging transformer residual connections",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/supercharging-transformer-residual-connections/",
      "published": "2026-11-24T02:21:12+09:00",
      "title_ja": "Transformerの残差接続の強化",
      "summary_ja": "アルゴリズムと理論の観点から、Transformerアーキテクチャの残差接続をスーパーチャージする手法。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Finding faster quantum algorithms with agents and formal verification",
      "summary": "Using agent teams and formal verification to improve quantum algorithms for fusion and chemistry.",
      "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
      "published": "2026-11-24T01:59:40+09:00",
      "title_ja": "エージェントと形式検証による高速な量子アルゴリズムの発見",
      "summary_ja": "エージェントチームと形式検証を組み合わせ、核融合や化学分野向けの量子アルゴリズムを改善。"
    },
    {
      "lab": "Google Research",
      "title": "How Google Duplex evolved to also call businesses for you in Gemini",
      "summary": "Generative AI",
      "url": "https://research.google/blog/how-google-duplex-evolved-to-also-call-businesses-for-you-in-gemini/",
      "published": "2026-11-21T08:30:30+09:00",
      "title_ja": "GeminiにおけるGoogle Duplexの進化：店舗への電話代行",
      "summary_ja": "Duplex技術がGeminiに統合され、ユーザーに代わってビジネスへの電話問い合わせを行う機能の進化。"
    },
    {
      "lab": "Apple ML",
      "title": "Depth Pro 2: Sharp and Temporally Consistent Metric Monocular Depth",
      "summary": "We present Depth Pro 2, an approach to estimating dense metric depth for images and video at full resolution. By analyzing prior methods for monocular depth estimation, we find that they commonly trade off temporal consistency and boundary sharpness: multi-frame methods favor consistency, single-frame methods favor sharpness. To overcome this trade-off, we train a single, scalable network that processes both images and video and predicts depth maps at native resolution. Depth Pro 2 produces depth maps that are metrically accurate, sharp, and temporally consistent all at once, outperforming…",
      "url": "https://machinelearning.apple.com/research/depth-pro-2-monocular",
      "published": "2026-11-20T09:00:00+09:00",
      "title_ja": "Depth Pro 2：鮮明で時間的一貫性のある単眼深度推定",
      "summary_ja": "単一のネットワークで、画像と動画の両方から高精度かつ境界が鮮明で、ちらつきのない深度マップを生成可能。"
    },
    {
      "lab": "Google Research",
      "title": "A game you cannot win unless you have a quantum computer",
      "summary": "Quantum",
      "url": "https://research.google/blog/a-game-you-cannot-win-unless-you-have-a-quantum-computer/",
      "published": "2026-11-20T05:03:00+09:00",
      "title_ja": "量子コンピュータなしでは勝てないゲーム",
      "summary_ja": "量子コンピューティングの優位性を実証するための、量子的な性質を利用したゲームの紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Introducing Gemini 4 Neon",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-4-neon/",
      "published": "2026-11-19T06:35:43+09:00",
      "title_ja": "Gemini 4 Neonの紹介",
      "summary_ja": "Googleの最新AIモデルシリーズであるGemini 4 Neonの発表。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Genie 4 is now available",
      "summary": "",
      "url": "https://deepmind.google/blog/genie-4-is-now-available/",
      "published": "2026-11-19T03:13:42+09:00",
      "title_ja": "Genie 4が利用可能に",
      "summary_ja": "次世代モデルGenie 4の一般提供開始に関する通知。"
    },
    {
      "lab": "Apple ML",
      "title": "Split-and-Scale Latent 3D Representations",
      "summary": "Latent 3D representations have significantly expanded the capabilities of modern shape modeling, enabling compact encoding of 3D scenes and supporting powerful 3D generative models. Despite this progress, current representations struggle to capture the fine details of complex objects, fundamentally limited by the capacity of their latents. However, scaling latent capacity at training time is computationally expensive and often infeasible under memory limits, and naively increasing the number of latents at inference fails to make effective use of the added capacity. In this paper, we address…",
      "url": "https://machinelearning.apple.com/research/split-scale-latent-3d",
      "published": "2026-11-16T09:00:00+09:00",
      "title_ja": "Split-and-Scale：潜在3D表現の拡張",
      "summary_ja": "計算コストを抑えつつ、従来の限界を超えて複雑な3Dオブジェクトの微細なディテールを捉える新しい3D生成手法。"
    },
    {
      "lab": "Google Research",
      "title": "Advancing science & engineering with Antigravity’s /teamwork",
      "summary": "Education Innovation",
      "url": "https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/",
      "published": "2026-11-14T05:47:18+09:00",
      "title_ja": "Antigravityの/teamworkによる科学・工学の進歩",
      "summary_ja": "教育イノベーションの文脈で、Antigravityの共同作業機能を用いて科学や工学の発展を促進。"
    }
  ]
};
