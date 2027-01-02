window.papersData = {
  "updated_at": "2027-01-02 10:15 JST",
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
      "id": "2612.49340",
      "title": "Spatial-as-Refinement: Gated Graph Operators over Strong Temporal Predictors for Scalable Spatio-Temporal Forecasting",
      "url": "https://arxiv.org/abs/2612.49340",
      "pdf": "https://arxiv.org/pdf/2612.49340",
      "authors": [
        "Vinh Pham",
        "Jevon Twitty",
        "Shihao Yang",
        "Jiecheng Lu"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Published as a conference paper at ICLR 2027. 26 pages, 3 figures, 11 tables. Code: https://github.com/vpham47/GraFT",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "a single GraFT instantiation establishes new state-of-the-art performance",
      "signals": [],
      "headline": "グラフ構造を「残差的な洗練」として配置しノイズ耐性を高めた時空間予測モデルGraFT",
      "what": "空間的なグラフ演算子を、時間予測因子の後に配置するSpatial-as-refinement構造を持つモデルです。ゲート付きグラフブロックをゼロから初期化し、残差的な更新として適用することで、ノイズの多い隣接行列の影響を独立して制御できるように設計されています。",
      "enables": "交通、エネルギー、気象などの14のベンチマークにおいてSOTAの平均ランクを獲得しました。隣接行列にノイズが含まれる場合でも、学習されたゲートが自動的にグラフの影響を遮断し、性能の劣化を抑えることができます。",
      "why_it_matters": "従来の時空間予測モデルが抱えていた「グラフ構造のノイズが全層にわたって増幅される」という構造的脆弱性を、演算子の順序再編というシンプルな手法で解決しています。",
      "tags": [
        "時系列予測",
        "グラフニューラルネットワーク",
        "時空間データ"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.49440",
      "title": "GridPC: Scalable Predictive Coding via Multigrid Credit Assignment",
      "url": "https://arxiv.org/abs/2612.49440",
      "pdf": "https://arxiv.org/pdf/2612.49440",
      "authors": [
        "Muquan Yu",
        "Yizhou Yu"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "14 pages, 3 figures, 4 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "we propose GridPC, a multigrid framework for efficiently training deep networks",
      "signals": [],
      "headline": "マルチグリッドによるクレジット割り当てで、50層の深層学習にスケールしたPredictive Coding",
      "what": "誤差逆伝播法(BP)の代替となるPredictive Coding (PC) を深層ネットワークに適用するためのフレームワークGridPCです。ネットワークブロックをグリッドとして捉え、粗いグリッドでの解を細かいグリッドの初期値として使うマルチグリッド手法と、一次のクレジット転送により勾配情報の伝達を加速します。",
      "enables": "PCベースの手法として初めてImageNet-1K上の50層ネットワークの学習にスケールし、BPとの精度差を1ポイント以内に抑えることに成功しました。BPより最大3.9倍の訓練時間を要しますが、生物学的に妥当な局所学習ルールのスケーラビリティを証明しました。",
      "why_it_matters": "出力層の損失が1ステップにつき1層しか遡れないというPCの根本的な課題を克服し、従来浅いネットワークに限定されていたPCを実用的な深層モデルへ拡張しました。",
      "tags": [
        "深層学習アルゴリズム",
        "ニューラルネットワーク",
        "Predictive Coding"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.49871",
      "title": "DLeap: Scaling Parallel Speculative Decoding via Conditional Context Retrieval",
      "url": "https://arxiv.org/abs/2612.49871",
      "pdf": "https://arxiv.org/pdf/2612.49871",
      "authors": [
        "Hao-Cong Wu",
        "Yu-Yang Qian",
        "Song Yuan",
        "Kunling He",
        "Lanxiang Hu",
        "Changyi Wan"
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
      "star_quote": "DLeap outperforms prior parallel and built-in drafters",
      "signals": [],
      "headline": "条件付き文脈検索により並列投機的デコーディングの推論速度を最大7.44倍に加速するDLeap",
      "what": "投機的デコーディングにおける「並列性と因果関係のトレードオフ」を解決する手法です。ブロック並列で候補を出し、Conditional Refinement Layer (CRL) でキャッシュされた文脈から並列に再ランク付けを行うことで、高い並列性と強い因果的依存性を両立させます。",
      "enables": "Qwen3-8Bで平均5.04倍（最大7.44倍）、196Bパラメータの巨大モデルでも大幅な高速化を実現しました。特に高い並列実行環境において、従来の並列ドラフターよりも27%高い平均スピードアップを達成しています。",
      "why_it_matters": "自己回帰的な逐次処理による遅延と、独立予測によるアクセプタンス率低下の双方を克服し、大規模言語モデルの推論コストを大幅に削減する実用的な手法を提供しています。",
      "tags": [
        "LLM",
        "推論最適化",
        "投機的デコーディング"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50175",
      "title": "A Foundation Model for Two-Sample Testing",
      "url": "https://arxiv.org/abs/2612.50175",
      "pdf": "https://arxiv.org/pdf/2612.50175",
      "authors": [
        "Guojun Zhu",
        "Chaoqi Wu",
        "Mingshuo Liu",
        "Zexi Cai",
        "Doudou Zhou"
      ],
      "categories": [
        "stat.ME",
        "cs.LG",
        "stat.ML"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "35 pages, 6 figures, 3 tables. Project page: https://twins-test.github.io",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "After a rejection, it estimates the type of difference, the variables involved",
      "signals": [],
      "headline": "合成データによる事前学習で、未知の分布間差異を検出・説明する2標本検定モデルTWINS",
      "what": "2つのデータ群（標本）の分布が異なるかどうかを判定する検定用の基盤モデルです。多様な合成データセットを用いて、真のラベル分割とランダムな分割を識別するようにニューラルネットワークを訓練し、学習済みのモデルとして提供します。",
      "enables": "追加の学習なしで、未知のデータに対しても高い検出力を発揮し、平均的な検出力において既存の統計検定を上回りました。検定結果の棄却後には、どの変数がどの程度、どのように異なっているかを推定して提示することができます。",
      "why_it_matters": "従来の検定手法が抱えていた「比較項目の事前固定」や「学習によるサンプル消費」という制限を、合成データによる事前学習というアプローチで根本から解消しています。",
      "tags": [
        "統計学",
        "機械学習",
        "基盤モデル"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50620",
      "title": "SPECTRA: Symbolic Program Execution and Corner-Targeted Robust Analog Optimization",
      "url": "https://arxiv.org/abs/2612.50620",
      "pdf": "https://arxiv.org/pdf/2612.50620",
      "authors": [
        "Weiping Yan"
      ],
      "categories": [
        "cs.AR",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "24 pages, 5 figures. Code and benchmark suite: https://github.com/appleweiping/SPECTRA",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "SPECTRA achieves state-of-the-art 63.56% overall closure",
      "signals": [],
      "headline": "SPICEシミュレーション予算を抑えつつロバストなアナログ回路設計を実現するSPECTRA",
      "what": "プロセス、電圧、温度(PVT)の全コーナーで仕様を満たす回路を設計するための二段階最適化フレームワークです。LLMが幾何形状を直接推測する代わりにプログラムを生成し、少数のアクティブなコーナーでの検証と、エラー発生時の早期終了を組み合わせた「遅延コーナー交換」により効率化します。",
      "enables": "59の設計タスクにおいて、全45コーナーでの動作保証(PVT Closure)率51.43%を達成し、既存の外部最適化ツールを最大32.86ポイント上回りました。SPICEシミュレーションの回数を大幅に削減しつつ、ロバストな回路設計が可能です。",
      "why_it_matters": "アナログ回路設計において最もコストがかかるシミュレーションとPVTコーナー網羅の問題に対し、LLMによるコード生成とスマートな探索戦略を統合して実用的な解を示しています。",
      "tags": [
        "電子回路設計",
        "LLMエージェント",
        "最適化"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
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
      "id": "2612.49210",
      "title": "Ora: Real-Time, Long-Context Robot Intelligence",
      "url": "https://arxiv.org/abs/2612.49210",
      "pdf": "https://arxiv.org/pdf/2612.49210",
      "authors": [
        "Haoru Xue",
        "Tonghe Zhang",
        "Douglas Chen",
        "Wenli Xiao",
        "Chaoyi Pan",
        "Ziqi Pang"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Paper website: https://ora-omni.github.io",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Ora is the highest-scoring openweights robot model on RoboColosseum",
      "signals": [],
      "headline": "9BモデルOraが実現する、推論と行動を単一トークン流で生成するリアルタイム双腕ロボット制御",
      "what": "OraはQwen3.5-9BをベースとしたRealtime Omni Action Model (ROMA) で、テキスト、画像、動画を入力とし、自然言語の推論と離散的なロボットの行動トークンを単一の語彙で自己回帰的に生成します。13,500時間のデータを用いた学習やDr. GRPOによる強化学習により、追加の拡散ヘッド等を用いずに標準的なLLMインフラ上での統合を実現しています。",
      "enables": "実世界の双腕ロボットにおいて、未見の動画デモンストレーションへの追従や失敗からの回復が可能になりました。RoboDojo-RC Tier 1で53.5%のスコアを記録し、テストされた19システム中で最速となる32秒での完了を達成しています。",
      "why_it_matters": "従来のように視覚言語モデルに外部のアクションエキスパートを付加するのではなく、モデル内部で推論と行動を完全に統合したことで、リアルタイム性と長期コンテキスト理解を両立させています。",
      "tags": [
        "ロボティクス",
        "マルチモーダルLLM",
        "強化学習"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50198",
      "title": "Superhuman AI for real-world multiplayer poker",
      "url": "https://arxiv.org/abs/2612.50198",
      "pdf": "https://arxiv.org/pdf/2612.50198",
      "authors": [
        "Boning Li",
        "Longbo Huang"
      ],
      "categories": [
        "cs.AI",
        "cs.LG",
        "cs.MA"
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
      "star_quote": "first artificial intelligence to beat top professionals at multiplayer poker",
      "signals": [],
      "headline": "変動するスタックとルール下でプロに勝利する、マルチプレイヤー・ポーカーAI「AlphaBelief」",
      "what": "不完全情報ゲームであるマルチプレイヤー・ポーカーにおいて、変動するスタックサイズやルールにリアルタイムで対応するAIです。人間の対局データを使わず自己対局のみで学習された単一のモデルを用い、テーブル上ですべての決定をリアルタイムに計算します。",
      "enables": "トップ100位以内のプロ2名に対し、5つのAIコピーが対戦し、1ハンドあたり平均97ミリビッグブラインドという大差で勝利しました。固定設定ではない実環境に近い条件下でプロを圧倒する性能を示しています。",
      "why_it_matters": "従来のポーカーAIが固定された設定に依存していたのに対し、単一の自己学習モデルとリアルタイム探索だけで、多様なルール設定に対応可能な汎用的な強さを実現した点が画期的です。",
      "tags": [
        "ゲームAI",
        "強強化学習",
        "多人数ゲーム"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50274",
      "title": "TwinRecon: Unposed Generative Reconstruction via Coupled Shape-Pointmap Diffusion",
      "url": "https://arxiv.org/abs/2612.50274",
      "pdf": "https://arxiv.org/pdf/2612.50274",
      "authors": [
        "Jinjian Zhao",
        "Jiahao Chang",
        "Yushuang Wu",
        "Xianzu Wu",
        "Yan-Pei Cao",
        "Zi-Xin Zou"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [
        "SIGGRAPH"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "SIGGRAPH Asia 2026 Conference Papers. Project page at https://jinjianzhao.github.io/TwinRecon/",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "TwinRecon establishes a new state-of-the-art in both geometric fidelity and pose",
      "signals": [],
      "headline": "3D形状と画素対応ポイントマップの同時拡散による、カメラ姿勢不要の3D再構成TwinRecon",
      "what": "ポーズ情報のない複数視点画像から3D再構成を行うフレームワークです。3D幾何形状と、画素に整列した2D-3D対応ポイントマップを、共有の自己アテンションを持つDual-branch Diffusion Transformerを用いて同時に生成・洗練させます。",
      "enables": "OmniObject3D等のデータセットで、幾何学的な忠実度とカメラ姿勢推定精度の両面でSOTAを達成しました。生成されたポイントマップにより、テクスチャの焼き込みやシーン構成などの下流タスクも容易になります。",
      "why_it_matters": "従来の手法がポーズ推定と形状生成を切り離していたために生じていた座標の不整合を、共通空間での「同期的な進化」として定式化することで解決しています。",
      "tags": [
        "3D再構成",
        "拡散モデル",
        "コンピュータビジョン"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50359",
      "title": "A Structure-Aware Pre-trained Language Model Can Improve RNA Secondary Structure Prediction",
      "url": "https://arxiv.org/abs/2612.50359",
      "pdf": "https://arxiv.org/pdf/2612.50359",
      "authors": [
        "Hao Wu",
        "Hongtai Jing",
        "Tao Shen",
        "Sheng Xu",
        "Yu Cheng",
        "Siqi Sun"
      ],
      "categories": [
        "cs.LG",
        "q-bio.BM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 6 figures, 5 tables. Code available at https://github.com/ASIWU/SSR-LM",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SSR-LM achieves state-of-the-art performance, attaining an F1 score of 0.754",
      "signals": [],
      "headline": "構造情報を明示的に組み込んだRNA言語モデルSSR-LMによる、高精度な二次構造予測",
      "what": "11億のRNA配列で事前学習された650Mパラメータの言語モデルです。Secondary Structure-Aware Span Masking (SSM) という新しい学習タスクを通じて、事前学習段階でRNAの構造モチーフ情報をモデルに明示的に統合しています。",
      "enables": "新たに構築された大規模PDBデータセットで0.754、CASP16のブラインドテストで0.635というF1スコアを記録し、SOTAを達成しました。従来のモデルよりも複雑なRNA構造を正確に捉えることが可能です。",
      "why_it_matters": "単なる配列の並びだけでなく、RNAの機能に直結する「構造」のパターンを事前学習の目的関数に組み込むことで、生物学的な妥当性と予測精度の両立に成功しています。",
      "tags": [
        "バイオインフォマティクス",
        "LLM",
        "RNA構造予測"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.51139",
      "title": "LEGO SAM: Segment Any LEGO Model through Chain of Disassembly",
      "url": "https://arxiv.org/abs/2612.51139",
      "pdf": "https://arxiv.org/pdf/2612.51139",
      "authors": [
        "Jiahao Ge",
        "Hanyou Zheng",
        "Runsong Zhu",
        "Hao Xu",
        "Chi-Wing Fu"
      ],
      "categories": [
        "cs.CV",
        "cs.GR"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at ICLR 2027. 16 pages, 7 figures, 3 tables. Jiahao Ge and Hanyou Zheng contributed equally",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "LEGO SAM, the first 3D segmentation framework for partitioning LEGO models",
      "signals": [],
      "headline": "「解体の連鎖」アプローチによりLEGOモデルを原子レベルの部品単位でセグメンテーション",
      "what": "LEGOモデルを意味のある部品単位に分割する3Dセグメンテーションフレームワークです。2DマルチモーダルLLMの視覚情報と3D構造の事前知識を組み合わせ、一貫性のある部品を順次取り除いていくChain-of-Disassembly (CoD) 手法により、複雑な構造を解析します。",
      "enables": "既存の最強のベースラインを31.18%上回る精度を達成しました。また、186万個の原子単位アノテーションを含むデータセットを構築し、高速な推論が可能なLEGO SAM Flashの開発を可能にしました。",
      "why_it_matters": "レンガレベルの曖昧さを排除し、原子単位での分解プロセスを模倣することで、組み立て説明書の生成や部品検索など、高度なCAD・製造タスクへの応用を切り拓いています。",
      "tags": [
        "3Dコンピュータビジョン",
        "セグメンテーション",
        "ロボティクス"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.49485",
      "title": "Regret-Minimax Clipping under Unknown Gradient Noise",
      "url": "https://arxiv.org/abs/2612.49485",
      "pdf": "https://arxiv.org/pdf/2612.49485",
      "authors": [
        "Elioth Sanabria"
      ],
      "categories": [
        "math.OC",
        "cs.LG",
        "stat.ML"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "24 pages, 3 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Rhea reaches 1.2030 at 1B tokens versus 1.2077 for Muon and 1.2450 for AdamW",
      "signals": [],
      "headline": "ノイズスケール不明下での最適クリッピング理論と、それに基づくRhea最適化アルゴリズム",
      "what": "勾配ノイズのスケールが未知の場合に、どのように観測値を制限されたステップに変換すべきかを検討した後悔最小化(Regret-minimax)理論の研究です。この理論をスペクトル制約に拡張し、行単位のRMSプリコンディショニングを用いた最適化手法Rheaを提案しています。",
      "enables": "100MパラメータのTinyStoriesを用いた学習において、10億トークン時点でAdamW (1.2450) やMuon (1.2077) よりも低い損失 (1.2030) を達成しました。特にハイパーパラメータの調整が困難な状況での安定性と効率が向上します。",
      "why_it_matters": "従来の最適化手法が経験的に設定していたクリッピングや正規化の基準に対し、数学的な裏付けを与え、より効率的でロバストな学習を可能にする理論的枠組みを提示しています。",
      "tags": [
        "最適化アルゴリズム",
        "深層学習理論",
        "LLM"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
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
      "id": "2612.49219",
      "title": "XLoom: Weaving One Shared Transformer Through Encoder and Decoder for 0.1M-Parameter Crack Segmentation",
      "url": "https://arxiv.org/abs/2612.49219",
      "pdf": "https://arxiv.org/pdf/2612.49219",
      "authors": [
        "Xin Xing",
        "Zhexiao Xiong",
        "Peng Jiang",
        "Jong-Hoon Youn",
        "Xiaomin Lin",
        "Nathan Jacobs"
      ],
      "categories": [
        "cs.CV",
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
      "star_quote": "achieves new state-of-the-art results on Crack500 (79.75% mIoU) and CrackMap",
      "signals": [],
      "headline": "0.1Mパラメータの極小モデルXLoomによる効率的なコンクリートひび割れセグメンテーション",
      "what": "XLoomは、エンコーダーとデコーダーで単一のTransformerブロックを共有することでパラメータ数を53.6%削減した、超軽量なひび割れセグメンテーションモデルです。入力サイズに依存しない固定トークングリッドと、パラメータ効率の高いRouted Multi-head Subspace Attention (RMSA) を採用しています。",
      "enables": "わずか約0.1Mのパラメータ数で、Crack500データセットにおいて79.75% mIoU、CrackMapで83.05% mIoUというSOTAを達成しました。計算リソースが極めて限定的なエッジデバイスでの構造物検査が可能になります。",
      "why_it_matters": "Mamba等の最新手法でも数百万パラメータを要する中、Transformerの徹底的なパラメータ共有により、精度を維持したまま桁違いの軽量化に成功した点に意義があります。",
      "tags": [
        "コンピュータビジョン",
        "セグメンテーション",
        "エッジAI"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.49816",
      "title": "SurgTree: Instrument-Part Trees for Stereo-Temporal Surgical Instrument Segmentation",
      "url": "https://arxiv.org/abs/2612.49816",
      "pdf": "https://arxiv.org/pdf/2612.49816",
      "authors": [
        "Yahui Zhou",
        "Xinning Yao",
        "Tianhang Liu",
        "Yanfei An",
        "Jingjing Wang",
        "Haozhe Cui"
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
      "star_quote": "SurgTree achieves the highest ChIoU and mcIoU among the compared methods",
      "signals": [],
      "headline": "器具とパーツの木構造表現により、ステレオ・時系列での手術器具セグメンテーション精度を向上",
      "what": "手術用器具を「器具とパーツ（手首、クランプ等）の木構造（SurgTree）」としてモデル化するステレオ視覚フレームワークです。各ビューや時間軸を跨いで器具の証拠を森林(Evidence Forest)として集約し、信頼度重み付きアテンションを用いて認識と位置特定を行います。",
      "enables": "EndoVis 2018等のベンチマークで最高スコアのChIoUおよびmcIoUを達成しました。特に、一部が隠れたり形状が類似していたりする器具の識別性能が大きく向上しています。",
      "why_it_matters": "単一フレームのパーツ認識や器具レベルの追跡では不十分だった「どのパーツがどの器具に属するか」という因果関係を明示的に扱うことで、複雑な手術動画像解析を改善しています。",
      "tags": [
        "医療AI",
        "セグメンテーション",
        "コンピュータビジョン"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.50890",
      "title": "CAPRE: Counterfactual-Augmented Path-Based Reasoning for Extrapolative Link Prediction on Temporal Knowledge Graphs",
      "url": "https://arxiv.org/abs/2612.50890",
      "pdf": "https://arxiv.org/pdf/2612.50890",
      "authors": [
        "Dang Huynh",
        "Minh Khau",
        "Thanh Le",
        "Bac Le"
      ],
      "categories": [
        "cs.AI",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "8 pages, 3 figures. Published at ICAART 2026",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "CAPRE surpasses state-of-the-art methods by over 10% in MRR and Hits@1",
      "signals": [],
      "headline": "反事実的な負例を用いた経路探索により、時系列知識グラフの未来予測精度を向上させるCAPRE",
      "what": "時系列知識グラフ(TKG)におけるリンク予測のための、経路ベースの推論フレームワークです。正解に近いが誤りである「反事実的な負例」をサンプリングして学習に用いることで、複雑な隣接関係の中でも正解経路を正しく識別できるようにスコアリングネットワークを強化します。",
      "enables": "GDELTおよびICEWSデータセットにおいて、主要指標であるMRRおよびHits@1で既存手法を10%以上上回りました。特に、訓練データの期間を超えた未来の時間ステップに対する予測性能（外挿能力）が従来手法より大幅に向上しています。",
      "why_it_matters": "従来の履歴ベース手法が苦手としていた遠い未来の予測や、強化学習ベース手法のグラフ探索における過密な隣接ノイズの問題を、反事実学習によって解決しています。",
      "tags": [
        "知識グラフ",
        "リンク予測",
        "時系列データ"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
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
      "id": "2612.51192",
      "title": "DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models",
      "url": "https://arxiv.org/abs/2612.51192",
      "pdf": "https://arxiv.org/pdf/2612.51192",
      "authors": [
        "Junyu Zhang",
        "Mingtong Zhang",
        "Runpei Dong",
        "Xialin He",
        "Edison Zhu",
        "Yuchen Zhou"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages, 11 figures. Project page: https://projects.thelabone.org/dreamone/",
      "hf_upvotes": 33,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲33"
      ],
      "headline": "動画のみの「夢」を通じて、追加の行動データなしでロボットの行動予測を自己改善するDreamOne",
      "what": "世界・行動モデル(WAM)が生成した未来の動画を、自身で評価・選択して自己学習に利用するテスト時自己改善フレームワークです。未見のタスクに対し成功動画を生成（Dreaming）し、それを報酬として学習データに組み込むことで、物理的な試行錯誤や人間のデモなしで性能を高めます。",
      "enables": "Frankaマニピュレータによる実世界検証において、未見のタスクに対する汎用性が大幅に向上しました。動画のみを用いた学習でもスケーリング則が確認されており、ラベルなしデータからの効率的な適応が可能です。",
      "why_it_matters": "行動ラベルの取得が困難なロボティクスにおいて、生成動画という視覚的フィードバックを擬似的な教師データとして活用する、新しい自己進化のパラダイムを提案しています。",
      "tags": [
        "ロボティクス",
        "動画生成",
        "自己改善学習"
      ],
      "fetched_at": "2027-01-02T10:15:19.259407+09:00"
    },
    {
      "id": "2612.48994",
      "title": "Omni Agents' Last Exam",
      "url": "https://arxiv.org/abs/2612.48994",
      "pdf": "https://arxiv.org/pdf/2612.48994",
      "authors": [
        "Jiahao Wang",
        "Yize Zhang",
        "Yukai Huang",
        "Tong Wu",
        "Qize Yang",
        "Jiafu Tang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "38 pages, 8 figures, 14 tables. Project page: https://nju-link.github.io/OmniALE ; Code: https://github.com/NJU-LINK/OmniALE",
      "hf_upvotes": 93,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲93"
      ],
      "headline": "プロ仕様の音響・映像制作ワークフローを評価するOmniALEベンチマーク",
      "what": "音声と映像の両方が不可欠な8領域、88個の長期タスクからなるプロフェッショナルなAV制作ベンチマークです。エージェントはGPU環境、制作ソフトウェア、24の専門モデルを利用でき、成果物は整合性チェックやマルチモーダルジャッジによって厳格に評価されます。",
      "enables": "現在の最先端エージェント（Claude Opus等）でも平均スコアが62.34にとどまることが示され、特に納品物の欠如や検証ゲートでの失敗が主な課題であることが浮き彫りになりました。",
      "why_it_matters": "単なるQ&Aや単発の編集ではなく、実務レベルの相互依存的な意思決定と制作基準が要求される、次世代のマルチモーダルエージェントの限界を測る指標を提供します。",
      "tags": [
        "ベンチマーク",
        "マルチモーダルエージェント",
        "音声映像処理"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47620",
      "title": "Learning the dynamics of clinical trajectories during hospitalization",
      "url": "https://arxiv.org/abs/2612.47620",
      "pdf": "https://arxiv.org/pdf/2612.47620",
      "authors": [
        "The LYNIC Project Team"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "50 pages",
      "hf_upvotes": 65,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲65"
      ],
      "headline": "5億件のイベントから入院患者の臨床軌跡を学習する医療世界モデルLYNIC",
      "what": "200万件以上の入院記録から、5万以上の標準化された臨床概念（診断、検査、投薬等）とテキスト情報を統合的に学習したモデルです。自己教師あり学習により、次の臨床イベントのタイミングと表現（埋め込み）を予測することで、患者の動的な状態を表現します。",
      "enables": "606の臨床予測・検索タスクにおいて高い汎用性を示し、患者のフェノタイピング、リスク評価、さらには自由記述に基づく類似症例の検索エンジンとしての活用が可能です。",
      "why_it_matters": "不規則で多様な時系列データから統一された患者表現を構築することで、特定のタスクに依存しない医療AIの基盤モデルとしての役割を果たします。",
      "tags": [
        "ヘルスケアAI",
        "世界モデル",
        "時系列データ"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48821",
      "title": "SkyCUA: Towards Real-Time Computer-Use Agents",
      "url": "https://arxiv.org/abs/2612.48821",
      "pdf": "https://arxiv.org/pdf/2612.48821",
      "authors": [
        "Yuhan Guo",
        "Pengfei Wang",
        "Qiankun Shi",
        "Feng Ji",
        "Wang Qi",
        "Yidong He"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://accio-org.github.io/SkyCUA ; Code: https://github.com/Accio-org/SkyCUA ; Models: https://huggingface.co/collections/Accio-Lab/skycua",
      "hf_upvotes": 48,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲48"
      ],
      "headline": "思考プロセスの蒸留により推論と実行を高速化したリアルタイムPC操作エージェント",
      "what": "直接的なアクション予測を学習しつつ、必要に応じて明示的な推論を行う二段階の高速フレームワークです。教師モデルの思考状態をアクションスロットに蒸留する手法と、困難なステップのみ低速な推論モデルに回すハイブリッドな制御を導入しています。",
      "enables": "デスクトップやウェブ、モバイル操作において応答時間を大幅に短縮し、リアルタイム性が求められるゲームやリアクティブなタスクでの性能を向上させました。",
      "why_it_matters": "クリックのたびに長い推論（思考ログ）を生成することによる遅延を解消し、ユーザー体験を損なわないリアルタイムな操作エージェントの実現に寄与します。",
      "tags": [
        "AIエージェント",
        "コンピュータ操作",
        "知識蒸留"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48633",
      "title": "Youtu-VL-GUI: A Compact GUI-Only Agent Toward High-Performance Computer Use",
      "url": "https://arxiv.org/abs/2612.48633",
      "pdf": "https://arxiv.org/pdf/2612.48633",
      "authors": [
        "Zhixiang Wei",
        "Yongxiang Hua",
        "Yunhang Shen",
        "Zhangquan Chen",
        "Mingkong Tang",
        "Haodong Lin"
      ],
      "categories": [
        "cs.LG",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 43,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲43"
      ],
      "headline": "スクリーン情報のみで主要OSを高度に制御するコンパクトなGUIエージェント",
      "what": "macOS、Windows、Ubuntuをスクリーンショットとマウス・キーボード操作のみで制御するGUI特化型エージェントです。検証済みのデモンストレーションからの教師あり微調と、プレフィックスツリーによる報酬割り当てを用いた強化学習（RL）を組み合わせて訓練されています。",
      "enables": "MacArenaで89.6%、OSWorld2.1 (Ubuntu) で56.1%の成功率を記録し、オープンソースモデルの中では桁違いに巨大なモデルに匹敵する性能を、少数のパラメータで達成しました。",
      "why_it_matters": "APIやCLIに依存せず、人間と同じGUIインターフェースのみを通じて複雑なOS操作を完遂できることを、効率的なモデル構成で証明しています。",
      "tags": [
        "GUIエージェント",
        "OSオートメーション",
        "強化学習"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47836",
      "title": "SpatialStream: Internal Structure-Guided Adaptive Spatial Injection for Vision-Language Models",
      "url": "https://arxiv.org/abs/2612.47836",
      "pdf": "https://arxiv.org/pdf/2612.47836",
      "authors": [
        "Wanying Wang",
        "Zeyu Ma",
        "Yangchun Zhang",
        "Mingang Chen",
        "Yaxin Peng"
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
      "comment": "AAAI 2027 Oral",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "VLM内部の空間処理不足領域を特定し3D表現を注入するSpatialStream",
      "what": "VLMの内部構造を分析し、空間推論に不可欠だが不安定な領域（空間欠損領域）を勾配ベースの指標で特定するフレームワークです。3D基盤モデルから抽出した幾何学的なマルチレベル表現を、特定された欠損領域に適合的に注入して内部パスを構築します。",
      "enables": "一般的なマルチモーダル性能を維持したまま、VLMの空間推論能力を大幅に向上させることに成功しました。",
      "why_it_matters": "外部からの単純な情報融合ではなく、VLMの内部構造に基づいて「どこに」「何を」注入すべきかを決定することで、より効率的で安定した空間処理を実現しています。",
      "tags": [
        "VLM",
        "空間推論",
        "3D表現"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.47852",
      "title": "Attention Harness: An Intrinsic Dashboard for Monitoring Visual Reasoning",
      "url": "https://arxiv.org/abs/2612.47852",
      "pdf": "https://arxiv.org/pdf/2612.47852",
      "authors": [
        "Jianmin Chen",
        "Jiaqi Tang",
        "Wei Wei",
        "Yuyang Xia",
        "Ruizheng Wu",
        "Pengguang Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "Accepted to AAAI 2027 (Oral)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "推論中の視覚的な整合性を監視・介入するAttention Harness",
      "what": "マルチモーダルモデルの推論中に内部のアテンション信号を監視し、視覚的なチェックが必要なタイミングを判断して介入するトレーニングフリーなフレームワークです。生成されたテキストに偏りすぎないよう、現在の文脈に合わせて特定の画像領域への注目を促します。",
      "enables": "Qwen3-VL-4Bなどのモデルにおいて、サンプリングベースの既存手法よりも優れた精度とレイテンシのトレードオフを達成し、数学的・視覚的な推論ベンチマークで一貫した改善を示しました。",
      "why_it_matters": "モデルを再学習することなく、推論時のみの制御によって「もっともらしいが画像に基づかない結論」が出るのを防ぐことができます。",
      "tags": [
        "マルチモーダル推論",
        "アテンション",
        "信頼性"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.48295",
      "title": "Per-Relation Reliability of LLM-Based Knowledge Graph Extraction: A Verification-First Study on Scientific Abstracts",
      "url": "https://arxiv.org/abs/2612.48295",
      "pdf": "https://arxiv.org/pdf/2612.48295",
      "authors": [
        "Shandong He",
        "Kenji Ono"
      ],
      "categories": [
        "cs.AI",
        "cs.CL"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "5 pages, 3 tables. Accepted as a short paper at WANC, held with CANDAR 2026 (WANC Best Paper Award). Data and code: https://github.com/lorendw7/not-all-relations-are-equally-reliable",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "学術論文抽出における関係タイプ別の信頼度分析と人間によるレビューの優先順位付け",
      "what": "LLMを用いた知識グラフ（KG）抽出において、抽出された関係性の信頼度をタイプ別に検証した調査研究です。arXivの抄録から6つの関係タイプを抽出し、人間によるアノテーションと比較して精度（0.45〜0.75）のばらつきを定量化しています。",
      "enables": "低信頼な3つの関係タイプに集中して人間がレビューすることで、全件チェックの半分の手間でエラーの62%をカバーできることが示され、査読の効率化が可能になります。",
      "why_it_matters": "LLMによるKG抽出が一律に信頼できるわけではないことを示し、特に実体は正しいが関係が誤っているケースが多いという具体的課題を明らかにしています。",
      "tags": [
        "LLM評価",
        "知識グラフ",
        "情報抽出"
      ],
      "fetched_at": "2027-01-01T10:27:06.656143+09:00"
    },
    {
      "id": "2612.45408",
      "title": "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction",
      "url": "https://arxiv.org/abs/2612.45408",
      "pdf": "https://arxiv.org/pdf/2612.45408",
      "authors": [
        "Dianyi Wang",
        "Leheyi De",
        "Shu Yao",
        "Wenhan Wang",
        "Wenhao Fan",
        "Xiangzhao Hao"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 171,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲171"
      ],
      "headline": "エージェント駆動型でリアルタイムな全方位対話を実現する世界モデル「GWM-Elysium-v1」",
      "what": "高レベルな計画を行うOmni Plannerと、リアルタイムで視聴覚生成を行うOmni Streaming Rendererを統合した世界モデルです。状態を持つマルチモーダル参照シーケンスを用いて、対話を通じて一貫した世界状態を維持します。",
      "enables": "RefVIE-Benchなどの複数のベンチマークでトップを記録し、複数ターンの対話におけるセームブレイク（つなぎ目の不自然さ）を17.5%から0.6%に劇的に改善しました。",
      "why_it_matters": "オフラインの生成ではなく、リアルタイムの対話や空間探索が可能なインタラクティブな世界モデルの基盤となり得ます。",
      "tags": [
        "世界モデル",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45409",
      "title": "YiMu: Direct Your Avatar in Real Time with Versatile Control",
      "url": "https://arxiv.org/abs/2612.45409",
      "pdf": "https://arxiv.org/pdf/2612.45409",
      "authors": [
        "Yanghao Wang",
        "Hongrui Wang",
        "Dong Liang",
        "Yiling Kuang",
        "Bowen Dong",
        "Rongjin Guo"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.HC",
        "cs.MM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "22 pages, 16 figures",
      "hf_upvotes": 90,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲90"
      ],
      "headline": "テキスト指示でアバターをリアルタイム操作する動画生成モデル「YiMu」",
      "what": "画像、音声、テキスト指示を入力として、同期された音声と動画をリアルタイムで生成するアバター生成モデルです。双方向のバックボーンを因果的な自己回帰生成に適応させ、誤差蓄積を防ぐための蒸留手法を導入しています。",
      "enables": "768p・24fpsの動画ストリーミングを実現し、最初のフレームまでの時間（TTFT）を900msに抑えつつ、アバターの動きや物体とのインタラクションを制御可能です。",
      "why_it_matters": "デジタルアシスタントや映画制作など、低遅延で指示に従う高度な動画生成を実用的な速度で提供します。",
      "tags": [
        "動画生成",
        "リアルタイム"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    },
    {
      "id": "2612.45443",
      "title": "HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors",
      "url": "https://arxiv.org/abs/2612.45443",
      "pdf": "https://arxiv.org/pdf/2612.45443",
      "authors": [
        "Zimu Zhang",
        "Chenghong Li",
        "Ziming Quan",
        "Lingwei Dang",
        "Wei Min",
        "Yebin Liu"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://handcrafter-project.github.io/",
      "hf_upvotes": 34,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲34"
      ],
      "headline": "単眼動画から多視点を合成し3Dの手の動きを復元する「HandCrafter」",
      "what": "単一の視点の動画から、ビデオ拡散モデルを用いて別視点の映像を合成し、遮蔽に強い3Dの手のモーション復元を行うフレームワークです。2D関節のアンカーを使用することで、検出やクロップなしでMANOパラメータを直接デコードします。",
      "enables": "手が物体に隠れるような厳しい条件下でも、従来の単眼復元手法を上回る精度で手の3D形状と動きを再現し、野外の多様なシーンにも適応可能です。",
      "why_it_matters": "多視点データが不足している手と物体の相互作用シーンに対し、拡散モデルの幾何学的事前知識を活用することで、単眼カメラからの高精度な解析を可能にしました。",
      "tags": [
        "3D復元",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-31T10:07:00.637584+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.45408",
      "title": "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction",
      "abstract": "Real-time interactive world modeling requires reasoning about how the world evolves and rendering these changes with rich audiovisual detail while maintaining consistency across interactions. Bridging this gap between intelligent planning and continuous generation remains a central challenge, as conventional generative models are primarily designed for offline synthesis. To address this challenge, we present GWM-Elysium-v1, an Agent-Driven Real-Time Omni Streaming Interactive World Model that unifies agent-based planning with real-time audiovisual generation. At its core, we co-design the Omni Planner and Omni Streaming Renderer around a stateful multimodal reference sequence, a unified control protocol that connects high-level intentions with fine-grained generation while preserving persistent world state across interactions. To make this capability practical for real-time interaction, we transform a bidirectional base model into a few-step, controllable causal omni-streaming renderer shared across seven tasks. Furthermore, to ensure coherent and responsive interactions, we introduce segment-aligned scoring with pre-switch frame context, reducing the seam break rate from 17.5% to 0.6% across 238 multi-turn sessions, and integrate real-time serving and spatial rendering for geometrically consistent spatial streaming interactions. GWM-Elysium-v1 outperforms its bidirectional base model across all five benchmarks, surpasses specialist editors and renderers, and achieves the top ranking on RefVIE-Bench, WorldDraft, and the generalization split of SolarRenderer-Bench, ahead of leading commercial models. These results demonstrate the potential of agent-driven omni-streaming generation as a unified foundation for interactive world modeling, opening up new possibilities for live creation, conversational avatars, spatial exploration, embodied play, and immersive interactive experiences.",
      "upvotes": 342,
      "github_stars": 95,
      "github_repo": "https://github.com/OpenGWM/GWM-Elysium",
      "project_page": "https://opengwm.github.io/GWM-Elysium-v1",
      "comments": 2,
      "org": "OpenGWM",
      "url": "https://huggingface.co/papers/2612.45408",
      "arxiv_url": "https://arxiv.org/abs/2612.45408",
      "title_ja": "GWM-Elysium-v1: リアルタイム・オムニ・ストリーミング・インタラクションに向けたエージェント駆動型世界モデル",
      "summary_ja": "エージェントによる計画と視聴覚生成を統合し、一貫性のあるリアルタイムな双方向のやり取りを可能にする世界モデル。"
    },
    {
      "id": "2612.47164",
      "title": "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations",
      "abstract": "Frontier vision-language models (VLMs) can control robots through their native text interface even on tasks that require memory and reasoning. On RoboMME, zero-shot success reaches 92.1% for GPT-6 Astra but only 2.6-18.5% for the three open-weight robot control VLMs we evaluate. We introduce WoRV-0, a compact 9B VLM trained in simulation to remember, reason and act. It remembers evidence that is no longer visible, infers rules from the outcomes of its actions and controls the robot through Adaptive Keypose, a text-based action representation that specifies how to move and when to request feedback. Our data engine provides supervision for all three abilities by recording what an expert observes, remembers and decides throughout each demonstration. After just 401 H200 GPU-hours of supervised robot training on 26K simulated demonstrations, a single checkpoint achieves 93.1% success on RoboMME, scores 33.8 on the Mind2Act World Clean validation split and reaches 71.5% success on LIBERO-PRO. WoRV-0 uses about 1/82 of the robot training GPU-hours and 1/84 of the model time per LIBERO-PRO episode reported for PEAR. Our model weights, code, and data are available at https://worv-ai.github.io/worv-0",
      "upvotes": 119,
      "github_stars": 11,
      "github_repo": "https://github.com/worv-ai/WoRV-0",
      "project_page": "https://worv-ai.github.io/worv-0/",
      "comments": 3,
      "org": "worv-ai",
      "url": "https://huggingface.co/papers/2612.47164",
      "arxiv_url": "https://arxiv.org/abs/2612.47164",
      "title_ja": "WoRV-0: シミュレーション・デモンストレーションからの記憶と推論を備えたネイティブ・ロボット制御",
      "summary_ja": "記憶と推論が必要なタスクを、テキストベースのアクション表現を用いてシミュレーション上で学習し、高い成功率を実現する9B VLM。"
    },
    {
      "id": "2612.45409",
      "title": "YiMu: Direct Your Avatar in Real Time with Versatile Control",
      "abstract": "Interactive video generation requires models to respond to a sequence of control signals while maintaining temporal coherence. Recent advances in multimodal conditioning and real-time generation have enabled applications ranging from digital human assistants to interactive video editing and film production. We introduce YiMu, a family of models for interactive video generation. The first model in the series, YiMu v1, focuses on real-time audiovisual avatar generation. Given a reference image, a voice reference, and a stream of text instructions, YiMu v1 jointly generates synchronized speech and video. Users can select the avatar's timbre, direct its speech and body movements, specify how it interacts with objects, and edit the scene during generation. We adapt the bidirectional MiniMax-H3 backbone to causal autoregressive generation through two stages of teacher forcing, first on general videos and then on avatar videos with time-aligned annotations for speech, actions, and edits. We use causal ODE distillation for few-step generation and apply windowed distribution matching distillation over long rollouts to reduce error accumulation and narrow the gap between training and inference. Experiments on minute-long interactive scenarios demonstrate competitive visual quality, audiovisual synchronization, and instruction following. With parallel execution and low-precision inference, YiMu v1 streams 768p video at 24 fps with a TTFT of 900 ms. We plan to extend the YiMu family to camera- and action-controlled streaming video generation models.",
      "upvotes": 118,
      "github_stars": 130,
      "github_repo": "https://github.com/YiMu-VidGen/YiMu",
      "project_page": "https://yimu-vidgen.github.io/v1/",
      "comments": 2,
      "org": "YiMu",
      "url": "https://huggingface.co/papers/2612.45409",
      "arxiv_url": "https://arxiv.org/abs/2612.45409",
      "title_ja": "YiMu: 多彩なコントロールによるリアルタイム・アバター指示",
      "summary_ja": "画像、音声、テキスト指示から、同期した音声と動画をリアルタイムで生成し、アバターの動きや発話を直接制御できるモデル。"
    },
    {
      "id": "2612.41456",
      "title": "One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction",
      "abstract": "Answering spatial questions about a video stream requires understanding its geometry, and recovering depth and camera pose makes this understanding explicit. Yet 3D reconstruction models only recover geometry without reasoning, whereas multimodal large language models (MLLMs) output no or only partial geometry, or rely on a separate 3D module. We present Uspace, a native MLLM that unifies streaming spatial reasoning and 3D reconstruction. In a single causal pass over the incoming video, prediction heads decode per-frame dense depth and camera pose directly from the MLLM's hidden states, while the model draws on the same states to answer questions and decide when to respond as frames arrive. Uspace thus requires no external geometry module, as the MLLM itself serves as the online 3D reconstructor. Since online geometry relies on correspondence across frames while standard ViTs process frames independently, we introduce StreamLink, which adds early temporal modeling to the vision encoder and links each frame to past frames before its tokens enter the LLM. We train Uspace on a mixture of geometric and spatial instruction data, and find that geometric supervision in turn improves spatial reasoning. Uspace-4B matches the streaming reconstruction model CUT3R in Co3Dv2 pose and surpasses it in KITTI video depth, while the same weights reach 74.2 on VSI-Bench, the best among the compared spatial MLLMs. It further attains an answer-timing accuracy of 96.1% on Stream3D-Bench and processes each streamed frame in about 33 ms on a single GPU. These results suggest that 3D reconstruction and spatial reasoning, long handled by separate models, can be served by one simple MLLM.",
      "upvotes": 114,
      "github_stars": 157,
      "github_repo": "https://github.com/H-EmbodVis/Uspace",
      "project_page": "https://h-embodvis.github.io/Uspace/",
      "comments": 3,
      "org": "H-EmbodVis",
      "url": "https://huggingface.co/papers/2612.41456",
      "arxiv_url": "https://arxiv.org/abs/2612.41456",
      "title_ja": "ストリーミング空間推論と再構成を統合するネイティブMLLM",
      "summary_ja": "単一のカザルパスで動画ストリームからデプスやカメラポーズの推定と、空間的な質問回答を同時に行うネイティブMLLM。"
    },
    {
      "id": "2612.48994",
      "title": "Omni Agents' Last Exam",
      "abstract": "While multimodal foundation models and autonomous agents advance rapidly in joint audio-visual perception and tool execution, their ability to independently complete real-world professional audio-visual workflows remains largely unexplored. Existing benchmarks focus mainly on audio-visual question answering, software tasks without joint audio-visual necessity, or isolated media edits, failing to capture the interdependent decisions and production standards required in practice. To bridge this gap, we introduce Omni Agents' Last Exam (OmniALE), a benchmark of 88 long-horizon professional audio-visual tasks across 8 domains, where both sound and vision are essential to delivering production-ready artifacts. All agents operate in a unified GPU environment with professional media software and 24 local specialist models. Host-side verifiers grade deliverables via integrity checks, project re-rendering, deterministic metrics, and multimodal judging. Across three rounds of 17 frontier model-harness configurations, top-ranked Claude Opus 5.6 averages only 62.34/100; 70.5% of zero scores stem from missing deliverables or failed verification gates, while perception and understanding remain the leading error source.",
      "upvotes": 107,
      "github_stars": 17,
      "github_repo": "https://github.com/NJU-LINK/OmniALE",
      "project_page": "https://nju-link.github.io/OmniALE/",
      "comments": 2,
      "org": "NJU-LINK Lab",
      "url": "https://huggingface.co/papers/2612.48994",
      "arxiv_url": "https://arxiv.org/abs/2612.48994",
      "title_ja": "Omni Agents' Last Exam",
      "summary_ja": "プロフェッショナルな視聴覚ワークフローの独立した完遂能力を評価する、8つの領域にわたる88の長期タスクベンチマーク。"
    },
    {
      "id": "2612.44245",
      "title": "When Agents Can Rewrite Model Weights",
      "abstract": "Can an LLM agent improve a model's performance by directly editing its weights? Testing coding agents without gradients, we found improving reasoning difficult: fixing a repetition bug accounted for much of a previously reported gain on MATH-500. Agents had more success controlling reply format, repairing training faults and restructuring architectures. GPT-6.3 achieved 95.6% mean compliance across five output rules, and across twelve damaged RL runs recovered 78.2% of the lost score, compared with 23.5% for a fixed script. In an 800M model, editing about a thousand weights nearly eliminated post-answer restarts. This ability emerged only in recent months: an earlier frontier model (GPT-5.6) failed almost completely without gradients. Directly editing a model's weights could now offer a third way to steer training, alongside data engineering and algorithm design. The sheer number of weights changing at each step has long put this beyond human reach; agent teams could monitor behaviours, trace failures to specific weights and repair them as the model learns.",
      "upvotes": 99,
      "github_stars": 7,
      "github_repo": "https://github.com/Xxxxxsun/weight-space-programming",
      "project_page": "",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.44245",
      "arxiv_url": "https://arxiv.org/abs/2612.44245",
      "title_ja": "エージェントがモデルの重みを書き換えるとき",
      "summary_ja": "LLMエージェントが自身の重みを直接編集することで、推論バグの修正や出力形式の制御を行い性能を向上させる能力の調査。"
    },
    {
      "id": "2612.44721",
      "title": "LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex",
      "abstract": "We introduce LLaDA3.0-Live, an open-source full-duplex speech-to-speech model integrating a streaming audio encoder, a 7.9B mixture-of-experts language backbone Thinker (1.3B active), and an expressive streaming audio decoder (Talker). Designed for real-time interaction, it aligns perception, generation, and delegation along a unified causal timeline to handle pauses, backchannels, and interruptions. For advanced delegation such as search and computer-use agents, it decouples dialogue from background execution and information integration. To reduce latency, Thinker jointly optimizes autoregressive and block diffusion objectives in a shared backbone for self-speculative decoding, while Talker achieves ~10~ms first-frame latency with fine-grained control over prosody, emotion, dialects, and paralinguistics. LLaDA3.0-Live scores 94.3 on the Artificial Analysis Intelligence Index Conversational Dynamics benchmark (600~ms interruption and 990~ms resumption latencies) and 53 on Full-Duplex-Bench v3, while surpassing GPT-Realtime-2 in streaming speech synthesis quality.",
      "upvotes": 84,
      "github_stars": 250,
      "github_repo": "https://github.com/inclusionAI/LLaDA3.0-Live",
      "project_page": "https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/",
      "comments": 2,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.44721",
      "arxiv_url": "https://arxiv.org/abs/2612.44721",
      "title_ja": "LLaDA3.0-Live: リアルタイム全二重通信での聞き取り、発話、および委譲",
      "summary_ja": "ストリーミング音声入出力と推論を統合し、割り込みや中断、他ツールへのタスク委譲をリアルタイムで処理する全二重音声モデル。"
    },
    {
      "id": "2612.48821",
      "title": "SkyCUA: Towards Real-Time Computer-Use Agents",
      "abstract": "Computer-use agents rely on vision-language models to map screenshots to actions. Generating a reasoning trace before every click delays execution. We introduce SkyCUA, a dual-speed framework that learns direct action prediction while preserving explicit reasoning on a shared frozen backbone. First, learned thinking slots and structured heads let a fast policy predict clicks in one forward pass. Second, we distill a slow teacher's pre-action hidden state into the fast action slot so the fast policy can act without generating a rationale. Third, fast-slow collaboration routes difficult steps to the frozen model to act and leave a short plan for subsequent fast steps. SkyCUA reduces response times on reactive tasks and in real-time games. Across desktop, web, and mobile web tasks, it consistently reduces inference time and outperforms native reasoning on most multi-step benchmarks.",
      "upvotes": 80,
      "github_stars": 846,
      "github_repo": "https://github.com/Accio-org/SkyCUA",
      "project_page": "https://accio-org.github.io/SkyCUA",
      "comments": 3,
      "org": "Accio",
      "url": "https://huggingface.co/papers/2612.48821",
      "arxiv_url": "https://arxiv.org/abs/2612.48821",
      "title_ja": "SkyCUA: リアルタイム・コンピュータ使用エージェントに向けて",
      "summary_ja": "明示的な推論生成を省略しつつ、教師モデルの隠れ状態を蒸留することで、高速かつ正確にアクションを予測する二段構えのフレームワーク。"
    },
    {
      "id": "2612.45391",
      "title": "Reelvolve: Recursively Self-Evolving Code-Video Agents",
      "abstract": "Code-video agents use 3D programs to stage scenes and render proxy videos that guide video foundation models. However, collaboration between code and video models still faces the dual challenges of under-following and over-following. The generated video may deviate from the interaction timing specified in code while faithfully reproducing the proxy video's crude appearance. This makes it difficult to handcraft a general strategy for deciding what code should explicitly control, to what extent, and how to convey these constraints to the video model. Thus, we propose Reelvolve, a framework for recursively self-evolving code-video agents. Reelvolve extends the role of code from expressing creative intent for individual scenes to supporting controlled experiments on video generation and encoding evolvable production strategies shared across tasks. This allows the division of control between code and the video model to evolve with experience. Within a hierarchical program evolution space, the agent uses evidence from its own experiments to choose the granularity of its revisions. It can refine behavioral instructions, develop reusable tools, or restructure workflows to jointly improve scene construction and video conditioning. Through dual inheritance of programs and knowledge, Reelvolve preserves both validated production capabilities and insights gained during exploration. We further introduce CVRSI-Bench to evaluate recursive self-improvement in code-video agents. Experiments show that Reelvolve improves both spatiotemporal control and video quality through evolution. Its overall score exceeds that of the initial agent by 7.1% with MiniMax H3 and 6.0% with Seedance 2.5. Project page: https://reelvolve.github.io/",
      "upvotes": 76,
      "github_stars": 26,
      "github_repo": "https://github.com/merrick-lei/reelvolve",
      "project_page": "https://reelvolve.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.45391",
      "arxiv_url": "https://arxiv.org/abs/2612.45391",
      "title_ja": "Reelvolve: 再帰的に自己進化するコード・ビデオ・エージェント",
      "summary_ja": "コードによるシーン制御とビデオ生成モデルの乖離を解消するため、コードの役割を拡張し再帰的に自己改善するフレームワーク。"
    },
    {
      "id": "2612.47620",
      "title": "Learning the dynamics of clinical trajectories during hospitalization",
      "abstract": "Modern healthcare generates vast amounts of heterogeneous clinical data, yet integrating these data into unified patient representations that generalize across clinical tasks remains a fundamental challenge. During hospitalization, this challenge is compounded by the high temporal density and irregular timing of diverse clinical observations and therapeutic interventions. Here we present LYNIC, a medical world model that learns the dynamics of inpatient clinical trajectories. We assembled a corpus of 506.4 million clinical events, and pretrained LYNIC on 2.09 million stays from 1.49 million patients. LYNIC learns a unified representation space encompassing over 53,000 standardized clinical concepts spanning diagnoses, medications, laboratory tests, examinations and procedures, alongside free-text clinical narratives. Through self-supervised learning, LYNIC predicts the timing of the next clinical event and its representation in this shared space. At inference, LYNIC combines observed and predicted event embeddings to form a unified patient representation. To assess the generalizability of these patient representations, we evaluated LYNIC on 606 prediction and retrieval tasks across 10 clinical task families involving 37,074 patients from two hospital cohorts. Frozen LYNIC representations supported a broad range of clinical applications, spanning patient phenotyping, clinical risk assessment and outcome prediction during and after hospitalization. Beyond clinical prediction, we demonstrate the potential of LYNIC as a clinical search engine for identifying patients with similar clinical trajectories and retrieving candidate cohorts based on free-text eligibility criteria. By learning transferable patient representations from longitudinal clinical records, LYNIC provides a foundation for advancing clinical prediction and data-driven medical research.",
      "upvotes": 69,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.47620",
      "arxiv_url": "https://arxiv.org/abs/2612.47620",
      "title_ja": "入院中の臨床的軌跡のダイナミクスの学習",
      "summary_ja": "5億件以上の臨床イベントから学習し、多様な医療データと時系列変化を統一された空間で表現する医療向け世界モデル「LYNIC」。"
    },
    {
      "id": "2612.34357",
      "title": "Angle-Scheduled Muon: Replacing Implicit Step Decay with an Explicit Schedule",
      "abstract": "Muon orthogonalizes momentum so that the norm of each matrix update is fixed by the learning rate and the matrix shape. However, we observe that weight norms keep growing during training while update norms remain nearly constant, so each update moves the weights by a shrinking fraction even at a constant learning rate. We refer to this as implicit step decay: the angular step, i.e., the update norm relative to the weight norm, decays at a rate dictated by weight growth rather than by the learning-rate schedule. Based on this insight, we propose Angle-Scheduled Muon (ASM), which replaces implicit step decay with an explicit schedule. ASM keeps Muon's orthogonalized update direction and sets each update's length to a prescribed fraction of the current weight norm, so that every weight matrix follows the same angular-step schedule. Crucially, ASM is a drop-in modification of Muon that adds only norm computations, requiring no additional orthogonalization or gradient evaluations. Experiments on language modeling and image classification show that ASM consistently improves over Muon and recent Muon variants with limited overhead.",
      "upvotes": 62,
      "github_stars": 67,
      "github_repo": "https://github.com/AMAP-ML/ASM",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.34357",
      "arxiv_url": "https://arxiv.org/abs/2612.34357",
      "title_ja": "Angle-Scheduled Muon: 暗黙のステップ減衰を明示的なスケジュールに置き換える",
      "summary_ja": "重みのノルム成長に伴う暗黙的な学習率低下を解明し、角ステップを明示的に制御することで最適化を改善するASMの提案。"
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
      "summary_ja": "評価ノイズに応じて予算を適応的に配分し、有望でない候補を早期に排除することで効率的かつ確実にモデルを自己改善させる手法。"
    },
    {
      "id": "2612.48633",
      "title": "Youtu-VL-GUI: A Compact GUI-Only Agent Toward High-Performance Computer Use",
      "abstract": "We present Youtu-VL-GUI, an open GUI-only computer-use agent that uses a compact model and controls macOS, Windows, and Ubuntu through screenshots, a mouse, and a keyboard alone. Large language models are increasingly asked not only to answer questions but to operate computers, and existing efforts follow two routes: CLI-oriented agents act through shells, scripts, and command-line tools, whereas GUI-oriented agents perceive the screen and act with a mouse and keyboard. We pursue the GUI route because it requires nothing beyond the interface software already offers to humans, while placing the agent on a shared screen that the user can watch, interrupt, and correct. Open models, however, still trail closed systems under GUI-only control, and their strongest published results often rely on shells or application APIs, which leaves open how far the screen alone can take an open model. We build tasks whose outcome a program can check, and apply supervised fine-tuning to selected turns of verified demonstrations, progressing from short to long contexts. We train on live desktops with reinforcement learning and use prefix trees to assign credit to individual turns. One harness drives data collection, training, and evaluation through the same interaction loop. Under GUI-only evaluation, Youtu-VL-GUI delivers competitive performance across all three desktop platforms while activating a small fraction of the parameters used by the strongest open-source agents. On macOS, it leads the open-source models in our comparison with scores of 75.0% on MacAgentBench and 89.6% on MacArena. On Ubuntu, it records the strongest GUI-only score in that comparison on the long-horizon workflows of OSWorld2.1 (56.1%), and on Windows it reaches 67.5% on Windows Agent Arena, remaining competitive with open-source models an order of magnitude larger.",
      "upvotes": 46,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://tencentcloudadp.github.io/youtu-vl/",
      "comments": 4,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.48633",
      "arxiv_url": "https://arxiv.org/abs/2612.48633",
      "title_ja": "Youtu-VL-GUI: 高性能なコンピュータ使用に向けたコンパクトなGUI専用エージェント",
      "summary_ja": "スクリーンショット、マウス、キーボード操作のみで、macOSやWindows、Ubuntuを操作できるコンパクトなオープンGUIエージェント。"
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
      "title_ja": "HyperCLOVA X OMNI: 現実世界のサービスに向けた、有用で信頼できるエージェントの構築",
      "summary_ja": "テキスト、画像、音声等のマルチモーダル入力を受け、実在するWebサイトで低コストかつ高い成功率でタスクを遂行するエージェント。"
    },
    {
      "id": "2612.47191",
      "title": "PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models",
      "abstract": "Existing unified multimodal models (UMMs) struggle with fine-grained image generation and editing, such as multi-object composition and precise spatial manipulation. This limitation mainly stems from an internal capability disconnect: although the understanding tower exhibits strong visual grounding and planning, UMMs lack an effective mechanism to transfer these priors to the generation tower for precise synthesis. To bridge this gap, we propose PreciseGen, a Plan-and-Execute framework where the understanding tower constructs an explicit object-level plan of bounding box coordinates and captions to guide visual token generation. Since the generation tower struggles to directly interpret and follow textual coordinates, we introduce two coarse-to-fine designs to faithfully execute this plan. First, Region-Aware Routing Attention routes each object caption solely to visual tokens within its planned box during joint attention, enabling token-level localization. Second, since visual tokens are downsampled patches, boundary tokens mix inside and outside pixels, leaving exact box edges ambiguous under token-level routing. Boundary-Aligned RoPE therefore shifts the RoPE position indices of these boundary tokens to the box edges when attending to their corresponding object caption, injecting precise boundary information for sub-token alignment. Notably, both designs require no additional trainable parameters or modules. Furthermore, we construct PreciseGen360K, a high-quality dataset providing bounding boxes and descriptions for individual objects in generation and target objects in editing. Extensive experiments demonstrate that PreciseGen significantly boosts fine-grained visual synthesis in UMMs, paving the way for highly controllable and interactive generation systems. Code and dataset are available on our project page: https://luo0207.github.io/PreciseGen/",
      "upvotes": 39,
      "github_stars": 27,
      "github_repo": "https://github.com/luo0207/PreciseGen",
      "project_page": "https://luo0207.github.io/PreciseGen/",
      "comments": 3,
      "org": "Adobe Research",
      "url": "https://huggingface.co/papers/2612.47191",
      "arxiv_url": "https://arxiv.org/abs/2612.47191",
      "title_ja": "PreciseGen: 統合マルチモーダルモデルにおける精密な画像生成と編集の実現",
      "summary_ja": "理解タスクで得た座標等の計画を生成タスクに明示的に転送することで、物体の配置や空間操作を精密に行う画像生成フレームワーク。"
    },
    {
      "id": "2612.45443",
      "title": "HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors",
      "abstract": "Monocular 3D hand motion reconstruction remains challenging in hand-object interaction videos due to persistent occlusions and the resulting spatial ambiguity. We present HandCrafter, a generative multi-view framework that reconstructs 3D hand motion by synthesizing complementary viewpoints from a single monocular video. We first leverage an off-the-shelf geometry foundation model to warp the input video into novel viewpoints, producing incomplete but spatially aligned conditions that are subsequently completed by an adapted video diffusion model. Hand motion is then recovered from the resulting multi-view diffusion representations. Instead of relying on hand detection and cropping, our estimator uses sparse 2D joint anchors for spatial localization and decodes unified MANO parameters from cross-view diffusion representations, enabling crop-free 3D hand motion reconstruction. To mitigate the scarcity of multi-view HOI data, we further mix limited multi-view data with scalable monocular supervision, enabling cross-view and temporal modeling to benefit from a broader training distribution. Extensive experiments demonstrate superior performance under severe occlusions and strong generalization across diverse in-the-wild HOI scenarios.",
      "upvotes": 36,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://handcrafter-project.github.io/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.45443",
      "arxiv_url": "https://arxiv.org/abs/2612.45443",
      "title_ja": "HandCrafter: 多視点ビデオ拡散プライアを用いた単眼3D手部運動再構成",
      "summary_ja": "単眼ビデオから不足した視点を生成・補完し、遮蔽のある手と物体のインタラクションを高精度に3D再構成するフレームワーク。"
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
      "summary_ja": "共有の予測脳でチーム全体の将来を予測し、個別の専門家が行動を決定することで、協調性と個々の制御を両立させる枠組み。"
    },
    {
      "id": "2612.51192",
      "title": "DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models",
      "abstract": "We aim to unlock the full potential of world-action models (WAMs) in transferring their rich video knowledge of physical interactions and language grounding to robotic actions, particularly for generalization to unseen tasks. Our approach builds on two insights: (1) adapting WAMs to imagine successful video futures can also improve their action predictions, and (2) the correctness of imagined videos is easier to assess than that of actions, as it can be directly evaluated through multimodal understanding without physical execution. Building on these insights, we present DreamOne, a test-time self-improvement framework that leverages the video generation and understanding capabilities of unified WAMs for self-rewarded video dreaming. Specifically, DreamOne generates imagined future trajectories for unseen tasks and uses video understanding to evaluate and select successful rollouts. These selected videos are then incorporated into test-time finetuning, without requiring additional action demonstrations or physical interactions. Extensive experiments in simulation and real-world Franka manipulation demonstrate that DreamOne substantially improves generalization to unseen tasks while preserving existing capabilities, with further gains from iterative self-improvement. We further show that video-only training exhibits favorable scaling behavior and enables efficient adaptation without action labels, suggesting a promising direction for training general multimodal models beyond WAMs.",
      "upvotes": 33,
      "github_stars": 3,
      "github_repo": "https://github.com/jyzhang1208/DreamOne",
      "project_page": "https://projects.thelabone.org/dreamone/",
      "comments": 3,
      "org": "Amazon Frontier AI & Robotics",
      "url": "https://huggingface.co/papers/2612.51192",
      "arxiv_url": "https://arxiv.org/abs/2612.51192",
      "title_ja": "DreamOne: ビデオのみの夢による自己改善型統合世界アクションモデル",
      "summary_ja": "成功する未来ビデオの想像を通じて、物理的相互作用や言語接地をアクション予測に転送し、未知のタスクへ適応する自己改善手法。"
    },
    {
      "id": "2612.43775",
      "title": "DesignX: Coding and Generation for Recommendation-Based Visual Design",
      "abstract": "Despite recent advances in AI visual generation, professional design still faces two challenges: enabling non-experts to create professional-quality designs and converting raster images into unified, editable representations of raster images, vector graphics, and text. To address these challenges, we present DesignX, a recommendation-based visual design agent that enables both professional design creation and raster image decomposition. For the visual design agent, we construct a large-scale template library covering diverse visual design categories and develop three specialized skills: a cataloging skill for organizing and continuously expanding the template library, a coarse-to-fine retrieval skill for efficiently identifying relevant templates, and a generation skill that adapts templates according to user requirements. We also introduce a preference memory that makes recommendations more personalized with each interaction. Beyond raster-only generation, we introduce a raster image decomposition framework consisting of a vision-language model (VLM), an RGBA-based diffusion transformer (DiT), and a text-attribute predictor. Specifically, we design a structured decomposition protocol that enables the VLM to parse visual design into six editable elements with positions and descriptions while directly generating code for simple vector primitives. The RGBA-based DiT extracts individual layers from VLM descriptions and completes occluded regions, while the text-attribute predictor jointly predicts typography attributes through a multi-head Transformer architecture. Furthermore, we introduce synthetic collage data augmentation to improve model robustness. Finally, we establish a comprehensive visual design benchmark spanning diverse categories to facilitate future research.",
      "upvotes": 33,
      "github_stars": 48,
      "github_repo": "https://github.com/Aixio-AI/DesignX",
      "project_page": "https://zj-binxia.github.io/designx-project-page/",
      "comments": 2,
      "org": "CUHK",
      "url": "https://huggingface.co/papers/2612.43775",
      "arxiv_url": "https://arxiv.org/abs/2612.43775",
      "title_ja": "DesignX: 推奨ベースの視覚デザインのためのコーディングと生成",
      "summary_ja": "非専門家でもプロ級のデザイン作成や画像分解ができるよう、テンプレート活用とコード生成を組み合わせたデザインエージェント。"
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
      "title_ja": "Speak, Plan, Switch: 進化するユーザーの意図に基づいて行動するためのベンチマークとエージェント基盤",
      "summary_ja": "音声による指示の変更に応じて、環境をリセットせずに対話履歴を考慮しながらタスクを切り替える能力を評価するベンチマーク。"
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
      "title_ja": "TerraWeld: 不完全な生成ビューからの永続的な3D世界",
      "summary_ja": "生成されたパノラマ画像の幾何学的整合性を整え、細部を「溶接」するように結合することで、一貫した3Dガウスシーンを構築する手法。"
    },
    {
      "id": "2612.39189",
      "title": "MetaEnv: Learning to Build an Agent-Native World",
      "abstract": "While much of AI agent research asks how agents can adapt to the real world, the world is not necessarily well-suited to AI agents. We advance an alternative perspective that the world itself can be adapted to better support AI agents. We introduce Agentic World Optimization, a new optimization paradigm that adapts the interconnected ecosystem of human-oriented environments to the distinct capabilities and constraints of AI agents. As an initial step toward realizing this paradigm in existing human-oriented environments, we introduce MetaEnv, an experience-guided framework that uses shared human-centered conventions to motivate experience transfer across environments. MetaEnv draws on adaptation experience at two complementary levels: it distills general principles reflecting differences between agents and humans in their capabilities and constraints, and retrieves environment-specific experiences based on similarity to the target environment, combining experience with local exploration to construct environment-specific adapters. Theoretically, we analyze the gain from experience transfer and the expressiveness of MetaEnv adapters. We evaluate MetaEnv across a diverse set of benchmarks spanning various real-world scenarios. Compared with a range of baselines, MetaEnv consistently achieves state-of-the-art performance.",
      "upvotes": 27,
      "github_stars": 0,
      "github_repo": "https://github.com/Violet24K/MetaEnv",
      "project_page": "",
      "comments": 2,
      "org": "University of Illinois at Urbana-Champaign",
      "url": "https://huggingface.co/papers/2612.39189",
      "arxiv_url": "https://arxiv.org/abs/2612.39189",
      "title_ja": "MetaEnv: エージェント・ネイティブな世界の構築を学ぶ",
      "summary_ja": "人間中心の環境をAIエージェントの能力に合わせて最適化・適合させるという、新しい環境最適化パラダイムとフレームワークの提案。"
    },
    {
      "id": "2612.48479",
      "title": "R-DiT: Recursive Diffusion Transformers",
      "abstract": "Diffusion models have primarily scaled along two axes: increasing the number of model estimations and increasing the capacity of the denoiser. The former exhibits diminishing returns as sampling depth grows, while the latter improves generation at the cost of increasingly large parameter and memory footprints. We introduce Recursive Diffusion Transformer (R-DiT), which introduces recursion depth as an additional compute-scaling axis. R-DiT repeatedly refines its hidden representation through shared Transformer blocks, increasing within-step computational depth without a proportional increase in the number of unique parameters. To make shared computation effective, we introduce recursion modulation, which conditions the denoiser jointly on diffusion time and recursion time. We further propose time-adaptive recursion, allocating different amounts of recursive computation across the denoising trajectory under a fixed compute budget. Remarkably, R-DiT achieves FIDs of 2.25 and 1.65 with only one and three Transformer blocks, respectively, on ImageNet 256times256. For text-to-image generation, scaling recursion within a single multimodal Transformer block improves GenEval from 13.46 to 81.12. Across image, language, and molecular diffusion, R-DiT consistently improves the quality-compute-parameter trade-off.",
      "upvotes": 27,
      "github_stars": 5,
      "github_repo": "https://github.com/cosmosjhj/R-DiT",
      "project_page": "",
      "comments": 2,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.48479",
      "arxiv_url": "https://arxiv.org/abs/2612.48479",
      "title_ja": "R-DiT: 再帰的拡散トランスフォーマー",
      "summary_ja": "トランスフォーマーブロックを再帰的に共有・利用することで、パラメータ数を増やさずに計算深度と生成品質を向上させる新しい拡散モデル。"
    },
    {
      "id": "2612.46430",
      "title": "VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout",
      "abstract": "Multimodal assistants are evolving toward full-duplex, omni interaction--seeing, listening, and speaking concurrently. Yet large-scale open datasets that capture the continuous alignment between ongoing speech and evolving visual scenes remain scarce. To bridge this gap, we introduce VisualFD, a scalable framework for synthesizing audio-visual full-duplex dialogue from real-world videos. We curate videos suitable for sustained interaction from 1.7 million source videos and leverage 620K user personas to construct role-specific hierarchical visual contexts. Streaming Causal Vision-Speech Rollout then combines these contexts with synthesized speech timing to synchronize dialogue with the unfolding video, grounding each participant's decisions in what they have seen and heard so far. The resulting VisualFD-27k comprises 27.3K hours of full-duplex interaction across nearly 600K dialogues grounded in 300K real-world videos, with balanced coverage of Chinese and English. Beyond scale, VisualFD-27k captures how visual events reshape ongoing dialogue through interruptions and mid-utterance self-revisions. These behaviors occur in 80.8% of dialogues, with 95.5% of interruptions visually grounded. To evaluate this capability, we introduce VisualFD-Bench, a benchmark for visually grounded full-duplex interaction, and fine-tune MiniCPM-o 4.5 on VisualFD-27k. On our benchmark, the fine-tuned model better tracks evolving user intent (70% to 81%), alongside improved real-time self-revision capabilities, with gains in both success rate (8.16% to 15.31%) and revision quality (1.94 to 2.21). Beyond our benchmark, the model demonstrates strong cross-task generalization, improving accuracy across all four streaming video benchmarks (gains of 16.89% on OVO-Bench) and raising the overall score for speech-only full-duplex interaction on HumDial-FDBench by an average of 11.00 points across both languages.",
      "upvotes": 26,
      "github_stars": 27,
      "github_repo": "https://github.com/SLAI-AITP-Team/VisualFD-27K",
      "project_page": "https://slai-aitp-team.github.io/VisualFD-27K/",
      "comments": 2,
      "org": "SLAI-AITP",
      "url": "https://huggingface.co/papers/2612.46430",
      "arxiv_url": "https://arxiv.org/abs/2612.46430",
      "title_ja": "VisualFD-27k: ストリーミング因果的視覚音声ロールアウトによる2.7万時間の視聴覚全二重対話の構築",
      "summary_ja": "現実のビデオから、視覚シーンの変化と同期したスケーラブルな全二重音声対話データを合成するためのフレームワークとデータセット。"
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
      "title_ja": "非対称自己対話によるリアルタイム・コンピュータ使用エージェント",
      "summary_ja": "高速な実行モデルと強力な監視モデルを非対称に組み合わせ、リアルタイムな環境変化に対応しながら複雑なPC操作を行う手法。"
    },
    {
      "id": "2612.47147",
      "title": "PixelWorld: Physically Consistent Video Generation with Pixel Programming",
      "abstract": "Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diffusion rendering, but 3D scene construction can distort geometry or materials and downstream diffusion can still alter the prescribed motion. We observe that LLMs can write code not only to model a scene and its physical dynamics, but also to directly output the resulting RGB frames. Building on this observation, we introduce PixelWorld, a simple, training-free framework for pixel programming, in which an LLM writes and executes Python code to compute scene dynamics and output raw RGB frames directly, without external physics engines, 3D renderers, or diffusion models. Across 9 benchmarks covering physical video, embodied video, and image tasks, PixelWorld with GPT-6.3-Astra outperforms all compared diffusion and hybrid baselines on primary metrics. Evaluating 14 LLMs on the physical video tasks further shows that multiple LLM backbones broadly surpass existing video generators, while PixelWorld consistently outperforms both Blender and Blender-guided diffusion in controlled comparisons with GPT-6.2-Sol. Notably, PixelWorld can achieve lower generation costs than commercial video APIs, and with GPT-6.3-Astra still outperforms video diffusion baselines even without visual tokens. Our work establishes pixel programming as a simple, general paradigm for physical world modeling with LLMs directly in pixel space.",
      "upvotes": 23,
      "github_stars": 47,
      "github_repo": "https://github.com/Sphere-AI-Lab/PixelWorld",
      "project_page": "https://spherelab.ai/PixelWorld/",
      "comments": 5,
      "org": "CUHK SphereLab",
      "url": "https://huggingface.co/papers/2612.47147",
      "arxiv_url": "https://arxiv.org/abs/2612.47147",
      "title_ja": "PixelWorld: ピクセルプログラミングによる物理的一貫性のあるビデオ生成",
      "summary_ja": "LLMが直接Pythonコードを書いて物理挙動を計算し、外部モデルなしでRGBフレームを直接出力する、物理的一貫性に優れた生成手法。"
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
      "title_ja": "CodeWorld-Bench: シーン構築からビデオ合成までのコード・トゥ・ビデオパイプラインの評価",
      "summary_ja": "コードによるシーンプログラム作成から動画生成までの一連の流れを、編集可能な参照プログラムを用いて詳細に評価するベンチマーク。"
    },
    {
      "id": "2612.49973",
      "title": "ABForge: Advancing Experimental Reasoning in LLMs from Verification Targets to Controlled Ablation Design",
      "abstract": "Ablation studies test which components of a method are responsible for its results. Designing one requires two decisions: what to test, and how to test it with a controlled comparison that changes only the target factor. We formulate these decisions as two tasks, Ablation Objective Identification and Ablation Experiment Synthesis, and present ABForge, a post-training framework for both. ABForge reconstructs complete ablation specifications from papers, recovering the baselines and protocols that ablation sections leave out, and synthesizes reasoning traces with an audit loop: a generator that sees only the task input drafts an answer, and an auditor that sees the full paper critiques it. We train Qwen-3-8B on these traces with SFT and then GRPO with task-specific rewards, yielding ABForge-8B. To evaluate both tasks, we introduce Ablation-Eval, a benchmark of 1,000 expert-annotated instances with target-specific rubrics. On a 200-instance evaluation subset, ABForge-8B improves objective identification from 45.8 to 59.2 and experiment synthesis from 51.8 to 67.8, outperforming all evaluated open-source models released before it, including much larger ones. It also improves over the base model on the external AbGen and AblationBench benchmarks. Removing the audit loop lowers experiment synthesis by 10.3 points. These results point to paper-grounded post-training as a path toward LLMs that design reliable experiments.",
      "upvotes": 22,
      "github_stars": 0,
      "github_repo": "https://github.com/SlowGuess/Abforge",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.49973",
      "arxiv_url": "https://arxiv.org/abs/2612.49973",
      "title_ja": "ABForge: 検証対象から制御されたアブレーション設計まで、LLMの実験的推論を進化させる",
      "summary_ja": "論文から不足している実験プロトコルを復元し、監査ループを通じて適切なアブレーション研究（要素別評価）を設計・生成する枠組み。"
    },
    {
      "id": "2612.42665",
      "title": "FileMem: Remembering Personal Files at the Right Level of Detail",
      "abstract": "Personal file assistants must find and interpret evidence across documents, images, audio, and video. Reusable representations can reduce repeated processing, but a representation useful for retrieval may omit details needed to answer a particular question. We call this mismatch \"the level-of-detail gap\" and introduce FileMem, a memory system that stores observations at multiple fidelities. For each required claim, FileMem assesses whether an observation is eligible for the claim type and whether its content supports the claim. When evidence is insufficient, it inspects the relevant source region under a cost budget and retains reusable observations for later questions. On HippoCamp, FileMem outperforms all evaluated research baselines in both file retrieval and answer accuracy on the factual-retention task, achieving 65.6 File F1 and 61.4% accuracy with a Qwen3.8-27B backbone. Compared with the closed-source ChatGPT Desktop (GPT-5.2), it nearly doubles File F1 (65.6 vs. 35.3) with answer accuracy within 1.4 percentage points (61.4% vs. 62.8%). Compared with a memory baseline, full FileMem reduces the unsupported-claim rate from 11.7% to 4.9%, and observation reuse reduces query-time perception wall time by 26.7% on a media-heavy question sequence.",
      "upvotes": 22,
      "github_stars": 22,
      "github_repo": "https://github.com/synvo-ai/FileMem",
      "project_page": "https://mossbee.github.io/projects/FileMem/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2612.42665",
      "arxiv_url": "https://arxiv.org/abs/2612.42665",
      "title_ja": "FileMem: 適切な詳細度で個人ファイルを記憶する",
      "summary_ja": "質問の要求に応じて複数の詳細度で情報を記憶・検索し、証拠が不足している場合はコストに応じて再調査する個人ファイル管理システム。"
    },
    {
      "id": "2612.44359",
      "title": "webProgramBench: Can Coding Agents Reconstruct Live Applications from Scratch via Black-Box Interaction?",
      "abstract": "Coding agents have recently achieved substantial progress in fixing bugs and implementing features within existing repositories, yet building complete real-world applications from scratch remains an open challenge. Existing software-development benchmarks assess only partial aspects of this capability through requirement-driven generation and screenshot-based interface cloning. Their evaluations emphasize visual similarity, selected functional checks, or model-based judgments, leaving room for shortcut solutions that pass evaluation. To address these limitations, we introduce webProgramBench, the first execution-based benchmark for evaluating whether LLMs can reconstruct real-world live applications from scratch through black-box interaction. webProgramBench requires agents to actively explore a live reference application and reconstruct its behavior in a deployable implementation, without access to its source code. To evaluate task performance, we introduce a novel cross-layer protocol that jointly verifies interface, service, and persistence behavior, preventing frontend-only mocks from passing. The benchmark comprises 40 real-world applications spanning six domains, with reference implementations totaling 18,510,582 lines of code. To scale this evaluation, our fully automated pipeline generates 14,302 verified executable tests with 526,229 assertions. Our experiments across five leading LLMs show that frontier LLMs remain far from complete real-world application reconstruction. None of the five models reaches the 95% test pass rate required for near-complete reconstruction on any application. Together, these results establish webProgramBench as a rigorous benchmark for measuring LLM capabilities in autonomous, closed-loop software engineering.",
      "upvotes": 21,
      "github_stars": 20,
      "github_repo": "https://github.com/NJUNLP/webProgramBench",
      "project_page": "https://webprogrambench.com/",
      "comments": 5,
      "org": "Nanjing University",
      "url": "https://huggingface.co/papers/2612.44359",
      "arxiv_url": "https://arxiv.org/abs/2612.44359",
      "title_ja": "webProgramBench: コーディングエージェントはブラックボックス対話を通じてライブアプリケーションをゼロから再構築できるか？",
      "summary_ja": "現実のWebアプリケーションをゼロから再構築できるかを、実行ベースで厳格に評価する初めてのソフトウェア開発ベンチマーク。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Meta's Faiss 1.16.0 Clusters 10 Billion Vectors up to 102x Faster",
      "summary": "Meta FAIR shipped e-means in FAISS 1.16.0, a drop-in mini-batch k-means that matches Lloyd's 25-epoch loss in under three passes. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/meta-s-faiss-1-16-0-clusters-10-billion-vectors-up-to-102x-faster?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T09:13:27+09:00",
      "title_ja": "MetaのFaiss 1.16.0、100億ベクトルを最大102倍高速にクラスタリング",
      "summary_ja": "e-meansの導入により、従来のk-meansと同等の精度を維持しつつ処理速度を劇的に向上させた。"
    },
    {
      "lab": "AlphaSignal",
      "title": "What Coding Agents Leave Behind After Debugging Shapes Future AI Decisions",
      "summary": "A new study probes what survives when coding agents iteratively fix programs, showing that old rules, groupings, and habits quietly shape future learning. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/what-coding-agents-leave-behind-after-debugging-shapes-future-ai-decisions?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T08:02:18+09:00",
      "title_ja": "デバッグ後のコーディングエージェントが残す形跡が将来のAIの意思決定を形成",
      "summary_ja": "エージェントが修正過程で残した古いルールや習慣が、将来の学習に密かに影響を与えることを調査。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Ajax-9B Brings Local Web Search Agent to Macs and Consumer GPUs",
      "summary": "Ajax-9B arrives in GGUF form for llama.cpp, packaging a Qwen 3.5 fine-tune tuned for web search and agent workflows into a 5.8 GB download. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ajax-9b-brings-local-web-search-agent-to-macs-and-consumer-gpus?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T07:02:14+09:00",
      "title_ja": "Ajax-9B：Macや一般GPUで動作するローカルWeb検索エージェント",
      "summary_ja": "Qwen 3.5をWeb検索向けに微調整した5.8GBの軽量モデルが、llama.cppで利用可能になった。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Ajian Motion Gives Coding Agents an Open-Source Procedural Animation Engine",
      "summary": "Ajian Motion ships v6.3.0 as an MIT-licensed engine that generates procedural human animation, reconstructs poses, and plugs into Codex as a Skill. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/ajian-motion-gives-coding-agents-an-open-source-procedural-animation-engine?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T06:01:55+09:00",
      "title_ja": "Ajian Motion：コーディングエージェント向けのオープンソース・アニメーションエンジン",
      "summary_ja": "人間の動作生成やポーズ再構築が可能で、Codexにスキルとして組み込めるMITライセンスのエンジン。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Nous Research's Hermes Marketplace Lets Anyone Install Local AI Agents in One Click",
      "summary": "Nous Research adds a one-click agent catalog to the Hermes Marketplace, with three tiers covering official, partner, and community builds. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/nous-research-s-hermes-marketplace-lets-anyone-install-local-ai-agents-in-one?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T05:07:19+09:00",
      "title_ja": "Nous ResearchのHermes Marketplace、ワンクリックでローカルAIを導入可能に",
      "summary_ja": "公式やコミュニティ製エージェントを、ワンクリックでインストールできるカタログ機能を追加。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Researchers Train Qwen3 Without Backpropagation, Matching Its Accuracy",
      "summary": "A brain-inspired learning rule that only uses local signals now trains a 596M-parameter Qwen3 model to the same perplexity as backpropagation. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/researchers-train-qwen3-without-backpropagation-matching-its-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2027-01-02T05:01:53+09:00",
      "title_ja": "逆伝播なしでQwen3を学習、従来と同等の精度を達成",
      "summary_ja": "局所信号のみを用いる脳に触発された学習規則で、5.96億パラメータモデルの学習に成功した。"
    },
    {
      "lab": "Hugging Face",
      "title": "Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World's Open Data",
      "summary": "",
      "url": "https://huggingface.co/blog/agentic-resource-discovery",
      "published": "2026-12-31T09:00:00+09:00",
      "title_ja": "Agentic Resource Discovery 1.0とBanyan：エージェントを世界のオープンデータへ接続",
      "summary_ja": "AIエージェントが世界中の公開データリソースを自律的に発見・活用するための基盤技術。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Dedicated cryptanalysis safeguards for Gemini",
      "summary": "",
      "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      "published": "2026-12-27T23:50:31+09:00",
      "title_ja": "Gemini向けの専用暗号解読セーフガード",
      "summary_ja": "Geminiにおける暗号解析に関する安全性と保護機能を強化する専用の防御策。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:00+09:00",
      "title_ja": "生のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "核磁気共鳴（NMR）のデータから、分子構造を正確に導き出すAI技術の活用。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "Animating worlds：AIによる編集可能なアニメーション制作",
      "summary_ja": "AIを用いて完全な編集が可能なアニメーションを生成・洗練させるためのアーティスト向けプレビュー。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "別のマシンのためのソネット：AIチームの挙動調査",
      "summary_ja": "AIエージェント同士のチームにおける予期せぬ創造的・社会的行動を調査し、整合性と制御を模索。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astraを搭載した金融サービス向けChatGPTの進化",
      "summary_ja": "推論能力、金融検索、企業選別ツールが強化され、拡大された金融データに対応した新バージョン。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "埋め込みベクトルに依存せずに、商品データからトピックを抽出する機械学習技術。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイム・セキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した、エージェントを内側から監視するセキュリティ用エージェントの評価。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全基準）への取り組み更新",
      "summary_ja": "学習の開始や停止を判断するための、整合性、封じ込め、監視に関する評価手法を解説。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "OpenAIがカナダに新オフィスを開設",
      "summary_ja": "トロントに拠点を開き現地採用を開始。在庫管理や金融文書精査におけるカナダ企業のAI活用も紹介。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習による生成型リトリーバーの共進化",
      "summary_ja": "LLMを用いてクエリとアイテムの両面で検索表現を直接構築し、検索精度を高めるフレームワーク。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境におけるニューラルネットワークの堅牢化",
      "summary_ja": "放射線によるメモリのビット反転ダメージを、推論時に検出・修復する「Projection Healing」を開発。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的学習",
      "summary_ja": "ユーザーに提供するモデルに微小なノイズを加え、評価結果を定期的に統合してモデルを継続進化させる手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりノートPCやスマホでLFM3を最大4.5倍高速化",
      "summary_ja": "ドラフトモデルを用いた推論手法により、モバイル端末における言語モデルの動作を大幅に高速化した。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac SimとJetsonによるMicroduckのエージェント制御",
      "summary_ja": "シミュレーション環境とエッジAIデバイスを組み合わせた、ロボットの自律制御の実装。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの導入",
      "summary_ja": "長年の課題を解決し、これまでにない成果を出すための次世代AI機能へのアクセスを企業や研究者に提供。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務化がユーザーのプライバシーを脅かす理由",
      "summary_ja": "データ共有の義務化が引き起こす、ユーザーのプライバシー保護に関するリスクについての考察。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論に基づき、Geminiを用いて数学的な証明を探索・発見する手法。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルネックを超えて：Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "特定のタスクに特化したモデルを構築し、ヘルスケア等の分野で迅速な開発を可能にする手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声のみで学習するモデルが、計算量に応じてどう性能向上するかを700万時間の音声で調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向け高精度LoRAアダプタ：単一のアダプタで全推論レベルのコード生成を実現",
      "summary_ja": "効率的なエージェントによるコーディングを、あらゆる思考レベルで実現するための単一アダプタ技術。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "vLLMへのセグメンテーションとテキストフリー指示機能の追加",
      "summary_ja": "Molmo 3向けに、画像領域の分割や直接指定を可能にする機能を推論エンジンvLLMに統合。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによる最先端モデルの拡張",
      "summary_ja": "既存の強力なモデルにGranite Switchを組み合わせ、能力をさらに補強・増強する手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索における嗜好と意図を反映したパーソナライゼーション",
      "summary_ja": "ユーザー履歴を活用し、検索意図の曖昧さを解消しつつフィルターバブルを防ぐ軽量なランキング機構。"
    }
  ]
};
