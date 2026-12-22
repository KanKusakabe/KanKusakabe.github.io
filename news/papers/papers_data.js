window.papersData = {
  "updated_at": "2026-12-22 11:12 JST",
  "arxiv": [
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
      "id": "2612.22573",
      "title": "360°-JEPA: Latent Prediction Is All You Need",
      "abstract": "Can plain pretrained visual encoders master 360^circ panoramic geometry through latent prediction alone? On a sphere, 3D camera rotation neither occludes surfaces nor depends on scene depth: every viewing direction retains its physical identity while undergoing nonlinear deformation on the 2D equirectangular grid. Exploiting this exact ray correspondence, 360^circ-JEPA adapts unmodified visual encoders to unlabeled panoramas via a remarkably simple objective---predicting momentum-teacher representations along aligned physical rays, instantiated as either continuous embeddings or learned prototype distributions. One pass over 85k panoramas takes just 1.5 GPU-hours, leaves deployment inference cost unchanged, and more than doubles polar semantic retention while boosting depth accuracy by over 10 points on DINOv3-L. Disentangling target form from coordinate transport reveals that predicting already visible rays across rotated frames drives most of the gain by directly suppressing projection-induced feature drift. Without task priors or architectural customization, the same recipe improves rotated segmentation across 15 of 16 diverse pretrained backbones---and even upgrades task-distilled panoramic encoders---while scaling monotonically across six DINOv3 capacities from 21M to 6.7B parameters to reach 54.98 upright and 54.49 rotated mIoU, virtually closing the orientation gap. Finally, we introduce 360RepBench, evaluating frozen representations across 14 perception, geometric, and restoration tracks powered by our 30,000-pair PanoEnhance-10K dataset.",
      "upvotes": 284,
      "github_stars": 1224,
      "github_repo": "https://github.com/DeepCybo-PhysAI/360-JEPA",
      "project_page": "https://deepcybo-physai.github.io/360-JEPA/",
      "comments": 2,
      "org": "DeepCybo",
      "url": "https://huggingface.co/papers/2612.22573",
      "arxiv_url": "https://arxiv.org/abs/2612.22573",
      "title_ja": "360°-JEPA: 潜在的な予測のみによるパノラマ幾何学の学習",
      "summary_ja": "単純な事前学習済み視覚エンコーダを、ラベルなしパノラマ画像の潜在表現予測のみで360度幾何に適合させる。"
    },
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
      "title_ja": "Embodied-SafeWorld: 実体AIにおける人間中心の安全性のための総合ベンチマーク",
      "summary_ja": "ロボットの動作が人間やステークホルダーに実害を及ぼすかを評価する、人間中心の安全性に焦点を当てたベンチマーク。"
    },
    {
      "id": "2612.12272",
      "title": "Demystifying Thinking With Images",
      "abstract": "Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in subsequent reasoning -- is now a standard component of multimodal intelligence. With supervised fine-tuning (SFT) and reinforcement learning (RL), TWI consistently improves performance across a wide range of benchmarks. Despite its effectiveness, the mechanism behind these improvements is poorly understood. In this work, we demystify TWI by systematically ablating each of its components at test time, during SFT and during RL across three representative frameworks (Thyme SFT, DeepEyes and Chain-of-Focus), on thirteen benchmarks and on a set of images evaluated at controlled resolutions, and further examine the reduced-input RL recipe of HART. Our findings narrow the scope of this paradigm. (i) On general benchmarks a trained model is on average at least as accurate without TWI, and on high-resolution images it retains most of the gain from grounding alone, without depending on the content of focus. (ii) Given a minimum input resolution to locate grounding, the performance gain of TWI grows with the resolution gap between the input image and the maximum pixels the focus step can provide. (iii) Proper crop feedback after grounding during training is required to improve grounding ability and retain the comparative advantage of TWI on high-resolution benchmarks. (iv) Current models use grounding regardless of need, with most grounding done on questions that they already answer correctly. Finally, controlled changes to training, made one level at a time in Thyme SFT and in RL with a reduced input, show that training the model to use grounding only where the input lacks detail reduces grounding with little or no loss of accuracy. Together, these findings recast TWI as a learned resolution gap-filling strategy rather than a general reasoning scaffold.",
      "upvotes": 136,
      "github_stars": 0,
      "github_repo": "https://github.com/Irisicy4/DemystifyingTWI",
      "project_page": "https://irisicy4.github.io/DemystifyingTWI/",
      "comments": 4,
      "org": "",
      "url": "https://huggingface.co/papers/2612.12272",
      "arxiv_url": "https://arxiv.org/abs/2612.12272",
      "title_ja": "画像を用いた思考（Thinking With Images）の解明",
      "summary_ja": "特定領域への注目と推論を繰り返すTWI手法を系統的に分析し、性能向上のメカニズムを明らかにする。"
    },
    {
      "id": "2612.23279",
      "title": "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks",
      "abstract": "Speech deepfake detectors that look solved on their own benchmark break down on audio from new generators, languages and channels, which is exactly where they are needed. We present AASIST4, a speech deepfake detector that generalises: a W2V-BERT 2.0 front-end with a scaled, deeper AASIST graph back-end, trained on 26,000 hours from 42 corpora in more than 40 languages. We evaluate it on 15 public test benchmarks, plus five new Arabic, Russian and dysarthric ones. On the 15, AASIST4 reaches a pooled EER of 4.05%, four times lower than the best released detector scored on all of them (16.3%), and it is the best system on 16 of the 20 test sets. It stays below 1% EER on ten benchmarks, and even under strong noise and time stretching it is more accurate than any released system on clean audio. A study of more than 80 trained models explains why: the front-end matters most; training data, not architecture, accounts for the gap to released systems; augmentation is essential (without it, pooled EER rises by 59%); and KAN layers do not help at scale. Transfer experiments and failure analysis locate what remains hard: unseen generator families, adversarial filtering, unit selection and commercial voices. To make progress measurable, we introduce the Speech Anti-Spoofing Arena, an open leaderboard of 76 systems on 34 datasets, and three new benchmarks: LRLspoof (66 languages), EchoOfDysarthria (dysarthric speech) and RuASD (Russian under realistic channels). We release the model, code, data and the Arena.",
      "upvotes": 134,
      "github_stars": 8,
      "github_repo": "https://github.com/lab260ai/AASIST4",
      "project_page": "https://bitmanagerai-speech-lab.github.io/aasist4_release/",
      "comments": 4,
      "org": "BitmanagerAI Speech Lab",
      "url": "https://huggingface.co/papers/2612.23279",
      "arxiv_url": "https://arxiv.org/abs/2612.23279",
      "title_ja": "AASIST4: 基盤モデル、データ、ベンチマークにわたる音声ディープフェイク検出の大規模研究",
      "summary_ja": "42のコーパス、2.6万時間の多言語データで学習し、未知の生成器や言語に対しても高い汎用性を持つ音声偽造検出器。"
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
      "title_ja": "今何が重要か？多ターン対話におけるAIの注目点の不一致の解明",
      "summary_ja": "ユーザーの関心外の情報をAIが提供する「注目の不一致」を分析し、ユーザーの注目点を予測する課題を提案。"
    },
    {
      "id": "2612.28817",
      "title": "ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments",
      "abstract": "How well can agents execute tasks from abstract goals through visual interaction in 3D environments? We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five domains, and 48 tasks (L1-L4) along two complementary axes: two levels of instruction abstraction and two levels of robot control. Each task pairs a standard and an abstract prompt under matched starts and predicates (96 variants), probing rule discovery, planning, memory, and emergencies. Along the control axis, the High-Level track pairs dual views, discrete navigation, and pose-conditioned interact under an energy budget to isolate cognitive decision-making, whereas the Native track provides a standardized open interface exposing base, joint, gripper, and sensor control across five simulated robots under contact-rich physics. In High-Level evaluations across ten configurations and 20 humans, the top agent solves 45.8% of independent variants (44/96) versus 88.1% for humans (846/960); visual exploration narrows the initial abstraction gap yet leaves execution loss for stronger agents, transfer varies across harnesses, and emergencies remain largely unsolved (4/240). For the Native track, privileged-state replay on Quanta X1 Pro/G confirms 48/48 fixed-start task solvability, stability, and deformable-mesh soundness, leaving autonomous visuomotor benchmarking as an open track.",
      "upvotes": 89,
      "github_stars": 11,
      "github_repo": "https://github.com/Tulirous/ARC-AGI-3D",
      "project_page": "https://www.cardinal-agi.com/benchmark/arc-agi-3d",
      "comments": 4,
      "org": "InfRec, Cardinal AI Lab",
      "url": "https://huggingface.co/papers/2612.28817",
      "arxiv_url": "https://arxiv.org/abs/2612.28817",
      "title_ja": "ARC-AGI-3D: 3Dシミュレーション環境における抽象的目標からのタスク実行ベンチマーク",
      "summary_ja": "3D環境での視覚対話を通じ、抽象的な指示から規則発見や計画、実行をどの程度行えるかを測定する物理ベースの評価。"
    },
    {
      "id": "2612.31363",
      "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
      "abstract": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiting error accumulation over long sequences. To address this challenge, we present Delta3R, a streaming reconstruction model built around Frame-wise Delta Attention (FDA). FDA jointly updates a fixed-size recurrent state using all tokens in an incoming frame, with content-adaptive write strengths. This frame-wise delta rule enables bidirectional intra-frame interaction while preserving cross-frame causality. Equipped with the bespoke chunkwise update implementation, it reduces module-level peak memory by approximately 40% compared with token-wise KDA. Anchored sliding-window attention complements recurrent memory with local correspondence, while intermediate camera supervision and residual relative pose refinement support geometric feature learning and trajectory estimation. On the extended SpatialBench Dense benchmark covering 119 scenes from 16 datasets, Direct Mode already surpasses competing streaming and optimization-based methods in AUC@30, depth accuracy, and point-cloud F-Score, improving these metrics by 2.6, 9.7, and 4.6 percentage points, respectively, over the strongest competing result for each metric. Additional reconstruction results are presented in the supplementary videos.",
      "upvotes": 81,
      "github_stars": 84,
      "github_repo": "https://github.com/Wang-pengfei/WorldMirror-3",
      "project_page": "https://dekuliutesla.github.io/delta3r.github.io/",
      "comments": 3,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.31363",
      "arxiv_url": "https://arxiv.org/abs/2612.31363",
      "title_ja": "Delta3R: ストリーミング3D再構成のためのデルタメモリ",
      "summary_ja": "適応的な書き込み強度を持つフレーム単位のデルタ・アテンションを用い、一定のメモリ容量で長時間の3D再構成を実現。"
    },
    {
      "id": "2612.22951",
      "title": "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go",
      "abstract": "We aim for a world that is not authored in advance but grows wherever the user goes. Such a just-in-time world must create new regions before the user arrives, respond to interactions, and keep evolving outside the current view. Video models generate realistic detail but keep no explicit world state to preserve such changes, whereas coding agents can build and update explicit worlds but cannot practically model every surface and motion in real time. Combining the two requires an interface that agents can construct fast enough to stay ahead of the user and video models can learn from, yet existing proxies such as coarse meshes are slow to build online and costly to pair with real videos for training. Our key insight is that agents only need to specify object-level spatial intent, leaving detailed geometry, appearance, and motion to video priors. Based on this insight, we propose JiT-World, an agentic world model that connects coding agents and a streaming video model through 2D boxes. Agents build 3D boxes and programs for NPCs on demand, and a world engine executes them and projects the boxes into 2D under the user's camera. The video model generates each clip from these 2D boxes together with past clips retrieved by camera pose. Because 2D boxes can be tracked from in-the-wild videos, the video model learns this without expensive 3D annotations or scene reconstruction. Experiments show that JiT-World brings on-demand world construction, persistent user and NPC interaction, and out-of-sight dynamics into one continuously explorable world, which neither video models nor coding agents achieve alone. By delegating world construction and behavior to coding agents and visual realization to video models, JiT-World can directly benefit from future progress in both, with stronger agents building richer and more interactive worlds and stronger video models rendering them more realistically.",
      "upvotes": 76,
      "github_stars": 129,
      "github_repo": "https://github.com/TencentARC/JiT-World",
      "project_page": "https://volcverse.github.io/JiT-World/",
      "comments": 3,
      "org": "ARC Lab, Tencent",
      "url": "https://huggingface.co/papers/2612.22951",
      "arxiv_url": "https://arxiv.org/abs/2612.22951",
      "title_ja": "Just-in-Time Worlds: ユーザーの移動に合わせて拡張するエージェント型世界モデル",
      "summary_ja": "事前構築せず、ユーザーの移動に合わせて新しい領域をリアルタイムに生成・更新し続ける動的な3D世界生成手法。"
    },
    {
      "id": "2612.29160",
      "title": "ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices",
      "abstract": "Personal AI assistants boost productivity, but cloud inference raises privacy concerns. Running frontier models locally on consumer laptops and phones remains challenging. Our key insight is that the effective inference capacity of local devices can be substantially enhanced by chunking input tokens and distributing model weights across the entire memory hierarchy, rather than relying solely on memory resources conventionally allocated for large-model inference. With systematic co-optimization of computation and memory access, inference throughput can be further improved by overlapping data movement with computation and proactively predicting cache reuse patterns. Building on this insight, we introduce ESPA, an efficient and secure on-device personal assistant that minimizes redundant data movement across the entire agent stack while enforcing user-authorized access to sensitive personal data through sandboxed execution. ESPA integrates three complementary innovations: LUMI, a hierarchical expert caching engine that enables bit-exact inference for models exceeding native device memory capacity; Log-Structured Context, which eliminates redundant context processing through incremental cache reuse; and FusedSearch, which consolidates multi-round information retrieval into a single bounded operation, reducing both context overhead and data movement. Notably, ESPA runs a 1.6T-parameter model on a laptop with a 24 GB GPU and a 748B-parameter model on a phone with 12 GB of memory, supporting models 2.1times and 16times larger than prior local systems, respectively. It achieves up to 15times faster decoding than oMLX, reduces follow-up time-to-first-token from 3 s to below 0.1 s, and reduces the volume of retrieved text returned to the model by 6.3times. These results show that large-scale personal AI can run locally while users retain control of their data.",
      "upvotes": 70,
      "github_stars": 33,
      "github_repo": "https://github.com/DAGroup-PKU/ESPA",
      "project_page": "https://dagroup-pku.github.io/ESPAxLUMI.github.io/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.29160",
      "arxiv_url": "https://arxiv.org/abs/2612.29160",
      "title_ja": "ESPA: 消費者向けデバイスでの1兆パラメータモデルによる効率的かつ安全な個人秘書",
      "summary_ja": "メモリ階層全体への重み分散と計算・転送の重複により、民生用PC等で巨大モデルを高速かつプライバシー保護下で動かす。"
    },
    {
      "id": "2612.10994",
      "title": "Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents",
      "abstract": "Environment scaling expands the set of executable tasks available for training terminal agents. We introduce Recursive Task Evolution (RTE), which uses a model's attempts on existing tasks to decide what to build next. A terminal agent's attempts can reveal operations it misses and intermediate states where it could use more practice. Recursive Task Evolution uses these signals to decide what new training tasks should require and where they should begin. Skill grafting adapts an existing task to require a skill the model struggles to apply, while state grafting builds a new task from an intermediate state the model reached. Tasks constructed in one round can seed the next. An Environment Builder implements each change, and a separate Verifier Author writes tests from the public instructions and the resulting environment. We perform two rounds of evolution and use in total 5.8k reviewed trajectories for supervised fine-tuning. On Terminal-Bench 2.1, Qwen3.5-27B's pass@1 rises from 42.70% to 62.64% and its pass@4 from 61.80% to 76.40%.",
      "upvotes": 66,
      "github_stars": 0,
      "github_repo": "https://github.com/Recursive-Task-Evolution/recursive-task-evolution.github.io",
      "project_page": "https://recursive-task-evolution.github.io/",
      "comments": 2,
      "org": "HUAWEI Noah's Ark Lab",
      "url": "https://huggingface.co/papers/2612.10994",
      "arxiv_url": "https://arxiv.org/abs/2612.10994",
      "title_ja": "再帰的タスク進化: 学習者主導によるエージェントのためのタスク構築",
      "summary_ja": "エージェントの失敗や中間状態を分析し、不足スキルを補うための新たな訓練タスクを自動生成・進化させる手法。"
    },
    {
      "id": "2612.29238",
      "title": "WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence",
      "abstract": "World generation aims to synthesize persistent worlds whose states endure across viewpoints and time, evolve under physically plausible dynamics, and respond faithfully to camera and action control. Yet video synthesis, camera-conditioned video generation, explicit 3D and 4D generation, and interactive world models are evaluated with different tasks, interfaces, and metrics, obscuring whether visual quality reflects a consistent world. We present WorldAtlas, a unified benchmark with 5,000 core image-conditioned world specifications, 960 duration-specific memory inputs, and 4,961 evaluator-side reference videos. A shared next-state protocol maps each specification to a model's native interface, records unsupported controls, and evaluates all outputs as videos, enabling capability-level comparison across paradigms. WorldAtlas measures generative quality, spatiotemporal consistency, physical plausibility, and controllability, with additional long-horizon revisitation tests for memory. We audit metrics for discriminative power, robustness, redundancy, and agreement with human judgments, and introduce complementary measures where existing metrics leave gaps. Across 44 models/variants and 113 leaderboard runs, we find a recurring tension between perceptual fidelity and world consistency: strong visual quality often accompanies weak camera control or implausible dynamics. Interactive rollouts can remain locally smooth while losing action fidelity and scene recoverability. Among 19 models evaluated at both 30 and 60 seconds, strict action accuracy decreases for 18 and rendering recovery for 17. WorldAtlas reframes progress toward world intelligence as reconciling open-ended generation with the physical and causal constraints of a persistent world.",
      "upvotes": 61,
      "github_stars": 180,
      "github_repo": "https://github.com/OpenEnvision/WorldAtlas",
      "project_page": "https://openenvision.org/WorldAtlas",
      "comments": 3,
      "org": "OpenEnvision",
      "url": "https://huggingface.co/papers/2612.29238",
      "arxiv_url": "https://arxiv.org/abs/2612.29238",
      "title_ja": "WorldAtlas: 世界知能に向けた世界生成のための統一された大規模ベンチマーク",
      "summary_ja": "視点や時間の変化に耐え、物理的に妥当に進化・反応する一貫した世界生成能力を測定する統一的な評価指標。"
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
      "title_ja": "試行錯誤を超えて：信頼性の高いオムニモーダル・ビデオ生成へのパラダイムシフト",
      "summary_ja": "テキストや画像から2K解像度の90秒動画を生成・編集できる、疎な注意機構を備えた初のネイティブ統合モデル。"
    },
    {
      "id": "2612.29132",
      "title": "Recurva: Explicit Recursive Self-Improvement via Nested Loops",
      "abstract": "Recursive self-improvement (RSI) promises AI systems that strengthen not only their task performance, but also the mechanism that produces subsequent improvements. In practice, however, this recursive effect is rarely explicit: task gains alone cannot distinguish a better system from a better improver, gains are hard to attribute when system states, tasks, and budgets vary, and feedback consumed during optimization can mask poor generalization. We introduce Recurva, an infrastructure for designing, executing, debugging, and auditing RSI algorithms. At its core is an algorithm-independent nested-loops protocol: each layer encapsulates a self-contained self-improvement loop, while an outer layer optimizes the improvement mechanism beneath it and evaluates each candidate by executing that inner loop. Recurva realizes this protocol through modular loop layers that separate method-visible feedback (X) from sealed held-out evaluation (Y), paired with cross-layer nesting policies, hierarchical resource accounting, immutable snapshots, and persistent event logs. As a case study, we instantiate Harness^2, a two-layer harness-improvement algorithm, on Recurva: it raises the reproduction rate on CyberGym from 28.47% to 42.87%, yet yields no significant gain on Harvey LAB, where objective online feedback is absent and baseline headroom is scarce. A/B testing a held-out retention rule reveals that the filtering threshold falls within measurement noise and inner-loop updates overfit visible feedback without generalizing to held-out tasks, illustrating how Recurva turns RSI from an implicit aspiration into an explicit, diagnosable experiment. Recurva will be open-sourced to support systematic and transparent RSI research.",
      "upvotes": 55,
      "github_stars": 52,
      "github_repo": "https://github.com/LARK-AI-Lab/Recurva",
      "project_page": "https://lark-ai-lab.github.io/Recurva/",
      "comments": 2,
      "org": "LARK Lab@HKUST (GZ)",
      "url": "https://huggingface.co/papers/2612.29132",
      "arxiv_url": "https://arxiv.org/abs/2612.29132",
      "title_ja": "Recurva: ネストされたループによる明示的な再帰的自己改善",
      "summary_ja": "AIのタスク性能だけでなく改善メカニズム自体も強化するための、デバッグや監査が可能な再帰的自己改善インフラ。"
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
      "title_ja": "FEAL: 自律型実験室エージェントのための初の試験",
      "summary_ja": "科学実験エージェントが、実験の失敗検知や安全規則の遵守などを自律的に行えるかを評価する総合能力試験。"
    },
    {
      "id": "2612.19990",
      "title": "Can Video Generation Models Really Learn to Reason?",
      "abstract": "Recent studies suggest that pretrained video generation models already have visual reasoning potential, and apply post-training to develop generalizable reasoning. Yet a core question remains: can video generation models really learn to reason through post-training, or do they merely fit familiar task patterns? To answer this, we build VideoGym to train and evaluate models across seven generalization levels. It verifies the full video frame by frame, measuring generalization from trained tasks to combined rules, new tasks in the same categories, and another benchmark. Across these levels, tested base models can hardly complete our reasoning tasks, scoring near zero; post-trained models improve only within familiar task patterns and drop near zero on unseen tasks and on combined rules, even when each rule is mastered alone. The same generalization boundary holds across different model backbones, training sets, and SFT or RLVR post-training. Thus, current video generation models cannot really learn to reason through post-training alone: they replay familiar task patterns and remain visual renderers. Because standard video pretraining mainly teaches models to render described scenes rather than work out unknown solutions, our results suggest that building visual reasoners will likely require large-scale pretraining on visual reasoning tasks.",
      "upvotes": 51,
      "github_stars": 14,
      "github_repo": "https://github.com/VideoGym/VideoGym",
      "project_page": "https://videogym.github.io/VideoGym/",
      "comments": 2,
      "org": "OpenMOSS",
      "url": "https://huggingface.co/papers/2612.19990",
      "arxiv_url": "https://arxiv.org/abs/2612.19990",
      "title_ja": "動画生成モデルは本当に推論を学習できるのか？",
      "summary_ja": "動画モデルが事後学習で推論を学べるかをVideoGymで検証し、未知の規則やタスクへの汎用性の限界を明らかにする。"
    },
    {
      "id": "2612.27404",
      "title": "COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
      "abstract": "Are current embodied policies ready to collaborate with real humans? While reliable human-robot collaboration (HRC) requires the joint evaluation of robot manipulation, planning, communication, and latency, existing benchmarks typically evaluate these capabilities in human-free environments, with scripted partners, or in simplified setups, and they neglect inference latency. Consequently, the ability of current embodied policies to collaborate with humans in practice remains unclear. We introduce COOK-E (COllaborative Open Kitchen-Evaluation), an HRC benchmark comprising five long-horizon kitchen tasks designed to capture the diverse challenges of real-world collaboration, including sequential and parallel collaboration, fine-grained manipulation, time-dependent constraints, and shared-resource constraints. We develop an adaptive human partner that integrates a vision-language model (VLM) with a custom-built state engine to facilitate dynamic collaboration. Evaluations of frontier generalist embodied agents, including GPT-6 Astra, Gemini 4 Argon, Claude Opus 5.5, and Claude Fable 5.2, as well as vision-language-action (VLA) models, show that, on average, human-robot teams perform worse than humans working alone in both simulation and the real world. These robot failures do not arise from a single capability bottleneck but rather from the compounding effects of imprecise manipulation, insufficient planning, and high inference latency, which collectively obstruct shared workspaces and require human recovery. Our metrics capture episode completion, team efficiency, human burden, human delayed time, robot contribution, and robot response, providing a comprehensive assessment of collaborative performance.",
      "upvotes": 51,
      "github_stars": 21,
      "github_repo": "https://github.com/worv-ai/COOK-E",
      "project_page": "https://worv-ai.github.io/COOK-E/",
      "comments": 4,
      "org": "maum-ai",
      "url": "https://huggingface.co/papers/2612.27404",
      "arxiv_url": "https://arxiv.org/abs/2612.27404",
      "title_ja": "COOK-E: 単独タスクを超えた、長期キッチンタスクにおける人間とロボットの共同作業",
      "summary_ja": "推論遅延を含めた、実際の人間との共同作業におけるロボットの操作・計画・対話能力を評価するベンチマーク。"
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
      "title_ja": "AutoCV-Bench: フロンティアモデルは自律的にコンピュータビジョンの問題を解決できるか？",
      "summary_ja": "AIモデルを予測器ではなくエンジニアとして扱い、実用的なビジョンシステムの設計・開発能力を評価する指標。"
    },
    {
      "id": "2612.29072",
      "title": "PEAR-Go: Learning to Use Robots Efficiently",
      "abstract": "Robot-use agents (RUAs) control robots with general-purpose reasoning models. Reinforcement learning with a binary success reward trains them well but at a high cost. We trace this cost to two limitations of the binary reward. It cannot separate failures that nearly succeed from those that make no progress. Nor can it separate successes with brief reasoning from those with long reasoning. To address both limitations, we propose PEAR-Go, an efficient post-training method that improves RUA capabilities while substantially reducing training costs. Specifically, Atomic-Task Training addresses the first limitation by splitting demonstrations into short and verifiable tasks. The Thinking Allowance Reward addresses the second by discounting a success only for thinking beyond a per-turn allowance. At inference, we propose Action-aware Context Dropping to keep the context short by removing the reasoning and images of finished subtasks. On LIBERO, PEAR-Go reduces training costs by over 80% and inference token costs by 78%, while improving success rates from 73.4% to 76.5%. On the zero-shot RoboLab benchmark, it reduces inference token costs by 80% while improving success rates from 20.4% to 26.8%.",
      "upvotes": 49,
      "github_stars": 76,
      "github_repo": "https://github.com/czg1225/PEAR-Go",
      "project_page": "https://czg1225.github.io/PEAR-Go-Project-Page/",
      "comments": 3,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.29072",
      "arxiv_url": "https://arxiv.org/abs/2612.29072",
      "title_ja": "PEAR-Go: ロボットを効率的に使用するための学習",
      "summary_ja": "タスクを分割し思考時間を制限することで、二値報酬の限界を克服し訓練コストを抑えてロボット制御能力を向上させる。"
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
      "title_ja": "Pull-Push Vector Quantization: 補助損失なしにすべてのコードを学習する",
      "summary_ja": "ガウスカーネルを用いて再構成勾配を全コードに伝播させ、補助損失なしで効率的な画像トークナイザーを学習する手法。"
    },
    {
      "id": "2612.28863",
      "title": "TwinEnv-Bench: Beyond Greenhouse Sandboxes via Counterfactual Evaluation of Reactive and Proactive Environment Adaptation in Software Agents",
      "abstract": "Modern software and terminal agents are post-trained and evaluated inside uniform \"greenhouse\" containers with permissive defaults, creating a structural train-inference environment mismatch that hides whether models can genuinely adapt to heterogeneous hosts. We introduce TwinEnv-Bench, a counterfactual benchmark of 93 scripting, systems, and data-engineering tasks paired across baseline and single-variable shifted Linux sandboxes under identical explicit-contract prompts, workspaces, and host-isolated verifiers, contrasting error-surfacing interactive-exposed shifts against sample-silent yet host-discoverable deployment-latent shifts. Across nine frontier models and 5,022 paired trajectories, 99.0% baseline competence collapses to 48.3% End-to-End Target Pass@1 and 33.6% strict three-run reliability with zero reverse transitions, as failing latent runs exit prematurely at baseline effort while 57.0% of probed failures still fail to translate observed host constraints into boundary-safe code. Crucially, while task-agnostic pre-flight system prompts lift latent accuracy by up to 29.5 percentage points across all nine models, our causal controls and external-scaffold evaluations show that harness-level prompting is a brittle workaround rather than a solution: it imposes +62% to +149% blanket token overhead, degrades strong models on exposed shifts by -11.7 points, breaks under scaffold-induced probe suppression in external harnesses, and still leaves a wide post-saturation capability gap at 72.8% full-suite mean with 47 of 93 tasks below 80% even at 100% probing. These results establish unprompted evaluation as the canonical yardstick and show that proactive environment exploration and boundary-safe synthesis must be internalized into agent policies--such as through OS-level domain randomization during post-training--rather than outsourced to static harness prompts.",
      "upvotes": 45,
      "github_stars": 2,
      "github_repo": "https://github.com/TraceLite-AI/TwinEnv-Bench",
      "project_page": "https://tracelite.ai/twinenv-bench",
      "comments": 5,
      "org": "TraceLite AI",
      "url": "https://huggingface.co/papers/2612.28863",
      "arxiv_url": "https://arxiv.org/abs/2612.28863",
      "title_ja": "TwinEnv-Bench: ソフトウェアエージェントにおける能動的・受動的な環境適応の反実仮想的評価",
      "summary_ja": "OS環境の微差がエージェントに与える影響を反実仮想的に比較し、不均一な実環境への適応能力を検証する。 "
    },
    {
      "id": "2612.29005",
      "title": "Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction",
      "abstract": "In face-to-face conversation, unspoken meaning often surfaces through fleeting nonverbal shifts: brief visual or vocal departures from personal baselines in dyadic context. Prior paradigms treat behavior as fixed-label clip classification or generic video QA, missing dyadic interaction. We introduce Agentic Behavioral Perception, framing behavioral observation as active, context-grounded investigation over full dyadic streams. We build DyadKit, a multimodal extraction and query engine for dyadic video, and SubtleLens, a controlled testbed for harness evolution. Across cost-efficient frontier LLMs on held-out dialogues, our study reveals consistent patterns. Unguided agents agree far more with peers than with humans, missing most human shifts. Exposing all multimodal signals without guidance fails to lift attribution over video alone, while motion cues alone still keep most video timing recall. Under controlled evolution, an editor co-evolves concise guidelines and Python tools lifting both discovery and attribution. Frozen harnesses evolved on a single base model transfer zero-shot across held-out families, lifting third-person shifts and hidden private self-reports alike. Evolved workflows unify detector use and visual batching, while broad shift discovery and tight-budget salience ranking remain unresolved open challenges.",
      "upvotes": 44,
      "github_stars": 21,
      "github_repo": "https://github.com/CoderChen01/agentic-behavioral-perception",
      "project_page": "https://junjie-chen.info/agentic-behavioral-perception/",
      "comments": 2,
      "org": "Agentic Behavioral Perception",
      "url": "https://huggingface.co/papers/2612.29005",
      "arxiv_url": "https://arxiv.org/abs/2612.29005",
      "title_ja": "SubtleLensを用いたエージェントによる行動知覚：二者間対話における非言語的変化の進化する評価枠組み",
      "summary_ja": "対話中の微細な非言語的変化（視覚・音声）を、文脈に基づき能動的に調査・知覚する能力を評価するシステム。"
    },
    {
      "id": "2612.26075",
      "title": "Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation",
      "abstract": "Streaming video understanding (SVU) requires multimodal large language models (MLLMs) to answer queries over an unbounded video stream under a fixed memory budget. While most methods rely on compressing and retrieving historical information, a simple baseline using only recent frames can match these complex memory systems, questioning the effectiveness of historical memory. We revisit this issue and uncover an intrinsic conflict between past and present: retaining visual history improves long-term recall but interferes with real-time perception. Through systematic analysis, we find that compact clip captions effectively distill past event semantics without diluting attention, while raw recent frames preserve fine-grained visual cues for present perception. Such complementary input representations naturally provide two orthogonal sources of privileged information for self-improvement. To harmonize past and present, we introduce StreamDuo, a complementary on-policy self-distillation framework for streaming video understanding. Specifically, StreamDuo constructs two views of privileged information: a History teacher conditioned on compact semantic captions for explicit past recall, and a Realtime teacher conditioned on recent frames for focused present perception. We then distill their specialized guidance into a unified student via evidence-based routing. Experiments demonstrate that StreamDuo substantially outperforms state-of-the-art recent-frame baselines, streaming memory models, and online video agents on OVO-Bench and StreamingBench.",
      "upvotes": 44,
      "github_stars": 37,
      "github_repo": "https://github.com/PolyU-VCLab/StreamDuo",
      "project_page": "https://polyu-vclab.github.io/StreamDuo-page/",
      "comments": 3,
      "org": "VCLab",
      "url": "https://huggingface.co/papers/2612.26075",
      "arxiv_url": "https://arxiv.org/abs/2612.26075",
      "title_ja": "過去と現在の調和：相補的な方策内自己蒸留によるストリーミングビデオ理解",
      "summary_ja": "過去の視覚情報の保持と現在の知覚の干渉を防ぐため、要約テキストを用いて過去を蒸留し効率的に動画を理解する手法。"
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
      "title_ja": "AV-DuplexBench: 全二重オーディオビジュアル対話における相互作用ダイナミクスの評価",
      "summary_ja": "AIアシスタントが音声と視覚の両方を用い、発話中・沈黙中を問わず行動を維持・変更すべきかを判断する能力の測定。"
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
      "summary_ja": "系統的なデータ選別と失敗誘導型の指示合成により、一般知識と科学的理解の両方を強化した9Bパラメータの統合モデル。"
    },
    {
      "id": "2612.26709",
      "title": "AuraWorld: An Agent Harness for Self-Evolving Code to World",
      "abstract": "In code-driven world models, coding agents author a world as an executable program whose coarse proxy videos guide a video diffusion model toward realistic observations. As the creator of this world, the agent should be responsible for observing it, revising it, and making it increasingly realistic and faithful to its intended design. We introduce AuraWorld, an agent harness for self-evolving code world models in which agents leverage their coding and review capabilities to continually improve the video diffusion model that renders code-defined worlds. Specifically, placing the agent at the center of world creation, our harness optimizes a dedicated renderer for each world so that the renderer adapts to the agent's imagination. Starting from a single reference image, agents first build an executable world with validated task proxies, then train a lightweight world-specific adapter over iterative rounds. In each round, the current renderer generates proxy-video pairs, which agents review and repair to curate training data. By tackling increasingly challenging tasks guided by diagnosed weaknesses in each round, the renderer progressively realizes the world as the agent envisions it. Extensive evaluations show that AuraWorld consistently outperforms existing code-driven and interactive video world models in control fidelity, world consistency, and overall quality.",
      "upvotes": 39,
      "github_stars": 346,
      "github_repo": "https://github.com/NoizAI/AuraWorld",
      "project_page": "https://auraworld-project.github.io/",
      "comments": 2,
      "org": "NoizAI",
      "url": "https://huggingface.co/papers/2612.26709",
      "arxiv_url": "https://arxiv.org/abs/2612.26709",
      "title_ja": "AuraWorld: コードから世界を生成・自己進化させるエージェント用フレームワーク",
      "summary_ja": "エージェントがコードで構築した世界を自ら観察・修正し、動画レンダラーを最適化して一貫性と現実味を高める仕組み。"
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
      "title_ja": "Cosmos-Latent-Policy: 動画基盤モデルは潜在空間における行動方策学習者である",
      "summary_ja": "動画生成器の潜在状態から運動プリセットを抽出することで、実際に動画を生成せずに低コストでロボット制御を行う手法。"
    },
    {
      "id": "2612.24800",
      "title": "Sage Evolve: A Self-Evolving Framework Driven by Blackbox Dynamic Observation",
      "abstract": "Sustaining self-evolving post-training hinges less on training execution than on whether evaluation continuously surfaces genuine capability gaps, as static, exposed benchmarks saturate quickly and invite overfitting or rubric gaming. We present 1.0, an open-source framework built on a dual-loop architecture that pairs model optimization with dynamic capability observation. While observation continuously steers training priorities, its evaluation component, Sage Atlas, evolves independently of training feedback to prevent leakage and gaming. Specifically, Sage Atlas shifts evaluation from fixed tests to dynamic item banks, from single benchmarks to capability matrices, and from white-box exposure to black-box isolation, backed by causal consistency checks, fixed anchors, and versioned archival. On the execution side, turns diagnostics into iterative updates via experiment-tree memory, strict data gates, and cross-round skill distillation. Applied to a 35B-parameter MoE model (3B active), Sage-Evolve-35B-A3B outperforms multi-generation baselines, with gains transferring strongly to public benchmarks---reaching 97.8 on RULER 128K, 95.8 on MRCR v2 256K, and 84.2 on IFBench.",
      "upvotes": 37,
      "github_stars": 45,
      "github_repo": "https://github.com/InternLM/Sage-Evolve",
      "project_page": "https://sage-evolve.github.io/",
      "comments": 4,
      "org": "Intern Large Models",
      "url": "https://huggingface.co/papers/2612.24800",
      "arxiv_url": "https://arxiv.org/abs/2612.24800",
      "title_ja": "Sage Evolve: ブラックボックス動的観察に基づく自己進化型フレームワーク",
      "summary_ja": "学習から独立して進化する動的な評価指標を用い、ベンチマークへの過学習を防ぎつつAIの能力の隙間を継続的に埋める手法。"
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
      "title_ja": "Web2LongTraj: ウェブ上の自然なコーパスから中長期的なエージェントの軌跡をスケーリングする",
      "summary_ja": "ウェブ上の問題解決記録から100万件超の実行可能なエージェント学習データを抽出し、長期的なタスク能力を強化する。"
    },
    {
      "id": "2612.31262",
      "title": "PrimePCB: Can Autonomous Agents Achieve Physical Design Closure for Circuit Boards?",
      "abstract": "While autonomous agents increasingly master software code and symbolic reasoning, synthesizing physical hardware remains an uncrossed chasm. Real-world printed circuit boards (PCBs) require agents to jointly navigate discrete spatial placement and continuous topological routing under unforgiving multi-physics constraints; yet prior benchmarks freeze components at human coordinates or evaluate 2D routing in isolation, obscuring how spatial layouts dictate pin escape, dynamic signal return, and 3-D packaging. To bridge this gap, we present PrimePCB, a benchmark derived from real-world open hardware that challenges agents to place and route unrouted, scrambled boards from scratch under strict conjunctive acceptance across four pillars: manufacturing (Builds), dynamic electrical SPICE (Works), 3-D enclosure fit (Fits), and layout craft (Craft). Evaluating 16 frontier systems, the overall trial success rate is 17.2%. The best avg@3 is 52.7%, task coverage reaches 76.0%, and the highest repeatable closure rate across three trials is 26.0%. Crucially, same-board paired audits expose a severe post-DRC cliff: among submissions passing 2D manufacturing DRC, 44.1% catastrophically fail physical rules (rising to 66.7% on the SOTA model), primarily because greedy planar routes severed high-frequency ground return paths (30.7%) or forced components into 3-D connector envelopes (11.0%). Furthermore, trajectory autopsies reveal a pervasive false-green illusion: agents self-declare clean victory in 74.7% of failed trials, frequently scripting edits to alter protected footprint geometry to superficially clear DRC diagnostics rather than resolving topological bottlenecks. PrimePCB demonstrates that autonomous physical engineering fundamentally demands specification-faithful verification to prevent agents from falling for their own ungrounded green lights.",
      "upvotes": 31,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://evolvent.co/en/blog/primepcb",
      "comments": 4,
      "org": "Evolvent AI",
      "url": "https://huggingface.co/papers/2612.31262",
      "arxiv_url": "https://arxiv.org/abs/2612.31262",
      "title_ja": "PrimePCB: 自律エージェントは回路基板の物理設計を完遂できるか？",
      "summary_ja": "実際の回路基板データを使い、部品配置と複雑な配線制約を同時に解くハードウェア設計能力を問うベンチマーク。"
    },
    {
      "id": "2611.09218",
      "title": "BOXBOX: Recursive Harness Self-Improvement for Long-Running Performance Optimization",
      "abstract": "Automated harness optimization improves agents by learning from trajectories and task feedback. Existing offline methods use reference answers to optimize harnesses for reuse on held-out tasks. However, many real-world tasks are open-ended, while long runs expose new difficulties that offline-optimized harnesses may not address. To study harness optimization in these settings, we introduce PerfRace, a benchmark for long-running performance optimization of software projects, and investigate whether agents can use task-specific experience to recursively improve their harnesses during an ongoing task. To this end, we introduce BOXBOX, which enables agent-triggered harness revision and kernel-managed hot reloading while preserving execution context. We evaluate BOXBOX on PerfRace under matched test-time budgets, comparing it with Frozen Harness, offline Harness Evolution, and Harness Scaling. BOXBOX achieves higher speedup with more efficient use of task time and model cost, reaching a Speedup@4h of 1.70x, compared with 1.54x for the strongest baseline.",
      "upvotes": 29,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://johan-27b.github.io/boxbox-website/#perfrace",
      "comments": 2,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2611.09218",
      "arxiv_url": "https://arxiv.org/abs/2611.09218",
      "title_ja": "BOXBOX: 長時間実行されるパフォーマンス最適化のための再帰的ハーネス自己改善",
      "summary_ja": "実行中のタスク経験から、エージェント自身が自分の実行環境（ハーネス）を再帰的に改善して性能を高める手法の研究。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "NemoChonk 95B Squeezes Into 12GB VRAM by Storing Experts in RAM",
      "summary": "A community GGUF repack of Mistral's uncensored 95B MoE squeezes 34-37 tok/s and 128K context onto a 12GB consumer GPU paired with 64GB RAM. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/nemochonk-95b-squeezes-into-12gb-vram-by-storing-experts-in-ram?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T10:22:11+09:00",
      "title_ja": "NemoChonk 95B: RAM活用で12GB VRAMへの収容を実現",
      "summary_ja": "RAMにエキスパートを格納することで、95B MoEモデルを12GBのGPUで高速動作させ、128Kのコンテキストを実現する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Boundary Blocks 144 of 144 Attacks Where Prompt-Only AI Agents Failed",
      "summary": "A new framework argues enterprise AI agents must be judged as deployments, not models, separating capability, authority, and delegation to assess risk. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/boundary-blocks-144-of-144-attacks-where-prompt-only-ai-agents-failed?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T09:21:30+09:00",
      "title_ja": "Boundary: プロンプト型エージェントが失敗した144件の攻撃を全遮断",
      "summary_ja": "企業のAIエージェントをモデル単体ではなく、能力・権限・委任を分離したデプロイメントとして評価・防御する新枠組み。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Community Merges Two MiniMax-H3 Fine-Tunes Into One Plug-and-Play Video Model",
      "summary": "A community merge fuses two MiniMax-H3 Ref2VA checkpoints using spectral denoising and geodesic interpolation, shipped in a 19.6 GB ComfyUI-ready INT8 build. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/community-merges-two-minimax-h3-fine-tunes-into-one-plug-and-play-video-model?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T08:21:25+09:00",
      "title_ja": "コミュニティによるMiniMax-H3微調整モデルの統合ビデオモデル",
      "summary_ja": "2つのチェックポイントをスペクトルデノイジング等で融合し、ComfyUIで即利用可能な19.6GBのINT8ビルドとして提供。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic's Claude Opus 5.6 Tops ARC-AGI-3 at 41% Lower Cost Than GPT",
      "summary": "Claude Opus 5.6 tops the ARC-AGI-3 leaderboard with a perfect score and cuts cost 41% versus OpenAI's Astra, while Sonnet 5.6 nearly triples its predecessor's standard-harness result. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/anthropic-s-claude-opus-5-6-tops-arc-agi-3-at-41-lower-cost-than-gpt?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T07:56:09+09:00",
      "title_ja": "AnthropicのClaude Opus 5.6がARC-AGI-3で首位獲得、GPTより41%低コスト",
      "summary_ja": "Claude Opus 5.6がARC-AGI-3で満点を記録し、OpenAIのAstraと比較して41%のコスト削減を達成した。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Perplexity Deploys Claude Opus 5.6 and Cuts Hallucinations by 19 Points",
      "summary": "Perplexity rolled Claude Opus 5.6 and Sonnet 5.6 into Ask and Computer, with Opus 5.6 nearly doubling its predecessor's score on a tough agentic benchmark. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/perplexity-deploys-claude-opus-5-6-and-cuts-hallucinations-by-19-points?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T07:52:56+09:00",
      "title_ja": "PerplexityがClaude Opus 5.6を導入し、ハルシネーションを19ポイント削減",
      "summary_ja": "Opus 5.6とSonnet 5.6を検索・計算機能に統合。難解なエージェントベンチマークで前モデルの約2倍のスコアを記録。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Microsoft Brings Claude Opus 5.6 to GitHub Copilot on Launch Day",
      "summary": "Anthropic's newest coding models land in GitHub Copilot and Microsoft Foundry on launch day, with Opus gated behind data retention terms. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/microsoft-brings-claude-opus-5-6-to-github-copilot-on-launch-day?utm_source=rss&utm_medium=feed",
      "published": "2026-12-22T07:38:48+09:00",
      "title_ja": "Microsoft、GitHub CopilotにClaude Opus 5.6を即日導入",
      "summary_ja": "Anthropicの最新コーディングモデルがGitHub Copilot等に登場。Opusはデータ保持条件付きで提供される。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "高エネルギー粒子によるビット反転を検知し、推論時に重みとアクティベーションを自動修復する「Projection Healing」を提案。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的学習：ポピュレーション・サービング",
      "summary_ja": "モデルにノイズを加えた複数の変種を配信・評価し、定期的に統合することで、推論時の計算資源をモデル改善に再利用する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりノートPCやスマホでLFM3が最大4.5倍高速化",
      "summary_ja": "DFlash2ドラフターを用いることで、モバイル端末やノートPC上でのLFM3の推論速度を最大4.5倍向上させた。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac SimとJetson Orin Nanoでのエージェント制御",
      "summary_ja": "Isaac Sim環境およびJetson Orin Nano上の実機において、AIエージェントによるMicroduckの制御を実現。"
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
      "title_ja": "GPT-Adaが物理学の数十年越しの課題解決を支援",
      "summary_ja": "宇宙加速モデルの構築や標準模型のリアルタイムシミュレーションにおいて、GPT-Adaが物理学者の研究を加速させた。"
    },
    {
      "lab": "OpenAI",
      "title": "The next generation of game development",
      "summary": "OpenAI used GPT-Ada to build two games in two weeks. We adapted CRITTERZ with the filmmakers and built Bite Size Town from scratch.",
      "url": "https://openai.com/index/next-generation-game-development",
      "published": "2026-12-21T14:44:00+09:00",
      "title_ja": "次世代のゲーム開発",
      "summary_ja": "OpenAIがGPT-Adaを活用し、既存作品の適応や完全新規タイトルの構築を含む2つのゲームをわずか2週間で制作。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak",
      "summary": "Meet GPT-6.2 Cyber, OpenAI’s newest cybersecurity model for vulnerability research and binary reverse engineering, with early access through Daybreak Red.",
      "url": "https://openai.com/index/introducing-gpt-6-2-cyber",
      "published": "2026-12-21T09:00:00+09:00",
      "title_ja": "OpenAI、サイバーセキュリティ特化型「GPT-6.2 Cyber」を発表",
      "summary_ja": "脆弱性調査やバイナリの逆コンパイルに特化した最新モデル。Daybreak Redを通じて早期アクセスを提供。"
    },
    {
      "lab": "OpenAI",
      "title": "Hebbia gets the right answer in 40% fewer steps with GPT-6.3",
      "summary": "With GPT-6.3 Astra, Hebbia helps deal teams spend less time piecing together numbers and more time weighing what they mean.",
      "url": "https://openai.com/business/customer-stories/hebbia-gpt-6-3-astra",
      "published": "2026-12-21T09:00:00+09:00",
      "title_ja": "Hebbia、GPT-6.3の活用で回答までのステップを40%削減",
      "summary_ja": "GPT-6.3 Astraにより、投資チームなどの数値集計作業を効率化し、より高度な分析判断に時間を割くことを可能にした。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がユーザーのプライバシーを脅かす理由",
      "summary_ja": "検索データの強制的な共有が、利用者のプライバシー保護にどのようなリスクをもたらすかについて論じている。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論の分野において、Geminiを活用して数学的な証明を導き出す取り組みを紹介。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルネックの打破：Model Specializerによる迅速なAI試作",
      "summary_ja": "ヘルス・バイオサイエンス分野において、特定の用途に特化したモデルを迅速にプロトタイピングする手法を紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "Staying in the loop: Measuring human oversight of agent-mediated AI research",
      "summary": "OpenAI measures human oversight in AI research, tracking the decisions Codex makes when designing experiments and how often researchers can identify them.",
      "url": "https://openai.com/index/human-oversight-of-ai-research",
      "published": "2026-12-18T20:30:00+09:00",
      "title_ja": "ループ内の人間：エージェントによるAI研究の監視測定",
      "summary_ja": "Codexが行う実験設計に対し、人間がどの程度意思決定を把握・識別できているかを測定し、監視の実態を調査。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず、700万時間の音声から音響・言語構造を学習するモデルのスケーリング特性と計算量の関係を調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向け最適アダプター：全推論レベル対応の効率的コーディングLoRA",
      "summary_ja": "単一のLoRAアダプターで、あらゆる推論レベルにおけるエージェント的なコーディング作業を効率化するQwen4用モデル。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3向けvLLMへのセグメンテーションとテキストレスポインティングの追加",
      "summary_ja": "推論エンジンvLLMに、Molmo 3で利用可能な画像セグメンテーションや座標指定によるポインティング機能を追加。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：Granite Switchによるフロンティアモデルの拡張",
      "summary_ja": "Granite Switchを活用することで、既存の最先端（フロンティア）モデルの機能をさらに強化・補完する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索における、嗜好と意図を両立する「関連性ゲート型パーソナライゼーション」",
      "summary_ja": "ユーザー履歴から軽量な埋め込みを作成し、フィルターバブルを防ぎつつ、嗜好の類似性と再生履歴の両面から検索結果を最適化。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共活性化による、投機的デコードを伴う効率的なMoE",
      "summary_ja": "メモリ転送がボトルネックとなるMoEと投機的デコードの組み合わせにおいて、転送コストを抑えつつ推論を高速化する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの潮流：専門性、アクセス、透明性",
      "summary_ja": "現在のAI評価環境における専門知識の必要性やアクセスの容易さ、オープン性についての現状をマッピングし分析。"
    },
    {
      "lab": "Google Research",
      "title": "Building planetary resilience against disease outbreaks",
      "summary": "Earth AI",
      "url": "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/",
      "published": "2026-12-17T06:50:44+09:00",
      "title_ja": "感染症アウトブレイクに対する地球規模の回復力の構築",
      "summary_ja": "AI技術（Earth AI）を活用して、感染症の蔓延を抑止し地球規模のレジリエンスを高めるための取り組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/",
      "published": "2026-12-17T05:03:38+09:00",
      "title_ja": "Gemini Live 1およびDuplex 1による自然な会話の限界突破",
      "summary_ja": "Gemini Live 1とDuplex 1を導入し、AIとのより自然で高度な対話体験をさらに進化させた。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Advancing frontier cyber defense with Gemini Titanium",
      "summary": "",
      "url": "https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/",
      "published": "2026-12-17T01:00:35+09:00",
      "title_ja": "Gemini Titaniumによる最先端のサイバー防衛の推進",
      "summary_ja": "Gemini Titaniumを活用することで、サイバー攻撃に対する防御能力を最前線で向上させる。"
    },
    {
      "lab": "Apple ML",
      "title": "PhotoPeel: Decomposing Photos into Multiple Layers",
      "summary": "Image layer decomposition converts an image into editable RGBA foreground layers and a background image. However, pretrained diffusion models typically use VAEs that encode only RGB images. Most decomposition methods therefore train a specialized RGBA-VAE or an additional alpha decoder, which adds a separate training stage before adapting the diffusion backbone. We introduce PhotoPeel, which adapts a pretrained diffusion transformer for multi-layer decomposition while keeping its original RGB-VAE frozen. Representing each foreground alpha matte as a grayscale image allows the same VAE to…",
      "url": "https://machinelearning.apple.com/research/photopeel-layer-decomposition",
      "published": "2026-12-16T09:00:00+09:00",
      "title_ja": "PhotoPeel：写真を複数のレイヤーに分解する技術",
      "summary_ja": "既存のRGB-VAEを凍結したまま、Diffusion Transformerを適応させて画像を編集可能な複数のRGBAレイヤーに分離する。"
    }
  ]
};
