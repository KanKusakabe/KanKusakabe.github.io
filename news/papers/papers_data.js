window.papersData = {
  "updated_at": "2026-12-28 08:59 JST",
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
    }
  ],
  "hf": [
    {
      "id": "2612.39766",
      "title": "WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?",
      "abstract": "Can AI agents rebuild a website simply by interacting with it? We introduce WebsiteBench, a benchmark of 70 full-stack websites built and reviewed by experts. In each task, an agent has 16 hours to explore a reference website through a browser and build an offline replica that matches its appearance and behavior. The agent can revisit the reference website throughout development but has no access to its source code. We evaluate reconstructions using 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts. Across eight frontier models, overall test pass rates range from 7.3% to 26.1%. The best-performing model, Claude Opus 5.5, passes 71.2% of tests for individual page responses but only 21.8% of tests for interactive workflows. Our trajectory analysis reveals three failure modes: (1) underexploration, (2) failure to implement observed behavior, and (3) early stopping despite substantial time remaining. Agents fail to reproduce 89.7% of the stateful workflows they explore on the reference websites. In a separate experiment on 18 websites, providing Grok 4.6 with human exploration traces increases its mean per-site score from 2.8% to 9.8%. These findings suggest that both discovering how a website works and translating that understanding into working code remain significant challenges for current AI agents. Code and data are available on the project page: https://website-bench.com/",
      "upvotes": 234,
      "github_stars": 1252,
      "github_repo": "https://github.com/TIGER-AI-Lab/WebsiteBench",
      "project_page": "https://website-bench.com/",
      "comments": 12,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.39766",
      "arxiv_url": "https://arxiv.org/abs/2612.39766",
      "title_ja": "WebsiteBench: AIエージェントはブラウザ探索を通じてウェブサイトを再構築できるか？",
      "summary_ja": "AIがソースコードなしにブラウザ操作のみで既存サイトの外観と動作を再現できるかを、70のサイトと膨大なテストで評価するベンチマーク。"
    },
    {
      "id": "2612.41291",
      "title": "3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements",
      "abstract": "Coding agents can now turn natural language descriptions into playable 3D games. Over many turns of dialogue, users add new requirements and revise or withdraw earlier ones. Testing the latest request can miss a broken feature. Reusing every earlier test can penalize a change the user requested. We introduce 3DGameAgentBench, a benchmark that follows 65 browser-based 3D games through 529 user requests. For each saved build, the request history determines which behaviors to test and what each test should expect. We rank agents on the delivered games and replay selected tests across builds to determine when failures first appear and whether requested changes persist. Among 25 agent configurations, the top two switched places when we added tests for earlier requirements still in force. We evaluated 1,525 builds with both earlier and final-turn tests. Of the 53 that passed every final-turn test, 25 failed at least one earlier test. In a separate study of 19 rule changes, 72 of 76 runs met the new rule when it took effect. All 72 met it at every subsequent check through delivery.",
      "upvotes": 229,
      "github_stars": 36,
      "github_repo": "https://github.com/suyoumo/3DGameAgentBench",
      "project_page": "https://3dgameagentbench.github.io/",
      "comments": 8,
      "org": "3dgameagentbench",
      "url": "https://huggingface.co/papers/2612.41291",
      "arxiv_url": "https://arxiv.org/abs/2612.41291",
      "title_ja": "3DGameAgentBench: 変化するゲーム要件下でのコーディングエージェントの評価",
      "summary_ja": "ユーザーの要求変更や修正が繰り返される3Dゲーム開発において、最新の要望が過去の機能を壊していないかを履歴に基づいて評価するフレームワーク。"
    },
    {
      "id": "2612.37536",
      "title": "Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents",
      "abstract": "Long-term memory systems depend on memory writers to extract and organize important information from interaction history, yet a general-purpose LLM guided by prompts alone struggles to simultaneously control information completeness, structural consistency, and output cost. We present MemoraX-Text-Writer-1.0 (MemoraX W1), a family of dedicated memory-writing models built on Qwen3.5-9B, together with the EvalFramework end-to-end evaluation framework and the MemoraX-MemBench private benchmark. Our models use a unified five-field protocol to produce structured, traceable memories. A content-driven multi-route data pipeline provides supervision for two-stage training. Supervised fine-tuning first produces an SFT model, followed by two sequential reinforcement learning phases that use the same reward formulation combining downstream answer quality with an output-length penalty. The first phase places greater emphasis on answer quality to obtain Quality Writer; the second continues from Quality Writer and places greater emphasis on output-length control to obtain Efficient Writer. On the three internal monitoring sets, the Efficient Writer reduces the total number of serialized memory tokens across valid outputs by 52.1% relative to Quality Writer, while mean offline QA decreases by 3.13 points. During evaluation, we hold the answer model and judge fixed, and assess performance on the private benchmark and eight public benchmarks. Across private and public evaluations, the highest score in each setting is achieved by a MemorySystem instance using either Quality Writer or Efficient Writer. Finally, offline experiments on quality-efficiency unification show that directional preference optimization followed by dual-teacher offline distillation enables a single dense model to switch between Quality and Efficient modes through a system prompt, providing a direction for future deployment.",
      "upvotes": 213,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://www.memoraxai.com/",
      "comments": 11,
      "org": "MemoraX AI",
      "url": "https://huggingface.co/papers/2612.37536",
      "arxiv_url": "https://arxiv.org/abs/2612.37536",
      "title_ja": "何を残すべきか：長期AIエージェントのための専用メモリライター",
      "summary_ja": "対話履歴から重要な情報を構造化・抽出する専用モデルMemoraX W1を開発し、一貫性とコスト効率を両立した長期記憶システムを実現。"
    },
    {
      "id": "2612.34628",
      "title": "Self-Managing Agent Teams Achieve Collective Intelligence",
      "abstract": "Teams of language model agents promise Collective Intelligence: achieving together what independent agents cannot at the same cost. For a team, intelligence lies as much in organizing the work as in doing it. Yet most multi-agent systems hand the work to the whole team but leave the organizing to a single mind: a designer who fixes roles, team size, or information flow in advance, or an orchestrator who decides for everyone. In long-horizon tasks, organizing outgrows a single mind just as the work does: the right organization shifts with progress that no designer can foresee and no orchestrator can follow. We introduce Self-Managing Agent Teams (SMAT), in which organizing, like the work itself, belongs to the whole team. Every member holds equal authority to shape the team, deciding when members join, pause, resume, and leave. Every member can also change what the team knows, curating shared context to keep it current. Across ProgramBench, SWE-sweep, and Terminal-Bench 4.1, SMAT surpasses independent runs in aggregate as well as orchestrator-led and fixed-size decentralized teams at no greater cost, beating 32-agent teams by 8.9 points at 43% lower cost on ProgramBench. To test whether agent teams can surpass in hours what human experts build over years, we tasked SMAT with building an SMT solver from scratch: in three hours, it outscored all five SMT-COMP 2026 track winners with up to 147 active agents. As members reorganize the team to fit the work and in turn reshape the work to fit the team, SMAT shows that collective intelligence emerges when organizing becomes as collective as the work itself.",
      "upvotes": 204,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://delicatenorman.github.io/SMAT/",
      "comments": 18,
      "org": "Microsoft Research",
      "url": "https://huggingface.co/papers/2612.34628",
      "arxiv_url": "https://arxiv.org/abs/2612.34628",
      "title_ja": "自己管理エージェントチームによる集合知の達成",
      "summary_ja": "固定された役割や指示に頼らず、タスクの進展に合わせてエージェント自身が組織構造を動的に最適化する自己管理型マルチエージェントシステム。"
    },
    {
      "id": "2612.41450",
      "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
      "abstract": "Recursive self-improvement (RSI) rests on a simple loop: an AI system improves itself, and each updated version repeats the process. As agent harnesses increasingly shape how language models use context, tools, and feedback, evolving those harnesses offers a plausible near-term way to realize this loop. But can today's agents improve their own harnesses? Do these gains generalize to unseen tasks? Which harness changes help? To answer these questions, we introduce RSIBench, a benchmark that tests whether agents can improve their own harnesses. At each round, an agent uses task trajectories to revise its open-source Pi harness, while the model weights remain fixed. If a harness revision improves performance on training tasks, it replaces the current harness. The agent then uses the revised harness to solve tasks and propose the next revision. Unlike most prior work, we evaluate the final harness on held-out tasks. We evaluate seven models on 100 tasks across Terminal, Environment Learning, Software Engineering, and Science. We define RSI lift as the final harness's held-out score minus the initial harness's held-out score. Claude Opus 5 achieves an RSI lift of +8.33 percentage points (pp) across all held-out tasks. However, for GPT-5.5, the overall gain is small (+0.55 pp) and uneven: it improves on Science training tasks but loses 8.33 pp on held-out tasks, and cross-domain transfer varies across source-target pairs, underscoring the importance of evaluating RSI on held-out tasks. Overall, RSIBench provides an empirical testbed for a concrete step toward RSI: whether a model can revise its own harness under an inherited loop and generalize those gains to unseen tasks. Code and data are available on the project page: https://rsigym.org/",
      "upvotes": 186,
      "github_stars": 62,
      "github_repo": "https://github.com/AgentExams/RSIBench",
      "project_page": "https://rsigym.org/",
      "comments": 7,
      "org": "Natural and Artificial Intelligence Lab",
      "url": "https://huggingface.co/papers/2612.41450",
      "arxiv_url": "https://arxiv.org/abs/2612.41450",
      "title_ja": "RSIBench: AIエージェントは自身の実行基盤を改善できるか？",
      "summary_ja": "モデルの重みを固定したまま、AIエージェントが自らの推論・ツール利用の実行コード（ハーネス）を再帰的に修正し性能向上を図れるかを検証する指標。"
    },
    {
      "id": "2612.18102",
      "title": "CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery",
      "abstract": "LLM agents are increasingly used to audit software repositories, yet benchmarking agentic vulnerability discovery is limited by its data sources: evaluations on known CVEs risk pre-training contamination, and existing synthetic corpora often lack realism. More fundamentally, with inflexible designs and outcome-only evaluation, prior benchmarks mostly reveal which models find more vulnerabilities, while providing limited insight into why auditing agents find some and miss others. We introduce CyberPlayground, a controllable, realistic, and challenging benchmark to systematically evaluate repository-level agentic vulnerability discovery. CyberPlayground comprises 178 audit tasks and 501 synthesized vulnerabilities across 90 real-world open-source projects. Rather than transplanting known CVEs, which is constrained by their limited portability and fixed patterns, CyberPlayground synthesizes novel vulnerabilities, from local flaws to project-level flaws that require agents to connect clues scattered across the codebase, and systematically verifies their realism. This synthesis offers considerable flexibility in where vulnerabilities reside, what patterns they exhibit, and how coexisting ones interact, enabling us to curate a multi-dimensional benchmark to analyze how each of these factors shapes agentic auditing behavior. Evaluating 9 frontier models on CyberPlayground shows that it remains unsaturated, with even the strongest model scoring only 61.7% verified recall. Our multi-dimensional analysis exposes key structural bottlenecks across exploration scaling, vulnerability identification, and audit exhaustiveness, revealing that current agentic auditing paradigms still leave substantial model capability untapped.",
      "upvotes": 142,
      "github_stars": 142,
      "github_repo": "https://github.com/cyberplayground-bench/cyberplayground",
      "project_page": "https://cyberplayground-bench.github.io/",
      "comments": 4,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.18102",
      "arxiv_url": "https://arxiv.org/abs/2612.18102",
      "title_ja": "CyberPlayground: リポジトリレベルのエージェントによる脆弱性発見のための制御可能なベンチマーク",
      "summary_ja": "既知の脆弱性への過学習を防ぐため、合成・改変されたリポジトリを用いてAIの脆弱性診断能力の「理由」までを体系的に評価できる基盤。"
    },
    {
      "id": "2612.33656",
      "title": "Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality",
      "abstract": "Text-code embeddings underpin modern code intelligence systems, but progress in this area is held back by a systemic problem: code retrieval benchmarks routinely treat valid alternative implementations as negatives, making cross-model comparison unstable and depressing measured performance. In a six-benchmark audit of 11{,}861 sampled query-code pairs, between 58.9% and 92.6% of candidates marked as relevant by GPT-5.4 are absent from the original positive labels. To address this evaluation inconsistency, we adopt a unified protocol in which a single LLM judge re-annotates the top-10 retrieved candidates for every model under a fixed prompt, replacing heterogeneous annotation protocols with a consistent semantic standard. Applying a related idea at training time, we use a smaller LLM-supervised reranker to construct MegaCode, the largest semantically curated dataset for code search to date, with 193M positive (text, code) pairs, roughly an order of magnitude larger than prior curated corpora, and train a family of embedding models on it at four scales (0.5B-7B) with contrastive learning. Under the unified LLM-judged protocol, our fine-tuned 0.5B model achieves a higher average MRR@10 than the evaluated prior open code-retrieval embeddings with up to 8B parameters, while the fine-tuned 7B model outperforms the strongest baseline by 4.6 points.",
      "upvotes": 114,
      "github_stars": 4,
      "github_repo": "https://github.com/GigaCode-AI/MegaCode-Embeddings",
      "project_page": "https://huggingface.co/collections/GigaCode/megacode",
      "comments": 5,
      "org": "",
      "url": "https://huggingface.co/papers/2612.33656",
      "arxiv_url": "https://arxiv.org/abs/2612.33656",
      "title_ja": "隠れた正解：コード検索ベンチマークがモデルの品質を過小評価する理由",
      "summary_ja": "従来のコード検索評価が代替実装を「不正解」と誤判定する問題を指摘し、LLMによる再判定プロトコルでモデルの真の性能を安定的に測定する手法。"
    },
    {
      "id": "2612.36899",
      "title": "WorkX: A Privacy-first and Cost-efficient AI Assistant",
      "abstract": "As desktop agents become increasingly integrated into everyday workflows, their reliance on cloud inference raises concerns about data privacy and inference costs. Recent advances have enabled on-device models to handle a wide range of desktop tasks. However, complex, long-horizon tasks often require the complementary capabilities of local and cloud models. We present WorkX, a desktop agent that integrates on-device and cloud inference. At each turn, WorkX selects a model based on reasoning complexity and anticipated tool use. WorkX maintains model-specific working contexts over a shared execution history, enabling incremental context updates across model switches under different token budgets. Building on this shared history, the desktop client provides a unified view of tool calls and generated artifacts, allowing users to steer ongoing tasks in real time. To sustain efficient inference within the computational and thermal limits of consumer devices, WorkX combines mixed-precision quantization, speculative decoding, hierarchical state caching, and adaptive thermal control. We compare hybrid and cloud-only inference across nine simulated multi-turn conversations. Hybrid inference reduces cloud token consumption by 42.61% and estimated API charges by 38.05%, while the mean composite score decreases from 95.53 to 86.44. In separate on-device tests, our optimizations yield decoding speedups of 2.83x on LFM3-1.7B and 3.40x on MiniCPM-V-4.7-35B-A3B over their respective BF16 baselines. These results suggest that local-cloud collaboration can help desktop agents balance task performance and inference efficiency.",
      "upvotes": 100,
      "github_stars": 95,
      "github_repo": "https://github.com/AMAP-ML/WorkX",
      "project_page": "https://workx-app.pages.dev",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.36899",
      "arxiv_url": "https://arxiv.org/abs/2612.36899",
      "title_ja": "WorkX: プライバシー優先かつコスト効率の高いAIアシスタント",
      "summary_ja": "デスクトップ業務において、ローカルモデルとクラウドモデルをタスクの複雑さに応じて動的に切り替え、プライバシー保護と低コストを実現する仕組み。"
    },
    {
      "id": "2612.35593",
      "title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction",
      "abstract": "Computer-use agents (CUAs) are moving toward real-time human-AI desktop collaboration. However, existing open-source CUAs remain turn-based and rely on heavyweight reasoning, failing to meet real-time requirements, whereas emerging full-duplex multimodal models (e.g., MiniCPM-o 4.5) are designed primarily for spoken dialogue and fall short on desktop tasks. This paper presents MiniSkydive, a training-free full-duplex agent for real-time computer use and interaction. MiniSkydive is based on three core designs. First, we decouple continuous audio-visual perception from action execution, allowing the agent to act proactively as the user speaks and respond immediately to interruptions. Second, we unify fast execution (System 1) and slow reasoning (System 2) over a shared context, combining low-latency GUI control with on-demand deliberate planning. Third, we pair a compact rolling context with on-demand recall of raw interaction history, bounding context length without losing memory details. Coupling these designs enables responsive desktop collaboration and reliable long-horizon computer use. We conduct experiments to validate the effectiveness of MiniSkydive. On desktop tasks, MiniSkydive matches deliberative CUAs on OSWorld-Verified with 18.4% fewer steps while surpassing the real-time CUA Freefall by 28.1%. On our controlled real-time benchmark Skydive-Arena, we reveal a clear gap between current open-source agents and closed-source Skydive, yet MiniSkydive still surpasses the real-time CUA Open-Skydive by 22.6% in normalized score. For streaming interaction on OmniInteract, it outperforms all full-duplex and omni-modal baselines (e.g., Gemini 2.5 Flash Live and MiniCPM-o 4.5) by at least 12.9% in Global IA-QTF1, delivering a more responsive and reliable user experience.",
      "upvotes": 92,
      "github_stars": 1506,
      "github_repo": "https://github.com/MiG-NJU/MiniSkydive",
      "project_page": "https://miniskydive.github.io/",
      "comments": 6,
      "org": "Nanjing University",
      "url": "https://huggingface.co/papers/2612.35593",
      "arxiv_url": "https://arxiv.org/abs/2612.35593",
      "title_ja": "MiniSkydive: リアルタイムなコンピュータ操作と対話のためのオープンソース全二重エージェント",
      "summary_ja": "ユーザーの発話中に先読みして行動を開始し、中断にも即座に対応できる、知覚と実行を分離したリアルタイムPC操作AIエージェント。"
    },
    {
      "id": "2612.37079",
      "title": "Parallelizing Flows for One-Pass Action Generation",
      "abstract": "Flow-based robot policies generate high-quality actions, yet iterative denoising bottlenecks their closed-loop responsiveness. Existing methods accelerate generation by reducing computation, sacrificing either generality or quality. We instead scale test-time computation within a single forward pass, denoising multiple timesteps in parallel. Such parallelism, however, conflicts with the sequential nature of denoising. Our key insight is to amortize the sequential denoising process across replanning steps, enabling the parallel computation of successive action chunks within each forward pass. In this paper, we present OneFlow, a universal framework for one-pass action generation of any pretrained flow-based robot policy. Specifically, OneFlow maintains a rolling pipeline of action chunks at staggered noise levels. At each replanning step, it advances the chunks in parallel with a single forward pass, fully denoising the final chunk for execution. As execution progresses, OneFlow introduces streaming alignment to slide the chunks along the advancing action horizon and parallel reconstruction to update them with the latest observation. To further accelerate inference, we introduce a system-level execution engine optimized for our parallel denoising pipeline. Experiments on RoboTwin, SimplerEnv, and RoboMimic demonstrate that OneFlow matches or exceeds multi-step task performance with a single forward pass across flow-matching policies, vision--language--action models, and world action models. With the execution engine, OneFlow+ delivers up to 30times end-to-end action-generation speedups relative to native implementations, reducing latency to 9.77 ms for GR00T N1.7 and 16.62 ms for Fast-WAM.",
      "upvotes": 91,
      "github_stars": 95,
      "github_repo": "https://github.com/ky-ji/OneFlow",
      "project_page": "https://ky-ji.github.io/oneflow/",
      "comments": 2,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.37079",
      "arxiv_url": "https://arxiv.org/abs/2612.37079",
      "title_ja": "ワンパス行動生成のためのフロー並列化",
      "summary_ja": "ロボット制御のフローベース手法において、逐次的なデノイジングを並列化することで、品質を落とさず1回の順伝播で高速に複数の行動を生成するOneFlow。"
    },
    {
      "id": "2612.32186",
      "title": "ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM",
      "abstract": "Hybrid language models interleave fixed-size linear recurrence with softmax attention to bound long-context KV-cache memory during serving. Yet evicting historical KV entries while retaining valid recurrent states drives hybrid models into severe repetition loops, whereas pure-attention controls remain stable. Across nine hybrid families, we find that a zero initial linear state maps any boundary word to a shared sink key and a non-zero sink value. Carrying either short-convolution or recurrent state across an eviction seam erases this trigger and strips the boundary sink across layers. Because downstream recurrent layers also depend on that non-zero sink value, zero-value virtual sinks that work on pure Transformers still induce state drift in hybrid models. This diagnosis leads directly to ReSink, a training-free rule that evaluates only the boundary token from a zero linear state while passing prefix states to all subsequent tokens. ReSink uses no extra KV slots or special tokens, avoids RoPE drift on pinned sinks, and adds under 0.7% latency overhead. Across seven KV eviction policies, three sparse routers, long-video QA, and mid-CoT reasoning, ReSink consistently outperforms prior sink remedies without extra KV slots. It maintains stable perplexity and loop-free generation up to 1M tokens, and integrates directly into unmodified vLLM and SGLang to substantially improve valid goodput.",
      "upvotes": 78,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.32186",
      "arxiv_url": "https://arxiv.org/abs/2612.32186",
      "title_ja": "ReSink: ハイブリッドLLMにおいて再帰状態の保持がアテンションシンクを破壊する理由",
      "summary_ja": "KVキャッシュを削減するハイブリッドモデルで、再帰状態の引き継ぎが特定パターンの繰り返しを引き起こす原因を解明し、安定性を高める知見を提供。"
    },
    {
      "id": "2612.35524",
      "title": "Omni-Agent: Harnessing Agents for Any Modality",
      "abstract": "The data that people and instruments produce extend far beyond text, images, audio and video: medical volumes, physiological and seismic signals, radar, 3D scans, and their combinations. Native omni-modal models ingest only 15 of the 126 modalities in the atlas we compile, and coding agents open almost any file yet often misread its content. We present Omni-Agent, an open-source agent harness that lets any LLM perceive, understand and reason over arbitrary modalities without training. It builds on one observation: modalities form an open set, whereas the data forms that carry them are closed. Its Sense layer attaches perception operators to eleven such forms; they verify on the bytes how a file is decoded and read its content from coarse to fine. Its Mind layer solves each question along independent trajectories and, wherever these disagree, measures the files again. We score perception and answers separately on ten backbones, three GPT models and seven open-weight models from 9B to 552B parameters. Over a tools-only agent, Omni-Agent improves perception on hard tasks by 10.1 points and overall answer accuracy by 8.8 points on average, with gains on every backbone. With GPT-6.2-sol it reaches 98.1% perception accuracy and surpasses Claude Code with Claude Opus 5 by 12.5 points on hard tasks.",
      "upvotes": 68,
      "github_stars": 33,
      "github_repo": "https://github.com/Omni-Verses/Omni-Agent",
      "project_page": "https://omni-verses.github.io/Omni-Agent",
      "comments": 3,
      "org": "Omni Verses",
      "url": "https://huggingface.co/papers/2612.35524",
      "arxiv_url": "https://arxiv.org/abs/2612.35524",
      "title_ja": "Omni-Agent: あらゆるモダリティを処理するエージェントの活用",
      "summary_ja": "医療画像や地震波など、多種多様なデータ形式を学習なしで認識・推論できるよう、既存LLMに知覚オペレーターを接続するオープンソースフレームワーク。"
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
      "title_ja": "集中した勾配が忘却を増幅する：継続的マルチモーダル学習のための支配方向投影",
      "summary_ja": "マルチモーダルLLMの継続学習において、特定のパラメータに更新が集中することを防ぐ投影手法により、過去のタスクの破滅的忘却を抑制する研究。"
    },
    {
      "id": "2612.35112",
      "title": "med-e1: Towards Building Action Infrastructure for Medical Agents by Recursive Self-Improvement",
      "abstract": "Tackling a clinical task often requires a medical agent to consult reference sources and to judge whether their recommendations apply to the patient at hand. The sources, the tools that reach them and the clinical skills that guide their use form the agent's action infrastructure. However, building and maintaining such infrastructure by hand becomes impractical as an agent covers more specialties and tasks. To address this, we present med-e1, a plugin library that pairs stepwise clinical skills with 15 tools for consulting 75 reference sources, and the evolution engine that built it through plugin-level recursive self-improvement. Specifically, a step proposer reads a task agent's sessions and edits the plugins, using sources that human supply on request, and validation tasks periodically decide whether the edited library is kept or rolled back. An outer proposer further revises the strategy that guides later step proposers, which lets the evolution mechanism evolve itself. The engine also guards against fitting plugins to individual tasks and isolates roles and services. Evolved with Qwen3.8-27B, med-e1 consistently improves the agent on MedXpertQA, HealthBench Professional, and MentalHealthBench over the same agent without plugins. The evolved plugins also transfer to base models from several other model families. These results show that integrating generalizable medical plugins is an effective way to improve the performance of medical agents. We release the engine and the plugin library, and hope to build an open ecosystem of action infrastructure for medical agents together with the community.",
      "upvotes": 64,
      "github_stars": 95,
      "github_repo": "https://github.com/uni-medical/med-e1",
      "project_page": "https://uni-medical.github.io/med-e1/",
      "comments": 2,
      "org": "University of Hong Kong",
      "url": "https://huggingface.co/papers/2612.35112",
      "arxiv_url": "https://arxiv.org/abs/2612.35112",
      "title_ja": "med-e1: 再帰的自己改善による医療エージェント用アクション基盤の構築",
      "summary_ja": "膨大な医療文献の参照やスキルをAIが自らプラグインとして構築・改善し続けることで、専門性の高い臨床判断を支援するインフラストラクチャ。"
    },
    {
      "id": "2612.31967",
      "title": "Organizational AGI: From Autonomous Agents to Self-Evolving Organizations",
      "abstract": "Human civilization achieves major breakthroughs in science, engineering, and global commerce not through isolated individuals, but through lasting organizations whose clear roles, shared memory, and operating rules outlive any single member. By contrast, modern AI research still concentrates capability inside standalone foundation models or wires prompted agents into temporary chat pipelines with fixed roles. While effective on short tasks, static pipelines break down over long horizons: context disappears across sessions, unchecked edits to shared files or databases trigger cascading errors, and replacing one agent erases unwritten teamwork habits. Bridging organization-centered multi-agent design with foundation models, this paper formulates Organizational AGI, shifting the target of general intelligence from a single model to a persistent, self-evolving agent organization that adapts its roles, communication structure, shared memory, and collaboration rules under strict safety controls. We formalize five organizational work levels, a two-axis maturity framework separating organizational autonomy from operational assurance, a four-module reference architecture covering collective cognition, environment execution, organization coordination, and safety governance, and a cost-benefit self-evolution objective ensuring structural updates earn back communication and human review costs. Quantitative analysis across 210 agent architectures and benchmarks shows that adapting communication structures, updating coordination code from past runs, and storing shared collaboration rules help teams outperform fixed pipelines and retain performance when agents are replaced. Even so, sharp accuracy drops on complex enterprise tasks and multi-year simulations show that building reliable long-lived agent organizations remains a major open challenge.",
      "upvotes": 62,
      "github_stars": 63,
      "github_repo": "https://github.com/NoetixAI/awesome-org-agi",
      "project_page": "",
      "comments": 3,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31967",
      "arxiv_url": "https://arxiv.org/abs/2612.31967",
      "title_ja": "組織的AGI：自律型エージェントから自己進化型組織へ",
      "summary_ja": "単発の対話ではなく、共有メモリや役割、ルールを維持・進化させる「永続的な組織」としてAIを運用し、長期で複雑なタスクを遂行させるパラダイム。"
    },
    {
      "id": "2612.35514",
      "title": "Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots",
      "abstract": "We study agentic humanoid robot learning through self-improving motion synthesis, leveraging coding agents' reasoning, tool use, and continual learning. Our approach rests on three insights: (1) high-DoF whole-body motion can be produced by editable code, (2) comparing kinematic references with physical execution reveals kinematic-dynamic mismatches, and (3) language-only recursive self-improvement distills verified reflections, tools, and skills into transferable context without weight updates. We present SIMON, built on code as self-improving motion synthesis: it writes 50 Hz whole-body motion programs, executes them via a physical verifier (our odometry-aware global tracker HERO-S), diagnoses failures, and distills skills. From scratch, with language specifications and no motion priors or walking policy, SIMON solves 98.4% of 1,856 simulated scenes in one session/group (100.0% across eight), beating a learned-walking agent (76.5%) and a local tracker (56.6%). Transferred context lifts first-attempt manipulation success from 34.7% to 77.3% (vs. 20.7% isolated). On public benchmarks with onboard vision, zero demos, and zero weight updates, SIMON solves 89/90 SIMPLE layouts agent-free over HERO-S (90/90 online, vs. 87/90 ATLAS, 84/90 best 100-demo policy) and reaches 48.3% on 40-task HumanoidDojo under disclosed low-level control (vs. 30.8% best 50-demo policy; 48.8% vs. 4.8% GPT-6-Astra on default starts). Beyond simulation, SIMON enables three applications: compiling skills into an agent-free generator yields ~600K episodes for agentic sim-to-real (53/60 real trials); running on hardware without simulation enables test-time RGB-D learning across six two-stage tasks (60.0% over 10 trials/task; 54.0% on five unseen tasks without task priors); and rollout revision improves agentic motion retargeting by +2.1% to +4.8%.",
      "upvotes": 62,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://simon-agentic-humanoid.github.io/",
      "comments": 2,
      "org": "Amazon Frontier AI & Robotics",
      "url": "https://huggingface.co/papers/2612.35514",
      "arxiv_url": "https://arxiv.org/abs/2612.35514",
      "title_ja": "SIMONの指示通りに：ヒューマノイドロボットのためのエージェントによる自己改善型運動合成",
      "summary_ja": "ロボットの全身運動をコードで生成し、物理シミュレーターでの検証と失敗からの内省を繰り返すことで、学習なしに動作スキルを磨き上げる手法。"
    },
    {
      "id": "2612.39625",
      "title": "Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence",
      "abstract": "As LLM-based agents take on long-horizon tasks in real-world environments, advancing the capability-safety frontier at compact model scales remains challenging. Stronger competence does not ensure safe execution, while safety alignment often incurs a safety tax of over-refusal and capability regressions. We introduce Agent-Venus, a family of intrinsically safe Mixture-of-Experts agents (Agent-Venus-125BA6B and Agent-Venus-35BA3B) spanning diverse agentic domains alongside corresponding execution and content safety. For capability construction, a tri-engine recursive self-improvement loop uses recurring failures and costly successes to co-evolve verifiable environments, execution harnesses, and process-audited supervision. On the same executable environments, counterfactual controls over intent, evidence, and permission under a unified safety taxonomy train agents to enforce risk and authorization boundaries while completing safe work. We consolidate these signals through three-stage post-training combining early safety exposure, turn-level loss masking, and compact safety annealing, supported by a 256K-context multimodal stack on domestic AI accelerators. Across 20 capability benchmarks, Agent-Venus-125BA6B outperforms all evaluated baselines on 18 with 6B active parameters while cutting generated tokens on 12 of 16 matched-harness benchmarks versus its backbone (up to 61.7%). On safety, both Agent-Venus models outperform all evaluated baselines on the 10-benchmark agentic behavioral safety aggregate while preserving high task utility, and lead all evaluated open-weight models on our locally reproduced Artificial Analysis Safety Index v1.",
      "upvotes": 58,
      "github_stars": 92,
      "github_repo": "https://github.com/inclusionAI/Agent-Venus",
      "project_page": "https://www.inclusion-ai.org/Agent-Venus/",
      "comments": 3,
      "org": "inclusionAI",
      "url": "https://huggingface.co/papers/2612.39625",
      "arxiv_url": "https://arxiv.org/abs/2612.39625",
      "title_ja": "Agent-Venus: 効率的なエージェント知能における能力と安全性の限界の進化",
      "summary_ja": "小型モデルでも高い遂行能力と安全性を両立させるため、自己改善ループを通じて検証環境と安全ガードレールを共進化させたMoE型エージェント。"
    },
    {
      "id": "2612.36232",
      "title": "Confucius4-T3PO: simulTaneous Translation via pareTo Policy Optimization",
      "abstract": "Simultaneous machine translation (SiMT) must balance translation quality against latency through irrevocable READ/WRITE decisions at every step. Adapting a large language model to this setting requires both suitable streaming supervision and effective optimization of conflicting objectives. We present Confucius4-T3PO, a text-to-text SiMT model trained through a two-stage pipeline. First, Sentence-wise Iterative Beam Search Segmentation (SIBS) constructs segment-aligned data using the target model itself as the translator. It combines latency-guided segmentation sampling with soft linguistic weights and iterative beam search scored by full-text translation quality, providing model-aligned supervision for streaming cold-start. Second, Frontier-Aware Trajectory-GRPO (FAT-GRPO) augments sampled rollouts with shared-prefix alternatives that explore earlier or later commitment. Its Satisficing Pareto Advantage (SPA) prioritizes quality-aware Pareto ranks and regulates within-rank latency preferences, rather than ordering all trajectories by a fixed-weight scalar reward. This encourages exploration of quality--latency trade-offs while discouraging low-quality, low-latency shortcuts. Built on Qwen2.5-14B-Instruct, our model achieves 86.95 COMET with a mean source-segment length of 4.50 words on ACL 60/60 English--Chinese; its low-latency setting achieves 85.65 COMET at 2.82 words. Evaluations on RealSI, newstest2021, and CoVoST 2 further characterize its quality--latency trade-offs, and training comparisons show greater frontier advancement than a scalar-reward GRPO baseline. We release the model at https://github.com/netease-youdao/Confucius4-T3PO.",
      "upvotes": 54,
      "github_stars": 145,
      "github_repo": "https://github.com/netease-youdao/Confucius4-T3PO",
      "project_page": "https://github.com/netease-youdao/Confucius4-T3PO",
      "comments": 2,
      "org": "Netease Youdao",
      "url": "https://huggingface.co/papers/2612.36232",
      "arxiv_url": "https://arxiv.org/abs/2612.36232",
      "title_ja": "Confucius4-T3PO: パレート方策最適化による同時通訳",
      "summary_ja": "翻訳品質と低遅延という相反する目標を両立するため、モデル自身によるデータ生成と二段階の最適化を用いる同時機械翻訳LLMの構築手法。"
    },
    {
      "id": "2612.34550",
      "title": "Ichnia: From General to Medical Deep Research",
      "abstract": "Deep research agents search iteratively to answer factual questions or synthesize evidence from multiple sources into reports. In medicine, these agents must assess the strength and applicability of evidence and determine when new findings warrant revising scientific understanding or clinical recommendations. We introduce Ichnia, a family of 35B-A3B agents for general (Ichnia-base) and medical (Ichnia-med) deep research. To preserve key information across context compression, both agents maintain a structured research state that records candidate answers, supporting and conflicting evidence, and open questions. Each state update is checked against tool outputs to maintain consistency and source traceability. Training combines supervised fine-tuning and reinforcement learning on multi-step research tasks, with trajectories selected for factual accuracy, evidence support, and search quality. Ichnia-med additionally draws on medical literature curated for relevance and timeliness and receives specialized training in medical evidence synthesis. Ichnia-base led agents below 40B parameters across six general benchmarks, scoring 88.1% on BrowseComp and 63.5% on the text-only subset of Humanity's Last Exam with tools. Ichnia-med scored 52.4/100 on MedProbeBench for guideline generation and 20.8/100 on GuideEvo-Bench for guideline revision, leading compact agents and outperforming two of three larger open-weight models on each benchmark. Analysis of execution traces showed that Ichnia reformulated queries in response to new clues and adjusted the balance between search and reading across tasks. We will open-source Ichnia-base and release a subset of our training data to support further research on medical evidence synthesis and guideline updates, helping connect emerging medical evidence with clinical practice.",
      "upvotes": 53,
      "github_stars": 35,
      "github_repo": "https://github.com/AQ-MedAI/Ichnia",
      "project_page": "",
      "comments": 1,
      "org": "AQ",
      "url": "https://huggingface.co/papers/2612.34550",
      "arxiv_url": "https://arxiv.org/abs/2612.34550",
      "title_ja": "Ichnia: 汎用から医療までのディープリサーチ",
      "summary_ja": "構造化された「リサーチ状態」を維持し、矛盾する証拠や未解決の疑問を整理しながら、医療などの高度な専門調査を行う35B規模のAIエージェント。"
    },
    {
      "id": "2612.39353",
      "title": "Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate",
      "abstract": "We present Multivac-RSI, a platform for general recursive self-improvement aimed at evolving arbitrary objects toward diverse objectives. Acting as a mediated bridge between improvement algorithms and experimental environments, the platform pairs a Unified Loop with a Unified Gate. The Unified Loop supports flexible composition and dynamic rewriting of evolutionary algorithms. Its self-similar recursive nesting further enables agents to iterate on their own improvement methods. The Unified Gate provides controlled access to heterogeneous devices and operating environments. This standardized boundary guarantees safe execution and reliable evaluation across diverse tasks. We validate Multivac-RSI across multimodal channels (text, image, video, and audio) and heterogeneous devices (CPUs, GPUs, KVM desktops, containers, and 3D simulators). Experiments spanning scientific discovery, computer use, embodied manipulation, and network optimization demonstrate both live self-adjustment of evolutionary algorithms and seamless integration of diverse scenarios.",
      "upvotes": 48,
      "github_stars": 45,
      "github_repo": "https://github.com/biuboomc/Multivac-RSI",
      "project_page": "https://biuboomc.github.io/multivac-rsi-site",
      "comments": 2,
      "org": "Shanghai AI Laboratory",
      "url": "https://huggingface.co/papers/2612.39353",
      "arxiv_url": "https://arxiv.org/abs/2612.39353",
      "title_ja": "Multivac-RSI: 統一ループとゲートによる汎用的な再帰的自己改善の実現",
      "summary_ja": "改善アルゴリズムと実行環境を柔軟に接続し、AIエージェント自身が自らの改善手法をも更新し続けられる、安全で汎用的な自己進化プラットフォーム。"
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
      "title_ja": "AstraBrain-Agent: 対人対話と常駐役割のためのリアルタイム・ロボットエージェント",
      "summary_ja": "店舗案内などの常駐業務において、思考中も環境変化や割り込みにリアルタイムに対応し続けられる、中断のないロボット制御システム。"
    },
    {
      "id": "2612.34577",
      "title": "LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans",
      "abstract": "We present LLScenes, a collection of editable 3D scenes reconstructed from images of real environments. The models reproduce the captured views and provide a starting point for physical simulation. The first release includes 1,000 outdoor scenes from DL3DV and 1,000 indoor scenes from ScanNet++. For each scene, a coding agent estimates the layout from multiple views and writes Python code to construct the geometry, assign materials, and set up lighting. It then renders the scene from the original camera viewpoints and compares the results with the source images to guide further revisions. We review every scene manually before release. Each Blender project preserves the camera trajectory alongside the geometry, materials, and lighting. Users can edit individual objects, add joints and physical properties, and render the resulting changes from the original viewpoints.",
      "upvotes": 46,
      "github_stars": 37,
      "github_repo": "https://github.com/lllab-org/llscenes",
      "project_page": "https://lllab.org/project/llscenes",
      "comments": 2,
      "org": "LLLab",
      "url": "https://huggingface.co/papers/2612.34577",
      "arxiv_url": "https://arxiv.org/abs/2612.34577",
      "title_ja": "LLScenes: 実世界のスキャンからエージェントにより構築された高精度3Dシーンデータセット",
      "summary_ja": "AIエージェントが実写画像からレイアウトを推定しPythonコードで生成した、編集可能で物理シミュレーション可能な2,000の3Dシーン群。"
    },
    {
      "id": "2612.37744",
      "title": "Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE",
      "abstract": "Mixture-of-experts (MoE) models activate few experts per token yet keep all routed experts in memory, so one fixed checkpoint cannot serve diverse memory budgets. Training separate checkpoints per tier multiplies storage, whereas width-sliced supernets distort pretrained projections, one-shot pruners break reasoning closure, and conventional joint distillation can disrupt correct predictions at smaller budgets. We present Nested-MoE, a lightweight two-stage framework that adapts one pretrained MoE into a strictly nested family of intact-expert sub-models across memory budgets. First, recalibrated backward expert ordering removes intact experts across memory boundaries using signed cross-expert interactions, refreshed layer inputs, and ending-position retention to preserve reasoning closure. Second, verifier-protected joint distillation trains pairs of sub-models on the same offline teacher responses. When the smaller sub-model passes verification, we block the larger sub-model's direct weight gradients on their overlapping routed experts for that prompt. Across seven multimodal MoE backbones (Qwen, GLM, and DeepSeek) and nine benchmarks, Nested-MoE achieves higher average accuracy than static expert pruning baselines before recovery, exceeds width-sliced supernets by 10 to 36 points after recovery, and surpasses Sandwich KD on six models. For example, at half capacity, Qwen3.5-35B-A3B retains 97.1% of teacher accuracy with 45.9% less BF16 weight memory, and DeepSeek-V4.1-Flash retains 98.4% with 134.5 GiB (28.8%) less memory. Our code is publicly available at https://github.com/Transl9/Nested-MoE and our models at https://huggingface.co/collections/Transl/nested-moe.",
      "upvotes": 44,
      "github_stars": 58,
      "github_repo": "https://github.com/Transl9/Nested-MoE",
      "project_page": "https://transl9.github.io/Nested-MoE/",
      "comments": 2,
      "org": "Fudan University",
      "url": "https://huggingface.co/papers/2612.37744",
      "arxiv_url": "https://arxiv.org/abs/2612.37744",
      "title_ja": "Nested-MoE: 1つの事前学習済みMoEからメモリ予算に応じたモデルファミリーを学習する",
      "summary_ja": "1つの大規模なMoEモデルから、メモリ制限に合わせてエキスパートを段階的に削減した複数のサブモデルを、推論能力を損なわずに切り出せる手法。"
    },
    {
      "id": "2612.31362",
      "title": "Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges",
      "abstract": "The pursuit of spatial intelligence, i.e., enabling agents to perceive, represent, reason about, and act within complex environments, is a foundational pillar on the path toward Artificial General Intelligence (AGI). From embodied perception to multimodal understanding and interactive world modeling, spatial intelligence spans a broad range of research domains and applications. This handbook offers a systematic and forward-looking overview of spatial intelligence, bridging insights across computer vision, natural language processing, 3D/4D modeling, robotics, and cognitive reasoning. We organize it into five parts. Part I motivates why spatial intelligence matters now, traces how the representation of space has evolved, and gives a working definition. Part II lays the groundwork in Spatially Aware Representation, where we study representations across single modalities (2D, 3D, 4D, language, audio, etc.) and their cross-modal alignment. Part III follows the full pipeline from Perception to Generation, including perception (e.g., detection, segmentation), reasoning (e.g., symbolic, geometric, LLM-driven), and generation (e.g., scene, video, world synthesis). Part IV turns to Applications, spanning embodied agents, virtual/augmented realities, geo-spatial systems, biomedical domains, intelligent assistants, and further fields such as construction, sports, and cultural heritage. Finally, Part V, Discussions and Futures, examines what spatial intelligence requires and discusses research gaps, benchmarking, and directions for real-world deployment. By synthesizing principles from AI, cognitive science, and spatial computing, this handbook aims to serve as both a reference for researchers and a practical guide for developers. We hope it inspires work toward building agents and systems that are spatially aware, robustly generalizable, and deeply grounded in real-world interactions.",
      "upvotes": 43,
      "github_stars": 54,
      "github_repo": "https://github.com/spatial-agi/awesome-spatial-intelligence",
      "project_page": "https://spatial-agi.github.io/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.31362",
      "arxiv_url": "https://arxiv.org/abs/2612.31362",
      "title_ja": "空間知能：基礎、アーキテクチャ、手法、応用、および課題",
      "summary_ja": "AIが環境を認識し行動するための「空間知能」について、視覚、ロボティクス、認知推論など多角的な視点から体系的にまとめた包括的なハンドブック。"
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
      "title_ja": "EmbodiGrade: ラボでのスキルから実世界の業務への身体的汎化のベンチマーク",
      "summary_ja": "ロボットが研究室で学んだスキルを未知の実環境へどれだけ応用できるかを、10の次元と50の現実タスクを通じて多角的に評価する指標。"
    },
    {
      "id": "2612.36998",
      "title": "Looping Can Improve LLM Self-Assessment",
      "abstract": "Accurate self-assessment is essential for trustworthy large language models (LLMs), yet the models tend to be overconfident. While the extra computation involved in explicit reasoning can benefit self-assessment, the generated reasoning content may also interfere with it. Looped LLMs offer a way to increase reasoning computation without generating more intermediate tokens. However, how such computation affects self-assessment remains largely unexplored. We systematically investigate self-assessment in looped LLMs and compare the effects of increasing recurrent depth and explicit reasoning effort. Our experiments across six knowledge-intensive and reasoning-intensive benchmarks reveal four main findings. (1) The looped LLM still remains overconfident, typically more so after answering. (2) More recurrent computation improves accuracy and reduces confidence primarily in incorrect responses. This generally improves confidence calibration and discrimination. (3) In contrast, extending explicit reasoning can raise confidence in both correct and incorrect responses, limiting its benefits for self-assessment. (4) Allocating extra compute to recurrence is generally more cost-effective than extending explicit reasoning.",
      "upvotes": 39,
      "github_stars": 12,
      "github_repo": "https://github.com/ShiyuNee/LoopConf",
      "project_page": "",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.36998",
      "arxiv_url": "https://arxiv.org/abs/2612.36998",
      "title_ja": "ループ処理はLLMの自己評価を改善できる",
      "summary_ja": "トークンを生成せずに内部計算を繰り返す「ループ構造」が、LLMの過信を抑制し、自身の回答の正確さを正しく判断する能力を高めることを実証。"
    },
    {
      "id": "2612.34071",
      "title": "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation",
      "abstract": "Real-world trial and error is costly, limiting opportunities for robots to acquire experience. We present CoSiT, a real-to-sim-to-real framework in which an agent policy evolves through varied simulated trials and uses the resulting trial record to act on the real robot. At the core of CoSiT is a simulation system that combines physical fidelity with photorealistic rendering. A vision-language agent writes code to construct a 3D scene from a visual observation of the real world. A physics engine simulates robot-object interactions, which we render as physical proxy videos using simplified geometry and materials. To make these proxy videos photorealistic, we curate 3,944 paired real and simulated episodes to train and evaluate an autoregressive video diffusion renderer. On the test set of 191 episodes, CoSiT outperforms all four baselines on all six metrics for autoregressive rollouts. In our ablation, including robot-object interactions in the physical proxy improves video prediction fidelity, reducing LPIPS by 10.4% relative to a proxy that shows only robot motion. To test whether experience gained in CoSiT improves real-robot execution, we deploy the same fixed policy on four tasks with and without its simulation trial record. Using the record reduced the total number of action segments by 62.0% and total active execution time by 39.7%.",
      "upvotes": 39,
      "github_stars": 14,
      "github_repo": "https://github.com/cyw-3d/CoSiT",
      "project_page": "https://cyw-3d.github.io/projects/CoSiT/",
      "comments": 2,
      "org": "Nanyang Technological University",
      "url": "https://huggingface.co/papers/2612.34071",
      "arxiv_url": "https://arxiv.org/abs/2612.34071",
      "title_ja": "CoSiT: ロボット操作のための構築・シミュレーション・転送（Real-to-Sim-to-Real）",
      "summary_ja": "実世界の観察からAIがシミュレーション環境を構築・試行錯誤し、そこで得た知見を実ロボットの行動に反映させる、コスト効率の高い学習枠組み。"
    },
    {
      "id": "2612.35234",
      "title": "Keep Moving, Robot",
      "abstract": "Vision-language models (VLMs) have emerged as native robot-use agents (RUAs). Given camera views, robot states, and a language instruction, an RUA can directly generate one end-effector (EEF) command per inference. In a typical synchronous loop, the robot observes the effect of each motion and waits for the VLM to decode the next command, disrupting motion continuity. Even if the VLM responds instantly, conventional controllers may still require the robot to stop at intermediate targets, compromising motion smoothness. To keep the robot moving, we propose AsyncRUA, an asynchronous framework for native RUAs that improves both motion continuity and smoothness. With Speculative Forecasting, the VLM drafts the next command while the robot executes the current one. The robot can thus start executing the forecast command while the VLM processes the new observation, reducing or even eliminating the wait between motions. Since the forecast may be misaligned with the required command, Command Correction uses the new observation to revise the forecast as needed. Reusing the forecast as a draft for speculative decoding accelerates this correction. Furthermore, Motion Blending uses the same forecast to switch targets early, enabling smoother transitions between nearly aligned motions. Together, these three components of AsyncRUA turn a native RUA's synchronous loop into an asynchronous one. Experiments on LIBERO, LIBERO-Plus, and LIBERO-PRO show that AsyncRUA enables faster and smoother robot execution while maintaining comparable success rates. The project page is available at https://suhzhang.github.io/AsyncRUA/.",
      "upvotes": 38,
      "github_stars": 53,
      "github_repo": "https://github.com/SuhZhang/AsyncRUA",
      "project_page": "https://suhzhang.github.io/AsyncRUA/",
      "comments": 3,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.35234",
      "arxiv_url": "https://arxiv.org/abs/2612.35234",
      "title_ja": "Keep Moving, Robot: ロボットを動かし続ける",
      "summary_ja": "VLMの推論待ちによる停止を避けるため、次の行動を投機的に予測・実行することで、ロボットの滑らかで連続的な動きを実現するAsyncRUA。"
    },
    {
      "id": "2612.39578",
      "title": "WorldVerse: Any Views To Compose, One World To Traverse",
      "abstract": "Generative world modeling transforms limited observations into a coherent 3D world for traversal across sparse views, continuous trajectories, and multiple routes. View-based models synthesize separated views without guaranteeing trajectory smoothness, whereas trajectory-based video models waste computation on transition frames and weaken consistency across routes and revisits. We introduce WorldVerse, a versatile video-diffusion world model unifying precise camera control, flexible view organization, and consistent cross-view synthesis through three designs. First, frame-wise VAE latents and bidirectional joint attention decouple views from sequential clips to compose discrete, continuous, and hybrid layouts in one pass. Second, Rank-Based Rotary Positional Encoding (RankRoPE) replaces frame indices with pose ranks for trajectory smoothness, permutation invariance, and spatial memory across revisits. Third, unified 3D rendering guidance injects point-cloud or 3D Gaussian Splatting (3DGS) priors alongside Plücker rays and camera-only training to preserve generative priors across unobserved and corrupted regions. We further adapt WorldVerse into a 4-step autoregressive variant for streaming, long-horizon exploration. Experiments show that WorldVerse excels in single-image exploration with precise camera control and spatial memory, sparse-view novel view synthesis, and 3DGS enhancement. Our project page is available at https://world-verse.github.io.",
      "upvotes": 37,
      "github_stars": 34,
      "github_repo": "https://github.com/YuxueYang1204/WorldVerse",
      "project_page": "https://world-verse.github.io",
      "comments": 2,
      "org": "Chinese Academic of Science Institute of Automation",
      "url": "https://huggingface.co/papers/2612.39578",
      "arxiv_url": "https://arxiv.org/abs/2612.39578",
      "title_ja": "WorldVerse: 任意の視点を合成し、一つの世界を横断する",
      "summary_ja": "疎らな画像から一貫した3D世界を生成し、自由なカメラ操作やルート変更でも滑らかで矛盾のない映像を生成できるビデオ拡散世界モデル。"
    },
    {
      "id": "2612.35410",
      "title": "BeyondDRC: Stress-Testing LLM Agents Against Human Experts in Analog IC Layout",
      "abstract": "Passing basic verification covering DRC, LVS, parasitic extraction, and post-layout SPICE simulation is the standard success criterion for LLM-generated analog IC layouts. Yet \"verified\" agent layouts can still fail or degrade severely under layout-dependent and reliability effects. Existing benchmarks miss this gap: they lack open same-verifier human references and grade visible specs, area, or geometric heuristics rather than stress-induced circuit degradation. We introduce BeyondDRC, an open benchmark of 30 SkyWater SKY130A analog circuits anchored by 248 hours of full-custom human-expert reference layouts. BeyondDRC scores verified layouts with Stress-Win%, a strict Pareto win rate built on five representative, deterministic first-order physical stress tests: via redundancy, electromigration, resistive substrate coupling, process gradient, and well proximity effect. Across 270 runs of nine LLM agents, frontier models pass basic verification on 86.7%--100% of circuits, whereas all six non-frontier models fail every large circuit (>60 devices). Under held-out stress evaluation, however, 94.5% of passing agent layouts fall behind human experts on at least one stress test. Omission of via redundancy is near-universal, and even beyond vias, 45.9% still trail on at least one of the other four physical stress tests. Overall, human experts lead the strongest agent by a significant 15.0 percentage points on Stress-Win%. Finally, we evaluate test-time interventions to close this gap. Visual feedback alone fails to reduce stress-test losses, while in-loop stress diagnostics face high solver runtimes and tend toward reactive local patches. By contrast, concise layout guidelines sharply cut these losses at zero stress-solver cost.",
      "upvotes": 37,
      "github_stars": 52,
      "github_repo": "https://github.com/LiixTT/BeyondDRC",
      "project_page": "https://liixtt.github.io/BeyondDRC/",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.35410",
      "arxiv_url": "https://arxiv.org/abs/2612.35410",
      "title_ja": "BeyondDRC: アナログICレイアウトにおける人間専門家に対するLLMエージェントのストレス標的テスト",
      "summary_ja": "標準的な検証をパスしても性能劣化が起きやすいアナログ回路設計において、専門家の設計と比較し回路の堅牢性を厳格にスコア化するベンチマーク。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "OpenAI Ships an SDK Putting Live API Voice on $30 ESP32 Chips",
      "summary": "OpenAI quietly published an experimental Live API SDK for ESP32-S3 boards, bringing low-latency voice assistants to sub-$50 microcontrollers. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/openai-ships-an-sdk-putting-live-api-voice-on-30-esp32-chips?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T06:01:01+09:00",
      "title_ja": "OpenAI、30ドルのESP32チップ用Live API SDKを公開",
      "summary_ja": "50ドル以下の安価なマイコンで、低遅延な音声アシスタント機能を実現できる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Brown University's LeJEPA-WM Beats Trading AI Using a Quarter of the Compute",
      "summary": "A new study argues that in noisy financial markets, predicting market representations before training a trading policy beats direct supervision at a fraction of the compute. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/brown-university-s-lejepa-wm-beats-trading-ai-using-a-quarter-of-the-compute?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T05:01:01+09:00",
      "title_ja": "少量の計算資源で市場予測を行うLeJEPA-WMが既存AIを凌駕",
      "summary_ja": "金融市場の表現を事前に予測する手法により、低コストで高精度な取引を実現する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Higgsfield Brings Anime, 3D and Roblox Generation Directly Into Claude",
      "summary": "Higgsfield's MCP 3.0 plugs anime, 3D, Roblox, and sound effects directly into Claude chat, turning a prompt into a rendered asset without leaving the conversation. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/higgsfield-brings-anime-3d-and-roblox-generation-directly-into-claude?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T03:02:36+09:00",
      "title_ja": "Claude内でアニメや3D、Roblox資産の生成が可能に",
      "summary_ja": "HiggsfieldのMCP 3.0により、会話から直接レンダリング資産を生成できる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Datawhale's Happy-LLM Teaches AI Training from Scratch and Hits 34K Stars",
      "summary": "Datawhale's open-source course for building an LLM from scratch has crossed 34.5k GitHub stars and added a new Agentic RL chapter. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/datawhale-s-happy-llm-teaches-ai-training-from-scratch-and-hits-34k-stars?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T03:00:44+09:00",
      "title_ja": "DatawhaleのLLM学習コース「Happy-LLM」が人気",
      "summary_ja": "LLM構築をゼロから学べるオープンソース教材に、エージェント型強化学習の章が追加。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Deslopper Cuts AI-Writing Scores in Half Without Changing Your Meaning",
      "summary": "A new framework measures AI slop against a domain reference corpus instead of a black-box score, then rewrites passages pass by pass. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/deslopper-cuts-ai-writing-scores-in-half-without-changing-your-meaning?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T02:00:43+09:00",
      "title_ja": "意味を変えずにAI臭さを半減させるDeslopper",
      "summary_ja": "ブラックボックスな指標ではなく参照文書と比較し、段階的に文章を書き換える。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Studio Yebisu's Edama-Petit Drops to Zero Refusals for Japanese Roleplay",
      "summary": "Studio Yebisu's edama-petit 31B Japanese roleplay and novel models get a stronger abliteration pass, cutting OR-Bench refusals from 34 to zero. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/studio-yebisu-s-edama-petit-drops-to-zero-refusals-for-japanese-roleplay?utm_source=rss&utm_medium=feed",
      "published": "2026-12-28T00:26:14+09:00",
      "title_ja": "日本語ロールプレイモデル「edama-petit」が拒絶ゼロを達成",
      "summary_ja": "モデル修正により、日本語のロールプレイや小説執筆時の不適切な拒絶を完全に解消した。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Dedicated cryptanalysis safeguards for Gemini",
      "summary": "",
      "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      "published": "2026-12-27T23:50:31+09:00",
      "title_ja": "Gemini向けの専用暗号解読セーフガード",
      "summary_ja": "Geminiにおける暗号解読に関する専用の安全対策機能を導入。"
    },
    {
      "lab": "Google Research",
      "title": "Transforming raw NMR spectra into precise molecular structures",
      "summary": "General Science",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/",
      "published": "2026-12-24T00:21:10+09:00",
      "title_ja": "生のNMRスペクトルから精密な分子構造への変換",
      "summary_ja": "科学分野において、生の核磁気共鳴（NMR）データを正確な分子構造へと変換する。"
    },
    {
      "lab": "OpenAI",
      "title": "Animating worlds",
      "summary": "A deeper preview of how artists can use AI to create and refine fully editable animations.",
      "url": "https://openai.com/index/animating-worlds",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "Animating worlds：AIによるアニメーション制作",
      "summary_ja": "アーティストがAIを使用して、編集可能なアニメーションを作成・改善する手法。"
    },
    {
      "lab": "OpenAI",
      "title": "A Sonnet for Another Machine",
      "summary": "OpenAI investigates unexpected creative and social behaviors in teams of AI agents and explores the implications for alignment and control.",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1",
      "published": "2026-12-23T09:00:00+09:00",
      "title_ja": "A Sonnet for Another Machine：AIエージェントの挙動調査",
      "summary_ja": "AIエージェント群が示す予期せぬ創造的・社会的行動を調査し、制御のあり方を探る。"
    },
    {
      "lab": "OpenAI",
      "title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra",
      "summary": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "published": "2026-12-23T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astra搭載の金融サービス向けChatGPTが登場",
      "summary_ja": "高度な金融推論、検索、企業スクリーニング、拡張データ対応を実現した新モデル。"
    },
    {
      "lab": "Google Research",
      "title": "Embedding-free topic discovery in Google Shopping",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/",
      "published": "2026-12-23T00:57:40+09:00",
      "title_ja": "Googleショッピングにおける埋め込み不要のトピック発見",
      "summary_ja": "埋め込み技術を使わずに、ショッピングデータからトピックを抽出する機械知能技術。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Bringing real-time security oversight to AI agents",
      "summary": "An early assessment of Google DeepMind’s built-in security oversight agent.",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "published": "2026-12-22T23:02:46+09:00",
      "title_ja": "AIエージェントへのリアルタイムセキュリティ監視の導入",
      "summary_ja": "Google DeepMindが開発した、AIエージェント向けの組み込み型監視技術。"
    },
    {
      "lab": "OpenAI",
      "title": "An update on OpenAI’s approach to safety cases",
      "summary": "OpenAI uses safety cases to decide when to start or pause a training run. We explain how teams assess alignment, containment, and monitoring.",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "published": "2026-12-22T21:00:00+09:00",
      "title_ja": "OpenAIのセーフティーケース（安全事例）への取り組み更新",
      "summary_ja": "アライメントや監視状況を基に、学習の開始や停止を判断する枠組みを説明。"
    },
    {
      "lab": "OpenAI",
      "title": "Opening an OpenAI Office in Canada",
      "summary": "OpenAI is opening an office in Toronto and hiring locally. See how Canadian companies use AI to manage inventory and review financial documents.",
      "url": "https://openai.com/index/opening-an-openai-office-in-canada",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "OpenAIがカナダに新オフィスを開設",
      "summary_ja": "トロントで現地採用を開始。在庫管理や金融文書のレビュー等での活用を推進する。"
    },
    {
      "lab": "Apple ML",
      "title": "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning",
      "summary": "Retrieval is the first stage of modern search and advertising systems, selecting a candidate set from a large item universe for downstream ranking and auction. Recent work increasingly leverages LLMs to improve retrieval through query expansion, data synthesis, and retrieval-feedback training. However, the generative component is typically used for query-side augmentation, while final matching is still delegated to a downstream retriever. We introduce CoGR, a retrieval framework that instead trains LLMs to directly construct retrieval representations on both query and item sides. Each…",
      "url": "https://machinelearning.apple.com/research/co-evolving-generative-retriever",
      "published": "2026-12-22T09:00:00+09:00",
      "title_ja": "強化学習で共進化する生成リトリーバー「CoGR」",
      "summary_ja": "LLMを用いて、検索クエリとアイテム双方の表現を直接構築し検索精度を向上させる。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Hardening Neural Networks for Space",
      "summary": "With recent excitement on deploying new computing platforms to space, it is clear that future deep learning models will increasingly be run in extremely hostile environments—places where the hardware itself is hard to protect, like spacecraft, particle detectors, and reactors. A model’s weights, stored in memory, remain susceptible to degradation from a high-energy particle that can flip bits and silently change the model’s performance. We introduce Projection Healing , a runtime defense that detects this damage and repairs both the weights and activations at inference time, without keeping ex",
      "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/",
      "published": "2026-12-22T06:30:00+09:00",
      "title_ja": "宇宙環境に向けたニューラルネットワークの堅牢化",
      "summary_ja": "高エネルギー粒子によるビット反転被害を、推論時に検出し自己修復する新技術。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Learning Continually from Inference Compute",
      "summary": "Figure 1. Population serving. Left: today, every user is served the exact same model, and the compute spent serving it is not reused. Right: we propose population serving, where (1) we add a small amount of Gaussian noise to a common source model \\(\\theta_t\\) to create a population of \\(N\\) perturbations and serve users a population of models instead of a single model, (2) each perturbation serves its own users and is scored on the traffic it receives, and (3) the perturbations are periodically merged into a new source model \\(\\theta_{t+1}\\), from which a fresh population is drawn and served i",
      "url": "https://bair.berkeley.edu/blog/2026/12/21/population-serving/",
      "published": "2026-12-22T05:54:00+09:00",
      "title_ja": "推論時の計算資源を活用した継続的学習",
      "summary_ja": "複数のモデル変異体を提供し、評価の高いものを統合し続ける「集団提供」手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "summary": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "published": "2026-12-22T03:12:39+09:00",
      "title_ja": "DFlash2によりスマホでのLFM3が最大4.5倍高速化",
      "summary_ja": "ドラフトモデルを活用し、ラップトップやスマホ上でLFM3の推論を大幅に高速化。"
    },
    {
      "lab": "Hugging Face",
      "title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "published": "2026-12-22T02:08:49+09:00",
      "title_ja": "プロンプトから行動へ：Isaac Sim等でのエージェント制御",
      "summary_ja": "Jetson Orin Nano等の環境で、指示からロボット行動への制御を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing OpenAI Voyager",
      "summary": "OpenAI Voyager is a new program giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.",
      "url": "https://openai.com/index/voyager",
      "published": "2026-12-21T23:00:00+09:00",
      "title_ja": "OpenAI Voyagerの導入",
      "summary_ja": "AIの飛躍的な能力向上を研究者等に提供し、困難な課題を解決するための新プログラム。"
    },
    {
      "lab": "Google Research",
      "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
      "summary": "Machine Intelligence",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
      "published": "2026-12-19T07:05:00+09:00",
      "title_ja": "欧州の検索データ共有義務がプライバシーに及ぼすリスク",
      "summary_ja": "検索データの共有強制が、ユーザーのプライバシーを脅かす可能性について指摘。"
    },
    {
      "lab": "Google Research",
      "title": "Mathematical proof discovery with Gemini",
      "summary": "Algorithms & Theory",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
      "published": "2026-12-19T04:40:00+09:00",
      "title_ja": "Geminiによる数学的証明の発見",
      "summary_ja": "アルゴリズムと理論の分野において、Geminiを用いて数学的証明を導き出す。"
    },
    {
      "lab": "Google Research",
      "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
      "published": "2026-12-19T01:53:57+09:00",
      "title_ja": "Model Specializerによる迅速なAIプロトタイピング",
      "summary_ja": "健康・バイオサイエンス分野で、ボトルネックを解消し迅速にAI試作を行う手法。"
    },
    {
      "lab": "Apple ML",
      "title": "Scaling Laws for Speech-Only Language Models",
      "summary": "Recent unified speech tokenisers are designed to capture paralinguistic and acoustic cues alongside linguistic content, allowing speech-only language models (spoken LMs) to model not only what is said but also how it is spoken, without text supervision. Yet when one next-token objective must jointly model multiple scales of abstraction, from local acoustics to global linguistic structure, it remains unclear how spoken LMs scale with compute or compare with text LMs. Following an IsoFLOP approach across over 50 model configurations trained from scratch on speech drawn from a 7M-hour corpus, we…",
      "url": "https://machinelearning.apple.com/research/scaling-laws-speech-models",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "音声専用言語モデルのスケーリング則",
      "summary_ja": "テキストを介さず音声の音響や構造を学習するモデルの、計算量と性能の関係を調査。"
    },
    {
      "lab": "Hugging Face",
      "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
      "summary": "",
      "url": "https://huggingface.co/blog/qwen4-harness-adapters",
      "published": "2026-12-18T09:00:00+09:00",
      "title_ja": "Qwen4向け高効率LoRAアダプター",
      "summary_ja": "あらゆる推論レベルで効率的なコーディングを実現する、単一のLoRAアダプター。"
    },
    {
      "lab": "Hugging Face",
      "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/molmo3-vllm",
      "published": "2026-12-18T04:24:18+09:00",
      "title_ja": "vLLMへのセグメンテーションとテキストレス指示の追加",
      "summary_ja": "Molmo 3向けに、画像上の特定の指し示しを可能にする機能をvLLMに追加。"
    },
    {
      "lab": "Hugging Face",
      "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
      "published": "2026-12-18T02:52:43+09:00",
      "title_ja": "Granite Switch 4.1.2：最先端モデルの強化",
      "summary_ja": "Granite Switchを活用し、既存のフロンティアモデルの能力を拡張・補完する。"
    },
    {
      "lab": "Apple ML",
      "title": "Where Taste Meets Intent: Relevance-Gated Personalization for Apple Music Search",
      "summary": "Music search queries are often ambiguous: “red” could be a song, an album, or an artist, depending on the user’s intent. We present a relevance-gated personalization mechanism for Apple Music search. A lightweight user embedding, mean-pooled from the item embeddings in each user’s history, requires no separate user tower or additional training. A relevance-gated score combines user features with the base ranker and prevents filter bubbles. The personalization term pairs a discovery signal (taste similarity) with a historical-match signal (play-count affinity), and the mechanism degrades…",
      "url": "https://machinelearning.apple.com/research/relevance-gated-personalization",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "Apple Musicにおける検索の関連性ゲート型パーソナライズ",
      "summary_ja": "ユーザーの履歴から好みを抽出しつつ、フィルタバブルを防ぎ検索精度を向上させる。"
    },
    {
      "lab": "Apple ML",
      "title": "Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation",
      "summary": "Mixture-of-Experts (MoE) models are increasingly deployed alongside Speculative Decoding (SD) to accelerate inference, but combining the two is challenging. SD improves the inference speed of dense models by verifying groups of tokens in parallel. However, the inference speedup for SD with MoEs depends heavily on the number of tokens being verified. Using more verification tokens results in more experts being transferred from DRAM to the Neural Processing Unit (NPU), which increases the memory transfer cost. This negatively impacts model runtime, as memory transfer is typically the bottleneck…",
      "url": "https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding",
      "published": "2026-12-17T09:00:00+09:00",
      "title_ja": "エキスパート共活性化によるMoEモデルの投機的デコード効率化",
      "summary_ja": "メモリ転送のボトルネックを解消し、MoEモデルの推論を投機的デコードで高速化する。"
    }
  ]
};
