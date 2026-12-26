window.papersData = {
  "updated_at": "2026-12-26 09:10 JST",
  "arxiv": [
    {
      "id": "2612.40502",
      "title": "The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache",
      "url": "https://arxiv.org/abs/2612.40502",
      "pdf": "https://arxiv.org/pdf/2612.40502",
      "authors": [
        "Lucian Bicsi"
      ],
      "categories": [
        "cs.LG",
        "cs.CL",
        "cs.DC"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 2 figures",
      "hf_upvotes": 10,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "sota"
      ],
      "star_quote": "our 2 KB token retains 98.8-99.3% of exact bf16 on 8-task LongBench, matches bf16 on 32k RULER needle retrieval",
      "signals": [],
      "headline": "全レイヤーのKVキャッシュを2KBに圧縮し直接参照することでメモリ効率と速度を向上",
      "what": "LLMの全レイヤーのKVキャッシュを1トークンあたり2KBのint4コードに圧縮し、Tritonカーネルで直接参照（Direct Attend）する技術です。モデル重みを固定したまま、蒸留ベースの学習で軽量なEncoder/Decoderを構築します。",
      "enables": "Qwen3-4BやLlama-3.1-8Bにおいて精度を99%前後維持しつつ、24GBのGPUで最大64並列の32kシーケンス（200万トークン以上）を処理でき、スループットが2.0〜5.25倍向上しました。",
      "why_it_matters": "KVキャッシュの肥大化という長文コンテキスト推論のボトルネックに対し、量子化とレイヤー間共有を組み合わせることで極めて高い圧縮率と推論速度を両立させています。",
      "tags": [
        "LLM",
        "推論加速",
        "メモリ最適化"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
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
      "id": "2612.40433",
      "title": "DiffTau: Gradients Through Hard-Contact Events via Saltation Matrices for Both Actor and Critic",
      "url": "https://arxiv.org/abs/2612.40433",
      "pdf": "https://arxiv.org/pdf/2612.40433",
      "authors": [
        "Xiaoyong Zhang",
        "Xiyan Liu",
        "Guoyong Mao"
      ],
      "categories": [
        "cs.RO",
        "physics.app-ph"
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
      "star_quote": "saltation matrices carry gradients across each event, so one backward pass supplies exact gradients for both actor and critic.",
      "signals": [],
      "headline": "ハードコンタクト事象を微分可能な行列で処理し強化学習のサンプル効率を向上させるDiffTau",
      "what": "脚式ロボット等のハードコンタクト（剛体接触）を伴うシミュレーションにおいて、接触タイミングの変化が将来の動きに与える影響をSaltation Matrixを用いて正確に微分する手法です。ActorとCriticの両方の勾配計算に正確なイベント時間を反映させることで、高精度な学習を実現します。",
      "enables": "HalfCheetahにおいてSACやPPOを上回る8114の報酬を達成し、PPOと比較して12倍少ないサンプル数かつ35%の時間で同等の性能に到達しました。",
      "why_it_matters": "従来のタイムステップ型シミュレータが無視していた接触時間の変化による勾配の不連続性を解決し、物理的な接触を含む強化学習の効率を飛躍的に高める意義があります。",
      "tags": [
        "強化学習",
        "ロボット工学",
        "微分可能シミュレーション"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.40430",
      "title": "Densely Annealed Importance Sampling: Asymptotic Normality, Adaptive Schedules and Parallel-in-Time Implementation",
      "url": "https://arxiv.org/abs/2612.40430",
      "pdf": "https://arxiv.org/pdf/2612.40430",
      "authors": [
        "Arqam Rizwan Patel",
        "Trevor Campbell",
        "Alexandre Bouchard-C\\^ot\\'e"
      ],
      "categories": [
        "stat.CO",
        "cs.LG",
        "stat.ML"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "84 pages, 8 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "we prove that a single particle's log-normalizing constant estimator is consistent and asymptotically normal in the densely annealed limit",
      "signals": [],
      "headline": "アニーリングステップ数Tのスケーリングにより積分精度を向上させるDAIS",
      "what": "正規化定数推定のためのAnnealed Importance Sampling (AIS)において、粒子の数ではなくアニーリングのステップ数Tを体系的にスケールさせるDensely Annealed Importance Sampling (DAIS)を提案しています。時間並列（Parallel-in-time）実装により、複数のコアでシミュレーションを分割実行可能です。",
      "enables": "困難な積分問題において、既存の最先端AIS手法を最大2桁上回る性能を示し、平均二乗誤差が1/Tで減少することを数学的に証明しました。",
      "why_it_matters": "アニーリングの理論的な収束保証を強化しつつ、並列計算リソースを効率的に活用して高精度な統計的推定を可能にする点に価値があります。",
      "tags": [
        "統計モデリング",
        "サンプリング",
        "機械学習理論"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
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
      "id": "2612.40897",
      "title": "How Many Bits Does Intelligence Need? A Three-Term First-Principles Law Connecting Bit-Plane Arithmetic, Fisher Water-Filling, and Decision Flips",
      "url": "https://arxiv.org/abs/2612.40897",
      "pdf": "https://arxiv.org/pdf/2612.40897",
      "authors": [
        "Keyao Zhang"
      ],
      "categories": [
        "cs.LG",
        "cs.AR",
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "8 pages, 2 figures, 8 tables. Code, standalone 6-second CPU verification script, and 216 archived raw JSON files across 15 domains: https://github.com/z2512690268/allint4_kit",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "deriving a closed-form Three-Term Master Law for the minimum average bit-width b*(M, eps) bounding correctness flips by eps",
      "signals": [],
      "headline": "量子化による意思決定の反転を最小化する「3項マスター法則」の導出と実証",
      "what": "LLMの低ビット量子化において、計算のドリフトと表現の損失を分離し、Fisher情報量やマージン幾何学に基づき最適なビット幅を決定する理論的枠組みを提案しています。固定小数点演算と特定のビットプレーン構成を用いることで、理論通りの精度維持を目指します。",
      "enables": "理論に基づき0.5%の意思決定反転（flips）をターゲットとした際、実測値で0.48%台という極めて正確な予測を実現し、1パラメータあたり約1.19ビットの節約に成功しました。",
      "why_it_matters": "経験則に頼りがちだった量子化プロセスに第一原理に基づく理論を導入し、精度を維持しながらどこまでビット数を下げられるかを予測可能にした点が重要です。",
      "tags": [
        "量子化",
        "LLM",
        "情報理論"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.41432",
      "title": "Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning",
      "url": "https://arxiv.org/abs/2612.41432",
      "pdf": "https://arxiv.org/pdf/2612.41432",
      "authors": [
        "Abdelrahman Elsayed",
        "Ahmed Heakl",
        "Abdelrahman Shaker",
        "Fahad Khan",
        "Salman Khan"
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
      "comment": "29 pages",
      "hf_upvotes": 8,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "Maze-Hard, a written transformer with 20K weights solves 100% of the test mazes, yet gradient descent on the same architecture solves 0%.",
      "signals": [],
      "headline": "LLMにアルゴリズムのステップを重みとして書き込ませるLooped Weight-Space Programming",
      "what": "LLMがテキストとして実行するのが苦手な複雑なアルゴリズムに対し、LLM自身にアルゴリズムの1ステップを実行するTransformerの重みを出力させ、それをループ実行させる手法です。Maze-Hardなどの課題で、従来の勾配降下法では学習困難なパラメータ構成を生成します。",
      "enables": "Maze-Hardにおいて、勾配降下法で学習したモデルが0%の成功率だったのに対し、本手法による2万パラメータのモデルは100,000x100,000サイズの迷路まで一般化し、100%の成功率を達成しました。",
      "why_it_matters": "LLMの「コード生成能力」を「ニューラルネットワークの重み生成」に適用することで、学習では到達できない推論能力をモデルに付与できる可能性を示しています。",
      "tags": [
        "LLM",
        "ニューラルアーキテクチャ",
        "アルゴリズム的推論"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.40458",
      "title": "Rivus: Out of HBM? Serving Infinite Remote CPU KV Cache at Local GPU Speed",
      "url": "https://arxiv.org/abs/2612.40458",
      "pdf": "https://arxiv.org/pdf/2612.40458",
      "authors": [
        "Zhuoran Zhu",
        "Hao Lin",
        "Yida Wang",
        "Yiming Zhou",
        "Quanlu Zhang",
        "Xiuhong Li"
      ],
      "categories": [
        "cs.DC",
        "cs.LG",
        "cs.OS"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 16 figures, 1 table",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Rivus achieves up to 19.9x lower time-to-first-token (TTFT) and up to 3.13x higher prefill-heavy throughput at matched TTFT than three baselines",
      "signals": [],
      "headline": "リモートCPUのKVキャッシュをローカルGPU並みの速度で提供するRivus",
      "what": "GPUのメモリ（HBM）不足を解消するため、リモートCPUメモリにあるKVキャッシュを高速に読み出す分散フレームワークです。RDMA転送の断片化排除や、Prefill計算と転送のオーバーラップ、GPU実行への干渉最小化を組み合わせています。",
      "enables": "全KVキャッシュをリモートに置いた状態で、ローカルGPU利用時の95.4〜99.7%という極めて高いパフォーマンスを維持し、既存手法（Mooncake等）に対し最大19.9倍低いTTFTを達成しました。",
      "why_it_matters": "大規模モデルの長文推論において、高価なGPUメモリに縛られず、安価なCPUメモリを透過的かつ高速に活用できる実用的インフラを提供します。",
      "tags": [
        "LLM",
        "分散システム",
        "インフラ効率化"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.41297",
      "title": "A Polynomial-Time Proportional and Committee-Monotone Rule for Ranked Ballots with Ties and General Constraints",
      "url": "https://arxiv.org/abs/2612.41297",
      "pdf": "https://arxiv.org/pdf/2612.41297",
      "authors": [
        "Stanis{\\l}aw Ka\\'zmierowski",
        "Grzegorz Kwacz",
        "Georgios Papasotiropoulos",
        "Piotr Skowron"
      ],
      "categories": [
        "cs.GT",
        "cs.AI",
        "econ.TH"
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
      "star_quote": "We introduce Purchasing with Adaptive Contributions over Time (in short, PACT), the first rule satisfying Inclusion Proportionality for Solid Coalitions",
      "signals": [],
      "headline": "多様な制約下での比例代表性を保証する多項式時間アルゴリズムPACT",
      "what": "有権者がタイ（同順位）を含むランキングを投票し、かつ選出される候補者セットに複雑な実行可能制約がある場合の選挙ルールです。Purchasing with Adaptive Contributions over Time (PACT)という、多項式時間で動作する新しい選出規則を提案しています。",
      "enables": "任意の実行可能制約下で、Solid Coalitionに対する比例性（IPSC）を満たす世界初の多項式時間アルゴリズムを実現しました。",
      "why_it_matters": "参加型予算編成や多様なカテゴリ制約がある委員会選出において、公平性と計算効率を理論的に両立させた社会的選択理論の成果です。",
      "tags": [
        "アルゴリズム理論",
        "社会的選択理論",
        "AI倫理"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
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
      "id": "2612.41450",
      "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
      "url": "https://arxiv.org/abs/2612.41450",
      "pdf": "https://arxiv.org/pdf/2612.41450",
      "authors": [
        "Yuxuan Zhang",
        "Haoxiang Cao",
        "Weicheng Gu",
        "Weichu Xie",
        "Hao Zhang",
        "Yiwen Xie"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://rsigym.org/",
      "hf_upvotes": 101,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲101"
      ],
      "headline": "AIエージェントが自らの構成要素（ハーネス）を改善できるかを評価するRSIBench",
      "what": "再帰的自己改善（Recursive Self-Improvement, RSI）の第一歩として、AIエージェントがプロンプトやツール利用方法を定義する「ハーネス」自体を自ら修正・評価し、改善を繰り返す能力を測定するベンチマークです。モデルの重みは固定したまま、外側のコードを改善させます。",
      "enables": "Claude Opus 5が未知のタスクに対して+8.33ポイントの性能向上（RSI lift）を示した一方で、GPT-5.5では学習タスクで向上しても未知タスクで低下するなど、モデルによって汎化性能に差があることを明らかにしました。",
      "why_it_matters": "AIが自身を改良し続けるというRSIの構想に対し、現在のモデルがどの程度その能力を備えているかを客観的に評価するためのテストベッドとして機能します。",
      "tags": [
        "AIエージェント",
        "自己改善",
        "LLMベンチマーク"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.41291",
      "title": "3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements",
      "url": "https://arxiv.org/abs/2612.41291",
      "pdf": "https://arxiv.org/pdf/2612.41291",
      "authors": [
        "Yuanhang Xiao",
        "Weijia Zhang",
        "Qiyi Wang",
        "Dongming Zhang",
        "Zetao Lian",
        "Ruiqi Chen"
      ],
      "categories": [
        "cs.SE",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "29 pages, 16 figures, 20 tables. Project page: https://3dgameagentbench.github.io/",
      "hf_upvotes": 97,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲97"
      ],
      "headline": "要件が変化するゲーム制作タスクにおけるコーディングエージェントの評価",
      "what": "ユーザーとの対話を通じて機能の追加や変更が発生する3Dゲーム制作シナリオにおけるコーディングエージェントの性能を評価するベンチマークです。529件のユーザー要求に基づき、変更後も以前の要件が守られているかを厳密にテストします。",
      "enables": "25種類のエージェント構成を評価し、最新の要求に応えつつも過去の要件を壊してしまう（リグレッション）ケースが、全テスト合格Buildのうち約半数（53件中25件）に上ることを特定しました。",
      "why_it_matters": "単発のコード生成ではなく、継続的な開発プロセスにおけるエージェントの信頼性と整合性を評価する必要性を提起しています。",
      "tags": [
        "ソフトウェア工学",
        "AIエージェント",
        "コード生成"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
    },
    {
      "id": "2612.41368",
      "title": "RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents",
      "url": "https://arxiv.org/abs/2612.41368",
      "pdf": "https://arxiv.org/pdf/2612.41368",
      "authors": [
        "Yingxin Li",
        "Mingqiao Liu",
        "Kaiyu Jiang",
        "Yiyang Fan",
        "Muxi Diao",
        "Lele Yang"
      ],
      "categories": [
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 30,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲30"
      ],
      "headline": "エージェントのハーネスを進化させモデル内に蒸留するRSI-Galaxy",
      "what": "エージェントを支えるハーネス（Prompt, Plan, Tool等）を自動で進化（Evolve）させ、大規模なタスク群でスケール（Scale）させた後、その成功トレースをモデルに教師あり微調整で内面化（Internalize）させるフレームワークです。",
      "enables": "Qwen3.6-27Bに内面化することで、AutomationBench等の主要指標で従来のStatic Pass@4（静的なハーネスでの複数回試行）を上回る性能を達成し、成功までの手数を1.67倍短縮しました。",
      "why_it_matters": "外部の複雑な制御コード（ハーネス）に頼らず、その最適化された振る舞いをモデル自身の能力として統合する手法を示しており、汎用エージェントの高度化に寄与します。",
      "tags": [
        "AIエージェント",
        "LLM",
        "ファインチューニング"
      ],
      "fetched_at": "2026-12-26T09:10:59.675347+09:00"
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
    }
  ],
  "hf": [
    {
      "id": "2612.39766",
      "title": "WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?",
      "abstract": "Can AI agents rebuild a website simply by interacting with it? We introduce WebsiteBench, a benchmark of 70 full-stack websites built and reviewed by experts. In each task, an agent has 16 hours to explore a reference website through a browser and build an offline replica that matches its appearance and behavior. The agent can revisit the reference website throughout development but has no access to its source code. We evaluate reconstructions using 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts. Across eight frontier models, overall test pass rates range from 7.3% to 26.1%. The best-performing model, Claude Opus 5.5, passes 71.2% of tests for individual page responses but only 21.8% of tests for interactive workflows. Our trajectory analysis reveals three failure modes: (1) underexploration, (2) failure to implement observed behavior, and (3) early stopping despite substantial time remaining. Agents fail to reproduce 89.7% of the stateful workflows they explore on the reference websites. In a separate experiment on 18 websites, providing Grok 4.6 with human exploration traces increases its mean per-site score from 2.8% to 9.8%. These findings suggest that both discovering how a website works and translating that understanding into working code remain significant challenges for current AI agents. Code and data are available on the project page: https://website-bench.com/",
      "upvotes": 224,
      "github_stars": 1241,
      "github_repo": "https://github.com/TIGER-AI-Lab/WebsiteBench",
      "project_page": "https://website-bench.com/",
      "comments": 11,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.39766",
      "arxiv_url": "https://arxiv.org/abs/2612.39766",
      "title_ja": "WebsiteBench：AIエージェントはブラウザ探索を通じてウェブサイトを再構築できるか？",
      "summary_ja": "70個のサイトでAIによる再現能力を評価するベンチマーク。現時点で最高モデルの成功率は26%に留まる。"
    },
    {
      "id": "2612.37536",
      "title": "Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents",
      "abstract": "Long-term memory systems depend on memory writers to extract and organize important information from interaction history, yet a general-purpose LLM guided by prompts alone struggles to simultaneously control information completeness, structural consistency, and output cost. We present MemoraX-Text-Writer-1.0 (MemoraX W1), a family of dedicated memory-writing models built on Qwen3.5-9B, together with the EvalFramework end-to-end evaluation framework and the MemoraX-MemBench private benchmark. Our models use a unified five-field protocol to produce structured, traceable memories. A content-driven multi-route data pipeline provides supervision for two-stage training. Supervised fine-tuning first produces an SFT model, followed by two sequential reinforcement learning phases that use the same reward formulation combining downstream answer quality with an output-length penalty. The first phase places greater emphasis on answer quality to obtain Quality Writer; the second continues from Quality Writer and places greater emphasis on output-length control to obtain Efficient Writer. On the three internal monitoring sets, the Efficient Writer reduces the total number of serialized memory tokens across valid outputs by 52.1% relative to Quality Writer, while mean offline QA decreases by 3.13 points. During evaluation, we hold the answer model and judge fixed, and assess performance on the private benchmark and eight public benchmarks. Across private and public evaluations, the highest score in each setting is achieved by a MemorySystem instance using either Quality Writer or Efficient Writer. Finally, offline experiments on quality-efficiency unification show that directional preference optimization followed by dual-teacher offline distillation enables a single dense model to switch between Quality and Efficient modes through a system prompt, providing a direction for future deployment.",
      "upvotes": 211,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://www.memoraxai.com/",
      "comments": 7,
      "org": "MemoraX AI",
      "url": "https://huggingface.co/papers/2612.37536",
      "arxiv_url": "https://arxiv.org/abs/2612.37536",
      "title_ja": "MemoraX-Text-Writer-1.0：長期AIエージェントのための専用メモリ書き出しモデル",
      "summary_ja": "対話履歴から重要情報を抽出し、構造化・追跡可能なメモリとして保存するためのQwenベースの専用モデル群。"
    },
    {
      "id": "2612.34628",
      "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
      "abstract": "Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the same cost. For a team, intelligence lies as much in organizing the work as in doing it. Yet most multi-agent systems hand the work to the whole team but leave the organizing to a single mind: a designer who fixes roles, team size, or information flow in advance, or an orchestrator who decides for everyone. In long-horizon tasks, organizing outgrows a single mind just as the work does: the right organization shifts with progress that no designer can foresee and no orchestrator can follow. We introduce Self-Managing Agent Teams (SMAT), in which organizing, like the work itself, belongs to the whole team. Every member holds equal authority to shape the team, deciding when members join, pause, resume, and leave. Every member can also change what the team knows, curating shared context to keep it current. Across ProgramBench, SWE-sweep, and Terminal-Bench 4.1, SMAT surpasses independent runs in aggregate as well as orchestrator-led and fixed-size decentralized teams at no greater cost, beating 32-agent teams by 8.9 points at 43% lower cost on ProgramBench. To test whether agent teams can surpass in hours what human experts build over years, we tasked SMAT with building an SMT solver from scratch: in three hours, it outscored all five SMT-COMP 2026 track winners with up to 147 active agents. As members reorganize the team to fit the work and in turn reshape the work to fit the team, SMAT shows that collective intelligence emerges when organizing becomes as collective as the work itself.",
      "upvotes": 202,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://delicatenorman.github.io/SMAT/",
      "comments": 15,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.34628",
      "arxiv_url": "https://arxiv.org/abs/2612.34628",
      "title_ja": "自己管理型エージェントチームによる集団知能の実現",
      "summary_ja": "固定された役割に頼らず、エージェント自身が組織化と作業を動的に行うことで、複雑な長期タスクを解決する手法。"
    },
    {
      "id": "2612.31362",
      "title": "Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges",
      "abstract": "The pursuit of spatial intelligence, i.e., enabling agents to perceive, represent, reason about, and act within complex environments, is a foundational pillar on the path toward Artificial General Intelligence (AGI). From embodied perception to multimodal understanding and interactive world modeling, spatial intelligence spans a broad range of research domains and applications. This handbook offers a systematic and forward-looking overview of spatial intelligence, bridging insights across computer vision, natural language processing, 3D/4D modeling, robotics, and cognitive reasoning. We organize it into five parts. Part I motivates why spatial intelligence matters now, traces how the representation of space has evolved, and gives a working definition. Part II lays the groundwork in Spatially Aware Representation, where we study representations across single modalities (2D, 3D, 4D, language, audio, etc.) and their cross-modal alignment. Part III follows the full pipeline from Perception to Generation, including perception (e.g., detection, segmentation), reasoning (e.g., symbolic, geometric, LLM-driven), and generation (e.g., scene, video, world synthesis). Part IV turns to Applications, spanning embodied agents, virtual/augmented realities, geo-spatial systems, biomedical domains, intelligent assistants, and further fields such as construction, sports, and cultural heritage. Finally, Part V, Discussions and Futures, examines what spatial intelligence requires and discusses research gaps, benchmarking, and directions for real-world deployment. By synthesizing principles from AI, cognitive science, and spatial computing, this handbook aims to serve as both a reference for researchers and a practical guide for developers. We hope it inspires work toward building agents and systems that are spatially aware, robustly generalizable, and deeply grounded in real-world interactions.",
      "upvotes": 157,
      "github_stars": 46,
      "github_repo": "https://github.com/spatial-agi/awesome-spatial-intelligence",
      "project_page": "https://spatial-agi.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31362",
      "arxiv_url": "https://arxiv.org/abs/2612.31362",
      "title_ja": "空間知能：基礎、アーキテクチャ、方法論、応用、および課題",
      "summary_ja": "コンピュータビジョンからロボティクスまでを網羅し、エージェントが空間を認識・推論・操作する空間知能の総合的展望。"
    },
    {
      "id": "2612.18102",
      "title": "CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery",
      "abstract": "LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is limited by its data sources: evaluations on known CVEs risk pre-training contamination, and existing synthetic corpora often lack realism. More fundamentally, with inflexible designs and outcome-only evaluation, prior benchmarks mostly reveal which models find more vulnerabilities, while providing limited insight into why auditing agents find some and miss others. We introduce CyberPlayground, a controllable, realistic, and challenging benchmark to systematically evaluate repository-level agentic vulnerability discovery. CyberPlayground comprises 178 audit tasks and 501 synthesized vulnerabilities across 90 real-world open-source projects. Rather than transplanting known CVEs, which is constrained by their limited portability and fixed patterns, CyberPlayground synthesizes novel vulnerabilities, from local flaws to project-level flaws that require agents to connect clues scattered across the codebase, and systematically verifies their realism. This synthesis offers considerable flexibility in where vulnerabilities reside, what patterns they exhibit, and how coexisting ones interact, enabling us to curate a multi-dimensional benchmark to analyze how each of these factors shapes agentic auditing behavior. Evaluating 9 frontier models on CyberPlayground shows that it remains unsaturated, with even the strongest model scoring only 61.7% verified recall. Our multi-dimensional analysis exposes key structural bottlenecks across exploration scaling, vulnerability identification, and audit exhaustiveness, revealing that current agentic auditing paradigms still leave substantial model capability untapped.",
      "upvotes": 131,
      "github_stars": 123,
      "github_repo": "https://github.com/cyberplayground-bench/cyberplayground",
      "project_page": "https://cyberplayground-bench.github.io/",
      "comments": 4,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.18102",
      "arxiv_url": "https://arxiv.org/abs/2612.18102",
      "title_ja": "CyberPlayground：リポジトリレベルのエージェント向け脆弱性発見ベンチマーク",
      "summary_ja": "現実的かつ制御可能な178のタスクを通じ、リポジトリ全体を監査するAIエージェントの脆弱性発見能力を評価する。"
    },
    {
      "id": "2612.12272",
      "title": "Demystifying Thinking With Images",
      "abstract": "Thinking With Images (TWI) -- grounding a region, focusing on it through a cropped view, and referring to that view in subsequent reasoning -- is now a standard component of multimodal intelligence. With supervised fine-tuning (SFT) and reinforcement learning (RL), TWI consistently improves performance across a wide range of benchmarks. Despite its effectiveness, the mechanism behind these improvements is poorly understood. In this work, we demystify TWI by systematically ablating each of its components at test time, during SFT and during RL across three representative frameworks (Thyme SFT, DeepEyes and Chain-of-Focus), on thirteen benchmarks and on a set of images evaluated at controlled resolutions, and further examine the reduced-input RL recipe of HART. Our findings narrow the scope of this paradigm. (i) On general benchmarks a trained model is on average at least as accurate without TWI, and on high-resolution images it retains most of the gain from grounding alone, without depending on the content of focus. (ii) Given a minimum input resolution to locate grounding, the performance gain of TWI grows with the resolution gap between the input image and the maximum pixels the focus step can provide. (iii) Proper crop feedback after grounding during training is required to improve grounding ability and retain the comparative advantage of TWI on high-resolution benchmarks. (iv) Current models use grounding regardless of need, with most grounding done on questions that they already answer correctly. Finally, controlled changes to training, made one level at a time in Thyme SFT and in RL with a reduced input, show that training the model to use grounding only where the input lacks detail reduces grounding with little or no loss of accuracy. Together, these findings recast TWI as a learned resolution gap-filling strategy rather than a general reasoning scaffold.",
      "upvotes": 127,
      "github_stars": 3,
      "github_repo": "https://github.com/Irisicy4/DemystifyingTWI",
      "project_page": "https://irisicy4.github.io/DemystifyingTWI/",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2612.12272",
      "arxiv_url": "https://arxiv.org/abs/2612.12272",
      "title_ja": "画像による思考（TWI）の解明",
      "summary_ja": "画像領域の抽出と参照を行うTWIの効果を体系的に分析し、SFTやRLにおける各要素の寄与を明らかにする研究。"
    },
    {
      "id": "2612.33656",
      "title": "Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality",
      "abstract": "Text-code embeddings underpin modern code intelligence systems, but progress in this area is held back by a systemic problem: code retrieval benchmarks routinely treat valid alternative implementations as negatives, making cross-model comparison unstable and depressing measured performance. In a six-benchmark audit of 11{,}861 sampled query-code pairs, between 58.9% and 92.6% of candidates marked as relevant by GPT-5.4 are absent from the original positive labels. To address this evaluation inconsistency, we adopt a unified protocol in which a single LLM judge re-annotates the top-10 retrieved candidates for every model under a fixed prompt, replacing heterogeneous annotation protocols with a consistent semantic standard. Applying a related idea at training time, we use a smaller LLM-supervised reranker to construct MegaCode, the largest semantically curated dataset for code search to date, with 193M positive (text, code) pairs, roughly an order of magnitude larger than prior curated corpora, and train a family of embedding models on it at four scales (0.5B-7B) with contrastive learning. Under the unified LLM-judged protocol, our fine-tuned 0.5B model achieves a higher average MRR@10 than the evaluated prior open code-retrieval embeddings with up to 8B parameters, while the fine-tuned 7B model outperforms the strongest baseline by 4.6 points.",
      "upvotes": 115,
      "github_stars": 4,
      "github_repo": "https://github.com/GigaCode-AI/MegaCode-Embeddings",
      "project_page": "https://huggingface.co/collections/GigaCode/megacode",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2612.33656",
      "arxiv_url": "https://arxiv.org/abs/2612.33656",
      "title_ja": "隠れた正解：コード検索ベンチマークがモデル品質を過小評価する理由",
      "summary_ja": "既存評価の不備により正解が不正解とされている問題を指摘し、LLMによる再アノテーションで安定した評価法を提案。"
    },
    {
      "id": "2612.41450",
      "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
      "abstract": "Recursive self-improvement (RSI) rests on a simple loop: an AI system improves itself, and each updated version repeats the process. As agent harnesses increasingly shape how language models use context, tools, and feedback, evolving those harnesses offers a plausible near-term way to realize this loop. But can today's agents improve their own harnesses? Do these gains generalize to unseen tasks? Which harness changes help? To answer these questions, we introduce RSIBench, a benchmark that tests whether agents can improve their own harnesses. At each round, an agent uses task trajectories to revise its open-source Pi harness, while the model weights remain fixed. If a harness revision improves performance on training tasks, it replaces the current harness. The agent then uses the revised harness to solve tasks and propose the next revision. Unlike most prior work, we evaluate the final harness on held-out tasks. We evaluate seven models on 100 tasks across Terminal, Environment Learning, Software Engineering, and Science. We define RSI lift as the final harness's held-out score minus the initial harness's held-out score. Claude Opus 5 achieves an RSI lift of +8.33 percentage points (pp) across all held-out tasks. However, for GPT-5.5, the overall gain is small (+0.55 pp) and uneven: it improves on Science training tasks but loses 8.33 pp on held-out tasks, and cross-domain transfer varies across source-target pairs, underscoring the importance of evaluating RSI on held-out tasks. Overall, RSIBench provides an empirical testbed for a concrete step toward RSI: whether a model can revise its own harness under an inherited loop and generalize those gains to unseen tasks. Code and data are available on the project page: https://rsigym.org/",
      "upvotes": 101,
      "github_stars": 9,
      "github_repo": "https://github.com/AgentExams/RSIBench",
      "project_page": "https://rsigym.org/",
      "comments": 1,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.41450",
      "arxiv_url": "https://arxiv.org/abs/2612.41450",
      "title_ja": "RSIBench：AIエージェントは自らの実行基盤を改善できるか？",
      "summary_ja": "エージェントが自身のハーネス（実行基盤）を再帰的に修正し、モデルの重みを変えずに性能向上を図れるかを試す指標。"
    },
    {
      "id": "2612.36899",
      "title": "WorkX: A Privacy-first and Cost-efficient AI Assistant",
      "abstract": "As desktop agents become increasingly integrated into everyday workflows, their reliance on cloud inference raises concerns about data privacy and inference costs. Recent advances have enabled on-device models to handle a wide range of desktop tasks. However, complex, long-horizon tasks often require the complementary capabilities of local and cloud models. We present WorkX, a desktop agent that integrates on-device and cloud inference. At each turn, WorkX selects a model based on reasoning complexity and anticipated tool use. WorkX maintains model-specific working contexts over a shared execution history, enabling incremental context updates across model switches under different token budgets. Building on this shared history, the desktop client provides a unified view of tool calls and generated artifacts, allowing users to steer ongoing tasks in real time. To sustain efficient inference within the computational and thermal limits of consumer devices, WorkX combines mixed-precision quantization, speculative decoding, hierarchical state caching, and adaptive thermal control. We compare hybrid and cloud-only inference across nine simulated multi-turn conversations. Hybrid inference reduces cloud token consumption by 42.61% and estimated API charges by 38.05%, while the mean composite score decreases from 95.53 to 86.44. In separate on-device tests, our optimizations yield decoding speedups of 2.83x on LFM3-1.7B and 3.40x on MiniCPM-V-4.7-35B-A3B over their respective BF16 baselines. These results suggest that local-cloud collaboration can help desktop agents balance task performance and inference efficiency.",
      "upvotes": 100,
      "github_stars": 94,
      "github_repo": "https://github.com/AMAP-ML/WorkX",
      "project_page": "https://workx-app.pages.dev",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.36899",
      "arxiv_url": "https://arxiv.org/abs/2612.36899",
      "title_ja": "WorkX：プライバシーを重視したコスト効率の高いAIアシスタント",
      "summary_ja": "ローカルモデルとクラウドモデルをタスクの複雑さに応じて動的に切り替え、プライバシー保護と低コストを実現。"
    },
    {
      "id": "2612.41291",
      "title": "3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements",
      "abstract": "Coding agents can now turn natural language descriptions into playable 3D games. Over many turns of dialogue, users add new requirements and revise or withdraw earlier ones. Testing the latest request can miss a broken feature. Reusing every earlier test can penalize a change the user requested. We introduce 3DGameAgentBench, a benchmark that follows 65 browser-based 3D games through 529 user requests. For each saved build, the request history determines which behaviors to test and what each test should expect. We rank agents on the delivered games and replay selected tests across builds to determine when failures first appear and whether requested changes persist. Among 25 agent configurations, the top two switched places when we added tests for earlier requirements still in force. We evaluated 1,525 builds with both earlier and final-turn tests. Of the 53 that passed every final-turn test, 25 failed at least one earlier test. In a separate study of 19 rule changes, 72 of 76 runs met the new rule when it took effect. All 72 met it at every subsequent check through delivery.",
      "upvotes": 97,
      "github_stars": 16,
      "github_repo": "https://github.com/suyoumo/3DGameAgentBench",
      "project_page": "https://3dgameagentbench.github.io/",
      "comments": 1,
      "org": "3dgameagentbench",
      "url": "https://huggingface.co/papers/2612.41291",
      "arxiv_url": "https://arxiv.org/abs/2612.41291",
      "title_ja": "3DGameAgentBench：変化するゲーム要件下でのコーディングエージェント評価",
      "summary_ja": "529件の追加・修正要求を含む3Dゲーム開発を通じ、AIが仕様変更に柔軟に対応しつつ品質を維持できるかを測定。"
    },
    {
      "id": "2612.37079",
      "title": "Parallelizing Flows for One-Pass Action Generation",
      "abstract": "Flow-based robot policies generate high-quality actions, yet iterative denoising bottlenecks their closed-loop responsiveness. Existing methods accelerate generation by reducing computation, sacrificing either generality or quality. We instead scale test-time computation within a single forward pass, denoising multiple timesteps in parallel. Such parallelism, however, conflicts with the sequential nature of denoising. Our key insight is to amortize the sequential denoising process across replanning steps, enabling the parallel computation of successive action chunks within each forward pass. In this paper, we present OneFlow, a universal framework for one-pass action generation of any pretrained flow-based robot policy. Specifically, OneFlow maintains a rolling pipeline of action chunks at staggered noise levels. At each replanning step, it advances the chunks in parallel with a single forward pass, fully denoising the final chunk for execution. As execution progresses, OneFlow introduces streaming alignment to slide the chunks along the advancing action horizon and parallel reconstruction to update them with the latest observation. To further accelerate inference, we introduce a system-level execution engine optimized for our parallel denoising pipeline. Experiments on RoboTwin, SimplerEnv, and RoboMimic demonstrate that OneFlow matches or exceeds multi-step task performance with a single forward pass across flow-matching policies, vision--language--action models, and world action models. With the execution engine, OneFlow+ delivers up to 30times end-to-end action-generation speedups relative to native implementations, reducing latency to 9.77 ms for GR00T N1.7 and 16.62 ms for Fast-WAM.",
      "upvotes": 94,
      "github_stars": 94,
      "github_repo": "https://github.com/ky-ji/OneFlow",
      "project_page": "https://ky-ji.github.io/oneflow/",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.37079",
      "arxiv_url": "https://arxiv.org/abs/2612.37079",
      "title_ja": "ワンパス行動生成のための並列化フロー",
      "summary_ja": "ロボット制御の逐次的なデノイジングを並列化する「OneFlow」を提案し、品質を維持したままリアルタイムな応答を実現。"
    },
    {
      "id": "2612.35593",
      "title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction",
      "abstract": "Computer-use agents (CUAs) are moving toward real-time human-AI desktop collaboration. However, existing open-source CUAs remain turn-based and rely on heavyweight reasoning, failing to meet real-time requirements, whereas emerging full-duplex multimodal models (e.g., MiniCPM-o 4.5) are designed primarily for spoken dialogue and fall short on desktop tasks. This paper presents MiniSkydive, a training-free full-duplex agent for real-time computer use and interaction. MiniSkydive is based on three core designs. First, we decouple continuous audio-visual perception from action execution, allowing the agent to act proactively as the user speaks and respond immediately to interruptions. Second, we unify fast execution (System 1) and slow reasoning (System 2) over a shared context, combining low-latency GUI control with on-demand deliberate planning. Third, we pair a compact rolling context with on-demand recall of raw interaction history, bounding context length without losing memory details. Coupling these designs enables responsive desktop collaboration and reliable long-horizon computer use. We conduct experiments to validate the effectiveness of MiniSkydive. On desktop tasks, MiniSkydive matches deliberative CUAs on OSWorld-Verified with 18.4% fewer steps while surpassing the real-time CUA Freefall by 28.1%. On our controlled real-time benchmark Skydive-Arena, we reveal a clear gap between current open-source agents and closed-source Skydive, yet MiniSkydive still surpasses the real-time CUA Open-Skydive by 22.6% in normalized score. For streaming interaction on OmniInteract, it outperforms all full-duplex and omni-modal baselines (e.g., Gemini 2.5 Flash Live and MiniCPM-o 4.5) by at least 12.9% in Global IA-QTF1, delivering a more responsive and reliable user experience.",
      "upvotes": 92,
      "github_stars": 1364,
      "github_repo": "https://github.com/MiG-NJU/MiniSkydive",
      "project_page": "https://miniskydive.github.io/",
      "comments": 6,
      "org": "Nanjing University",
      "url": "https://huggingface.co/papers/2612.35593",
      "arxiv_url": "https://arxiv.org/abs/2612.35593",
      "title_ja": "MiniSkydive：リアルタイムなコンピュータ操作のためのオープンソース全二重エージェント",
      "summary_ja": "知覚と行動を分離することで、人間の発話や割り込みに即座に反応しながらPC操作を行える全二重型のAIエージェント。"
    },
    {
      "id": "2612.31363",
      "title": "Delta3R: Delta Memory for Streaming 3D Reconstruction",
      "abstract": "Streaming 3D reconstruction recovers camera poses and scene geometry online from video streams. Its central challenge is to preserve long- and short-range geometric evidence with bounded memory and per-frame computation, while limiting error accumulation over long sequences. To address this challenge, we present Delta3R, a streaming reconstruction model built around Frame-wise Delta Attention (FDA). FDA jointly updates a fixed-size recurrent state using all tokens in an incoming frame, with content-adaptive write strengths. This frame-wise delta rule enables bidirectional intra-frame interaction while preserving cross-frame causality. Equipped with the bespoke chunkwise update implementation, it reduces module-level peak memory by approximately 40% compared with token-wise KDA. Anchored sliding-window attention complements recurrent memory with local correspondence, while intermediate camera supervision and residual relative pose refinement support geometric feature learning and trajectory estimation. On the extended SpatialBench Dense benchmark covering 119 scenes from 16 datasets, Direct Mode already surpasses competing streaming and optimization-based methods in AUC@30, depth accuracy, and point-cloud F-Score, improving these metrics by 2.6, 9.7, and 4.6 percentage points, respectively, over the strongest competing result for each metric. Additional reconstruction results are presented in the supplementary videos.",
      "upvotes": 86,
      "github_stars": 143,
      "github_repo": "https://github.com/Wang-pengfei/WorldMirror-3",
      "project_page": "https://dekuliutesla.github.io/delta3r.github.io/",
      "comments": 3,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.31363",
      "arxiv_url": "https://arxiv.org/abs/2612.31363",
      "title_ja": "Delta3R：ストリーミング3D再構成のためのデルタメモリ",
      "summary_ja": "動画からオンラインで3D再構成を行う際、デルタアテンションを用いてメモリ消費を抑えつつ長期的な一貫性を保持。"
    },
    {
      "id": "2612.31967",
      "title": "Organizational AGI: From Autonomous Agents to Self-Evolving Organizations",
      "abstract": "Human civilization achieves major breakthroughs in science, engineering, and global commerce not through isolated individuals, but through lasting organizations whose clear roles, shared memory, and operating rules outlive any single member. By contrast, modern AI research still concentrates capability inside standalone foundation models or wires prompted agents into temporary chat pipelines with fixed roles. While effective on short tasks, static pipelines break down over long horizons: context disappears across sessions, unchecked edits to shared files or databases trigger cascading errors, and replacing one agent erases unwritten teamwork habits. Bridging organization-centered multi-agent design with foundation models, this paper formulates Organizational AGI, shifting the target of general intelligence from a single model to a persistent, self-evolving agent organization that adapts its roles, communication structure, shared memory, and collaboration rules under strict safety controls. We formalize five organizational work levels, a two-axis maturity framework separating organizational autonomy from operational assurance, a four-module reference architecture covering collective cognition, environment execution, organization coordination, and safety governance, and a cost-benefit self-evolution objective ensuring structural updates earn back communication and human review costs. Quantitative analysis across 210 agent architectures and benchmarks shows that adapting communication structures, updating coordination code from past runs, and storing shared collaboration rules help teams outperform fixed pipelines and retain performance when agents are replaced. Even so, sharp accuracy drops on complex enterprise tasks and multi-year simulations show that building reliable long-lived agent organizations remains a major open challenge.",
      "upvotes": 78,
      "github_stars": 36,
      "github_repo": "https://github.com/NoetixAI/awesome-org-agi",
      "project_page": "",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31967",
      "arxiv_url": "https://arxiv.org/abs/2612.31967",
      "title_ja": "組織的AGI：自律エージェントから自己進化型組織へ",
      "summary_ja": "単発のエージェントではなく、役割や共有メモリ、ルールを持つ永続的な「組織」としてのAIを構築し、長期タスクを遂行。"
    },
    {
      "id": "2612.32186",
      "title": "ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM",
      "abstract": "Hybrid language models interleave fixed-size linear recurrence with softmax attention to bound long-context KV-cache memory during serving. Yet evicting historical KV entries while retaining valid recurrent states drives hybrid models into severe repetition loops, whereas pure-attention controls remain stable. Across nine hybrid families, we find that a zero initial linear state maps any boundary word to a shared sink key and a non-zero sink value. Carrying either short-convolution or recurrent state across an eviction seam erases this trigger and strips the boundary sink across layers. Because downstream recurrent layers also depend on that non-zero sink value, zero-value virtual sinks that work on pure Transformers still induce state drift in hybrid models. This diagnosis leads directly to ReSink, a training-free rule that evaluates only the boundary token from a zero linear state while passing prefix states to all subsequent tokens. ReSink uses no extra KV slots or special tokens, avoids RoPE drift on pinned sinks, and adds under 0.7% latency overhead. Across seven KV eviction policies, three sparse routers, long-video QA, and mid-CoT reasoning, ReSink consistently outperforms prior sink remedies without extra KV slots. It maintains stable perplexity and loop-free generation up to 1M tokens, and integrates directly into unmodified vLLM and SGLang to substantially improve valid goodput.",
      "upvotes": 72,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 1,
      "org": "",
      "url": "https://huggingface.co/papers/2612.32186",
      "arxiv_url": "https://arxiv.org/abs/2612.32186",
      "title_ja": "ReSink：ハイブリッドLLMにおけるリカレント状態の保持がアテンションシンクを損なう理由",
      "summary_ja": "線形回帰とアテンションを組み合わせたモデルで、履歴削除時に特定のトリガーが消え、繰り返しループに陥る現象を解明。"
    },
    {
      "id": "2612.32044",
      "title": "Concentrated Gradients Amplify Forgetting: Dominant-direction Projection for Continual Multimodal Learning",
      "abstract": "Multimodal Large Language Models (MLLMs) trained on sequential tasks suffer from catastrophic forgetting. We study this problem in LoRA-based multimodal continual instruction tuning. By analyzing the diagonal Fisher information of LoRA parameters, we find that forgetting is amplified not merely by shared high-sensitivity parameters across tasks, but by the concentration of updates on those shared parameters, i.e., some tasks distribute their change uniformly across parameters, while others pack most of it into a narrow subset, causing disproportionate interference on the parameters that prior tasks depend on. We further observe that this concentration manifests in the dominant directions of recent gradients. Based on this insight, we propose Dominant-direction Gradient Projection (DiGPro), which maintains a short buffer of recent gradient directions, extracts their dominant subspace with adaptive rank selection, and attenuates the parallel component for each optimizer step. Crucially, DiGPro requires no prior-task data or stored subspaces, operating on the current gradient history. Experiments on cross-modal and vision-centric continual learning benchmarks show DiGPro consistently reduces forgetting and attains competitive final results. Project repository: https://github.com/AMAP-ML/DiGPro.",
      "upvotes": 64,
      "github_stars": 67,
      "github_repo": "https://github.com/AMAP-ML/DiGPro",
      "project_page": "",
      "comments": 4,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.32044",
      "arxiv_url": "https://arxiv.org/abs/2612.32044",
      "title_ja": "濃縮された勾配が忘却を増幅させる：継続的多モーダル学習のための支配方向投影",
      "summary_ja": "一部のタスクが特定のパラメータに更新を集中させることが破滅的忘却を招くことを発見し、その干渉を抑える手法を提案。"
    },
    {
      "id": "2612.35112",
      "title": "med-e1: Towards Building Action Infrastructure for Medical Agents by Recursive Self-Improvement",
      "abstract": "Tackling a clinical task often requires a medical agent to consult reference sources and to judge whether their recommendations apply to the patient at hand. The sources, the tools that reach them and the clinical skills that guide their use form the agent's action infrastructure. However, building and maintaining such infrastructure by hand becomes impractical as an agent covers more specialties and tasks. To address this, we present med-e1, a plugin library that pairs stepwise clinical skills with 15 tools for consulting 75 reference sources, and the evolution engine that built it through plugin-level recursive self-improvement. Specifically, a step proposer reads a task agent's sessions and edits the plugins, using sources that human supply on request, and validation tasks periodically decide whether the edited library is kept or rolled back. An outer proposer further revises the strategy that guides later step proposers, which lets the evolution mechanism evolve itself. The engine also guards against fitting plugins to individual tasks and isolates roles and services. Evolved with Qwen3.8-27B, med-e1 consistently improves the agent on MedXpertQA, HealthBench Professional, and MentalHealthBench over the same agent without plugins. The evolved plugins also transfer to base models from several other model families. These results show that integrating generalizable medical plugins is an effective way to improve the performance of medical agents. We release the engine and the plugin library, and hope to build an open ecosystem of action infrastructure for medical agents together with the community.",
      "upvotes": 62,
      "github_stars": 59,
      "github_repo": "https://github.com/uni-medical/med-e1",
      "project_page": "https://uni-medical.github.io/med-e1/",
      "comments": 2,
      "org": "University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.35112",
      "arxiv_url": "https://arxiv.org/abs/2612.35112",
      "title_ja": "med-e1：再帰的自己改善による医療エージェントのための行動基盤の構築",
      "summary_ja": "75の医療情報源を扱う15のツールとスキルを、AIが自身の試行錯誤を通じて自動で構築・進化させるライブラリ。"
    },
    {
      "id": "2612.10994",
      "title": "Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents",
      "abstract": "Environment scaling expands the set of executable tasks available for training terminal agents. We introduce Recursive Task Evolution (RTE), which uses a model's attempts on existing tasks to decide what to build next. A terminal agent's attempts can reveal operations it misses and intermediate states where it could use more practice. Recursive Task Evolution uses these signals to decide what new training tasks should require and where they should begin. Skill grafting adapts an existing task to require a skill the model struggles to apply, while state grafting builds a new task from an intermediate state the model reached. Tasks constructed in one round can seed the next. An Environment Builder implements each change, and a separate Verifier Author writes tests from the public instructions and the resulting environment. We perform two rounds of evolution and use in total 5.8k reviewed trajectories for supervised fine-tuning. On Terminal-Bench 2.1, Qwen3.5-27B's pass@1 rises from 42.70% to 62.64% and its pass@4 from 61.80% to 76.40%.",
      "upvotes": 62,
      "github_stars": 3,
      "github_repo": "https://github.com/Recursive-Task-Evolution/recursive-task-evolution.github.io",
      "project_page": "https://recursive-task-evolution.github.io/",
      "comments": 2,
      "org": "HUAWEI Noah's Ark Lab",
      "url": "https://huggingface.co/papers/2612.10994",
      "arxiv_url": "https://arxiv.org/abs/2612.10994",
      "title_ja": "再帰的タスク進化：エージェント主導の学習用タスク構築",
      "summary_ja": "エージェントが自身の苦手な操作や中間状態を分析し、自らに適した練習用タスクを自動生成して学習効率を高める手法。"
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
      "title_ja": "動画生成モデルは本当に推論を学習できるか？",
      "summary_ja": "事後学習により推論能力が向上するかを検証。既存モデルはほぼ不可能だが、事後学習で一部般化するも限界があることを示す。"
    },
    {
      "id": "2612.35514",
      "title": "Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots",
      "abstract": "We study agentic humanoid robot learning through self-improving motion synthesis, leveraging coding agents' reasoning, tool use, and continual learning. Our approach rests on three insights: (1) high-DoF whole-body motion can be produced by editable code, (2) comparing kinematic references with physical execution reveals kinematic-dynamic mismatches, and (3) language-only recursive self-improvement distills verified reflections, tools, and skills into transferable context without weight updates. We present SIMON, built on code as self-improving motion synthesis: it writes 50 Hz whole-body motion programs, executes them via a physical verifier (our odometry-aware global tracker HERO-S), diagnoses failures, and distills skills. From scratch, with language specifications and no motion priors or walking policy, SIMON solves 98.4% of 1,856 simulated scenes in one session/group (100.0% across eight), beating a learned-walking agent (76.5%) and a local tracker (56.6%). Transferred context lifts first-attempt manipulation success from 34.7% to 77.3% (vs. 20.7% isolated). On public benchmarks with onboard vision, zero demos, and zero weight updates, SIMON solves 89/90 SIMPLE layouts agent-free over HERO-S (90/90 online, vs. 87/90 ATLAS, 84/90 best 100-demo policy) and reaches 48.3% on 40-task HumanoidDojo under disclosed low-level control (vs. 30.8% best 50-demo policy; 48.8% vs. 4.8% GPT-6-Astra on default starts). Beyond simulation, SIMON enables three applications: compiling skills into an agent-free generator yields ~600K episodes for agentic sim-to-real (53/60 real trials); running on hardware without simulation enables test-time RGB-D learning across six two-stage tasks (60.0% over 10 trials/task; 54.0% on five unseen tasks without task priors); and rollout revision improves agentic motion retargeting by +2.1% to +4.8%.",
      "upvotes": 60,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://simon-agentic-humanoid.github.io/",
      "comments": 2,
      "org": "Amazon Frontier AI & Robotics",
      "url": "https://huggingface.co/papers/2612.35514",
      "arxiv_url": "https://arxiv.org/abs/2612.35514",
      "title_ja": "SIMON：ヒューマノイドロボットのための自己改善型モーション合成",
      "summary_ja": "コード生成と物理検証を繰り返し、重み更新なしで全身運動プログラムを自律的に改善・学習するエージェントフレーム。"
    },
    {
      "id": "2612.39625",
      "title": "Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence",
      "abstract": "As LLM-based agents take on long-horizon tasks in real-world environments, advancing the capability-safety frontier at compact model scales remains challenging. Stronger competence does not ensure safe execution, while safety alignment often incurs a safety tax of over-refusal and capability regressions. We introduce Agent-Venus, a family of intrinsically safe Mixture-of-Experts agents (Agent-Venus-125BA6B and Agent-Venus-35BA3B) spanning diverse agentic domains alongside corresponding execution and content safety. For capability construction, a tri-engine recursive self-improvement loop uses recurring failures and costly successes to co-evolve verifiable environments, execution harnesses, and process-audited supervision. On the same executable environments, counterfactual controls over intent, evidence, and permission under a unified safety taxonomy train agents to enforce risk and authorization boundaries while completing safe work. We consolidate these signals through three-stage post-training combining early safety exposure, turn-level loss masking, and compact safety annealing, supported by a 256K-context multimodal stack on domestic AI accelerators. Across 20 capability benchmarks, Agent-Venus-125BA6B outperforms all evaluated baselines on 18 with 6B active parameters while cutting generated tokens on 12 of 16 matched-harness benchmarks versus its backbone (up to 61.7%). On safety, both Agent-Venus models outperform all evaluated baselines on the 10-benchmark agentic behavioral safety aggregate while preserving high task utility, and lead all evaluated open-weight models on our locally reproduced Artificial Analysis Safety Index v1.",
      "upvotes": 56,
      "github_stars": 67,
      "github_repo": "https://github.com/inclusionAI/Agent-Venus",
      "project_page": "https://www.inclusion-ai.org/Agent-Venus/",
      "comments": 3,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.39625",
      "arxiv_url": "https://arxiv.org/abs/2612.39625",
      "title_ja": "Agent-Venus：効率的なエージェント知能における能力と安全性のフロンティア拡大",
      "summary_ja": "安全性を損なわず高性能を実現するMoEベースのAI群。失敗から学ぶ自己改善ループにより高い実行能力と安全性を両立。"
    },
    {
      "id": "2612.34550",
      "title": "Ichnia: From General to Medical Deep Research",
      "abstract": "Deep research agents search iteratively to answer factual questions or synthesize evidence from multiple sources into reports. In medicine, these agents must assess the strength and applicability of evidence and determine when new findings warrant revising scientific understanding or clinical recommendations. We introduce Ichnia, a family of 35B-A3B agents for general (Ichnia-base) and medical (Ichnia-med) deep research. To preserve key information across context compression, both agents maintain a structured research state that records candidate answers, supporting and conflicting evidence, and open questions. Each state update is checked against tool outputs to maintain consistency and source traceability. Training combines supervised fine-tuning and reinforcement learning on multi-step research tasks, with trajectories selected for factual accuracy, evidence support, and search quality. Ichnia-med additionally draws on medical literature curated for relevance and timeliness and receives specialized training in medical evidence synthesis. Ichnia-base led agents below 40B parameters across six general benchmarks, scoring 88.1% on BrowseComp and 63.5% on the text-only subset of Humanity's Last Exam with tools. Ichnia-med scored 52.4/100 on MedProbeBench for guideline generation and 20.8/100 on GuideEvo-Bench for guideline revision, leading compact agents and outperforming two of three larger open-weight models on each benchmark. Analysis of execution traces showed that Ichnia reformulated queries in response to new clues and adjusted the balance between search and reading across tasks. We will open-source Ichnia-base and release a subset of our training data to support further research on medical evidence synthesis and guideline updates, helping connect emerging medical evidence with clinical practice.",
      "upvotes": 53,
      "github_stars": 34,
      "github_repo": "https://github.com/AQ-MedAI/Ichnia",
      "project_page": "",
      "comments": 1,
      "org": "AQ",
      "url": "https://huggingface.co/papers/2612.34550",
      "arxiv_url": "https://arxiv.org/abs/2612.34550",
      "title_ja": "Ichnia：一般から医療までのディープリサーチエージェント",
      "summary_ja": "証拠の妥当性を評価し、矛盾する情報も構造化して管理することで、高度な医学的根拠の統合を可能にする研究用モデル。"
    },
    {
      "id": "2612.39353",
      "title": "Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate",
      "abstract": "We present Multivac-RSI, a platform for general recursive self-improvement aimed at evolving arbitrary objects toward diverse objectives. Acting as a mediated bridge between improvement algorithms and experimental environments, the platform pairs a Unified Loop with a Unified Gate. The Unified Loop supports flexible composition and dynamic rewriting of evolutionary algorithms. Its self-similar recursive nesting further enables agents to iterate on their own improvement methods. The Unified Gate provides controlled access to heterogeneous devices and operating environments. This standardized boundary guarantees safe execution and reliable evaluation across diverse tasks. We validate Multivac-RSI across multimodal channels (text, image, video, and audio) and heterogeneous devices (CPUs, GPUs, KVM desktops, containers, and 3D simulators). Experiments spanning scientific discovery, computer use, embodied manipulation, and network optimization demonstrate both live self-adjustment of evolutionary algorithms and seamless integration of diverse scenarios.",
      "upvotes": 47,
      "github_stars": 37,
      "github_repo": "https://github.com/biuboomc/Multivac-RSI",
      "project_page": "https://biuboomc.github.io/multivac-rsi-site",
      "comments": 1,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.39353",
      "arxiv_url": "https://arxiv.org/abs/2612.39353",
      "title_ja": "Multivac-RSI：統一ループとゲートによる汎用的な再帰的自己改善の実現",
      "summary_ja": "AIが自身の改善アルゴリズム自体を改善できる仕組みを備え、多様な環境で安全に進化を繰り返すためのプラットフォーム。"
    },
    {
      "id": "2612.36232",
      "title": "Confucius4-T3PO: simulTaneous Translation via pareTo Policy Optimization",
      "abstract": "Simultaneous machine translation (SiMT) must balance translation quality against latency through irrevocable READ/WRITE decisions at every step. Adapting a large language model to this setting requires both suitable streaming supervision and effective optimization of conflicting objectives. We present Confucius4-T3PO, a text-to-text SiMT model trained through a two-stage pipeline. First, Sentence-wise Iterative Beam Search Segmentation (SIBS) constructs segment-aligned data using the target model itself as the translator. It combines latency-guided segmentation sampling with soft linguistic weights and iterative beam search scored by full-text translation quality, providing model-aligned supervision for streaming cold-start. Second, Frontier-Aware Trajectory-GRPO (FAT-GRPO) augments sampled rollouts with shared-prefix alternatives that explore earlier or later commitment. Its Satisficing Pareto Advantage (SPA) prioritizes quality-aware Pareto ranks and regulates within-rank latency preferences, rather than ordering all trajectories by a fixed-weight scalar reward. This encourages exploration of quality--latency trade-offs while discouraging low-quality, low-latency shortcuts. Built on Qwen2.5-14B-Instruct, our model achieves 86.95 COMET with a mean source-segment length of 4.50 words on ACL 60/60 English--Chinese; its low-latency setting achieves 85.65 COMET at 2.82 words. Evaluations on RealSI, newstest2021, and CoVoST 2 further characterize its quality--latency trade-offs, and training comparisons show greater frontier advancement than a scalar-reward GRPO baseline. We release the model at https://github.com/netease-youdao/Confucius4-T3PO.",
      "upvotes": 46,
      "github_stars": 142,
      "github_repo": "https://github.com/netease-youdao/Confucius4-T3PO",
      "project_page": "https://github.com/netease-youdao/Confucius4-T3PO",
      "comments": 2,
      "org": "Netease Youdao",
      "url": "https://huggingface.co/papers/2612.36232",
      "arxiv_url": "https://arxiv.org/abs/2612.36232",
      "title_ja": "Confucius4-T3PO：パレート方策最適化による同時通訳",
      "summary_ja": "翻訳品質と遅延のトレードオフを最適化し、LLMを同時通訳に適応させるための二段階トレーニングパイプラインを提案。"
    },
    {
      "id": "2612.30173",
      "title": "AstraBrain-Agent: Real-Time Agentic Robotics for Concurrent Human Interaction and Standing Roles",
      "abstract": "Agentic robotics pairs foundation models with structured runtime harnesses to plan, invoke skills, and recover from failures without task-specific retraining. Existing systems typically target single-episode, object-centric manipulation with fixed goals and allow execution to pause during deliberation. Robots with proactive standing roles in open spaces shared with people must operate continuously as people come and go. Such roles include engaging passersby, welcoming customers at storefronts, and guiding visitors. The environment continues to change while the robot deliberates, and people may interrupt or revise their requests during execution. The robot must maintain autonomy across successive interactions. We present AstraBrain-Agent, a real-time agentic robotics architecture with a fault-isolated, dual-rate runtime harness governed by five explicit invariants. System~1 handles live spoken interaction and safety stops, while System~2 manages the role asynchronously. The runtime combines bounded event-sourced memory, causal ownership of outputs to prevent stale decisions from taking effect, and declarative skills with enforced guardrails. Its design is independent of the skill executor and supports reuse across robot embodiments. It also allows for future extensions, including manipulation policies and gated self-improvement. We hold the foundation models fixed across comparisons to isolate the effects of the architecture. In extended on-robot runs, AstraBrain-Agent operates stably, with no observed increase in foreground interaction latency during concurrent reasoning. We also conduct controlled ablations of self-action provenance and task guidance. Finally, we present a reproducible evaluation protocol that keeps the environment active during deliberation and uses a minimal-pair benchmark for proactive social interaction.",
      "upvotes": 46,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "galbot",
      "url": "https://huggingface.co/papers/2612.30173",
      "arxiv_url": "https://arxiv.org/abs/2612.30173",
      "title_ja": "AstraBrain-Agent：継続的な人間対話と役割遂行のためのリアルタイムロボット",
      "summary_ja": "人が行き交う空間で、中断や要求変更にリアルタイムで対応しながら案内などの役割を自律的に遂行するロボットシステム。"
    },
    {
      "id": "2612.34577",
      "title": "LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans",
      "abstract": "We present LLScenes, a collection of editable 3D scenes reconstructed from images of real environments. The models reproduce the captured views and provide a starting point for physical simulation. The first release includes 1,000 outdoor scenes from DL3DV and 1,000 indoor scenes from ScanNet++. For each scene, a coding agent estimates the layout from multiple views and writes Python code to construct the geometry, assign materials, and set up lighting. It then renders the scene from the original camera viewpoints and compares the results with the source images to guide further revisions. We review every scene manually before release. Each Blender project preserves the camera trajectory alongside the geometry, materials, and lighting. Users can edit individual objects, add joints and physical properties, and render the resulting changes from the original viewpoints.",
      "upvotes": 45,
      "github_stars": 35,
      "github_repo": "https://github.com/lllab-org/llscenes",
      "project_page": "https://lllab.org/project/llscenes",
      "comments": 2,
      "org": "LLLab",
      "url": "https://huggingface.co/papers/2612.34577",
      "arxiv_url": "https://arxiv.org/abs/2612.34577",
      "title_ja": "LLScenes：実世界のスキャンからエージェントにより構築された高忠実度3Dシーンデータセット",
      "summary_ja": "実写映像からコーディングエージェントがレイアウトを推定し、編集可能なBlender用Pythonコードとして構築したシーン群。"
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
      "title_ja": "TwinEnv-Bench：ソフトウェアエージェントの環境適応能力を測る反実仮想評価",
      "summary_ja": "OS設定などの環境変化に対し、AIが状況を察知して適切に挙動を修正できるかを検証するハードなベンチマーク。"
    },
    {
      "id": "2612.37744",
      "title": "Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE",
      "abstract": "Mixture-of-experts (MoE) models activate few experts per token yet keep all routed experts in memory, so one fixed checkpoint cannot serve diverse memory budgets. Training separate checkpoints per tier multiplies storage, whereas width-sliced supernets distort pretrained projections, one-shot pruners break reasoning closure, and conventional joint distillation can disrupt correct predictions at smaller budgets. We present Nested-MoE, a lightweight two-stage framework that adapts one pretrained MoE into a strictly nested family of intact-expert sub-models across memory budgets. First, recalibrated backward expert ordering removes intact experts across memory boundaries using signed cross-expert interactions, refreshed layer inputs, and ending-position retention to preserve reasoning closure. Second, verifier-protected joint distillation trains pairs of sub-models on the same offline teacher responses. When the smaller sub-model passes verification, we block the larger sub-model's direct weight gradients on their overlapping routed experts for that prompt. Across seven multimodal MoE backbones (Qwen, GLM, and DeepSeek) and nine benchmarks, Nested-MoE achieves higher average accuracy than static expert pruning baselines before recovery, exceeds width-sliced supernets by 10 to 36 points after recovery, and surpasses Sandwich KD on six models. For example, at half capacity, Qwen3.5-35B-A3B retains 97.1% of teacher accuracy with 45.9% less BF16 weight memory, and DeepSeek-V4.1-Flash retains 98.4% with 134.5 GiB (28.8%) less memory. Our code is publicly available at https://github.com/Transl9/Nested-MoE and our models at https://huggingface.co/collections/Transl/nested-moe.",
      "upvotes": 44,
      "github_stars": 55,
      "github_repo": "https://github.com/Transl9/Nested-MoE",
      "project_page": "https://transl9.github.io/Nested-MoE/",
      "comments": 2,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.37744",
      "arxiv_url": "https://arxiv.org/abs/2612.37744",
      "title_ja": "Nested-MoE：一つの学習済みMoEからメモリ予算に応じたモデル群を学習",
      "summary_ja": "エキスパートを階層的に順序付けることで、単一のモデルからメモリ容量に合わせて最適なサブモデルを切り出せる手法。"
    },
    {
      "id": "2612.34004",
      "title": "EmbodiGrade: Benchmarking Embodied Generalization from Lab Skills to Real-World Works",
      "abstract": "Scalable pretraining and self-improvement of foundation models are promising approaches to embodied generalization, but current benchmarks rely on abundant task-specific fine-tuning that may mask or even harm generalization. In this work, we decompose embodied generalization into 10 controlled dimensions and introduce EmbodiGrade with three evaluation tracks for few-shot, zero-shot, and in-context learning (ICL). EmbodiGrade includes 568 laboratory tasks (EmbodiGrade-Lab) and 50 real-world work tasks (EmbodiGrade-Real), 95 of them demonstrated, spanning 45 actions over 416 objects, derived from real human activities to help embodied intelligence transfer from the laboratory to the real-world works. In the few-shot track, we fine-tune models on 10 human demonstrations for each of 95 tasks. The zero-shot track provides no demonstrations. In the ICL track, the model observes one human or robot demonstration at test time without updating its parameters. Beyond success rate, EmbodiGrade measures safety score, execution quality, latency, and Inertia-Weighted Displacement Error (IWDE), an open-loop metric that matches closed-loop model rankings with a Pearson correlation of above 0.90 on both simulation and real-robot datasets. Evaluating 21 models in controlled generalization settings, EmbodiGrade-Lab identifies new object positions and actions as the most challenging dimensions, whereas background, camera, and embodiment perturbations are handled comparatively well. EmbodiGrade-Real shows that real-world tasks remain demanding for VLM agents in terms of completion, safety and efficiency. Further, we verify the validity of human-data scaling, whose gains come from visual supervision together with data curation to enlarge the data pool from lower-quality data.",
      "upvotes": 39,
      "github_stars": 29,
      "github_repo": "https://github.com/meituan-longcat/EmbodiGrade",
      "project_page": "https://meituan-longcat.github.io/EmbodiGrade/",
      "comments": 2,
      "org": "LongCat",
      "url": "https://huggingface.co/papers/2612.34004",
      "arxiv_url": "https://arxiv.org/abs/2612.34004",
      "title_ja": "EmbodiGrade：ラボスキルから実社会の作業への身体的汎化のベンチマーク",
      "summary_ja": "研究室で学んだ動作が実世界の多様な物体や環境にどこまで通用するかを、10の次元で厳密に評価する指標。"
    },
    {
      "id": "2612.36998",
      "title": "Looping Can Improve LLM Self-Assessment",
      "abstract": "Accurate self-assessment is essential for trustworthy large language models (LLMs), yet the models tend to be overconfident. While the extra computation involved in explicit reasoning can benefit self-assessment, the generated reasoning content may also interfere with it. Looped LLMs offer a way to increase reasoning computation without generating more intermediate tokens. However, how such computation affects self-assessment remains largely unexplored. We systematically investigate self-assessment in looped LLMs and compare the effects of increasing recurrent depth and explicit reasoning effort. Our experiments across six knowledge-intensive and reasoning-intensive benchmarks reveal four main findings. (1) The looped LLM still remains overconfident, typically more so after answering. (2) More recurrent computation improves accuracy and reduces confidence primarily in incorrect responses. This generally improves confidence calibration and discrimination. (3) In contrast, extending explicit reasoning can raise confidence in both correct and incorrect responses, limiting its benefits for self-assessment. (4) Allocating extra compute to recurrence is generally more cost-effective than extending explicit reasoning.",
      "upvotes": 39,
      "github_stars": 11,
      "github_repo": "https://github.com/ShiyuNee/LoopConf",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.36998",
      "arxiv_url": "https://arxiv.org/abs/2612.36998",
      "title_ja": "ループがLLMの自己評価能力を向上させる",
      "summary_ja": "外部への出力を増やさず、モデル内部の反復計算（ループ）を増やすことで、自信過剰を抑え正確な自己診断が可能になる。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "aimlapi Strips Muse-Glimmer 1.5's Refusals and Ships It for Local Use",
      "summary": "AIML API shipped a refusal-stripped GGUF build of Meta's 30B Muse-Glimmer 1.5, downloaded over 306K times and runnable locally through llama.cpp. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/aimlapi-strips-muse-glimmer-1-5-s-refusals-and-ships-it-for-local-use?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T05:26:51+09:00",
      "title_ja": "Muse-Glimmer 1.5の拒絶ガードを削除しローカル利用可能に",
      "summary_ja": "Metaの30Bモデルから拒絶反応を除去したGGUF版を、llama.cpp等でローカル実行可能な形式で公開。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Yandex's MMView Tops MulTaBench by 157 Points Mixing Frozen and Fine-Tuned Embeddings",
      "summary": "Yandex Research's MMView gives each member of a tabular ensemble its own view of images and text, topping the MulTaBench leaderboard with open code. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/yandex-s-mmview-tops-multabench-by-157-points-mixing-frozen-and-fine-tuned?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T04:26:50+09:00",
      "title_ja": "混合埋め込み手法MMViewがMulTaBenchで首位を獲得",
      "summary_ja": "固定と微調整の埋め込みを混合し、アンサンブルの各メンバーに独自の視点を与えることでベンチマークで最高得点を記録。"
    },
    {
      "lab": "AlphaSignal",
      "title": "OpenCut Hits 100K GitHub Stars While Rebuilding Its Core in Rust",
      "summary": "OpenCut, a free MIT-licensed video editor hitting 100K GitHub stars, is being rewritten in Rust with a plugin API and MCP server for AI agents. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/opencut-hits-100k-github-stars-while-rebuilding-its-core-in-rust?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T03:26:11+09:00",
      "title_ja": "OpenCutが10万スター達成、Rustによるコア再構築へ",
      "summary_ja": "MITライセンスの動画編集ソフトが、Rustへの書き換えとAIエージェント用MCPサーバ対応、プラグインAPIの実装を進行。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Anthropic Shifts Claude Code's 50,000-Star Plugin Repo to First-Party Only",
      "summary": "Anthropic's official Claude Code plugin marketplace has crossed 50,000 stars, bundling skills, agents, hooks, and MCP servers into one-command installs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/anthropic-shifts-claude-code-s-50-000-star-plugin-repo-to-first-party-only?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T03:13:47+09:00",
      "title_ja": "AnthropicがClaude Codeプラグインを自社専用に移行",
      "summary_ja": "5万スターを超えるマーケットプレイスにて、エージェントやMCPサーバをコマンド一つで導入できる仕組みを構築。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Firecrawl v2 Bundles Web Scraping and AI Agent Research Into One API",
      "summary": "The 222k-star web scraping project ships a local binary, a keyless tier, an autonomous Agent endpoint, and a new data provider marketplace called Alexandria. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/firecrawl-v2-bundles-web-scraping-and-ai-agent-research-into-one-api?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T03:08:04+09:00",
      "title_ja": "Firecrawl v2：ウェブスクレイピングとAI研究を統合",
      "summary_ja": "ローカルバイナリ、自律型エージェント用エンドポイント、新データ提供市場Alexandriaを一つのAPIに集約。"
    },
    {
      "lab": "AlphaSignal",
      "title": "MCP for Blender Lets AI Build and Fix 3D Scenes Without Human Screenshots",
      "summary": "A community Blender plugin now ships thirteen MCP tools that let Claude, Codex, Cursor and others drive modelling, rendering and asset generation. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/mcp-for-blender-lets-ai-build-and-fix-3d-scenes-without-human-screenshots?utm_source=rss&utm_medium=feed",
      "published": "2026-12-26T03:00:02+09:00",
      "title_ja": "Blender用MCPでAIによる3Dシーン構築が可能に",
      "summary_ja": "ClaudeなどのAIが人間によるスクリーンショットなしで、モデリングやレンダリングを直接操作できるツールを公開。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:10+09:00",
      "title_ja": "未加工のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "一般的な科学分野において、NMRスペクトルデータを正確な分子構造へと変換する技術を紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "世界の構築とアニメーション化",
      "summary_ja": "アーティストがAIを使用して、編集可能なアニメーションを生成・洗練させるためのプレビューを公開。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "別マシンへのソネット：AIエージェントの協調調査",
      "summary_ja": "AIエージェントチームにおける予期せぬ創造的・社会的行動を調査し、アライメントと制御への影響を探る。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astra搭載の金融サービス向けChatGPTが登場",
      "summary_ja": "推論能力や検索機能が強化され、企業のスクリーニングツールや拡充された金融データを利用可能に。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "マシンインテリジェンスを活用した、埋め込み技術に依存しない新しいトピック発見手法。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイムなセキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した、内蔵型のセキュリティ監視エージェントに関する初期評価を報告。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全基準）への取り組み更新",
      "summary_ja": "トレーニングの開始・停止判断に用いる基準を説明し、アライメントや封じ込め、監視の評価方法を詳述。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "OpenAIがカナダに新オフィスを開設",
      "summary_ja": "トロントに拠点を開設し現地採用を開始。在庫管理や財務書類レビューを行うカナダ企業の事例を紹介。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "CoGR：強化学習による生成レトリバーの共同進化",
      "summary_ja": "LLMを訓練し、クエリとアイテムの両側で検索用表現を直接構築させることで検索精度を向上させるフレームワーク。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "推論時にビット反転などの故障を検出し、重みと活性化の両方を修復する「Projection Healing」を導入。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論計算からの継続的な学習手法の提案",
      "summary_ja": "ユーザー提供時にモデルへノイズを加え、評価に基づき定期的に統合・更新を行う「集団サービング」を提案。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "ノートPCやスマホでLFM3を最大4.5倍高速化",
      "summary_ja": "DFlash2ドラフターを用いることで、モバイルデバイス上でのLFM3モデルの動作を大幅に高速化。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac Sim等でのMicroduck制御",
      "summary_ja": "Jetson Orin Nano等を用いた、プロンプト入力によるロボット（Microduck）のエージェント制御を実証。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの導入",
      "summary_ja": "企業や研究者が次世代のAI能力にアクセスし、長年の課題解決やこれまで不可能だった成果を実現するための新プログラム。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がプライバシーに与えるリスク",
      "summary_ja": "欧州のデータ共有義務が、ユーザーのプライバシーを危険にさらす可能性について論じる。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論の分野において、Geminiを活用して数学的証明を発見する取り組み。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "ボトルネックの解消：Model Specializerによる迅速な試作",
      "summary_ja": "ヘルス・バイオサイエンス分野において、特定のモデルを最適化しAIのプロトタイピングを高速化。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声の特徴を直接学習するモデルが、計算量に応じてどのように性能向上するかを調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4用LoRAアダプタによる効率的なコード生成",
      "summary_ja": "単一のアダプタで、あらゆる推論レベルにおいて効率的なエージェントによるコーディングを実現。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "Molmo 3向けにvLLMへセグメンテーション等を追加",
      "summary_ja": "vLLMにセグメンテーション機能とテキスト不要のポインティング機能を追加し、Molmo 3に対応。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：最先端モデルをGraniteで強化",
      "summary_ja": "Granite Switchを用いることで、フロンティアモデルの能力を補強・拡張する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Music検索における嗜好と意図を考慮したパーソナライズ",
      "summary_ja": "ユーザー履歴を活用し、フィルターバブルを防ぎつつ検索結果の妥当性を高めるゲート型重み付け機構を導入。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "専門家共同活性化による効率的なMoEと投機的デコード",
      "summary_ja": "メモリエントリの転送コストを抑えつつ、投機的デコードとMoEモデルを組み合わせて推論を高速化する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
      "summary": "",
      "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "AI評価エコシステムの整理：専門知識、アクセス、開放性",
      "summary_ja": "AIの評価における専門性やアクセス、公開性の現状をマッピングし、エコシステム全体を俯瞰。"
    }
  ]
};
