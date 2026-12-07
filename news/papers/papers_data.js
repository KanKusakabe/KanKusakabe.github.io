window.papersData = {
  "updated_at": "2026-12-07 10:55 JST",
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
    }
  ],
  "hf": [
    {
      "id": "2611.41659",
      "title": "Time to Ground: Can GUI Grounding Match Human Efficiency?",
      "abstract": "GUI tasks require repeated visual grounding, whose efficiency is key to completion time. Efficiency relative to humans matters for agents' practical value and adoption. High-performing agents often pursue accuracy through extended reasoning, zooming, and cropping at substantial latency costs, yet this trade-off lacks systematic human-referenced evaluation. We introduce ScreenSpot-Efficiency (SS-E), the most comprehensive GUI grounding efficiency benchmark to date. Its 9,160 tasks from real screen recordings span 36 scenario types across diverse devices, covering the vast majority of everyday work and life scenarios. These tasks cover routine grounding for fast localization in common operations and time-sensitive grounding for timely responses to interface changes and other participants' actions. We annotate every task in SS-E and 4 influential grounding benchmarks with human expert completion times. We propose Human-referenced Grounding Accuracy-Time Efficiency (H-GATE), a metric jointly evaluating accuracy and latency against per-task references. Our evaluation spans 5 benchmarks, 7 GPU types, 14 model families, 38 models, and 87 inference configurations. State-of-the-art agents approach human expert efficiency on simple tasks, yet all evaluated agents lag substantially behind on tasks involving small targets, complex interfaces, and stringent response-time requirements, as in SS-E. Extended reasoning and zooming generally reduce efficiency. Moderate reductions in visual-token budgets improve efficiency for some models. Some reduced budgets increase latency relative to the default setting, while aggressive reductions sharply lower grounding accuracy. The most efficient model varies across hardware, and mixture-of-experts models show strong efficiency potential. SS-E and H-GATE support human-referenced efficiency evaluation and guide the development of accurate, responsive GUI agents.",
      "upvotes": 275,
      "github_stars": 37,
      "github_repo": "https://github.com/DANG-ai/ScreenSpot-Efficiency-Code",
      "project_page": "https://dang-ai.github.io/ScreenSpot-Efficiency/",
      "comments": 10,
      "org": "OpenDataLab",
      "url": "https://huggingface.co/papers/2611.41659",
      "arxiv_url": "https://arxiv.org/abs/2611.41659",
      "title_ja": "Time to Ground: GUIグラウンディングは人間の効率に匹敵できるか？",
      "summary_ja": "GUI操作の効率を評価するSS-Eベンチマークを提案し、AIと人間の速度差を検証。"
    },
    {
      "id": "2612.00725",
      "title": "PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act",
      "abstract": "As multimodal large language models (MLLMs) move from static perception into embodied agents, they must do more than interpret a curated frame: they must actively explore an environment, synthesize scattered clues, and act reliably as their own interventions reshape the world. Yet existing benchmarks rarely disentangle whether an agent fails to find evidence, reason over it, or execute multi-stage dependencies. We introduce PuzzleMixEscape, an interactive 3D escape-room benchmark of 94 levels spanning six core capabilities and four difficulty tiers that cross exploration scope with puzzle complexity. Across six frontier MLLMs, we uncover a striking knowing--doing chasm: models readily solve standalone puzzles---and reach up to 81.8% escape rates when clues are localized---yet collapse to 9.1% when complex puzzles must be solved alongside extensive exploration, whereas human players escape every level. Trajectory diagnostics show that models usually locate key clues and act purposefully, but struggle to perceive failed physical actions visually and to sustain multi-stage plans. To mitigate long-horizon state loss, we propose CoordMem, an evidence-grounded memory architecture that decouples memory curation from action selection; selectively surfacing task-relevant context lifts escape rate by +4.2%, whereas dumping full memory yields zero gain.",
      "upvotes": 238,
      "github_stars": 5,
      "github_repo": "https://github.com/r1234chen/PuzzleMixEscape",
      "project_page": "https://r1234chen.github.io/PuzzleMixEscape/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.00725",
      "arxiv_url": "https://arxiv.org/abs/2612.00725",
      "title_ja": "PuzzleMixEscape: マルチモーダルLLMに探索・思考・行動をさせる",
      "summary_ja": "3D脱出ゲームを用いて、MLLMの探索・推論・実行能力の乖離を測定する評価指標。"
    },
    {
      "id": "2612.04362",
      "title": "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments",
      "abstract": "Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVerse, the first large-scale benchmark focused on open-world embodiments and task scenarios. It comprises 1,000 tasks spanning 143 embodiments, derived from real-world scenarios and constructed through a comprehensive real-to-sim pipeline. Beyond ideal operating conditions, EmbodiVerse incorporates disruptions encountered in practical deployment, evaluating adaptation to missing configuration information, sensor faults, and actuator faults. Extensive experiments reveal emerging embodiment awareness and online identification as frontier foundation models perform manipulation and locomotion across diverse morphologies. Yet translating this understanding into reliable, safe action remains challenging for precise contact control and continuous dynamic stabilization. By open-sourcing EmbodiVerse, we provide a shared platform for advancing physical AI in the open world.",
      "upvotes": 217,
      "github_stars": 113,
      "github_repo": "https://github.com/MirroS-Lab/EmbodiVerse",
      "project_page": "https://embodiverse.github.io",
      "comments": 2,
      "org": "MirroS",
      "url": "https://huggingface.co/papers/2612.04362",
      "arxiv_url": "https://arxiv.org/abs/2612.04362",
      "title_ja": "EmbodiVerse: オープンワールドの身体性のための汎用物理知能ベンチマーク",
      "summary_ja": "143種の多様なロボット形態と故障状況への適応を評価する大規模物理AI試験環境。"
    },
    {
      "id": "2612.02442",
      "title": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
      "abstract": "The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods. We show that this lesson has now come to agent harnesses. Mainstream harnesses decide a great deal on the model's behalf -- prompts prescribe how to approach a task, tool suites and timeouts fix how to act, and threshold compaction decides what to remember -- and every such decision is fixed before the model has seen the task. For weaker models these presets are a crutch; for frontier models they become a cage. We introduce Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter -- and let it decide everything else. Across five domains and three frontier model families, Freehand is better, cheaper, and faster at the same time. It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 49% lower cost, and runs fastest on average: in a controlled side-by-side rerun, each of the other harnesses takes 17-62% longer. It also outperforms OpenCode, Pi, DeepSeek Harness, and a bash-only harness that still fixes its workflow and timeouts, while with lower-tier models the first-party harnesses win again. As models grow stronger, the best harness is the one that decides the least. Code: https://github.com/microsoft/FreeHand",
      "upvotes": 185,
      "github_stars": 3195,
      "github_repo": "https://github.com/microsoft/FreeHand",
      "project_page": "https://microsoft.github.io/FreeHand/",
      "comments": 4,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02442",
      "arxiv_url": "https://arxiv.org/abs/2612.02442",
      "title_ja": "Freehand: エージェントハーネスに訪れた「苦い教訓」",
      "summary_ja": "モデルに最小限のツールのみを与え、行動方針を自律決定させる汎用エージェント基盤。"
    },
    {
      "id": "2612.03907",
      "title": "Recurloop Transformer: Superposition Across Depth and Tokens",
      "abstract": "Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficiency can be pushed at fixed parameter count, in both finite-data and fresh-data regimes. A natural route is superposition, reusing shared weights for multiple computation steps along the two orthogonal dimensions of autoregressive modeling. Vertical depth loops iterate shared layers within each token, while horizontal cross-token loops pass each position's final state to the next token. Unifying both promises compounding gains, yet naive single-stream composition creates a representational conflict between token identity and carried history, trailing a plain Looped baseline at matched compute. Guided by ablations and mechanistic analysis, we introduce the Recurloop Transformer, combining gated RMS-rescaled feedback, asymmetric two-stream multiplexing, and a periodic multi-pass schedule, where preserving an unperturbed token pathway enables cleaner information fusion between current tokens and carried history. Across 113M-1.3B parameters, Recurloop outperforms standard and looped baselines at every scale under matched tokens and FLOPs, delivering up to 2.39x FLOP efficiency (2.0x without data repetition), higher effective dense capacity, and 1.64x-1.85x H100 wall-clock training speedups. At 1.3B, Recurloop also achieves substantially stronger entity tracking and scratchpad-free code execution while surpassing Qwen3.5-2B-Base on the ten-task mean and all four math and coding benchmarks. Full-prefix decoding with Parallel KV caching aligns inference with training, adding +7.6 points at 1.3B while retaining 87%-93% of single-pass decode speed. We release all models, data, and code.",
      "upvotes": 131,
      "github_stars": 78,
      "github_repo": "https://github.com/zgcagi/Recurloop",
      "project_page": "",
      "comments": 2,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.03907",
      "arxiv_url": "https://arxiv.org/abs/2612.03907",
      "title_ja": "Recurloop Transformer: 深さとトークンを跨ぐ重ね合わせ",
      "summary_ja": "層とトークン間で重みを共有し、固定パラメータ数で効率的に性能を高める新アーキテクチャ。"
    },
    {
      "id": "2612.02428",
      "title": "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
      "abstract": "Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds are increasingly specified upstream -- through detailed prompts, reference images and clips, or spatial proxies from artists, programs, game engines, and simulators -- leaving the video model to preserve what is specified and fill in the remaining visual detail. We call video models used this way generative renderers, and argue that video generation is shifting from open-ended content invention toward faithful conditional rendering. We organize external inputs along a specification ladder: text prompts (tier 0), subject references (tier 1), combinations of images, clips, audio, and timed text (tier 2), and externally constructed structure (tier 3), supplied as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesizing over 340 works and comparing 72 representative systems across tiers 1-3, we examine why this shift is happening now (physics, memory, iteration cost), why completing coarse proxies generatively remains attractive where rasterization requires finished 3D assets, and what separates 2026 systems from 2023 pipelines: persistent programmatic state, native clay references in commercial models, and real-time streaming. We then review interfaces, proxy interpretation, training, streaming, adherence evaluation, and the conditions under which this separation would fold back toward end-to-end generation.",
      "upvotes": 124,
      "github_stars": 142,
      "github_repo": "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      "project_page": "https://genrender-hub.github.io/",
      "comments": 4,
      "org": "The Chinese University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.02428",
      "arxiv_url": "https://arxiv.org/abs/2612.02428",
      "title_ja": "生成レンダラーとしてのビデオモデル：基盤、インターフェース、システム",
      "summary_ja": "動画生成を自由な創作から、外部入力に基づく忠実な条件付きレンダリングへと再定義。"
    },
    {
      "id": "2611.41434",
      "title": "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks",
      "abstract": "Recent large language model (LLM) agents exhibit promising capabilities on complex long-horizon tasks yet introduce more challenging and covert safety risks. In this work, we propose an efficient framework for characterizing, evaluating, and mitigating these risks in long-horizon agent tasks. Specifically, we update the agentic safety taxonomy to accommodate emergent risks from long-horizon execution scenarios with ATBench-Pro. We further develop ManipulationArena and introduce goal manipulation attack methods, which frequently occur in long-horizon agent tasks. To identify these risks more efficiently, we train AgentDoG2, AgentDoG-Jev, and AgentDoG-Step (0.8B, 2B, 4B, 8B, and 9B parameters) for trajectory- and step-level safety evaluation, outperforming closed-source models (e.g., GPT-6.1-Sol) with almost 100x speedup compared to AgentDoG1.5. Finally, we explore a preliminary safe agentic recursive self-improvement method with AgentDoG for auto-alignment. Extensive experimental results indicate that the AgentDoG2 family and the proposed attack method achieve state-of-the-art performance in diverse and complex long-horizon agentic scenarios. All models and datasets are openly released.",
      "upvotes": 114,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://github.com/AI45Lab/AgentDoG",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.41434",
      "arxiv_url": "https://arxiv.org/abs/2611.41434",
      "title_ja": "AgentDoG2: 長期エージェントタスクにおける創発的リスクのための効率的アライメント",
      "summary_ja": "長期タスクで発生する複雑な安全リスクを評価・抑制するための軽量な学習フレームワーク。"
    },
    {
      "id": "2611.38800",
      "title": "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
      "abstract": "As Large Language Models (LLMs) advance in programming, complex game generation has emerged as a challenging testbed for spatial reasoning capability. However, evaluating generated games beyond runnability remains difficult: existing benchmarks rely mainly on programmatic checks or LLM-as-judges, overlooking the open-ended, subjective nature of player experience. We introduce AAAWorld, a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres. Our play-before-judge protocol pairs synchronized gameplay recordings and inputs with human ratings to measure Reference Attainment (RA), the percentage of quality achieved relative to the reference game. We propose an Efficient Elimination Evaluation (EEE) mechanism to facilitate game generation evaluation across Easy, Medium, and Hard tasks, plus a 15-task challenge comparing five harnesses and four-round feedback strategies. In the main study, certified annotators contributed 11,794 qualified evaluations over 979 playable versions across eight models and five harnesses. GPT-6 Astra achieves the highest RA in all three OpenCode tiers and outperforms Opus 5.5 on Easy and Medium despite lower Auto checklist scores. Multi-round analysis shows player feedback outperforms Reward-driven Self-Improvement (RSI) guided by Auto reports across both playability bottlenecks and overall experience. Our trained Game Reviewer Agent (GRA) produces scores closer to human judgments than those of the frozen baselines, with DEV/TEST mean absolute errors of 6.92/7.45 when scoring shared human replays (GRA-35B) and 7.58/7.85 when playing and scoring its own trajectories (GRA-GRPO-9B).",
      "upvotes": 112,
      "github_stars": 139,
      "github_repo": "https://github.com/InfRec-Cardinal/AAAWorld",
      "project_page": "https://bench.cardinal-agi.com/aaaworld",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2611.38800",
      "arxiv_url": "https://arxiv.org/abs/2611.38800",
      "title_ja": "AAAWorld: 単一プロンプトからのAAAゲーム生成にどこまで近づいたか？",
      "summary_ja": "人間のプレイ体験に基づき、LLMが生成したゲームの品質を評価するベンチマーク。"
    },
    {
      "id": "2611.34821",
      "title": "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?",
      "abstract": "Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard MoE at matched budgets (parameters, FLOPs and KV cache). However, the reported gains still confound parameter revisit with other design choices, e.g., network shape and residual scale. We ask, what does parameter revisit itself buy? Using matched non-revisit controls, we find that parameter revisit itself buys almost nothing. We argue that revisit only offers a freedom an MoE already has, i.e., trading experts for depth (more layers, fewer experts each) at fixed parameters. First, at matched budgets, we decompose the state-of-the-art looped recipe, with revisit last. A non-revisit control retains all the gain. Most comes from network shape, and the rest from residual scale. We prove this scale acts as a lower learning rate on revisited layers. This helps under AdamW's uneven layer step sizes, but disappears under Muon, which keeps them nearly equal. Second, beyond matched budgets, we evaluate revisit by adding compute at fixed parameters. One extra visit gains more than doubling the experts. Yet without revisit, a deeper standard MoE at equal parameters and compute obtains 90.2% of that gain under Muon. Overall, gains come from network shape, the optimizer and added compute, which a standard MoE can adopt. Accordingly, we propose LoopTitan-Base as a stronger MoE baseline. Under Muon, it matches the strongest looped recipe without revisit or residual scale. We open-source LoopTitan and release 17 pretrained models (including LoopTitan-Base and the control). Our experiment record is public as GitHub issues, with predictions pre-registered and the full exploration history kept. This is our Phase 1 technical report, laying the foundation for follow-up studies.",
      "upvotes": 111,
      "github_stars": 293,
      "github_repo": "https://github.com/datamllab/LoopTitan",
      "project_page": "https://datamllab.github.io/LoopTitan/",
      "comments": 4,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34821",
      "arxiv_url": "https://arxiv.org/abs/2611.34821",
      "title_ja": "LoopTitan: パラメータ再訪問はMixture-of-Expertsに何をもたらすか？",
      "summary_ja": "MoEでの層の繰り返し利用が、実はパラメータと深さのトレードオフに過ぎないことを解明。"
    },
    {
      "id": "2612.03216",
      "title": "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model",
      "abstract": "Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains challenging. Rather than relying on independent diffusion backbones or auxiliary VAE representations, we introduce Beers, an end-to-end UMM that directly preserves the native visual encoder and language backbone of a pretrained VLM, fully sharing multimodal computation across understanding, generation, and editing. To address the challenges of direct RGB prediction, we introduce a Dimension Bottleneck into the gated detail-residual pathway and append three Transformer blocks in the pixel prediction head. Furthermore, we construct a progressive training paradigm by incorporating Masked Image Reconstruction during pretraining and continuously co-training on instruction-based editing, which mitigates task conflicts, enables a smooth transfer from understanding to generation, and unlocks zero-shot generalization to multi-turn image editing. Extensive experiments demonstrate that Beers achieves state-of-the-art generation performance among UMMs of comparable scale while nearly fully preserving the VLM's understanding capabilities.",
      "upvotes": 110,
      "github_stars": 43,
      "github_repo": "https://github.com/ernie-research/Beers",
      "project_page": "https://ernie-research.github.io/Beers/",
      "comments": 4,
      "org": "ernie-research",
      "url": "https://huggingface.co/papers/2612.03216",
      "arxiv_url": "https://arxiv.org/abs/2612.03216",
      "title_ja": "Beers: 学習済み視覚言語モデルにおけるピクセル空間生成の解放",
      "summary_ja": "VLMの構成要素を維持したまま、画像理解・生成・編集を統合したマルチモーダルモデル。"
    },
    {
      "id": "2612.05086",
      "title": "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky",
      "abstract": "Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a district is best seen from above; a tree falling onto a street, from the ground. A recent real-city world model, Seoul World Model (SWM1), renders long-range videos across Seoul from retrieved street-view images, but it leaves these decisions to user-specified text prompts and camera paths, and it observes the city only from street level. To mitigate these limitations, we present Seoul World Model 2 (SWM2), an agentic world simulator that makes these decisions from a natural-language query and observes the city from street level to aerial views. Its agentic workflow derives scenario constraints from terrain, building, and other geospatial records, and plans a camera route at the altitude the scenario calls for. It then edits the retrieved references into a simulation draft that shows the scenario's extent and progression while preserving the surrounding cityscape, and the world model synthesizes the dynamics between these states. To observe the city from above, we synthesize flight videos from sparse aerial panoramas. The world model is trained jointly on aerial and street-level videos, with camera motion normalized to a shared scale so that the same camera control applies at both altitudes. SWM2 reduces street-level FVD by 27.3% and aerial camera error by 65.9% relative to SWM1. It also achieves the best simulation performance among the evaluated video world models and video editing models.",
      "upvotes": 103,
      "github_stars": 78,
      "github_repo": "https://github.com/naver-ai/seoul-world-model-2",
      "project_page": "https://seoul-world-model-2.github.io/",
      "comments": 3,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.05086",
      "arxiv_url": "https://arxiv.org/abs/2612.05086",
      "title_ja": "Seoul World Model 2: 地上から空までをカバーする実在都市のエージェント型シミュレーション",
      "summary_ja": "都市の災害等のシナリオに応じ、AIが自律的に最適な視点とカメラ経路を選択し描画する。"
    },
    {
      "id": "2611.41901",
      "title": "EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training",
      "abstract": "Data-centric recursive self-improvement (RSI) seeks to improve a model by repeatedly turning its evolving behavior into new training data. For tool-using agents, sustaining this process is more difficult because the data are executable environments: each round must preserve a coherent and tight connection from observed behavior to training intent, executable realization, and realized learning outcomes. Our analysis finds that even a capable agent frequently loses this connection, showing an incomplete understanding of model behavior, unfaithful implementation of intended environments, and ineffective use of feedback across iterations. To address these challenges, we introduce , a framework that organizes environment evolution around traceable training targets. It combines a traceable behavioral map to expose recurring patterns, iterative environment construction to faithfully realize training targets as executable environments, and target-conditioned context refinement to facilitate accumulated feedback utilization. This turns environment generation from a sequence of isolated attempts into a closed-loop data improvement process that adapts as the target model changes. Extensive experiments on τ^2-Bench, BFCL-v4, and AppWorld show that yields substantial improvements in the target model's performance, while the vanilla agent baseline shows no consistent improvement trend.",
      "upvotes": 99,
      "github_stars": 22,
      "github_repo": "https://github.com/microsoft/EnvOpt",
      "project_page": "https://microsoft.github.io/EnvOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2611.41901",
      "arxiv_url": "https://arxiv.org/abs/2611.41901",
      "title_ja": "EnvOpt: エージェント事後学習のためのクローズドループ環境最適化",
      "summary_ja": "エージェント自身の行動から実行環境を自己改善・生成し、学習効率を高めるフレームワーク。"
    },
    {
      "id": "2611.38132",
      "title": "Skill-Venus: Towards Agent-Oriented Skill Search",
      "abstract": "As large language model (LLM) agents increasingly rely on external skills to solve complex tasks, effectively retrieving useful skills from large repositories has become essential. However, existing skill search methods primarily rely on the initial user request, overlooking the evolving capability needs that arise as agents execute tasks. To address this limitation, we introduce Skill-Venus, an agent-oriented skill search framework that enables a new paradigm of on-demand skill acquisition through a skill-search meta-skill. Agents use the meta-skill to autonomously formulate queries for the current step, inspect candidate skills, load suitable ones, and search again as new needs arise. Training a skill search model for this paradigm requires data that capture both what agents search for during execution and which skills help them make progress. To obtain these data, we develop a skill-grounded synthesis pipeline that produces nearly 100K executable tasks and collect trajectories from agents performing them. From these trajectories, we extract search queries and derive supervision based on skill relevance, adoption, and utility to train our skill searcher with a masked contrastive objective. We further construct complementary benchmarks for offline skill search and end-to-end task execution. Extensive experiments demonstrate that Skill-Venus improves skill search performance over corresponding base models. Notably, across three agent models, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4%, demonstrating the value of skill search aligned with agents' evolving capability needs.",
      "upvotes": 94,
      "github_stars": 20,
      "github_repo": "https://github.com/inclusionAI/Skill-Venus",
      "project_page": "https://huggingface.co/collections/inclusionAI/skill-venus",
      "comments": 4,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2611.38132",
      "arxiv_url": "https://arxiv.org/abs/2611.38132",
      "title_ja": "Skill-Venus: エージェント指向のスキル検索に向けて",
      "summary_ja": "タスク進行中に必要なスキルをエージェントが自律的に検索・取得できるメタスキル体系。"
    },
    {
      "id": "2612.01618",
      "title": "WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation",
      "abstract": "We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexible model structure and concise training paradigm. First, we develop an Asymmetrical Mixture-of-Transformer (A-MoT), which unifies understanding and generation in a native pixel-space architecture. For the first time to our best knowledge, it tails attention residuals transformer into MoT, via asymmetrical attention and expert design for understanding and generation branches respectively. Such distinct adaptation integrate power from both model structures, allowing our WeGen2 to alleviate task conflict as well as lift model capacity for complex creation. Second, we introduce a Progressive Heterogeneous Training (PHT) paradigm, which optimizes A-MoT with heterogeneous task types and progressive visual resolutions via compositional training stages of alignment and creation. Such multi-granular optimization effectively boost our WeGen2 for diversified creation. With 61B total / 7B activated parameters, our WeGen2 achieves the top-tier performance on 11 generation/editing benchmarks, and shows elaborate creation capacity on various challenging commercial applications.",
      "upvotes": 88,
      "github_stars": 24,
      "github_repo": "https://github.com/WeChatCV/WeGen2",
      "project_page": "https://wechatcv.github.io/WeGen2/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.01618",
      "arxiv_url": "https://arxiv.org/abs/2612.01618",
      "title_ja": "WeGen2: 統合的なマルチモーダル創作のためのネイティブピクセル空間モデリング",
      "summary_ja": "理解と生成を非対称なMoT構造で統合し、テキストや画像を含む高度な創作を可能にする。"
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
      "title_ja": "EmbodiedExploreGym: 探索・相互作用・記憶を通じた身体的タスクの完遂",
      "summary_ja": "3D環境での一人称視点による探索と、高度な計画能力を評価する身体的AIベンチマーク。"
    },
    {
      "id": "2612.06322",
      "title": "Agentic Geometric Perception",
      "abstract": "AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce Agentic Geometric Perception, a formulation in which an agent uses test-time computation to search over the inference procedure itself. We instantiate this formulation with an off-the-shelf coding agent that, given images or video, a natural language task description, and existing methods as tools, writes and executes a program tailored to each sample without task-specific training. Across 12 tasks spanning camera and object pose estimation, point tracking, and view synthesis, this minimal instantiation outperforms the strongest existing method in 15 of 16 benchmark settings, with accuracy improvements of up to 5.8x. Beyond improving accuracy, the programs constructed by the agent reveal useful combinations of information and geometric reasoning, suggesting directions for future geometric perception methods.",
      "upvotes": 81,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://agentic-geometric-perception.github.io/",
      "comments": 3,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.06322",
      "arxiv_url": "https://arxiv.org/abs/2612.06322",
      "title_ja": "エージェント幾何知覚",
      "summary_ja": "ツールを動的に組み合わせ、推論戦略を適応させて3D構造や動きを復元するAI手法。"
    },
    {
      "id": "2611.37452",
      "title": "When Does Temporal Grounding Help Video Reasoning?",
      "abstract": "Temporally Grounded Reasoning (TGR) models first predict the video spans that support their answer, and then answer the question. Whether the answer actually depends on these spans is still unclear, and existing benchmarks were not designed to measure this dependence, which we call grounding reliance. We study this by introducing ReliaNeedle, a controlled needle-in-a-haystack benchmark whose answers require the visual evidence inside the annotated span. To measure reliance without ground-truth span annotations, we introduce ReGAP, which compares the confidence change after deleting the predicted span with that after deleting equally long random segments, and validate it on ReliaNeedle. Despite strong results on standard metrics, most TGR models rely on their predicted spans less than their pretrained backbones do. We trace this weakness to training data and recipes. For the data, we introduce RelyGen to annotate VideoQA pairs with correctly located, necessary evidence spans; training on just 20k such samples more than doubles ReGAP. Our training analysis shows that supervised initialization is needed to couple answering with localization. Subsequent reinforcement learning with a grounding-only reward improves both reliance and accuracy, whereas rewarding answers erodes reliance. Finally, better temporal grounding improves accuracy only for high-reliance models, showing that temporal grounding helps video reasoning only when the answer relies on it.",
      "upvotes": 78,
      "github_stars": 53,
      "github_repo": "https://github.com/shuyansy/TGR-Reliance",
      "project_page": "https://shuyansy.github.io/TGR-Reliance/",
      "comments": 4,
      "org": "Multimedia and Human Understanding Group",
      "url": "https://huggingface.co/papers/2611.37452",
      "arxiv_url": "https://arxiv.org/abs/2611.37452",
      "title_ja": "時間的グラウンディングはいつ動画推論を助けるのか？",
      "summary_ja": "動画内の根拠箇所特定が、回答の正確性に真に寄与しているかを測定する新指標の提案。"
    },
    {
      "id": "2612.04349",
      "title": "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding",
      "abstract": "Understanding motion and evolving spatial relationships in 3D remains challenging for multimodal large language models (MLLMs). 3D trajectories provide explicit motion evidence for such 4D understanding, but from whose motion and which perspective should MLLMs see? Our controlled study shows that providing world coordinate trajectories yields only limited gains in 4D question answering (QA). Expressing the same motion from the perspective aligned with the question, however, substantially improves the performance. This finding motivates Quartet4D, a framework that constructs and learns to use question-aligned relative trajectories for 4D QA. Its grounding module identifies the target and required perspective for trajectory construction, while Trajectory-QA MLLM uses the resulting motion evidence to answer questions. Experiments on DSI-Bench and VLM4D demonstrate consistent improvements over geometry-enhanced models. These gains show that expressing motion directly from the question's perspective helps MLLMs learn to digest 3D trajectory evidence more effectively for 4D QA.",
      "upvotes": 72,
      "github_stars": 12,
      "github_repo": "https://github.com/cvlab-kaist/Quartet4D",
      "project_page": "https://cvlab-kaist.github.io/Quartet4D/",
      "comments": 2,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.04349",
      "arxiv_url": "https://arxiv.org/abs/2612.04349",
      "title_ja": "正しい視点からの動き：4D理解のための質問整合相対軌跡によるMLLMの改善",
      "summary_ja": "質問の内容に合わせた相対的な視点から物体の動きを捉えることで、4D理解力を向上。"
    },
    {
      "id": "2612.02431",
      "title": "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback",
      "abstract": "Evaluating open-ended outputs requires task-dependent judgments across multiple aspects of quality that must be balanced in context. Existing proxy metrics and model-based evaluators do not consistently align with human preferences. Although humans can often identify the better of two outputs, converting those judgments into an effective evaluation procedure remains difficult. We present EvalOpt, a framework that evolves evaluators for open-ended tasks from human feedback while keeping base-model weights fixed. EvalOpt combines disagreement-based preference mining with depth-first evaluator evolution. It maintains a promising improvement direction across revisions until diagnostics support moving on or a rejection or resource limit is reached, while unsuccessful candidates guide further revisions without replacing the best evaluator retained on validation data. Across 19 domains, EvalOpt achieves 69.6% held-out decisive-pair accuracy, outperforming the initial Seed evaluator and GEPA, the strongest baseline, by 8.0 and 5.5 percentage points under matched feedback and search budgets. On four analysis domains, it exceeds fixed-patience continuation by 3.9 points, while preference mining improves over random sampling by 1.8 points in existing-label replay at the same feedback budget. Independent blinded judgments favor EvalOpt-guided over Seed-guided outputs at tie-aware preference rates of 60.8% for critique-guided refinement and 59.1% for reward-guided training.",
      "upvotes": 71,
      "github_stars": 39,
      "github_repo": "https://github.com/microsoft/EvalOpt",
      "project_page": "https://microsoft.github.io/EvalOpt/",
      "comments": 3,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.02431",
      "arxiv_url": "https://arxiv.org/abs/2612.02431",
      "title_ja": "EvalOpt: 人間からのフィードバックによるオープンエンドタスク評価器の進化",
      "summary_ja": "モデル重みを固定したまま、人間の好みに合うよう評価手順を自律的に洗練させる手法。"
    },
    {
      "id": "2611.37432",
      "title": "Native Scalable Memory Models with Transformers",
      "abstract": "We introduce Memory Transformer (MeT), a novel method for native visual memory modeling that opens a new scaling dimension for vision Transformers. Its hierarchical memory maintains recurrent states updated from spatial features and returned through residual readouts, making persistent context an intrinsic part of the representation hierarchy. A separate hidden-state width controls memory capacity independently of backbone width and depth, while the retained state remains bounded as the input sequence grows. MeT reveals two complementary scaling trends: increasing memory capacity consistently improves accuracy at a fixed spatial backbone, and larger models deliver further gains at matched memory widths. Studies spanning three model sizes and fifteen capacity configurations demonstrate these gains with compact states and low computational overhead relative to same-size ViTs; per-frame latency remains nearly unchanged during memory scaling. On THUMOS14 and SSv2, MeT-Large outperforms state-of-the-art methods in accuracy, improving mAP and Top-1 accuracy over same-size ViTs by 6.69 and 26.91, respectively, with comparable parameter counts, GFLOPs, and GPU peak. Compared with TRecViT-Large, MeT-Large uses 92.7% less persistent state and provides approximately 3.0times faster causal framewise inference. MeT establishes native visual memory as an independently scalable architectural resource, opening a direct route to stronger visual models. Project page at https://hustvl.github.io/MeT.",
      "upvotes": 68,
      "github_stars": 131,
      "github_repo": "https://github.com/hustvl/MeT",
      "project_page": "https://hustvl.github.io/MeT",
      "comments": 5,
      "org": "HUST Vision Lab",
      "url": "https://huggingface.co/papers/2611.37432",
      "arxiv_url": "https://arxiv.org/abs/2611.37432",
      "title_ja": "Transformerを用いたネイティブなスケーラブルメモリモデル",
      "summary_ja": "視覚情報を階層的な再帰状態として保持し、モデルの規模に応じて記憶容量を拡張する手法。"
    },
    {
      "id": "2612.03900",
      "title": "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models",
      "abstract": "Reinforcement learning (RL) directly on few-step generators reduces rollout cost and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rely on pretrained teachers, composite training objectives, reward gradients or learned proxies, or explicit policy likelihoods. To eliminate these dependencies, we introduce DiffusionPOND, an online RL framework for few-step generators based solely on distribution matching over rollouts from the evolving policy. Using black-box rewards, DiffusionPOND ranks rollouts into positive and negative distributions and matches a mixture of the online and negative distributions to the positive target, pulling the generator toward high-reward outputs while pushing it away from low-reward ones. In text-to-image RL at four function evaluations (NFE = 4) on SD3.5-M-Turbo, DiffusionPOND leads few-step baselines on six of seven metrics and ranks among the top two methods on five of seven metrics against 40-step RL baselines. In text-to-video RL at NFE = 4 on Wan2.1, DiffusionPOND outperforms both multi-step and few-step baselines at 1.3B with a VBench score of 84.25, and scales to 14B to improve Gemini-judged test-set video quality by 20.1% over the four-step initialization and 10.9% over the 50-step base model. Scaling further to 33B MiniMax-H3 for joint audio-video RL at NFE = 6, DiffusionPOND effectively reinforces the Pika initialization and achieves competitive performance among open-source few-step H3 models. Beyond bidirectional generators, DiffusionPOND also directly reinforces autoregressive video models, providing a simple and scalable RL framework across few-step generative paradigms. Project page: https://zhenglin-cheng.com/diffusion_pond",
      "upvotes": 64,
      "github_stars": 36,
      "github_repo": "https://github.com/Tencent-TEXCH/DiffusionPOND",
      "project_page": "https://zhenglin-cheng.com/diffusion_pond",
      "comments": 3,
      "org": "Tencent Games Central Tech",
      "url": "https://huggingface.co/papers/2612.03900",
      "arxiv_url": "https://arxiv.org/abs/2612.03900",
      "title_ja": "DiffusionPOND: 少数ステップ拡散モデルのためのスケーラブルなオンライン強化学習",
      "summary_ja": "教師モデル不要で、報酬に基づく分布マッチングにより高速生成モデルを直接最適化。"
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
      "title_ja": "MarrBench: マルチモーダルエージェントは古典的な視覚タスクを解けるか？",
      "summary_ja": "外部ツールに頼らず、モデル自身の視覚認識に基づき画像処理プログラムを書く能力を評価。"
    },
    {
      "id": "2612.02084",
      "title": "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation",
      "abstract": "Assistants for everyday life and scientific work must engage with users in real time while carrying out tasks that can take substantially longer than a conversational response. We present Sage-Interaction, an interaction omni-model that combines full-duplex communication with agentic task delegation through asynchronous background execution. To train Sage-Interaction, we develop a role-playing multi-agent system that generates interaction data from real-world scenarios, such as travel planning and scientific calculation. We further introduce an asymmetric objective for audio-video supervision to account for denser audio signals and sparser video signals. At inference time, a real-time frontend delegates longer-running tasks to a backend while continuing to interact with the user; the frontend then incorporates returned results into the ongoing conversation. Across full-duplex audio evaluations, Sage-Interaction achieves state-of-the-art performance on FD-Bench V1.5 with an aggregate score of 80.73 and a turn-taking latency of 1.29 seconds. It also achieves strong performance on streaming video understanding, leading open-source video models. On agentic tasks, it achieves state-of-the-art delegation F1 on Daily Delegation, with a time-to-speech latency of 1.02 seconds.",
      "upvotes": 60,
      "github_stars": 115,
      "github_repo": "https://github.com/InternLM/Sage-Interaction",
      "project_page": "https://internlm.github.io/Sage-Interaction/",
      "comments": 3,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02084",
      "arxiv_url": "https://arxiv.org/abs/2612.02084",
      "title_ja": "Sage-Interaction: エージェントタスク委譲機能を備えた全方位対話モデル",
      "summary_ja": "リアルタイム対話中に、複雑なタスクをバックグラウンドで並行実行できる統合モデル。"
    },
    {
      "id": "2612.01413",
      "title": "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities",
      "abstract": "Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation increasingly promising. However, whether current systems can build a complete, complex game remains unclear, as the long production pipeline makes end-to-end evaluation difficult and existing benchmarks cover only short or narrowly scoped game-generation tasks. We present 3AGameFactory-GameBench, a full-cycle game benchmark and, to our knowledge, the first to evaluate the capability of current models to build games across the entire production pipeline. Rather than judging only the final outcome, 3AGameFactory-GameBench decomposes game production into three stages: white-box construction, standalone asset generation, and playtesting with refinement. This design enables stage-level diagnosis while retaining the final integrated game as the ultimate evaluation target. We construct multiple complex game-production cases that cover a wide range of assets and refinement tests, and evaluate LLM-based agents and state-of-the-art generative models at each stage. Our results show that current systems remain far from reliably producing complete games: reference consistency remains generally weak, while white-box quality varies substantially across models. Moreover, high-quality standalone assets do not guarantee successful integration into a playable game. We hope 3AGameFactory-GameBench provides a foundation for diagnosing bottlenecks and guiding future research on full-cycle game generation.",
      "upvotes": 59,
      "github_stars": 1619,
      "github_repo": "https://github.com/OpenDCAI/GameFactory-3A",
      "project_page": "",
      "comments": 2,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2612.01413",
      "arxiv_url": "https://arxiv.org/abs/2612.01413",
      "title_ja": "3AGameFactory-GameBench: LLMの現実的なゲーム開発能力を評価するベンチマーク",
      "summary_ja": "概念設計から資産生成、統合まで、ゲーム制作全行程におけるLLMの能力を多角的に測定。"
    },
    {
      "id": "2611.38151",
      "title": "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation",
      "abstract": "Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/",
      "upvotes": 58,
      "github_stars": 320,
      "github_repo": "https://github.com/Steller-Chen/VideoRSI-code",
      "project_page": "https://steller-chen.github.io/VideoRSI/",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.38151",
      "arxiv_url": "https://arxiv.org/abs/2611.38151",
      "title_ja": "VideoRSI: コードから動画を生成するタスクのための検証可能な自己改善",
      "summary_ja": "プログラム段階での検証を導入し、複雑な3Dシーン生成における自己学習の精度を向上。"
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
      "title_ja": "DriveStreamBench: ストリーミング運転動画における条件付き監視と通知の評価",
      "summary_ja": "運転映像をリアルタイム監視し、特定の条件下で適切に警告を発する能力を測る指標。"
    },
    {
      "id": "2611.41909",
      "title": "Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation",
      "abstract": "Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible cross-event transitions and repetitive within-event behaviors, lacking explicit semantic reasoning and long-horizon planning. We introduce Semantic Forcing, a streaming framework that integrates high-level semantic evolution modeling into causal video synthesis. An autoregressive language model planner continuously predicts spatiotemporally aligned visual semantic tokens, with context-aware chain-of-thought reasoning to bridge incoming instructions with evolving visual context. In parallel, a causal diffusion transformer renderer synthesizes video chunks from streaming semantics, leveraging semantic-guided memory retrieval for long-range consistency. To support training, we construct EventVid, an event-centric dataset comprising 2.5M single-event and 245K multi-event videos with fine-grained annotations. Experiments demonstrate superior semantic coherence, instruction following, and visual quality over existing streaming approaches.",
      "upvotes": 56,
      "github_stars": 15,
      "github_repo": "https://github.com/KlingAIResearch/Semantic-Forcing",
      "project_page": "https://hjrphoebus.github.io/Semantic-Forcing/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2611.41909",
      "arxiv_url": "https://arxiv.org/abs/2611.41909",
      "title_ja": "Semantic Forcing: ストリーミング対話型動画生成のための意味論的進化の展開",
      "summary_ja": "高レベルな意味予測と低レベルな合成を統合し、指示に応じた自然な動画遷移を実現。"
    },
    {
      "id": "2612.02356",
      "title": "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem",
      "abstract": "Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness configuration across domain resources and runtime controls. Here we introduce Sage-Med-Harness, an open framework that builds medical agents on demand by pairing a unified component ecosystem with a co-evolving harness composer. The ecosystem standardizes over 10,000 medical components, combining open-source domain resources with runtime controls extracted from published studies. It audits each component for runnability and safety, and links dependencies, compatibility, and alternatives in a relation graph. For each task, the composer queries this graph to assemble a candidate agent, and an independent evaluator reviews trial runs to guide revisions before verified configurations return to the ecosystem for reuse. We applied Sage-Med-Harness in five case studies spanning cancer target prioritization, clinical trial analysis, viral genomics, clinical diagnosis, and digital pathology. Notably, assembled agents surpassed the per-rank best of 74 nucleotide foundation models across all five viral taxonomic ranks on ViroBench (85.8% versus 76.0% Macro-F1), and reproduced AI-based PD-L1 whole-slide scoring with 0.930 intraclass correlation against pathologist scores. More broadly, Sage-Med-Harness turns community-wide biomedical advances and verified workflows into an open, continually evolving foundation for generalist medical AI.",
      "upvotes": 54,
      "github_stars": 34,
      "github_repo": "https://github.com/uni-medical/Sage-Med-Harness",
      "project_page": "https://uni-medical.github.io/sage-med-harness-homepage/",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.02356",
      "arxiv_url": "https://arxiv.org/abs/2612.02356",
      "title_ja": "Sage-Med-Harness: 進化するコンポーネントエコシステムによる医療エージェントの拡張",
      "summary_ja": "膨大な医療リソースを標準化し、タスクに応じてエージェントを自動構成するフレームワーク。"
    },
    {
      "id": "2611.37932",
      "title": "Mundo: Towards Customizable World Models",
      "abstract": "World models simulate how environments evolve under actions and physical conditions. Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and physical properties that determine an interaction. We present Mundo, a customizable world model that represents objects and their physical properties in an editable, executable scene program. Given context views of a scene, a vision-language agent recovers the object layout and refines it through automatic visual verification and numerical fitting. The program separates spatial layout and physical properties from appearance, allowing a coarse geometric proxy to support interaction while the images retain scene detail. Executing the program computes motion and contact under specified actions, forces, and physical settings. The resulting states are rendered as proxy frames that guide a video model, with the context views providing appearance references. Mundo supports spatial exploration and controllable physical simulation, while outperforming existing methods in 3D proxy reconstruction and camera-controlled video generation.",
      "upvotes": 51,
      "github_stars": 414,
      "github_repo": "https://github.com/Luo-Yihang/Mundo",
      "project_page": "https://mundo-world-model.github.io/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.37932",
      "arxiv_url": "https://arxiv.org/abs/2611.37932",
      "title_ja": "Mundo: カスタマイズ可能な世界モデルに向けて",
      "summary_ja": "シーンを編集可能なプログラムとして表現し、物体の物理的性質を直接制御可能にする手法。"
    },
    {
      "id": "2612.05524",
      "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
      "abstract": "Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlow still suffer from diversity loss. We attribute this to insufficient guidance within large transitions and the application of trajectory and distribution supervision to different states. To address these limitations, we introduce AnyFlow 2.0, a single-stage diffusion distillation framework trained with distributional trajectory regression (DTR). The key idea of DTR is that trajectory and distribution supervision complement each other when applied to the same on-policy student states. Specifically, we continuously parameterize the student's output trajectory within each large transition and jointly apply trajectory and distribution supervision to the same intermediate states along this trajectory. By narrowing the gap between student and teacher state distributions, DTR enables more accurate teacher velocity feedback and yields more stable generation than pure velocity regression. We further introduce a parameterized fake score to mitigate distribution mixing in standard fake-score estimation, providing more accurate distributional supervision. Experiments demonstrate the benefits of joint supervision in AnyFlow 2.0, which outperforms pure trajectory-based and distribution-based methods as well as prior joint distillation baselines, achieving state-of-the-art data-free distillation across text-to-image, text-to-video, and omnimodal diffusion models ranging from 5.6B to 33B parameters. When extended to autoregressive video diffusion post-training, AnyFlow 2.0 demonstrates superior trajectory initialization in video world models and streaming generative rendering.",
      "upvotes": 50,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://nvlabs.github.io/AnyFlow/2.0/",
      "comments": 2,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.05524",
      "arxiv_url": "https://arxiv.org/abs/2612.05524",
      "title_ja": "AnyFlow 2.0: 分布軌跡回帰による大規模動画拡散蒸留",
      "summary_ja": "軌跡と分布の監視を統合し、少数ステップ生成での動画の多様性損失とズレを同時に解消。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "USC's Rosenbloom Turns Decades-Old AI Disputes Into Reusable Analytical Tools",
      "summary": "Paul Rosenbloom proposes reflective analysis, a five-core framework for turning disputes in AI, cognitive science, and computing into structured understandings. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/usc-s-rosenbloom-turns-decades-old-ai-disputes-into-reusable-analytical-tools?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T10:12:51+09:00",
      "title_ja": "AIの論争を再利用可能な分析ツールへ：USCのRosenbloom氏の提案",
      "summary_ja": "AIや認知科学における長年の論争を構造的に理解するための5つのコアからなる「反射的分析」フレームワークを提案。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Michigan State's DiG2 Masters Five Graph Domains in One Generator",
      "summary": "A new graph flow matching model called DiG2 trains one network across five structural domains at once, where prior methods collapse under joint training. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/michigan-state-s-dig2-masters-five-graph-domains-in-one-generator?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T08:12:35+09:00",
      "title_ja": "単一生成器で5つのグラフドメインを習得するミシガン州立大学のDiG2",
      "summary_ja": "従来は共同学習が困難だった5つの構造的ドメインを、単一のネットワークで同時に学習可能な新しいグラフフロー整合モデル。"
    },
    {
      "lab": "AlphaSignal",
      "title": "MegaDescriptor Hits 815K Downloads Giving Wildlife AI a Shared Backbone",
      "summary": "A Swin-L backbone pretrained on every public animal re-identification dataset is quietly powering wildlife monitoring, with 815k downloads. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/megadescriptor-hits-815k-downloads-giving-wildlife-ai-a-shared-backbone?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T07:12:19+09:00",
      "title_ja": "野生動物AIの共通基盤となるMegaDescriptor、81万ダウンロードを記録",
      "summary_ja": "公開されている全動物再識別データセットで事前学習したSwin-Lモデルが、野生動物モニタリングの基盤として普及。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Tokyo Tech's SwaFlow Opens 3B Hyperspherical Language Models to Researchers",
      "summary": "Tokyo Tech's Swallow team releases 386 training checkpoints across four scales to open up Riemannian flow language models for study. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/tokyo-tech-s-swaflow-opens-3b-hyperspherical-language-models-to-researchers?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T06:12:10+09:00",
      "title_ja": "東工大SwaFlow：研究者向けに30億パラメータの超球言語モデルを公開",
      "summary_ja": "リーマンフロー言語モデルの研究を促進するため、4つのスケールにわたる386の学習チェックポイントを一般公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Google Releases MedGemma 2, Scoring 82.3 on Medical Benchmarks",
      "summary": "Google's new MedGemma 2 family brings reasoning, tool calling, and long-context EHR comprehension to open medical AI, with a 26B Mixture-of-Experts flagship and a 4B edge model. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/google-releases-medgemma-2-scoring-82-3-on-medical-benchmarks?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T05:12:02+09:00",
      "title_ja": "GoogleがMedGemma 2をリリース、医療ベンチマークで82.3を記録",
      "summary_ja": "推論、ツール呼び出し、電子健康記録の長文理解を備えた、26B MoEおよび4Bエッジ向けのオープン医療AIモデル群。"
    },
    {
      "lab": "AlphaSignal",
      "title": "TurinTech's Nemotron 3.5 Quants Beat Unsloth's Accuracy at Identical File Sizes",
      "summary": "TurinTech's Artemis-built GGUF quantizations of NVIDIA's Nemotron 3.5 Bolt E4B match Unsloth's file sizes but cut KL divergence from the BF16 original by 24-33%. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/turintech-s-nemotron-3-5-quants-beat-unsloth-s-accuracy-at-identical-file-sizes?utm_source=rss&utm_medium=feed",
      "published": "2026-12-07T03:11:52+09:00",
      "title_ja": "TurinTechのNemotron 3.5量子化モデルがUnslothの精度を上回る",
      "summary_ja": "NVIDIAのモデルを同サイズで量子化し、BF16原本からのKLダイバージェンスを24-33%削減することに成功。"
    },
    {
      "lab": "OpenAI",
      "title": "Joint statement from OpenAI and Anthropic on recent advances in cryptography",
      "summary": "OpenAI and Anthropic report weaknesses in some cryptography used online and support faster adoption of NIST’s post-quantum standards, which are unaffected.",
      "url": "https://openai.com/index/joint-statement-recent-advances-cryptography",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "OpenAIとAnthropicによる暗号技術の進展に関する共同声明",
      "summary_ja": "オンライン暗号技術の脆弱性を報告し、耐量子計算機暗号標準（NIST）への迅速な移行を支持することを表明。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "FantasticML：機械学習研究の進展を検証する新たなベンチマーク",
      "summary_ja": "検証が容易な数学分野等とは異なり、進展の検証が困難だった機械学習分野向けに48の専門家検証済みタスクを提供。"
    },
    {
      "lab": "Apple ML",
      "title": "CoRe: Jointly Learning Contextual Representations for Understanding and Generation",
      "summary": "We introduce CoRe, in which understanding and generation jointly shape one contextual representation for images and one for text, trained from scratch. Each representation is read for understanding, conditions the other modality, and is the space in which that modality is generated by a continuous flow from Gaussian noise. With 383M parameters trained on CC12M and no pretrained language model, text encoder, or VAE at inference, CoRe matches a same-data contrastive-only baseline in global understanding and reaches COCO-30K FID 10.10, comparable to much larger generators built on pretrained…",
      "url": "https://machinelearning.apple.com/research/core-contextual-representations",
      "published": "2026-12-05T09:00:00+09:00",
      "title_ja": "CoRe：理解と生成のための文脈表現を共同学習する新手法",
      "summary_ja": "事前学習済みLMを使わず、画像とテキストをゼロから学習し、理解と生成の両方に用いる単一の文脈表現を構築する。"
    },
    {
      "lab": "Google Research",
      "title": "Commitment tuning: Training reasoning models without annotated rationales",
      "summary": "General Science",
      "url": "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/",
      "published": "2026-12-05T01:05:12+09:00",
      "title_ja": "Commitment tuning：注釈付き根拠なしで推論モデルを学習",
      "summary_ja": "注釈付きの推論根拠（ラショナール）を用いることなく、推論モデルをトレーニングする新しい手法を提示。"
    },
    {
      "lab": "OpenAI",
      "title": "Expanding AI access for California’s public servants",
      "summary": "Eligible California state and local agencies can get ChatGPT Enterprise with no monthly platform fee per user and 50% off usage. Learn how to request a quote.",
      "url": "https://openai.com/index/expanding-ai-access-california-government",
      "published": "2026-12-05T01:00:00+09:00",
      "title_ja": "カリフォルニア州公務員へのAIアクセス拡大",
      "summary_ja": "適格な州・地方機関に対し、ChatGPT Enterpriseの月額料無料化と使用料50%オフを提供し導入を支援。"
    },
    {
      "lab": "Hugging Face",
      "title": "Ash: a leading Physical AI model built for the edge",
      "summary": "",
      "url": "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model",
      "published": "2026-12-05T00:30:06+09:00",
      "title_ja": "Ash：エッジ向けに構築された主要な物理AIモデル",
      "summary_ja": "エッジデバイス上での動作に特化して構築された、物理世界を扱う高度なAIモデルの紹介。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "BAIR at NeurIPS 2026",
      "summary": "The Conference on Neural Information Processing Systems (NeurIPS) takes place December 6–12, 2026, in Sydney, Australia, with satellite sites in Atlanta and Paris running December 9–13. BAIR faculty, postdocs and students will be presenting research at various sessions, including five oral presentations and 12 spotlight papers. See below for the full schedule of sessions with BAIR members, including papers co-authored with collaborators at other universities and companies. December 6–13, 2026 Sydney · Atlanta · Paris Times are local to each site 224 Papers 168 main track · 51 evaluations & dat",
      "url": "https://bair.berkeley.edu/blog/2026/12/04/bair-at-neurips-2026/",
      "published": "2026-12-04T18:00:00+09:00",
      "title_ja": "NeurIPS 2026におけるBAIRの発表内容",
      "summary_ja": "シドニー等で開催されるNeurIPS 2026にて、BAIRの研究者が5件のオーラル発表を含む224本の論文を発表予定。"
    },
    {
      "lab": "OpenAI",
      "title": "Sierra completes 3 months of work in 2 days with Codex",
      "summary": "Sierra uses Codex to build and scale an internal AI platform that helps employees find answers, prepare for meetings, ship code, and more.",
      "url": "https://openai.com/business/customer-stories/sierra-internal-ai-codex",
      "published": "2026-12-04T09:00:00+09:00",
      "title_ja": "Sierra、Codex活用により3ヶ月分の業務を2日で完了",
      "summary_ja": "Codexを用いて社内AIプラットフォームを構築し、回答検索やコード出荷などの業務効率を劇的に向上。"
    },
    {
      "lab": "Hugging Face",
      "title": "Welcome Qwen 4: Cutting-edge intelligence on-device",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4",
      "published": "2026-12-04T09:00:00+09:00",
      "title_ja": "Qwen 4の登場：デバイス上で最先端のインテリジェンスを実現",
      "summary_ja": "オンデバイスで動作する、最先端の知能を備えた新しいAIモデル「Qwen 4」を公開。"
    },
    {
      "lab": "Google Research",
      "title": "Introducing MedGemma 2: Our most capable open model for health AI developers",
      "summary": "Generative AI",
      "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/",
      "published": "2026-12-04T02:11:00+09:00",
      "title_ja": "MedGemma 2の紹介：医療AI開発者向けの最も有能なオープンモデル",
      "summary_ja": "医療分野の開発者向けに最適化された、Googleによる最高性能のオープンジェネレーティブAIモデル。"
    },
    {
      "lab": "Hugging Face",
      "title": "Molmo 3: Bringing 3D understanding and grounding to an open vision-language model",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3",
      "published": "2026-12-04T00:55:32+09:00",
      "title_ja": "Molmo 3：オープンな視覚言語モデルに3D理解とグラウンディングを導入",
      "summary_ja": "オープンな視覚言語モデル（VLM）において、3次元の空間理解と物体特定能力を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Intuit and OpenAI build NightFalcon to secure complex workflows",
      "summary": "NightFalcon combines Intuit’s business context with OpenAI’s cyber capabilities to automate investigations and guide remediation.",
      "url": "https://openai.com/business/customer-stories/intuit",
      "published": "2026-12-03T23:00:00+09:00",
      "title_ja": "IntuitとOpenAI、複雑なワークフローを保護するNightFalconを構築",
      "summary_ja": "ビジネス文脈とサイバー機能を組み合わせ、調査の自動化と修復のガイダンスを行うセキュリティシステム。"
    },
    {
      "lab": "OpenAI",
      "title": "How we measure alignment",
      "summary": "We measure alignment through static evals, monitoring during training and deployment, and adversarial auditing. We explain what each approach can reveal and where it falls short.",
      "url": "https://openai.com/index/how-we-measure-alignment",
      "published": "2026-12-03T21:00:00+09:00",
      "title_ja": "アライメントの測定方法について：評価と監視のアプローチ",
      "summary_ja": "静的評価、訓練・配備中の監視、敵対的監査を通じて、AIモデルのアライメントを多角的に測定する手法を解説。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Delete the Paper, Beat the Authors: Introducing FrontierCS 2",
      "summary": "FrontierCS 2 is a benchmark of 48 open-ended research and development tasks in 13 areas of computer science, among them ML systems, HPC, databases, cryptography and robotics. Each task is built from a published paper: we delete the paper’s key contribution from its repository and ask an agent to write it back. The agent passes only if its version is better than the authors’ own code. … The 48 public tasks, grouped by domain: from databases, MLSys and HPC to cryptography, security and robotics. An agent has five hours on each task. While it works, a judge scores its patches on development workl",
      "url": "https://bair.berkeley.edu/blog/2026/12/03/fcs2/",
      "published": "2026-12-03T18:00:00+09:00",
      "title_ja": "FrontierCS 2：論文の核心を削除し、著者を超えるコードを書けるか",
      "summary_ja": "既存論文から核心部分を削除し、AIエージェントが著者より優れたコードを再構築できるかを試す48の難関タスク群。"
    },
    {
      "lab": "OpenAI",
      "title": "Pillsbury is rethinking access to its collective legal knowledge",
      "summary": "Chief AI Officer Oz Benamram explains how AI could help lawyers draw on the firm’s prior work while keeping legal judgment in their hands.",
      "url": "https://openai.com/business/customer-stories/pillsbury",
      "published": "2026-12-03T17:00:00+09:00",
      "title_ja": "Pillsbury、AIによる法律知識へのアクセスの再考",
      "summary_ja": "弁護士の法的判断を維持しつつ、過去の膨大な業務記録からAIを活用して知見を引き出す新たな取り組み。"
    },
    {
      "lab": "Hugging Face",
      "title": "VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/visionpsy2-blog",
      "published": "2026-12-03T14:01:31+09:00",
      "title_ja": "VisionPsy2：10億パラメータ未満のオンデバイスVLMの限界に挑む",
      "summary_ja": "1B（10億）パラメータ以下の小規模なオンデバイス向け視覚言語モデルの性能をさらに向上。"
    },
    {
      "lab": "Apple ML",
      "title": "HyperTransport: Amortized Conditioning of T2I Generative Models",
      "summary": "As foundation models grow in capability, the ability to efficiently and reliably control their behavior becomes critical. Fine-tuning these models can be costly, and while prompting can be practical for controllability, it offers no continuous, interpretable control over the strength of a requested attribute. This limitation has driven interest in activation steering techniques that offer more stable and predictable control over model behavior. However, existing activation steering methods require per-concept optimization, which makes them ill-suited to deployment scenarios where the concept…",
      "url": "https://machinelearning.apple.com/research/hypertransport-amortized-conditioning",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "HyperTransport：T2I生成モデルの効率的かつ連続的な制御",
      "summary_ja": "ファインチューニングなしで、モデルの属性強度を安定かつ連続的に、効率よく制御するアクティベーションステアリング技術。"
    },
    {
      "lab": "Apple ML",
      "title": "FastFrames: Video Generation at Interactive Latency",
      "summary": "Autoregressive video diffusion models generate frames based on new observations and inputs, making them a promising medium for interactive visual experiences. However, existing models can be orders of magnitude too slow for fluid interaction. This paper introduces FastFrames, a family of fast autoregressive video diffusion models that achieves interactive latency without compromising quality. We profile the inference pipeline of state-of-the-art models and find that operations often treated as fixed implementation details, such as VAE decoding and KV cache updates, in fact account for over…",
      "url": "https://machinelearning.apple.com/research/fastframes-video-generation",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "FastFrames：インタラクティブな低遅延でのビデオ生成",
      "summary_ja": "VAEデコード等のボトルネックを改善し、品質を維持したまま、操作に対して即座に反応する高速な動画生成を実現。"
    },
    {
      "lab": "Apple ML",
      "title": "Statistically Optimal and Near Linear Time Hypothesis Selection",
      "summary": "In hypothesis selection we are given n distributions q_1, …, q_n on a countable domain X and samples from an unknown distribution p. The goal is a distribution q with TV(p, q) ≤ α min_i TV(p, q_i) + ε. The factor α = 2 is optimal for algorithms using a number of samples from p that is independent of |X|, and in general only improper learners achieve it. We give a learner that achieves α = 2 with O(log(n/δ)/ε^2) samples of p, with probability at least 1− δ. This matches the sample complexity of Yatracos’s factor-3 estimator, and it removes the logarithmic factors in the factor-2 bound of…",
      "url": "https://machinelearning.apple.com/research/optimal-hypothesis-selection",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "統計的に最適でほぼ線形時間の仮説選択手法",
      "summary_ja": "サンプル数が未知の分布ドメインに依存しない形で、最適な誤差係数2を達成する高速な確率分布学習アルゴリズム。"
    },
    {
      "lab": "Apple ML",
      "title": "Points That Matter: Informative Point Selection for Training-Free Referring Segmentation",
      "summary": "A small set of point prompts can connect language-based localization to pixel-level segmentation, but its usefulness depends on which points are selected. A coarse bounding box may include distractors and background, and poorly chosen points can further misdirect the segmenter. We study how to construct informative prompts under a small point budget without task-specific training. Our method, PinPoint, fuses four classical visual cues to select spatially diverse interior points, uses a frozen vision-language model (VLM) to verify their positive or negative semantics, and filters low-confidence",
      "url": "https://machinelearning.apple.com/research/informative-point-selection",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "PinPoint：訓練不要で参照セグメンテーションを行うための重要点選択",
      "summary_ja": "視覚的手がかりとVLMを融合し、少数のポイントから正確な領域分割を行うための情報量の多い点を選択する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "EVA-Bench Goes Multilingual: What English Scores Don't Tell You",
      "summary": "",
      "url": "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual",
      "published": "2026-12-03T00:06:47+09:00",
      "title_ja": "EVA-Benchの多言語化：英語のスコアだけでは見えない実態",
      "summary_ja": "AIモデルの評価ベンチマークを多言語に拡張し、英語以外の言語における性能の差異を可視化。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "How to Peel with a Knife: Aligning Fine-Grained Manipulation with Human Preference",
      "summary": "Many essential robotic manipulation tasks – ranging from food preparation to surgery and craftsmanship – remain stubbornly out of reach for autonomous systems. What makes these tasks so difficult? Unlike standard operations (e.g. pick-and-place) where success is binary, tasks like peeling a potato are characterized by contact-rich, force-sensitive dynamics and defined by implicit success criteria. In these domains, the notion of “success” is continuous and highly subjective (e.g. smoothness of motion, aesthetics of peel). The difficulty of collecting high-quality demonstration data and explici",
      "url": "https://bair.berkeley.edu/blog/2026/12/02/peel/",
      "published": "2026-12-02T18:00:00+09:00",
      "title_ja": "ナイフでの皮むき手法：人間の好みに合わせた微細な操作のアライメント",
      "summary_ja": "接触や力の加減が複雑で成功基準が主観的なロボット操作タスクにおいて、人間の好みに合わせた学習を可能にする。"
    },
    {
      "lab": "Hugging Face",
      "title": "Voice Code Bench joins the Open ASR Leaderboard",
      "summary": "",
      "url": "https://huggingface.co/blog/voice-code-bench",
      "published": "2026-12-02T09:00:00+09:00",
      "title_ja": "Voice Code BenchがOpen ASRリーダーボードに参加",
      "summary_ja": "音声認識（ASR）の評価指標として、音声によるコード入力を評価するベンチマークが新たに加わったことを報告。"
    },
    {
      "lab": "Google DeepMind",
      "title": "CellGemma: Predicting cell responses to help accelerate cancer research",
      "summary": "",
      "url": "https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/",
      "published": "2026-12-02T02:01:46+09:00",
      "title_ja": "CellGemma：がん研究を加速させるための細胞応答予測",
      "summary_ja": "がん細胞が外部刺激にどのように反応するかを予測し、医学研究のスピードアップを支援するAIモデル。"
    }
  ]
};
