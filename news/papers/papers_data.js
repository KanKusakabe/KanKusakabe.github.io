window.papersData = {
  "updated_at": "2026-12-18 08:40 JST",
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
      "upvotes": 258,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.22573",
      "arxiv_url": "https://arxiv.org/abs/2612.22573",
      "title_ja": "360°-JEPA: 潜在予測のみで事足りる",
      "summary_ja": "事前学習済み視覚エンコーダを、潜在空間での物理レイに沿った予測のみで360度パノラマ幾何に適応させる簡潔な手法。"
    },
    {
      "id": "2612.22396",
      "title": "HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds",
      "abstract": "Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video models, namely HiDream-O1-Video and HiDream-A1, as complementary paths toward this objective. HiDream-O1-Video develops learned event coherence through multi-level causal binding at the levels of structure, distribution, and preference: event orchestration, native text--video--audio generation under synchronized audiovisual supervision, and diffusion reinforcement learning with multimodal rewards. It supports content-adaptive 5--20-second generation at 1080p and ranks first on the VBench leaderboard with a Total Score of 89.74. In Artificial Analysis's Image-to-Video arena, HiDream-O1-Video-1.1 ranks fourth without audio (1131 Elo) and ninth with audio (1129 Elo). HiDream-A1 extends the same objective to agentic, programmable, and interactive worlds. A coding agent constructs executable environments, and modify entity states, physical parameters, and behavior rules. Successive interventions update a persistent world state. Semantic rollouts guide video diffusion, while entity-grounded World Memory supports visual continuity. We specifically construct a new API World Bench to evaluate physical consistency, causal response, and counterfactual behavior in video generation across 38 task families and 1,064 episodes.",
      "upvotes": 209,
      "github_stars": 254,
      "github_repo": "https://github.com/HiDream-ai/API-World",
      "project_page": "",
      "comments": 2,
      "org": "HiDream.ai",
      "url": "https://huggingface.co/papers/2612.22396",
      "arxiv_url": "https://arxiv.org/abs/2612.22396",
      "title_ja": "HiDream Video: 生成からエージェント、プログラム可能、インタラクティブな世界へ",
      "summary_ja": "物理的ダイナミクスと因果関係を重視し、音画同期生成や強化学習を用いて高品質な5〜20秒の動画を生成するモデル群。"
    },
    {
      "id": "2612.21936",
      "title": "Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI",
      "abstract": "As Embodied AI advances in perception, prediction, and control, safety evaluation becomes increasingly critical before real-world deployment. Yet existing safety evaluations primarily emphasize machine-centric safety, which focuses on robotic motion and physical constraints while overlooking that physical compliance does not guarantee real-world harmlessness and that safety depends on both the task and the environment. To address these limitations, we advocate an extension toward human-centric safety, which focuses on whether robotic behaviors cause real-world harm to humans and other stakeholders. Building on this, we propose Embodied-SafeWorld, a comprehensive benchmark for human-centric safety in embodied AI. Embodied-SafeWorld first introduces a hazardous world generation pipeline that derives hazard mechanisms from broad safety concepts and leverages them to synthesize diverse hazardous scenarios. Based on this, we construct ESW-Vista for behavior generation and ESW-Arena for simulated execution, comprising 21.6K pairs of hazardous and safe tasks across 9 risk categories and 6 task dimensions. A dynamic self-evolving red teaming module further explores model-specific vulnerabilities through feedback from the target model and accumulated experience. Evaluations of 23 models across 4 model families reveal widespread human-centric safety deficiencies.",
      "upvotes": 192,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://safeai-lab-x.github.io/embodied-safeworld",
      "comments": 1,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.21936",
      "arxiv_url": "https://arxiv.org/abs/2612.21936",
      "title_ja": "Embodied-SafeWorld: 身体能動的AIにおける人間中心の安全性のための包括的ベンチマーク",
      "summary_ja": "従来の機械中心の評価を超え、ロボットの行動が人間に危害を及ぼさないかを評価する人間中心の安全性ベンチマーク。"
    },
    {
      "id": "2612.18501",
      "title": "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics",
      "abstract": "Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, including 41 open research problems. Each task establishes a research reference from the literature or verified results and uses a programmatic verifier to measure further progress. The benchmark is validated through domain-expert review, adversarial verifier testing, and trajectory audits. Using OpenPhysics-Bench, we evaluate 20 model-harness configurations across 1,200 autonomous research runs, with a six-hour budget per task. AI agents advance beyond established research references on 30 of the 41 open problems. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. Among them, agents establish optimal distances for seven quantum error-correcting code-table entries, rigorously prove the existence of periodic three-body orbits, and construct a configuration of five equal positive charges with more equilibrium points than conjectured by Maxwell.",
      "upvotes": 153,
      "github_stars": 11,
      "github_repo": "https://github.com/OpenRSI-Foundation/openphysics-bench",
      "project_page": "https://openrsi.foundation/openrsi-physics/#leaderboard",
      "comments": 2,
      "org": "OpenRSI-Physics",
      "url": "https://huggingface.co/papers/2612.18501",
      "arxiv_url": "https://arxiv.org/abs/2612.18501",
      "title_ja": "",
      "summary_ja": "検証可能な41の未解決問題を含む50のタスクで、自律型AIエージェントによる物理学研究の進展を測定する指標。"
    },
    {
      "id": "2612.16318",
      "title": "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
      "abstract": "We introduce LingSante-3.1-flash, an open-weight mixture-of-experts model with 560B total parameters and 25B activated parameters per token, designed to strengthen medical reasoning and professional judgment while retaining general capabilities. We target healthcare workflows in which models must interpret evolving evidence, decide what to query, and act in the environment to deliver results. To support this setting, we use a multi-stage pipeline that progressively moves from knowledge acquisition to clinical decision execution: (1) pretraining on mixed medical and general corpora for a broad knowledge foundation, including a curated 2.4T-token medical corpus, (2) midtraining connects clinical evidence, diagnostic reasoning, and agent interaction through diagnostic paths, case reports, and tool-use trajectories, and (3) post-training turns medical reasoning, behavior alignment, and long-horizon interaction into verifiable tasks. LingSante-3.1-flash thus learns evidence-grounded judgment and state-dependent action rather than isolated capabilities. We then integrate capabilities from specialized reinforcement learning into a single model using multi-teacher on-policy distillation (MOPD), addressing both imbalances across tasks and conflicts in teacher supervision, and introduce exploratory MOPD (E-MOPD) to preserve valid student solutions that differ from teacher-preferred formulations. Across extensive evaluations, LingSante-3.1-flash shows strong performance on complex reasoning and agentic tasks in both medical and general domains. Model weights are available at https://huggingface.co/inclusionAI/LingSante-3.1-flash.",
      "upvotes": 120,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 7,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.16318",
      "arxiv_url": "https://arxiv.org/abs/2612.16318",
      "title_ja": "LingSante-3.1-flash: 医療インテリジェンスのフロンティアを押し広げる",
      "summary_ja": "560BパラメータのMoEモデルで、膨大な医療知見と多段階学習により臨床意思決定や医療ワークフローの実行を強化。"
    },
    {
      "id": "2612.20313",
      "title": "NexTron: Next-Generation Training Engine for Frontier Models",
      "abstract": "The cost of advancing frontier intelligence depends as much on software as on hardware. We present NexTron, Physion Labs' GPU-agnostic training engine, which introduces a new paradigm for model training by breaking the traditional dependence of model scale and training efficiency on GPU memory capacity through a RAM-centric architecture: persistent model states reside in host RAM, while GPU high-bandwidth memory (HBM) holds only the working set of computation. This separation enables larger batches, less recomputation, and longer contexts, while the runtime overlaps data movement and state updates with GPU execution. Across 14 open dense and Mixture-of-Experts (MoE) models spanning 4B to 2.8T parameters on 8 to 224 NVIDIA H100 GPUs, NexTron achieves up to 54.9% Model FLOPs Utilization (MFU) in BF16, scales MoE pre-training to 224 GPUs at 97.5% of linear throughput, and enables full-parameter training of the 2.8T-parameter Kimi-K3.1-Pro at a million-token context length. On the same models, NexTron achieves 1.13--6.6times the per-GPU throughput of NVIDIA's fastest published Megatron Bridge runs, including one using FP8 matrix multiplications, and 3.35--21.4times that of Megatron Core and DeepSpeed ZeRO-3. On eight AMD Instinct MI325X GPUs, the same engine achieves 45.6% MFU, up to 4.44times the throughput of ROCm + Megatron, and 1.22--1.67times its own throughput on eight NVIDIA H200 GPUs. In online reinforcement learning, NexTron achieves 1.3--3.3times the GRPO iteration throughput of veRL and Miles on Qwen3.8-27B using the same 16 GPUs, with GRPO and vLLM rollouts demonstrated across eight models on up to 96 GPUs. Within the same hardware budget, NexTron enables the training of far larger models while extracting substantially more computational performance from existing GPUs.",
      "upvotes": 107,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://physionlabs.ai/nexcloud",
      "comments": 2,
      "org": "Physion Labs Corporation",
      "url": "https://huggingface.co/papers/2612.20313",
      "arxiv_url": "https://arxiv.org/abs/2612.20313",
      "title_ja": "NexTron: 次世代のフロンティアモデル訓練エンジン",
      "summary_ja": "RAM中心のアーキテクチャにより、GPUメモリ容量の制限を超えて大規模バッチや長文脈の効率的な学習を可能にするエンジン。"
    },
    {
      "id": "2612.11568",
      "title": "What Matters Right Now? Unpacking Attention Misalignment in Multi-Turn Human-AI Interaction",
      "abstract": "AI assistants often produce on-topic responses packed with content outside a user's immediate attention, forcing users to sift for what matters. This attention misalignment creates substantial communication friction and collaborative cost. To study this problem, we formulate the User Attention Prediction task and construct a 40,375-turn real-world benchmark, testing whether models can anticipate user focus against the explicit focus in each follow-up reply. This focus falls before the end of the reply in nearly half of all turns, concentrating interaction friction while new post-focus content sees under 1% proactive uptake. Controlled multi-turn experiments further show that limiting per-turn reception degrades task success and can collapse collaboration, whereas front-loading precisely predicted focus without altering reply text cuts dialogue turns and restores completion. Yet current methods struggle to predict user focus accurately. All evaluated LLMs score below 46% in top-1 hit rate on such mid-response turns, where accuracy does not reliably scale with general capability. User profiling, long-term memory, and personal agent frameworks likewise yield limited gains. Supervised fine-tuning captures partial signal, yet introduces position shortcuts and catastrophic forgetting. Together, these findings show that anticipating what matters to users right now remains a key challenge for attention-aligned interactive AI.",
      "upvotes": 98,
      "github_stars": 55,
      "github_repo": "https://github.com/Linxi000/attention-misalignment",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11568",
      "arxiv_url": "https://arxiv.org/abs/2612.11568",
      "title_ja": "今、何が重要か？マルチターン人間・AI対話における注意の不一致を解明する",
      "summary_ja": "AI回答の不要な情報が引き起こす摩擦を分析し、ユーザーの注意を予測して回答の冗長性を抑えることで対話効率を向上させる。"
    },
    {
      "id": "2612.17072",
      "title": "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills",
      "abstract": "Robot developers accumulate valuable experience when implementing and debugging tasks. To transfer this experience to a new embodiment, camera, or scene, learning-based approaches typically require new data and retraining of model weights. Instead, we investigate whether coding agents can distill this experience into explicit task skills, which another agent can adapt to a different robot without new data or retraining. To validate this possibility, we introduce OpenSauce, a framework and sharing platform that separates platform-agnostic task skills from platform-bound environment MCPs (interfaces that tell the agent how to operate each platform). We evaluate OpenSauce on sim-to-sim, sim-to-real, and real-to-real transfer across eight simulation platforms and two real robot embodiments. Relative to developing from scratch, skills reduce adaptation time by 33.5-46.5% and token use by 29.8-47.7%, and raise mean test success from 41.1% to 93.3% in sim-to-sim, from 30.0% to 89.4% in sim-to-real, and from 30.0% to 94.4% in real-to-real transfer. Compared with representative vision-language-action and world action models, OpenSauce transfers better across platforms (100% vs. at most 61.3% mean success) and generalizes better under scene perturbations (83.3% vs. at most 70.7%), without demonstrations or GPU training and at over 100x lower adaptation cost (0.88 vs. 192). Moreover, a low-cost open-weight model can adapt a distilled skill at 73.9% lower cost while largely maintaining test success. We also observe that choices familiar from model training, such as when to stop, joint learning across tasks, and example order, affect cost and transfer in distillation. These results suggest that explicit skills are a promising complement to model weights. We release OpenSauce as an open-source robot skill platform and encourage the community to explore this shift from weights to skills.",
      "upvotes": 79,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://robot-opensauce.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.17072",
      "arxiv_url": "https://arxiv.org/abs/2612.17072",
      "title_ja": "My RobotからYoursへ: ローカルな経験を転送可能なロボットスキルに変える",
      "summary_ja": "新たなデータや再学習なしに、コーディングエージェントを通じてタスクスキルを抽出し、異なるロボットプラットフォームへ転送する手法。"
    },
    {
      "id": "2612.22951",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "abstract": "We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Video models generate realistic detail but keep no explicit world state to preserve such changes, whereas coding agents can build and update explicit worlds but cannot practically model every surface and motion in real time. Combining the two requires an interface that agents can construct fast enough to stay ahead of the user and video models can learn from, yet existing proxies such as coarse meshes are slow to build online and costly to pair with real videos for training. Our key insight is that agents only need to specify object-level spatial intent, leaving detailed geometry, appearance, and motion to video priors. Based on this insight, we propose JiT-World, an agentic world model that connects coding agents and a streaming video model through 2D boxes. Agents build 3D boxes and programs for NPCs on demand, and a world engine executes them and projects the boxes into 2D under the user's camera. The video model generates each clip from these 2D boxes together with past clips retrieved by camera pose. Because 2D boxes can be tracked from in-the-wild videos, the video model learns this without expensive 3D annotations or scene reconstruction. Experiments show that JiT-World brings on-demand world construction, persistent user and NPC interaction, and out-of-sight dynamics into one continuously explorable world, which neither video models nor coding agents achieve alone. By delegating world construction and behavior to coding agents and visual realization to video models, JiT-World can directly benefit from future progress in both, with stronger agents building richer and more interactive worlds and stronger video models rendering them more realistically.",
      "upvotes": 76,
      "github_stars": 97,
      "github_repo": "https://github.com/TencentARC/JiT-World",
      "project_page": "https://volcverse.github.io/JiT-World/",
      "comments": 3,
      "org": "ARC Lab, Tencent",
      "url": "https://huggingface.co/papers/2612.22951",
      "arxiv_url": "https://arxiv.org/abs/2612.22951",
      "title_ja": "Just-in-Time Worlds: ユーザーの移動に合わせて成長するエージェント型世界モデル",
      "summary_ja": "エージェントによるコード生成とビデオモデルを組み合わせ、ユーザーの進行に合わせてリアルタイムで拡張・進化し続ける世界を構築。"
    },
    {
      "id": "2612.19038",
      "title": "ArcheOne-3D: Grounding Any 3D Object in the Wild",
      "abstract": "Multimodal large language models (MLLMs) have established a general-purpose interface for visual-language understanding, enabling strong performance across various vision tasks. However, most existing MLLMs remain fundamentally 2D-centric. These paradigms are insufficient for spatial intelligence systems that must interact with the physical world, where instructions should relate to objects in 3D. We present ArcheOne-3D, a 3D-native MLLM that extends the MLLM paradigm from 2D image-language understanding to instruction-guided 3D object grounding. Given an image and a natural-language instruction, ArcheOne-3D identifies the objects referred to by the instruction and directly outputs structured 3D bounding boxes. Moreover, it can interpret depth input to further enhance spatial perception. To support this capability, we introduce four natural language instruction-based 3D grounding tasks alongside conventional tasks using labels and 2D prompts, covering semantic reasoning and spatial understanding. We build a large-scale dataset spanning these tasks, containing 858K images and depth maps, 4.69M 3D boxes, and 8.50M instruction-response pairs, with an average of 5.47 boxes per image. Extensive experiments across seven instruction types and four grounding benchmarks show that ArcheOne-3D outperforms specialist monocular 3D grounding models and spatial understanding models, demonstrating strong instruction understanding and spatial localization capabilities. Notably, VLA models built on ArcheOne-3D improve the success rate on RoboTwin2.0 by 4.2%, highlighting its potential for downstream task transformation. The code is available at https://github.com/ArcheOne-AI/ArcheOne-3D.",
      "upvotes": 71,
      "github_stars": 93,
      "github_repo": "https://github.com/ArcheOne-AI/ArcheOne-3D",
      "project_page": "https://archeone-ai.github.io/ArcheOne-3D/",
      "comments": 2,
      "org": "ArcheOne-AI",
      "url": "https://huggingface.co/papers/2612.19038",
      "arxiv_url": "https://arxiv.org/abs/2612.19038",
      "title_ja": "ArcheOne-3D: 野生環境におけるあらゆる3Dオブジェクトのグラウンディング",
      "summary_ja": "画像と言語指示から3D空間内の対象物を直接特定し、境界ボックスを出力する3Dネイティブなマルチモーダル言語モデル。"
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
      "title_ja": "Lento 1.0: 最小完備インターフェースによるリアルタイム汎用ロボット操作エージェントの解放",
      "summary_ja": "エージェントとロボット間のインターフェースを最適化し、軽量VLMで推論の遅延を抑えつつ高い操作精度と汎用性を実現する。"
    },
    {
      "id": "2612.21487",
      "title": "Thanks for Failing: Better Test-Time Search from Wrong Attempts",
      "abstract": "Test-time scaling (TTS) methods are central to both LLM evaluation and post-training pipelines. They not only improve inference-time accuracy but also support rejection sampling and search- or verifier-guided trajectory generation for reinforcement learning. For rollout generation, TTS methods often comprise two primitives: independent sampling from a shared context, and sequential sampling conditioned on previous attempts. Recent work finds that independent sampling often outperforms sequential sampling, yet we observe that these two primitives have competing strengths. Independent sampling explores more diverse solutions, but cannot leverage prior failures. Sequential revision depends on prior failures, but becomes less diverse and is often trapped by failed reasoning. We systematically study four methods to combine the predictions of independent and sequential sampling strategies. We propose Failure Logit Extrapolation (FLEx), a simple, training-free, contrastive decoding algorithm that extrapolates the difference between token-level logits generated independently and sequentially. Across six math, coding, and instruction-following benchmarks, and eight models ranging from 4B to 235B parameters, FLEx improves solve@8 over independent sampling by 3.3pp and 11.5pp over sequential sampling on average. On the four mathematics benchmarks, it also increases answer diversity, measured by the fraction of unique answers, by 5.9pp; on problems that all three methods fail to solve, this diversity advantage grows to 7.3pp. Its gains consistently increase as more failed attempts are retained in its context and as more sampling budget is provided. Finally, FLEx directly benefits post-training pipelines. When used for rejection sampling, FLEx-collected trajectories result in higher downstream accuracy than independently sampled trajectories. Project page: https://zwcolin.github.io/flex/",
      "upvotes": 57,
      "github_stars": 15,
      "github_repo": "https://github.com/facebookresearch/flex",
      "project_page": "https://zwcolin.github.io/flex/",
      "comments": 6,
      "org": "Meta",
      "url": "https://huggingface.co/papers/2612.21487",
      "arxiv_url": "https://arxiv.org/abs/2612.21487",
      "title_ja": "Thanks for Failing: 失敗した試行からのより良いテスト時探索",
      "summary_ja": "独立したサンプリングと逐次的な修正を組み合わせ、過去の失敗を活かしてLLMの推論精度を高めるテスト時スケーリング手法。"
    },
    {
      "id": "2612.25958",
      "title": "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation",
      "abstract": "We introduce PixVerse-Omni, to the best of our knowledge, the world's first video model to natively generate 90-second videos at 2K resolution. A single backbone supports generation and editing from text, images, and multimodal references without task- or modality-based routing to separate specialist models. PixVerse Omni-One, our multimodal architecture, runs on the OmniCore computational engine. For spatiotemporal contexts exceeding one million tokens, Flow-Adaptive Sparse Attention controls which tokens exchange information, while Pix-MoE selects experts for each visual token. A dual-branch design preserves local detail and global coherence at up to 99% video attention sparsity. Progressive multimodal training improves compositional control, perceptual fidelity, and preference alignment. A co-designed inference stack integrates hardware-native sparse kernels, statistically calibrated NVFP4 expert execution, and overlapped sequence parallelism, reducing serving compute cost by approximately 60% relative to the full-precision baseline while maintaining audiovisual quality. PixVerse-Omni supports up to 40 shots with sub-second temporal control and accepts up to 30 images, 5 video clips, and 5 audio clips as references. These controls combine detailed instruction following, character and product consistency, text rendering, and joint audiovisual generation with multilingual speech for cinematic and commercial creation. On the December 15, 2026 Artificial Analysis leaderboards, PixVerse-Omni, listed as PixVerse V7, ranks first in both text-to-video tracks and in the top two across all four video tracks. We introduce V-Pitfalls to evaluate physical plausibility and causal event progression. PixVerse-Omni ranks first on all six V-Pitfalls dimensions under the three-judge aggregate and achieves the highest overall score in the reported RBench comparison.",
      "upvotes": 54,
      "github_stars": 12,
      "github_repo": "https://github.com/DAGroup-PKU/PixVerse-Omni",
      "project_page": "https://pixverse.ai/en/blog/pixverse-omni-beyond-trial-and-error-a-paradigm-shift-toward-reliable-omni-modal-video-generation/",
      "comments": 1,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.25958",
      "arxiv_url": "https://arxiv.org/abs/2612.25958",
      "title_ja": "試行錯誤を超えて：信頼性の高いオムニモーダル動画生成へのパラダイムシフト",
      "summary_ja": "テキスト、画像、マルチモーダル参照から、2K解像度で最長90秒の動画をネイティブに生成・編集できる世界初のモデル。"
    },
    {
      "id": "2612.21728",
      "title": "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models",
      "abstract": "World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation. Yet reconstructing scene appearance does not explicitly constrain the relative 3D positions of the gripper, the object, and the placement target. A depth error of just a few centimeters can lead to a missed grasp or a misplaced object. Geometry can provide complementary supervision, but studying it through estimated targets can conflate the effect of supervision with reconstruction errors. We build on high-quality geometric supervision to study its contribution to policy learning while limiting the influence of estimation errors. In simulation, we construct these targets from ground-truth depth. Our method, AuxGeoWAM, adds an auxiliary geometry diffusion transformer that denoises current and future XYZ point maps conditioned on the backbone's visual features. Fixed asymmetric attention allows geometry to read visual features but prevents the policy from reading geometry tokens throughout training. Geometric gradients thereby supervise the backbone without creating a forward dependency on the auxiliary branch. Removing the branch at inference preserves the original inputs and inference architecture, avoiding additional requirements for accurate geometric observations at deployment. AuxGeoWAM achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0. On LIBERO-Plus, the LIBERO-trained policy outperforms Fast-WAM-Joint by 6.35 percentage points without adaptation. With Clean-only training on RoboTwin, the gains over the same baseline are 6.80 points on Random and 6.46 on Clean. Across four real-world pick-and-place tasks, AuxGeoWAM achieves 75.0% success, 22.5 percentage points above the strongest evaluated baseline. Ablations compare ground-truth XYZ and teacher features under head-only and three-view supervision.",
      "upvotes": 49,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.21728",
      "arxiv_url": "https://arxiv.org/abs/2612.21728",
      "title_ja": "AuxGeoWAM: 世界行動モデルのための補助的幾何デノイジング",
      "summary_ja": "視覚予測に加えて幾何学的な補助教師あり学習を導入することで、ロボット操作における把持や配置の精度を向上させる手法。"
    },
    {
      "id": "2612.17541",
      "title": "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners",
      "abstract": "A robot arm that works with an uncontrolled partner, such as another robot or a person, must keep pace with that partner. We ask whether a policy learned from demonstrations can keep pace with a partner whose timing differs from that of its demonstrations. To find out, we introduce CollaParte, a benchmark built from bimanual demonstrations in which the two arms no longer share one policy. The learned policy controls only the left arm, and the right arm moves on its own as the partner. The partner keeps its role and trajectory but changes its timing by pausing or by moving slower or faster. We find that the success rates of current policies drop sharply under these changes. When the partner takes a long pause at a point where the left arm must wait for it, as in a handover, the success rate of π_{0.5} falls from 46% to 10%. Yet the same policy recovers its full 46% success if held still until the partner is ready. The policies know what to do, but not when. They follow the timing of their demonstrations rather than their partner's. We trace this to action leakage in action chunking. While a policy waits, the chunk of actions it learns to predict already contains the departure that follows the wait, so it learns to guess when to move on instead of waiting for its partner. We propose Fermata, three simple remedies that prevent early departures: they replace the leaked departure with the held waiting pose, mask it from the loss, or hold the left arm with a learned wait detector. Each remedy more than doubles the success rate of π_{0.5} under long pauses, from 10% to between 27% and 34%. On a physical bimanual robot, replacing this departure with the held waiting pose raises success under an 8 s pause from 22% to 50%.",
      "upvotes": 45,
      "github_stars": 5,
      "github_repo": "https://github.com/worv-ai/collaparte",
      "project_page": "https://worv-ai.github.io/collaparte/",
      "comments": 3,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.17541",
      "arxiv_url": "https://arxiv.org/abs/2612.17541",
      "title_ja": "制御不能なパートナーのタイミング変化下におけるロボットポリシーのベンチマークと改善",
      "summary_ja": "共同作業者の移動速度や一時停止など、デモ時とは異なるタイミングの変化に対するロボットポリシーの耐性を評価・改善する。"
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
      "title_ja": "OpenOCRv2 技術レポート: オープンソース汎用OCRシステムの2.0時代へ",
      "summary_ja": "幻覚を抑えつつ多言語と高精度な位置特定を両立し、エッジデバイスでも高速動作する次世代の汎用OCRシステム。"
    },
    {
      "id": "2612.26075",
      "title": "Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation",
      "abstract": "Streaming video understanding (SVU) requires multimodal large language models (MLLMs) to answer queries over an unbounded video stream under a fixed memory budget. While most methods rely on compressing and retrieving historical information, a simple baseline using only recent frames can match these complex memory systems, questioning the effectiveness of historical memory. We revisit this issue and uncover an intrinsic conflict between past and present: retaining visual history improves long-term recall but interferes with real-time perception. Through systematic analysis, we find that compact clip captions effectively distill past event semantics without diluting attention, while raw recent frames preserve fine-grained visual cues for present perception. Such complementary input representations naturally provide two orthogonal sources of privileged information for self-improvement. To harmonize past and present, we introduce StreamDuo, a complementary on-policy self-distillation framework for streaming video understanding. Specifically, StreamDuo constructs two views of privileged information: a History teacher conditioned on compact semantic captions for explicit past recall, and a Realtime teacher conditioned on recent frames for focused present perception. We then distill their specialized guidance into a unified student via evidence-based routing. Experiments demonstrate that StreamDuo substantially outperforms state-of-the-art recent-frame baselines, streaming memory models, and online video agents on OVO-Bench and StreamingBench.",
      "upvotes": 41,
      "github_stars": 30,
      "github_repo": "https://github.com/PolyU-VCLab/StreamDuo",
      "project_page": "https://polyu-vclab.github.io/StreamDuo-page/",
      "comments": 2,
      "org": "VCLab",
      "url": "https://huggingface.co/papers/2612.26075",
      "arxiv_url": "https://arxiv.org/abs/2612.26075",
      "title_ja": "過去と現在を調和させる：相補的な方策内自己蒸留によるストリーミングビデオ理解",
      "summary_ja": "限定されたメモリ予算内で、過去のイベントを要約・蒸留しつつ、最新のフレームへの注意を妨げずに長期的なビデオ理解を実現する。"
    },
    {
      "id": "2612.11004",
      "title": "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue",
      "abstract": "Natural human-AI interaction in real-world settings is inherently audio-visual and full-duplex: whether speaking or silent, an assistant must continuously integrate incoming audio and visual streams to determine when to change its behavior and when to preserve it. However, existing benchmarks capture only partial interaction dynamics and lack a unified evaluation of both behavioral change and preservation across assistant states and cue modalities. To address this gap, we introduce AV-DuplexBench, a unified benchmark for full-duplex audio-visual interaction. AV-DuplexBench organizes interactions along three orthogonal dimensions: assistant state (speaking vs. silent), cue modality (audio vs. visual), and expected behavior (change vs. preserve), forming a 2x2x2 taxonomy. These eight combinations are further instantiated into nine interaction tasks across 845 curated audio-video clips. Across these tasks, our benchmark employs task-specific metrics to evaluate whether an assistant appropriately changes or preserves its behavior, and aggregates paired change-and-preservation performance via harmonic means into an overall interaction score. Comprehensive evaluations of existing real-time audio-visual interaction systems reveal substantial performance gaps: current models struggle to ground interaction decisions in continuous visual streams, especially while they are speaking, and fail to balance timely behavior change with robust behavior preservation. We hope AV-DuplexBench facilitates the development of more natural and capable full-duplex audio-visual interaction assistants.",
      "upvotes": 41,
      "github_stars": 15,
      "github_repo": "https://github.com/SeerRay-Lab/AV-DuplexBench",
      "project_page": "https://seerray-lab.github.io/AV-DuplexBench/",
      "comments": 2,
      "org": "Xiaomi Research",
      "url": "https://huggingface.co/papers/2612.11004",
      "arxiv_url": "https://arxiv.org/abs/2612.11004",
      "title_ja": "AV-DuplexBench: 全二重方式オーディオ・ビジュアル対話におけるインタラクション・ダイナミクスのベンチマーク",
      "summary_ja": "AIアシスタントが相手の発話や表情に応じて、自身の行動を維持すべきか変更すべきかを判断する能力を統合的に評価する指標。"
    },
    {
      "id": "2612.18082",
      "title": "CAMEL Framework: A Comprehensive Framework for Scaling Agent Systems and Applications",
      "abstract": "While research on multi-agent systems has shown their potential to handle increasingly complex tasks, we aim to provide a research infrastructure for finding the scaling laws of agents, which we hypothesize emerge from scaling the number of agents, environments, and evolution. Guided by this, we propose CAMEL, a multi-agent framework built on four core principles: evolvability, scalability, statefulness, and code-as-prompt. It provides a suite of plug-and-play modular components, with interfaces designed for both autonomous coding agents and human developers. We empirically evaluate the framework on 30+ benchmarks and applications across several domains, demonstrating its generality and effectiveness. CAMEL is open-sourced under the Apache-2.0 license and has received over 18,000 stars and 2,200 forks.",
      "upvotes": 41,
      "github_stars": 18136,
      "github_repo": "https://github.com/camel-ai/camel",
      "project_page": "https://www.camel-ai.org/",
      "comments": 3,
      "org": "CAMEL-AI.org",
      "url": "https://huggingface.co/papers/2612.18082",
      "arxiv_url": "https://arxiv.org/abs/2612.18082",
      "title_ja": "CAMELフレームワーク：エージェントシステムとアプリケーションをスケーリングするための包括的フレームワーク",
      "summary_ja": "多数のエージェントや環境を動的に進化させるためのモジュール型基盤を提供し、複雑なタスクにおける性能のスケーリングを実証。"
    },
    {
      "id": "2612.21257",
      "title": "InnovatorVL-v2: A Multimodal Large Language Model for Scientific Discovery and Industry",
      "abstract": "We introduce InnovatorVL-v2, a dense 9B-parameter multimodal model built on Qwen3.5-9B-Base that strengthens both general and scientific understanding through a training pipeline centred on systematic curation of public multimodal corpora. The training pipeline combines data selection, instruction synthesis, mixture optimisation, and token-level credit assignment. Recursive self-improvement guides data scoring and retention-range search for continued pre-training. For supervised fine-tuning, failure-guided synthesis creates evidence-grounded instructions for problem types identified from development-set errors. Accepted synthetic examples are combined with original instructions before joint selection using the same curation procedure. Rank-based mixture optimisation then adapts MergeMix's model-merging proxy to select proportions for the retained data using within-benchmark ranks. For reinforcement learning, we introduce Visual Evidence-Calibrated Reinforcement Learning (VEC-RL), which applies Outcome-Conditioned Visual Credit (OVC) to redistribute sequence-level advantages across tokens. Across 22 benchmarks, InnovatorVL-v2 achieves average scores of 80.18, 59.71, and 61.56 in general, scientific, and spatial understanding, respectively, leading all compared baselines in every category. Relative to Qwen3.5-9B, InnovatorVL-v2 improves general and scientific averages by 3.32 and 17.70 points, respectively, and outperforms it on 21 of the 22 benchmarks.",
      "upvotes": 40,
      "github_stars": 8,
      "github_repo": "https://github.com/turturturturtur/InnovatorVL-v2-eval-harness",
      "project_page": "https://turturturturtur.github.io/innovatorVLv2/",
      "comments": 2,
      "org": "InnovatorLab",
      "url": "https://huggingface.co/papers/2612.21257",
      "arxiv_url": "https://arxiv.org/abs/2612.21257",
      "title_ja": "InnovatorVL-v2: 科学的発見と産業のためのマルチモーダル大規模言語モデル",
      "summary_ja": "系統的なデータ選別と失敗に基づいた指示合成により、一般知識と高度な科学的理解を両立させた9BパラメータのMLLM。"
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
      "title_ja": "行動条件付きビデオ世界モデル：汎用ロボットデータプラットフォームとして",
      "summary_ja": "行動指示に同期した高品質な一人称視点動画を生成し、ロボット学習のための信頼性の高い合成データを提供するプラットフォーム。"
    },
    {
      "id": "2612.21769",
      "title": "Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses",
      "abstract": "Autoregressive (AR) image generators represent images as sequences of discrete tokens produced by a vector-quantized (VQ) tokenizer. Its nearest-code assignment passes no gradient to the codebook, so training requires auxiliary codebook and commitment losses that pull codes and encoder features toward each other. However, these losses minimize a distance in the encoder space, not the reconstruction loss. We find that the codebook loss gradient is poorly aligned with its reconstruction gradient, while the commitment loss gradient opposes it for most encoder features. We propose Pull-Push Vector Quantization (PPVQ), which passes the reconstruction gradient to every code through a Gaussian kernel on its distance to the encoder feature. The gradient pulls a code toward the encoder feature when selecting that code would lower the loss and pushes it away otherwise. This pull-push gradient replaces the auxiliary losses, so PPVQ trains the whole tokenizer with the reconstruction loss alone and keeps every code in use. On ImageNet 256times256, replacing only the quantizer of FVQ and IBQ with PPVQ lowers rFID at every codebook size we test, and class-conditional AR models trained on PPVQ tokens reach lower gFID. When the tokenizer and the generator are trained jointly with GEAR, PPVQ lowers gFID by 18-30% relative to IBQ. Overall, PPVQ offers a way to train VQ tokenizers in which the reconstruction loss is the only training signal for every code.",
      "upvotes": 38,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "NAVER",
      "url": "https://huggingface.co/papers/2612.21769",
      "arxiv_url": "https://arxiv.org/abs/2612.21769",
      "title_ja": "Pull-Push Vector Quantization: 補助的な損失なしですべてのコードを学習する",
      "summary_ja": "ガウスカーネルを通じて再構成勾配を全コードに伝え、不適切な補助損失なしで高品質な画像トークン化を実現するVQ手法。"
    },
    {
      "id": "2612.24800",
      "title": "Sage Evolve: A Self-Evolving Framework Driven by Blackbox Dynamic Observation",
      "abstract": "Sustaining self-evolving post-training hinges less on training execution than on whether evaluation continuously surfaces genuine capability gaps, as static, exposed benchmarks saturate quickly and invite overfitting or rubric gaming. We present 1.0, an open-source framework built on a dual-loop architecture that pairs model optimization with dynamic capability observation. While observation continuously steers training priorities, its evaluation component, Sage Atlas, evolves independently of training feedback to prevent leakage and gaming. Specifically, Sage Atlas shifts evaluation from fixed tests to dynamic item banks, from single benchmarks to capability matrices, and from white-box exposure to black-box isolation, backed by causal consistency checks, fixed anchors, and versioned archival. On the execution side, turns diagnostics into iterative updates via experiment-tree memory, strict data gates, and cross-round skill distillation. Applied to a 35B-parameter MoE model (3B active), Sage-Evolve-35B-A3B outperforms multi-generation baselines, with gains transferring strongly to public benchmarks---reaching 97.8 on RULER 128K, 95.8 on MRCR v2 256K, and 84.2 on IFBench.",
      "upvotes": 38,
      "github_stars": 42,
      "github_repo": "https://github.com/InternLM/Sage-Evolve",
      "project_page": "https://sage-evolve.github.io/",
      "comments": 4,
      "org": "Intern Large Models",
      "url": "https://huggingface.co/papers/2612.24800",
      "arxiv_url": "https://arxiv.org/abs/2612.24800",
      "title_ja": "Sage Evolve: ブラックボックス動的観測による自己進化型フレームワーク",
      "summary_ja": "静的なベンチマークへの過学習を防ぐため、評価項目を動的に進化させながらモデルの能力差を特定し、学習の優先順位を制御する。"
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
      "title_ja": "Track Action Model: 3Dポイントトラッカーを汎用的な操作ポリシーに転用する",
      "summary_ja": "3D点追跡モデルの潜在空間を活用してロボットの動作を予測し、未知のタスクや障害物がある環境でも高い適応力を示す手法。"
    },
    {
      "id": "2612.26709",
      "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
      "abstract": "In code-driven world models, coding agents author a world as an executable program whose coarse proxy videos guide a video diffusion model toward realistic observations. As the creator of this world, the agent should be responsible for observing it, revising it, and making it increasingly realistic and faithful to its intended design. We introduce AuraWorld, an agent harness for self-evolving code world models in which agents leverage their coding and review capabilities to continually improve the video diffusion model that renders code-defined worlds. Specifically, placing the agent at the center of world creation, our harness optimizes a dedicated renderer for each world so that the renderer adapts to the agent's imagination. Starting from a single reference image, agents first build an executable world with validated task proxies, then train a lightweight world-specific adapter over iterative rounds. In each round, the current renderer generates proxy-video pairs, which agents review and repair to curate training data. By tackling increasingly challenging tasks guided by diagnosed weaknesses in each round, the renderer progressively realizes the world as the agent envisions it. Extensive evaluations show that AuraWorld consistently outperforms existing code-driven and interactive video world models in control fidelity, world consistency, and overall quality.",
      "upvotes": 33,
      "github_stars": 45,
      "github_repo": "https://github.com/NoizAI/AuraWorld",
      "project_page": "https://auraworld-project.github.io/",
      "comments": 1,
      "org": "NoizAI",
      "url": "https://huggingface.co/papers/2612.26709",
      "arxiv_url": "https://arxiv.org/abs/2612.26709",
      "title_ja": "AuraWorld: コードから世界への自己進化のためのエージェントハーネス",
      "summary_ja": "コード定義された世界をエージェント自らが検証・修正し、レンダラーを最適化し続けることで、より忠実でリアルな世界モデルを構築。"
    },
    {
      "id": "2612.23913",
      "title": "Cosmos-Latent-Policy: Video Foundation Model is Action Policy Learner in Latent Space",
      "abstract": "World-action models (WAMs) couple future forecasting with robotic control, but their reliance on large video generators makes training costly and slows inference with iterative future synthesis. Our key insight is that the latent states that condition the generator of a video world model carry the motion priors it needs from the prompt, so a policy can exploit these states without generating videos. We therefore present Cosmos-Latent-Policy, an efficient two-stage framework that trains a lightweight latent gateway through the generator of the world model and learns to act through it, saving training resources while remaining competitive with WAMs. First, learnable queries with only about 1M parameters form the sole conditioning interface between the frozen vision-language reasoner and video generator of Cosmos3-Nano. Trained with the generator's native denoising objective on curated web, egocentric, and robot videos, this gateway matches the original model in video quality and caption following. Second, a lightweight action expert reads task semantics from the query states and spatial details from the visual states without attending to the text, and is midtrained across embodiments with action supervision alone. As a result, Cosmos-Latent-Policy is the most robust to perturbed robot initial states on LIBERO-Plus (88.1%), surpasses all compared WAMs on SimplerEnv, and is on par with the best on LIBERO (99.1%) and RoboTwin 2.0 (90.8%). It also outperforms its 16B base WAM with 9B parameters, 2.7x/1.9x fewer post-training FLOPs/GPU-hours at matched SimplerEnv success, and up to 5x lower action-chunk latency. On five real-world tasks, it reaches 81.0% average success versus 54.5% for the best baseline.",
      "upvotes": 31,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://zyshan0929.github.io/Cosmos-Latent-Policy",
      "comments": 1,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.23913",
      "arxiv_url": "https://arxiv.org/abs/2612.23913",
      "title_ja": "Cosmos-Latent-Policy: ビデオ基盤モデルは潜在空間における行動ポリシー学習者である",
      "summary_ja": "動画生成の中間段階である潜在状態を直接利用することで、計算コストを抑えつつ世界モデルの強力な運動情報を活用して行動を決定。"
    },
    {
      "id": "2612.10413",
      "title": "SuperArt: Articulated Object Decomposition with Consistent Superquadrics",
      "abstract": "Superquadric decomposition provides compact and interpretable representations of 3D objects. Recent works have explored superquadrics for jointly modeling the geometry and motion of articulated objects through per-instance optimization. Meanwhile, current feed-forward methods process point clouds from each articulation state independently, making it difficult to obtain consistent decompositions and recover motion. To this end, we present SuperArt, a framework that jointly recovers a shared superquadric decomposition and articulated motion from multi-state point clouds. It alternates attention within and across states to predict shared geometry and groups superquadrics that move together. Each group is assigned a shared screw axis and state-specific joint parameters. On PartNet-Mobility, it achieves competitive L1 Chamfer errors with less variation across states than per-state decomposition methods. Beyond reconstruction, our superquadric representation yields more accurate articulation estimates than the baselines without primitive representations. We further demonstrate its applicability to robotic manipulation and rearticulable object generation.",
      "upvotes": 31,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://da-eun07.github.io/superart",
      "comments": 3,
      "org": "Seoul National University",
      "url": "https://huggingface.co/papers/2612.10413",
      "arxiv_url": "https://arxiv.org/abs/2612.10413",
      "title_ja": "SuperArt: 一貫した超二次曲面による関節物体の分解",
      "summary_ja": "複数の状態の点群から、物体の形状分解と関節運動を同時に推定し、状態間で一貫した解釈可能な3D表現を生成するフレームワーク。"
    },
    {
      "id": "2612.13532",
      "title": "Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation",
      "abstract": "We introduce TouchAtlas, a large-scale vision-tactile-language-action dataset of 32,081 multimodal trajectories across 105 tasks and 26 contact behaviors, capturing diverse within-task strategies, shared contact behaviors under different task constraints, and outcomes spanning success, recovery, partial success, and failure. We further propose TouchCompass, a hierarchical visuo-tactile world action modeling paradigm that closes the tactile feedback loop at both the execution and prediction levels. Specifically, touch is integrated across three timescales. A slow visuo-tactile world action model jointly predicts future visual observations, tactile signals, and actions. A fast module corrects current actions with live touch. An intermediate module aggregates live touch and the resulting corrections into an Interaction State that modulates the ongoing denoising of the next chunk. In real-world experiments, TouchCompass achieves an average task score of 73.75, outperforming the strongest baseline by 23 points, and additional pretraining on TouchAtlas further raises it to 79.75. Experiments show robustness to contact perturbations, as well as generalization to unseen objects and initial positions. Project Page (Data, Code & Models): https://bl9cksheep.github.io/touch-in-the-loop/",
      "upvotes": 30,
      "github_stars": 53,
      "github_repo": "https://github.com/bl9cksheep/touch-in-the-loop-code",
      "project_page": "https://bl9cksheep.github.io/touch-in-the-loop/",
      "comments": 2,
      "org": "Beihang University",
      "url": "https://huggingface.co/papers/2612.13532",
      "arxiv_url": "https://arxiv.org/abs/2612.13532",
      "title_ja": "Touch in the Loop: 接触の多い操作のための階層的視覚・触覚世界行動モデル",
      "summary_ja": "視覚と触覚を統合し、複数の時間スケールで予測とフィードバックを行うことで、複雑な接触を伴うタスクの成功率と回復力を向上。"
    },
    {
      "id": "2612.20551",
      "title": "SENS: Self-Evolving LLM via OPD for Needs-Driven Synthesis",
      "abstract": "Sustained LLM self-evolution depends on continually generating training data suited to the model's current state rather than relying on static corpora or manually escalating surface complexity. We introduce SENS (Self-Evolution via Needs-Driven Synthesis), which uses a model's post-RL copy to expose capability gaps via token-level KL divergence, synthesizes targeted problems within a fixed pipeline, and iterates self-evolution via on-policy distillation (OPD) and reinforcement learning (RL). Starting from a base model forked into student and teacher copies, SENS performs one cold-start RL update on 1,024 external math problems and then operates entirely without external problem banks under a fixed finite-integer interpreter. Each round trains a synthesizer to amplify teacher-student conditional divergence, transfers preferences via OPD, re-selects RL problems by combining divergence with verifiable accuracy advantage, and runs GRPO from a student copy to form the next teacher. Over nine self-generated rounds on Qwen3-4B, SENS raises the six-benchmark math average by 24.28 percentage points above the cold-start teacher to 68.05% (AIME2024: 28.96% to 60.42%), transferring across mathematical structures to geometry and continuous math (45.33% of AIME net gain) and zero-shot to coding. Mechanistic analysis explains why this loop works: same-architecture teachers allow small-budget synthetic OPD to reliably absorb policy preferences, outcome-advantage re-selection isolates residual gaps even when average token distributions are close, and each RL round introduces new update directions rather than repeating prior extrapolation.",
      "upvotes": 29,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.20551",
      "arxiv_url": "https://arxiv.org/abs/2612.20551",
      "title_ja": "SENS: ニーズ駆動型合成による自己進化型LLM",
      "summary_ja": "外部の問題バンクに頼らず、モデル自身の能力の欠落を特定してターゲットを絞った問題を生成・学習し続ける自己進化手法。"
    },
    {
      "id": "2612.18192",
      "title": "CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks",
      "abstract": "To solve long-horizon tasks, agentic approaches often leverage a high-level planner powered by a large pretrained model. The planner decomposes a task into skills and invokes low-level controllers to execute them. These controllers can be specialized deep models, code programs, or tools. However, the planner's skill decomposition may not match the capabilities of its controllers. Coarse skills can be difficult to learn, while overly fine skills increase planning difficulty. To this end, we introduce CoGrow, a self-evolving framework that collaboratively evolves the planner and controller through closed-loop task execution. Specifically, the planner is formulated as an executable harness that uses a large pretrained model to organize skills, while the controller is an action policy that follows skill instructions generated by the planner. CoGrow leverages execution feedback to identify bottleneck stages and improves the controllers through targeted online reinforcement learning. When local learning plateaus and failures persist, the planner's harness is refined, and the affected controllers learn the new skills. This process allows the planner and the controller to adapt to each other and collaboratively evolve. Across long-horizon tasks on a wide spectrum of environments including Minecraft, Craftax, and RoboCasa, CoGrow achieves relative gains of 9.3%, 76.9%, and 21.4%, respectively, against the strongest baselines. We hope that our work can provide a solid step towards agentic solutions where coding agents evolve together with parametric network learning. The project page is available at https://github.com/PKU-VaLuE-Lab/CoGrow",
      "upvotes": 29,
      "github_stars": 19,
      "github_repo": "https://github.com/PKU-VaLuE-Lab/CoGrow",
      "project_page": "https://pku-value-lab.github.io/CoGrow-homepage/",
      "comments": 2,
      "org": "PKU-VaLuE-Lab",
      "url": "https://huggingface.co/papers/2612.18192",
      "arxiv_url": "https://arxiv.org/abs/2612.18192",
      "title_ja": "CoGrow: 長期タスク習得のためのエージェント型共同進化",
      "summary_ja": "タスクの実行結果に基づき、上位の計画者と下位の制御者を相互に調整し合うことで、長期的なタスクを効率的に分解・解決する枠組み。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "USTC's SplitFT Trains Edge AI 3x Faster by Killing Gradient Round Trips",
      "summary": "A new split federated framework drops on-device backward passes, keeps Jetson boards streaming features, and cuts LLM fine-tuning time up to 2.98x. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/ustc-s-splitft-trains-edge-ai-3x-faster-by-killing-gradient-round-trips?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T08:04:53+09:00",
      "title_ja": "USTCがSplitFTを発表、エッジAIの学習を3倍高速化",
      "summary_ja": "勾配のラウンドトリップを排除し、Jetson等のボードでLLM微調整時間を最大2.98倍短縮する。"
    },
    {
      "lab": "Hugging Face",
      "title": "Fine-Tuning NVIDIA Nemotron 3.5 Decision for Model Handoff in Agents",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/nemotron-decide-handoff",
      "published": "2026-12-18T07:51:03+09:00",
      "title_ja": "NVIDIA Nemotron 3.5 Decisionによるエージェント間のモデル引き継ぎの微調整",
      "summary_ja": "エージェントがタスクを他のモデルへ効率的に引き継ぐための意思決定モデルの微調整手法を解説。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Community Rebuilds Qwen4 Enpitsu to Cut Japanese Language Leakage by Half",
      "summary": "A community derivative of Qwen4-35B-A3B bakes a Japanese correction layer into four runtime formats and cuts cross-language bleed in half. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/community-rebuilds-qwen4-enpitsu-to-cut-japanese-language-leakage-by-half?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T07:04:45+09:00",
      "title_ja": "Qwen4 Enpitsuのコミュニティ再構築による日本語漏洩の半減",
      "summary_ja": "補正レイヤーの組み込みにより、多言語間の干渉（言語漏洩）を50%削減し日本語精度を向上。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Google's Gemini API Now Runs Agents in Hosted Linux Sandboxes",
      "summary": "Google's Gemini API now provisions a hosted Linux sandbox in one call, with triggers, schedules, and in-studio observability built in. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/google-s-gemini-api-now-runs-agents-in-hosted-linux-sandboxes?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T06:17:41+09:00",
      "title_ja": "Google Gemini APIがホスト型Linuxサンドボックスでエージェントを実行可能に",
      "summary_ja": "API呼び出し一つでLinux環境を構築し、エージェントのスケジュール実行や観測が可能になる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Future AGI's Omega Lets AI Agents Run for Days Without Breaking",
      "summary": "Future AGI open-sourced Omega, a TypeScript framework for long-running agent teams with durable workflows, built-in memory, and sandboxed tool execution. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/future-agi-s-omega-lets-ai-agents-run-for-days-without-breaking?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T06:04:29+09:00",
      "title_ja": "Future AGI、数日間のエージェント稼働を支えるOmegaを公開",
      "summary_ja": "長期実行可能なエージェント用のTypeScriptフレームワークで、メモリ機能やサンドボックスを備える。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Nous Research's Hermes Agent Now Generates 45-Second Videos With Kling 4.5",
      "summary": "Nous Research wires Kuaishou's new 45-second video model into its Hermes Agent, letting Portal subscribers generate 1080p clips with native audio from inside the agent loop. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/nous-research-s-hermes-agent-now-generates-45-second-videos-with-kling-4-5?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T05:57:34+09:00",
      "title_ja": "Nous ResearchのHermes Agent、Kling 4.5で45秒の動画生成に対応",
      "summary_ja": "エージェント内でKuaishouのモデルを用い、音声付き1080p動画を生成できるようになった。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Black Forest Labs Plugs FLUX 3.1 Directly Into Claude and ChatGPT",
      "summary": "Black Forest Labs plugged FLUX 3.1 Image and Video into any MCP client, letting Claude, ChatGPT, Cursor and Codex generate directly inside chat. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/black-forest-labs-plugs-flux-3-1-directly-into-claude-and-chatgpt?utm_source=rss&utm_medium=feed",
      "published": "2026-12-18T05:17:17+09:00",
      "title_ja": "Black Forest Labs、FLUX 3.1をClaudeやChatGPTに直接統合",
      "summary_ja": "MCP経由でClaudeやChatGPTから直接FLUX 3.1による画像・動画生成が可能になる。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "vLLMへのセグメンテーションとテキストフリー指示機能の追加（Molmo 3用）",
      "summary_ja": "Molmo 3モデル向けに、vLLM上で画像分割やテキストを使わないポインティング機能を追加。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：フロンティアモデルの強化",
      "summary_ja": "Granite Switchを利用することで、既存のフロンティアモデルの性能を増強・拡張する。"
    },
    {
      "lab": "OpenAI",
      "title": "Global post-election report",
      "summary": "OpenAI reviews how ChatGPT helped voters find reliable information in 2026. The report covers efforts to curb AI misuse and protect election systems.",
      "url": "https://openai.com/index/global-post-election-report",
      "published": "2026-12-18T02:00:00+09:00",
      "title_ja": "2026年グローバル選挙事後報告",
      "summary_ja": "ChatGPTによる有権者への情報提供支援や、AI悪用防止策の成果をOpenAIが報告。"
    },
    {
      "lab": "OpenAI",
      "title": "PerfectTed is making AI everyone’s advantage",
      "summary": "Discover how PerfectTed uses ChatGPT, Codex and the OpenAI API to unlock creativity, automate workflows and empower its team to scale a global matcha brand.",
      "url": "https://openai.com/business/customer-stories/perfectted",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "PerfectTed：AIを全従業員の強みに変える活用事例",
      "summary_ja": "OpenAIのAPI等を活用し、抹茶ブランドのワークフロー自動化とチームの創造性向上を実現。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索における関連性ゲート付きパーソナライゼーション",
      "summary_ja": "軽量な埋め込みとゲート機構により、フィルターバブルを防ぎつつ検索意図を精度高く反映する。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "専門家共同活性化による投機的デコードを用いた効率的なMoE",
      "summary_ja": "投機的デコードとMoEを組み合わせ、メモリ転送コストを抑えつつ推論速度を向上させる手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの変遷：専門性、アクセス、透明性",
      "summary_ja": "AIモデルの評価における専門知識の必要性やアクセスの公開性など、現在の評価環境を分析。"
    },
    {
      "lab": "Hugging Face",
      "title": "SmolSwarm: learning to collaborate through self-distillation",
      "summary": "",
      "url": "https://huggingface.co/blog/smolswarm",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "SmolSwarm：自己蒸留を通じて協調を学習する",
      "summary_ja": "自己蒸留の手法を用いることで、エージェント群が効果的に協調する方法を学習するプロセス。"
    },
    {
      "lab": "Google Research",
      "title": "Building planetary resilience against disease outbreaks",
      "summary": "Earth AI",
      "url": "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/",
      "published": "2026-12-17T06:50:44+09:00",
      "title_ja": "感染症アウトブレイクに対する地球規模の回復力の構築",
      "summary_ja": "Earth AIプロジェクトを通じ、感染症の発生に対して惑星規模での耐性を高める取り組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/",
      "published": "2026-12-17T05:03:38+09:00",
      "title_ja": "Gemini Live 1およびDuplex 1による自然な会話の限界への挑戦",
      "summary_ja": "Gemini Liveの最新技術を活用し、より人間らしく自然な対話体験をさらに進化させる。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Advancing frontier cyber defense with Gemini Titanium",
      "summary": "",
      "url": "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/",
      "published": "2026-12-17T01:00:35+09:00",
      "title_ja": "Gemini Titaniumによる最先端サイバー防衛の推進",
      "summary_ja": "Gemini Titaniumを導入し、サイバーセキュリティの最前線における防衛能力を強化する。"
    },
    {
      "lab": "Hugging Face",
      "title": "Hugging Face Memo Series",
      "summary": "",
      "url": "https://huggingface.co/blog/huggingface/hugging-face-memo-series-security",
      "published": "2026-12-16T21:20:44+09:00",
      "title_ja": "Hugging Face メモ・シリーズ",
      "summary_ja": "Hugging Faceが共有する、機械学習やコミュニティに関する知見をまとめた一連のドキュメント。"
    },
    {
      "lab": "OpenAI",
      "title": "How Deutsche Telekom turns conversation into connection",
      "summary": "Discover how Deutsche Telekom uses OpenAI models and Codex to build real-time AI translation into phone calls, breaking language barriers and accelerating innovation.",
      "url": "https://openai.com/business/customer-stories/deutsche-telekom-iaw",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "ドイツテレコム：会話を繋がりに変えるAI活用",
      "summary_ja": "OpenAIモデルを活用し、通話中のリアルタイムAI翻訳を実現して言語の壁を解消。"
    },
    {
      "lab": "OpenAI",
      "title": "How Brex is testing Daybreak to speed up security reviews",
      "summary": "Brex is testing Daybreak in application security. Its Head of Trust shares what engineers learned about prioritizing alerts during early reviews.",
      "url": "https://openai.com/business/customer-stories/brex-daybreak-security-reviews",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "BrexがDaybreakをテストし、セキュリティレビューを高速化",
      "summary_ja": "セキュリティレビューにおけるアラートの優先順位付けにDaybreakを活用し、業務を効率化。"
    },
    {
      "lab": "Apple ML",
      "title": "PhotoPeel: Decomposing Photos into Multiple Layers",
      "summary": "Image layer decomposition converts an image into editable RGBA foreground layers and a background image. However, pretrained diffusion models typically use VAEs that encode only RGB images. Most decomposition methods therefore train a specialized RGBA-VAE or an additional alpha decoder, which adds a separate training stage before adapting the diffusion backbone. We introduce PhotoPeel, which adapts a pretrained diffusion transformer for multi-layer decomposition while keeping its original RGB-VAE frozen. Representing each foreground alpha matte as a grayscale image allows the same VAE to…",
      "url": "https://machinelearning.apple.com/research/photopeel-layer-decomposition",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "PhotoPeel：写真を複数のレイヤーに分解する技術",
      "summary_ja": "既存のRGB-VAEを凍結したまま、写真を編集可能な前景レイヤーと背景に分解する手法。"
    },
    {
      "lab": "Google Research",
      "title": "Google Research 2026: Asking bold questions, accelerating breakthroughs",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/asking-bold-questions-accelerating-breakthroughs/",
      "published": "2026-12-16T05:59:00+09:00",
      "title_ja": "Google Research 2026：大胆な問いで突破口を加速する",
      "summary_ja": "2026年に向けたアルゴリズムと理論の探究を通じて、科学的ブレイクスルーを加速させるビジョン。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Lyria 4: Evolving music generation into co-production",
      "summary": "",
      "url": "https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/",
      "published": "2026-12-16T03:01:30+09:00",
      "title_ja": "Lyria 4：音楽生成から共同制作への進化",
      "summary_ja": "単なる音楽の自動生成に留まらず、人間との共同制作を可能にするレベルへとLyriaを進化。"
    },
    {
      "lab": "OpenAI",
      "title": "Dynamic Weird Machine Programming",
      "summary": "OpenAI used GPT-6 Cyber and dynamic weird machine programming to assess an NGINX HTTP/2 vulnerability. Some flaws may be more reliably exploitable than previously thought.",
      "url": "https://openai.com/index/dynamic-weird-machine-programming",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "動的ウィアードマシン・プログラミング",
      "summary_ja": "GPT-6 Cyberを用い、NGINXの脆弱性が従来想定より確実に悪用可能であることを実証。"
    },
    {
      "lab": "OpenAI",
      "title": "The judgement bubble",
      "summary": "Hemanth Asirvatham and Elliott Mokski explore why the cost of taking advice leaves room for human judgement, even with superintelligent AI.",
      "url": "https://openai.com/index/the-judgement-bubble",
      "published": "2026-12-16T03:00:00+09:00",
      "title_ja": "判断のバブル",
      "summary_ja": "超知能AIが普及しても、助言コストの観点から人間の判断が介在する余地が残る理由を考察。"
    },
    {
      "lab": "Google DeepMind",
      "title": "How Gemini 4 is helping scientists accelerate their research",
      "summary": "",
      "url": "https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/",
      "published": "2026-12-16T02:53:30+09:00",
      "title_ja": "Gemini 4が科学者の研究加速をどのように支援しているか",
      "summary_ja": "科学分野におけるGemini 4の活用が、研究のスピードアップにどのように貢献しているかを紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Gemini Decision 2: A frontier decision model",
      "summary": "",
      "url": "https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/",
      "published": "2026-12-15T18:55:26+09:00",
      "title_ja": "Gemini Decision 2：最先端の意思決定モデル",
      "summary_ja": "高度な意思決定能力を備えたGeminiシリーズの最新フロンティアモデルの詳細。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "BAIR at CDC 2026",
      "summary": "The 65th IEEE Conference on Decision and Control (CDC) takes place December 15–18, 2026, at the Hilton Hawaiian Village in Honolulu, Hawaiʻi, preceded by workshops on December 14. Berkeley researchers are presenting 30 papers on topics including safe learning, predictive control, robotics, and multi-agent systems. Browse the day-by-day schedule below for papers with Berkeley-affiliated authors, along with workshop participation and session-chair roles listed in the official program. December 15–18, 2026 Honolulu, Hawaiʻi All times HST · UTC−10 30 Papers With Berkeley-affiliated authors 28 Sess",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/bair-at-cdc-2026/",
      "published": "2026-12-14T18:00:00+09:00",
      "title_ja": "BAIR at CDC 2026",
      "summary_ja": "制御理論の国際会議にて、安全な学習やロボティクスに関する30本の論文をバークレー校が発表。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Scaling Laws for Rosetta Neurons: Universality, Superposition, and Specialization",
      "summary": "Figure 1. A neuron-level scaling law. We study how neuron populations scale using Rosetta Neurons ( Dravid*, Gandelsman* et al., 2023 ): “universal” MLP neurons that recur across different models. We identify these neurons separately within language and vision models, and observe that their population follows a sublinear power law in model size (total number of MLP neurons). This means they grow in absolute count but occupy a shrinking fraction of the total neuron population. We further observe a Neuron Polarization Effect : Rosetta Neurons become more selective with scale, consistent with inc",
      "url": "https://bair.berkeley.edu/blog/2026/12/14/rosetta-neuron-scaling/",
      "published": "2026-12-14T17:00:00+09:00",
      "title_ja": "ロゼッタ・ニューロンのスケーリング法則：普遍性と分極化",
      "summary_ja": "モデル規模拡大に伴い、特定の共通ニューロンがより選択的かつ専門化していく現象を特定。"
    }
  ]
};
