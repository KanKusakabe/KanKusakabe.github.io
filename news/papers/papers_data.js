window.papersData = {
  "updated_at": "2026-12-20 08:08 JST",
  "arxiv": [
    {
      "id": "2612.25444",
      "title": "Towards Pretraining and Scaling Pure Boolean Language Models",
      "url": "https://arxiv.org/abs/2612.25444",
      "pdf": "https://arxiv.org/pdf/2612.25444",
      "authors": [
        "Huzi Cheng",
        "Jiachen Zhao"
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
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 2,
      "star_codes": [
        "new"
      ],
      "star_quote": "BoolGPT, an autoregressive language model whose Transformer trunk replaces all dense linear layers with four-input Boolean gates (LUT-4)",
      "signals": [],
      "headline": "浮動小数点重みを使わず、4入力Booleanゲートのみで構成されたBoolGPTの事前学習に成功",
      "what": "Transformerの全線形層を4入力ルックアップテーブル（LUT-4）に置き換え、ビット演算と整数演算のみで動作する自己回帰モデルBoolGPTを提案しています。学習時は浮動小数点の重みを持たず、トークンのチャンクから蓄積された証拠に基づいてゲートの配線と真理値表を直接更新します。",
      "enables": "155Mゲート規模でのスケーリングを確認し、従来のSGDや初期段階のAdamを上回る精度を達成しました。また、155Mゲートにおいてピークメモリ使用量を72.5%削減し、4.18 GiBでの学習を可能にしました。",
      "why_it_matters": "離散的な論理回路を直接事前学習・スケーリングできることを示し、将来的なハードウェアでの超効率的な推論と学習への道を開きました。",
      "tags": [
        "LLM",
        "低ビット化",
        "効率化"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.28858",
      "title": "Towards a Universal Optical Foundation Model for Earth Observation",
      "url": "https://arxiv.org/abs/2612.28858",
      "pdf": "https://arxiv.org/pdf/2612.28858",
      "authors": [
        "Xuyang Li",
        "Danfeng Hong",
        "Chenyu Li",
        "Jocelyn Chanussot"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted by IEEE TIP",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "enabling a single backbone to accept arbitrary band subsets without architectural modification.",
      "signals": [],
      "headline": "任意のセンサーと解像度に対応する地球観測用ユニバーサル光学基盤モデルAny-Optical-Model",
      "what": "波長（バンド）に依存しないトークナイザと、擬似逆行列によるカーネルサイズ変更を用いた適応型パッチ埋め込みを特徴とするAny-Optical-Model (AOM)を提案しています。アーキテクチャの変更なしに、異なるバンド構成や解像度の光学衛星画像を処理できます。",
      "enables": "13のベンチマークにおいて、欠損バンドや解像度の変化に対して頑健性を保ちつつ、Geo-Benchで+4.53 mIoU、SPARCSで+10.9 mIoUの性能向上を実現しました。",
      "why_it_matters": "衛星やセンサーごとに個別のモデルを用意する必要がなくなり、再利用可能なバックボーンとして広範なリモートセンシング業務に適用可能です。",
      "tags": [
        "リモートセンシング",
        "基盤モデル",
        "セグメンテーション"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.27694",
      "title": "Stem Fission: Source Separation Using Pre-learned Embeddings",
      "url": "https://arxiv.org/abs/2612.27694",
      "pdf": "https://arxiv.org/pdf/2612.27694",
      "authors": [
        "Reuben Dunn",
        "Labinot Polisi",
        "Zhentian Qian",
        "Jiahui Cheng",
        "Gene-Ping Yang"
      ],
      "categories": [
        "cs.LG",
        "cs.SD"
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
      "star_quote": "establishing a new state of the art across every stem that substantially exceeds all prior",
      "signals": [],
      "headline": "自己学習済み基盤モデルPupuM2Dを用いた音源分離手法Stem FissionによるSOTA達成",
      "what": "数百万曲で事前学習された自己学習型音楽基盤モデルPupuM2Dの抽出特徴をセパレータに注入するStem Fissionアーキテクチャを提案しています。分離済みデータが乏しい現状に対し、ラベルなしの大規模音源データを活用して表現学習を行っています。",
      "enables": "MUSDB18-HQベンチマークにおいて平均cSDR 14.97 dBを達成し、ボーカル、ドラム、ベース、その他の全ステムで、既存のアカデミック手法や商用製品を上回る最高精度を記録しました。",
      "why_it_matters": "従来は教師あり学習に依存していた音源分離分野において、自己学習済みモデルからの知識転移が極めて有効であることを示しました。",
      "tags": [
        "音源分離",
        "自己学習",
        "音楽基盤モデル"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28323",
      "title": "Variational Neural Networks: A Unified Framework to Turn Variational Models into Deep Neural Networks",
      "url": "https://arxiv.org/abs/2612.28323",
      "pdf": "https://arxiv.org/pdf/2612.28323",
      "authors": [
        "Xue-Cheng Tai",
        "Hao Liu",
        "Jean-Michel Morel",
        "Raymond H. Chan"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We propose VNNs (Variational Neural Networks), a principled framework for converting",
      "signals": [],
      "headline": "変分モデルを深層学習アーキテクチャへ変換する統一フレームワークVariational Neural Networks",
      "what": "変分定式化（データ忠実度項、正則化項、制約項）を勾配フロー型の最適制御問題に関連付け、演算子分割アルゴリズムを用いてニューラルネットワーク化する手法です。各層の活性化関数が、自由な選択ではなく正則化項や制約から一意に決定される「正則化誘導活性化原理」を導入しています。",
      "enables": "画像デノイジングにおいて既存の解釈可能なネットワークを包含しつつ、最新のSOTAモデルに匹敵、あるいはそれを上回る性能を数学的に解釈可能な設計で実現しました。",
      "why_it_matters": "場当たり的なアーキテクチャ設計ではなく、変分問題から一貫したニューラルネットワーク設計を導出できるため、設計の透明性と性能を両立できます。",
      "tags": [
        "変分モデル",
        "モデルベース学習",
        "画像復元"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28768",
      "title": "Pine Voice 1.0: Real-Time Reasoning for Complex Tasks",
      "url": "https://arxiv.org/abs/2612.28768",
      "pdf": "https://arxiv.org/pdf/2612.28768",
      "authors": [
        "Hao Fu",
        "Rui Jin",
        "Arvin Xu",
        "Noah Shi",
        "Vincent Sun",
        "Stanley Wei"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Technical report of a publicly accessible model",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Pine Voice achieves 85.2% accuracy, exceeding the strongest evaluated baseline by 9.6 percentage points",
      "signals": [],
      "headline": "推論・発話・ツール利用をリアルタイムで適応的に制御する音声エージェントPine Voice 1.0",
      "what": "Pine Live-R1モデルを搭載し、推論、発話、ツール呼び出しを「チャンク」として適応的にインターリーブ（交互配置）する音声エージェントです。タスク全体が完了するのを待たずに次の対話の決定を下す設計により、応答性と思考の深さを両立させています。",
      "enables": "実世界の交渉ケースを含むpine-negotiateベンチマークで85.2%の精度を達成し、既存のベースラインを9.6ポイント上回る一方で、最初の音声出力までのレイテンシ中央値0.75秒を維持しています。",
      "why_it_matters": "複雑な論理的思考が必要なタスクにおいても、会話のテンポを崩さずに知的な応答が可能な「推論型音声AI」の実装形態を示しました。",
      "tags": [
        "音声AI",
        "推論モデル",
        "リアルタイム対話"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29333",
      "title": "WISP: Dexterous Manipulation Policies from Scratch via Weight Space Programming",
      "url": "https://arxiv.org/abs/2612.29333",
      "pdf": "https://arxiv.org/pdf/2612.29333",
      "authors": [
        "Ziqian Wang",
        "Haoyang Wu",
        "Fan Yang",
        "Dmitry Berenson"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "VLM designs a small neural network and writes its weights from scratch.",
      "signals": [],
      "headline": "VLMが小規模ネットワークの重みを直接生成して器用なロボット操作を実現するWISP",
      "what": "VLM（視覚言語モデル）がタスク知識を基に、ロボットのハンド制御用ネットワークの重みをゼロから書き出す手法「Weight-space Iterative Synthesis of Policies (WISP)」を提案しています。ロールアウトの結果をVLMがレビューし、勾配なしでポリシーを反復修正します。",
      "enables": "シミュレーション上で数万回の試行が必要な強化学習（PPO）と同等の成功率をわずか32回以下の試行で達成し、実機でも2～13回の試行でタスクを学習できました。",
      "why_it_matters": "デモンストレーションや報酬設計を必要とせず、VLMの推論能力のみで複雑なロボット制御ポリシーを数分で構築できる可能性を示しています。",
      "tags": [
        "ロボティクス",
        "VLM",
        "インコンテキスト学習"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.25388",
      "title": "Magnitude-preserving Discriminators Enable Efficient GANs",
      "url": "https://arxiv.org/abs/2612.25388",
      "pdf": "https://arxiv.org/pdf/2612.25388",
      "authors": [
        "Nick Yiwen Huang",
        "Jackson Woodleigh",
        "Aaron Gokaslan",
        "Xinjie Yi",
        "James Tompkin"
      ],
      "categories": [
        "cs.CV",
        "cs.LG"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "NeurIPS 2026. Code: https://github.com/brownvc/R3GAN2",
      "hf_upvotes": 7,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "identifying and removing this discriminator magnitude pathology yields a new SOTA in FID/parameter efficiency for GANs.",
      "signals": [],
      "headline": "判別器の活性化スケーリングを抑制し、GANのFID/パラメータ効率で新SOTAを達成",
      "what": "R3GANのコンポーネントを再設計し、判別器の活性化の大きさを統計的に維持するR3GAN2を提案しています。学習停滞の原因が判別器による数値的な増幅にあることを特定し、事前学習済みモデルに頼らずにこれを除去します。",
      "enables": "ImageNet-256において、StyleGAN-XLの10分の1のパラメータ数で同等のFIDを実現し、131MパラメータでFID 1.52に到達しました。単一の順伝播で生成可能なため、拡散モデルや自己回帰モデルよりも大幅に高速な推論が可能です。",
      "why_it_matters": "GANの学習における潜在的な病理を特定し、構造的な改善のみで効率と精度の両立が可能であることを示しました。",
      "tags": [
        "画像生成",
        "GAN",
        "効率化"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26424",
      "title": "Formally Verifying Signal's Security at the Machine-Code Level",
      "url": "https://arxiv.org/abs/2612.26424",
      "pdf": "https://arxiv.org/pdf/2612.26424",
      "authors": [
        "Swarat Chaudhuri",
        "Andrew Ferraiuolo",
        "Anton Kovsharov",
        "Tej Chajed",
        "Sam Schlesinger",
        "Karn Seth"
      ],
      "categories": [
        "cs.AI",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "56 pages, 9 figures, 11 tables. Code and Lean proofs: https://github.com/google-deepmind/code-verification",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "These are the first security proofs for the unmodified compiled code of a widely deployed cryptographic implementation",
      "signals": [],
      "headline": "AIエージェントを活用し、Signalプロトコルのコンパイル済みマシンコードを形式検証",
      "what": "人間とAIエージェントが協力してLean証明アシスタントで仕様を記述し、AIがマシンチェック可能な証明を生成するフレームワーク AlphaProof Code を導入しました。Signalメッセージングプロトコルの参照実装である libsignal のマシンコードに対してセキュリティ特性の証明を行いました。",
      "enables": "約400万行のLeanコードからなる証明を生成し、広く普及している暗号実装のコンパイル済みコードに対して初のセキュリティ証明を完了しました。15,000行の人手による仕様とArm命令セットの形式化を基盤としています。",
      "why_it_matters": "AIによる数学的推論の進展が、従来困難だった大規模な実ソフトウェアのマシンコードレベルでの検証を可能にすることを示しました。",
      "tags": [
        "AI安全",
        "形式検証",
        "セキュリティ"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26037",
      "title": "SEED: State-of-the-Art CPU Hardware Prefetcher Evolution through Agentic Design",
      "url": "https://arxiv.org/abs/2612.26037",
      "pdf": "https://arxiv.org/pdf/2612.26037",
      "authors": [
        "Buqing Xu",
        "Mengming Li",
        "Zhicheng Guo",
        "Zhiyao Xie"
      ],
      "categories": [
        "cs.AR",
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
        "sota"
      ],
      "star_quote": "resulting designs achieve 4.15%--16.75% geometric mean IPC speedups over their initial designs",
      "signals": [],
      "headline": "エージェントによる設計進化によりCPUハードウェア・プリフェッチャの性能を最大16.7%向上",
      "what": "実行時のエビデンスに基づいてハードウェア・プリフェッチャの設計を自動進化させるエージェントフレームワーク SEED を提案しています。命令ごとの指標やアクセスパターンを分析し、パターン認識、トリガー、メタデータ、フィードバックの4方向から既存のSOTA設計を改良します。",
      "enables": "TriangelやBertiなどの既存SOTAプリフェッチャを進化させ、SPEC CPU2006などのベンチマークで幾何平均4.15%から16.75%のIPC向上を達成しました。未知のワークロードに対しても高い汎用性を示します。",
      "why_it_matters": "高度な専門知識が必要だったハードウェア回路の最適化を、AIエージェントが解釈可能な根拠に基づいて効率的に行えることを実証しました。",
      "tags": [
        "アーキテクチャ",
        "AI",
        "最適化"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.27924",
      "title": "What Limits Few-Step Diffusion Bridge Sampling?",
      "url": "https://arxiv.org/abs/2612.27924",
      "pdf": "https://arxiv.org/pdf/2612.27924",
      "authors": [
        "Sankarshana Venugopal",
        "Mohammad Mostafavi",
        "Jonghyun Choi"
      ],
      "categories": [
        "cs.CV",
        "cs.LG"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027 (Main Technical Track). 17 pages, 3 figures, including technical appendices",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "These results give High-Order Bridge Samplers (HOBS), which use a single configuration",
      "signals": [],
      "headline": "拡散ブリッジサンプリングのノード配置最適化による高品質な画像生成アルゴリズムHOBS",
      "what": "拡散ブリッジモデルのサンプラーを、デノイザーの重み付き積分近似として解析し、評価ノードの配置が性能に与える影響を特定しています。この理論的解析に基づき、数値計算されたモーメントと最適なノード配置を組み合わせたHigh-Order Bridge Samplers (HOBS)を提案しました。",
      "enables": "8回のネットワーク評価（NFE）において、既存の強力な手法（DBIM-3やDBMSolver）と比較してFIDを6.7%から47.4%改善することに成功しました。",
      "why_it_matters": "サンプラー設計における座標選択や補間基底、ノード配置の影響を分離して理解できるようになり、少ないステップ数での高品質なサンプリングが可能になります。",
      "tags": [
        "拡散モデル",
        "画像生成",
        "サンプリング効率化"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28671",
      "title": "SpikeRWKV: Efficient Spatiotemporal Representation Learning with Receptance Weighted Key-Value Modeling for Spiking Vision",
      "url": "https://arxiv.org/abs/2612.28671",
      "pdf": "https://arxiv.org/pdf/2612.28671",
      "authors": [
        "Yusen Qiu",
        "Long Chen",
        "Jiangrong Shen",
        "Hongming Xu",
        "Shuo Yu",
        "Qi Xu"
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
        "new"
      ],
      "star_quote": "we propose SpikeRWKV, which performs joint spatiotemporal modeling through weighted",
      "signals": [],
      "headline": "SpikeRWKV：重み付きキー・バリュー再帰による効率的な時空間表現学習とイベント認識",
      "what": "イベントベースビジョンのためのスパイクニューラルネットワーク（SNN）において、RWKVのWKV再帰構造を応用したSpikeRWKVを提案しています。空間的な双方向WKVスキャンと時間的なTemporal WKV SCANを組み合わせ、線形計算量でのグローバルな時空間モデリングを実現します。",
      "enables": "CIFAR10-DVSやN-Caltech101で最高精度を達成し、ImageNet-1Kでも約16.6Mのパラメータ予算で強力な性能を示しました。",
      "why_it_matters": "計算コストの高いSpiking Transformerの自己注意機構に代わり、SNNの低消費電力性とRWKVの効率性を両立させることで、実用的なエッジAI応用への道を拓きます。",
      "tags": [
        "スパイクニューラルネットワーク",
        "RWKV",
        "イベントベースビジョン"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29391",
      "title": "Training Thermodynamic Language Models for Code by Semantic Mutational Learning",
      "url": "https://arxiv.org/abs/2612.29391",
      "pdf": "https://arxiv.org/pdf/2612.29391",
      "authors": [
        "Sai T. Reddy",
        "Evangelos Stamkopoulos",
        "Th\\'eo Schifferli",
        "Thomas Bikias"
      ],
      "categories": [
        "cs.AI",
        "q-bio.BM"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Complete 1-to-1 bilingual code/molecular manuscript (Supplementary File S3) and code: [https://github.com/Reddy-BIIE-ETHZ/codeTLM](https://github.com/Reddy-BIIE-ETHZ/codeTLM) ; weights and 91.1M-variant benchmark: [https://huggingface.co/SFM-BIIE-ETHZ](https://huggingface.co/SFM-BIIE-ETHZ)",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "trained in 99.8 GPU-hours by semantic mutational learning",
      "signals": [],
      "headline": "コードのセマンティックな変異学習により生成の正確性を高めるThermodynamic Language Model",
      "what": "LLMの負の対数確率を自由エネルギー、Softmaxアテンションをボルツマン分布とみなす「計算熱力学」の概念に基づき、凍結済みLLMに軽量なペアワイズセマンティック学習ヘッドを統合したcodeTLMを提案しています。コードの構文的な流暢さだけでなく、仕様に対する適合性を予測します。",
      "enables": "コードの実行なしに、LLMによる「流暢な幻覚（hallucinations）」を識別し、初回回答の成功率を20.0%から56.2%へ向上させ、LLM-judgeの呼び出しを43%削減しました。",
      "why_it_matters": "計算コストを抑えつつ、プログラムがテストをパスするかどうかを実行前に高精度で予測・修正できるため、コード生成モデルの信頼性と効率が向上します。",
      "tags": [
        "コード生成",
        "熱力学モデル",
        "LLMの信頼性"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28884",
      "title": "SieveTok: Stateless, Exact GPU Tokenization for Batch and Online Workloads",
      "url": "https://arxiv.org/abs/2612.28884",
      "pdf": "https://arxiv.org/pdf/2612.28884",
      "authors": [
        "Zhenyu Zhang",
        "Zhichao Cao"
      ],
      "categories": [
        "cs.DC",
        "cs.CL",
        "cs.LG",
        "cs.PF"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages (12-page main text, references, and appendices), 10 figures, 11 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "SieveTok builds on two observations: over 90% of regex-split pieces are already single vocabulary tokens",
      "signals": [],
      "headline": "GPU上で100 GB/sを超える超高速かつ完全一致なトークナイザSieveTok",
      "what": "BPE形式などのトークナイズ処理を、ステートレスにGPUで実行するSieveTokを開発しました。並列正規表現マスクと、90%以上のピースが単一トークンであるという観察に基づくL2ルックアップにより、CPUに依存しない高速化を実現しています。",
      "enables": "既存のGPUトークナイザより13.5～19.5倍速い100 GB/s以上のスループットを達成し、8枚のGPUサーバーで毎秒最大710億トークンの処理が可能です。",
      "why_it_matters": "LLM推論のKVキャッシュやルーターでのハッシュ値利用に必要な「完全一致（bit-for-bit exact）」を保ちつつ、トークナイズを計算のボトルネックから解消します。",
      "tags": [
        "GPU高速化",
        "トークナイズ",
        "分散システム"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.27736",
      "title": "Inference Scaling",
      "url": "https://arxiv.org/abs/2612.27736",
      "pdf": "https://arxiv.org/pdf/2612.27736",
      "authors": [
        "Xiangyu Chang",
        "Min Zhao",
        "Zichun Ye",
        "Zili Wang",
        "Jianhai Luan",
        "Yanzhi Yi"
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
      "star_quote": "we propose Inference Scaling, a training-free algorithm applying multi-sample feedback directly to the current problem with frozen weights",
      "signals": [],
      "headline": "モデルの重みを更新せず、推論時の計算量と探索を制御して性能を向上させるInference Scaling",
      "what": "推論時に計算リソースを追加投入して、複雑なタスクの回答精度を高めるトレーニングフリーのアルゴリズムです。生成過程をステージに分け、複数の接頭辞（prefix）候補を並列探索・スコアリングし、弱い枝を刈り込みながら最適な解答を導きます。",
      "enables": "数学やコーディングなど7つのベンチマークで、Best-of-Nやビームサーチ等の既存手法を上回り、モデルの重みを更新した強化学習モデルに匹敵する性能を、未学習のベースモデルで引き出しました。",
      "why_it_matters": "モデルの再学習なしに、推論時の計算戦略（Scaling Law）のみでモデルの知的能力を大幅に拡張できることを証明しました。",
      "tags": [
        "推論スケーリング",
        "LLM",
        "探索アルゴリズム"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28083",
      "title": "Connecting the Points: Trajectory-Constrained Inference for Event-Based Tiny Object Detection",
      "url": "https://arxiv.org/abs/2612.28083",
      "pdf": "https://arxiv.org/pdf/2612.28083",
      "authors": [
        "Wuzhou Quan",
        "Fulong Cai",
        "Liqun Cao",
        "Wen Guo",
        "Mingqiang Wei"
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
      "star_quote": "On EV-UAV, TraCE achieves 89.61% IoU, exceeding the best competing method by 10.59 percentage points.",
      "signals": [],
      "headline": "軌跡ジオメトリの明示的モデリングによるイベントベース微小物体検出手法TraCE",
      "what": "スパースで断続的な応答しか得られないイベントベースの微小物体検出に対し、軌跡の幾何学的整合性を直接検出プロセスに組み込むTraCEを提案しています。過去のイベントを動的に検索するMCHRと、幾何学的に一貫した候補のみをリンクするTCDデコーディングから構成されます。",
      "enables": "EV-UAVデータセットにおいて89.61%のIoUを達成し、最良の既存手法を10.59ポイント上回りました。未知のテストセットへの汎用性も21ポイント以上の改善を示しています。",
      "why_it_matters": "分類スコアだけに頼らず、物体の動きの軌跡（Trajectory）を証拠として活用することで、ノイズに埋もれた微小なターゲットを正確に捉えられます。",
      "tags": [
        "物体検出",
        "イベントベースカメラ",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28135",
      "title": "TeDiff: Test-Time Diffusion for Open-Set 2D-3D Cross-Modal Retrieval",
      "url": "https://arxiv.org/abs/2612.28135",
      "pdf": "https://arxiv.org/pdf/2612.28135",
      "authors": [
        "Xianhe Li",
        "Jie Yu",
        "Wenjie Wang",
        "Xinwei He",
        "Yulong Wang"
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
      "comment": "Accepted to AAAI 2027",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "In this paper, we first introduce a novel open-set 2D-3D cross-modal retrieval task.",
      "signals": [],
      "headline": "テスト時の特徴拡散により未知カテゴリの検索精度を向上させるTeDiff",
      "what": "オープンセット環境での2D-3Dクロスモーダル検索のためのフレームワークです。テスト時にギャラリー側の近傍グラフを構築して特徴拡散（Feature Diffusion）を行うことで、学習時には存在しなかった未知カテゴリへのセマンティックシフトを緩和します。",
      "enables": "OS-MN10-CMRベンチマーク等で、既存手法を24.36%以上上回る大幅なmAP向上を達成し、2D画像と3D点群の間のモーダルギャップを効果的に埋めることができました。",
      "why_it_matters": "従来の「既知カテゴリのみ」の検索から、実世界のような「未知の物体」が含まれる環境でも高精度な検索が可能な2D-3D連携を実現します。",
      "tags": [
        "クロスモーダル検索",
        "3Dビジョン",
        "オープンセット学習"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28436",
      "title": "RTLStrategist: Task-Adaptive and Revisable Workflow Strategies for Multi-Agent RTL Generation",
      "url": "https://arxiv.org/abs/2612.28436",
      "pdf": "https://arxiv.org/pdf/2612.28436",
      "authors": [
        "Shukai Liu",
        "Yu Zhou",
        "Qimin Xu",
        "Siyu Wang",
        "Cailian Chen",
        "Xinping Guan"
      ],
      "categories": [
        "cs.AI",
        "cs.AR",
        "cs.MA"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027 (Main Technical Track). Full version including technical appendices (23 pages). Code: https://github.com/IWIN-xCPS/RTLStrategist",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "RTLStrategist establishes a new state of the art among the evaluated agentic RTL systems",
      "signals": [],
      "headline": "タスクに応じたワークフローを自動設計・修正するマルチエージェントRTL生成システム",
      "what": "ハードウェア記述言語（RTL）の生成において、タスクのリスクや制約を考慮してエージェントの連携ワークフロー（WorkflowSpec）を動的に設計するRTLStrategistを提案しています。EDAツールの実行結果をフィードバックとして受け取り、ワークフロー自体を修正（Replanning）する機能を備えています。",
      "enables": "VerilogEval-v2-extベンチマークで94.58%のPass@1を達成し、既存のマルチエージェント手法と比較して、トークン使用量を60.4%削減しつつ精度を10ポイント以上向上させました。",
      "why_it_matters": "固定された手順ではなく、回路設計特有の厳しい制約（タイミング、プロトコル等）に合わせて「解き方」自体を最適化する高度な自動設計が可能です。",
      "tags": [
        "AIエージェント",
        "ハードウェア設計",
        "LLM"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28815",
      "title": "Denoising L\\'evy Scores for Generative Modeling",
      "url": "https://arxiv.org/abs/2612.28815",
      "pdf": "https://arxiv.org/pdf/2612.28815",
      "authors": [
        "Chengyu Liu",
        "Zheyuan Lai",
        "Yuanfei Huang",
        "Xiang Zhou"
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
      "star_quote": "we retain Gaussian perturbations and introduce L\\'evy Langevin correctors (LLCs) only at sampling step.",
      "signals": [],
      "headline": "Lévyジャンプを導入したスコアベース生成モデルによるマルチモーダル分布の効率的再現",
      "what": "拡散モデルのサンプリング過程において、ブラウン運動に加えてLévyジャンプ（非連続な大きな遷移）を組み込んだGaussian-Lévy Score Model (GLSM)を提案しています。サンプリング時のみ「Lévy Langevinコレクター」を導入し、データ分布の不連続な領域間を効率的に移動させます。",
      "enables": "合成データの多峰性分布において、ブラウン運動型サンプラーと同じ計算予算でW1エラーを最大9.4倍削減し、CIFAR-10-LTなどの不均衡データセットでも高い忠実度を達成しました。",
      "why_it_matters": "従来の拡散モデルが苦手とする「離れた領域間の移動」を数学的に効率化でき、少ないステップ数でより正確な生成が可能になります。",
      "tags": [
        "生成AI",
        "拡散モデル",
        "サンプリングアルゴリズム"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29037",
      "title": "DirectAct: Action Experts Can Just Predict the Action Chunk without Denoising",
      "url": "https://arxiv.org/abs/2612.29037",
      "pdf": "https://arxiv.org/pdf/2612.29037",
      "authors": [
        "Yuanhao Guo",
        "Junhao Tan",
        "Hejun Zhang",
        "Boxuan Dong",
        "Bin Xiao",
        "Junyi Hu"
      ],
      "categories": [
        "cs.RO",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "28 pages, 15 figures, 21 tables. Code: https://github.com/iPPLab/DirectAct",
      "hf_upvotes": 17,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce DirectAct, a deterministic approach that preserves the architecture of both the conditioning backbone and the action expert.",
      "signals": [],
      "headline": "反復的なデノイジングなしで動作チャンクを直接予測する高速なロボット制御DirectAct",
      "what": "WAM（世界行動モデル）やVLA（視覚言語アクションモデル）において、拡散モデルのような反復的なデノイジングを介さず、アクションチャンクを直接決定論的に予測する手法です。既存のネットワーク構造を維持したまま、単一の順伝播で動作を生成します。",
      "enables": "RoboTwinなどのベンチマークにおいて、10ステップの拡散モデルベース手法とほぼ同等の成功率を維持しながら、アクション生成を約7.7～9.5倍、推論全体を約1.2～2倍高速化しました。",
      "why_it_matters": "ロボット制御において計算コストの高い拡散プロセスを省略しても、十分な制御精度が確保できることを示し、リアルタイム性の向上に寄与します。",
      "tags": [
        "ロボティクス",
        "VLA",
        "高速推論"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29437",
      "title": "Joint Discrete Diffusion",
      "url": "https://arxiv.org/abs/2612.29437",
      "pdf": "https://arxiv.org/pdf/2612.29437",
      "authors": [
        "Andreas Bjerregaard",
        "Ole Winther"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "venues": [
        "ICLR"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at ICLR 2027. Code: https://github.com/yhsure/joint-discrete-diffusion",
      "hf_upvotes": 4,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce joint discrete diffusion (JoDD), which adds a small linear-chain conditional random field (CRF) head to a frozen diffusion backbone",
      "signals": [],
      "headline": "離散拡散言語モデルの品質を向上させるジョイントトークン分布モデリングJoDD",
      "what": "離散拡散モデル（Discrete Diffusion）において、各トークンを独立にサンプリングするのではなく、軽量なCRF（条件付き確率場）ヘッドを追加してトークン間の相関を同時にモデル化する手法「Joint Discrete Diffusion (JoDD)」を提案しています。",
      "enables": "半分のサンプリングステップ数で既存モデルと同等の品質を達成（スループット1.9倍向上）し、数学やコーディングなどの難易度の高いタスクにおいても、ファインチューニングされたモデルに匹敵する精度を実現しました。",
      "why_it_matters": "離散拡散モデルの弱点であった「低ステップ時の品質低下」を克服し、並列生成の利点を活かした高速かつ高精度なテキスト生成を可能にします。",
      "tags": [
        "LLM",
        "離散拡散モデル",
        "高速生成"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.25705",
      "title": "Coop3rSLAM: Infrastructure-less Cooperative SLAM with Feed-forward 3D Reconstruction Priors",
      "url": "https://arxiv.org/abs/2612.25705",
      "pdf": "https://arxiv.org/pdf/2612.25705",
      "authors": [
        "Justin Yue",
        "Anatulya Nandi",
        "Neda Farahmandi",
        "Stanley Lew",
        "Xiang Chen",
        "Jiasi Chen"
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
      "star_quote": "Coop3rSLAM achieves the lowest overall error (5.80 cm ATE RMSE), improving global map accuracy by 32.3%-65.7% over decentralized baselines",
      "signals": [],
      "headline": "基盤モデルの3D復元を利用し、インフラ不要で高精度な協調SLAMを実現するCoop3rSLAM",
      "what": "分散型C-SLAMにおいて、ビジョン基盤モデルによる高密度な3D復元を事前知識として活用するフレームワークです。各エージェントの軌道最適化を分離し、ピア間のキーフレームを直接ローカルマップに再位置決めすることで、軽量な位置合わせを実現します。",
      "enables": "パブリックベンチマークにおいて誤差5.80 cm（ATE RMSE）を達成し、既存の分散型手法と比較してマップ精度を32.3%から65.7%向上させました。データ通信量を2.7倍から43.2倍削減しつつ、中央集中型システムと同等以上の精度を維持しています。",
      "why_it_matters": "エージェント間の制約による誤差の蓄積を回避し、実用的な通信帯域で高精度な協調マップ構築を可能にしました。",
      "tags": [
        "ロボティクス",
        "SLAM",
        "分散システム"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.25731",
      "title": "O-MoE: Oblivious Mixture-of-Experts in Confidential LLM Inference",
      "url": "https://arxiv.org/abs/2612.25731",
      "pdf": "https://arxiv.org/pdf/2612.25731",
      "authors": [
        "Yucheng Fu (University of Virginia)",
        "Tianyao Gu (Carnegie Mellon University)",
        "Andrew Krapivin (Carnegie Mellon University)",
        "Rui Zhao (University of Virginia)",
        "Tingfeng Lan (University of Virginia)",
        "Hanshen Xiao (Purdue University)"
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
      "star_quote": "O-MoE, an oblivious inference framework for MoE models in heterogeneous CPU-GPU confidential computing.",
      "signals": [],
      "headline": "機密計算環境下でMoEモデルのアクセスパターン漏洩を防ぐ高速推論フレームワークO-MoE",
      "what": "CPU-GPU混成の機密計算環境において、MoEモデルのエキスパート重みへのアクセス履歴からプロンプトが漏洩するのを防ぐ oblivious inference（秘匿推論）手法です。SIMD命令を用いた oblivious routing カーネルと、スクアッドルートORAMの適応により、メモリアクセスパターンを隠蔽します。",
      "enables": "80Bから400Bパラメータのモデルにおいて、プリフィルを既存手法の59倍から113倍、デコーディングを57倍から107倍高速化しました。AMD SEV-SNPとNVIDIA H100を組み合わせた環境で、実用的な時間での秘匿推論を可能にします。",
      "why_it_matters": "MoEの重みオフロードに伴うサイドチャネル攻撃の脅威を、大幅なオーバーヘッドなしに解消しました。",
      "tags": [
        "セキュリティ",
        "LLM",
        "機密計算"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26162",
      "title": "Ocyroe: Learning and Verifying Draft Trees for Long-Horizon Speculative Decoding",
      "url": "https://arxiv.org/abs/2612.26162",
      "pdf": "https://arxiv.org/pdf/2612.26162",
      "authors": [
        "Hui Zeng",
        "Xinran Wei",
        "Wenxuan Hou",
        "Zixiang Wei",
        "Xuwen Xiang",
        "Hui Li"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 4 figures, 11 tables. Code: https://github.com/hzeng2000/Ocyroe",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Ocyroe consistently achieves the highest acceptance length and delivers up to 4.19x lossless speedup over autoregressive decoding",
      "signals": [],
      "headline": "ドラフト木のキャリブレーションと検証処理の分離により投機的デコーディングを最大4.19倍高速化",
      "what": "長文生成における投機的デコーディングのボトルネックを解消するフレームワーク Ocyroe を提案しています。ドラフトモデルの学習にソフトターゲット分布の蒸留を用い、検証時にはAttentionをプレフィックスパスとサフィックスパスに分解してマスク計算の負荷を軽減します。",
      "enables": "推理、コーディング、エージェントの各タスクにおいて、Qwen3モデル群で最大4.19倍の可逆（lossless）高速化を達成しました。特に長いコンテキストや並列サービングにおいて高いアクセプタンス長を維持します。",
      "why_it_matters": "従来のドラフトツリー手法が抱えていた、確率の不一致とAttention計算の肥大化という課題を克服しました。",
      "tags": [
        "LLM",
        "投機的デコーディング",
        "推論加速"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26460",
      "title": "Legendre Flow Matching: Compact Generative Modeling of Irregular Time Series",
      "url": "https://arxiv.org/abs/2612.26460",
      "pdf": "https://arxiv.org/pdf/2612.26460",
      "authors": [
        "Michail Spitieris",
        "Massimiliano Ruocco"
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
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Legendre Flow Matching (LFM), which models the distribution of time-series windows in the coefficient space of a truncated Legendre expansion.",
      "signals": [],
      "headline": "不規則な時系列データをルジャンドル展開係数空間でモデル化するLegendre Flow Matching",
      "what": "時系列データを生のシーケンスではなく、切り出された時間窓のルジャンドル多項式展開の係数として扱う生成モデルです。オートエンコーダを使わず固定の最小二乗写像で係数に投影し、その係数上の速度場をMLPでモデル化します。",
      "enables": "不完全な観測データ（欠損率30-50%）に対しても頑健な予測と生成が可能で、完全に観測された場合でも既存の強力なベースラインに匹敵、あるいはそれを上回る精度を達成しました。座標が解釈可能であり、連続時間基底によりサンプリング間隔の不規則性にも対応します。",
      "why_it_matters": "高コストなシーケンスアーキテクチャや規則的なグリッドを必要とせず、簡潔な構造で実用的な時系列生成と予測を統合しました。",
      "tags": [
        "時系列",
        "Flow Matching",
        "予測"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26601",
      "title": "Implicit Neural Tokenizers",
      "url": "https://arxiv.org/abs/2612.26601",
      "pdf": "https://arxiv.org/pdf/2612.26601",
      "authors": [
        "Benjamin Minixhofer",
        "Clara Meister",
        "Omer Goldman",
        "Anna Korhonen",
        "Edoardo M. Ponti"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 6,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Implicit Neural Tokenizers (INTs), neural surrogates for subword tokenizers.",
      "signals": [],
      "headline": "既存LLMのトークナイザーを訓練可能なニューラルモデルに置き換えるINTs",
      "what": "サブワード・トークナイザーの代わりとなるニューラルサロゲート Implicit Neural Tokenizers (INTs) を提案しています。言語モデルの損失に基づき強化学習でエンドツーエンドに学習可能でありながら、既存のサブワードベースのLLMアーキテクチャと互換性を持ちます。",
      "enables": "既存の固定トークナイザーが苦手とする文字理解、ロングコンテキスト、数学、コーディングなどのタスクで精度を改善しました。また、ドメイン特化の効率改善（トークナイザー転送）を、手動の設計なしに自動化できます。",
      "why_it_matters": "サブワードLLMのスケーラビリティを維持したまま、トークナイゼーションに起因する課題をニューラルに解決する道を示しました。",
      "tags": [
        "LLM",
        "NLP",
        "トークナイザー"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.25179",
      "title": "AlignDiag: Stage-Aware Multi-Source Diagnosis for Cross-Hardware Training Migration",
      "url": "https://arxiv.org/abs/2612.25179",
      "pdf": "https://arxiv.org/pdf/2612.25179",
      "authors": [
        "Tianyi Zhou",
        "Zhixin Wang",
        "Junwei Chen",
        "Siyuan Feng"
      ],
      "categories": [
        "cs.DC",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 4 figures, 3 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce AlignDiag, the first staged multi-source diagnostic framework for training migration.",
      "signals": [],
      "headline": "ハードウェア移行に伴うLLM学習の数値的不一致とバグを98.6%の精度で識別・診断",
      "what": "異なる世代やベンダーのアクセラレータ間での学習移行時に発生する数値的ドリフトと、深刻なエラーを区別する多段階診断フレームワーク AlignDiag を提案しています。エビデンスライブラリと半自動化されたルールに基づき、反復的な介入によって複数のエラー源を特定します。",
      "enables": "5,861個の比較ペアを用いた評価において、許容可能なドリフトと深刻な故障を98.61%の精度で識別しました。また、従来の一時的なスキャンと比較して診断回数を36.0%削減しつつ、エラー源の完全な特定を実現しました。",
      "why_it_matters": "ハードウェアの多様化が進む中、モデルの再現性と信頼性を担保するための実用的なデバッグ基盤を提供します。",
      "tags": [
        "分散学習",
        "デバッグ",
        "インフラ"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26905",
      "title": "ACES: Specializing Query Engines with AI Agents under Assumption Contracts",
      "url": "https://arxiv.org/abs/2612.26905",
      "pdf": "https://arxiv.org/pdf/2612.26905",
      "authors": [
        "Chenyang Zhang",
        "Baotong Lu",
        "Ruize Tang",
        "Tianzheng Wang",
        "Chen Xu",
        "Qi Chen"
      ],
      "categories": [
        "cs.DB",
        "cs.AI",
        "cs.MA",
        "cs.SE"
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
      "star_quote": "ACES generates engines that correctly exploit 67.9%-85.8% of assumptions versus at most 26.8% for prior",
      "signals": [],
      "headline": "仮定契約（Assumption Contracts）によりAIエージェントがワークロード特化型クエリエンジンを高速化",
      "what": "特定のデータプロパティや仮定を明示的な契約として定義し、AIエージェントがそれを活用してクエリエンジンを最適化するシステム ACES を提案しています。抽象リレーショナル仮定モデルを用いることで、過剰な特殊化による誤りを防ぎつつ、仮定に基づいたコード生成を行います。",
      "enables": "TPC-Hベンチマークにおいて、既存手法の最大26.8%に対し、67.9%〜85.8%の仮定を正しく活用しました。DuckDBに対して最大23.9倍、既存のエージェント手法に対して2.1倍〜5.9倍の幾何平均スピードアップを達成しました。",
      "why_it_matters": "AIによるコード生成において「暗黙の仮定」による正確性の欠如を、形式的な契約によって解決し、大幅な性能向上を実現しました。",
      "tags": [
        "データベース",
        "AIエージェント",
        "最適化"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.25630",
      "title": "AgenticGlobalizer: LLM-Assisted Recovery of Global Constraints from MIP Models",
      "url": "https://arxiv.org/abs/2612.25630",
      "pdf": "https://arxiv.org/pdf/2612.25630",
      "authors": [
        "Jip J. Dekker",
        "Edward Lam",
        "Pierre Le Bodic",
        "Peter J. Stuckey",
        "Allen Z. Zhong"
      ],
      "categories": [
        "cs.AI",
        "math.OC"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "18 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "presents an agentic loop based on large language models (LLMs) that reformulates a MIP model in MPS format into a MiniZinc model that uses global constraints",
      "signals": [],
      "headline": "混合整数計画問題をLeanで検証されたルールにより制約プログラミングへ自動変換し求解を改善",
      "what": "線形制約のみの混合整数計画（MIP）モデルを、高水準な構造を持つ制約プログラミング（CP）モデルにLLMエージェントが再定式化する AgenticGlobalizer を提案しています。変換ルールはLeanで数学的に正当性が証明され、決定論的なアルゴリズムとして実行されます。",
      "enables": "MIPLIB 2017の未解決問題のうち24題を解決し、81題の下限値を更新しました。生成された全ての解は厳密な有理数演算で検証され、MIPLIBの許容範囲内で全ての制約を満たしています。",
      "why_it_matters": "AIが単にコードを書くのではなく、数学的な証明に基づいた変換ルールを導出することで、数理最適化の性能を安全かつ大幅に向上させました。",
      "tags": [
        "数理最適化",
        "AIエージェント",
        "形式検証"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26137",
      "title": "TideCache: Training-free KV Caching for Insertion-Deletion Editing in Diffusion Language Models",
      "url": "https://arxiv.org/abs/2612.26137",
      "pdf": "https://arxiv.org/pdf/2612.26137",
      "authors": [
        "Dongjin Lee",
        "Che Hyun Lee",
        "Sungroh Yoon"
      ],
      "categories": [
        "cs.CL",
        "cs.AI",
        "cs.LG"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027. Extended version with appendices. 16 pages, 10 figures",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "TideCache, the first training-free KV caching architecture specifically designed for insertion-deletion editing in variable-length DLMs.",
      "signals": [],
      "headline": "拡散言語モデルの動的な編集に対応する学習不要のKVキャッシュ技術 TideCache",
      "what": "可変長トークンの挿入・削除を行う拡散言語モデル (DLM) 向けのKVキャッシュ・アーキテクチャです。編集によって生じる相対的な位置情報のずれ（Rotary Embeddingの位相のずれ）を正確に補正し、双方向コンテキストの変化に伴う表現の乖離をリフレッシュします。",
      "enables": "コードの穴埋めタスクにおいて、再計算と同等の精度を維持しつつ計算量を最大8.5倍削減しました。逐次的な編集タスクでも3.5〜4.2倍の計算量削減を達成しています。",
      "why_it_matters": "従来は困難だった「動的に長さが変わる非自己回帰生成」におけるKVキャッシュの再利用を可能にし、DLMの推論効率を劇的に改善しました。",
      "tags": [
        "LLM",
        "推論加速",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26352",
      "title": "Any CLUE Wheres WALDO?: Golden Circuit-Free Standard Cell Localization and Classification from Noisy IC SEM Images",
      "url": "https://arxiv.org/abs/2612.26352",
      "pdf": "https://arxiv.org/pdf/2612.26352",
      "authors": [
        "Tishya Sarma Sarkar",
        "Shivam Choudhury",
        "Abhishek Chakraborty",
        "Sarani Bhattacharya",
        "Marc St\\\"ottinger",
        "Steffen Reith"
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
      "star_quote": "first work to localize, classify and infer the logic-cell map of an IC directly from noisy SEM images without a priori knowledge of the golden circuit.",
      "signals": [],
      "headline": "設計図（GDSII）なしでICのSEM画像から標準セルマップを直接復元する CLUE for WALDO",
      "what": "ノイズの多い電子顕微鏡（SEM）画像から、ICの標準セル配置を推定するエンドツーエンドのパイプラインです。電源レールの局所化、ゼロショットセグメンテーションによるセル抽出、そして教師なし分類を組み合わせることで、設計データなしに論理回路の構造を推定します。",
      "enables": "IHP 130nmやSkyWater 130nmなどのプロセスにおいて、セルの局所化で0.839 AP50、分類で80%のトップ1精度を達成しました。28nmから90nmまでの複数のノードに対しても高い汎用性を示しています。",
      "why_it_matters": "設計図面（Golden GDSII）を前提としないハードウェア・リバースエンジニアリングを可能にし、製造されたICの信頼性検証を自動化する道を開きました。",
      "tags": [
        "ハードウェアセキュリティ",
        "画像認識",
        "IC解析"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.27098",
      "title": "Skydive Duo: Bridge, Don't Swallow -- A Differentiable Latent Harness for Frozen-LM Multimodality and Full-Duplex Speech",
      "url": "https://arxiv.org/abs/2612.27098",
      "pdf": "https://arxiv.org/pdf/2612.27098",
      "authors": [
        "Qize Yu",
        "Ziteng Cui",
        "Yue Chen",
        "Alex You",
        "Haojun Zhang",
        "Duyu Chen"
      ],
      "categories": [
        "cs.CL",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages, 6 figures, 15 tables, including appendices. Project page: https://skywalker-yqz.github.io/SkydiveDuo/ Code: https://github.com/Skywalker-yqz/SkydiveDuo Model: https://huggingface.co/Skywalker0410/SkydiveDuo",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "introduce Skydive Duo, a differentiable latent harness. Skydive Duo couples a 100% frozen LLM with a lightweight speech tower via layer-wise low-rank additive projections",
      "signals": [],
      "headline": "凍結されたLLMに低ランク射影層を追加し、全二重の音声対話やマルチモーダル統合を実現",
      "what": "LLMの重みを完全に固定したまま、軽量な音声タワーを層ごとの低ランク射影で結合する微分可能な潜在ハーネス Skydive Duo を提案しています。単一のLLMを4つの独立したストリーム（リスニング、スピーキング等）で共有し、全二重の同時対話を可能にします。",
      "enables": "更新パラメータを1%未満に抑えつつ、テキスト出力の精度を維持したまま、160msという高速な音声応答を実現しました。動画生成モデルとポリシーモデルを結合し、ロボットの操作エラーを15.0%削減するなどの応用も可能です。",
      "why_it_matters": "LLMを再学習させずに、異なる専門モデルを効率的に「橋渡し」して統合するための、柔軟で高性能なアーキテクチャを提示しました。",
      "tags": [
        "マルチモーダル",
        "音声対話",
        "LLM"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.25223",
      "title": "Zero: Programming Long-Horizon Mathematical Research Across Agents and Tools",
      "url": "https://arxiv.org/abs/2612.25223",
      "pdf": "https://arxiv.org/pdf/2612.25223",
      "authors": [
        "Nico Pelleriti",
        "Konrad Plato",
        "Max Zimmer",
        "Sebastian Pokutta"
      ],
      "categories": [
        "math.OC",
        "cs.AI",
        "cs.LG",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "29 pages, 7 figures, 11 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "proves optimality of a previously open discrete-packing instance",
      "signals": [],
      "headline": "数学研究のプロセスをワークフローとしてプログラムし、未解決問題を解決する Zero",
      "what": "数学研究の手順を実行可能なワークフローとして表現し、メタエージェントがそれを構築・修正・実行するフレームワークです。単一のエージェントではなく、研究プロセスそのものをプログラムの対象として扱います。",
      "enables": "離散パッキング問題の最適性を証明し15以上の新規構成を発見したほか、平面の5色「ほぼ彩色」問題の記録を更新（削除割合3.74%→3.5%以下）するなど、複数の未解決問題や数学的課題で成果を上げました。",
      "why_it_matters": "数学研究をエージェントへの個別指示から、ツールと連携したスケーラブルなエンジニアリングプロセスへと移行させる可能性を示しました。",
      "tags": [
        "数学",
        "AIエージェント",
        "自動研究"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "url": "https://arxiv.org/abs/2612.28817",
      "pdf": "https://arxiv.org/pdf/2612.28817",
      "authors": [
        "Haoyuan Chen",
        "Shuo Liang",
        "Hexin Wang",
        "Yixing Ma",
        "Zhongjie Lao",
        "Hongzhan Lin"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "35 pages, 12 figures, 12 tables. Project page: https://www.cardinal-agi.com/benchmark/arc-agi-3d",
      "hf_upvotes": 69,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲69"
      ],
      "headline": "抽象的な目標からの3D環境タスク実行能力を測定するARC-AGI-3Dベンチマーク",
      "what": "3Dシミュレーション環境において、抽象的な指示から物理法則に基づいたタスクを実行する能力を評価するベンチマークです。12のシーンと48のタスクを含み、高レベルな意思決定と、関節レベルのネイティブ制御の両面からエージェントを評価します。",
      "enables": "人間が88.1%のタスクを解決したのに対し、現在の最高レベルのAIエージェントでも45.8%の成功にとどまることが明らかになり、抽象目標の理解と緊急時の対応に大きな課題があることが示されました。",
      "why_it_matters": "視覚的インタラクションを通じた論理的推論と物理的操作を統合した評価が可能になり、より人間に近いAGIの開発に向けた指標となります。",
      "tags": [
        "ロボティクス",
        "AGIベンチマーク",
        "3Dシミュレーション"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29160",
      "title": "ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices",
      "url": "https://arxiv.org/abs/2612.29160",
      "pdf": "https://arxiv.org/pdf/2612.29160",
      "authors": [
        "Zhixuan Liu",
        "Ziyue Xu",
        "Yixing Zhang",
        "Zhuoyu Wu",
        "Yufan Deng",
        "Ruiyang Si"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 61,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲61"
      ],
      "headline": "コンシューマデバイスで1.6兆パラメータ規模のLLMを動作させるプライバシー配慮型システムESPA",
      "what": "ノートPCやスマホで巨大モデルを動かすため、階層的なエキスパートキャッシュ（LUMI）や増分キャッシュ再利用（Log-Structured Context）を用いた最適化フレームワークです。メモリ階層全体に重みを分散し、データ移動と計算を高度にオーバーラップさせています。",
      "enables": "24GB GPU搭載のノートPCで1.6兆パラメータ、12GBメモリのスマホで7480億パラメータのモデルを動作させ、既存のoMLXと比較して最大15倍のデコード速度を達成しました。",
      "why_it_matters": "機密性の高い個人データをクラウドに送ることなく、手元のデバイスで世界最高峰レベルの巨大AIモデルを実用的な速度で利用可能にします。",
      "tags": [
        "オンデバイスAI",
        "巨大言語モデル",
        "プライバシー"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29238",
      "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
      "url": "https://arxiv.org/abs/2612.29238",
      "pdf": "https://arxiv.org/pdf/2612.29238",
      "authors": [
        "Juanxi Tian",
        "Jiadong Hou",
        "Xin Lin",
        "Baiang Li",
        "Boxue Yang",
        "Hanqing Wang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "74 pages, 14 figures, 19 tables. Project page: https://openenvision.org/WorldAtlas ; Code: https://github.com/OpenEnvision/WorldAtlas",
      "hf_upvotes": 56,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲56"
      ],
      "headline": "世界モデルの一貫性と物理妥当性を統合評価する大規模ベンチマークWorldAtlas",
      "what": "ビデオ生成、カメラ制御、3D/4D生成など、異なるパラダイムの「世界モデル」を同一のプロトコルで比較・評価する統合ベンチマークです。生成品質に加え、時空間的一貫性、物理的な妥当性、制御性を多角的に測定します。",
      "enables": "44種類のモデルの評価を通じ、視覚的な美しさとカメラ制御や物理法則の維持がしばしばトレードオフの関係にあること、特に長時間の生成では行動に対する忠実度が著しく低下することを定量的に明らかにしました。",
      "why_it_matters": "見かけの画質に惑わされない、真の「世界知能」としての性能を評価するための客観的な基準を提供します。",
      "tags": [
        "世界モデル",
        "ベンチマーク",
        "ビデオ生成"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29132",
      "title": "Recurva: Explicit Recursive Self-Improvement via Nested Loops",
      "url": "https://arxiv.org/abs/2612.29132",
      "pdf": "https://arxiv.org/pdf/2612.29132",
      "authors": [
        "Yilong Xu",
        "Zilin Wang",
        "Hangyu Ran",
        "Shuangjie Fan",
        "Zhuang Yu",
        "Minrui Xu"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 47,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲47"
      ],
      "headline": "再帰的自己改善（RSI）プロセスの設計・デバッグを可能にするフレームワークRecurva",
      "what": "AIが自らの性能だけでなく改善メカニズムそのものを強化する「再帰的自己改善」を、明示的に入れ子状のループ構造として実装・監査できるインフラです。学習に使うフィードバックと評価用データを厳密に分離し、改善の因果関係を追跡可能にします。",
      "enables": "サイバーセキュリティタスクにおいて再現率を28.47%から42.87%に向上させ、同時に「改善が汎用的なのか特定のデータにオーバーフィットしているのか」を科学的に診断可能にしました。",
      "why_it_matters": "これまで理論的・抽象的であった自己改善AIの開発を、工学的に管理された実験プロセスとして実施できるようになります。",
      "tags": [
        "自己改善AI",
        "AIエージェント",
        "システムインフラ"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.27404",
      "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
      "url": "https://arxiv.org/abs/2612.27404",
      "pdf": "https://arxiv.org/pdf/2612.27404",
      "authors": [
        "Jin Hyeon Kim",
        "Seonghu Jeon",
        "Hyunkoo Lee",
        "Tongmin Kim",
        "Junsu Kim",
        "MinSeo Kim"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "34 pages, 21 figures. Project page: https://worv-ai.github.io/COOK-E/",
      "hf_upvotes": 47,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲47"
      ],
      "headline": "実環境での人間とロボットの協調作業能力を評価する長期ベンチマークCOOK-E",
      "what": "複雑なキッチン作業を通じ、人間とロボットの協調（HRC）を評価するベンチマークです。VLMを用いた適応型人間パートナーとの連携を通じて、操作精度、計画能力、コミュニケーション、推論レイテンシの複合的な影響を測定します。",
      "enables": "GPT-6 AstraやGemini 4 Argonなどの最新エージェントを評価した結果、現状のAI・ロボットチームは人間単独の作業効率を下回っており、操作の不正確さや高いレイテンシが大きなボトルネックであることを特定しました。",
      "why_it_matters": "単独作業の評価では見えない「人間との相互作用における失敗要因」を明確にでき、真に役立つ共同作業ロボットの開発を促進します。",
      "tags": [
        "ロボティクス",
        "人間・ロボット協調",
        "VLM"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29072",
      "title": "PEAR-Go: Learning to Use Robots Efficiently",
      "url": "https://arxiv.org/abs/2612.29072",
      "pdf": "https://arxiv.org/pdf/2612.29072",
      "authors": [
        "Zigeng Chen",
        "Zhenxiong Tan",
        "Ruonan Yu",
        "Xinchao Wang"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Work in progress. Code is available at: https://github.com/czg1225/PEAR-Go",
      "hf_upvotes": 40,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲40"
      ],
      "headline": "原子タスク分割と思考コスト抑制による効率的なロボット学習手法PEAR-Go",
      "what": "ロボット操作エージェントの学習において、複雑なデモを短く検証可能な「原子タスク」に分割し、成功時の思考ステップ数に応じて報酬を調整する手法を提案しています。推論時には、完了したサブタスクの思考ログをコンテキストから削除するAction-aware Context Droppingを導入しています。",
      "enables": "LIBEROベンチマークにおいて、学習コストを80%以上、推論時のトークンコストを78%削減しながら、成功率を73.4%から76.5%に向上させました。",
      "why_it_matters": "高価なLLMベースのロボット制御において、精度を落とさずに大幅なコスト削減と計算効率化を実現できるため、実用性が極めて高いです。",
      "tags": [
        "ロボティクス",
        "強強化科学習",
        "LLM効率化"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29005",
      "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
      "url": "https://arxiv.org/abs/2612.29005",
      "pdf": "https://arxiv.org/pdf/2612.29005",
      "authors": [
        "Junjie Chen",
        "Yanbin Hao",
        "Pengyu Liu",
        "Meng Wang"
      ],
      "categories": [
        "cs.CL",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://junjie-chen.info/agentic-behavioral-perception",
      "hf_upvotes": 38,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲38"
      ],
      "headline": "二者間対話における微細な非言語的変化を検知・分析するAIエージェントSubtleLens",
      "what": "対面会話中の微かな視覚・音声の変化（個人的基準からの逸脱）を捉える「エージェント的行動知覚」という概念を提唱し、そのための解析エンジンDyadKitとテストベッドSubtleLensを開発しました。LLMがツールを用いて能動的に動画を調査し、非言語的な「シグナル」を特定します。",
      "enables": "最適化されたワークフローにより、AIエージェントが人間の専門家が指摘するような微細な行動の変化を検知し、その理由を属性付けする能力を大幅に向上させました。",
      "why_it_matters": "単なる動画のQAではなく、対話の文脈に基づいた深い行動理解が可能になり、心理学研究や高度な接客AIへの応用が期待されます。",
      "tags": [
        "非言語コミュニケーション",
        "AIエージェント",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.29408",
      "title": "AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?",
      "url": "https://arxiv.org/abs/2612.29408",
      "pdf": "https://arxiv.org/pdf/2612.29408",
      "authors": [
        "Hanoona Rasheed",
        "Mohammed Irfan Kurpath",
        "Mohamed Atef Abouelhadid",
        "Ankan Deria",
        "Diaa Addeen Abuhani",
        "Mazen Hany"
      ],
      "categories": [
        "cs.CV"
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
      "headline": "先端AIモデルが自律的に画像認識システムを構築する能力を測るAutoCV-Bench",
      "what": "モデルに直接予測させるのではなく、実用的なコンピュータビジョン（CV）の問題を解くためのデプロイ可能なコードやパイプラインを自律的に構築させる能力を評価するベンチマークです。46の応用課題が含まれ、モデルが専門家としてエージェントを導く構成も検証しています。",
      "enables": "Claude Fable 5.2やGemini 4 Neonなどのモデルが、平均して人間の専門家に匹敵する精度でCVシステムを構築できることを示し、特にモデル間の委譲によりコストを59%削減しつつ性能を向上できることを確認しました。",
      "why_it_matters": "AIは「認識器」としてだけでなく、タスクに最適化された「より優れた認識モデルを構築するエンジニア」として機能しうることを示唆しています。",
      "tags": [
        "コンピュータビジョン",
        "自律エージェント",
        "ソフトウェアエンジニアリング"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.28743",
      "title": "What Should Students of Machine Learning Still Learn?",
      "url": "https://arxiv.org/abs/2612.28743",
      "pdf": "https://arxiv.org/pdf/2612.28743",
      "authors": [
        "J\\\"org Frochte"
      ],
      "categories": [
        "cs.CY",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "9 pages, 2 figures, 1 table",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HN 60pt"
      ],
      "headline": "AIエージェント時代の機械学習教育における「判断力」と「評価」の重要性",
      "what": "AIエージェントが実装・分析作業を自律化できる2025年以降の環境において、大学の機械学習教育がどうあるべきかを論じています。ドイツの224の教育モジュールの現状調査に基づき、従来の「手法の実装」重視から、「目標設定」と「結果の判断・責任」へのシフトを提唱しています。",
      "enables": "現状の59%の授業が結果の評価を目的としていないという課題を浮き彫りにし、全ての学生に同一のエージェントを提供した上での口頭試問など、新たな5つの教育原則を提示しました。",
      "why_it_matters": "技術の自動化に伴い、エンジニアや研究者に求められるスキルのパラダイムシフトを教育の観点から明確にしています。",
      "tags": [
        "教育学",
        "機械学習",
        "AIエージェントの影響"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.27818",
      "title": "FlexShark: Maliciously Secure Mixed-Bitwidth Transformer Inference with Efficient Modulus Conversion",
      "url": "https://arxiv.org/abs/2612.27818",
      "pdf": "https://arxiv.org/pdf/2612.27818",
      "authors": [
        "Yansong Zhang",
        "Xiaojun Chen",
        "Tingyu Fan",
        "Qinghui Zhang",
        "Xudong Chen",
        "Ye Dong"
      ],
      "categories": [
        "cs.CR"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "This paper has been accepted for presentation and publication at CollaborateCom 2026 and has received the Best Paper Award",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "悪意ある攻撃者に対しても安全かつ高速な混合ビット精度Transformer推論FlexShark",
      "what": "モデルとユーザーデータのプライバシーを保護する2パーティ間秘密計算（2PC）において、計算コストを抑える混合ビット精度演算を「悪意ある設定（malicious setting）」で実現するフレームワークです。効率的な認証付き剰余変換プロトコルと演算子融合を特徴としています。",
      "enables": "既存の最新手法Sharkと比較して、前処理生成を最大4.57倍高速化し、エンドツーエンドの遅延を1.48倍、通信量を1.29倍削減することに成功しました。",
      "why_it_matters": "Transformerの高い推論コストを抑えつつ、一方が不正を試みるような厳しいセキュリティ条件下でも実用的な速度でプライバシー保護推論を可能にします。",
      "tags": [
        "秘密計算",
        "Transformer",
        "プライバシー"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.27960",
      "title": "Spectral Energy Allocation Enables Source-Free Domain Adaptation in Time Series Forecasting",
      "url": "https://arxiv.org/abs/2612.27960",
      "pdf": "https://arxiv.org/pdf/2612.27960",
      "authors": [
        "Zhimin Mei",
        "Gezheng Xu",
        "Mohammad Hossein Moslemi",
        "Ruiyi Fang",
        "Nima Hosseini Dashtbayaz",
        "Ziyan Wang"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": true,
      "workshop": false,
      "comment": "NeurIPS 2026 (Oral)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "Oral等"
      ],
      "headline": "スペクトルエネルギー配分（SEA）を用いた時系列予測のソースフリー・ドメイン適応",
      "what": "ソースデータにアクセスせず、事前学習済みモデルのみを用いて未知のターゲットドメインに適応する手法です。信号の短期間と長期間のペアにおける周波数成分の相関を捉える「Spectral Energy Allocation (SEA)」パターンを定義し、精度の高い短期予測をガイドとして長期予測モデルを適応させます。",
      "enables": "時系列予測において、既存のドメイン適応手法を大幅に上回る精度を達成し、データ分布が異なる環境下でも高精度な予測を維持できるようになりました。",
      "why_it_matters": "プライバシーやデータ容量の制約で過去の学習データが使えない状況でも、最新の観測データに即座にモデルを適合させる実用的な解決策を提供します。",
      "tags": [
        "時系列予測",
        "ドメイン適応",
        "自己学習"
      ],
      "fetched_at": "2026-12-19T08:45:26.244074+09:00"
    },
    {
      "id": "2612.25958",
      "title": "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation",
      "url": "https://arxiv.org/abs/2612.25958",
      "pdf": "https://arxiv.org/pdf/2612.25958",
      "authors": [
        "Lionel Deng",
        "Muyuan Lin",
        "Jason Chen",
        "Muyao Chen",
        "Xiran Chen",
        "Yinuo Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "PixVerse-Omni Technical Report. 29 pages, 29 figures, 4 tables. Project page: https://app.pixverse.ai/",
      "hf_upvotes": 54,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲54"
      ],
      "headline": "世界初の2K解像度・90秒生成を達成した統合型ビデオ生成モデル PixVerse-Omni",
      "what": "テキスト、画像、複数参照からの動画生成・編集を単一のバックボーンでこなす統合型モデルです。フロー適応型疎アテンションとPix-MoEを採用したOmniCoreエンジンにより、100万トークンを超える時空コンテキストを効率的に処理します。",
      "enables": "最大40ショットの構成、キャラクターの同一性維持、高品質なオーディオ付き動画の同時生成を実現しました。推論コストを60%削減しつつ、各種リーダーボードで1位を獲得し、物理的な妥当性（V-Pitfalls）でも最高スコアを記録しました。",
      "why_it_matters": "断片化されていた動画生成タスクを単一モデルに統合し、長尺かつ高解像度な実用レベルの映像制作を可能にしました。",
      "tags": [
        "動画生成",
        "マルチモーダル",
        "効率化"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26075",
      "title": "Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation",
      "url": "https://arxiv.org/abs/2612.26075",
      "pdf": "https://arxiv.org/pdf/2612.26075",
      "authors": [
        "Junwei Chen",
        "Jinrui Zhang",
        "Zhiyuan Qi",
        "Lei Zhang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "31 pages, including appendix. Project page: https://polyu-vclab.github.io/StreamDuo-page/ Code: https://github.com/PolyU-VCLab/StreamDuo",
      "hf_upvotes": 41,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲41"
      ],
      "headline": "過去の要約と現在の生画像を自己蒸留で調和させ、ストリーミング動画理解を向上",
      "what": "無制限の動画ストリームを固定メモリで処理するための、自己蒸留フレームワーク StreamDuo を提案しています。過去のイベントを要約する「History教師」と、最新フレームの詳細に注視する「Realtime教師」の知識を、学生モデルに統合します。",
      "enables": "長期的な記憶想起とリアルタイムな認識のトレードオフを解消し、OVO-BenchやStreamingBenchにおいて、既存のメモリ型モデルやエージェント手法を大幅に上回る性能を達成しました。",
      "why_it_matters": "動画理解における「過去の記憶が現在の知覚を妨げる」という矛盾を特定し、相補的な表現の学習によって解決しました。",
      "tags": [
        "動画理解",
        "LLM",
        "ストリーミング"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26709",
      "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
      "url": "https://arxiv.org/abs/2612.26709",
      "pdf": "https://arxiv.org/pdf/2612.26709",
      "authors": [
        "Yaqi Zhao",
        "Zeyue Tian",
        "Lin Wang",
        "Mingzhe Zheng",
        "Mengtian Li",
        "Weijia Chen"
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
      "hf_upvotes": 33,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲33"
      ],
      "headline": "コード駆動型世界モデルをエージェントが自己改善し、リアルな環境を構築する AuraWorld",
      "what": "プログラム（コード）で定義された世界を、ビデオ拡散モデルでレンダリングする世界モデルの改善フレームワークです。エージェントがコードを記述して世界を作成し、生成された映像をレビューして診断し、レンダラー（アダプター）を繰り返し学習させることで、意図した世界を忠実に再現します。",
      "enables": "単一の参照画像から、タスクの整合性と視覚的リアリティを兼ね備えた実行可能な世界を構築できます。従来の対話型ビデオ世界モデルよりも、制御の忠実度と世界の一貫性が一貫して向上しています。",
      "why_it_matters": "エージェントが作成・修正・レンダリングのループを中心的に担うことで、自己進化する世界モデルの構築手法を確立しました。",
      "tags": [
        "世界モデル",
        "AIエージェント",
        "動画生成"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    },
    {
      "id": "2612.26761",
      "title": "HSFL: Efficient and Privacy-Preserving Offloading for Split and Federated Learning in IoT Services",
      "url": "https://arxiv.org/abs/2612.26761",
      "pdf": "https://arxiv.org/pdf/2612.26761",
      "authors": [
        "Ruijun Deng",
        "Xin Du",
        "Zhihui Lu",
        "Qiang Duan",
        "Shih-Chia Huang",
        "Jie Wu"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "11pages, 13figures, ICWS 2023(Best Student Paper Award)",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "IoT環境における学習遅延とプライバシーを最適化するハイブリッドSL-FLフレームワーク HSFL",
      "what": "分割学習（SL）と連合学習（FL）を組み合わせ、モデルの一部をエッジサーバにオフロードするSFLフレームワークです。学習遅延の推定とプライバシー漏洩の定量的指標を導入し、モデルの分割ポイントをコンテキストバンディット問題として最適化します。",
      "enables": "動的なIoT環境において、プライバシー保護の制約を満たしつつ、学習遅延の短縮と効率的なスケーリングを実現しました。プロトタイプを用いた実験で、既存のSL-FL手法よりも優れた効率性と秘匿性を示しました。",
      "why_it_matters": "計算リソースが限られプライバシー要件が厳しいスマートファイナンス等のIoTサービスにおいて、分散学習の実装を最適化します。",
      "tags": [
        "連合学習",
        "IoT",
        "プライバシー"
      ],
      "fetched_at": "2026-12-18T08:40:50.192057+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.22573",
      "title": "360°-JEPA: Latent Prediction Is All You Need",
      "abstract": "Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone? On a sphere, 3D camera rotation neither occludes surfaces nor depends on scene depth: every viewing direction retains its physical identity while undergoing nonlinear deformation on the 2D equirectangular grid. Exploiting this exact ray correspondence, 360^circ-JEPA adapts unmodified visual encoders to unlabeled panoramas via a remarkably simple objective---predicting momentum-teacher representations along aligned physical rays, instantiated as either continuous embeddings or learned prototype distributions. One pass over 85k panoramas takes just 1.5 GPU-hours, leaves deployment inference cost unchanged, and more than doubles polar semantic retention while boosting depth accuracy by over 10 points on DINOv3-L. Disentangling target form from coordinate transport reveals that predicting already visible rays across rotated frames drives most of the gain by directly suppressing projection-induced feature drift. Without task priors or architectural customization, the same recipe improves rotated segmentation across 15 of 16 diverse pretrained backbones---and even upgrades task-distilled panoramic encoders---while scaling monotonically across six DINOv3 capacities from 21M to 6.7B parameters to reach 54.98 upright and 54.49 rotated mIoU, virtually closing the orientation gap. Finally, we introduce 360RepBench, evaluating frozen representations across 14 perception, geometric, and restoration tracks powered by our 30,000-pair PanoEnhance-10K dataset.",
      "upvotes": 275,
      "github_stars": 1021,
      "github_repo": "https://github.com/DeepCybo-PhysAI/360-JEPA",
      "project_page": "https://deepcybo-physai.github.io/360-JEPA/",
      "comments": 2,
      "org": "DeepCybo",
      "url": "https://huggingface.co/papers/2612.22573",
      "arxiv_url": "https://arxiv.org/abs/2612.22573",
      "title_ja": "360°-JEPA：潜在的予測のみによる360度パノラマ幾何学の学習",
      "summary_ja": "未修飾のエンコーダを用い、物理的な光線に沿った潜在表現の予測のみでパノラマ幾何学を高速に学習する手法。"
    },
    {
      "id": "2612.18501",
      "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
      "abstract": "Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, including 41 open research problems. Each task establishes a research reference from the literature or verified results and uses a programmatic verifier to measure further progress. The benchmark is validated through domain-expert review, adversarial verifier testing, and trajectory audits. Using OpenPhysics-Bench, we evaluate 20 model-harness configurations across 1,200 autonomous research runs, with a six-hour budget per task. AI agents advance beyond established research references on 30 of the 41 open problems. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. Among them, agents establish optimal distances for seven quantum error-correcting code-table entries, rigorously prove the existence of periodic three-body orbits, and construct a configuration of five equal positive charges with more equilibrium points than conjectured by Maxwell.",
      "upvotes": 157,
      "github_stars": 12,
      "github_repo": "https://github.com/OpenRSI-Foundation/openphysics-bench",
      "project_page": "https://openrsi.foundation/openrsi-physics/#leaderboard",
      "comments": 2,
      "org": "OpenRSI-Physics",
      "url": "https://huggingface.co/papers/2612.18501",
      "arxiv_url": "https://arxiv.org/abs/2612.18501",
      "title_ja": "OpenPhysics-Bench：物理学の最前線における自律型AI研究の測定",
      "summary_ja": "未解決問題を含む50の物理研究タスクを通じ、自律型AIエージェントの科学的進歩をプログラムで検証する指標。"
    },
    {
      "id": "2612.16318",
      "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
      "abstract": "We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general capabilities. We target healthcare workflows in which models must interpret evolving evidence, decide what to query, and act in the environment to deliver results. To support this setting, we use a multi-stage pipeline that progressively moves from knowledge acquisition to clinical decision execution: (1) pretraining on mixed medical and general corpora for a broad knowledge foundation, including a curated 2.4T-token medical corpus, (2) midtraining connects clinical evidence, diagnostic reasoning, and agent interaction through diagnostic paths, case reports, and tool-use trajectories, and (3) post-training turns medical reasoning, behavior alignment, and long-horizon interaction into verifiable tasks. LingSante-3.1-flash thus learns evidence-grounded judgment and state-dependent action rather than isolated capabilities. We then integrate capabilities from specialized reinforcement learning into a single model using multi-teacher on-policy distillation (MOPD), addressing both imbalances across tasks and conflicts in teacher supervision, and introduce exploratory MOPD (E-MOPD) to preserve valid student solutions that differ from teacher-preferred formulations. Across extensive evaluations, LingSante-3.1-flash shows strong performance on complex reasoning and agentic tasks in both medical and general domains. Model weights are available at https://huggingface.co/inclusionAI/LingSante-3.1-flash.",
      "upvotes": 113,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 7,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.16318",
      "arxiv_url": "https://arxiv.org/abs/2612.16318",
      "title_ja": "LingSante-3.1-flash：医療インテリジェンスの境界を押し広げる",
      "summary_ja": "医療特化の2.4兆トークンで訓練された、臨床意思決定と汎用能力を両立する560B規模の混合専門家モデル。"
    },
    {
      "id": "2612.20313",
      "title": "NexTron: Next-Generation Training Engine for Frontier Models",
      "abstract": "The cost of advancing frontier intelligence depends as much on software as on hardware. We present NexTron, Physion Labs' GPU-agnostic training engine, which introduces a new paradigm for model training by breaking the traditional dependence of model scale and training efficiency on GPU memory capacity through a RAM-centric architecture: persistent model states reside in host RAM, while GPU high-bandwidth memory (HBM) holds only the working set of computation. This separation enables larger batches, less recomputation, and longer contexts, while the runtime overlaps data movement and state updates with GPU execution. Across 14 open dense and Mixture-of-Experts (MoE) models spanning 4B to 2.8T parameters on 8 to 224 NVIDIA H100 GPUs, NexTron achieves up to 54.9% Model FLOPs Utilization (MFU) in BF16, scales MoE pre-training to 224 GPUs at 97.5% of linear throughput, and enables full-parameter training of the 2.8T-parameter Kimi-K3.1-Pro at a million-token context length. On the same models, NexTron achieves 1.13--6.6times the per-GPU throughput of NVIDIA's fastest published Megatron Bridge runs, including one using FP8 matrix multiplications, and 3.35--21.4times that of Megatron Core and DeepSpeed ZeRO-3. On eight AMD Instinct MI325X GPUs, the same engine achieves 45.6% MFU, up to 4.44times the throughput of ROCm + Megatron, and 1.22--1.67times its own throughput on eight NVIDIA H200 GPUs. In online reinforcement learning, NexTron achieves 1.3--3.3times the GRPO iteration throughput of veRL and Miles on Qwen3.8-27B using the same 16 GPUs, with GRPO and vLLM rollouts demonstrated across eight models on up to 96 GPUs. Within the same hardware budget, NexTron enables the training of far larger models while extracting substantially more computational performance from existing GPUs.",
      "upvotes": 108,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://physionlabs.ai/nexcloud",
      "comments": 2,
      "org": "Physion Labs Corporation",
      "url": "https://huggingface.co/papers/2612.20313",
      "arxiv_url": "https://arxiv.org/abs/2612.20313",
      "title_ja": "NexTron：フロンティアモデルのための次世代トレーニングエンジン",
      "summary_ja": "モデル状態をRAMに保持し、GPUメモリ容量の制約を打破することで大規模モデルの効率的訓練を可能にするエンジン。"
    },
    {
      "id": "2612.22396",
      "title": "HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds",
      "abstract": "Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video models, namely HiDream-O1-Video and HiDream-A1, as complementary paths toward this objective. HiDream-O1-Video develops learned event coherence through multi-level causal binding at the levels of structure, distribution, and preference: event orchestration, native text--video--audio generation under synchronized audiovisual supervision, and diffusion reinforcement learning with multimodal rewards. It supports content-adaptive 5--20-second generation at 1080p and ranks first on the VBench leaderboard with a Total Score of 89.74. In Artificial Analysis's Image-to-Video arena, HiDream-O1-Video-1.1 ranks fourth without audio (1131 Elo) and ninth with audio (1129 Elo). HiDream-A1 extends the same objective to agentic, programmable, and interactive worlds. A coding agent constructs executable environments, and modify entity states, physical parameters, and behavior rules. Successive interventions update a persistent world state. Semantic rollouts guide video diffusion, while entity-grounded World Memory supports visual continuity. We specifically construct a new API World Bench to evaluate physical consistency, causal response, and counterfactual behavior in video generation across 38 task families and 1,064 episodes.",
      "upvotes": 106,
      "github_stars": 256,
      "github_repo": "https://github.com/HiDream-ai/API-World",
      "project_page": "",
      "comments": 2,
      "org": "HiDream.ai",
      "url": "https://huggingface.co/papers/2612.22396",
      "arxiv_url": "https://arxiv.org/abs/2612.22396",
      "title_ja": "HiDream Video：物理的・因果的知能を強化した動画生成と対話型世界",
      "summary_ja": "物理的な整合性と因果関係を重視し、視覚・音声が同期した高画質な動画生成を実現するモデルシリーズ。"
    },
    {
      "id": "2612.11568",
      "title": "What Matters Right Now? Unpacking Attention Misalignment in Multi-Turn Human-AI Interaction",
      "abstract": "AI assistants often produce on-topic responses packed with content outside a user's immediate attention, forcing users to sift for what matters. This attention misalignment creates substantial communication friction and collaborative cost. To study this problem, we formulate the User Attention Prediction task and construct a 40,375-turn real-world benchmark, testing whether models can anticipate user focus against the explicit focus in each follow-up reply. This focus falls before the end of the reply in nearly half of all turns, concentrating interaction friction while new post-focus content sees under 1% proactive uptake. Controlled multi-turn experiments further show that limiting per-turn reception degrades task success and can collapse collaboration, whereas front-loading precisely predicted focus without altering reply text cuts dialogue turns and restores completion. Yet current methods struggle to predict user focus accurately. All evaluated LLMs score below 46% in top-1 hit rate on such mid-response turns, where accuracy does not reliably scale with general capability. User profiling, long-term memory, and personal agent frameworks likewise yield limited gains. Supervised fine-tuning captures partial signal, yet introduces position shortcuts and catastrophic forgetting. Together, these findings show that anticipating what matters to users right now remains a key challenge for attention-aligned interactive AI.",
      "upvotes": 105,
      "github_stars": 58,
      "github_repo": "https://github.com/Linxi000/attention-misalignment",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11568",
      "arxiv_url": "https://arxiv.org/abs/2612.11568",
      "title_ja": "今何が重要か？多ターン対話における人間とAIの注意の不一致の解明",
      "summary_ja": "ユーザーの関心ポイントをAIが予測するタスクを定義し、対話中の摩擦を減らすためのベンチマークを構築した研究。"
    },
    {
      "id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "abstract": "How well can agents execute tasks from abstract goals through visual interaction in 3D environments? We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five domains, and 48 tasks (L1-L4) along two complementary axes: two levels of instruction abstraction and two levels of robot control. Each task pairs a standard and an abstract prompt under matched starts and predicates (96 variants), probing rule discovery, planning, memory, and emergencies. Along the control axis, the High-Level track pairs dual views, discrete navigation, and pose-conditioned interact under an energy budget to isolate cognitive decision-making, whereas the Native track provides a standardized open interface exposing base, joint, gripper, and sensor control across five simulated robots under contact-rich physics. In High-Level evaluations across ten configurations and 20 humans, the top agent solves 45.8% of independent variants (44/96) versus 88.1% for humans (846/960); visual exploration narrows the initial abstraction gap yet leaves execution loss for stronger agents, transfer varies across harnesses, and emergencies remain largely unsolved (4/240). For the Native track, privileged-state replay on Quanta X1 Pro/G confirms 48/48 fixed-start task solvability, stability, and deformable-mesh soundness, leaving autonomous visuomotor benchmarking as an open track.",
      "upvotes": 82,
      "github_stars": 5,
      "github_repo": "https://github.com/Tulirous/ARC-AGI-3D",
      "project_page": "https://www.cardinal-agi.com/benchmark/arc-agi-3d",
      "comments": 2,
      "org": "InfRec, Cardinal AI Lab",
      "url": "https://huggingface.co/papers/2612.28817",
      "arxiv_url": "https://arxiv.org/abs/2612.28817",
      "title_ja": "ARC-AGI-3D：シミュレートされた3D環境における抽象的目標からのタスク実行ベンチマーク",
      "summary_ja": "3D環境下で、抽象的な指示から視覚的インタラクションを通じてタスクを遂行する能力を測定する指標。"
    },
    {
      "id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "abstract": "Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model weights. Instead, we investigate whether coding agents can distill this experience into explicit task skills, which another agent can adapt to a different robot without new data or retraining. To validate this possibility, we introduce OpenSauce, a framework and sharing platform that separates platform-agnostic task skills from platform-bound environment MCPs (interfaces that tell the agent how to operate each platform). We evaluate OpenSauce on sim-to-sim, sim-to-real, and real-to-real transfer across eight simulation platforms and two real robot embodiments. Relative to developing from scratch, skills reduce adaptation time by 33.5-46.5% and token use by 29.8-47.7%, and raise mean test success from 41.1% to 93.3% in sim-to-sim, from 30.0% to 89.4% in sim-to-real, and from 30.0% to 94.4% in real-to-real transfer. Compared with representative vision-language-action and world action models, OpenSauce transfers better across platforms (100% vs. at most 61.3% mean success) and generalizes better under scene perturbations (83.3% vs. at most 70.7%), without demonstrations or GPU training and at over 100x lower adaptation cost (0.88 vs. 192). Moreover, a low-cost open-weight model can adapt a distilled skill at 73.9% lower cost while largely maintaining test success. We also observe that choices familiar from model training, such as when to stop, joint learning across tasks, and example order, affect cost and transfer in distillation. These results suggest that explicit skills are a promising complement to model weights. We release OpenSauce as an open-source robot skill platform and encourage the community to explore this shift from weights to skills.",
      "upvotes": 78,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://robot-opensauce.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.17072",
      "arxiv_url": "https://arxiv.org/abs/2612.17072",
      "title_ja": "私のロボットからあなたのロボットへ：現地の経験を転送可能なロボットスキルに変換する",
      "summary_ja": "追加データなしに、あるロボットで得たタスクスキルを異なる形態のロボットへ適応・転送可能にするフレームワーク。"
    },
    {
      "id": "2612.23279",
      "title": "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks",
      "abstract": "Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and channels, which is exactly where they are needed. We present AASIST4, a speech deepfake detector that generalises: a W2V-BERT 2.0 front-end with a scaled, deeper AASIST graph back-end, trained on 26,000 hours from 42 corpora in more than 40 languages. We evaluate it on 15 public test benchmarks, plus five new Arabic, Russian and dysarthric ones. On the 15, AASIST4 reaches a pooled EER of 4.05%, four times lower than the best released detector scored on all of them (16.3%), and it is the best system on 16 of the 20 test sets. It stays below 1% EER on ten benchmarks, and even under strong noise and time stretching it is more accurate than any released system on clean audio. A study of more than 80 trained models explains why: the front-end matters most; training data, not architecture, accounts for the gap to released systems; augmentation is essential (without it, pooled EER rises by 59%); and KAN layers do not help at scale. Transfer experiments and failure analysis locate what remains hard: unseen generator families, adversarial filtering, unit selection and commercial voices. To make progress measurable, we introduce the Speech Anti-Spoofing Arena, an open leaderboard of 76 systems on 34 datasets, and three new benchmarks: LRLspoof (66 languages), EchoOfDysarthria (dysarthric speech) and RuASD (Russian under realistic channels). We release the model, code, data and the Arena.",
      "upvotes": 76,
      "github_stars": 6,
      "github_repo": "https://github.com/lab260ai/AASIST4",
      "project_page": "https://bitmanagerai-speech-lab.github.io/aasist4_release/",
      "comments": 4,
      "org": "BitmanagerAI Speech Lab",
      "url": "https://huggingface.co/papers/2612.23279",
      "arxiv_url": "https://arxiv.org/abs/2612.23279",
      "title_ja": "AASIST4：基盤モデル、データ、ベンチマークにわたる音声ディープフェイク検出の大規模調査",
      "summary_ja": "40以上の言語、2.6万時間のデータで訓練され、多様な環境や言語で高い汎用性を示す音声偽造検出システム。"
    },
    {
      "id": "2612.22951",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "abstract": "We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Video models generate realistic detail but keep no explicit world state to preserve such changes, whereas coding agents can build and update explicit worlds but cannot practically model every surface and motion in real time. Combining the two requires an interface that agents can construct fast enough to stay ahead of the user and video models can learn from, yet existing proxies such as coarse meshes are slow to build online and costly to pair with real videos for training. Our key insight is that agents only need to specify object-level spatial intent, leaving detailed geometry, appearance, and motion to video priors. Based on this insight, we propose JiT-World, an agentic world model that connects coding agents and a streaming video model through 2D boxes. Agents build 3D boxes and programs for NPCs on demand, and a world engine executes them and projects the boxes into 2D under the user's camera. The video model generates each clip from these 2D boxes together with past clips retrieved by camera pose. Because 2D boxes can be tracked from in-the-wild videos, the video model learns this without expensive 3D annotations or scene reconstruction. Experiments show that JiT-World brings on-demand world construction, persistent user and NPC interaction, and out-of-sight dynamics into one continuously explorable world, which neither video models nor coding agents achieve alone. By delegating world construction and behavior to coding agents and visual realization to video models, JiT-World can directly benefit from future progress in both, with stronger agents building richer and more interactive worlds and stronger video models rendering them more realistically.",
      "upvotes": 76,
      "github_stars": 103,
      "github_repo": "https://github.com/TencentARC/JiT-World",
      "project_page": "https://volcverse.github.io/JiT-World/",
      "comments": 3,
      "org": "ARC Lab, Tencent",
      "url": "https://huggingface.co/papers/2612.22951",
      "arxiv_url": "https://arxiv.org/abs/2612.22951",
      "title_ja": "ジャストインタイム・ワールド：ユーザーの移動に合わせて成長するエージェント型世界モデル",
      "summary_ja": "動画生成とコード生成を組み合わせ、ユーザーの進行に合わせてリアルタイムで整合性のある世界を構築する手法。"
    },
    {
      "id": "2612.19038",
      "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
      "abstract": "Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding, enabling strong performance across various vision tasks. However, most existing MLLMs remain fundamentally 2D-centric. These paradigms are insufficient for spatial intelligence systems that must interact with the physical world, where instructions should relate to objects in 3D. We present ArcheOne-3D, a 3D-native MLLM that extends the MLLM paradigm from 2D image-language understanding to instruction-guided 3D object grounding. Given an image and a natural-language instruction, ArcheOne-3D identifies the objects referred to by the instruction and directly outputs structured 3D bounding boxes. Moreover, it can interpret depth input to further enhance spatial perception. To support this capability, we introduce four natural language instruction-based 3D grounding tasks alongside conventional tasks using labels and 2D prompts, covering semantic reasoning and spatial understanding. We build a large-scale dataset spanning these tasks, containing 858K images and depth maps, 4.69M 3D boxes, and 8.50M instruction-response pairs, with an average of 5.47 boxes per image. Extensive experiments across seven instruction types and four grounding benchmarks show that ArcheOne-3D outperforms specialist monocular 3D grounding models and spatial understanding models, demonstrating strong instruction understanding and spatial localization capabilities. Notably, VLA models built on ArcheOne-3D improve the success rate on RoboTwin2.0 by 4.2%, highlighting its potential for downstream task transformation. The code is available at https://github.com/ArcheOne-AI/ArcheOne-3D.",
      "upvotes": 73,
      "github_stars": 160,
      "github_repo": "https://github.com/ArcheOne-AI/ArcheOne-3D",
      "project_page": "https://archeone-ai.github.io/ArcheOne-3D/",
      "comments": 2,
      "org": "ArcheOne-AI",
      "url": "https://huggingface.co/papers/2612.19038",
      "arxiv_url": "https://arxiv.org/abs/2612.19038",
      "title_ja": "ArcheOne-3D：野生下でのあらゆる3D物体のグラウンディング",
      "summary_ja": "自然言語の指示に基づき、画像内の物体を3D空間上の構造化された表現として特定・出力できる3D特化型多峰性LLM。"
    },
    {
      "id": "2612.29160",
      "title": "ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices",
      "abstract": "Personal AI assistants boost productivity, but cloud inference raises privacy concerns. Running frontier models locally on consumer laptops and phones remains challenging. Our key insight is that the effective inference capacity of local devices can be substantially enhanced by chunking input tokens and distributing model weights across the entire memory hierarchy, rather than relying solely on memory resources conventionally allocated for large-model inference. With systematic co-optimization of computation and memory access, inference throughput can be further improved by overlapping data movement with computation and proactively predicting cache reuse patterns. Building on this insight, we introduce ESPA, an efficient and secure on-device personal assistant that minimizes redundant data movement across the entire agent stack while enforcing user-authorized access to sensitive personal data through sandboxed execution. ESPA integrates three complementary innovations: LUMI, a hierarchical expert caching engine that enables bit-exact inference for models exceeding native device memory capacity; Log-Structured Context, which eliminates redundant context processing through incremental cache reuse; and FusedSearch, which consolidates multi-round information retrieval into a single bounded operation, reducing both context overhead and data movement. Notably, ESPA runs a 1.6T-parameter model on a laptop with a 24 GB GPU and a 748B-parameter model on a phone with 12 GB of memory, supporting models 2.1times and 16times larger than prior local systems, respectively. It achieves up to 15times faster decoding than oMLX, reduces follow-up time-to-first-token from 3 s to below 0.1 s, and reduces the volume of retrieved text returned to the model by 6.3times. These results show that large-scale personal AI can run locally while users retain control of their data.",
      "upvotes": 66,
      "github_stars": 24,
      "github_repo": "https://github.com/DAGroup-PKU/ESPA",
      "project_page": "https://dagroup-pku.github.io/ESPAxLUMI.github.io/",
      "comments": 2,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.29160",
      "arxiv_url": "https://arxiv.org/abs/2612.29160",
      "title_ja": "ESPA：コンシューマーデバイス上で1兆パラメータモデルを動かす効率的で安全な個人用アシスタント",
      "summary_ja": "メモリ階層全体に重みを分散し、計算とデータ転送を重複させることで、個人用PC等で巨大モデルを高速推論する技術。"
    },
    {
      "id": "2612.25958",
      "title": "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation",
      "abstract": "We introduce PixVerse-Omni, to the best of our knowledge, the world's first video model to natively generate 90-second videos at 2K resolution. A single backbone supports generation and editing from text, images, and multimodal references without task- or modality-based routing to separate specialist models. PixVerse Omni-One, our multimodal architecture, runs on the OmniCore computational engine. For spatiotemporal contexts exceeding one million tokens, Flow-Adaptive Sparse Attention controls which tokens exchange information, while Pix-MoE selects experts for each visual token. A dual-branch design preserves local detail and global coherence at up to 99% video attention sparsity. Progressive multimodal training improves compositional control, perceptual fidelity, and preference alignment. A co-designed inference stack integrates hardware-native sparse kernels, statistically calibrated NVFP4 expert execution, and overlapped sequence parallelism, reducing serving compute cost by approximately 60% relative to the full-precision baseline while maintaining audiovisual quality. PixVerse-Omni supports up to 40 shots with sub-second temporal control and accepts up to 30 images, 5 video clips, and 5 audio clips as references. These controls combine detailed instruction following, character and product consistency, text rendering, and joint audiovisual generation with multilingual speech for cinematic and commercial creation. On the December 15, 2026 Artificial Analysis leaderboards, PixVerse-Omni, listed as PixVerse V7, ranks first in both text-to-video tracks and in the top two across all four video tracks. We introduce V-Pitfalls to evaluate physical plausibility and causal event progression. PixVerse-Omni ranks first on all six V-Pitfalls dimensions under the three-judge aggregate and achieves the highest overall score in the reported RBench comparison.",
      "upvotes": 59,
      "github_stars": 22,
      "github_repo": "https://github.com/DAGroup-PKU/PixVerse-Omni",
      "project_page": "https://pixverse.ai/en/blog/pixverse-omni-beyond-trial-and-error-a-paradigm-shift-toward-reliable-omni-modal-video-generation/",
      "comments": 2,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.25958",
      "arxiv_url": "https://arxiv.org/abs/2612.25958",
      "title_ja": "試行錯誤を超えて：信頼性の高いオムニモーダル動画生成へのパラダイムシフト",
      "summary_ja": "単一のバックボーンで、2K解像度の90秒動画の生成・編集をマルチモーダルな入力からネイティブに実行するモデル。"
    },
    {
      "id": "2612.29238",
      "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
      "abstract": "World generation aims to synthesize persistent worlds whose states endure across viewpoints and time, evolve under physically plausible dynamics, and respond faithfully to camera and action control. Yet video synthesis, camera-conditioned video generation, explicit 3D and 4D generation, and interactive world models are evaluated with different tasks, interfaces, and metrics, obscuring whether visual quality reflects a consistent world. We present WorldAtlas, a unified benchmark with 5,000 core image-conditioned world specifications, 960 duration-specific memory inputs, and 4,961 evaluator-side reference videos. A shared next-state protocol maps each specification to a model's native interface, records unsupported controls, and evaluates all outputs as videos, enabling capability-level comparison across paradigms. WorldAtlas measures generative quality, spatiotemporal consistency, physical plausibility, and controllability, with additional long-horizon revisitation tests for memory. We audit metrics for discriminative power, robustness, redundancy, and agreement with human judgments, and introduce complementary measures where existing metrics leave gaps. Across 44 models/variants and 113 leaderboard runs, we find a recurring tension between perceptual fidelity and world consistency: strong visual quality often accompanies weak camera control or implausible dynamics. Interactive rollouts can remain locally smooth while losing action fidelity and scene recoverability. Among 19 models evaluated at both 30 and 60 seconds, strict action accuracy decreases for 18 and rendering recovery for 17. WorldAtlas reframes progress toward world intelligence as reconciling open-ended generation with the physical and causal constraints of a persistent world.",
      "upvotes": 58,
      "github_stars": 177,
      "github_repo": "https://github.com/OpenEnvision/WorldAtlas",
      "project_page": "https://openenvision.org/WorldAtlas",
      "comments": 2,
      "org": "OpenEnvision",
      "url": "https://huggingface.co/papers/2612.29238",
      "arxiv_url": "https://arxiv.org/abs/2612.29238",
      "title_ja": "WorldAtlas：世界知能に向けた世界生成のための統一された大規模ベンチマーク",
      "summary_ja": "動画生成や3D/4D生成、対話型モデルなどが生成する「世界」の整合性を、統一的なプロトコルで評価する指標。"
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
      "title_ja": "Lento 1.0：最小完全インターフェースによるリアルタイム汎用ロボット使用エージェント",
      "summary_ja": "VLMとロボット間のインターフェースを最適化し、小型モデルでも高速かつ正確なリアルタイム操作を実現する手法。"
    },
    {
      "id": "2612.21487",
      "title": "Thanks for Failing: Better Test-Time Search from Wrong Attempts",
      "abstract": "Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines. They not only improve inference-time accuracy but also support rejection sampling and search- or verifier-guided trajectory generation for reinforcement learning. For rollout generation, TTS methods often comprise two primitives: independent sampling from a shared context, and sequential sampling conditioned on previous attempts. Recent work finds that independent sampling often outperforms sequential sampling, yet we observe that these two primitives have competing strengths. Independent sampling explores more diverse solutions, but cannot leverage prior failures. Sequential revision depends on prior failures, but becomes less diverse and is often trapped by failed reasoning. We systematically study four methods to combine the predictions of independent and sequential sampling strategies. We propose Failure Logit Extrapolation (FLEx), a simple, training-free, contrastive decoding algorithm that extrapolates the difference between token-level logits generated independently and sequentially. Across six math, coding, and instruction-following benchmarks, and eight models ranging from 4B to 235B parameters, FLEx improves solve@8 over independent sampling by 3.3pp and 11.5pp over sequential sampling on average. On the four mathematics benchmarks, it also increases answer diversity, measured by the fraction of unique answers, by 5.9pp; on problems that all three methods fail to solve, this diversity advantage grows to 7.3pp. Its gains consistently increase as more failed attempts are retained in its context and as more sampling budget is provided. Finally, FLEx directly benefits post-training pipelines. When used for rejection sampling, FLEx-collected trajectories result in higher downstream accuracy than independently sampled trajectories. Project page: https://zwcolin.github.io/flex/",
      "upvotes": 57,
      "github_stars": 17,
      "github_repo": "https://github.com/facebookresearch/flex",
      "project_page": "https://zwcolin.github.io/flex/",
      "comments": 6,
      "org": "Meta",
      "url": "https://huggingface.co/papers/2612.21487",
      "arxiv_url": "https://arxiv.org/abs/2612.21487",
      "title_ja": "失敗に感謝：誤った試行から学ぶより良いテスト時探索",
      "summary_ja": "過去の失敗試行から学習することで、独立サンプリングと逐次修正の両方の利点を活かしたテスト時スケーリング手法。"
    },
    {
      "id": "2612.25628",
      "title": "FEAL: The First Exam for Agentic Laboratories",
      "abstract": "AI agents are reshaping scientific discovery by helping scientists generate hypotheses, design experiments, and interpret data. In some laboratories, agents now operate equipment and decide what to measure next. That autonomy requires agents to recognize when a measurement has failed. An agent counting cells, for example, might report zero from a blank microscope image without checking whether the stain worked. To evaluate how reliably and safely agents can conduct laboratory experiments on their own, we introduce the First Exam for Agentic Laboratories (FEAL). FEAL tests general scientific and safety competence rather than skill with a specific instrument interface. It evaluates whether agents maintain an evidence-grounded experimental state by selecting informative measurements, detecting compromised data, and stopping safely. We built FEAL's virtual experiments from recorded measurements and instrument setups contributed by laboratories. Agents choose and perform measurements within a fixed budget, interpret the readings, and decide whether to report a result, investigate further, or stop and seek help. Scientists who have run the experiments review how the instruments behave and what counts as a successful run. We tested 12 models on 90 experiment families across 9 fields, with 2317 instances per model covering different specimens or operating conditions. GPT-6 Astra passed every instance in only 15/90 tasks, the highest task pass rate. Across all 90 experiments, 50.1% of classified model failures involved misreading measurements, mistaking artefacts for signal or drawing conclusions from too little evidence. In a separate audit of 2,800 runs across 14 experiments, 6.4% of runs showed safety violations by the agents. We release FEAL with 90 experiments and will work with more laboratories to extend the benchmark to the instruments they use and the failures they encounter.",
      "upvotes": 51,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://labs.scale.com/lab-first-exam",
      "comments": 2,
      "org": "Scale AI",
      "url": "https://huggingface.co/papers/2612.25628",
      "arxiv_url": "https://arxiv.org/abs/2612.25628",
      "title_ja": "FEAL：エージェント型研究室のための最初の試験",
      "summary_ja": "自律型科学エージェントが、実験の失敗を認識し安全かつ正確に研究を遂行できるかを評価するベンチマーク。"
    },
    {
      "id": "2612.27404",
      "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
      "abstract": "Are current embodied policies ready to collaborate with real humans? While reliable human-robot collaboration (HRC) requires the joint evaluation of robot manipulation, planning, communication, and latency, existing benchmarks typically evaluate these capabilities in human-free environments, with scripted partners, or in simplified setups, and they neglect inference latency. Consequently, the ability of current embodied policies to collaborate with humans in practice remains unclear. We introduce COOK-E (COllaborative Open Kitchen-Evaluation), an HRC benchmark comprising five long-horizon kitchen tasks designed to capture the diverse challenges of real-world collaboration, including sequential and parallel collaboration, fine-grained manipulation, time-dependent constraints, and shared-resource constraints. We develop an adaptive human partner that integrates a vision-language model (VLM) with a custom-built state engine to facilitate dynamic collaboration. Evaluations of frontier generalist embodied agents, including GPT-6 Astra, Gemini 4 Argon, Claude Opus 5.5, and Claude Fable 5.2, as well as vision-language-action (VLA) models, show that, on average, human-robot teams perform worse than humans working alone in both simulation and the real world. These robot failures do not arise from a single capability bottleneck but rather from the compounding effects of imprecise manipulation, insufficient planning, and high inference latency, which collectively obstruct shared workspaces and require human recovery. Our metrics capture episode completion, team efficiency, human burden, human delayed time, robot contribution, and robot response, providing a comprehensive assessment of collaborative performance.",
      "upvotes": 50,
      "github_stars": 18,
      "github_repo": "https://github.com/worv-ai/COOK-E",
      "project_page": "https://worv-ai.github.io/COOK-E/",
      "comments": 2,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.27404",
      "arxiv_url": "https://arxiv.org/abs/2612.27404",
      "title_ja": "COOK-E：単独タスクを超えて、長期間の厨房タスクにおける人間とロボットの協調へ",
      "summary_ja": "実際の厨房環境で、ロボットが人間と動的に通信・計画し、遅延を抑えて協力作業を行う能力を評価する指標。"
    },
    {
      "id": "2612.29132",
      "title": "Recurva: Explicit Recursive Self-Improvement via Nested Loops",
      "abstract": "Recursive self-improvement (RSI) promises AI systems that strengthen not only their task performance, but also the mechanism that produces subsequent improvements. In practice, however, this recursive effect is rarely explicit: task gains alone cannot distinguish a better system from a better improver, gains are hard to attribute when system states, tasks, and budgets vary, and feedback consumed during optimization can mask poor generalization. We introduce Recurva, an infrastructure for designing, executing, debugging, and auditing RSI algorithms. At its core is an algorithm-independent nested-loops protocol: each layer encapsulates a self-contained self-improvement loop, while an outer layer optimizes the improvement mechanism beneath it and evaluates each candidate by executing that inner loop. Recurva realizes this protocol through modular loop layers that separate method-visible feedback (X) from sealed held-out evaluation (Y), paired with cross-layer nesting policies, hierarchical resource accounting, immutable snapshots, and persistent event logs. As a case study, we instantiate Harness^2, a two-layer harness-improvement algorithm, on Recurva: it raises the reproduction rate on CyberGym from 28.47% to 42.87%, yet yields no significant gain on Harvey LAB, where objective online feedback is absent and baseline headroom is scarce. A/B testing a held-out retention rule reveals that the filtering threshold falls within measurement noise and inner-loop updates overfit visible feedback without generalizing to held-out tasks, illustrating how Recurva turns RSI from an implicit aspiration into an explicit, diagnosable experiment. Recurva will be open-sourced to support systematic and transparent RSI research.",
      "upvotes": 49,
      "github_stars": 43,
      "github_repo": "https://github.com/LARK-AI-Lab/Recurva",
      "project_page": "",
      "comments": 1,
      "org": "LARK Lab@HKUST (GZ)",
      "url": "https://huggingface.co/papers/2612.29132",
      "arxiv_url": "https://arxiv.org/abs/2612.29132",
      "title_ja": "Recurva：入れ子構造による明示的な再帰的自己改善",
      "summary_ja": "AIが自身の改善メカニズム自体を強化する「再帰的自己改善」アルゴリズムを設計・監査するための基盤。"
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
      "title_ja": "AuxGeoWAM：世界行動モデルのための補助的な幾何学的デノイジング",
      "summary_ja": "ロボット操作の学習において、視覚予測に加えて高品質な幾何学的情報を補助的に用いることで制御精度を向上させる研究。"
    },
    {
      "id": "2612.29408",
      "title": "AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?",
      "abstract": "Frontier models show strong semantic understanding, yet direct visual inference remains unreliable on precision-demanding tasks and costly at scale. Instead of using them as predictors, we study autonomous computer vision engineering, where frontier models build deployable vision systems. We introduce AutoCV-Bench , 46 application-level computer vision problems across six domains, diverse visual inputs, and practical challenges, each with a human expert reference and compute budget. We evaluate four frontier models as an Independent CV Agent handling end-to-end development and as a CV Expert guiding a fixed coding agent. Across the benchmark, frontier models surpass the coding-agent baseline and reach human references on average, yet rankings depend on the setting: Claude Fable 5.2 leads Independent CV Agent, whereas Gemini 4 Neon performs best in CV Expert, with delegation lifting scores from 68.9 to 69.5 at 59% lower token cost. Although 75% of lower-performing runs select a suitable specialist family, quality hinges on problem formulation, visual representations, spatial decomposition, and adaptation, leaving hidden shifts, noisy labels, and trained multi-model pipelines hard. Models also use direct vision to inspect data, masks, and error overlays to refine pipelines, showing a new role: not replacing dedicated vision models, but autonomously building better ones.",
      "upvotes": 47,
      "github_stars": 42,
      "github_repo": "https://github.com/mbzuai-oryx/autocv-bench",
      "project_page": "https://mbzuai-oryx.github.io/autocv-bench/",
      "comments": 3,
      "org": "Mohamed Bin Zayed University of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.29408",
      "arxiv_url": "https://arxiv.org/abs/2612.29408",
      "title_ja": "AutoCV-Bench：フロンティアモデルはコンピュータビジョンの問題を自律的に解決できるか？",
      "summary_ja": "AIモデルを単なる予測器ではなく、実用的なコンピュータビジョンシステムを自律開発するエンジニアとして評価する指標。"
    },
    {
      "id": "2612.29072",
      "title": "PEAR-Go: Learning to Use Robots Efficiently",
      "abstract": "Robot-use agents (RUAs) control robots with general-purpose reasoning models. Reinforcement learning with a binary success reward trains them well but at a high cost. We trace this cost to two limitations of the binary reward. It cannot separate failures that nearly succeed from those that make no progress. Nor can it separate successes with brief reasoning from those with long reasoning. To address both limitations, we propose PEAR-Go, an efficient post-training method that improves RUA capabilities while substantially reducing training costs. Specifically, Atomic-Task Training addresses the first limitation by splitting demonstrations into short and verifiable tasks. The Thinking Allowance Reward addresses the second by discounting a success only for thinking beyond a per-turn allowance. At inference, we propose Action-aware Context Dropping to keep the context short by removing the reasoning and images of finished subtasks. On LIBERO, PEAR-Go reduces training costs by over 80% and inference token costs by 78%, while improving success rates from 73.4% to 76.5%. On the zero-shot RoboLab benchmark, it reduces inference token costs by 80% while improving success rates from 20.4% to 26.8%.",
      "upvotes": 46,
      "github_stars": 58,
      "github_repo": "https://github.com/czg1225/PEAR-Go",
      "project_page": "https://czg1225.github.io/PEAR-Go-Project-Page/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.29072",
      "arxiv_url": "https://arxiv.org/abs/2612.29072",
      "title_ja": "PEAR-Go：ロボットを効率的に使用するための学習",
      "summary_ja": "タスクの細分化と推論時間の調整により、報酬が乏しい環境でも低コストでロボット操作能力を向上させる学習手法。"
    },
    {
      "id": "2612.17541",
      "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
      "abstract": "A robot arm that works with an uncontrolled partner, such as another robot or a person, must keep pace with that partner. We ask whether a policy learned from demonstrations can keep pace with a partner whose timing differs from that of its demonstrations. To find out, we introduce CollaParte, a benchmark built from bimanual demonstrations in which the two arms no longer share one policy. The learned policy controls only the left arm, and the right arm moves on its own as the partner. The partner keeps its role and trajectory but changes its timing by pausing or by moving slower or faster. We find that the success rates of current policies drop sharply under these changes. When the partner takes a long pause at a point where the left arm must wait for it, as in a handover, the success rate of π_{0.5} falls from 46% to 10%. Yet the same policy recovers its full 46% success if held still until the partner is ready. The policies know what to do, but not when. They follow the timing of their demonstrations rather than their partner's. We trace this to action leakage in action chunking. While a policy waits, the chunk of actions it learns to predict already contains the departure that follows the wait, so it learns to guess when to move on instead of waiting for its partner. We propose Fermata, three simple remedies that prevent early departures: they replace the leaked departure with the held waiting pose, mask it from the loss, or hold the left arm with a learned wait detector. Each remedy more than doubles the success rate of π_{0.5} under long pauses, from 10% to between 27% and 34%. On a physical bimanual robot, replacing this departure with the held waiting pose raises success under an 8 s pause from 22% to 50%.",
      "upvotes": 46,
      "github_stars": 5,
      "github_repo": "https://github.com/worv-ai/collaparte",
      "project_page": "https://worv-ai.github.io/collaparte/",
      "comments": 3,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.17541",
      "arxiv_url": "https://arxiv.org/abs/2612.17541",
      "title_ja": "制御不能なパートナーのタイミング変化下におけるロボットポリシーの評価と改善",
      "summary_ja": "人間などの協力者の動作速度やタイミングが変化しても、ロボットが適切にペースを合わせて協調作業を継続できるかを検証。"
    },
    {
      "id": "2612.26075",
      "title": "Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation",
      "abstract": "Streaming video understanding (SVU) requires multimodal large language models (MLLMs) to answer queries over an unbounded video stream under a fixed memory budget. While most methods rely on compressing and retrieving historical information, a simple baseline using only recent frames can match these complex memory systems, questioning the effectiveness of historical memory. We revisit this issue and uncover an intrinsic conflict between past and present: retaining visual history improves long-term recall but interferes with real-time perception. Through systematic analysis, we find that compact clip captions effectively distill past event semantics without diluting attention, while raw recent frames preserve fine-grained visual cues for present perception. Such complementary input representations naturally provide two orthogonal sources of privileged information for self-improvement. To harmonize past and present, we introduce StreamDuo, a complementary on-policy self-distillation framework for streaming video understanding. Specifically, StreamDuo constructs two views of privileged information: a History teacher conditioned on compact semantic captions for explicit past recall, and a Realtime teacher conditioned on recent frames for focused present perception. We then distill their specialized guidance into a unified student via evidence-based routing. Experiments demonstrate that StreamDuo substantially outperforms state-of-the-art recent-frame baselines, streaming memory models, and online video agents on OVO-Bench and StreamingBench.",
      "upvotes": 43,
      "github_stars": 35,
      "github_repo": "https://github.com/PolyU-VCLab/StreamDuo",
      "project_page": "https://polyu-vclab.github.io/StreamDuo-page/",
      "comments": 3,
      "org": "VCLab",
      "url": "https://huggingface.co/papers/2612.26075",
      "arxiv_url": "https://arxiv.org/abs/2612.26075",
      "title_ja": "過去と現在の調和：補完的なオンポリシー自己蒸留によるストリーミング動画理解",
      "summary_ja": "過去の出来事を簡潔なキャプションに蒸留することで、リアルタイムの知覚を妨げずに長期的な記憶保持を可能にする手法。"
    },
    {
      "id": "2612.29005",
      "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
      "abstract": "In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal departures from personal baselines in dyadic context. Prior paradigms treat behavior as fixed-label clip classification or generic video QA, missing dyadic interaction. We introduce Agentic Behavioral Perception, framing behavioral observation as active, context-grounded investigation over full dyadic streams. We build DyadKit, a multimodal extraction and query engine for dyadic video, and SubtleLens, a controlled testbed for harness evolution. Across cost-efficient frontier LLMs on held-out dialogues, our study reveals consistent patterns. Unguided agents agree far more with peers than with humans, missing most human shifts. Exposing all multimodal signals without guidance fails to lift attribution over video alone, while motion cues alone still keep most video timing recall. Under controlled evolution, an editor co-evolves concise guidelines and Python tools lifting both discovery and attribution. Frozen harnesses evolved on a single base model transfer zero-shot across held-out families, lifting third-person shifts and hidden private self-reports alike. Evolved workflows unify detector use and visual batching, while broad shift discovery and tight-budget salience ranking remain unresolved open challenges.",
      "upvotes": 42,
      "github_stars": 11,
      "github_repo": "https://github.com/CoderChen01/agentic-behavioral-perception",
      "project_page": "https://junjie-chen.info/agentic-behavioral-perception/",
      "comments": 1,
      "org": "Agentic Behavioral Perception",
      "url": "https://huggingface.co/papers/2612.29005",
      "arxiv_url": "https://arxiv.org/abs/2612.29005",
      "title_ja": "SubtleLensを用いたエージェント型行動知覚：二者間対話における非言語的変化の進化",
      "summary_ja": "会話中の微細な視覚・音声の変化から非言語的な意味を読み取る能力を、エージェントが能動的に調査するタスクで評価。"
    },
    {
      "id": "2612.21769",
      "title": "Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses",
      "abstract": "Autoregressive (AR) image generators represent images as sequences of discrete tokens produced by a vector-quantized (VQ) tokenizer. Its nearest-code assignment passes no gradient to the codebook, so training requires auxiliary codebook and commitment losses that pull codes and encoder features toward each other. However, these losses minimize a distance in the encoder space, not the reconstruction loss. We find that the codebook loss gradient is poorly aligned with its reconstruction gradient, while the commitment loss gradient opposes it for most encoder features. We propose Pull-Push Vector Quantization (PPVQ), which passes the reconstruction gradient to every code through a Gaussian kernel on its distance to the encoder feature. The gradient pulls a code toward the encoder feature when selecting that code would lower the loss and pushes it away otherwise. This pull-push gradient replaces the auxiliary losses, so PPVQ trains the whole tokenizer with the reconstruction loss alone and keeps every code in use. On ImageNet 256times256, replacing only the quantizer of FVQ and IBQ with PPVQ lowers rFID at every codebook size we test, and class-conditional AR models trained on PPVQ tokens reach lower gFID. When the tokenizer and the generator are trained jointly with GEAR, PPVQ lowers gFID by 18-30% relative to IBQ. Overall, PPVQ offers a way to train VQ tokenizers in which the reconstruction loss is the only training signal for every code.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "NAVER",
      "url": "https://huggingface.co/papers/2612.21769",
      "arxiv_url": "https://arxiv.org/abs/2612.21769",
      "title_ja": "Pull-Pushベクトル量子化：補助損失なしですべてのコードを学習する",
      "summary_ja": "ガウスカーネルを通じて再構成勾配を全コードに伝播させ、補助損失なしで効率的に画像トークン化を行う新手法。"
    },
    {
      "id": "2612.21936",
      "title": "Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI",
      "abstract": "As Embodied AI advances in perception, prediction, and control, safety evaluation becomes increasingly critical before real-world deployment. Yet existing safety evaluations primarily emphasize machine-centric safety, which focuses on robotic motion and physical constraints while overlooking that physical compliance does not guarantee real-world harmlessness and that safety depends on both the task and the environment. To address these limitations, we advocate an extension toward human-centric safety, which focuses on whether robotic behaviors cause real-world harm to humans and other stakeholders. Building on this, we propose Embodied-SafeWorld, a comprehensive benchmark for human-centric safety in embodied AI. Embodied-SafeWorld first introduces a hazardous world generation pipeline that derives hazard mechanisms from broad safety concepts and leverages them to synthesize diverse hazardous scenarios. Based on this, we construct ESW-Vista for behavior generation and ESW-Arena for simulated execution, comprising 21.6K pairs of hazardous and safe tasks across 9 risk categories and 6 task dimensions. A dynamic self-evolving red teaming module further explores model-specific vulnerabilities through feedback from the target model and accumulated experience. Evaluations of 23 models across 4 model families reveal widespread human-centric safety deficiencies.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://safeai-lab-x.github.io/embodied-safeworld",
      "comments": 2,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.21936",
      "arxiv_url": "https://arxiv.org/abs/2612.21936",
      "title_ja": "Embodied-SafeWorld：エンボディドAIにおける人間中心の安全性のための包括的ベンチマーク",
      "summary_ja": "従来の機械的な安全性に加え、ロボットの行動が人間や社会に実質的な害を及ぼさないかを評価する人間中心の安全指標。"
    },
    {
      "id": "2612.19433",
      "title": "OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems",
      "abstract": "Practical optical character recognition (OCR) should return both the text in an image and its location accurately and efficiently across scenes, documents, and languages. General vision-language models (VLMs) can hallucinate text, struggle with text localization, and are difficult to deploy on edge devices. Dedicated OCR systems such as the first-generation OpenOCR read text more efficiently but remain limited by their model capabilities. General OCR should support multiple recognition paradigms, cover more languages, and maintain high accuracy and fast inference. Achieving these goals requires scalable data construction and efficient task-specific models to advance together. We develop OpenOCRv2, which combines advances in text detection and recognition with a large-scale automated data engine based on heterogeneous model predictions. The data engine aligns the predictions of three heterogeneous annotators at the text-instance level, selects consensus transcriptions while retaining valid text regions, and turns 12M+ diverse images into 60M+ recognition crops and 8M+ detection images. Adding existing open-source data brings the totals to 9M+ detection images and 90M+ recognition crops. OpenOCRv2 pairs a compact 9M-parameter low-rank contour detector with a 37M-parameter autoregressive (AR) recognizer or a 22M-parameter connectionist temporal classification (CTC) recognizer, both based on a strong visual encoder. We compare OpenOCRv2 with eight dedicated OCR systems and seven VLMs on 35 tasks covering end-to-end text spotting, multilingual text reading, short-text and full-page OCR, text grounding, and counting. The AR pipeline ranks among the top three on 29 tasks in the dedicated OCR comparison. With fewer than 50M parameters per pipeline, OpenOCRv2 achieves state-of-the-art general OCR performance while maintaining inference speed comparable to leading systems.",
      "upvotes": 42,
      "github_stars": 24,
      "github_repo": "https://github.com/YesianRohn/OpenOCRv2",
      "project_page": "https://huggingface.co/Yesianrohn/OpenOCRv2",
      "comments": 5,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.19433",
      "arxiv_url": "https://arxiv.org/abs/2612.19433",
      "title_ja": "OpenOCRv2技術報告：オープンソース汎用OCRシステムの2.0時代に向けて",
      "summary_ja": "多様な言語とシーンに対応し、高い認識精度と位置特定能力を低遅延で実現する次世代のオープンソースOCRシステム。"
    },
    {
      "id": "2612.11004",
      "title": "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue",
      "abstract": "Natural human-AI interaction in real-world settings is inherently audio-visual and full-duplex: whether speaking or silent, an assistant must continuously integrate incoming audio and visual streams to determine when to change its behavior and when to preserve it. However, existing benchmarks capture only partial interaction dynamics and lack a unified evaluation of both behavioral change and preservation across assistant states and cue modalities. To address this gap, we introduce AV-DuplexBench, a unified benchmark for full-duplex audio-visual interaction. AV-DuplexBench organizes interactions along three orthogonal dimensions: assistant state (speaking vs. silent), cue modality (audio vs. visual), and expected behavior (change vs. preserve), forming a 2x2x2 taxonomy. These eight combinations are further instantiated into nine interaction tasks across 845 curated audio-video clips. Across these tasks, our benchmark employs task-specific metrics to evaluate whether an assistant appropriately changes or preserves its behavior, and aggregates paired change-and-preservation performance via harmonic means into an overall interaction score. Comprehensive evaluations of existing real-time audio-visual interaction systems reveal substantial performance gaps: current models struggle to ground interaction decisions in continuous visual streams, especially while they are speaking, and fail to balance timely behavior change with robust behavior preservation. We hope AV-DuplexBench facilitates the development of more natural and capable full-duplex audio-visual interaction assistants.",
      "upvotes": 41,
      "github_stars": 16,
      "github_repo": "https://github.com/SeerRay-Lab/AV-DuplexBench",
      "project_page": "https://seerray-lab.github.io/AV-DuplexBench/",
      "comments": 2,
      "org": "Xiaomi Research",
      "url": "https://huggingface.co/papers/2612.11004",
      "arxiv_url": "https://arxiv.org/abs/2612.11004",
      "title_ja": "AV-DuplexBench：全二重オーディオ・ビジュアル対話におけるインタラクション動態の評価",
      "summary_ja": "AIが自身の発話状態に関わらず、視覚と音声を統合して適切なタイミングで行動を変化・継続させる能力を測る指標。"
    },
    {
      "id": "2612.18082",
      "title": "CAMEL Framework: A Comprehensive Framework for Scaling Agent Systems and Applications",
      "abstract": "While research on multi-agent systems has shown their potential to handle increasingly complex tasks, we aim to provide a research infrastructure for finding the scaling laws of agents, which we hypothesize emerge from scaling the number of agents, environments, and evolution. Guided by this, we propose CAMEL, a multi-agent framework built on four core principles: evolvability, scalability, statefulness, and code-as-prompt. It provides a suite of plug-and-play modular components, with interfaces designed for both autonomous coding agents and human developers. We empirically evaluate the framework on 30+ benchmarks and applications across several domains, demonstrating its generality and effectiveness. CAMEL is open-sourced under the Apache-2.0 license and has received over 18,000 stars and 2,200 forks.",
      "upvotes": 41,
      "github_stars": 18142,
      "github_repo": "https://github.com/camel-ai/camel",
      "project_page": "https://www.camel-ai.org/",
      "comments": 3,
      "org": "CAMEL-AI.org",
      "url": "https://huggingface.co/papers/2612.18082",
      "arxiv_url": "https://arxiv.org/abs/2612.18082",
      "title_ja": "CAMELフレームワーク：エージェントシステムとアプリケーションのスケーリングのための包括的枠組み",
      "summary_ja": "エージェント数や環境を拡張することで知能が向上する「スケーリング則」を探求するための、モジュール式マルチエージェント基盤。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "NVIDIA's Open-Source NOCA Locks Down AI Agents Hitting 88% on OSWorld",
      "summary": "NVIDIA open-sources NOCA, a research harness that enforces five deterministic safeguards around computer-use agents without sacrificing benchmark scores. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/nvidia-s-open-source-noca-locks-down-ai-agents-hitting-88-on-osworld?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T07:43:48+09:00",
      "title_ja": "NVIDIAがAIエージェントの安全性を確保する「NOCA」をオープンソース化",
      "summary_ja": "ベンチマークスコアを維持しつつ、PC操作エージェントに5つの決定論的な安全策を適用可能にする。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Unsloth Squeezes Meta's Muse Glimmer 1.5 Into a 24 GB Consumer GPU",
      "summary": "Unsloth shipped GGUF and NVFP4 quantizations of Meta's new 30B open-weight coding agent model, letting it run on a single consumer GPU. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/unsloth-squeezes-meta-s-muse-glimmer-1-5-into-a-24-gb-consumer-gpu?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T07:13:31+09:00",
      "title_ja": "UnslothがMetaの「Muse Glimmer 1.5」を24GBの家庭用GPU向けに最適化",
      "summary_ja": "30Bのコーディングエージェントモデルを量子化し、単一の家庭用GPUでの実行を可能にした。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Oxford Finds 83.5% of Civitai's Purged Deepfake Models Survived as Mirrors",
      "summary": "A new audit finds that even after Civitai purged tens of thousands of deepfake models, 98.9% of them remain accessible through mirrors on other platforms. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/oxford-finds-83-5-of-civitai-s-purged-deepfake-models-survived-as-mirrors?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T06:12:32+09:00",
      "title_ja": "Civitaiから削除されたディープフェイクモデルの83.5%がミラーサイトで存続",
      "summary_ja": "大量の削除後も、ミラーサイトを通じてディープフェイクモデルの98.9%がアクセス可能な状態にある。"
    },
    {
      "lab": "AlphaSignal",
      "title": "SOLRICKS Builds a Community Upscaler to Fix MiniMax H3's Missing 2K Pass",
      "summary": "A community-built ComfyUI upscaler for MiniMax H3 videos pairs a learned latent upscaler with an INT8 LoRA refiner to push clips past 1080p. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/solricks-builds-a-community-upscaler-to-fix-minimax-h3-s-missing-2k-pass?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T05:12:26+09:00",
      "title_ja": "SOLRICKSがMiniMax H3の解像度不足を解消するコミュニティ製アップスケーラーを構築",
      "summary_ja": "潜在アップスケーラーとLoRAリファイナーを組み合わせ、動画を1080p以上に高画質化する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Google's Antigravity Turns a Text Prompt Into a Full App Theme",
      "summary": "Google Antigravity adds a /theme slash command that turns prompts, mood boards, or screenshots into shareable UI themes across the app and CLI. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/google-s-antigravity-turns-a-text-prompt-into-a-full-app-theme?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T04:43:48+09:00",
      "title_ja": "Googleの「Antigravity」：プロンプトからアプリ全体のテーマを生成",
      "summary_ja": "テキストや画像から、アプリやCLIで共有可能なUIテーマを自動生成するコマンドを追加。"
    },
    {
      "lab": "AlphaSignal",
      "title": "OpenDesign TV Puts Coding Agents in Charge of Short-Form Video for 10x Less",
      "summary": "OpenDesign TV is an open-source, local-first studio that drives short-form video production from inside coding agents like Codex and Claude Code. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/opendesign-tv-puts-coding-agents-in-charge-of-short-form-video-for-10x-less?utm_source=rss&utm_medium=feed",
      "published": "2026-12-20T04:12:05+09:00",
      "title_ja": "OpenDesign TV：コーディングエージェントを活用し動画制作コストを10分の1に削減",
      "summary_ja": "CodexやClaude Code等のエージェント内で短尺動画制作を完結させるローカルファーストのスタジオ。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーにリスクをもたらす理由",
      "summary_ja": "欧州で進められている検索データの共有要請が、個人のプライバシー保護に与える懸念を解説。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "Geminiを活用し、アルゴリズムと理論に基づいた数学的な証明プロセスを構築・発見する。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルネックを超えて：Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "健康・バイオサイエンス分野において、モデルの特殊化を通じてAI開発を迅速化する手法。"
    },
    {
      "lab": "OpenAI",
      "title": "Staying in the loop: Measuring human oversight of agent-mediated AI research",
      "summary": "OpenAI measures human oversight in AI research, tracking the decisions Codex makes when designing experiments and how often researchers can identify them.",
      "url": "https://openai.com/index/human-oversight-of-ai-research",
      "published": "2026-12-18T20:30:00+09:00",
      "title_ja": "ループ内に留まる：エージェントによるAI研究における人間の監視の測定",
      "summary_ja": "AIエージェントの実験設計を人間がどの程度把握し、適切に監視できているかを定量化する。"
    },
    {
      "lab": "OpenAI",
      "title": "How we built Intelligent UI in ChatGPT",
      "summary": "Learn how OpenAI built Intelligent UI in ChatGPT using a new response format, server-side compiler, client runtime, and platform-native renderers.",
      "url": "https://openai.com/index/how-we-built-intelligent-ui",
      "published": "2026-12-18T17:00:00+09:00",
      "title_ja": "ChatGPTにおける「インテリジェントUI」の構築手法",
      "summary_ja": "新しい応答形式やクライアントランタイムを用い、動的に変化するUIをChatGPTに実装した方法。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing GPT-Live-1.2 with full-duplex video",
      "summary": "GPT-Live-1.2 brings full-duplex video to ChatGPT and the OpenAI API. It can see what you share while listening and responding to you in real time.",
      "url": "https://openai.com/index/introducing-gpt-live-1-2",
      "published": "2026-12-18T17:00:00+09:00",
      "title_ja": "フルデュプレックス・ビデオに対応した「GPT-Live-1.2」の発表",
      "summary_ja": "リアルタイムで映像を共有しながら、聴取と発話を同時に行える完全複信ビデオ機能を追加。"
    },
    {
      "lab": "Hugging Face",
      "title": "Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts",
      "published": "2026-12-18T14:00:13+09:00",
      "title_ja": "NVIDIA Nemotron 3.5 Transcribeによるアラビア語音声認識：プロンプト言語の重要性",
      "summary_ja": "アラビア語の音声認識精度を向上させるために、プロンプトに用いる言語が果たす役割を解説。"
    },
    {
      "lab": "OpenAI",
      "title": "How a small wealth firm puts ChatGPT, Codex, and dots to work",
      "summary": "Abundance Wealth Counselors leverages AI to automate paperwork, build custom tools, and catch issues before they become problems.",
      "url": "https://openai.com/business/customer-stories/abundance-wealth-counselors",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "小規模な資産運用会社がChatGPT、Codex、dotsを活用する方法",
      "summary_ja": "AIを導入し、事務作業の自動化やカスタムツールの構築、問題の早期発見を実現した事例。"
    },
    {
      "lab": "OpenAI",
      "title": "Qodo reviews code 1.5x as fast with 50% fewer tokens",
      "summary": "GPT-5.6 speeds up reviews and cuts token use compared with GPT-5.5, while GPT-6 raises the share of bug findings users act on by 20%.",
      "url": "https://openai.com/business/customer-stories/qodo",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qodoがコードレビューを1.5倍高速化、トークン使用量を50%削減",
      "summary_ja": "最新のGPTモデル活用により、レビューの効率化とバグ発見に対するユーザーの修正率向上を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Market beyond your means",
      "summary": "Use ChatGPT for Marketing to turn customer research into campaign briefs, on-brand emails, ads, and videos with the new Marketing plugin.",
      "url": "https://openai.com/index/market-beyond-your-means",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "能力以上のマーケティングを展開する",
      "summary_ja": "ChatGPTの新しいマーケティングプラグインを用いて、調査からキャンペーン制作までを自動化する。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルにおけるスケーリング則",
      "summary_ja": "テキストを介さず音声のみで学習するモデルが、計算量に応じてどのように性能向上するかを調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4ハーネスアダプター：あらゆる推論レベルで効率的なエージェントコーディングを実現",
      "summary_ja": "単一のLoRAアダプターを用いることで、多様な推論段階におけるコーディングの効率化を図る。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3に向けたvLLMへのセグメンテーションとテキストフリー・ポインティングの追加",
      "summary_ja": "モデルに画像領域の分割や視覚的なポインティング機能を統合し、vLLMでの推論を拡張する。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによるフロンティアモデルの増強",
      "summary_ja": "最新のGranite Switchを導入し、最先端AIモデルの機能や効率を補完・強化する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "好みと意図の融合：Apple Music検索における関連性ゲート型パーソナライズ",
      "summary_ja": "ユーザーの履歴を活用し、フィルターバブルを防ぎつつ検索の曖昧さを解消する仕組みを導入。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共活性化による投機的デコードを用いた効率的なMoE",
      "summary_ja": "メモリ転送のボトルネックを解消し、MoEモデルにおける投機的デコードの推論速度を向上させる。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの変遷：専門性、アクセス、そして透明性",
      "summary_ja": "AIモデルを評価するための手法やアクセス権、公開性の現状と課題を網羅的にマッピングする。"
    },
    {
      "lab": "Hugging Face",
      "title": "SmolSwarm: learning to collaborate through self-distillation",
      "summary": "",
      "url": "https://huggingface.co/blog/smolswarm",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "SmolSwarm：自己蒸留を通じて協調を学習する",
      "summary_ja": "小型モデルが自己蒸留のプロセスを経て、互いに連携してタスクを遂行する能力を習得する。"
    },
    {
      "lab": "Google Research",
      "title": "Building planetary resilience against disease outbreaks",
      "summary": "Earth AI",
      "url": "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/",
      "published": "2026-12-17T06:50:44+09:00",
      "title_ja": "感染症アウトブレイクに対する地球規模の回復力の構築",
      "summary_ja": "Earth AIを活用し、疾病の発生から社会を守るための強靭なインフラや予測体制を構築する。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/",
      "published": "2026-12-17T05:03:38+09:00",
      "title_ja": "Gemini Live 1およびGemini Live Duplex 1による自然な会話の追求",
      "summary_ja": "AIとの対話をより自然にするための、高度なリアルタイム音声・双方向通信技術の進化。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Advancing frontier cyber defense with Gemini Titanium",
      "summary": "",
      "url": "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/",
      "published": "2026-12-17T01:00:35+09:00",
      "title_ja": "Gemini Titaniumによる最先端のサイバー防衛の推進",
      "summary_ja": "Geminiの高度な推論能力を活用し、サイバー攻撃からシステムを守るための防御体制を強化。"
    },
    {
      "lab": "Apple ML",
      "title": "PhotoPeel: Decomposing Photos into Multiple Layers",
      "summary": "Image layer decomposition converts an image into editable RGBA foreground layers and a background image. However, pretrained diffusion models typically use VAEs that encode only RGB images. Most decomposition methods therefore train a specialized RGBA-VAE or an additional alpha decoder, which adds a separate training stage before adapting the diffusion backbone. We introduce PhotoPeel, which adapts a pretrained diffusion transformer for multi-layer decomposition while keeping its original RGB-VAE frozen. Representing each foreground alpha matte as a grayscale image allows the same VAE to…",
      "url": "https://machinelearning.apple.com/research/photopeel-layer-decomposition",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "PhotoPeel：写真を複数のレイヤーに分解する技術",
      "summary_ja": "事前学習済みの拡散モデルを使い、画像を編集可能な前景レイヤーと背景に分離する手法。"
    },
    {
      "lab": "Google Research",
      "title": "Google Research 2026: Asking bold questions, accelerating breakthroughs",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/asking-bold-questions-accelerating-breakthroughs/",
      "published": "2026-12-16T05:59:00+09:00",
      "title_ja": "Google Research 2026：大胆な問いを立て、突破口を加速させる",
      "summary_ja": "2026年に向けたアルゴリズムと理論の展望として、科学的な飛躍を促す研究方針を提示。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Lyria 4: Evolving music generation into co-production",
      "summary": "",
      "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/",
      "published": "2026-12-16T03:01:30+09:00",
      "title_ja": "Lyria 4：音楽生成を共同制作（コー・プロダクション）へと進化させる",
      "summary_ja": "単なる自動生成を超えて、AIが制作パートナーとして音楽制作に関与する新たな段階への移行。"
    }
  ]
};
