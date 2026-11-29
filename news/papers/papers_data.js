window.papersData = {
  "updated_at": "2026-11-29 11:53 JST",
  "arxiv": [
    {
      "id": "2611.33527",
      "title": "Casper: A Projection-Based Neurosymbolic Layer for Scalable & Guaranteed Constraint Satisfaction",
      "url": "https://arxiv.org/abs/2611.33527",
      "pdf": "https://arxiv.org/pdf/2611.33527",
      "authors": [
        "Lohith Konathala",
        "Luca Andolfi",
        "Eleonora Giunchiglia"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "Casper casts constraint satisfaction as a closed-form Euclidean projection onto the constraint-feasible region, computable in a single forward pass.",
      "signals": [
        "Oral等"
      ],
      "headline": "ユークリッド射影により制約の100%遵守を保証する神経記号論的レイヤーCasper",
      "what": "制約充足を制約可能領域への閉形式のユークリッド射影として定式化した、微分可能かつ自動化された神経記号論的レイヤーです。推論時に1回のフォワードパスで計算可能であり、既存のあらゆるニューラル予測器と組み合わせることができます。",
      "enables": "Warcraftの経路探索（30x30グリッド）において、既存手法がタイムアウトや低い有効率（7%未満）に留まる中、100%の有効なパス生成を大規模に実現しました。",
      "why_it_matters": "制約の厳密な遵守が求められる実世界のタスクに対し、近似ではなく保証を伴う解を、推論速度を犠牲にせずに提供します。",
      "tags": [
        "神経記号論",
        "制約充足",
        "微分可能最適化"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33259",
      "title": "Fast and Scalable Abstract Interpretation for Deep Neural Networks",
      "url": "https://arxiv.org/abs/2611.33259",
      "pdf": "https://arxiv.org/pdf/2611.33259",
      "authors": [
        "Avaljot Singh",
        "Dushyant Bharadwaj",
        "Yasmin Chandini Sarita",
        "Heng Zhong",
        "Charith Mendis",
        "Gagandeep Singh"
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
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "Scepter handles networks with up to 153x as many neurons as the largest completed by the corresponding baselines.",
      "signals": [],
      "headline": "構造セマンティクスによる深層ニューラルネットワークの高速・スケーラブルな抽象解釈フレームワーク",
      "what": "中間抽象値の構造を決定し、数値評価を遅延させる構造セマンティクスを用いることで、抽象解釈器を特化させるScepterを提案しています。これにより、連続する操作の計算を統合し、実行可能なテンソルプログラムを生成します。",
      "enables": "既存手法と比較して、最大153倍の規模のニューロンを持つネットワークを処理でき、ResNet50やVGG-16でのDeepPoly解析を完遂しました。GPU上での幾何平均速度向上は11.9倍から44.4倍に達し、ピークメモリも平均2.6倍削減されます。",
      "why_it_matters": "これまで計算コストの高さから小規模モデルに限定されていた厳密な安全性・特性検証を、大規模な実用モデルに適用可能にします。",
      "tags": [
        "形式手法",
        "DNN検証",
        "抽象解釈"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34657",
      "title": "Counting Beyond Frames: Codec Motion Tells Frozen Diffusion VLMs How Many",
      "url": "https://arxiv.org/abs/2611.34657",
      "pdf": "https://arxiv.org/pdf/2611.34657",
      "authors": [
        "Zhuoqin Li",
        "Jiayu Ding",
        "Ge Li"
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
        "cap",
        "sota"
      ],
      "star_quote": "We are the first to show that this motion provides direct evidence for the count: a candidate count is a testable motion hypothesis",
      "signals": [],
      "headline": "ビデオコーデックの動き情報を活用しVLMの計数能力を劇的に向上させるCoDiCount",
      "what": "ビデオコーデックが記録しているブロック置換（動きベクトル）を直接的な証拠として利用し、計数タスクを解決する学習不要のフレームワークです。拡散ベースのVision-Language Model（dVLM）のデノイジング過程において、計数メッセージを用いて確率を再重み付けします。",
      "enables": "7Bのモデルでありながら、MotionBenchにおいてGPT-5.1やGemini-2.5-Proを凌駕し、TOMATOベンチマークでGPT-4oを上回る精度を達成しました。",
      "why_it_matters": "VLMが苦手とする「動的な事象の計数」に対し、追加学習なしで、既存の圧縮ビデオデータが持つ情報を活用する効率的なアプローチを提示しています。",
      "tags": [
        "VLM",
        "ビデオ理解",
        "ゼロショット学習"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33236",
      "title": "KiRA: Kronecker Input-Gated Rank Adaptation for Parameter-Efficient Fine-Tuning of Pretrained Models",
      "url": "https://arxiv.org/abs/2611.33236",
      "pdf": "https://arxiv.org/pdf/2611.33236",
      "authors": [
        "Akil Ahmad Taki",
        "Shaikh Anowarul Fattah"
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
      "star_quote": "the update $\\Delta W$ is the Kronecker product of a frozen random $p\\times p$ matrix $A$ and a trainable factor $M(x)$, which overcomes the rank ceiling",
      "signals": [],
      "headline": "Kronecker積を用いた低ランク制約を超越する高効率パラメータ微調整手法KiRA",
      "what": "学習済みモデルの微調整において、低ランク行列の積の代わりに、固定されたランダム行列と学習可能な因子のKronecker積を用いる手法です。入力ゲートg(x)により、入力サンプルごとに適応的なランク調整を動的に行います。",
      "enables": "LoRAと比較して学習パラメータ数を8.7〜9.7倍削減しながら、6つの医療画像・言語ベンチマークで最高スコアを達成しました。",
      "why_it_matters": "従来のPEFT手法における「低ランクの天井」を打破し、タスクごとに最適な表現能力を少ないパラメータで提供できるため、エッジデバイス等での効率的な展開に寄与します。",
      "tags": [
        "PEFT",
        "LoRA",
        "微調整"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33716",
      "title": "Flipping the Coins: Training Physical Simulators through Hard Switches",
      "url": "https://arxiv.org/abs/2611.33716",
      "pdf": "https://arxiv.org/pdf/2611.33716",
      "authors": [
        "Tianrun Gao",
        "Ruiqi Feng",
        "Haomin Wen",
        "Tailin Wu",
        "Liangqiong Qu",
        "Xiaomeng Huang"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "47 pages (13 main + appendix), 4 figures, 15 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we introduce EventFlip, which flips a near-threshold switch from a stored state, replays the original solver, and measures the loss difference",
      "signals": [],
      "headline": "ハードスイッチを含む物理シミュレータの偏りのない勾配学習を実現するEventFlip",
      "what": "物理エンジンの不連続な挙動（ハードスイッチ）に対し、スイッチの切り替え前後での差分を測定し、連続的なパス勾配とジャンプ項を組み合わせた不偏勾配推定量を提供します。閾値に微小なガウスノイズを加え、確率的な二値決定としてモデル化します。",
      "enables": "電力網の連鎖解裂や爆轟波のシミュレーションにおいて、最強のベースラインと比較して誤差を1.4〜1.5倍削減し、すべてのタスクで最小エラーを記録しました。",
      "why_it_matters": "物理法則に基づくハイブリッドシミュレータの学習において、自動微分が扱えなかった不連続な事象の最適化を正確に行えるようになります。",
      "tags": [
        "物理シミュレーション",
        "自動微分",
        "強化学習"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34756",
      "title": "Collect for Coverage, Replay with Evidence: Adaptive and Efficient On-Policy Distillation for Long-Horizon Agents",
      "url": "https://arxiv.org/abs/2611.34756",
      "pdf": "https://arxiv.org/pdf/2611.34756",
      "authors": [
        "Haowen Hou",
        "Gen Li",
        "Ruilin Li",
        "Yicheng Liu",
        "Zhen Huang",
        "Shuai Dong"
      ],
      "categories": [
        "cs.CL",
        "cs.AI",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages",
      "hf_upvotes": 2,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "On SWE-bench Verified, it raises task success to 59.5%",
      "signals": [],
      "headline": "証拠に基づくリプレイと学生主導の収集による長期間エージェントの効率的・適応的な方策蒸留",
      "what": "長期間（Long-horizon）タスクにおいて、現在の学生モデルから生成した履歴に教師モデルが補完を行う「学生シード型収集」と、実行結果の証拠に基づいて重要なターンを選択する「後知恵リプレイ割り当て」を組み合わせたCARE-OPDを提案しています。",
      "enables": "SWE-bench Verifiedにおいて、タスク成功率を59.5%まで高めつつ、従来のオンライン方策蒸留と比較して学習時間を45%、環境アクション数を44%削減しました。",
      "why_it_matters": "ソフトウェアエンジニアリング等の複雑なタスクにおいて、高コストな環境インタラクションを最小限に抑えつつ、効率的にエージェントを強化できます。",
      "tags": [
        "LLMエージェント",
        "方策蒸留",
        "強化学習"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34776",
      "title": "DFly2: Turbocharging Long-Context Speculative Decoding by Sharing the Target's Sparsity",
      "url": "https://arxiv.org/abs/2611.34776",
      "pdf": "https://arxiv.org/pdf/2611.34776",
      "authors": [
        "Hong Liu",
        "Rui Cen",
        "Junhan Shi",
        "Lin Niu",
        "Runzhi Fan",
        "Zhaojing Zhou"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "20 pages, 8 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Its throughput is 62% and 81% higher on two 64K sets.",
      "signals": [],
      "headline": "ターゲットモデルのスパース構造を共有しロングコンテキスト推論を高速化するDFly2",
      "what": "ターゲットモデル（DeepSeek-V4等）が持つスパースアテンションのKVキャッシュと選択されたインデックスをドラフトモデルがそのまま共有する、スペック解析デコーディング手法です。ドラフトモデル独自のキャッシュ保持やスコアリングパスを不要にします。",
      "enables": "ロングコンテキストやエージェント関連のワークロードにおいて、既存手法に対し受容率を10.0%〜31.5%向上させ、DS-V4.1-Flashでのスループットを最大81%改善しました。",
      "why_it_matters": "スパースな大規模モデルにおけるメモリ帯域と計算のボトルネックを解消し、長大なコンテキストでのリアルタイム推論を現実的なものにします。",
      "tags": [
        "推論加速",
        "スパースアテンション",
        "スペック解析デコーディング"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34903",
      "title": "ProbFaS: Probabilistic Video Frame Selection for MLLMs via Multi-Fidelity Calibration",
      "url": "https://arxiv.org/abs/2611.34903",
      "pdf": "https://arxiv.org/pdf/2611.34903",
      "authors": [
        "Tianru Zhang",
        "Mayank Nautiyal",
        "Hugo Eidmann",
        "Prashant Singh",
        "Ekta Vats"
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
        "sota"
      ],
      "star_quote": "ProbFaS is the most accurate among fourteen state-of-the-art training-free selectors",
      "signals": [],
      "headline": "マルチフィデリティ・ガウス過程による長尺動画の重要なフレームを特定するProbFaS",
      "what": "低コストだがバイアスのある画像・テキスト整合性（ITA）スコアと、高コストだが正確なMLLMの判断をコ・クリギング（多忠実度ガウス過程）で統合し、最適なフレームを選択する確率的パイプラインです。MLLMの内部的なYes/No判断を校正信号として利用します。",
      "enables": "Video-MME等の主要ベンチマークにおいて、32フレームの選択で既存の128フレーム選択や768フレームの均等サンプリングを上回る精度を達成しました。",
      "why_it_matters": "計算リソースが限られるMLLMにおいて、情報を損失することなく入力トークン数を劇的に削減できるため、長尺動画理解の実用性が高まります。",
      "tags": [
        "MLLM",
        "ビデオ理解",
        "フレーム選択"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33805",
      "title": "SpiderSkel: Sub-Pixel Multi-Tangent 2D Skeletonization from Inscribed-Disc Geometry",
      "url": "https://arxiv.org/abs/2611.33805",
      "pdf": "https://arxiv.org/pdf/2611.33805",
      "authors": [
        "Zhexian Zhou",
        "Lian Ren",
        "Xiao Feng",
        "Sebastian Scherer"
      ],
      "categories": [
        "eess.IV",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 4 figures, 5 tables, plus 6 pages of supplementary material. Submitted to IEEE Transactions on Image Processing",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "every variant is Pareto-optimal with respect to all twenty-two baselines",
      "signals": [],
      "headline": "内接円幾何に基づき位相と再構成精度を保証するサブピクセル2Dスケルトン化手法SpiderSkel",
      "what": "バイナリ形状をコンパクトな内側表現（スケルトン）に変換する手法で、正確なユークリッド距離変換と内接円の接点配置を利用してサブピクセル位置を特定します。成分や穴のトポロジー維持を理論的に保証し、接続性を確保したまま削減を行います。",
      "enables": "11,000枚以上の画像ベンチマークにおいて、22の既存手法を上回る再構成精度（Dice係数）と削減率を達成しました。また、エディット後の再計算を平均15.4〜18.1msで完了する高速性を持ちます。",
      "why_it_matters": "医療画像やインフラ診断における微細な形状解析において、解像度の損失なしに数学的に正しい構造抽出が可能になります。",
      "tags": [
        "画像処理",
        "スケルトン化",
        "サブピクセル解析"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33812",
      "title": "KnitNet: Learning to Search at Inference Time for Exact RNA Inverse Design",
      "url": "https://arxiv.org/abs/2611.33812",
      "pdf": "https://arxiv.org/pdf/2611.33812",
      "authors": [
        "Antonia Panescu",
        "Xin Wang",
        "Haoran Xu",
        "Qingyu Chen",
        "Carlos Oliver",
        "Rex Ying"
      ],
      "categories": [
        "q-bio.BM",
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
        "cap"
      ],
      "star_quote": "KnitNet is the first method to achieve exact computational matches for all complex, pseudoknotted structures.",
      "signals": [],
      "headline": "フィードバック学習による検索で正確なRNA逆設計を実現するKnitNet",
      "what": "特定の構造に折り畳まれるRNA塩基配列を探索する際、検証器（Verifier）からのフィードバックを用いてシーケンスを洗練させる推論時スケーリングフレームワークです。ミスマッチした構造から塩基間の依存関係を推論し、修正戦略を動的に適応させます。",
      "enables": "5つの主要ベンチマークにおいて、従来のサンプリング手法より70%少ない時間で解の発見率を平均21ポイント向上させ、OpenKnot57の複雑な疑似ノット構造すべてで正確な一致を達成しました。",
      "why_it_matters": "学習済み生成モデルの限界を超え、推論時の計算量を増やすことでより困難なRNA設計問題を解決する「推論時スケーリング」の有効性を示しています。",
      "tags": [
        "バイオインフォマティクス",
        "RNA設計",
        "推論時スケーリング"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34277",
      "title": "Beat This! Live - Online Beat and Downbeat Tracking by Predicting the Future",
      "url": "https://arxiv.org/abs/2611.34277",
      "pdf": "https://arxiv.org/pdf/2611.34277",
      "authors": [
        "B\\'ank Juh\\'asz",
        "Gerhard Widmer",
        "Jan Schl\\\"uter"
      ],
      "categories": [
        "cs.SD",
        "cs.LG",
        "eess.AS"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at the 27th International Society for Music Information Retrieval Conference (ISMIR), 2026",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "F1-score improves from 80.6 to 86.7 for beats and 56.5 to 74.1 for downbeats",
      "signals": [],
      "headline": "未来予測により低遅延かつ高精度なリアルタイムビート追跡を実現するBeat This! Live",
      "what": "最新のオフラインビート追跡モデルをリアルタイム・ストリーミング向けに因果（Causal）化したモデルです。時間的にシフトさせたラベルを用いて学習することで、現在のフレームよりわずかに先の予測を行い、レイテンシ削減とピーク検出の精度向上を両立させています。",
      "enables": "GTZANデータセットにおいて、既存のSOTAであるBeatNet+と比較し、ビートのF1スコアを80.6から86.7へ、ダウンビートを56.5から74.1へと大幅に向上させました。",
      "why_it_matters": "音楽のライブ演奏やDJプレイ等のリアルタイム性が要求される現場において、プロレベルの精度でビート同期を可能にします。",
      "tags": [
        "オーディオ処理",
        "ビート追跡",
        "リアルタイム"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34280",
      "title": "Escapingthe instruction blackhole of vision-language-action policies via optimal-transport wormholes",
      "url": "https://arxiv.org/abs/2611.34280",
      "pdf": "https://arxiv.org/pdf/2611.34280",
      "authors": [
        "Xuetao Li",
        "Chen Liu",
        "Jing Wu",
        "Sheng Liu",
        "Miao Li"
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
        "cap",
        "new"
      ],
      "star_quote": "We propose Wormhole, a training-free plug-in that relocates the robot instead of re-instructing it: optimal transport selects an approach-phase state of the new task",
      "signals": [],
      "headline": "指示変更への追従不能問題を「ワームホール」転送で解決するロボット制御手法Wormhole",
      "what": "VLA（視覚・言語・行動）ポリシーが一度特定のタスクを開始すると新しい指示を無視する現象（指示ブラックホール）を解決するため、ロボットの状態を新タスクの開始フェーズに最適な輸送（Optimal Transport）を用いて再配置する、学習不要のプラグインです。",
      "enables": "LIBEROベンチマークにおいて、タスク実行中の指示変更による成功率を1.2%以下から93.1%へと劇的に改善しました。",
      "why_it_matters": "人間との協調において不可欠な「途中で指示を変える」という柔軟性を、ポリシーの再学習なしで既存のロボット制御系に付与できます。",
      "tags": [
        "ロボティクス",
        "VLA",
        "最適輸送"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.33985",
      "title": "MolGPAO: Molecular Generative Pre-trained Autoregressive Octree with Speculative Decoding and Sub-Millisecond Seam Healing for 3D Molecules",
      "url": "https://arxiv.org/abs/2611.33985",
      "pdf": "https://arxiv.org/pdf/2611.33985",
      "authors": [
        "Shangqian Chen",
        "Guojiang Zhao",
        "Zheng Cheng",
        "Jiankun Wang",
        "Hongshuai Wang",
        "Zhifeng Gao"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "q-bio.BM"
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
      "star_quote": "MolGPAO lifts drug-scale valid-connected yield 6.78x (12.7% to 86.2%, 99.83% atom stability), runs 7.3x faster (or 1.65x faster at 2.0x yield) than 100-step FlowMol",
      "signals": [],
      "headline": "3D分子生成における原子安定性と推論速度を両立する自己回帰型八分木モデルMolGPAO",
      "what": "3D八分木（Octree）を用いた自己回帰生成に、スペック解析デコーディングとMortonシームの修復技術を導入したアーキテクチャです。共有の批判モデル（Critic）とSE(3)不変なリファイナーを統合し、幾何学的平衡と原子価の安定性を確保します。",
      "enables": "GEOM-Drugs等のデータセットで、有効な結合を持つ分子の生成率を6.78倍（12.7%から86.2%へ）向上させ、FlowMolに対し7.3倍の高速化を達成しました。",
      "why_it_matters": "拡散モデルやフローモデルといった計算負荷の高い手法に代わり、大規模な創薬ターゲット分子を高速かつ正確に生成する実用的な手段を提供します。",
      "tags": [
        "分子生成",
        "3D構造",
        "創薬AI"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34092",
      "title": "Improving Tail-Augmented Speculative Drafting with Hidden State Mixing and Gradient Detach",
      "url": "https://arxiv.org/abs/2611.34092",
      "pdf": "https://arxiv.org/pdf/2611.34092",
      "authors": [
        "Yaniv Galron",
        "Rabeeh Karimi Mahabadi",
        "Maor Ashkenazi",
        "Roger Waleffe",
        "Talor Abramovich",
        "Tiyasa Mitra"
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
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "Hidden State Mixing (HSM) samples among backbone and MTP hidden states aligned to the same prediction target, exposing the drafter to mixtures of states",
      "signals": [],
      "headline": "隠れ状態の混合と勾配切断によりスペック解析デコーディングの受容率を向上させる学習手法",
      "what": "マルチトークン予測（MTP）モジュールの学習において、バックボーンとMTPの隠れ状態をサンプリングして混合するHidden State Mixing（HSM）と、特定のパスの勾配を遮断するHidden State Gradient Detach（HSGD）を提案しています。推論コストを増やさずに、学習と推論の不一致を解消します。",
      "enables": "Qwen3やDeepSeek-V4-Pro等において、平均受容長を最大52.2%改善し、既存のEAGLE-3と比較して学習時のピークメモリを48%削減しました。",
      "why_it_matters": "LLMの推論加速に不可欠なスペック解析デコーディングの効率を、追加のハードウェアリソースなしで向上させることができます。",
      "tags": [
        "推論加速",
        "スペック解析デコーディング",
        "LLM"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34912",
      "title": "LiveVAE: Causal Window Attention Makes Efficient Streaming Video VAE",
      "url": "https://arxiv.org/abs/2611.34912",
      "pdf": "https://arxiv.org/pdf/2611.34912",
      "authors": [
        "Jiachen An",
        "Sijie Zhao",
        "Le Li",
        "Hongyu Liu",
        "Zhiyuan Li",
        "Tianyu Yang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://livevae.github.io/ Code: https://github.com/MeiGen-AI/LiveVAE",
      "hf_upvotes": 3,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "LiveVAE achieves 5.2-6.2x faster encoding and 3.0-3.3x faster decoding",
      "signals": [],
      "headline": "因果ウィンドウアテンションによりストリーミング対応の高速ビデオVAEを実現するLiveVAE",
      "what": "ビデオVAEの符号化・復号化において、局所的な時空間近傍のみに依存する因果ウィンドウアテンションを採用したアーキテクチャです。事前学習済みVAEの潜在空間を維持するための蒸留と微調整を経て、ドロップインで置き換え可能なモジュールとして構築されます。",
      "enables": "公式のVAEと比較して、符号化で5.2〜6.2倍、復号化で3.0〜3.3倍の高速化を達成し、専用インフラとの組み合わせで最大13.4倍の高速化を実現しました。",
      "why_it_matters": "ビデオ生成・編集パイプラインにおける主要な遅延要因であったVAEを、メモリ効率の高いストリーミング処理可能にすることで、インタラクティブな用途への道を拓きます。",
      "tags": [
        "VAE",
        "ビデオ生成",
        "ストリーミング"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34183",
      "title": "Lightweight Reasoning Transfer via Chain-of-Thought Vector Projection",
      "url": "https://arxiv.org/abs/2611.34183",
      "pdf": "https://arxiv.org/pdf/2611.34183",
      "authors": [
        "Yulin Qi",
        "Shuo Xu",
        "Shuxia Lin",
        "Qingjian Ni",
        "Xu Yang",
        "Xin Geng"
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
      "star_quote": "We study projected cross-model Chain-of-Thought (CoT) Vector transfer, a two-stage approach that keeps both models frozen.",
      "signals": [],
      "headline": "軽量な線形プロジェクタによる大規模モデルから小規模モデルへの思考連鎖（CoT）能力の転送",
      "what": "教師モデルから抽出したCoTベクトル（推論タスクの特性を捉えたベクトル）を、線形プロジェクタを介して凍結された学生モデルの残差空間に注入する手法です。学生モデルの学習には教師の出力や中間トレースを必要とせず、少量の最終回答ラベルのみを使用します。",
      "enables": "GSM8KやMATHベンチマークにおいて、学生モデルの精度を10.37〜21.98ポイント向上させ、コード生成においてもQwen2.5-7Bの性能を有意に引き上げました。",
      "why_it_matters": "モデルを凍結したまま、極めて軽量な適応レイヤーを追加するだけで、小規模モデルに高度な推論能力を付与できる実用的な手段となります。",
      "tags": [
        "LLM",
        "知識蒸留",
        "思考連鎖"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34777",
      "title": "When Every Rollout Fails: Splicing Learner-Conditioned Options into Long-Horizon Agent RL",
      "url": "https://arxiv.org/abs/2611.34777",
      "pdf": "https://arxiv.org/pdf/2611.34777",
      "authors": [
        "Haowen Hou",
        "Yicheng Liu",
        "Zhen Huang",
        "Jiaqi Wang"
      ],
      "categories": [
        "cs.LG",
        "cs.AI",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "16 pages",
      "hf_upvotes": 2,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We introduce SPLICE, which constructs local training targets from failed current-policy trajectories online.",
      "signals": [],
      "headline": "報酬ゼロの失敗軌道から学習ターゲットを合成する長期間エージェント強化手法SPLICE",
      "what": "すべてのサンプリング結果が失敗（報酬ゼロ）となる困難なタスクにおいて、失敗した軌道から適切なスライスポイントを選び、プロポーザルモデルを用いて部分的な解（オプション）を合成・注入する手法です。その後の成功確率を推定し、価値の高い遷移を学習ターゲットとして利用します。",
      "enables": "SWE-bench VerifiedやDeep Researchタスクにおいて、標準的なGRPO手法を2.8〜9.8ポイント上回り、元々失敗していた課題のクリア率を10.8ポイント向上させました。",
      "why_it_matters": "報酬が極めて疎な長期間タスクにおいて、外部の完全な正解データに頼りすぎることなく、自己改善ループを回すことが可能になります。",
      "tags": [
        "強化学習",
        "LLMエージェント",
        "自己改善"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34849",
      "title": "Real2SimLab: A Unified Platform for Real-to-Simulation Transfer",
      "url": "https://arxiv.org/abs/2611.34849",
      "pdf": "https://arxiv.org/pdf/2611.34849",
      "authors": [
        "Yongchang Zhang",
        "Jie Huang",
        "Yunhe Ni",
        "Ningyu Zhou",
        "Guangyu Zhao",
        "Ruixun Liu"
      ],
      "categories": [
        "cs.RO",
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://real2simhub.github.io/",
      "hf_upvotes": 107,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲107"
      ],
      "headline": "現実世界の映像からシミュレーションを構築するReal-to-Sim研究の統合プラットフォーム",
      "what": "ビデオ録画からシミュレーションプログラムを生成するエージェントを評価・学習するための統一プラットフォームです。異なるベンチマーク間の入出力とスコアリングを統合し、データ汚染を排除した学習データ生成パイプラインを提供します。",
      "enables": "現在47のコーディングエージェントと6つのベンチマークをサポートし、300本近い論文をまとめたリサーチマップも提供しています。",
      "why_it_matters": "バラバラだったReal-to-Sim評価指標を共通化することで、ロボティクスやデジタルツイン分野の開発効率を向上させます。",
      "tags": [
        "ロボティクス",
        "シミュレーション",
        "ベンチマーク"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34575",
      "title": "Sage-Med: Scaling Medical Multimodal Intelligence",
      "url": "https://arxiv.org/abs/2611.34575",
      "pdf": "https://arxiv.org/pdf/2611.34575",
      "authors": [
        "Med Team",
        "Ming Hu",
        "Cheng Tang",
        "Wei Li",
        "Rongbin Li",
        "Feilong Tang"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "101 pages",
      "hf_upvotes": 89,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲89"
      ],
      "headline": "322M件の記録と段階的学習による医療用マルチモーダルLLM、Sage-Med",
      "what": "3億件を超える医療データを用いた事前学習、段階的な教師あり微調整、適応的強化学習を組み合わせた35Bパラメータ（3Bアクティブ）の混合専門家（MoE）モデルです。視覚的知覚と医療言語能力を同時にスケールさせるカリキュラムを導入しています。",
      "enables": "31の公開ベンチマークで平均58.26%を記録し、既存のSOTAであるHulu-Med-235BやIntern-S2-Previewを上回り、GPT-6.2-Sol等のプロプライエタリモデルに迫る性能を示しました。",
      "why_it_matters": "医療分野におけるMLLMのスケーリング則を検証し、臨床ワークフローや複雑な診断推論に向けた具体的な学習レシピとベンチマークを提示しています。",
      "tags": [
        "医療AI",
        "MLLM",
        "スケーリング則"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34923",
      "title": "Mixture-of-Loops Transformer",
      "url": "https://arxiv.org/abs/2611.34923",
      "pdf": "https://arxiv.org/pdf/2611.34923",
      "authors": [
        "Lianghui Zhu",
        "Shijie Wang",
        "Xinggang Wang",
        "Jinze Bai",
        "Bo Wang",
        "Xiang Bai"
      ],
      "categories": [
        "cs.LG",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Code is available at https://github.com/hustvl/MoLT",
      "hf_upvotes": 66,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲66"
      ],
      "headline": "層の再利用とメモリ機構により効率と表現力を両立するMixture-of-Loops Transformer",
      "what": "トランスフォーマーの層をループ（再利用）させるアーキテクチャに、層間やループ間でKVキャッシュを選択的に記憶・再利用するMoLA（Mixture-of-Loops Attention）を導入したモデルです。効率重視のMoLT-KVと表現力重視のMoLT-Rの2つのバリエーションがあります。",
      "enables": "400Bトークンの事前学習において、OLMo3に対し700Mモデルで1.7倍のトークン効率を達成し、3B MoEモデルでも10のドメインでPerplexityと精度を改善しました。",
      "why_it_matters": "モデルサイズを抑えつつ、深層モデルに匹敵する表現力を獲得できるため、推論効率と精度のトレードオフを改善する新しい設計指針となります。",
      "tags": [
        "アーキテクチャ",
        "Transformer",
        "効率化"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34237",
      "title": "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation",
      "url": "https://arxiv.org/abs/2611.34237",
      "pdf": "https://arxiv.org/pdf/2611.34237",
      "authors": [
        "Xuanyu Zheng",
        "Luoyuan Zhang",
        "Yancheng Long",
        "Haoyang Xu",
        "Muxi Diao",
        "Yuzhe Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 55,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲55"
      ],
      "headline": "コード生成によるビデオ制作の「見えないミス」を感知・修正するVibeVideoAgent",
      "what": "プログラム実行によるビデオ生成において、レンダリングされた中間ドラフトのマルチモーダルな検証をループに組み込むフレームワークです。同期のずれや視覚的な重なりなどのランタイムエラーにならない問題を、軽量な知覚プロトコルを通じてコード修正に反映させます。",
      "enables": "Claude 5.5 OpusやGPT-6 Astraを用いた実験で、特に音画同期（+0.56ポイント）を含むAV品質スコアを大幅に改善しました。",
      "why_it_matters": "コード駆動型ビデオ生成における、視覚的なフィードバックの欠如という課題を解決し、より精緻な編集と高品質なビデオ制作を自動化します。",
      "tags": [
        "ビデオ生成",
        "LLMエージェント",
        "マルチモーダル"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34051",
      "title": "Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability",
      "url": "https://arxiv.org/abs/2611.34051",
      "pdf": "https://arxiv.org/pdf/2611.34051",
      "authors": [
        "Xichong Zhang",
        "Xixuan Hao",
        "Zhichen Liu",
        "Le Zhou",
        "Zeyu Zhang",
        "Boyu Chen"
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
      "hf_upvotes": 47,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲47"
      ],
      "headline": "対称的な消去機構により再帰状態の不安定性を解消したStable Gated DeltaNet-2",
      "what": "線形アテンションベースのモデルGDN-2における、ロングコンテキスト学習時の不安定性を理論的に解析し修正したモデルです。書き換え操作における非正規な演算子が引き起こす指数的増大を防ぐため、対称的な消去（Symmetric Erasure）と減衰調整された残差書き込みを採用しました。",
      "enables": "1.6Bパラメータモデルにおいて、安定した学習を維持しつつ、128KコンテキストのRULERスコアをGDN-2から6.80ポイント向上させ、9つの下流タスクの精度も改善しました。",
      "why_it_matters": "RNN的な線形複雑度を持つモデルを大規模かつ長コンテキストで安定して学習させるための理論的基盤と実用的実装を提供します。",
      "tags": [
        "線形アテンション",
        "RNN",
        "ロングコンテキスト"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    },
    {
      "id": "2611.34941",
      "title": "Improving and Expanding Video Editing Capabilities Without Videos",
      "url": "https://arxiv.org/abs/2611.34941",
      "pdf": "https://arxiv.org/pdf/2611.34941",
      "authors": [
        "Ji Xie",
        "Yanhao Jia",
        "Xiangpeng Yang",
        "Martin Q. Ma",
        "Sihan Xu",
        "Erik Cambria"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 44,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲44"
      ],
      "headline": "画像編集モデルの能力を動画なしでビデオ編集に転送するI2VT手法",
      "what": "画像編集モデルの高度な編集能力を、ペア動画データなしでビデオ編集モデルに転送するImage-to-Video Transfer (I2VT)を提案しています。ビデオモデルに1フレームの動画として画像を編集させ、その際のデノイジングを画像モデルでガイドすることで学習を行います。",
      "enables": "アクション変更や表情変更、照明変更などの新しいタスクにおいて、時間的な整合性を保ちながら既存のビデオ編集モデルの能力を拡張し、OpenVE++ベンチマークでSOTAを達成しました。",
      "why_it_matters": "収集が極めて困難な「編集前後のペア動画」を必要とせず、豊富な画像編集データのみから高度なビデオ編集機能を構築できるため、制作現場のニーズに迅速に対応可能です。",
      "tags": [
        "画像編集",
        "ビデオ編集",
        "知識転送"
      ],
      "fetched_at": "2026-11-27T12:59:01.344915+09:00"
    }
  ],
  "hf": [
    {
      "id": "2611.29897",
      "title": "Motion Mamba 2.0: Autoregressive Diffusion Mamba for Long-Horizon Humanoid Control",
      "abstract": "Long-horizon, real-time controllable motion generation is essential for interactive animation and humanoid robotics, where an agent must respond to changing instructions and spatial goals while moving. Existing autoregressive diffusion methods generate motion incrementally, but bounded attention caches limit access to distant history, while repeated denoising introduces substantial inference overhead. We present Motion Mamba 2.0, a Mamba-based root-body diffusion architecture that integrates local attention, resumable recurrent states, and persistent content memory (PCM) for long-horizon controllable motion generation. PCM transforms compressed motion history from Mamba recurrent states, together with state changes and text-conditioned features, into dynamically updated content slots accessible to local attention. To enable efficient inference, we further develop an execution scheme tailored to this architecture, combining CUDA Graph replay, fused kernels, and execution-flow simplification while preserving the canonical history update. Evaluations on retargeted HiPHI demonstrate accurate terminal control over rollouts of up to 39.52 s, while short-horizon comparisons on BONES Seed and retargeted HumanML3D show that the model also retains strong spatial control and text-motion matching. On an RTX 4090, the optimized execution reduces median complete-window latency from 1685.35 to 276.14 ms, achieving a median paired speedup of 6.138times while preserving identical outputs and committed states in the tested rollouts. Moreover, we conduct extensive real-world evaluation on the Unitree G1, demonstrating sequential text-guided action composition, expressive motion, and interactive locomotion through keyboard and mouse control.",
      "upvotes": 229,
      "github_stars": 46,
      "github_repo": "https://github.com/AIGeeksGroup/MotionMamba2.0",
      "project_page": "https://aigeeksgroup.github.io/MotionMamba2.0/",
      "comments": 3,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2611.29897",
      "arxiv_url": "https://arxiv.org/abs/2611.29897",
      "title_ja": "Motion Mamba 2.0: ヒューマノイド制御のための自己回帰拡散Mamba",
      "summary_ja": "Mamba基盤のアーキテクチャにより、リアルタイムで長時間の制御可能な人型動作生成を実現。"
    },
    {
      "id": "2611.34051",
      "title": "Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability",
      "abstract": "Linear attention offers an efficient solution for long-sequence modeling via linear complexity and fixed-size recurrent states. Gated DeltaNet-2 (GDN-2) introduces independent channel-wise control over erasure and writing, enhancing state-update expressiveness and in-context retrieval, yet it suffers from training failures during long-context training. We trace these failures to the asymmetry between reading and modification directions during erasure, which yields non-normal erase operators whose directional gains accumulate across tokens, triggering exponential state growth even without new writes. To resolve this, we propose , employing symmetric erasure to ensure non-expansive state propagation and decay-regulated residual writing to preserve writing flexibility. Theoretically, we establish an O(T) upper bound on recurrent state growth while retaining chunkwise parallel computation. Experiments on ~1.6B parameter models show that achieves stable training alongside improved long-context retrieval. Compared to GDN-2, it boosts the 128K average RULER score by 6.80 points in the recurrent setting and average accuracy across nine downstream tasks by 0.62 points in the hybrid setting.",
      "upvotes": 135,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 4,
      "org": "MemTensor",
      "url": "https://huggingface.co/papers/2611.34051",
      "arxiv_url": "https://arxiv.org/abs/2611.34051",
      "title_ja": "Stable Gated DeltaNet-2: 再帰状態の不安定性の理解と緩和",
      "summary_ja": "対称的な消去操作を導入し、長文脈学習時の指数関数的な状態増幅を防ぐ改良型線形アテンション。"
    },
    {
      "id": "2611.34232",
      "title": "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms",
      "abstract": "Computer-using agents are increasingly expected to complete realistic user goals rather than isolated GUI actions. However, existing benchmarks typically isolate web, mobile, or desktop environments, leaving it unclear whether a single generalist agent can execute long-horizon workflows that span multiple operating systems and persistent application states. We introduce OS-Omni, a live cross-platform benchmark and execution environment for evaluating computer-using agents across Windows, Ubuntu, macOS, iOS, Android, and Web environments. OS-Omni is released in versioned waves of 300 tasks each; this paper focuses on the first release, v1, which contains 48 tasks per platform and 12 cross-platform workflows that pair a desktop with an Android phone. OS-Omni provides reproducible initialization, platform-specific adapters, trajectory logging, and executable final-state evaluators, and includes controlled service-backed applications for workflows involving account, cart, budget, calendar, message, and other persistent state. Human studies show that OS-Omni tasks require 67.54 interaction steps, substantially exceeding OSWorld references of 15.0 steps. On v1, the strongest evaluated agent, Claude Opus 5.5, reaches 68.5% average success, trailing the 77.3% human reference by 8.8 points; the gap is uneven across platforms, with frontier models exceeding humans on Linux but trailing them by more than 25 points on iOS and macOS. These results indicate that current agents remain far from platform-robust, long-horizon computer use, especially when success requires sustained state tracking and durable final-state changes.",
      "upvotes": 114,
      "github_stars": 108,
      "github_repo": "https://github.com/OS-Copilot/OS-Omni",
      "project_page": "https://os-copilot.github.io/OS-Omni-Home/",
      "comments": 4,
      "org": "Touchstone AI",
      "url": "https://huggingface.co/papers/2611.34232",
      "arxiv_url": "https://arxiv.org/abs/2611.34232",
      "title_ja": "OS-Omni: 複数プラットフォームにわたる長時間のワークフローにおける汎用エージェントの評価",
      "summary_ja": "WindowsやAndroid等の主要OSを横断して実行される複雑なタスクを評価するベンチマーク。"
    },
    {
      "id": "2611.31201",
      "title": "Embo-Harness: Towards Understanding Frontier-Model-as-Policy Harness",
      "abstract": "Frontier multimodal models exhibit extraordinary generalization in generating robot actions from observations and instructions, enabling a new paradigm in which they serve directly as policies within closed-loop robotic harnesses. However, the design principles of such harnesses, and the capabilities underlying their strong performance, remain unclear. We present Embo-Harness, a framework for systematically studying frontier-model-as-policy harnesses. We investigate four components of the robotic agentic loop, namely, prompting, planning, action execution, and tool use, and distill six empirical findings into a practical recipe. This recipe prioritizes interfaces that exploit the model's native visual reasoning and tool-use capabilities over handcrafted plans, skills, or action priors, and identifies effective choices for action representation, chunking, reasoning effort, visual observations, short multi-action sequences, and policy refinement. On RoboLab-120, Embo-Harness achieves an 83.3\\% success rate, outperforming the strongest reported baseline by 26.2 percentage points. It also succeeds in 15 of 20 zero-shot trials across four real-world manipulation tasks. Beyond performance, controlled interventions indicate that the studied model depends more strongly on accurate spatial target estimation than on explicit low-level joint or trajectory generation. These results provide both a practical recipe for building strong frontier-model-as-policy harnesses and a clearer account of the capabilities that drive their performance.",
      "upvotes": 107,
      "github_stars": 76,
      "github_repo": "https://github.com/DravenALG/Embo-Harness",
      "project_page": "https://dravenalg.github.io/projects/Embo-Harness/",
      "comments": 2,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.31201",
      "arxiv_url": "https://arxiv.org/abs/2611.31201",
      "title_ja": "Embo-Harness: フロンティアモデルを用いたポリシーハーネスの理解に向けて",
      "summary_ja": "フロンティアモデルをロボットのポリシーとして活用するための設計指針と最適手法を体系化。"
    },
    {
      "id": "2611.30634",
      "title": "Rewirable Circuits in Transformers with Loom Attention",
      "abstract": "We propose loom attention, which allows a Transformer to dynamically rewire its circuits at every token by interweaving a head's vertical attention over the outputs of earlier heads (to obtain its query, key and value) with its horizontal attention over tokens. We instantiate vertical attention efficiently with normalized and gated linear attention over a per-token matrix memory, which stores the compressed head outputs and serves as a second residual stream. This yields LoomFormer, a dual-stream architecture that splits control and content between the vector and matrix streams. Across model sizes and training token budgets in language modeling and downstream tasks, LoomFormer matches Transformers trained with over 3x compute and recent residual-stream baselines (HC/mHC, MUDDFormer, AttnRes) trained with ~1.7-2.8x. For example, trained on the same 300B tokens with only 2% extra FLOPs, LoomPythia-2.8B achieves ~1.6x the average downstream gain of mHC-Pythia-2.8B over Pythia-2.8B, and matches (0-shot) or surpasses (5-shot) Pythia-12B. Code is available at https://github.com/Caiyun-AI/LoomFormer",
      "upvotes": 95,
      "github_stars": 23,
      "github_repo": "https://github.com/Caiyun-AI/LoomFormer",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2611.30634",
      "arxiv_url": "https://arxiv.org/abs/2611.30634",
      "title_ja": "Loom AttentionによるTransformerの再配線可能な回路",
      "summary_ja": "トークンごとに回路を動的に再構成する loom attention により、効率的な言語モデル学習を実現。"
    },
    {
      "id": "2611.27193",
      "title": "cmHC: Balancing Stream Mixing in Hyper-Connections via Geometric Contraction",
      "abstract": "Manifold-constrained Hyper-Connections (mHC) extends residual connections to multiple streams and stabilizes residual propagation by constraining stream-mixing residual matrices to the Birkhoff polytope, the set of doubly stochastic matrices. In this work, we investigate how to effectively mix residual streams within the Birkhoff polytope. We reveal a mixing trade-off: when under-mixed residual matrices stay close to the vertices of the Birkhoff polytope, hyper-connections will degenerate into a set of nearly independent streams; when over-mixed residual matrices are concentrated around the uniform barycenter of the polytope, streams will become less distinguishable from each other. We theoretically validate our findings by bounding the cumulative residual mixing, stream difference and gradient difference of mixing coefficients across layers. Motivated by these findings, we propose Contraction for Manifold-Constrained Hyper-Connections (cmHC), an exact doubly stochastic method which geometrically contracts the Birkhoff polytope toward its interior. This contraction mitigates under-mixing by forcing the residual matrices to explore deeper into the polytope, with a provable stream mixing bound and no new parameterization. Moreover, we apply a moderate contraction at the shallow layers to prevent over-mixing, enabling stable gradient propagation on extremely large-scale model pretraining. Extensive experiments across dense and mixture-of-experts models at various parameter scales demonstrate the effectiveness and scalability of cmHC. We also develop fused operators for cmHC on Ascend NPUs, reducing hyper-connection execution latency by up to 44.8%.",
      "upvotes": 94,
      "github_stars": 2,
      "github_repo": "https://github.com/Newiz430/cmHC",
      "project_page": "",
      "comments": 3,
      "org": "XingChen-AGI",
      "url": "https://huggingface.co/papers/2611.27193",
      "arxiv_url": "https://arxiv.org/abs/2611.27193",
      "title_ja": "cmHC: 幾何学的収縮によるハイパーコネクションのストリーム混合のバランス調整",
      "summary_ja": "多層レジデュアル接続における情報の混合具合を最適化し、モデルの表現力と収束性を向上させる。"
    },
    {
      "id": "2611.30989",
      "title": "WorldLeague: Benchmarking Physical Agency",
      "abstract": "AI systems can now operate Blender, follow instructions in complex video games, and manipulate objects with robot arms. What range of physical goals can today's AI systems achieve autonomously? Answering this question requires testing systems on tasks that demand different combinations of perception, memory, planning, and action. We introduce WorldLeague, a benchmark that compares AI systems on a common set of 60 simulated robot tasks by measuring progress toward each task's physical goal from the robot's trajectory. Robots explore scenes to gather evidence in WorldSeek, rearrange objects in WorldShape, and adapt to changes in WorldShift. Tying these goals to a single control interface limits which AI systems can be compared. In WorldLeague, vision-language models (VLMs) choose targets and motions, while vision-language-action models (VLAs) and world-action models (WAMs) use their native controls. For each of six capability dimensions, we measure how much progress a system makes toward its goals (Interactive Score) and how often it achieves them (physical success rate). Together, these measures form the system's Physical Agency Profile. Among 13 representative AI systems, Claude Fable 5.2 achieves 13 of the 60 goals and earns the highest mean Interactive Score (28.58/100). Fable leads in four dimensions, while GPT-6.1-Sol and GPT-6-Astra tie for first on rule-following tasks. Even when VLMs answer every final question correctly, they receive an Interactive Score of zero in 71.8\\% of those episodes. WorldLeague gives Embodied AI, Physical AI, and Agentic AI a shared basis for comparing what AI systems achieve autonomously, from partial progress toward a physical goal to full goal completion. Project Webpage: https://xyangzhou.github.io/WorldLeague",
      "upvotes": 86,
      "github_stars": 22,
      "github_repo": "https://github.com/xyangzhou/WorldLeague",
      "project_page": "https://xyangzhou.github.io/WorldLeague/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2611.30989",
      "arxiv_url": "https://arxiv.org/abs/2611.30989",
      "title_ja": "WorldLeague: 物理エージェンシーのベンチマーク",
      "summary_ja": "多様なシミュレーション環境での60のロボットタスクを通じ、AIの知覚、計画、行動を総合評価。"
    },
    {
      "id": "2611.34575",
      "title": "Sage-Med: Scaling Medical Multimodal Intelligence",
      "abstract": "Establishing effective scaling laws for medical multimodal large language models (MLLMs) remains a persistent and fundamental challenge. Our systematic evaluation shows that existing medical MLLMs tend to underperform frontier general-purpose MLLMs across a range of medical tasks, while scaling model size primarily improves text capabilities rather than multimodal perception, and enabling reasoning modes fails to close this visual gap. To investigate how medical multimodal intelligence scales in practice, we introduce Sage-Med-Preview, a 35B-parameter medical multimodal model with 3B activated parameters, built by combining stage-specific curation over 322.7 million candidate records with a progressive training curriculum spanning medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning. Across this curriculum, progressive supervised refinement and adaptive reinforcement learning yield consistent stage-wise gains, substantially advancing both specialized visual understanding and medical language capabilities. Evaluated against 77 competing models across 238 clinical tasks spanning 61 public and 13 private multi-center benchmarks in more than 40 modalities, Sage-Med-Preview achieves an average score of 58.26% on the 31 public multimodal benchmarks. It outperforms the state-of-the-art open-source medical model Hulu-Med-235B-A22B at 50.99% and the general scientific model Intern-S2-Preview at 52.24%, and approaches the advanced proprietary model GPT-6.2-Sol across multiple tasks such as comprehensive multimodal understanding, report generation, and visual grounding. Although substantial challenges remain in complex medical reasoning and multi-step clinical workflows, this report provides empirical evidence, actionable data and training recipes, and a rigorous benchmark toward scalable clinical multimodal intelligence.",
      "upvotes": 83,
      "github_stars": 29,
      "github_repo": "https://github.com/Sage-Med/Sage-Med-Preview",
      "project_page": "https://sage-med-preview.github.io/",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2611.34575",
      "arxiv_url": "https://arxiv.org/abs/2611.34575",
      "title_ja": "Sage-Med: 医療マルチモーダル知覚のスケーリング",
      "summary_ja": "350億パラメータのモデルを用い、医療データへの最適化で従来モデルの知覚能力の限界を打破。"
    },
    {
      "id": "2611.34923",
      "title": "Mixture-of-Loops Transformer",
      "abstract": "Looped Transformers boost expressivity by reusing shared layers across loops, yet at the cost of efficiency. Pushing their expressivity-efficiency frontier requires rethinking the core mechanism connecting adjacent loops: What should be passed as a Transformer loops? We introduce Mixture-of-Loops Transformer (MoLT), whose Mixture-of-Loops Attention (MoLA) uses keys and values (KV) as memory for selective reuse across depths and loops. Under loop residual, MoLT-R retains the residual stream and reads local KV across loops for expressivity. Under loop KV, MoLT-KV instead restarts from embeddings and reads current-loop local KV with preceding-loop memory KV at earlier positions for efficiency. MoLT-KV eliminates same-position cross-loop dependence and, paired with loop forcing for parallel training, unlocks single-traversal Mixture-of-Loops (MoL) decoding beyond the training loop horizon. To balance efficiency and quality, we introduce U-shaped MoLT (U-MoLT), which separates memory construction from prediction readout and skips unused decoder traversals without changing predictions. In 400B-token pretraining, U-MoLT outperforms OLMo3 across 700M/1.5B dense and 3B MoE models, achieving 1.7x validation cross-entropy (CE) token efficiency at 700M while improving 3B MoE 10-domain perplexity by 0.75 and 10-task accuracy by 2.1 percentage points. In 100B-token continued pretraining of Qwen3.5-0.8B-Base, our U-MoLT adaptation lowers CE on all 11 domains over the matched baseline with 1.4x mean token efficiency. At inference, U-MoLT with MoL-Hybrid-2 matches non-looped OLMo3 latency at 996.6 vs. 1,000.6 ms on S-size (~113M) models. Code is available at https://github.com/hustvl/MoLT",
      "upvotes": 76,
      "github_stars": 114,
      "github_repo": "https://github.com/hustvl/MoLT",
      "project_page": "https://github.com/hustvl/MoLT",
      "comments": 2,
      "org": "ByteDance Seed",
      "url": "https://huggingface.co/papers/2611.34923",
      "arxiv_url": "https://arxiv.org/abs/2611.34923",
      "title_ja": "Mixture-of-Loops Transformer",
      "summary_ja": "KVメモリの選択的再利用により、ループ型Transformerの表現力と計算効率を両立。"
    },
    {
      "id": "2611.30844",
      "title": "DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers",
      "abstract": "Diffusion Transformers (DiTs) scale model capacity by increasing both parameter count and computation. Mixture-of-Experts (MoE) variants expand parameter capacity while keeping per-token computation roughly fixed, but still require substantial parameter storage. In this paper, we propose Dynamic Looped MoE DiT (DyLoMo-DiT), which reuses parameters rather than adding them: a weight-shared loop repeatedly applies the middle layers, while sparse experts allocate parameter capacity across tokens. This design deepens the network without adding parameters, freeing the parameter budget for other uses, such as more experts or more distinct layers. It also allocates compute dynamically, varying the number of passes across noise levels. Experiments show that DyLoMo-DiT makes more effective use of parameter and compute budgets, with further gains from assigning more passes to low-noise steps. On ImageNet 256times256, DyLoMo-DiT reduces FID by 11-24% relative to DiT and 36-56% relative to DiT-MoE at matched parameter and compute budgets. For text-to-image generation, a scaled DyLoMo-DiT achieves a higher GenEval score than FLUX.1 (0.714 vs. 0.673), with less than one tenth of its active parameters (1.05B vs. 12B).",
      "upvotes": 74,
      "github_stars": 56,
      "github_repo": "https://github.com/OneBoxCream/DyLoMo-DiT",
      "project_page": "https://oneboxcream.github.io/DyLoMo-DiT/",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2611.30844",
      "arxiv_url": "https://arxiv.org/abs/2611.30844",
      "title_ja": "DyLoMo-DiT: 動的ループ型混合専門家拡散Transformer",
      "summary_ja": "パラメータを増やさず層を再利用し、トークンごとに計算量を動的に配分する効率的な拡散モデル。"
    },
    {
      "id": "2611.31205",
      "title": "ACAP: Asynchronous Coding Agents for Efficient Robot Control",
      "abstract": "Coding agents can construct and revise robot behavior during execution, but using one agent for the whole robot can delay otherwise independent work. We introduce Asynchronous Coding Agents as Policy (ACAP), an asynchronous framework that organizes one robot as a team of persistent agents. Each member reasons and acts for a configurable control group, such as an arm with its gripper or the torso and chassis, enabling asynchronous reasoning and execution. However, different robot components often have physical dependencies that require coordination. To address this challenge, ACAP introduces a hyper-agent that assigns tasks, coordinates dependencies, and dynamically allocates control between the lead and member agents. This allows independent work to progress concurrently while supporting tightly coupled manipulation when necessary. Across 72 real-world rollouts covering 25 task/platform settings, ACAP reduces task-balanced time cost by 28.2% compared with a single-agent Direct Policy, with improvements across Fully Parallel, Parallel-Sequential, and Collaborative tasks. Across all eight Collaborative settings, ACAP also achieves lower mean time cost than Fixed Delegation, where only member agents can control their assigned groups. An additional 90-rollout study shows lower mean 30-minute-capped time cost than Direct on all six tasks. We further demonstrate mobile manipulation using the same member interface for chassis and torso control. We present the framework and a real-world rollout dataset containing observations, generated programs, actions, and feedback to support research on how coding agents reason and act in the physical world.",
      "upvotes": 67,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://projects.zxhezexin.com/acap",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.31205",
      "arxiv_url": "https://arxiv.org/abs/2611.31205",
      "title_ja": "ACAP: 効率的なロボット制御のための非同期コーディングエージェント",
      "summary_ja": "ロボットの各部位を独立したエージェントが制御し、非同期かつ協調的な動作を実現する枠組み。"
    },
    {
      "id": "2611.25403",
      "title": "Antom 3-in-1 Transformer: A Payment Foundation Model",
      "abstract": "We report the development of Antom 3-in-1 Transformer, a payment foundation model that integrates sequence, tabular, and graph representations for payment risk detection. The model contains approximately 7B parameters, with approximately 1.7B activated per task route. Antom 3-in-1 Transformer is pretrained to learn reusable behavioral and relational representations, primarily on Ant International's internal payment data. In a cross-business transfer experiment, pretraining improves the target business metric by 34.5% over the same architecture trained from scratch. With only 25% of the training labels, the pretrained model outperforms the full-label scratch baseline in Average Precision (AP) and Recall@0.5% on different merchant domains. In a four-month online experiment on Ant International's billion-scale payment platform, the model reduced the overall loss rate by 37.88% relative to XGB-Online.",
      "upvotes": 67,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "ant-international",
      "url": "https://huggingface.co/papers/2611.25403",
      "arxiv_url": "https://arxiv.org/abs/2611.25403",
      "title_ja": "Antom 3-in-1 Transformer: 決済基盤モデル",
      "summary_ja": "系列、表、グラフを統合した7Bモデルにより、少量の教師データで高精度な決済リスク検知を実現。"
    },
    {
      "id": "2611.28947",
      "title": "Don't Sleep, Keep Watch: Proactive Perception for Computer-Use Agents",
      "abstract": "Computer-use agents (CUAs) built on vision-language models are increasingly entrusted with long-horizon tasks in live desktop, web, and mobile environments, where the screen keeps changing on its own. However, current CUAs lack real-time situational awareness: they perceive the environment through discrete snapshots, and the substantial inference latency of VLMs, compounded by highly dynamic interfaces, opens a perception-action gap in which the observed state frequently becomes stale before the corresponding action is executed. To bridge this gap, we present NightWatch, a plug-and-play framework that endows any CUA with continuous, temporally grounded perception without changing the agent's model, prompt, or action space. NightWatch couples the VLM agent with NightWatch-0.8B, a lightweight System-1 model that performs streaming monitoring of the interface state and keeps the agent synchronized with the evolving environment at low computational cost and latency, thereby grounding each decision in the current state rather than an outdated snapshot and reducing both stale actions and idle waiting while preserving task success. Experiments on desktop and dynamic web environments (OSWorld-Verified and DynaCU-Bench) show that NightWatch, driven by a watcher of only 0.8B parameters, reduces non-reasoning wall-clock time by 33% and wasted time by 53% on OSWorld while keeping task success on par, raises success on DynaCU-Bench from 39.5% to 44.2% with the large VLM agent, and is more efficient than passive-watching baselines such as AOI and PUSV under the same screenshot-only input, as well as a System-1 decision model more than 30times its size. Overall, NightWatch demonstrates that the timing of perception is as critical as its content, marking a step toward agents that maintain continuous awareness of their environment rather than perceiving it turn by turn.",
      "upvotes": 66,
      "github_stars": 5,
      "github_repo": "https://github.com/SuJQ0722/NightWatch",
      "project_page": "https://sujq0722.github.io/NightWatch/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2611.28947",
      "arxiv_url": "https://arxiv.org/abs/2611.28947",
      "title_ja": "Don't Sleep, Keep Watch: PC操作エージェントのための能動的知覚",
      "summary_ja": "時間軸に基づいた継続的な知覚を付与し、変化の激しい画面でのエージェントの操作ミスを低減。"
    },
    {
      "id": "2611.32884",
      "title": "Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe",
      "abstract": "AI agents working on long tasks often commit to an answer before they have enough evidence, a behavior called laziness. In our evaluations, they frequently commit even while their stated belief still names several possible answers. An outcome reward at the end of the episode scores only the final answer, so it cannot teach the agent when to commit, because a lucky guess receives the same reward as an answer backed by evidence. During training, however, the simulator can compute the exact posterior over the answer at every step and tell whether the evidence is already enough. We propose Reinforcement Learning with Verifiable Beliefs (RLVB), which rewards the agent for taking further steps while this posterior still allows several answers and for committing once the evidence is sufficient. The reward needs no judge, critic or reward model, and it never reads the belief line the agent writes before each action. We also introduce Pro Worlds, a benchmark of visual puzzles where the agent views a large world through a small window. We evaluate three vision-language models on three benchmarks, two of which are never seen in training. RLVB improves the base model in all nine settings, by 17.1% on average. Under the outcome reward, GRPO and PPO fall below the base model on average. RLVB also outperforms PPO with a process reward from an LLM judge by 9.3% on average while using 1.6 times fewer GPU-hours. The trained agent answers with sufficient evidence in 51%, 12% and 74% of the episodes on the three benchmarks, against 8%, 0.4% and 36% for the base model. Its accuracy gain therefore comes from answering more often at high levels of evidence. The belief line shows how the agent reaches this evidence: it acts on its own belief. It commits at only 0.1 to 2.2% of the turns at which the evidence is insufficient and its line still names several answers, against 3 to 68% for the base model.",
      "upvotes": 65,
      "github_stars": 30,
      "github_repo": "https://github.com/declare-lab/RLVB",
      "project_page": "https://declare-lab.github.io/RLVB/?case=tabletop_cups&m=rlvb_grpo&s=0",
      "comments": 10,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2611.32884",
      "arxiv_url": "https://arxiv.org/abs/2611.32884",
      "title_ja": "怠惰なエージェントは自らの信念に反して答える: 検証可能な信念を用いた強化学習による改善",
      "summary_ja": "証拠が不十分な段階で回答する「怠惰」を、信念の確信度に基づく報酬設計で解決。"
    },
    {
      "id": "2611.34813",
      "title": "Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models",
      "abstract": "Video generation models are increasingly evaluated as visual reasoners: given a first frame and a natural-language prompt, can the model produce the video in which the specified task is carried out? The paradigm is considered advantageous because the reasoning is native to the visual medium, unfolding directly in the frames rather than through language or code. Whether this native route is in fact the more reliable path to visual reasoning has not been tested against a symbolic alternative under the same conditions. We therefore pose the same tasks, with identical inputs, output specification and evaluator, to both media: rather than denoising pixels, a coding agent writes a program that renders the answer video, which an unmodified rule-based evaluator scores. On VBVR-Pro-Bench (Xu et al., 2026), a 500-instance suite spanning five cognitive categories with symbolic ground truth, the agent receives the same first frame and prompt as the video model, with no access to ground truth, metadata or generation models, and one attempt per instance. Three closed-model agents (Codex with gpt-6-astra, Claude Code with Fable 5.1 and Gemini CLI with Gemini 3.1 Pro) score 0.923, 0.894 and 0.893, each more than 0.22 above the strongest video model. Among 23 runnable open-weight models, the best, GLM-5, reaches 0.572, above all video models except the RL-trained one. Together, we show that for tasks whose solutions can be computed from a first frame and a prompt, program synthesis is currently a substantially more reliable route to visual reasoning than video generation. We further distinguish depictive programs, which navigate the image to recover a transferable scheme, from propositional programs, which operate on hard-coded values, revealing how visual reasoning unfolds in agent-written programs and what it implies for its nature of reasoning in general.",
      "upvotes": 63,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://solve-vision-with-code.com/",
      "comments": 5,
      "org": "Carnegie Mellon University",
      "url": "https://huggingface.co/papers/2611.34813",
      "arxiv_url": "https://arxiv.org/abs/2611.34813",
      "title_ja": "コードで視覚を解く: コーディングエージェントはビデオモデルより強力な視覚的推論者である",
      "summary_ja": "画素の生成ではなくコード生成によって視覚タスクを解く手法が、動画モデルよりも高精度。"
    },
    {
      "id": "2611.27963",
      "title": "Non-penetrating World Models",
      "abstract": "We study a new problem of preventing object penetration in interactive video world models. To understand how existing models handle this, we introduce NoPeBench, a benchmark that evaluates how world models respond to physical obstacles. Our evaluation reveals that none of the open-source models can reliably prevent such failures. Surprisingly, however, these models already encode the information needed to predict such violations. We find that the hidden states of diffusion transformers (DiTs) can predict whether a candidate action will penetrate an obstacle. Building on this, we introduce NoPeWorld, a lightweight framework that detects and prevents penetration. Specifically, we train a small prediction head on top of a frozen DiT's hidden states to read out if a candidate action is safe or not. Unsafe actions are then replaced with safe ones that best preserve the original intent. Despite its simplicity, NoPeWorld substantially reduces the physical violation rate, averaged over six video world models, from 74% to 16%. Remarkably, our method shows zero-shot generalization to open-domain imagery, third-person viewpoints, and moving obstacles. We publicly release our code, the NoPeBench benchmark, and model weights. Project Page: https://nopeworld.github.io .",
      "upvotes": 63,
      "github_stars": 80,
      "github_repo": "https://github.com/yuhangdai427/NoPeWorld",
      "project_page": "https://nopeworld.github.io/",
      "comments": 4,
      "org": "The Hong Kong Polytechnic University",
      "url": "https://huggingface.co/papers/2611.27963",
      "arxiv_url": "https://arxiv.org/abs/2611.27963",
      "title_ja": "物体貫通を防ぐ世界モデル",
      "summary_ja": "動画生成時の物体貫通を検出し、隠れ状態から物理的な矛盾を予測・防止する軽量フレームワーク。"
    },
    {
      "id": "2611.12164",
      "title": "Let the Fixer Decide: Training a Code Localizer from the Fixer's Likelihood",
      "abstract": "Code localizers are usually trained to predict the files a reference patch edits, but the code a fixer needs to read is not the same as the code it changes. We propose Fixer-Guided Localization (FGL): the localizer proposes several localizations, a frozen fixer scores each by how likely it makes a verified patch, and the localizer is trained on these scores with weighted supervised fine-tuning, without running tests and without reinforcement learning. We build the full pipeline on Gemma 4 E4B for the Kaggle Gemma-4 Developer Agent competition, from 1,629 test-verified Kimi K3 trajectories. The FGL target helps the fixer find the bug as often as the teacher's localization while using 27.5% less code. On the development set, one EM round moves the agent in the expected direction compared with a matched control: more tasks reach a patch (53 vs. 46), fewer tasks get stuck reading files that do not exist (43 vs. 54), and more tasks are solved (8 vs. 6). Training also changes how the agent works: trained agents explore about three times more than the base model and write far fewer wrong patches, and the single agent solves up to 11 of 78 tasks, against 8 for the base model. An analysis of 13 evaluation runs identifies what limits a 4B agent under an 8-minute budget (time, repetition loops and edit quality) and gives practical lessons for training small coding agents. All data, code and adapters are publicly available.",
      "upvotes": 62,
      "github_stars": 0,
      "github_repo": "https://github.com/misraj-ai/locfix",
      "project_page": "",
      "comments": 7,
      "org": "Misraj Ai",
      "url": "https://huggingface.co/papers/2611.12164",
      "arxiv_url": "https://arxiv.org/abs/2611.12164",
      "title_ja": "修正器に決めてもらう: 修正器の尤度から学習するコード位置特定器",
      "summary_ja": "修正器が最も必要とするコードを特定するよう、テスト実行なしで学習する高効率な位置特定手法。"
    },
    {
      "id": "2611.30013",
      "title": "3AGameFactory-Motion: Agentic Rigging and Reliable Complex Motion Generation for Diverse 3D Assets",
      "abstract": "Animating arbitrary 3D assets from instructions requires both structural inference and motion control, yet existing motion benchmarks mostly cover conventional human or animal skeletons with simple instructions. We introduce DivDynBench, which evaluates rigging and motion generation across six morphology categories, with instructions requiring multi-phase part coordination and explicit timing, angle, repetition, and trajectory constraints. With large language models, we systematically compare three common paradigms: specialized motion generation, video generation followed by motion recovery, and direct agent-driven generation. We analyze their control capabilities, cross-morphology adaptability, and generation costs. Guided by this comparison, we propose an Agentic Motion Framework in which an agent writes compact parametric skeleton and motion programs, and a deterministic executor performs rigging, kinematic solving, and geometric correction. Compact parameter control reduces generation overhead and improves rigging reliability and motion-control accuracy, providing practical guidance for deploying complex 3D motion generation.",
      "upvotes": 62,
      "github_stars": 1432,
      "github_repo": "https://github.com/OpenDCAI/GameFactory-3A",
      "project_page": "",
      "comments": 3,
      "org": "Peking University",
      "url": "https://huggingface.co/papers/2611.30013",
      "arxiv_url": "https://arxiv.org/abs/2611.30013",
      "title_ja": "3AGameFactory-Motion: 多様な3D資産のためのエージェント型リギングと複雑動作生成",
      "summary_ja": "多様な骨格構造を持つ3Dモデルに対し、エージェントを用いて複雑な物理動作を自動生成・評価。"
    },
    {
      "id": "2611.31619",
      "title": "What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models",
      "abstract": "A foundation model for time series is pretrained once and then asked to forecast series it has never seen, so the evidence for it is its score on held-out datasets. Such datasets are scarce, and a few public leaderboards carry most comparisons, yet none of them states how small a difference its datasets can detect. We call that quantity the resolution of a board and introduce Vernier, a tool that computes it from the files a board already publishes. Vernier also reports which entries a board cannot separate from its leader and whether its order changes when unrelated parties submit. GIFT-Eval resolves 6.8 rank places, and its displayed neighbours sit 0.91 apart. The ten places of its top ten hold fewer than two resolvable steps. fev-bench, Chronos Benchmark II and TIME show the same pattern: their resolution is 3.6 to 19 times the gap between neighbours. With each of its 2,554 series as an independent source, BOOM is the one board that resolves its top ten. Below the resolution the order depends on who else submitted: across four boards, rules that rank against the pool reversed 43 top-ten pairs with neither entry rerun, in one update in seven. Boards also do not record how much history a model receives. On 70 configurations, shortening it raised the error of three of four open models, two of them by 15%. We release Vernier, which runs this report with one command on any leaderboard that publishes per-dataset scores: https://github.com/therealram18/vernier",
      "upvotes": 59,
      "github_stars": 11,
      "github_repo": "https://github.com/therealram18/vernier",
      "project_page": "",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2611.31619",
      "arxiv_url": "https://arxiv.org/abs/2611.31619",
      "title_ja": "予測リーダーボードが確立できること: ゼロショット時系列モデルの解像度報告",
      "summary_ja": "時系列予測モデルの評価指標における微小な差を検出する「解像度」を算出するツールを提案。"
    },
    {
      "id": "2611.34237",
      "title": "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation",
      "abstract": "Code-driven video generation asks a coding agent to write and run rendering programs. This gives exact control over typography, data visualizations, synchronized audio, and multi-shot scenes, and it leaves an editable project behind. A program that exits cleanly can still render overlapping labels, a camera aimed away from its subject, broken object interactions, or narration that drifts out of sync, and none of these raise a runtime error. Feeding rendered frames and audio back into the coding session bloats its long-horizon context, while critiquing only the finished full-resolution render turns early design mistakes into costly rewrites. We introduce VibeVideoAgent, a training-free framework that lets coding agents inspect their drafts throughout production. Multimodal perception runs in short-lived contexts kept apart from the coder and returns compact, grounded Findings. Seven primitives operate on a unified multi-clock representation of assets and drafts: they explore media from coarse to fine, verify quoted requirements with evidence from every required modality, compare a draft with a reference or an earlier revision on separate clocks, and measure stream signals locally. A lightweight staged protocol has the agent test its riskiest decision on a minimal preview first. On all 239 VibeVideoBench tasks, with matched agent runtimes and a fixed perception model, VibeVideoAgent improves holistic audiovisual quality (L3) for Claude Opus 5.5 (4.03 -> 4.43, while L2 rubric compliance rises from 98.87% to 99.35%), GPT-6 Astra (4.03 -> 4.27), and Claude Sonnet 5.5 (3.97 -> 4.10), with the largest gains in audio-visual synchronization (up to +0.56). Controlled ablations show that each component contributes, and trajectory audits show that the granularity of code edits governs the trade-off between rubric adherence and perceptual quality.",
      "upvotes": 58,
      "github_stars": 16,
      "github_repo": "https://github.com/Kling-Keye/VibeVideoAgent",
      "project_page": "",
      "comments": 5,
      "org": "Kling-Keye",
      "url": "https://huggingface.co/papers/2611.34237",
      "arxiv_url": "https://arxiv.org/abs/2611.34237",
      "title_ja": "VibeVideoAgent: コード駆動型動画生成のための知覚ループの構築",
      "summary_ja": "生成された動画を視覚的に批評しコードを再修正することで、物理的な矛盾がない動画を作成。"
    },
    {
      "id": "2611.30662",
      "title": "WeMM-Ecom: Advancing Multimodal Content Understanding for WeChat E-Commerce",
      "abstract": "We present WeMM-Ecom, a family of multimodal large language models that deliver frontier e-commerce capabilities while achieving state-of-the-art general-purpose performance at their respective scales. The family spans five sizes, from a 0.8B dense model to a 35B mixture-of-experts model with 3B active parameters. Our training pipeline begins with two-stage continued pre-training that progressively raises the proportion of e-commerce data within a diverse multimodal data mixture, followed by hybrid-thinking post-training that combines on-policy distillation and reinforcement learning to support both non-thinking and thinking modes. For evaluation, we construct a comprehensive suite of 28 e-commerce benchmarks (23 in-house and five open-source) covering eight business scenarios and complement it with 64 public general-purpose benchmarks. On the e-commerce suite, WeMM-Ecom-35B-A3B surpasses substantially larger open-source flagship models, including Qwen3.8-Flash-Next, HY4, and DeepSeek-V4.1-Flash. On the general-purpose suite, every WeMM-Ecom model surpasses its similarly sized Qwen3.5 counterpart, with the lightweight variants (e.g., WeMM-Ecom-2B) showing clear advantages over leading lightweight models such as Qwen3.5-2B, MiniCPM-V-4.7-1B, and LFM3-VL-2B. Beyond benchmarks, WeMM-Ecom now powers hundreds of production use cases in WeChat, including catalog management, multimodal product search, and livestream commerce, serving billion-scale requests per day. We publicly release all model weights and detail our data curation, training recipe, and benchmark construction to facilitate future work on domain-specialized multimodal models. We have released the model weights and code to facilitate future research at https://github.com/Tencent/WeMM-Ecom.",
      "upvotes": 54,
      "github_stars": 80,
      "github_repo": "https://github.com/Tencent/WeMM-Ecom",
      "project_page": "https://huggingface.co/collections/tencent/wemm-ecom",
      "comments": 1,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2611.30662",
      "arxiv_url": "https://arxiv.org/abs/2611.30662",
      "title_ja": "WeMM-Ecom: WeChat E-Commerceのためのマルチモーダルコンテンツ理解の推進",
      "summary_ja": "EC特化型データと推論モードの導入により、一般用途と商用タスクの両方で最高水準の性能を達成。"
    },
    {
      "id": "2611.30962",
      "title": "Self-Evolving Evaluation Environments for Computer-Use Agents",
      "abstract": "Computer-use agents (CUAs) are rapidly improving, yet their evaluation remains largely static. Existing benchmarks provide a strong foundation, but fixed difficulty ceilings, limited feature coverage, and coarse aggregate scores progressively weaken their discriminative and diagnostic value. We introduce CUA-SEE, a closed-loop evaluation environment that co-evolves tasks and executable verifiers from rollout evidence. It disentangles three objectives: benchmark evolution expands evaluation scope through cohort-calibrated difficulty and coverage growth; diagnostic evolution increases resolution through agent-conditional capability-boundary probes; and verifier evolution improves precision by translating changing requirements into state-grounded checkpoints with adversarial validation. Across multiple agents, applications, and rounds, CUA-SEE generates challenging, measurable tasks while preserving process-level evidence. Our results position adaptive evaluation as a scalable counterpart to self-evolving agents, continuously tracking what agents can do, where their boundaries lie, and how reliably progress is measured.",
      "upvotes": 52,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Tongyi-MAI",
      "url": "https://huggingface.co/papers/2611.30962",
      "arxiv_url": "https://arxiv.org/abs/2611.30962",
      "title_ja": "PC操作エージェントのための自己進化型評価環境",
      "summary_ja": "エージェントの能力に合わせてタスクと検証器が動的に難化・適応していく、閉ループ評価環境。"
    },
    {
      "id": "2611.34941",
      "title": "Improving and Expanding Video Editing Capabilities Without Videos",
      "abstract": "Image editing models can follow a wide range of instructions, but video editing models still lag behind, limited in part by the difficulty of collecting paired source and edited videos. Is it possible to transfer advanced image editing capabilities to video editors without new paired videos? We introduce Image-to-Video Transfer (I2VT), which improves pretrained video editors and expands them to new editing tasks using an image editor. It enables efficient post-training with no architectural changes and no new videos, using only individual images. Our key idea is to let the video editor role-play as an image editor: it edits an image as a one-frame video, with the image editor guiding the video editor's predictions at each denoising step. Although the video editor sees only single images during training, at test time it applies the improved and expanded capabilities to whole video clips while preserving temporal consistency. To push the boundaries of video editing, we introduce OpenVE++, an extension of OpenVE-Bench that adds four new editing tasks useful for video production, including action changes, expression changes, body movements, and scene relighting. Our experiments across three different video editors show that I2VT improves existing editing capabilities and expands them to new tasks, and our models achieve state-of-the-art (SOTA) performance on both OpenVE-Bench and OpenVE++.",
      "upvotes": 47,
      "github_stars": 50,
      "github_repo": "https://github.com/HorizonWind2004/i2v-transfer",
      "project_page": "https://i2v-transfer.github.io/",
      "comments": 3,
      "org": "Carnegie Mellon University School of Computer Science",
      "url": "https://huggingface.co/papers/2611.34941",
      "arxiv_url": "https://arxiv.org/abs/2611.34941",
      "title_ja": "動画なしで動画編集機能を向上・拡張する",
      "summary_ja": "画像編集モデルの能力を動画編集に転移させ、追加の動画学習なしで新たな編集タスクを可能にする。"
    },
    {
      "id": "2611.29338",
      "title": "A Glimpse of Training VLMs as Foundation Models for Robotic Manipulation",
      "abstract": "Recently, GPT-6 Astra demonstrates strong generalization in robot control, yet limited disclosure of its training leaves open how such capabilities can be reproduced. We introduce nanoAstra, an approach to training vision-language models (VLMs) for generalizable manipulation that combines semantic action modeling with capability-preserving supervised fine-tuning (CP-SFT). nanoAstra represents robot behavior as semantic steps composed of reusable, parameterized action primitives, guided by explicit progress descriptions. Meanwhile, CP-SFT uses an explicit robot-specific system prompt to constrain manipulation outputs to a structured action space, aiming to focus adaptation on robot-specific contexts and promote specialization while minimizing interference with broader pretrained capabilities. With this formulation, we train nanoAstra on more than 5,000 hours of robot data together with general VQA data. On RoboTwin 2.0's randomized benchmark, nanoAstra-9B achieves a 17.8% zero-shot success rate, substantially outperforming advanced VLA and WAM baselines as well as similarly sized VLMs. With inference faster than the corresponding motion execution on a single H20 GPU, our model supports action-chunk-like streaming execution that overlaps inference with motion, reducing the robot's idle time from 35.0% to 6.9%.",
      "upvotes": 46,
      "github_stars": 36,
      "github_repo": "https://github.com/Hugo-AGI/nanoAstra",
      "project_page": "https://nanoastra.github.io",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2611.29338",
      "arxiv_url": "https://arxiv.org/abs/2611.29338",
      "title_ja": "ロボット操作用基盤モデルとしてのVLM学習の考察",
      "summary_ja": "意味的なアクション表現と能力保持学習により、高い汎用性を持つロボット操作モデルを実現。"
    },
    {
      "id": "2611.30254",
      "title": "Innata-0: A Native Embodied World System with Model-Agent Co-Design",
      "abstract": "The physical world is open-ended, dynamic, and partially observable. While foundation models have advanced embodied intelligence, standalone models struggle with long-horizon execution, and simply integrating models with agents may lead to inconsistencies between planning and physical control. To support reliable and adaptive behaviors in the physical world, we introduce Innata-0, a native embodied world system. Innata-0 jointly designs an embodied world-action model and an agent to combine their complementary strengths. The model, Innata-0-WAM, adopts a tri-tower Mixture-of-Transformers architecture that integrates understanding, prediction, and action generation. The agent, Innata-0-Agent, coordinates long-horizon execution through memory, verification, and recovery. A co-design protocol is further proposed to align model training with agent execution and leverage validated experiences to support subsequent adaptation and model improvement. Extensive evaluations demonstrate strong embodied capabilities across understanding, world prediction, and robotic manipulation. Innata-0 represents our first step toward physical intelligence, and we see it as the beginning of a much longer journey.",
      "upvotes": 45,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://baai-eai.github.io/innata-0/",
      "comments": 3,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2611.30254",
      "arxiv_url": "https://arxiv.org/abs/2611.30254",
      "title_ja": "Innata-0: モデルとエージェントの共設計によるネイティブな具現化世界システム",
      "summary_ja": "世界モデルとエージェントを一体設計し、物理世界での長期的な計画と実行の不一致を解消。"
    },
    {
      "id": "2611.24636",
      "title": "Clover-35B-A3B-Preview Technical Report",
      "abstract": "We introduce Clover-35B-A3B-Preview (Clover), a mixture-of-experts diffusion language model with 35 billion total parameters and 3 billion activated parameters, supporting thinking-mode generation. Clover adapts Gated Delta Networks to block diffusion by combining recurrent memory of previously generated context with bidirectional softmax attention inside the current block. Historical memory readout competes with current-block tokens in a shared softmax, with learnable block-size calibration and a separate, zero-initialized right-context convolution branch. Clover leads the seven evaluated agent metrics, including 73.6 on SWE-bench Verified and 51.7 on Terminal-Bench 2.1. On internal agent workloads, it reaches a reported generation speed of 680 tokens/s using one NVIDIA GB300 GPU at BF16 precision and batch size one. We organize the evaluation around model quality, drafting and verification costs, and deployment under constrained memory. We also describe a decision-model variant that generates answers to related questions in one denoising pass. On an internal set of 500 groups, joint prediction raises question accuracy from 90.37% to 93.88% and all-correct group accuracy from 65.4% to 77.0%.",
      "upvotes": 45,
      "github_stars": 170,
      "github_repo": "https://github.com/DiffuSpace/Clover-35B-A3B-Preview",
      "project_page": "https://diffuspace.ai/blog/clover-35b/",
      "comments": 4,
      "org": "Diffuspace",
      "url": "https://huggingface.co/papers/2611.24636",
      "arxiv_url": "https://arxiv.org/abs/2611.24636",
      "title_ja": "Clover-35B-A3B-Preview 技術報告",
      "summary_ja": "拡散言語モデルと再帰メモリを組み合わせ、思考モードによりエージェントタスクで高い性能を発揮。"
    },
    {
      "id": "2611.33144",
      "title": "PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents",
      "abstract": "Learning for dexterous manipulation is limited by the scarcity of high-quality demonstrations: retargeting from human video is imprecise, teleoperation gives no force feedback to the operator, and exoskeleton-based collection is hard to scale up. We present PyRUA-Dex, a framework that enables coding agents to develop dexterous manipulation through programmatic policy, without the need of demonstrations. The programmatic policy is developed in two stages: during exploration, multiple agents explore in parallel for task skills and ways to compose them, and a distilling agent condenses the successful attempts into a task library and one program. During refinement, this program is improved through randomized layouts for enhanced robustness and execution efficiency. In simulated environments, PyRUA-Dex achieves SOTA on Bench2Dex with a score of 72.9 and reaches 81.0% success on DexJoCo under full randomization, ahead of every trained policy on both benchmarks. In real world experiments on a bimanual platform with two 22-DoF hands, PyRUA-Dex learns to play piano, write calligraphy, and other tasks efficiently: learning a new piece from sheet music takes as little as 30 minutes. These results suggest that PyRUA-Dex is an effective framework for developing dexterous manipulation policies with coding agents in the absence of high quality dexterous manipulation demonstrations.",
      "upvotes": 43,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://vme0522.github.io/PyRUA-Dex/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2611.33144",
      "arxiv_url": "https://arxiv.org/abs/2611.33144",
      "title_ja": "PyRUA-Dex: コーディングエージェントによるプログラム的ポリシーを用いた双腕巧緻操作の学習",
      "summary_ja": "実演データなしで、エージェントの並列探索と蒸留により双腕での複雑な操作プログラムを開発。"
    },
    {
      "id": "2611.26954",
      "title": "Learning Video Foresight Reasoning from Unlabeled Videos via On-Policy Self-Distillation",
      "abstract": "Video foresight reasoning requires vision-language models to anticipate future events or next actions from currently observed videos. Existing methods fit future captions, rationales, or full visual states, but face two limitations. First, they rely on annotations or external large models for supervision, limiting scalability. We address this with an on-policy self-distillation framework that turns past-future video pairs into a natural self-supervised signal without extra annotations or LLM supervision. Second, they treat the whole future clip as equally valuable, although most of it is irrelevant context information. We address this by defining a foresight score, from which we obtain a contrastive privilege advantage that drives the model to learn the most valuable future information. Since the score is intractable, we optimize a tractable lower-bound surrogate that interpolates this advantage, computed between the true and a random reference future, with a teacher-student distillation advantage; together, they amplify decision-relevant content information and suppress irrelevant context information. We call the resulting framework Future-OPSD. On open-ended prediction and closed-ended planning, Future-OPSD improves base models by up to 14.2 and 15.9 points without compromising general video understanding. Code will be available at https://jingchensun.github.io/future-opsd/",
      "upvotes": 43,
      "github_stars": 16,
      "github_repo": "https://github.com/Jingchensun/future-opsd",
      "project_page": "https://jingchensun.github.io/future-opsd/",
      "comments": 3,
      "org": "University at Buffalo",
      "url": "https://huggingface.co/papers/2611.26954",
      "arxiv_url": "https://arxiv.org/abs/2611.26954",
      "title_ja": "ラベルなし動画からのオンポリシー自己蒸留によるビデオ予測推論の学習",
      "summary_ja": "外部ラベルに頼らず、動画の過去と未来のペアから重要な未来の状態を予測する自己教師あり学習。"
    },
    {
      "id": "2611.28649",
      "title": "S-Mind: Internalizing Multi-View Geometry for Spatial Intelligence",
      "abstract": "Spatial intelligence, the ability to reason about 3D space from visual observations, becomes essential as multimodal large language models (MLLMs) move into the physical world. Beyond perceiving each view, it rests on two cornerstones of human cognition: fusing multiple views into one coherent 3D scene and mentally transforming that scene to new viewpoints as reasoning unfolds. Yet our spatial probes reveal that MLLMs largely lack both capabilities, even after spatial fine-tuning. We therefore present S-Mind, which internalizes multi-view geometry within the MLLM through a compact set of spatial tokens. It supervises these tokens to hold the fused 3D scene and re-emits them to re-express this scene from every viewpoint the reasoning adopts. Across four spatial benchmarks, S-Mind improves its Qwen3.5 backbones by up to 22.26 points and surpasses frontier general models such as GPT-6-Astra (+0.45), Kimi-K3.1-Pro (+1.97), and GLM-5.3-Flash (+7.80) in average accuracy. Moreover, the same probes confirm that it acquires both capabilities, reaching fusion and transformation accuracies of 65.11% and 82.17%, against at most 16.02% and 37.28% for the baselines. At inference, S-Mind also runs about 100x faster than a tool-based agent on the same backbone. Instilled through these spatial tokens during training, spatial capability becomes intrinsic to the backbone and persists even when the tokens are withheld, offering a promising path toward spatial intelligence in MLLMs.",
      "upvotes": 42,
      "github_stars": 13,
      "github_repo": "https://github.com/KANABOON1/S-Mind",
      "project_page": "https://kanaboon1.github.io/S-Mind/",
      "comments": 3,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2611.28649",
      "arxiv_url": "https://arxiv.org/abs/2611.28649",
      "title_ja": "S-Mind: 空間知能のための多視点幾何学の内部化",
      "summary_ja": "複数の視点を統合した3D表現をトークンとしてモデル内部に保持させ、空間推論能力を飛躍的に向上。"
    },
    {
      "id": "2611.26389",
      "title": "ViDecide: Teaching Video Diffusion Models to Reason and Plan Step by Step",
      "abstract": "Current leading video generation models can synthesize highly realistic videos, while still frequently violating physical and logical constraints in multi-step reasoning and planning, even after training with large-scale reasoning data or existing diffusion RL methods. We attribute these failures to the conventional video training paradigm, which treats a solution as a fixed-length clip rather than a chain of decisions. We present ViDecide, a decision-centric framework that trains video diffusion models to predict state transitions causally and decide when to stop, with a decision-focused training schedule. We further propose Corrective Fine-tuning (CFT), which corrects failed decisions by mapping their noise to the model's own successful continuations, achieving stable improvement without policy-gradient optimization. Across abstract games, planning tasks, and a new benchmark of multi-step robot planning, ViDecide achieves an average strict success rate of 83.8%, far above 23.3% for standard fine-tuning and 67.8% for the strongest prior method, and generalizes to larger puzzles and unseen layouts. Our framework therefore unlocks greater potential for video generation models as reliable reasoners and planners in the visual world. Project page: https://kevin-thu.github.io/ViDecide.",
      "upvotes": 42,
      "github_stars": 18,
      "github_repo": "https://github.com/Kevin-thu/ViDecide",
      "project_page": "https://kevin-thu.github.io/ViDecide/",
      "comments": 3,
      "org": "MMLab@NTU",
      "url": "https://huggingface.co/papers/2611.26389",
      "arxiv_url": "https://arxiv.org/abs/2611.26389",
      "title_ja": "ViDecide: 動画拡散モデルにステップバイステップの推論と計画を教える",
      "summary_ja": "動画生成を決定の連鎖と捉える訓練手法により、物理法則や論理的な制約を守る動作生成を実現。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "UPenn's FlowMap Matches a 14B Video AI Using Only a 1.3B Teacher",
      "summary": "A new guidance recipe lets small autoregressive video teachers distill into 4-step students that match 14B DMD models while keeping diversity. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/upenn-s-flowmap-matches-a-14b-video-ai-using-only-a-1-3b-teacher?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T11:15:44+09:00",
      "title_ja": "UPennのFlowMap、1.3Bの教師モデルで14B級ビデオAIを実現",
      "summary_ja": "少数のステップで高品質かつ多様な動画を生成する蒸留レシピにより、小型モデルでも巨大モデルに匹敵する性能を達成。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Hugging Face Packs Three Coding Agents Into One 956MB Adapter",
      "summary": "A 956MB LoRA stitches three reinforcement-learning specialists into one rank-96 adapter that boosts Qwen3.8-27B across pi, Hermes Agent and OpenCode. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/hugging-face-packs-three-coding-agents-into-one-956mb-adapter?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T10:15:37+09:00",
      "title_ja": "Hugging Face、3つのコーディング特化エージェントを1つの軽量アダプタに集約",
      "summary_ja": "RL学習済みの3つの専門家を956MBのLoRAに統合し、Qwen等のモデル性能を効率的に向上させる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "ColorfulClouds' LoomFormer Matches a 3x Bigger Transformer With 2.8% More Compute",
      "summary": "A new dual-stream Transformer variant lets each attention head pick which earlier heads it reads from per token, matching 3x-compute baselines with 2% extra FLOPs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/colorfulclouds-loomformer-matches-a-3x-bigger-transformer-with-2-8-more-compute?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T09:14:38+09:00",
      "title_ja": "LoomFormer、わずかな計算増で3倍大きいモデルと同等の性能を発揮",
      "summary_ja": "注意ヘッドが過去のヘッドを選択的に参照する二重ストリーム構成により、計算効率を大幅に向上させた新型モデル。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Strata Brings Inkling 2 Mini's Repeated-Layer AI to Consumer GPUs",
      "summary": "Strata ships Inkling 2 Mini as 10 to 20 GB packs that run Thinking Machines' looped MoE on a 4 GiB GPU with lossless quality at SQ-20. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/strata-brings-inkling-2-mini-s-repeated-layer-ai-to-consumer-gpus?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T08:14:33+09:00",
      "title_ja": "Strata、層反復型AI「Inkling 2 Mini」を一般消費者向けGPUに提供",
      "summary_ja": "ループ型MoE構造を活用し、4GBの低容量GPUでも高品質な推論を可能にする最適化パッケージ。"
    },
    {
      "lab": "AlphaSignal",
      "title": "EPFL's Floodgates Turns Recurrent AI Loops Into 8.2x Faster Token Generation",
      "summary": "Floodgates uses low-rank adapters to turn a single shallow loop of a looped language model into a parallel multi-token drafter, hitting up to 7.5x speedups. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/epfl-s-floodgates-turns-recurrent-ai-loops-into-8-2x-faster-token-generation?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T07:13:34+09:00",
      "title_ja": "EPFLのFloodgates、回帰型AIのトークン生成速度を最大8.2倍に向上",
      "summary_ja": "低ランクアダプタを用いてループ型モデルを並列ドラフター化し、推論の劇的な高速化を実現する技術。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Tobs Brings Open-Source Multi-Agent Bots to Slack and Discord With Git Memory",
      "summary": "Tobs, formerly DeepSeekBot, turns DeepSeek Harness into a workspace of persistent AI coworkers with Git-backed memory and real messenger identities. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/tobs-brings-open-source-multi-agent-bots-to-slack-and-discord-with-git-memory?utm_source=rss&utm_medium=feed",
      "published": "2026-11-29T06:13:17+09:00",
      "title_ja": "Tobs、SlackやDiscordに対応したGitメモリ搭載のオープンソースマルチエージェントを公開",
      "summary_ja": "Gitベースの永続的な記憶を持ち、メッセンジャー上で自律的に働くAI同僚ワークスペースを提供。"
    },
    {
      "lab": "Hugging Face",
      "title": "Taking Trainium3 to the Track: Generating Videos with LTX-2.5",
      "summary": "",
      "url": "https://huggingface.co/blog/video-trainium3",
      "published": "2026-11-27T09:00:00+09:00",
      "title_ja": "Trainium3の実力：LTX-2.5によるビデオ生成",
      "summary_ja": "AWSの次世代AIチップTrainium3を活用し、動画生成モデルLTX-2.5を高速かつ効率的に実行。"
    },
    {
      "lab": "Hugging Face",
      "title": "Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon",
      "summary": "",
      "url": "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench",
      "published": "2026-11-26T20:37:17+09:00",
      "title_ja": "AMD Ryzen/Radeon向けllama.cppベンチマークダッシュボードが登場",
      "summary_ja": "AMD製CPU・GPUにおけるllama.cppのパフォーマンスを可視化・比較できるダッシュボードを導入。"
    },
    {
      "lab": "Hugging Face",
      "title": "Building on Nemotron 3.5 Parse: Open Data, Fine-Tuning, and Faster Inference",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/building-on-nemotron-35-parse-open-data-fine-tunin",
      "published": "2026-11-26T14:05:36+09:00",
      "title_ja": "Nemotron 3.5 Parseの活用：オープンデータ、微調整、高速推論",
      "summary_ja": "Nemotron 3.5 Parseを基盤としたデータ処理から、モデルの微調整、推論の高速化までを解説。"
    },
    {
      "lab": "Hugging Face",
      "title": "Swarms, Flocks, Gangs: How to build, train, and evaluate multi-agent systems",
      "summary": "",
      "url": "https://huggingface.co/blog/training-swarms",
      "published": "2026-11-26T09:00:00+09:00",
      "title_ja": "Swarms、Flocks、Gangs：マルチエージェントシステムの構築・評価手法",
      "summary_ja": "複数のAIエージェントが協調して動作するシステムをどのように構築、訓練、評価すべきかを解説。"
    },
    {
      "lab": "Hugging Face",
      "title": "Where scientists draw the line on AI agents",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents",
      "published": "2026-11-26T03:52:55+09:00",
      "title_ja": "科学者たちが描くAIエージェントの境界線",
      "summary_ja": "科学研究におけるAIエージェントの活用範囲について、研究者たちがどこで線引きをしているかを調査。"
    },
    {
      "lab": "Google Research",
      "title": "Verifiable Social Reasoning for LLM Assistants",
      "summary": "Generative AI",
      "url": "https://research.google/blog/verifiable-social-reasoning-for-llm-assistants/",
      "published": "2026-11-26T02:10:27+09:00",
      "title_ja": "LLMアシスタントのための検証可能な社会的推論",
      "summary_ja": "生成AIが社会的な文脈や対人関係を適切に推論し、その過程を検証可能にするための新しいアプローチ。"
    },
    {
      "lab": "Hugging Face",
      "title": "An Indic Voice Agent with CUGA",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/an-indic-voice-agent-with-cuga",
      "published": "2026-11-25T19:22:09+09:00",
      "title_ja": "CUGAを活用したインド系言語音声エージェント",
      "summary_ja": "CUGA技術を統合し、インド圏の諸言語に対応した高精度な音声対話エージェントを実現。"
    },
    {
      "lab": "Google DeepMind",
      "title": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
      "summary": "Mass Spec Skills empowers scientists using Google Antigravity to interpret tandem mass spectra.",
      "url": "https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/",
      "published": "2026-11-24T22:07:53+09:00",
      "title_ja": "スペクトルから構造へ：Google Antigravityによる質量分析スキル",
      "summary_ja": "Google Antigravityを用いてタンデム質量分析スペクトルを解釈し、分子の同定を支援するツール。"
    },
    {
      "lab": "OpenAI",
      "title": "GPT-6 models demonstrate intrinsic protein-design capabilities",
      "summary": "GPT-6 models design protein structures and sequences using reasoning and code. Lab tests found evidence of binding across five targets.",
      "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities",
      "published": "2026-11-24T22:00:00+09:00",
      "title_ja": "GPT-6、タンパク質設計における本質的な能力を実証",
      "summary_ja": "推論とコード生成を通じてタンパク質構造を設計。5つの標的に対する結合能力が実験で確認された。"
    },
    {
      "lab": "OpenAI",
      "title": "Searching for distant planets with Astra",
      "summary": "See how two amateur astronomers used Codex and Astra to find potential exoplanets in public data from NASA’s Kepler and TESS space telescopes.",
      "url": "https://openai.com/index/searching-for-distant-planets-with-astra",
      "published": "2026-11-24T20:00:00+09:00",
      "title_ja": "Astraを用いた系外惑星探査：アマチュア天文家による挑戦",
      "summary_ja": "CodexとAstraを活用し、NASAの公開データから未知の系外惑星候補を発見した事例を紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "How Intentful uses dots to make more time for growth",
      "summary": "Marina Petrova’s dot Aria helps research websites and build proposals, while proactively flagging messages and resolving issues.",
      "url": "https://openai.com/business/customer-stories/intentful-dots",
      "published": "2026-11-24T09:00:00+09:00",
      "title_ja": "Intentfulがdotを活用して成長の時間を創出する方法",
      "summary_ja": "AIアシスタントAriaが調査や提案作成、メッセージの優先順位付けを自律的に行い業務を効率化。"
    },
    {
      "lab": "OpenAI",
      "title": "How iFood scales coding agents across 15,000 repositories",
      "summary": "",
      "url": "https://openai.com/business/customer-stories/ifood",
      "published": "2026-11-24T09:00:00+09:00",
      "title_ja": "iFoodが15,000のリポジトリでコーディングエージェントを拡張した手法",
      "summary_ja": "膨大なコードベースに対してAIエージェントを大規模に導入し、開発を効率化したスケーリング戦略。"
    },
    {
      "lab": "OpenAI",
      "title": "Clay helps sales teams win with Codex and ChatGPT",
      "summary": "ChatGPT and Codex integrations help Clay’s users research deals and turn data into go-to-market plays, with GPT-6 models handling the reasoning.",
      "url": "https://openai.com/business/customer-stories/clay-plugins-openai",
      "published": "2026-11-24T09:00:00+09:00",
      "title_ja": "ClayがCodexとChatGPTで営業チームの勝利を支援",
      "summary_ja": "GPT-6等の高度な推論モデルを統合し、案件調査やデータに基づく戦略立案を自動化して営業を強化。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and Cisco introduce Shirudo",
      "summary": "OpenAI and Cisco introduce Shirudo, an open-source runtime for Linux. It helps teams protect running systems while they roll out patches.",
      "url": "https://openai.com/index/introducing-shirudo",
      "published": "2026-11-24T06:20:00+09:00",
      "title_ja": "OpenAIとCiscoが「Shirudo」を発表、Linux向けのOSSランタイム",
      "summary_ja": "システムのパッチ適用中に稼働中の環境を保護するための、オープンソースのセキュリティランタイム。"
    },
    {
      "lab": "Google Research",
      "title": "Supercharging transformer residual connections",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/supercharging-transformer-residual-connections/",
      "published": "2026-11-24T02:21:12+09:00",
      "title_ja": "Transformerの残差接続を大幅に強化",
      "summary_ja": "Transformerモデルの根幹となる残差接続を改善し、学習効率やモデルの表現力を高める新アルゴリズム。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Finding faster quantum algorithms with agents and formal verification",
      "summary": "Using agent teams and formal verification to improve quantum algorithms for fusion and chemistry.",
      "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
      "published": "2026-11-24T01:59:40+09:00",
      "title_ja": "エージェントと形式検証による量子アルゴリズムの高速化",
      "summary_ja": "AIチームと厳格な検証手法を組み合わせ、核融合や化学分野向けの量子アルゴリズムを最適化。"
    },
    {
      "lab": "Google Research",
      "title": "How Google Duplex evolved to also call businesses for you in Gemini",
      "summary": "Generative AI",
      "url": "https://research.google/blog/how-google-duplex-evolved-to-also-call-businesses-for-you-in-gemini/",
      "published": "2026-11-21T08:30:30+09:00",
      "title_ja": "Google Duplexの進化：Gemini経由での店舗予約・電話対応",
      "summary_ja": "店舗への電話代行などの高度な自動化機能がGeminiに統合され、ユーザーの利便性が向上。"
    },
    {
      "lab": "Apple ML",
      "title": "Depth Pro 2: Sharp and Temporally Consistent Metric Monocular Depth",
      "summary": "We present Depth Pro 2, an approach to estimating dense metric depth for images and video at full resolution. By analyzing prior methods for monocular depth estimation, we find that they commonly trade off temporal consistency and boundary sharpness: multi-frame methods favor consistency, single-frame methods favor sharpness. To overcome this trade-off, we train a single, scalable network that processes both images and video and predicts depth maps at native resolution. Depth Pro 2 produces depth maps that are metrically accurate, sharp, and temporally consistent all at once, outperforming…",
      "url": "https://machinelearning.apple.com/research/depth-pro-2-monocular",
      "published": "2026-11-20T09:00:00+09:00",
      "title_ja": "Depth Pro 2：鮮明かつ時間的一貫性を持つ単眼深度推定",
      "summary_ja": "画像と動画から高解像度で正確な深度マップを予測。境界の鋭さとフレーム間の安定性を両立。"
    },
    {
      "lab": "Google Research",
      "title": "A game you cannot win unless you have a quantum computer",
      "summary": "Quantum",
      "url": "https://research.google/blog/a-game-you-cannot-win-unless-you-have-a-quantum-computer/",
      "published": "2026-11-20T05:03:00+09:00",
      "title_ja": "量子コンピュータなしでは勝てないゲーム",
      "summary_ja": "量子力学的な原理を応用し、従来のコンピュータでは攻略不可能なゲームを通じた量子性の証明。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Introducing Gemini 4 Neon",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-4-neon/",
      "published": "2026-11-19T06:35:43+09:00",
      "title_ja": "Gemini 4 Neonの紹介",
      "summary_ja": "Googleの次世代AIモデル「Gemini 4」シリーズの最新ラインナップ、Neonの特徴を解説。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Genie 4 is now available",
      "summary": "",
      "url": "https://deepmind.google/blog/genie-4-is-now-available/",
      "published": "2026-11-19T03:13:42+09:00",
      "title_ja": "Genie 4が利用可能に",
      "summary_ja": "高度な生成能力を備えた最新のAIモデルGenie 4が正式リリースされ、各プラットフォームで利用可能。"
    },
    {
      "lab": "Apple ML",
      "title": "Split-and-Scale Latent 3D Representations",
      "summary": "Latent 3D representations have significantly expanded the capabilities of modern shape modeling, enabling compact encoding of 3D scenes and supporting powerful 3D generative models. Despite this progress, current representations struggle to capture the fine details of complex objects, fundamentally limited by the capacity of their latents. However, scaling latent capacity at training time is computationally expensive and often infeasible under memory limits, and naively increasing the number of latents at inference fails to make effective use of the added capacity. In this paper, we address…",
      "url": "https://machinelearning.apple.com/research/split-scale-latent-3d",
      "published": "2026-11-16T09:00:00+09:00",
      "title_ja": "Split-and-Scale：潜在3D表現の拡張",
      "summary_ja": "メモリ制限下でも詳細な3D形状を表現できるよう、潜在空間の容量を効率的にスケールさせる新手法。"
    },
    {
      "lab": "Google Research",
      "title": "Advancing science & engineering with Antigravity’s /teamwork",
      "summary": "Education Innovation",
      "url": "https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/",
      "published": "2026-11-14T05:47:18+09:00",
      "title_ja": "Antigravityの「/teamwork」で科学とエンジニアリングを推進",
      "summary_ja": "Antigravityプラットフォーム上の協調ツールを活用し、教育や研究における共同作業を強化。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Introducing Gemini 4 Hydrogen",
      "summary": "",
      "url": "https://deepmind.google/blog/introducing-gemini-4-hydrogen/",
      "published": "2026-11-13T03:00:50+09:00",
      "title_ja": "Gemini 4 Hydrogenの紹介",
      "summary_ja": "Gemini 4シリーズの新たなバリエーション、Hydrogenの詳細と新機能についての発表。"
    }
  ]
};
