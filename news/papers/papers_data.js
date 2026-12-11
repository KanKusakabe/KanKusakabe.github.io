window.papersData = {
  "updated_at": "2026-12-11 19:22 JST",
  "arxiv": [
    {
      "id": "2612.08359",
      "title": "Unison: Byzantine Fault Tolerant LLM Inference on Heterogeneous GPUs",
      "url": "https://arxiv.org/abs/2612.08359",
      "pdf": "https://arxiv.org/pdf/2612.08359",
      "authors": [
        "Alberto Sonnino",
        "Lefteris Kokoris Kogias"
      ],
      "categories": [
        "cs.DC",
        "cs.AI"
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
        "cap",
        "new"
      ],
      "star_quote": "Unison makes providers agree on a specification of inference rather than on an implementation.",
      "signals": [],
      "headline": "異なるGPU間でもビット単位で一致する検証可能なLLM推論システム Unison",
      "what": "GPUベンダーに依存しない整数演算ベースの「正準関数」を定義し、f+1個のノードの一致で各ステップを証明する、Byzantine障害耐性を持つ推論プロトコルです。",
      "enables": "異種GPUが混在する環境でも、生成と検証を分離することで、標準的なvLLMに対して1.11〜1.24倍の低遅延で信頼性の高い証明付き出力を生成可能です。",
      "why_it_matters": "分散型コンピューティングにおいて、計算結果の正しさを安価に検証でき、不正なプロバイダーによる操作を防ぐことができます。",
      "tags": [
        "分散システム",
        "LLM",
        "信頼性"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.14417",
      "title": "Large Language Models Can Edit Robot Policies in Weight Space",
      "url": "https://arxiv.org/abs/2612.14417",
      "pdf": "https://arxiv.org/pdf/2612.14417",
      "authors": [
        "Sungmin Cho",
        "Jangwon Kim",
        "Soohee Han"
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
      "star_level": 2,
      "star_codes": [
        "cap"
      ],
      "star_quote": "introduce EDIT (Editing Deployed Policies at Inference Time), a framework in which a large language model directly modifies the weights of a deployed locomotion policy",
      "signals": [],
      "headline": "LLMがロボットポリシーの重みを直接編集して故障や未知の状況に対応するEDIT",
      "what": "バックプロパゲーションを行わず、LLMがデプロイされたロボットの制御ポリシー（重み）を推論時に直接書き換えるフレームワークです。System 2（LLM）が物理的な相互作用データから故障状況を推論し、System 1（制御器）を修正します。",
      "enables": "32件の故障ケースのうち30件で、ロボットの動作を停止させることなく歩行機能を回復させました。勾配ベースの微調整がほとんどのケースで失敗する中、中央値36秒という短時間での復旧を達成しています。",
      "why_it_matters": "訓練時に経験していない故障や物理的変化に対して、ロボットが自己修正して適応し続けるための新たなパラダイムを示しています。",
      "tags": [
        "ロボティクス",
        "LLM",
        "自己適応"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.13810",
      "title": "Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations",
      "url": "https://arxiv.org/abs/2612.13810",
      "pdf": "https://arxiv.org/pdf/2612.13810",
      "authors": [
        "Weijie Zhou",
        "Yuyang Zhang",
        "Zibo Zhang",
        "Chengwei Zhu",
        "Yufei Huang",
        "Zeyu Huang"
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
      "star_quote": "in real-robot manipulation, it surpasses $\\pi_{0.5}$ by 16.6 percentage points (83.3% vs. 66.7%).",
      "signals": [],
      "headline": "オンデマンド認知と常時稼働知覚を分離したロボット制御アーキテクチャHy-Embodied-Apexio-1.0",
      "what": "高負荷な認知層（Cognition-Sys2）と、常に動作する知覚・行動コア（PerAction）を階層的に分離したアーキテクチャです。予測の乖離やサブゴールの完了といった重要なイベントが発生した時のみ、上位の認知層を起動して再計画を行います。",
      "enables": "Cognition-Sys2への入力トークンレートを74%削減しながら、実機ロボット操作において従来モデルを16.6ポイント上回る83.3%の成功率を記録しました。",
      "why_it_matters": "推論コストの抑制と、動的な環境変化に対する高い応答性を両立させており、ロボットの自律的な継続運用に適しています。",
      "tags": [
        "ロボティクス",
        "マルチモーダルモデル",
        "リアルタイム制御"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.13981",
      "title": "OmniHMR: Non-parametric Human Mesh Recovery across Ages and Anatomies",
      "url": "https://arxiv.org/abs/2612.13981",
      "pdf": "https://arxiv.org/pdf/2612.13981",
      "authors": [
        "Agelos Kratimenos",
        "Georgios Chatzichristodoulou",
        "Yufu Wang",
        "Petros Maragos",
        "Kostas Daniilidis"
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
      "star_quote": "introduce OmniHMR, a single-image human mesh recovery network that predicts mesh vertices directly rather than body model parameters.",
      "signals": [],
      "headline": "年齢や身体構造に依存しない非パラメトリックな人体メッシュ復元フレームワークOmniHMR",
      "what": "従来の体型モデルのパラメータ推定ではなく、メッシュの頂点を直接予測する単一画像からの人体復元手法です。欠損した肢体は頂点の省略によって表現し、乳幼児から成人、身体欠損を持つ人々までを単一の表現で扱います。",
      "enables": "乳幼児の復元において従来手法が実サイズの1.8〜2.7倍で出力していた問題を解消し、欠損した腕の98%、脚の100%を正確に検知しました。",
      "why_it_matters": "特定の体型モデルの制約を排除することで、多様な年齢や身体的特徴を持つ人々を公平かつ正確にモデル化できる汎用性を備えています。",
      "tags": [
        "コンピュータビジョン",
        "3D復元",
        "ヒューマンポーズ推定"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14607",
      "title": "SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation",
      "url": "https://arxiv.org/abs/2612.14607",
      "pdf": "https://arxiv.org/pdf/2612.14607",
      "authors": [
        "Xukun Qin",
        "Pingrui Zhang",
        "Haotian Wang",
        "Xianqiang Gao",
        "Zhongrui You",
        "Junli Liu"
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
      "star_quote": "SpatialRT unlocks 65,535 concurrent worlds (64x over workstation peaks) at 1.01M FPS (208x-2,466x over complex-scene simulators)",
      "signals": [],
      "headline": "物理演算とレンダリングを完全分離し100万FPS超の高速シミュレーションを実現するSpatialRT",
      "what": "物理演算エンジンから独立した純粋なCUDAレンダリングエンジンです。静的なジオメトリと照明を共通のGPUシーンキャッシュにコンパイルし、任意の物理バックエンドで動くエージェントとレジスタレベルで融合させて描画します。",
      "enables": "単一GPUで最大65,535の並列環境を構築でき、複雑なシーンでも1.01M FPSという従来比200倍以上のレンダリング速度を実現しました。",
      "why_it_matters": "高品質な視覚的フィードバックを伴う強化学習や模倣学習の訓練時間を大幅に短縮し、大規模なエージェント学習の壁を打破します。",
      "tags": [
        "ロボティクス",
        "レンダリング",
        "シミュレーション"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15093",
      "title": "RoboLive: Real-Time Robot Manipulation with Vision Language Models through Latent Grounding",
      "url": "https://arxiv.org/abs/2612.15093",
      "pdf": "https://arxiv.org/pdf/2612.15093",
      "authors": [
        "Bingxuan Li",
        "Yizhuo Wu",
        "Siqi Song",
        "Rui Yang",
        "Tong Zhang",
        "Huan Zhang"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://robolive-latent2target.github.io",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "control interface that reads continuous action targets directly from VLM latents",
      "signals": [],
      "headline": "VLMの潜在空間から直接アクションを抽出するリアルタイム制御システムRoboLive",
      "what": "VLMの内部アテンションマップから直接連続的なアクションターゲットを読み取るLatent2Targetインターフェースを核としたシステムです。トークンデコードや外部知覚モデルを介さず、VLMの事前学習済み知識を直接制御に利用します。",
      "enables": "従来のVLMベースのエージェントと比較して6倍高速にタスクを完了し、移動する物体の把握など、リアルタイム性が要求される動的なタスクにおいて高い成功率を記録しました。",
      "why_it_matters": "VLMの強力な推論能力を、推論遅延を排除した形でロボットのリアルタイム制御に適用可能にした点が画期的です。",
      "tags": [
        "ロボティクス",
        "VLM",
        "リアルタイム制御"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15409",
      "title": "Aion: Unified 4D Reconstruction, Tracking, and Forecasting in Continuous Time",
      "url": "https://arxiv.org/abs/2612.15409",
      "pdf": "https://arxiv.org/pdf/2612.15409",
      "authors": [
        "Samuel Li",
        "Jiezhi Yang",
        "Pujith Kachana",
        "Zhengqing Wang",
        "Saurabh Nair",
        "Prajwal Chidananda"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://aion-4d.github.io",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "outperforming the strongest baselines by about 30%.",
      "signals": [],
      "headline": "連続時間軸での4D再構成・追跡・予測を統合する基盤モデルAion",
      "what": "タイムスタンプ付きのRGB画像を、連続的な4Dシーン表現にエンコードするモデルです。入力されたフレーム間だけでなく、未来の時点における物体の位置やカメラの動きもモデル化し、LiDARなどの非同期センサーデータからも学習可能です。",
      "enables": "入力フレーム以降の未来に対する3D軌跡予測において、最強のベースラインを約30%上回る精度を実現しました。また、数千フレームの長期追跡も高速かつ正確に行えます。",
      "why_it_matters": "断続的な観測から世界の連続的な変化を捉えることができ、ロボットの将来予測や高度な動画編集などに応用可能です。",
      "tags": [
        "コンピュータビジョン",
        "4D再構成",
        "将来予測"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15470",
      "title": "Phycoder: Physical Coding Model via Efficient Reinforcement Learning for Generalizable and Native Robot-Use",
      "url": "https://arxiv.org/abs/2612.15470",
      "pdf": "https://arxiv.org/pdf/2612.15470",
      "authors": [
        "Xvyuan Liu",
        "Honglin Zhang",
        "Zhiheng Zheng",
        "Zhaolu Wang",
        "Zhuohang Li",
        "Jingbo Xu"
      ],
      "categories": [
        "cs.RO",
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
      "star_quote": "Phycoder surpasses PEAR at 75.0% versus 74.4% in 3.1k H100 GPU-hours",
      "signals": [],
      "headline": "デモンストレーション不要でLLMをロボット制御に直接適合させるPhycoder",
      "what": "強化学習フレームワークSPARKを用いて、シミュレーション報酬のみからLLMをロボット制御用に訓練する手法です。シーン理解を直接実行可能な6自由度モーションチャンクにコンパイルし、過去の推論履歴を蓄積せずに定常的な状態で処理を行います。",
      "enables": "LIBEROタスクにおいて、既存の最良手法PEARと比較して計算コストを10倍以上、相互作用回数を6.8倍削減しつつ、75.0%という高い成功率を達成しました。",
      "why_it_matters": "専門的なデモンストレーションや外部ツールに頼らず、LLMが持つ汎用的な推論能力を直接物理的な制御に転換できる効率的な学習環境を提供します。",
      "tags": [
        "ロボティクス",
        "強化学習",
        "LLM"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.09415",
      "title": "CoTaP: Co-Evolving Tools and Policy for Medical VLM Agents",
      "url": "https://arxiv.org/abs/2612.09415",
      "pdf": "https://arxiv.org/pdf/2612.09415",
      "authors": [
        "Nanxu Gong",
        "Ting Xu",
        "Lianyu Wang",
        "Xian Lin",
        "Yangqin Feng",
        "Huazhu Fu"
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
      "star_quote": "CoTaP outperforms all compared methods, and raises Qwen3.5-4B to 75.9% accuracy on ophthalmology",
      "signals": [],
      "headline": "医療エージェントのツールとポリシーを同時に進化させる共進化フレームワーク CoTaP",
      "what": "強化学習の各反復でポリシーとツールライブラリの両方を更新し、ツールを鵜呑みにして誤る「deference collapse」を解消する手法です。",
      "enables": "眼科診断ベンチマークで75.9%の精度を達成し、不適切なツールの選択率を65.4%から36.2%へと大幅に低減しました。",
      "why_it_matters": "ツールが不完全な状態でポリシーのみを最適化する限界を打破し、診断精度の向上とツール利用の適正化を両立させています。",
      "tags": [
        "医療AI",
        "LLMエージェント",
        "強化学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09653",
      "title": "TouchWAM: Unification Unlocks Scale for Tactile Dexterous World Action Models",
      "url": "https://arxiv.org/abs/2612.09653",
      "pdf": "https://arxiv.org/pdf/2612.09653",
      "authors": [
        "Jianyi Zhou",
        "Yunhao Li",
        "Jiangbo Pei",
        "Feiyang Hong",
        "Maosheng Sun",
        "Kai Tang"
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
        "new",
        "sota"
      ],
      "star_quote": "TouchWAM outperforms the strongest vision-language-action and world action model baselines",
      "signals": [],
      "headline": "統一プロトコルで視覚触覚データをスケールさせる世界モデル TouchWAM",
      "what": "多様なロボットやセンサーのデータを共通フォーマットに統合し、さらに一人称視点ビデオから触覚情報を推定することで学習データを拡張した、触覚対応の器用な操作モデルです。",
      "enables": "8,048時間の統一データで事前学習され、10種の現実世界のタスクで60.1%の成功率を達成するなど、既存のVLAや世界モデルを凌駕しました。",
      "why_it_matters": "断片化されていたロボット触覚データの壁を統一フォーマットとビデオからの触覚推定で突破し、器用な操作のスケール則を示しました。",
      "tags": [
        "ロボティクス",
        "世界モデル",
        "触覚センサー"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09699",
      "title": "Splice Editor: Co-Designing Inference and Training for Agents That Write Code in Edits",
      "url": "https://arxiv.org/abs/2612.09699",
      "pdf": "https://arxiv.org/pdf/2612.09699",
      "authors": [
        "Sachit Kuhar"
      ],
      "categories": [
        "cs.LG",
        "cs.CL",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 6 figures, 6 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "cap",
        "new"
      ],
      "star_quote": "The Splice Decoder copies unchanged code many tokens per forward pass",
      "signals": [],
      "headline": "コード編集の効率を最大3.9倍高速化するデコーディング手法 Splice Editor",
      "what": "変更のない部分はソースから直接コピーし、変更点のみをトークン単位で生成するSplice Decoderと、それを活用した強化学習手法の組み合わせです。",
      "enables": "既存のコードエディタと比較して最大3.9倍の高速化を達成し、SWE-bench Verifiedでのタスク完了時間を3.4倍短縮しました。",
      "why_it_matters": "ファイル全体を再生成する冗長さを排除し、編集作業の効率化とRLロールアウトの高速化を同時に実現しています。",
      "tags": [
        "LLM",
        "コード生成",
        "推論加速"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09494",
      "title": "BitAcc: An End-to-End High-Performance Processing-Near-Memory BitNet Decoding Accelerator",
      "url": "https://arxiv.org/abs/2612.09494",
      "pdf": "https://arxiv.org/pdf/2612.09494",
      "authors": [
        "Zhihao Zhou",
        "Shengzhe Lyu",
        "Haocong Luo",
        "Zhiheng Yue",
        "Onur Mutlu"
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
      "comment": "21 pages, 17 figures",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new",
        "sota"
      ],
      "star_quote": "BitAcc improves decoding throughput by 3.14x, 3.18x, and 10.87x on average over BitNet.cpp, T-MAC, and llama.cpp",
      "signals": [],
      "headline": "3値LLMのデータ転送ボトルネックを解消するハードウェア加速器 BitAcc",
      "what": "BitNet等の3値LLMにおいて、重み依存の演算をDRAMチップ付近で行い、活性化依存の演算を共通ユニットで行う階層的なProcessing-Near-Memoryアーキテクチャです。",
      "enables": "Apple M2 Ultra上の実装と比較して、デコードスループットを最大10.87倍向上させ、オフチップデータ移動による待ち時間を平均103倍削減しました。",
      "why_it_matters": "3値LLMの計算コストの低さを活かし、最大のボトルネックであるメモリアクセス帯域を根本的に解決する新しいハードウェア設計を示しました。",
      "tags": [
        "コンピュータアーキテクチャ",
        "LLM",
        "ハードウェア加速"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.15938",
      "title": "Recurrent Vision in Parallel: Spectral Convolutional State Space Models",
      "url": "https://arxiv.org/abs/2612.15938",
      "pdf": "https://arxiv.org/pdf/2612.15938",
      "authors": [
        "Drew Linsley",
        "Gr\\'egoire Dhimo\\\"ila",
        "Alekh Karkada Ashok",
        "Brian Kim",
        "Thomas Serre"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.NE"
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
      "star_quote": "We close this gap with a parallelizable state space model (SSM) formulation that lifts convolutional recurrence into the spectral domain",
      "signals": [],
      "headline": "スペクトル領域の畳み込みSSMにより、ビデオ等の高次元データに対する再帰処理を並列化",
      "what": "脳の再帰的な信号処理を、周波数ドメイン（スペクトル領域）での点ごとの積に変換することで並列化可能な状態空間モデル（SSM）「sCSSM」を提案しています。MambaやGated Delta Networksなどの既存のSSM回路と組み合わせ可能なプリミティブとして構成されています。",
      "enables": "視覚的推論課題においてTransformerが失敗する一方で人間と同等の精度を達成し、ImageNet-1Kやビデオ生成モデルのLoRAアダプターとしてベースラインを上回る性能を示しました。",
      "why_it_matters": "従来はGPUと相性の悪かった再帰的な構造を並列化可能にし、計算効率（線形スケーリング）と表現力を両立させた点に意義があります。",
      "tags": [
        "状態空間モデル",
        "コンピュータビジョン",
        "並列計算"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.15952",
      "title": "RF-Keypoint: Continuous Density for Efficient Pose Estimation",
      "url": "https://arxiv.org/abs/2612.15952",
      "pdf": "https://arxiv.org/pdf/2612.15952",
      "authors": [
        "Isaac Robinson",
        "Sergii Bondariev",
        "Ji\\v{r}\\'i Borovec"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "23 pages, 13 figures, 15 tables. Includes supplementary material",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "With 40x fewer FLOPs, our largest model edges out Sapiens-2B on COCO (82.4 vs. 82.2 AP) and surpasses it on COCO-WholeBody (75.9 vs. 74.5 AP)",
      "signals": [],
      "headline": "幾何学的事前知識を排除し、連続的な混合ガウス密度予測により高速・高精度な姿勢推定を実現",
      "what": "人間向けの事前学習や解剖学的制約、ヒートマップの帯域調整に依存しない、純粋なViTベースのトップダウン型姿勢推定手法「RF-Keypoint」です。各キーポイントに対して連続的な混合ガウス分布（GMM）を予測し、効率的なモード探索で姿勢を読み取ります。",
      "enables": "Sapiens-2Bと比較して40倍少ないFLOPsでありながら、COCOで82.4 AP、COCO-WholeBodyで75.9 APの最高精度を達成しました。T4 GPUでリアルタイム動作し、最小モデルは1枚あたり約1msで処理可能です。",
      "why_it_matters": "ドメイン固有の調整なしに汎用的な画像から学習でき、計算負荷を大幅に抑えつつSOTAを更新した実用性の高い手法です。",
      "tags": [
        "姿勢推定",
        "Vision Transformer",
        "リアルタイム"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16324",
      "title": "SAR-2DGS: Resolution-Decoupled 2D Gaussian Surfel Splatting for Explicit 3D Surface Reconstruction from Multi-View SAR Images",
      "url": "https://arxiv.org/abs/2612.16324",
      "pdf": "https://arxiv.org/pdf/2612.16324",
      "authors": [
        "Hanhong Xu",
        "Yuqing Lin",
        "Xiaolan Qiu",
        "Rongyan Li",
        "Hong Chen"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "19 pages, 14 figures, 5 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "reducing average Chamfer distance by 70.3% over DSR and 30.2% over SAR-GS (to 5.80 cm) and reaching a surface F1-score of 94.79%",
      "signals": [],
      "headline": "2D Gaussian Surfelを用いたSAR画像からの高精度な3D表面再構成",
      "what": "合成開口レーダー（SAR）画像から3D形状を復元するため、平面的な2D Gaussian Surfelを導入した「SAR-2DGS」を提案しています。物理的な分解能を考慮した積分ガウスカーネルにより、SAR特有の幾何学的歪み（倒れ込み等）をモデル化し、クローズドなメッシュを抽出します。",
      "enables": "シミュレーションデータにおいて、Chamfer distanceを既存手法（DSR、SAR-GS）からそれぞれ70.3%、30.2%削減し、F1スコア94.79%を達成しました。SAR-GSより4.3倍高速に動作します。",
      "why_it_matters": "点クラウドではなく陽的な表面メッシュを高速かつ高精度に抽出できるため、SAR画像によるターゲット解釈の高度化に寄与します。",
      "tags": [
        "3D再構成",
        "Gaussian Splatting",
        "合成開口レーダー"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.17195",
      "title": "Model-Based Reinforcement Learning Through Hybrid Transitions",
      "url": "https://arxiv.org/abs/2612.17195",
      "pdf": "https://arxiv.org/pdf/2612.17195",
      "authors": [
        "Noam Smilovich",
        "Daniel Polani",
        "Stas Tiomkin"
      ],
      "categories": [
        "cs.RO",
        "cs.SY",
        "eess.SY"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "6 pages, 4 figures, 4 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We extend this correction to closed-loop policies and show that it reduces to a local change in backpropagation at each transition",
      "signals": [],
      "headline": "ハイブリッド・ダイナミクス理論を導入し、接触を伴うロボット学習の勾配精度を向上",
      "what": "微分可能シミュレータを用いたモデルベース強化学習（MBRL）において、接触タイミングの変化による不連続性を考慮する「サルテーション行列（saltation matrix）」を用いた勾配補正手法です。MuJoCo MJXから直接取得した情報をバックワードパスに挿入し、閉ループポリシーに対応させています。",
      "enables": "四足歩行ロボットGo1や人型ロボットG1において、標準的な勾配手法よりも平均リターンが約20%向上し、PPO比で21〜64倍、SAC比で3〜8倍少ないサンプル数で同等の性能に到達しました。",
      "why_it_matters": "微分可能物理エンジンにおける勾配の欠落問題を理論に基づき解決し、接触が多い複雑なロボット動作の学習を効率化します。",
      "tags": [
        "ロボティクス",
        "モデルベース強化学習",
        "微分可能物理エンジン"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.17314",
      "title": "Scaling Backward-Differentiable Beam Dynamics Simulations with the Adjoint Method: Reversibility Is All You Need",
      "url": "https://arxiv.org/abs/2612.17314",
      "pdf": "https://arxiv.org/pdf/2612.17314",
      "authors": [
        "Axel Huebl",
        "Chad E. Mitchell"
      ],
      "categories": [
        "physics.acc-ph",
        "cs.LG",
        "physics.comp-ph"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 3 figures, 5 tables, Data and code: https://doi.org/10.5281/zenodo.25063926",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "This work introduces a tape-free adjoint method for particle tracking.",
      "signals": [],
      "headline": "随伴変数法による可逆的なビームダイナミクス・シミュレーションのメモリ効率化",
      "what": "加速器ビーム物理のシミュレーションにおいて、中間状態を保存（テーピング）せず、可逆写像を用いて逆方向パスを計算する「Adjoint Method（随伴変数法）」を導入しました。これにより、メモリ消費を計算ステップ数に依存しない一定量に抑えています。",
      "enables": "100万個の粒子を含む1,000ターンの計算において、従来手法では37TiBのメモリを要するところを、固定メモリで実行可能にしました。勾配評価にかかる時間は勾配なしのシミュレーションの3.6倍に抑えられています。",
      "why_it_matters": "粒子の相互作用や複雑な磁石配置を含む大規模な加速器設計を、一般的なGPU/CPUリソースで微分可能にする道を開きます。",
      "tags": [
        "科学計算",
        "微分可能シミュレーション",
        "物理学"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.13771",
      "title": "Async Attention",
      "url": "https://arxiv.org/abs/2612.13771",
      "pdf": "https://arxiv.org/pdf/2612.13771",
      "authors": [
        "Jonas Knupp",
        "Sohir Maskey",
        "Philipp Scholl",
        "Kristian Kersting"
      ],
      "categories": [
        "cs.LG",
        "cs.CL",
        "cs.DC",
        "cs.IR"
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
      "star_quote": "We introduce asynchronous attention (async attention), which delays the use of attention outputs to later steps, taking attention off the critical path.",
      "signals": [],
      "headline": "Async Attentionによる推論のクリティカルパス排除とKVキャッシュ読み込みの高速化",
      "what": "Attention層の出力を後続のステップまで遅延させることで、Attention計算をクリティカルパスから外す手法を提案しています。これにより、Attention層と後続の層の並列実行や、オフロードされたKVキャッシュに対するCPU上でのSparse Attention実行が可能になります。",
      "enables": "128kから10Mのコンテキスト長において、GPU上のDense Attentionで1.9〜4.9倍、CPU上のSparse Attentionでは52〜124倍以上のデコード遅延削減を達成しました。",
      "why_it_matters": "精度低下を0.3ポイントに抑えつつ、メモリ集約的なLong-context LLMのデコード速度を大幅に向上させ、GPUメモリの制約を緩和できる実用的なアプローチです。",
      "tags": [
        "LLM",
        "推論最適化",
        "Long-context"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14177",
      "title": "Flash-GDN2 (Part 1): Fast and Spectrally Bounded Gated DeltaNet-2 on Blackwell",
      "url": "https://arxiv.org/abs/2612.14177",
      "pdf": "https://arxiv.org/pdf/2612.14177",
      "authors": [
        "Aman Urumbekov"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "Flash-GDN2 speeds up NVlabs Triton by 2.9-4.5x prefill / 3.8-6.0x training (-62.7% VRAM, beating FA4 from 8K)",
      "signals": [],
      "headline": "NVIDIA Blackwell向けに最適化された高速・安定なFlash-GDN2カーネル",
      "what": "Gated DeltaNet-2の訓練安定性を向上させるため、固有値制約を課す投影手法kkt_frobを導入したGPUカーネル群です。CuTe DSLとTritonを用いてBlackwell（SM100）向けに実装され、FP8状態プーリングなどをサポートしています。",
      "enables": "従来のTriton実装と比較して学習を3.8〜6.0倍高速化し、VRAM使用量を62.7%削減しました。また、コンテキスト長8K以上でFlashAttention-4を上回る速度を達成しています。",
      "why_it_matters": "線形Attentionモデルの課題であった訓練の不安定さを克服し、次世代GPUアーキテクチャにおいてTransformerを超える効率を実現する基盤となります。",
      "tags": [
        "Deep Learning",
        "GPUカーネル",
        "線形Attention"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14216",
      "title": "3D Convolutional Neural Network Fusion Model for Lung Nodule Detection",
      "url": "https://arxiv.org/abs/2612.14216",
      "pdf": "https://arxiv.org/pdf/2612.14216",
      "authors": [
        "Yejin Chen",
        "Wenxiu Shi",
        "Peng Zhang",
        "Wanshu Zhang",
        "Zhihui Cao",
        "Songzeng Fan"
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
      "star_quote": "the performance exceeds the best result in published ranking board with a FROC score 0.9513.",
      "signals": [],
      "headline": "3D CNNベースの物体検出器を統合した肺結節検出のための融合モデル",
      "what": "Retina、Mask R-CNN、Faster R-CNN+など4つのSOTA物体検出器の結果を統合する肺結節検出手法です。Non-Maximum Suppression(NMS)に代わり、独自のGroup Prediction-box Suppression(GPS)を用いて複数モデルの予測を最適に融合します。",
      "enables": "Luna16チャレンジのデータセットにおいて、FROCスコア0.9513を記録し、公開されているリーダーボードの最高成績を上回りました。",
      "why_it_matters": "医療画像診断において、複数の深層学習モデルを効果的にアンサンブルすることで、極めて高い精度での早期発見を可能にしています。",
      "tags": [
        "医療画像診断",
        "物体検出",
        "3D CNN"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14713",
      "title": "Unleashing SNNs for Object Detection with Time-Modulated Neuron and Dual-Stream Spiking Attention",
      "url": "https://arxiv.org/abs/2612.14713",
      "pdf": "https://arxiv.org/pdf/2612.14713",
      "authors": [
        "Jianshu Zhang",
        "Yuji Ren",
        "Wei Huang",
        "Xinzhe Yuan",
        "Zhuo Chen",
        "Nanyang Ye"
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
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SpikeDet achieves 68.3% mAP@50 and 51.9% mAP@50:95, setting a new milestone in SNN-based detection and even surpassing several popular ANN models.",
      "signals": [],
      "headline": "時間変調ニューロンとスパイクAttentionによる高性能・省電力物体検出器SpikeDet",
      "what": "脳型計算機向けのSpiking Neural Network(SNN)を用いた物体検出モデルです。時間変調を導入したTM-LIFニューロンと、線形計算量で空間意味情報をモデル化するDual-Stream Spiking Attentionを提案しています。",
      "enables": "COCOデータセットで68.3%のmAP@50を達成し、従来のSNNベースの手法のマイルストーンを塗り替えつつ、一部の一般的なANNモデルを上回る性能を示しました。",
      "why_it_matters": "SNNの課題であった精度低下と空間表現の限界を克服し、エッジデバイス等での超低消費電力な高精度物体検出への道を開きました。",
      "tags": [
        "SNN",
        "物体検出",
        "省電力計算"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15344",
      "title": "Semigroup-Consistent Neural Operators for Long-Horizon Prediction",
      "url": "https://arxiv.org/abs/2612.15344",
      "pdf": "https://arxiv.org/pdf/2612.15344",
      "authors": [
        "Muhammad Waasif Nadeem",
        "Jephte Abijuru",
        "Mayank Nagda",
        "Phil Ostheimer",
        "Yannick Werner",
        "Akashdeep Kamra"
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
      "comment": "Accepted at AAAI-27 (Main Technical Track). Extended version with appendices. 26 pages, 6 figures. Code: https://github.com/waasifnadeem/Semigroup-Consistent-Neural-Operators",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "the true solution operator of an autonomous evolution PDE obeys a semigroup law",
      "signals": [],
      "headline": "長期予測のドリフトを抑制する半群一貫性学習を導入したNeural Operators",
      "what": "偏微分方程式（PDE）の解法において、長期予測時の誤差蓄積（ドリフト）を防ぐための学習手法です。物理現象の「半群の法則（短いステップの合成は長いステップと一致する）」を制約として損失関数に組み込みます。",
      "enables": "PDEBenchの6つのタスクにおいて、モデルアーキテクチャを変更することなく、従来のロールアウト安定化手法よりも低い長期予測誤差を達成しました。",
      "why_it_matters": "気象予測や流体解析など、自己回帰的な長期シミュレーションが必要な分野において、モデルの信頼性を大幅に向上させます。",
      "tags": [
        "AI for Science",
        "偏微分方程式",
        "Neural Operators"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14970",
      "title": "Mid-Layer Speech Alignment: From 2.4-Second Closed-Form Ridge to Local Full-Duplex Tool-Using Voice Agents",
      "url": "https://arxiv.org/abs/2612.14970",
      "pdf": "https://arxiv.org/pdf/2612.14970",
      "authors": [
        "Aswin Chandrasekaran"
      ],
      "categories": [
        "cs.SD",
        "cs.CL",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 5 figures, 6 tables. Code & live MLX agent: https://github.com/aswincsekar/l3-voice | Weights (L3Voice-4B, 46 MB MLX / 92 MB PyTorch): https://huggingface.co/aswincsekar/L3Voice-4B",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "injecting just 3 to 8 layers deeper inside a frozen LLM is dramatically easier",
      "signals": [],
      "headline": "LLMの中間層への音声埋め込みによる超高速な音声対話エージェント構築",
      "what": "音声特徴量をLLMの入力層（L=0）ではなく、中間層（L=3〜8）に直接注入する手法です。Ridge回帰を用いた閉形式の解により、学習不要（ゼロ勾配）または極めて低コストな蒸留でテキストと音声の空間を整合させます。",
      "enables": "ラップトップ上でわずか2.42秒の計算で spoken QA 性能を76.7%まで引き上げ、API連携なしのフルデュプレックスなツール呼び出し対応音声エージェントを3GB程度のメモリで動作させました。",
      "why_it_matters": "数千時間の音声学習を必要としていた従来のSpeech-LLMの常識を覆し、安価かつ高速に「声を持つLLM」を構築できる道を示しました。",
      "tags": [
        "音声処理",
        "LLM",
        "エッジコンピューティング"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15283",
      "title": "AI agents write the fastest GPU molecular dynamics engine",
      "url": "https://arxiv.org/abs/2612.15283",
      "pdf": "https://arxiv.org/pdf/2612.15283",
      "authors": [
        "Gianni De Fabritiis",
        "Stefan Doerr"
      ],
      "categories": [
        "physics.comp-ph",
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
      "star_quote": "acemd is 3.8 to 4.4 times faster than OpenMM on the same GPU",
      "signals": [],
      "headline": "AIエージェントによる世界最速クラスのGPU分子動力学エンジンの開発",
      "what": "AIコーディングエージェントの集団が、既存の最速コード（ACEMD）を出発点として、物理法則の遵守を条件にGPUエンジンをゼロから再構築しました。約49時間でアルゴリズムレベルの最適化を含む全コードを生成しています。",
      "enables": "既存のOpenMMと比較して3.8〜4.4倍、NVIDIAのcuPotentialで加速されたOpenMMに対しても約1.3倍高速な実行速度を実現しました。",
      "why_it_matters": "物理学的な検証機能さえあれば、AIエージェントが人間の手書きコードを超える最適化を自律的に行えることを示しており、科学計算の未来に大きな影響を与えます。",
      "tags": [
        "AIエージェント",
        "分子動力学",
        "GPU最適化"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.08663",
      "title": "One Look Is All You Need: Robot Manipulation Without Memorization, 93.8% on LIBERO-PRO",
      "url": "https://arxiv.org/abs/2612.08663",
      "pdf": "https://arxiv.org/pdf/2612.08663",
      "authors": [
        "Aarav Jaisingh"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "13 pages, 2 figures, 3 tables. Every log, the video of every episode, the sealed plans and the code: https://github.com/Aarav-111/Humanoid-Operating-System/tree/main/Benchmarks/LIBERO-PRO/K9D-v2 . Data: https://huggingface.co/datasets/Aarav111/HOS-LIBERO-Pro-Results",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "it achieves 93.80%, improving over the best published VLA result (73%) by more than 20 points",
      "signals": [],
      "headline": "デモンストレーション不要で多様な環境摂動に耐えるロボット操作アーキテクチャ K9D-v2",
      "what": "学習済みのモーターポリシーを排除し、言語モデルによるタスク推論とロボットカメラによる3D物体接地、および汎用スキルを組み合わせたアーキテクチャです。",
      "enables": "LIBERO-PROベンチマークにおいて、既存のVLAモデルを20ポイント以上上回る93.80%の成功率を達成し、物体の位置変更などの摂動下でも90%以上の性能を維持しました。",
      "why_it_matters": "大規模なデモンストレーションデータによる学習や、推論時の高頻度なモデル呼び出しを必要とせず、高い汎化性能を実現しています。",
      "tags": [
        "ロボティクス",
        "VLA",
        "ゼロショット学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09384",
      "title": "SiliconCoder: Learning to Code Professionally across the Semiconductor Design Flow",
      "url": "https://arxiv.org/abs/2612.09384",
      "pdf": "https://arxiv.org/pdf/2612.09384",
      "authors": [
        "Hongcheng Gao",
        "Yipeng Wei",
        "Hongda Li",
        "Xinyi Zhou",
        "Jianwei Wen",
        "Yi Li"
      ],
      "categories": [
        "cs.CL",
        "cs.AR",
        "cs.SE"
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
      "star_quote": "SiliconCoder scores higher than its base model on every benchmark, averaging 70.93% versus 52.47%",
      "signals": [],
      "headline": "半導体設計フローに特化した27B規模のコード生成LLM SiliconCoder",
      "what": "ナレッジツリー駆動のデータ生成と、検証済みの自己修復軌跡を用いた2段階学習により、希少な半導体設計ソフトウェアのインターフェース習得を図ったモデルです。",
      "enables": "RTL設計やVHDLなどの10のベンチマークにおいて平均70.93%のスコアを記録し、100倍のパラメータを持つ教師モデルKimi K3に匹敵する性能を達成しました。",
      "why_it_matters": "汎用LLMが苦手とする専門性の高い特定ドメインにおいて、高品質なデータ合成と検証ループによって極めて高い専門性を実現しています。",
      "tags": [
        "LLM",
        "コード生成",
        "半導体設計"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10304",
      "title": "Straight Flows on Curved Spaces: Optimal Couplings and Spectral Chords for Riemannian Flow Matching",
      "url": "https://arxiv.org/abs/2612.10304",
      "pdf": "https://arxiv.org/pdf/2612.10304",
      "authors": [
        "Wenjie Cai",
        "Zhe Zhao",
        "Nianping Liu"
      ],
      "categories": [
        "cs.LG",
        "cs.AI"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at AAAI 2027. Extended version with technical appendices",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "spectral chords, closed-form paths that decode straight lines in the Laplace-Beltrami embedding",
      "signals": [],
      "headline": "リーマン多様体上のフローマッチングを高速・高精度化する最適カップリング",
      "what": "生成経路を直線に近づけることでステップ数を削減する理論に基づき、ノイズとデータの最適なペアリング（カップリング）を導入し、さらに閉形式の経路「spectral chords」を提案する手法です。",
      "enables": "地球科学等のベンチマークにおいて、従来の12〜20ステップから2〜8ステップへと生成を高速化し、学習速度も13倍向上させました。",
      "why_it_matters": "多様体上の生成モデルにおける不連続性や計算コストの問題を数学的に整理し、実用的な生成速度と品質を両立させています。",
      "tags": [
        "機械学習",
        "拡散モデル",
        "微分幾何学"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11346",
      "title": "cd1: Reinforcing Causal Diffusion Language Models with Exact Likelihood Policy Optimization over Contiguous Parallel Decoding",
      "url": "https://arxiv.org/abs/2612.11346",
      "pdf": "https://arxiv.org/pdf/2612.11346",
      "authors": [
        "Qi He",
        "Yiyang Fang",
        "Minghao Liu",
        "Guanyu Jiang",
        "Zhennan Shen",
        "James Kwok"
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
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "propose Exact Likelihood Policy Optimization (ELPO), which optimizes the parallel decoding policy",
      "signals": [],
      "headline": "連続的な並列デコーディングと確率最適化による因果拡散言語モデル cd1",
      "what": "因果拡散言語モデルにおいて、左から右への連続的なトークン列を並列に確定させるデコーディング順序と、その軌道の対数尤度を直接最適化するELPOを組み合わせたフレームワークです。",
      "enables": "コード生成の平均精度を53.7%から63.9%に向上させ、数学およびコードのベンチマークにおいて既存手法を最大13.4ポイント上回りました。",
      "why_it_matters": "自己回帰性と並列生成の利点を両立させ、因果関係を維持したまま効率的かつ高精度なテキスト生成を実現しています。",
      "tags": [
        "LLM",
        "拡散モデル",
        "強化学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08368",
      "title": "End-to-End Verified Polyhedral Compilation",
      "url": "https://arxiv.org/abs/2612.08368",
      "pdf": "https://arxiv.org/pdf/2612.08368",
      "authors": [
        "Xuyang Li",
        "Minghai Lu",
        "Siyu Chen",
        "Jiahao Xia",
        "Annabelle Sujun Tang",
        "Weiyi Chen"
      ],
      "categories": [
        "cs.PL",
        "cs.LO",
        "cs.SE"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages, 2 figures, 2 tables",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "PolCert, the first end-to-end verified polyhedral compiler for affine loop nests.",
      "signals": [],
      "headline": " affineループの最適化を数学的に保証する PolCert コンパイラ",
      "what": "タイリングや並列化などの複雑なループ変換がプログラムのセマンティクスを維持しているかを、多面体モデルを用いて厳密に検証するエンドツーエンドのコンパイラです。",
      "enables": "最新の最適化器Plutoで見つかった13件の誤コンパイルを回避しつつ、その最適化性能の95.8%を維持しながら0.7秒という実用的なオーバーヘッドで動作します。",
      "why_it_matters": "高性能計算に不可欠な複雑なループ最適化において、人手による証明が困難な正当性を自動検証し、信頼性とパフォーマンスを両立させます。",
      "tags": [
        "コンパイラ",
        "形式手法",
        "最適化"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10988",
      "title": "Repurposing Microcontroller Graphics Engines for Deep Learning Inference",
      "url": "https://arxiv.org/abs/2612.10988",
      "pdf": "https://arxiv.org/pdf/2612.10988",
      "authors": [
        "Savitha Viswanadh Kandala",
        "Rajashekar Reddy Chinthalapani",
        "Supun Kuruppu",
        "Aditya Anirudh Jonnalagadda",
        "Ambuj Varshney"
      ],
      "categories": [
        "cs.AR",
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "12 pages main text, 14 figures, 6 tables, Under review",
      "hf_upvotes": null,
      "star_votes": 2,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "repurposing MCU graphics engines (GEs) for such workloads is, to our knowledge, unexplored.",
      "signals": [],
      "headline": "マイコンの休止中のグラフィックエンジンを深層学習推論に転用するコンパイラ",
      "what": "ウェアラブル端末等の画面が静止している間に、グラフィックエンジン（GE）の描画機能を畳み込み演算等に転用して推論を加速し、CPUとGEの実行を最適化する手法です。",
      "enables": "CPUのみの実行と比較して、推論速度を最大1.47倍高速化し、エネルギー消費を最大30%削減、さらにCPU占有時間を大幅に低減しました。",
      "why_it_matters": "追加のハードウェアなしで、既存の組み込みデバイスに存在する「休眠リソース」を有効活用し、AI機能をより低電力・高速に実行できます。",
      "tags": [
        "エッジAI",
        "組み込みシステム",
        "ハードウェア加速"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11138",
      "title": "Universal crystal structure determination from powder diffraction via deep learning and a closed-loop agentic framework",
      "url": "https://arxiv.org/abs/2612.11138",
      "pdf": "https://arxiv.org/pdf/2612.11138",
      "authors": [
        "Wendi Cai",
        "Fanyang Mo"
      ],
      "categories": [
        "physics.chem-ph",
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
      "star_quote": "PRISM, a universal powder-inversion framework spanning flexible organic molecules, inorganic solids and extended periodic networks",
      "signals": [],
      "headline": "粉末X線回折から未知の結晶構造を自動決定する自律型AIエージェント PRISM",
      "what": "対称性予測モデルと、物理的な前方回折シミュレーションに基づくフローマッチング生成モデルを閉ループで統合し、物理的推論に基づいて構造を修正するエージェントです。",
      "enables": "1,000件のベンチマークにおいて53.7%を解決し、未知の実測データにおいても既存手法の3.8〜7.1倍という高い成功率（44.7%）を記録しました。",
      "why_it_matters": "従来の手法が苦手とした複雑な有機分子や周期構造を、物理法則と深層学習の融合により、検証可能な形で迅速に決定できるようになります。",
      "tags": [
        "材料科学",
        "AIエージェント",
        "物理シミュレーション"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "url": "https://arxiv.org/abs/2612.11533",
      "pdf": "https://arxiv.org/pdf/2612.11533",
      "authors": [
        "Haiquan Lu",
        "Zigeng Chen",
        "Xinchao Wang"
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
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash",
      "signals": [
        "HF ▲65"
      ],
      "headline": "Looped Transformerのデコーディングを9.9倍高速化する LoopMax",
      "what": "Looped Transformerの再帰的な構造を利用し、浅い階層で複数のトークンを並列にドラフトし、一度に深い階層で検証する投機的実行フレームワークです。",
      "enables": "自己回帰生成を平均9.9倍高速化し、従来の投機的実行手法（DFlash等）と比較して1.9〜2.8倍のスピードアップを達成しました。",
      "why_it_matters": "パラメータ効率は良いがデコードが遅いというLooped Transformerの弱点を克服し、高速な推論を実現しています。",
      "tags": [
        "LLM",
        "推論加速",
        "Transformer"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.16393",
      "title": "CoRoll: Fast and Memory-Efficient Mixed-Version Rollout for Asynchronous RL Post-Training",
      "url": "https://arxiv.org/abs/2612.16393",
      "pdf": "https://arxiv.org/pdf/2612.16393",
      "authors": [
        "Zhiqiang Tan",
        "Sijie Wang",
        "Wenxiang Lin",
        "Shaohuai Shi"
      ],
      "categories": [
        "cs.LG",
        "cs.DC"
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
      "star_quote": "asynchronous RL system that batches trajectories from multiple policy versions while keeping each on its bound policy.",
      "signals": [],
      "headline": "複数バージョンのポリシーをバッチ処理する非同期強化学習向け高速・省メモリシステム",
      "what": "非同期RLにおいて、異なるポリシーバージョンの軌跡を同一インスタンス内でバッチ処理するシステム「CoRoll」です。ポリシー間の重みの差異が少ない（1%未満）ことを利用し、古い版をアンカーとして差分のみを更新・計算に統合するステージ認識カーネルを実装しています。",
      "enables": "数学やコーディングのタスクにおいて、Laminar比で最大2.90倍、PSRL比で2.53倍のスループット向上を実現しました。また、ピーク報酬に達するまでの時間を24%短縮しました。",
      "why_it_matters": "LLMの強化学習ポストトレーニングにおいて、ポリシー更新に伴うアイドル時間を削減し、計算リソースの利用効率を最大化します。",
      "tags": [
        "強化学習",
        "LLMシステム",
        "並列分散処理"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.17345",
      "title": "VITRO: Extracting Objects Sealed in Refractive Containers with Gaussian Ray Tracing",
      "url": "https://arxiv.org/abs/2612.17345",
      "pdf": "https://arxiv.org/pdf/2612.17345",
      "authors": [
        "Li-Zhong Szu-Tu",
        "Ting-Lin Wu",
        "Chia-Jui Chang",
        "He Syu",
        "Yi-Ruei Liu",
        "Wei-Lun Chao"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://sytwu.github.io/VITRO/",
      "hf_upvotes": 9,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "VITRO halves the Chamfer distance of the best implicit, Gaussian, or coding-agent baseline (1.96 vs. 3.86 mm)",
      "signals": [],
      "headline": "屈折容器内の物体を正確に分離・抽出する高速なGaussian Ray Tracing",
      "what": "保存液入りの瓶などの屈折容器越しに撮影された物体を3D復元する手法「VITRO」です。容器・媒質・対象物を分離してモデル化し、屈折を考慮したレイトレーシングを行います。また、拡散モデルを用いたRef-IDUにより、視界不良によるノイズ（ヘイズ）を抑制します。",
      "enables": "対象物のみのレンダリングを394 FPSで実行でき、これは従来の暗黙的表現手法（Implicit methods）の4,000倍以上の速度です。また、物体の再現精度（Chamfer distance）を既存のベースラインから半減させました。",
      "why_it_matters": "博物館の標本など、容器から取り出せない物体の高精度なデジタルアーカイブ化を高速かつ正確に実現します。",
      "tags": [
        "3D再構成",
        "Gaussian Splatting",
        "レンダリング"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.15883",
      "title": "LENS: Too Much of Hidden ''Smoothness\" in AI-Generated Videos",
      "url": "https://arxiv.org/abs/2612.15883",
      "pdf": "https://arxiv.org/pdf/2612.15883",
      "authors": [
        "Jianchong Chen",
        "Debottam Dutta",
        "Xinzhuo Li",
        "Yongwei Wang",
        "Yaqi Xie",
        "Romit Roy Choudhury"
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
      "star_quote": "LENS achieves an average AUC of 87.3%, outperforming the strongest SOTA training-free baseline by 12.8%.",
      "signals": [],
      "headline": "AI生成動画特有の「滑らかすぎる」局所的な動きの変化を捉える偽造検出手法",
      "what": "動画の各フレーム内のパッチ間の関係が時間とともにどう変化するか（残留動き）に着目した検出手法「LENS」を提案しています。AI生成動画ではこの変化が現実よりも緩やかで滑らかになるという「過度な滑らかさ」の特性を利用しています。",
      "enables": "37種類の生成モデルを含む4つのベンチマークにおいて、平均AUC 87.3%を達成しました。これは既存の最強の教師なしベースラインを12.8ポイント上回る性能です。",
      "why_it_matters": "特定の生成モデルに依存せず、生成AIが物理世界のオブジェクトの独立した動きを過小評価するというバイアスを突くことで、高い汎用性を実現しています。",
      "tags": [
        "フェイク動画検出",
        "コンピュータビジョン",
        "生成AI"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.15931",
      "title": "How to Train a Frontier LLM-based ASR Model",
      "url": "https://arxiv.org/abs/2612.15931",
      "pdf": "https://arxiv.org/pdf/2612.15931",
      "authors": [
        "Shiladitya Dutta",
        "Zakaria Aldeneh",
        "Shaoen Qin",
        "Loren Lugosch",
        "Zijin Gu",
        "Tatiana Likhomanenko"
      ],
      "categories": [
        "cs.CL",
        "cs.SD"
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
      "star_quote": "The resulting model achieves SoTA performance on English ASR among competing systems in the 1-billion-parameter class.",
      "signals": [],
      "headline": "音響エンコーダとLLMを統合した最先端ASRモデルのトレーニング手法の確立",
      "what": "音響エンコーダをLLMに接続するASRシステムの設計空間を包括的に調査した報告です。CTCによる事前学習、アダプターとデコーダの教師あり微調整（SFT）、そしてGRPOを用いた強化学習（RL）の各段階において、性能に寄与する決定要因を分析しています。",
      "enables": "10億パラメータ級の英語ASRにおいて、既存の競合システムを上回るSOTA（State-of-the-art）性能を達成しました。各学習段階でのアブレーション研究により、最適なアーキテクチャとハイパーパラメータを明らかにしました。",
      "why_it_matters": "技術報告で省略されがちな詳細な学習設定を公開し、LLMベースの高精度な音声認識モデルを構築するための明確なガイドラインを提供しています。",
      "tags": [
        "音声認識",
        "LLM",
        "強化学習"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16112",
      "title": "BRAVER: Animating RGB References into Reusable RGBA Videos",
      "url": "https://arxiv.org/abs/2612.16112",
      "pdf": "https://arxiv.org/pdf/2612.16112",
      "authors": [
        "Mingwei Li",
        "Shuning Chang",
        "Yi Yang"
      ],
      "categories": [
        "cs.CV",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://longxiang-ai.github.io/BRAVER",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "to our knowledge the first unified framework for text-conditioned RGBA generation, RGB-image-guided animation, and foreground extraction from RGB videos",
      "signals": [],
      "headline": "背景分離と透過性を維持した高品質なRGBA動画生成フレームワーク",
      "what": "テキストや画像から透明度（Alphaチャネル）を持つ動画を生成する統合フレームワーク「BRAVER」です。領域認識アルゴリズムと微細なディテールを保護するFADEモジュールを導入し、背景が混ざらない正確な前景抽出と生成を可能にします。",
      "enables": "既存のベースラインと比較して、エッジの欠陥率を20.3%から2.3%へと劇的に減少させました。また、ビデオからの前景抽出タスクにおいて背景漏れを65.5%削減しました。",
      "why_it_matters": "後処理としてのマッティング（切り抜き）を必要とせず、直接再利用可能なRGBA素材を生成できるため、コンテンツ制作ワークフローの効率化に貢献します。",
      "tags": [
        "動画生成",
        "RGBA",
        "画像合成"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16310",
      "title": "Into the Continuum: Efficient Semi-Continuous Diffusion LLMs",
      "url": "https://arxiv.org/abs/2612.16310",
      "pdf": "https://arxiv.org/pdf/2612.16310",
      "authors": [
        "Xinyang Zhou",
        "Zigeng Chen",
        "Qi Li",
        "Xinchao Wang"
      ],
      "categories": [
        "cs.CL"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 15,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "first low-data conversion of pretrained autoregressive (AR) LLMs to blockwise continuous-state generation.",
      "signals": [],
      "headline": "事前学習済み自己回帰LLMを低コストでブロック単位の連続拡散モデルへ変換",
      "what": "既存の自己回帰（AR）LLMを、ブロックごとに連続的な状態をデノイジングしながら生成する形式に変換する「SC-dLLM」を提案しています。少量のデータで、離散的なトークンと連続的な中間状態を組み合わせて予測するようモデルを適合させます。",
      "enables": "1.5Bおよび7Bモデルにおいて、元のARモデルや既存の拡散LLM（Fast-dLLM v2）を上回る精度を達成しました。特にHumanEval Plus等のコード生成タスクで高いスループットと性能を示しました。",
      "why_it_matters": "膨大な再学習コストをかけずに、自己回帰型とは異なる生成メカニズムを持つ拡散LLMの利点を既存の大規模モデルに導入できる点に革新性があります。",
      "tags": [
        "LLM",
        "拡散モデル",
        "効率化"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16380",
      "title": "Volume Pose Transformer: Ambiguity-Aware Volumetric Correspondence for 6D Pose Estimation",
      "url": "https://arxiv.org/abs/2612.16380",
      "pdf": "https://arxiv.org/pdf/2612.16380",
      "authors": [
        "Yufan Zhou",
        "Yushi Lan",
        "Yongwei Chen",
        "Xudong Xu",
        "Minghan Zhu",
        "Xingang Pan"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "19 pages, 11 figures, 7 tables. Project page: https://wiserzhou.github.io/vpt-project-page/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "on Toys4K under 50% occlusion it more than doubles the ADD-0.1d accuracy of the best RGB baseline (61 vs. 25).",
      "signals": [],
      "headline": "3Dボリューム上の対応関係を学習し、遮蔽や対称性に強い6D姿勢推定を実現",
      "what": "画像と物体の3Dボリューム間の密度対応を学習する「Volume Pose Transformer (VPT)」を提案しています。3D生成モデルの潜在特徴を利用し、ボクセルが画像上のどこに投影されるかを回帰することで、対称的な物体や遮蔽された物体の姿勢を推定します。",
      "enables": "BOPデータセットにおいて平均AR 64.6を達成し、特に50%以上の遮蔽があるToys4Kデータセットでは既存のRGBベースラインの2倍以上の精度（61 vs 25 ADD-0.1d）を記録しました。",
      "why_it_matters": "物体の3D構造全体を考慮することで、単一視点の画像だけでは曖昧になりがちな姿勢推定のロバスト性を大幅に向上させています。",
      "tags": [
        "6D姿勢推定",
        "3Dボリューム",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16706",
      "title": "Learn, Then Edit: LLM-Agent Weight-Space Programming for Continual VLA Learning",
      "url": "https://arxiv.org/abs/2612.16706",
      "pdf": "https://arxiv.org/pdf/2612.16706",
      "authors": [
        "Zirui Li",
        "Zhiqi Mao",
        "Dongming Wu",
        "Qihang Huang",
        "Yangang Ren",
        "Boyu Ma"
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
        "new"
      ],
      "star_quote": "the first study of weight-space programming (WSP) for continual learning of VLA manipulation policies, in which a language-model agent reads and edits network weights directly.",
      "signals": [],
      "headline": "LLMエージェントが重み空間を直接編集し、ロボットの継続学習における忘却を防止",
      "what": "LLMエージェント（GPT-4等）がLoRAの更新重みを制御するプログラムを書き、新タスク学習時の旧タスクの忘却を防ぐ「ALTER」を提案しています。エージェントはプログラムを通じて、入力に応じてLoRAを有効化・無効化する処理を自動生成します。",
      "enables": "LoRAのみの微調整では旧タスクの成功率が97.5%から26.0%まで低下するところ、エージェントによる編集でその忘却を88〜94%抑制しました。これは既存の正則化手法（EWC等）を大きく上回る性能です。",
      "why_it_matters": "人間がルールを書く代わりに、LLMがニューラルネットワークの挙動を直接プログラム（Weight-space programming）して調整するという新しい継続学習のアプローチを示しています。",
      "tags": [
        "ロボティクス",
        "継続学習",
        "LLMエージェント"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16361",
      "title": "No One-Size-Fits-All: Context-Shaped Neuronal Differentiation for Fully Spike-Driven LLM Conversion",
      "url": "https://arxiv.org/abs/2612.16361",
      "pdf": "https://arxiv.org/pdf/2612.16361",
      "authors": [
        "Sihang Guo",
        "Chenlin Zhou",
        "Jiaqi Wang",
        "Qingyan Meng",
        "Zhengyu Ma"
      ],
      "categories": [
        "cs.NE",
        "cs.CL",
        "cs.LG"
      ],
      "venues": [
        "AAAI"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted to AAAI 2027. 14 pages, 6 figures, including supplementary material. Code: https://github.com/Gsh1111/CSND",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "CSND reaches 70.17% mean accuracy, 0.24 percentage points above the ANN.",
      "signals": [],
      "headline": "ニューロンの専門化によりLLMを完全スパイク駆動型ネットワークへ高精度変換",
      "what": "事前学習済みLLMをイベント駆動型のスパイキングニューラルネットワーク（SNN）に変換する「CSND」フレームワークです。層や場所ごとに異なる入力分布と誤差感度に合わせてスパイキング・フェノタイプ（表現型）を最適化する手法を導入しています。",
      "enables": "Qwen3.5の各スケールにおいて、従来のFS変換手法よりも高い精度と低いパープレキシティを達成しました。27Bモデルでは、元の人工ニューラルネットワーク（ANN）を0.24ポイント上回る70.17%の平均精度に到達しました。",
      "why_it_matters": "低消費電力なハードウェアでの推論を可能にするSNNへの変換において、精度低下を克服し、大規模モデルでも実用的な性能を維持できることを示しました。",
      "tags": [
        "スパイキングニューラルネットワーク",
        "LLM",
        "エネルギー効率"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.14373",
      "title": "StreamST: Real-Time Streaming Space-Time Video Super-Resolution with Diffusion Models",
      "url": "https://arxiv.org/abs/2612.14373",
      "pdf": "https://arxiv.org/pdf/2612.14373",
      "authors": [
        "Peilin Sun",
        "Guo-Hua Wang",
        "Xiaohao Chen",
        "Qing-Guo Chen",
        "Zhao Xu",
        "Weihua Luo"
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
      "star_quote": "StreamST achieves competitive perceptual quality while delivering 1080p video at 48 FPS in real time, $40.3\\times$ faster than existing diffusion-based STVSR",
      "signals": [],
      "headline": "拡散モデルを用いたリアルタイム1080p動画空間・時間超解像技術StreamST",
      "what": "動画の解像度とフレームレートを同時に向上させる、拡散モデルベースのストリーミング処理フレームワークです。Block-causalモデリングによる時間的文脈の集約と、Rolling Reference Memoryによる空間事前知識の活用を組み合わせています。",
      "enables": "既存の拡散モデル手法OSDEnhancerと比較して40.3倍高速化し、1080pのビデオをリアルタイム（48 FPS）で生成することに成功しました。",
      "why_it_matters": "推論コストが極めて高かった拡散モデルによる動画処理を、リアルタイムかつ高品質な放送・配信レベルに引き上げた点が重要です。",
      "tags": [
        "動画生成",
        "超解像",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14478",
      "title": "MatNova: Asymptotically Efficient Matrix Triple PCGs with GPU Acceleration",
      "url": "https://arxiv.org/abs/2612.14478",
      "pdf": "https://arxiv.org/pdf/2612.14478",
      "authors": [
        "Neha Jawalkar",
        "Nishanth Chandran",
        "Divya Gupta",
        "Arkaprava Basu"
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
        "sota"
      ],
      "star_quote": "MatNova achieves a $10^6\\times$ speedup and a $3\\cdot10^5\\times$ reduction in communication.",
      "signals": [],
      "headline": "GPU加速された行列トリプル生成による高速な秘密計算プロトコルMatNova",
      "what": "秘密2パーティ計算（2PC）に必要な「行列トリプル」の生成効率を大幅に向上させる擬似乱数相関生成器（PCG）です。シードサイズを削減しつつ、GPUに最適化された計算・通信プロトコルを構築しています。",
      "enables": "既存のPCG構成と比較して通信量を30万分の1に削減し、100万倍の高速化を達成しました。また、最新の準同型暗号ベースの手法に対しても、GPU環境で17〜43倍高速に動作します。",
      "why_it_matters": "機械学習やデータ分析などの行列演算を伴うプライバシー保護計算において、ボトルネックであった通信量と計算コストを劇的に低減します。",
      "tags": [
        "秘密計算",
        "プライバシー保護",
        "GPU"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14862",
      "title": "$\\pi^2$: A Simple Framework for 2D-to-3D Registration",
      "url": "https://arxiv.org/abs/2612.14862",
      "pdf": "https://arxiv.org/pdf/2612.14862",
      "authors": [
        "Hao Deng",
        "Xiangtai Yang",
        "Guangmingzi Yang",
        "Xijing Wang",
        "Yuanxiao Ma",
        "Sisi Li"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [
        "NeurIPS"
      ],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted by NeurIPS 2026",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "\\mymodel outperforms the previous SoTA method ICL by 2.47 and 6.72 percentage points in registration success rate, respectively, while running in real time",
      "signals": [],
      "headline": "点群のカメラ中心座標回帰による2D画像-3D点群の高速レジストレーションπ^2",
      "what": "画像とLiDAR点群の位置合わせ（レジストレーション）を、点ごとのカメラ中心座標回帰として再定義する手法です。複雑な対応付けや反復最適化を行わず、予測された座標セットをSVDベースの剛体変換で直接アライメントします。",
      "enables": "KITTIおよびnuScenesデータセットにおいて、従来手法ICLを成功率で最大6.72ポイント上回りつつ、25 FPSという約6倍の高速動作を達成しました。",
      "why_it_matters": "リアルタイム性が求められる自動運転やロボットの自己位置推定において、精度と計算効率を高いレベルで両立させています。",
      "tags": [
        "コンピュータビジョン",
        "自己位置推定",
        "LiDAR"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15037",
      "title": "Latent Geometry Compression for Spatially Intelligent Multimodal LLMs",
      "url": "https://arxiv.org/abs/2612.15037",
      "pdf": "https://arxiv.org/pdf/2612.15037",
      "authors": [
        "Davide Caffagni",
        "Adrian Bulat",
        "Alberto Baldrati",
        "Ioannis Maniadis Metaxas",
        "Lorenzo Baraldi",
        "Marcella Cornia"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.CL",
        "cs.MM"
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
      "star_quote": "GeoZip at the 2B parameter scale already outperforms all competing methods",
      "signals": [],
      "headline": "3D情報のトークン圧縮により空間知能を向上させるGeoZip",
      "what": "3D基盤モデルの潜在的な幾何情報をコンパクトなトークンセットに圧縮し、MLLM（マルチモーダルLLM）に統合するフレームワークです。学習時のみ3D教師モデルを使用し、推論時には重い3Dエンコーダを必要としません。",
      "enables": "VSI-Benchにおいて、2Bパラメータ規模でありながら、4倍大きなモデルや推論時に3Dエンコーダを必要とする既存手法を上回る空間理解性能を示しました。",
      "why_it_matters": "MLLMの弱点であった空間理解能力を、推論コストを増やさずに大幅に強化できる軽量なソリューションを提供します。",
      "tags": [
        "MLLM",
        "空間理解",
        "3D認識"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15125",
      "title": "UniIO: Unified Cross-Platform Inertial Odometry via Self-Supervised Motion Representation Learning",
      "url": "https://arxiv.org/abs/2612.15125",
      "pdf": "https://arxiv.org/pdf/2612.15125",
      "authors": [
        "Yuexin Mu",
        "Jialong Liu",
        "Zhaoyi Wang",
        "Yufei Zhang",
        "Changhao Chen"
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
        "sota"
      ],
      "star_quote": "reducing average velocity error (AVE) and absolute trajectory error (ATE) by 41.5%",
      "signals": [],
      "headline": "自己教師あり学習によるプラットフォーム非依存の慣性オドメトリUniIO",
      "what": "ラベルなしのIMUデータを用いた自己教師ありのマスク再構成学習により、汎用的な運動表現を獲得する慣性オドメトリ（IO）の枠組みです。センサー特性の違いを吸収し、プラットフォーム固有のヘッドを用いずに速度と不確実性を推定します。",
      "enables": "5つの公開データセットにおいて、単一のモデルでありながら、平均速度誤差(AVE)を41.5%、絶対軌跡誤差(ATE)を31.4%削減し、SOTAを達成しました。",
      "why_it_matters": "デバイスごとにモデルを個別に調整する必要がなくなり、多様なロボットやスマートフォンにおける汎用的な自己位置推定の実現に寄与します。",
      "tags": [
        "慣性航法",
        "自己教師あり学習",
        "ロボティクス"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15196",
      "title": "LLM-Powered Intrusion Detection Systems for Unmanned Aerial Vehicles",
      "url": "https://arxiv.org/abs/2612.15196",
      "pdf": "https://arxiv.org/pdf/2612.15196",
      "authors": [
        "Cong Chi Nguyen",
        "Tuan-Cuong Vuong",
        "Mai Xuan Trang",
        "Huan Vu",
        "Vu-Duc Ngo",
        "Thien Van Luong"
      ],
      "categories": [
        "cs.CR",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "11 pages. Accepted for publication in Cluster Computing",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "outperforms state-of-the-art (SOTA) machine learning-based baselines",
      "signals": [],
      "headline": "少数のラベル付きデータで高精度なUAV侵入検知を実現するLLM-IDS",
      "what": "UAV（無人航空機）ネットワークのトラフィックデータを記述的なテキストにシリアル化し、命令調整（Instruction-tuning）を施したLLMで攻撃を分類するシステムです。DoS、リプレイ、偽データ注入などの複数の脅威を対象としています。",
      "enables": "わずか5,000サンプルの学習データで84.54%のF1スコアを達成し、2倍のデータを用いた従来の機械学習モデルを大幅に凌駕するデータ効率を示しました。",
      "why_it_matters": "未知の脅威への適応やラベル付きデータの不足が課題であったサイバーセキュリティ分野において、LLMの推論能力が有効であることを証明しています。",
      "tags": [
        "サイバーセキュリティ",
        "LLM",
        "UAV"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.14854",
      "title": "FAWN: Future-Aligned World-Model Navigation",
      "url": "https://arxiv.org/abs/2612.14854",
      "pdf": "https://arxiv.org/pdf/2612.14854",
      "authors": [
        "Shunmei Dong",
        "Kristjan Jurij Tarantelli",
        "Simone Ferrari",
        "Giorgio Grisetti",
        "Luca Di Giammarino"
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
      "star_quote": "it raises success rates at the 1 m and 0.2 m thresholds by about 11 and 30 percentage points over the strongest world-model baseline, RAE-NWM",
      "signals": [],
      "headline": "未来の潜在視覚状態からウェイポイントを直接予測するナビゲーションFAWN",
      "what": "目標画像と観測履歴から、将来の潜在的な視覚表現を自己回帰的に予測し、そこから直接移動経路（ウェイポイント）をデコードするナビゲーションモデルです。明示的な行動入力や画像再構成を行わずに視覚ダイナミクスを予測します。",
      "enables": "Habitat MP3Dベンチマークにおいて、強力なベースラインであるRAE-NWMより約8,300倍高速に動作しながら、成功率を最大30ポイント向上させました。",
      "why_it_matters": "計算負荷の高い将来画像の生成をバイパスし、潜在空間での予測に特化することで、高い汎用性と実用的な実行速度を両立させています。",
      "tags": [
        "ロボティクス",
        "視覚ナビゲーション",
        "世界モデル"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15016",
      "title": "Multi-LoRA Training: Synchronization Is All Devices Don't Need",
      "url": "https://arxiv.org/abs/2612.15016",
      "pdf": "https://arxiv.org/pdf/2612.15016",
      "authors": [
        "Nemo Lv",
        "Rio Yang",
        "Nolan Ho",
        "Steven Chiang",
        "Kieran Liu",
        "Atlas Zeng"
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
      "comment": "",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We present MintZero, an asynchronous multi-LoRA system that eliminates collective communication across GPUs.",
      "signals": [],
      "headline": "非同期処理によりGPU間の同期待機を排除した高速マルチLoRA学習MintZero",
      "what": "複数のLoRAアダプタを並列学習させる際、GPU間の集団通信を不要にする非同期システムです。ベースモデルの共有部分を凍結し、各GPUが独立してマイクロバッチを実行することで、パイプラインバブルや同期の障壁を解消します。",
      "enables": "従来のFSDP2と比較して最大5.58倍ののスループット向上を達成し、リクエストがバースト的に流入する環境でも98.2%という極めて高いGPU利用率を維持しました。",
      "why_it_matters": "オンラインでの動的な学習リクエストが混在するマルチテナント環境において、分散学習の効率を最大化する実用的な基盤技術です。",
      "tags": [
        "分散学習",
        "LoRA",
        "LLM"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15274",
      "title": "Authorizing Agent Tool Calls on Clean Model State",
      "url": "https://arxiv.org/abs/2612.15274",
      "pdf": "https://arxiv.org/pdf/2612.15274",
      "authors": [
        "Xu Zheng",
        "Shouwei Gao",
        "Chao Shi",
        "Zhuomin Chen",
        "Weidong Zhu",
        "Wenqian Dong"
      ],
      "categories": [
        "cs.CR",
        "cs.LG",
        "cs.OS"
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
      "star_quote": "We build Escrow, a reference monitor in the LLM serving layer below untrusted agent frameworks.",
      "signals": [],
      "headline": "クリーンな状態のモデルフォークを用いて攻撃的なツール呼び出しを阻止するEscrow",
      "what": "間接的なプロンプト注入からエージェントを保護するリファレンスモニタです。信頼できないデータを読み込む直前のモデル状態を保存（エスクロー）し、ツール呼び出しが発生した際にそのクリーンな状態から再実行して、出力が一致するかを検証します。",
      "enables": "攻撃者が制御するデータによる不正なツール呼び出しを全て阻止しつつ、ユーザーへの確認頻度を従来手法より15〜19%削減しました。",
      "why_it_matters": "モデルの内部状態を利用することで、エージェントの推論能力を損なわずにセキュリティを確保する、 servingレイヤーにおける新しい防御手法です。",
      "tags": [
        "LLMセキュリティ",
        "AIエージェント",
        "プロンプト注入防御"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15377",
      "title": "SpectroBench: Can Vision-Language Models Read and Draw Voice?",
      "url": "https://arxiv.org/abs/2612.15377",
      "pdf": "https://arxiv.org/pdf/2612.15377",
      "authors": [
        "Jie Chu",
        "Ying Wen",
        "Muning Wen"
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
        "cap"
      ],
      "star_quote": "general-purpose VLMs can both read sound content from spectrograms and draw spectrograms that become intelligible speech and music.",
      "signals": [],
      "headline": "スペクトログラムを介して音声の読み書きを実現するVLMの新たなベンチマーク",
      "what": "Vision-Language Model(VLM)が音声を画像化したスペクトログラムをどの程度理解・生成できるかを測定するSpectroBenchを提案しています。画像として音声内容を「読む」能力と、音声波形に変換可能な画像を「描く」能力をテストします。",
      "enables": "最新のVLMがスペクトログラムから音声を読み取り、4択問題で最大76%の正解率を出すこと、また、描いたスペクトログラムを再生すると音声認識器が単語の半分以上を認識できることを示しました。",
      "why_it_matters": "汎用的なVLMが、音声モダリティの明示的な学習なしに、視覚を通じて音声を処理できる能力が創発していることを明らかにしました。",
      "tags": [
        "VLM",
        "音声理解",
        "スペクトログラム"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.07996",
      "title": "Taming the Long Tail in Federated Crop Disease Diagnosis: Adaptive-Threshold Semi-Supervised Learning Under Extreme Non-IID Heterogeneity",
      "url": "https://arxiv.org/abs/2612.07996",
      "pdf": "https://arxiv.org/pdf/2612.07996",
      "authors": [
        "Shahriar Hossain Mahir"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "10 pages, 6 figures, 7 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "AgriSSFL recovers all six previously failed classes, improves macro-F1 by +19.79 percentage points over RSCFed (0.8297 vs. 0.6318)",
      "signals": [],
      "headline": "農業現場の不均衡・非IID・ラベル不足を克服する連邦半教師あり学習 AgriSSFL",
      "what": "AgriSSFLは、各クラスの信頼度に基づき受け入れ基準を調整するAdaptive-Threshold、初期のノイズを抑えるGaussian ramp-up schedule、コンセンサスから外れた更新を抑制する重み付け集約から構成されます。",
      "enables": "既存手法でF1スコアが0だった6クラスをすべて回復させ、マクロF1スコアを0.6318から0.8297へと19.79ポイント向上させました。",
      "why_it_matters": "追加の通信コストなしで、現実の農場が直面するデータ分布の極端な不均一性とラベル不足の問題を同時に解決しています。",
      "tags": [
        "連邦学習",
        "半教師あり学習",
        "農業AI"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08048",
      "title": "Learning Virtual Passive Dynamic Walking Using the Kneed Walker Model for Guiding Policies",
      "url": "https://arxiv.org/abs/2612.08048",
      "pdf": "https://arxiv.org/pdf/2612.08048",
      "authors": [
        "Cong-Thanh Vu",
        "Chi-Cheng Lai",
        "Yen-Chen Liu"
      ],
      "categories": [
        "cs.RO",
        "cs.SY",
        "eess.SY"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Accepted at 2025 IEEE-RAS 24th International Conference on Humanoid Robots",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "significantly reduces energy consumption - by approximately 16% and 31% in cost of transport (CoT) for the two types of robots.",
      "signals": [],
      "headline": "受動歩行モデルと強化学習を組み合わせた高効率かつ自然な二足歩行制御",
      "what": "Kneed Walker Modelを利用したハイレベルな行動計画と、現実のダイナミクスとのギャップを埋める低レベルな強化学習ポリシーを組み合わせた階層的制御フレームワークです。",
      "enables": "シミュレーション環境において、エネルギー消費量（Cost of Transport）を既存手法と比較して約16%〜31%削減し、より低い床反力で安定した動作を生成しました。",
      "why_it_matters": "理想化された受動歩行モデルのエネルギー効率と、強化学習の安定性を融合させることで、ロボットの省電力な歩行を実現しています。",
      "tags": [
        "ロボティクス",
        "強化学習",
        "二足歩行"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08226",
      "title": "SlipWM: A Transmission-Aware World Model for Robotic Colonoscopy",
      "url": "https://arxiv.org/abs/2612.08226",
      "pdf": "https://arxiv.org/pdf/2612.08226",
      "authors": [
        "Tuan-Anh Le",
        "Anh Mai Vu",
        "Son Thai Ly",
        "Vishal M. Patel",
        "Farshid Alambeigi",
        "Hien Van Nguyen"
      ],
      "categories": [
        "cs.CV",
        "cs.AI",
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "27 pages, 9 figures; main paper 12 pages including references, supplementary material from page 13",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "Used as a virtual sensor that needs no tip tracker at deployment, it predicts stalls one second ahead on held-out episodes with an AUC of 0.93",
      "signals": [],
      "headline": "内視鏡の滑りや挫屈を検知する伝達状態を考慮した世界モデル SlipWM",
      "what": "オプティカルフローやエンコーダ値から、内視鏡チューブの滑りや接触などの隠れた伝達状態を推定し、Diffusionを用いて将来の画像とチップの軌道を予測する世界モデルです。",
      "enables": "チップのトラッカーがない環境でもストールの発生をAUC 0.93で予測可能にし、未知のデータセットに対するストール検知のAUCを0.82から0.92へ向上させました。",
      "why_it_matters": "モーターの動きと先端の挙動が不一致になる医療ロボット特有の問題を、仮想センサーとして解決し、安全な手技を支援します。",
      "tags": [
        "医療ロボティクス",
        "世界モデル",
        "Diffusion"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08309",
      "title": "Training-Free Correlation-Aware Parallel Decoding for Diffusion Language Models",
      "url": "https://arxiv.org/abs/2612.08309",
      "pdf": "https://arxiv.org/pdf/2612.08309",
      "authors": [
        "Vadim Alperovich",
        "Bulat Sharipov",
        "Ilya Makarov",
        "Georgy Mkrtchyan",
        "Nikolay Bushkov",
        "Stanislav Moiseev"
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
        "sota"
      ],
      "star_quote": "On ParallelBench, CAPDEC improves average scores by 11.7%-27.1% over standard decoding baselines.",
      "signals": [],
      "headline": "拡散言語モデルの生成品質を向上させる学習不要の相関認識並列デコーディング CAPDEC",
      "what": "トークン間の信頼度と、隠れ状態の類似度から導出される依存関係ペナルティのバランスを最適化することで、トークン更新時の整合性を保つアルゴリズムです。",
      "enables": "スループットのオーバーヘッドを2%未満に抑えつつ、LiveCodeBenchでのpass@1を16.7%〜140.0%改善し、構文の正確性を最大100%向上させました。",
      "why_it_matters": "Masked Diffusion Language Models (MDLMs) の課題である並列生成時のコヒーレンス低下を、追加学習なしで解決します。",
      "tags": [
        "LLM",
        "拡散モデル",
        "並列デコーディング"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08696",
      "title": "D-CMEG: Learning Deformable Cross-Modal Emotion Graphs for Talking Head Emotion Editing",
      "url": "https://arxiv.org/abs/2612.08696",
      "pdf": "https://arxiv.org/pdf/2612.08696",
      "authors": [
        "Haijie Yang",
        "indi Bao",
        "Hongliang Zhang",
        "Yu Zheng",
        "Dongfang Wang",
        "Jian Bi"
      ],
      "categories": [
        "cs.CV",
        "cs.HC"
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
      "star_quote": "D-CMEG improves emotion accuracy by 15.22% and 44.93%, respectively, over state-of-the-art methods.",
      "signals": [],
      "headline": "感情の種類と強度をグラフで制御するトーキングヘッド編集フレームワーク D-CMEG",
      "what": "音声と映像のクロスモーダルな感情グラフを学習し、ノード間の差異として感情の遷移と強度を表現することで、顔の表情を精密に編集する手法です。",
      "enables": "既存のSOTA手法と比較して、MEADデータセットで15.22%、CREMA-Dデータセットで44.93%の感情精度の向上を達成しました。",
      "why_it_matters": "感情のカテゴリと強度の段階的な変化を幾何学的に構造化することで、より識別性が高く制御可能な表情生成を可能にしています。",
      "tags": [
        "コンピュータビジョン",
        "感情認識",
        "ビデオ生成"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08824",
      "title": "Throughput optimal batching of tokens for LLM Inference",
      "url": "https://arxiv.org/abs/2612.08824",
      "pdf": "https://arxiv.org/pdf/2612.08824",
      "authors": [
        "Moonmoon Mohanty",
        "Arpan Mukhopadhyay",
        "UmaMaheswari Devi",
        "Pratibha Moogi",
        "Preetam Patil",
        "Parimal Parag"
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
      "star_quote": "In experiments, we observe up to a 50% gain in throughput over the baseline scheduling policy.",
      "signals": [],
      "headline": "LLM推論のThroughputを最大化する最適なPrefill-Decode分割の予測枠組み",
      "what": "PrefillとDecodeを同時に実行する推論エンジンにおいて、リソース制約下でスループットを最大化する最適なバッチ構成を線形計画法で決定する分析フレームワークです。",
      "enables": "計測に基づく最適化により、ベースラインのスケジューリングポリシーと比較して、スループットを最大50%向上させることに成功しました。",
      "why_it_matters": "GPUリソースを浪費することなく、PrefillとDecodeの混合率を動的に最適化することで、LLM提供の効率を大幅に高めます。",
      "tags": [
        "LLM",
        "推論加速",
        "スケジューリング"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08946",
      "title": "$\\Delta$-Plan: World-Model Planning Before the Next Frame via Differential Solution Tracking",
      "url": "https://arxiv.org/abs/2612.08946",
      "pdf": "https://arxiv.org/pdf/2612.08946",
      "authors": [
        "Run Wang",
        "Liang Wu",
        "Alapati Tuerxun",
        "J\\'an Drgo\\v{n}a",
        "Yilin Mo"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "6 pages",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "demonstrate that frozen visual world models can support millisecond-scale feedback without additional policy training.",
      "signals": [],
      "headline": "世界モデルを用いたミリ秒単位の高速フィードバックを可能にする Δ-Plan",
      "what": "最適なアクションシーケンスの初期状態に対する感度を事前に計算しておくことで、新しい観測が得られた瞬間に微分補正のみで行動を更新するコントローラーです。",
      "enables": "従来のサンプリングベースのプランナーよりも最大135倍速い、1.01ms〜5.33msという極めて低いフィードバック遅延を実現しました。",
      "why_it_matters": "計算負荷の高い世界モデルの最適化と実行を分離することで、凍結されたモデルでもリアルタイムな環境変化への対応を可能にします。",
      "tags": [
        "世界モデル",
        "リアルタイム制御",
        "ロボティクス"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09116",
      "title": "EvoTac-VLA: Unifying Interaction Foresight and Contact Dynamics Awareness for Visuotactile Manipulation",
      "url": "https://arxiv.org/abs/2612.09116",
      "pdf": "https://arxiv.org/pdf/2612.09116",
      "authors": [
        "Leyang Wang",
        "Yi Wang",
        "Jiahang Bai",
        "Zixuan Huang",
        "Peili Ma",
        "Yongda Chen"
      ],
      "categories": [
        "cs.RO",
        "cs.AI"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project page: https://diopwang.github.io/EvoTac-VLA/",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "outperforming FTP-1 by 16.83, 9.50, and 25.3 percentage points.",
      "signals": [],
      "headline": "視覚と触覚の相互作用を予測し動的な接触操作を実現する EvoTac-VLA",
      "what": "未来の接触状態を予測するPredictive Action Expertと、過去の触覚履歴から力の変化傾向を理解するTac-Dynamics Understanding Expertを統合したモデルです。",
      "enables": "リアルタイムのフィードバックが届く前の軌道修正を可能にし、現実世界の5つの操作タスクにおいて平均77.3%の成功率を達成しました。",
      "why_it_matters": "静的な触覚情報だけでなく、時間的な接触ダイナミクスと未来予測を取り入れることで、複雑な接触を伴う操作の安定性を高めています。",
      "tags": [
        "ロボティクス",
        "触覚センサー",
        "多峰性学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.09709",
      "title": "QCG: Calibrated Directed Geometry for Planning with Visual World Models",
      "url": "https://arxiv.org/abs/2612.09709",
      "pdf": "https://arxiv.org/pdf/2612.09709",
      "authors": [
        "Yuanpeng He",
        "Pengqi Wang",
        "Fangjing Li",
        "Lijian Li",
        "Qingsong Wen",
        "Wenpin Jiao"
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
      "star_quote": "QCG achieves 93.20 +/- 0.40% mean success and surpasses recent state-of-the-art performance",
      "signals": [],
      "headline": "世界モデルの計画精度を向上させる有向幾何学コスト推定 QCG",
      "what": "視覚的な距離と将来的な継続コストを重み付けして学習し、目標画像に到達するまでの残りステップ数を予測する準計量（Quasimetric）コスト推定手法です。",
      "enables": "5つのピクセル操作タスクにおいて平均93.20%の成功率を達成し、既存のSOTA手法を相対的に9.29%上回りました。",
      "why_it_matters": "単純な視覚的類似度では評価しにくい遠回りの経路や複雑なプランニングにおいて、より正確な進捗評価を可能にします。",
      "tags": [
        "世界モデル",
        "プランニング",
        "コンピュータビジョン"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.05429",
      "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
      "abstract": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face (https://huggingface.co/GensPI/Vidu-S3) and the code on GitHub (https://github.com/shengshu-ai/Vidu-S3).",
      "upvotes": 191,
      "github_stars": 1275,
      "github_repo": "https://github.com/shengshu-ai/Vidu-S3",
      "project_page": "https://github.com/shengshu-ai/Vidu-S3",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.05429",
      "arxiv_url": "https://arxiv.org/abs/2612.05429",
      "title_ja": "Vidu S3：リアルタイムの対話・編集・コード駆動型ゲーミング",
      "summary_ja": "MoE基盤を用い、対話型アバターやビデオ編集、コードによるゲーム生成を一般GPU上でリアルタイムに実現。"
    },
    {
      "id": "2612.11844",
      "title": "Coding2Anything",
      "abstract": "Coding agents are extending code generation beyond software development into media production, interactive world building, and physical control. Across these settings, generated code specifies how a result is produced by defining which operations domain tools perform, in what order, and under what conditions. We argue that these developments can be understood within a common production paradigm, Coding2Anything, in which code serves as an interface for generation and control. We review representative systems, methods, and benchmarks across seven domains, examining what generated code controls, how it is executed, and how its outcomes are evaluated. Our analysis distinguishes successful execution from task completion and examines whether requirements are preserved across revisions. By bringing these findings together, we aim to clarify what these systems share as a generative paradigm. We close with a brief outlook on how this paradigm might support interactive worlds that evolve during use and physical workflows that adapt to new observations.",
      "upvotes": 189,
      "github_stars": 15,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 2,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "生成コードを制御インターフェースとしてメディア制作や物理制御など多領域に適用する共通パラダイムを提唱。"
    },
    {
      "id": "2612.11463",
      "title": "CausalViT: A Native Causal Vision Encoder at Million-Token Scale",
      "abstract": "We introduce CausalViT, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages---first on 20B image-text pairs, then on 5B image-text and 1M-hour video-text data (captions and QA)---CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with PatchSelector, a query-independent sparse token selector over CausalViT's contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%-75% of visual tokens with near-lossless accuracy and delivers a 2.23x LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.",
      "upvotes": 158,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://causalvit.github.io/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2612.11463",
      "arxiv_url": "https://arxiv.org/abs/2612.11463",
      "title_ja": "CausalViT：百万トークンスケールのネイティブ因果ビジョンエンコーダ",
      "summary_ja": "ハイブリッドな時空間バックボーンにより、メモリを一定に保ちつつ百万単位の動画トークンを因果的に処理可能。"
    },
    {
      "id": "2612.11222",
      "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
      "abstract": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a static street-view image, so these models capture how a city looks but not how its traffic moves. We present Seoul Drive Model, a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling a city-scale traffic simulation with video generation. In a simulation built on lane-level road maps, signal data, and traffic measurements, an LLM server agent turns each natural-language what-if request into an executable program and corrects it based on the simulated outcome, while client agents drive the surrounding vehicles and react only to what they observe. A video generator conditioned on the simulated state and street-view images renders this world from any vehicle, starting at any moment, and the Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world. Grounding traffic as well as streets turns a world model into a tool for what-if questions about a real city, such as how drivers would make way for an approaching ambulance.",
      "upvotes": 117,
      "github_stars": 57,
      "github_repo": "https://github.com/naver-ai/seoul-drive-model",
      "project_page": "https://seoul-drive-model.github.io/",
      "comments": 5,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.11222",
      "arxiv_url": "https://arxiv.org/abs/2612.11222",
      "title_ja": "Seoul Drive Model：現実の街並みをプログラム可能な運転世界へ",
      "summary_ja": "都市規模の交通シミュレーションと動画生成を統合し、交通流や信号変化を再現・制御できる世界モデルを構築。"
    },
    {
      "id": "2612.13820",
      "title": "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?",
      "abstract": "Vision-language models (VLMs) are increasingly used to infer human states from video. These states show through different cues, from facial expressions of emotion to changes in pulse and breathing after physical exertion. Yet existing human-centric benchmarks focus on facial cues, leaving VLMs' ability to perceive the full range of human states untested. We introduce PsyPhys-Bench, a systematic evaluation of both kinds of cues: 10,110 test items from 21 public datasets that cover six facial and physiological signals, with physiological labels from contact sensors, and three states that depend on these signals. Across 31 VLMs, emotion and eye state are recognized well above chance and gaze partly, but physiological estimates do not follow the contact sensors (r leq 0.17), regardless of model size or thinking mode. States follow the same split: driver attention, which depends on gaze, is judged above chance in nearly every run, while recent exercise, which depends on heart rate, is recognized in almost none. Given the measured heart rate as text, three large VLMs do recognize recent exercise, so the failure lies in perception. The pulse and breathing are present in the input frames but are lost in the visual encoder, whose early layers suppress the small color change of the pulse, and no component before the language model compares neighboring frames. PsyPhys-VLM adds skin-color averaging and frame comparison alongside the encoder of a 2B VLM. On held-out datasets, it outperforms every evaluated VLM on heart rate (4.9 bpm mean error) and respiration, and it recognizes recent exercise from its own readings at 60.9% balanced accuracy, compared with at most 52.7% for the VLMs.",
      "upvotes": 116,
      "github_stars": 32,
      "github_repo": "https://github.com/FacePhys/PsyPhys-Bench",
      "project_page": "https://facephys.github.io/PsyPhys-Bench/",
      "comments": 5,
      "org": "FacePhysAI",
      "url": "https://huggingface.co/papers/2612.13820",
      "arxiv_url": "https://arxiv.org/abs/2612.13820",
      "title_ja": "PsyPhys-Bench：視覚言語モデルは顔から心理・生理状態を認識できるか？",
      "summary_ja": "表情だけでなく脈拍や呼吸などの生理信号を含む1万件超のデータで、VLMの人間状態認識能力を包括的に評価。"
    },
    {
      "id": "2612.11702",
      "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
      "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
      "upvotes": 86,
      "github_stars": 133,
      "github_repo": "https://github.com/TencentARC/WorldRender",
      "project_page": "https://luocfprime.github.io/WorldRender/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11702",
      "arxiv_url": "https://arxiv.org/abs/2612.11702",
      "title_ja": "WorldRender：プロキシ条件付き世界モデルのための多形式・多忠実度データセット",
      "summary_ja": "多様なプロキシや長い軌跡を含むデータセットにより、一貫性のあるインタラクティブな動画世界モデルの学習を支援。"
    },
    {
      "id": "2612.05701",
      "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
      "abstract": "We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems acquire and retain capabilities. The levels range from programmed control to improvement of the learning process itself, with task breadth reported alongside learning autonomy. Operating experience can change policies, executable skills, or persistent memory. A retained skill can improve later behavior even when the underlying model weights stay fixed. Our evaluation protocol measures gains on tasks held out from practice across operating periods, using a matched control with the updated weights, skills, or memory held fixed to estimate the effect of the update. A reporting template traces each retained update to its source and records the human effort involved in practice, resets, and approval. We audited public evidence for 24 selected systems. The reports document different parts of the learning cycle, from months of experience collection to skill gains within individual sessions. No system in the sample had public evidence that met the full criteria for sustained autonomous improvement, mainly because physical runs were short or lacked matched controls. The roadmap proposes experiments to compare learning in service with further offline training, test retention of earlier skills through self-initiated learning cycles, and assess revised learning procedures on fresh learners facing unfamiliar tasks. The comparisons account for computation, robot time, and human assistance.",
      "upvotes": 86,
      "github_stars": 18,
      "github_repo": "https://github.com/Roban-AI/levels-of-embodied-intelligence",
      "project_page": "https://roban-ai.github.io/blog/levels-of-embodied-intelligence/",
      "comments": 5,
      "org": "Roban",
      "url": "https://huggingface.co/papers/2612.05701",
      "arxiv_url": "https://arxiv.org/abs/2612.05701",
      "title_ja": "身体知能のレベル：自己進化するロボットへのロードマップ",
      "summary_ja": "プログラム制御から学習プロセス自体の改善まで、ロボットが能力を獲得・維持する過程を6段階で定義。"
    },
    {
      "id": "2612.09310",
      "title": "ECOS: Exploration-Calibrated On-Policy Self-Distillation",
      "abstract": "On-policy self-distillation (OPSD) provides dense token-level supervision on a student's own trajectories. Reward extrapolation strengthens this supervision by amplifying teacher--student log-probability gaps, producing more discriminative targets that can improve student learning. However, we observe that training with extrapolated targets can be highly unstable across random seeds, with some runs collapsing within only a few training steps. Further analysis reveals a consistent signature of these failures: the entropy of the student's generation drops abruptly, sampling becomes nearly deterministic, and the model produces short, degenerate outputs. To mitigate this instability, we introduce Exploration-Calibrated On-policy Self-distillation (ECOS). ECOS estimates each extrapolated target's effect on generation entropy, preserves targets whose entropy reduction remains consistent with the teacher, and recalibrates those that would reduce entropy too aggressively. Experiments across fifteen task--scale settings show that ECOS achieves superior task performance with improved cross-seed stability.",
      "upvotes": 85,
      "github_stars": 78,
      "github_repo": "https://github.com/AMAP-ML/ECOS",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.09310",
      "arxiv_url": "https://arxiv.org/abs/2612.09310",
      "title_ja": "ECOS：探索校正済みオンポリシー自己蒸留",
      "summary_ja": "報酬外挿による学習の不安定性を、エントロピー正則化とKLダイバージェンスを用いた校正手法で解消。"
    },
    {
      "id": "2612.04464",
      "title": "ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments",
      "abstract": "Can an agent carry out a full day of organizational work correctly without supervision? Such work requires an agent to infer obligations, reprioritize ongoing work as conditions change, and coordinate with colleagues under time constraints. Existing agent benchmarks provide limited evidence of whether agents can reliably fulfill organizational responsibilities under these combined demands. We introduce ORGWorld, a benchmark of 56 simulated company environments, each a full nine-hour workday built around nine business systems, a company handbook, and 15 simulated colleagues. Each workday combines routine operational responsibilities with a cross-department project whose subtasks only colleagues can complete, requiring agents to carry company procedures through dependent steps and maintain progress across responsibilities as new events arrive. We combine expert review and solvability checks with programmatic verification of business outcomes, prohibited actions, and temporal constraints. A workday is solved only when all required responsibilities are completed and no prohibited action occurs. Across 18 frontier models, Claude Fable 5.2 solves 69.6% of workdays and Gemini 4 Carbon solves 55.4%, while 13 models remain below 20%. These results reveal a substantial gap between current frontier agents and the reliability required to carry out organizational work autonomously.",
      "upvotes": 81,
      "github_stars": 13,
      "github_repo": "https://github.com/SecondAct-AI/ORGWorld",
      "project_page": "https://orgworld.2act.ai/",
      "comments": 5,
      "org": "SecondAct",
      "url": "https://huggingface.co/papers/2612.04464",
      "arxiv_url": "https://arxiv.org/abs/2612.04464",
      "title_ja": "ORGWorld：現実的な企業環境における共同作業者としてのAIエージェント評価",
      "summary_ja": "9時間の勤務時間、15人の同僚、複数の業務システムを含む環境で、AIの組織的タスク遂行能力を測定。"
    },
    {
      "id": "2612.12838",
      "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
      "abstract": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are available at https://rsi-exam.ai.",
      "upvotes": 80,
      "github_stars": 262,
      "github_repo": "https://github.com/aiming-lab/RSI-Exam",
      "project_page": "https://rsi-exam.ai/",
      "comments": 3,
      "org": "University of North Carolina at Chapel Hill",
      "url": "https://huggingface.co/papers/2612.12838",
      "arxiv_url": "https://arxiv.org/abs/2612.12838",
      "title_ja": "RSI-Exam 1.0：実行可能な研究を通じた再帰的自己改善のベンチマーク",
      "summary_ja": "エージェントが既存手法を改善し、未見のデータに対しても汎用的な性能向上を達成できるかを80のタスクで評価。"
    },
    {
      "id": "2612.09708",
      "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
      "abstract": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B. Through Environment-Task RSI, we iteratively convert model failures into new executable tasks and environments and collect verified successful trajectories. The training tasks span software engineering, terminal operation, and scientific and professional workflows. On in-distribution evaluations, ZGCM-1.5-27B outperforms both Ornith-1.5-122B and Nex-N2.5-397B and exceeds publicly reported GLM-5.2 scores on most benchmarks. It is competitive with GLM-5.2 on held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2. AI4AI infrastructure optimization and quantization-aware post-training further deliver 3.23x faster training and 3.16x faster MXFP4 inference. Seven findings highlight three lessons about the gains and limits of benchmaxxing. First, rollout-time skills improve both teacher distillation and self-distillation without being required at inference. Second, training on complementary tasks can improve performance on targeted benchmarks and transfer to tasks that require similar capabilities. Third, higher benchmark scores can come at the expense of user experience with longer reasoning, redundant tool calls, and failures to deliver before the context window runs out. We release the model weights, training data, environments, and infrastructure code to support further research on post-training.",
      "upvotes": 78,
      "github_stars": 59,
      "github_repo": "https://github.com/zgcagi/ZGCM-1.5",
      "project_page": "https://zgcagi.github.io/ZGCM-1.5/",
      "comments": 9,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.09708",
      "arxiv_url": "https://arxiv.org/abs/2612.09708",
      "title_ja": "ZGCM-1.5-27B：ポストトレーニングにおけるベンチマキシングの成果と限界",
      "summary_ja": "公開指標で弱点を特定し、失敗例を新タスクに変換する再帰的改善により、特定領域で高い性能を示すオープンモデル。"
    },
    {
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "abstract": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the image. To study this gap, we define latent knowledge as learned information and regularities whose expression or use is limited under specified task and access conditions. We trace its formation and organization, relate it to parametric and implicit knowledge and to dark knowledge in distillation, and compare studies by content, internal carrier, method, and supporting evidence. Behavioral comparisons reveal when answers change, but attributing a change to knowledge access requires accounting for the evidence each condition provides. Probes can recover information absent from an answer, while targeted interventions on components and computational paths test whether the model uses it to reach a decision. When performance improves, we must also ask where the information comes from. A prompt may cue prior knowledge, a supervised readout may learn part of the task, and a donor model may supply an item-specific clue. We therefore assess reuse by asking how recipients perform on new inputs, whether they still need the donor at inference, and which original capabilities they retain. We also review how studies measure accessibility and stability, use internal signals to assess answer reliability and model capabilities, and weigh gains against computational costs. Open questions include how to validate perceptual and action knowledge that is hard to verbalize, distinguish elicitation from new learning, and trace changes across architectures and updates. For scientific discovery, world models, and agents, the question is whether inferred regularities withstand independent tests, guide prediction and action in new settings, and can be revised in light of counterexamples.",
      "upvotes": 77,
      "github_stars": 19,
      "github_repo": "https://github.com/muzishen/Awesome-Latent-Knowledge",
      "project_page": "https://latentknowledge.org/",
      "comments": 1,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.17246",
      "arxiv_url": "https://arxiv.org/abs/2612.17246",
      "title_ja": "大型基盤モデルにおける潜在的知識の理解と活用",
      "summary_ja": "モデルが内部に保持しながらも特定の条件下で適切に表現・利用できていない「潜在的知識」の性質と組織化を定義。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 72,
      "github_stars": 0,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 1,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor：インスタンス中心の生成ビデオレンダリングの拡張",
      "summary_ja": "各物体に永続的な空間アンカーを付与することで、動画生成時における物体の外観の整合性を大幅に向上。"
    },
    {
      "id": "2612.13700",
      "title": "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On",
      "abstract": "Beyond low latency and high-fidelity garment rendering, a streaming virtual try-on framework also requires modeling user-garment interaction (e.g., jacket opening, hood lifting) to better reflect how people try on clothes in practice. In this work, we present WearAct, a streaming, high-quality, and interactive try-on framework. First, we develop an efficient pipeline that constructs training triplets consisting of a source video, a garment image, and a target video with interaction-rich content. Second, we design a multi-task training paradigm that benefits video virtual try-on with other related tasks (image try-on, general video editing, etc.). Third, to optimize interaction responses, we propose event-guided streaming reinforcement learning that explores forked rollouts near interaction events, and calculates rewards not only based on the current chunk but also considers future trajectories. We also introduce WearAct-Bench, a benchmark that measures garment fidelity, long-term consistency, and interaction correctness. Experimental results show that WearAct achieves state-of-the-art performance on both public and our proposed benchmarks. Project Page: https://taobaotmall-algorithmproducts.github.io/wearact/",
      "upvotes": 64,
      "github_stars": 255,
      "github_repo": "https://github.com/TaobaoTmall-AlgorithmProducts/WearAct",
      "project_page": "https://taobaotmall-algorithmproducts.github.io/wearact/",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.13700",
      "arxiv_url": "https://arxiv.org/abs/2612.13700",
      "title_ja": "WearAct：ストリーミング・高品質・インタラクティブなビデオ仮想試着",
      "summary_ja": "服を着る際の動作や相互作用をモデル化し、低遅延かつ高品質なリアルタイムのバーチャル試着を実現。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 58,
      "github_stars": 154,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 1,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3Dコーディング：基礎、表現、手法、ベンチマーク、および応用",
      "summary_ja": "3D形状や動きを実行可能なプログラムとして表現する手法を、設計からアニメーションまで統一的に整理。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 58,
      "github_stars": 1924,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni：全モダリティ・タスク・スケールを網羅する埋め込みモデル",
      "summary_ja": "テキスト、画像、音声、動画を自在に組み合わせた入力に対応し、多様なサイズで最高水準の性能を実現。"
    },
    {
      "id": "2612.07395",
      "title": "MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale",
      "abstract": "Sparse attention bounds the number of tokens each query attends to, yet reducing theoretical FLOPs does not automatically translate into end-to-end speedups. On modern GPUs, realized efficiency is governed by matrix-units arithmetic intensity, special-function hardware throughput, and the orchestration of computation, communication, and memory access. We present MiniMax Sparse Attention 2 (MSA2), which is co-designed with these hardware constraints. The Main Branch introduces a shared-KV MQA with expanded query heads and larger head dimensions, which elevates arithmetic intensity, amortizes softmax exponential costs, and enables fine-grained block selection. The Index Branch scores blocks by a simple maximum over multi-head logits using only low-precision matrix multiplications and max reductions, and compresses its keys with a learned softmax pooling. A 2-layer lookahead further feeds each indexer from earlier hidden states, moving index scoring and KV loading off the critical path and enabling full KV-cache offloading during decoding. On the systems side, we develop highly efficient kernels for sparse attention, Top-k selection, and the KL loss that achieve high hardware utilization. For training, our context-parallel system, MagiSparse, balances causal workloads and overlaps mask-aware, hierarchical KV communication with computation at low compute-unit cost. Deployed in every attention layer of MiniMax-M4, MSA2 reduces the per-token, per-layer KV cache by 4 times over MiniMax-M3 and achieves 4.48 times and 8.00 times the sparse attention TFLOP/s of MSA in FP8 prefill and decoding.",
      "upvotes": 58,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "MiniMax",
      "url": "https://huggingface.co/papers/2612.07395",
      "arxiv_url": "https://arxiv.org/abs/2612.07395",
      "title_ja": "MiniMax Sparse Attention 2：フロンティアスケールでのハードウェア効率的な長文脈モデル",
      "summary_ja": "GPUの演算特性に合わせて共同設計された疎なアテンション機構により、長文脈処理の効率と速度を最適化。"
    },
    {
      "id": "2612.11712",
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
      "upvotes": 56,
      "github_stars": 122,
      "github_repo": "https://github.com/dyfcalid/code-any-shape",
      "project_page": "https://dyfcalid.github.io/code-any-shape/",
      "comments": 2,
      "org": "Johns Hopkins University",
      "url": "https://huggingface.co/papers/2612.11712",
      "arxiv_url": "https://arxiv.org/abs/2612.11712",
      "title_ja": "Code Any Shape：単一画像からのフィードフォワード3Dプログラム生成",
      "summary_ja": "反復計算を必要とせず、1回の順伝播で画像に整合した構造的で編集可能な3Dプログラムを生成するVLM。"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "abstract": "Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model's pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash and 2.8x that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8x and 3.5x those of DFlash and LoopSpec, respectively.",
      "upvotes": 53,
      "github_stars": 79,
      "github_repo": "https://github.com/haiquanlu/LoopMax",
      "project_page": "https://haiquanlu.github.io/LoopMax/",
      "comments": 5,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.11533",
      "arxiv_url": "https://arxiv.org/abs/2612.11533",
      "title_ja": "LoopMax：ループ型Transformerのための積極的な投機的デコード",
      "summary_ja": "パラメータを共有して反復計算を行うループ型Transformer特有の遅延を、中間層をドラフトとして再利用し削減。"
    },
    {
      "id": "2612.10935",
      "title": "ManyUp: Multi-View Any Feature Upsampling",
      "abstract": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution and cross-view inconsistency. Existing approaches address these issues in isolation. We introduce ManyUp (Multi-view Any Feature Upsampling), a feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass. Learning correspondences implicitly via all-to-all cross-view attention scales poorly to dense pixel queries and tends to overfit to a specific backbone. Instead, we use dense 3D pointmaps readily available from geometric foundation models as an explicit geometric bridge across views. Specifically, ManyUp extends the local 2D window attention to a multi-view 3D neighborhood, in which each high-resolution pixel query attends to its K nearest 3D patches across all views. Trained once, ManyUp generalizes zero-shot to unseen VFMs while preserving their native feature spaces. Across 2D and 3D tasks including open-vocabulary segmentation, mask transfer, part segmentation, part-aware grasping, and robot manipulation policy learning, ManyUp consistently outperforms prior upsampling and lifting baselines, and matches or surpasses recent self-supervised 3D foundation models under 3D linear probing.",
      "upvotes": 49,
      "github_stars": 24,
      "github_repo": "https://github.com/cvlab-kaist/ManyUp",
      "project_page": "https://cvlab-kaist.github.io/ManyUp/",
      "comments": 4,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.10935",
      "arxiv_url": "https://arxiv.org/abs/2612.10935",
      "title_ja": "ManyUp：マルチビュー対応の汎用特徴量アップサンプリング",
      "summary_ja": "3D点マップを活用し、任意の基盤モデルの特徴量を解像度と視点間整合性を保ちつつ1パスで高解像度化。"
    },
    {
      "id": "2612.12517",
      "title": "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model",
      "abstract": "A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live news anchor faces the same constraint: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the earpiece works out the facts, figures and conclusions. We build this division of labour into one full-duplex audio-language model: in Sophon-Realtime v2, a single 27B model on one GPU judges when the user has finished, reasons privately from the user's audio as the EP, and speaks as the anchor, clause by clause, reading whatever reasoning has arrived. The central question is when a spoken utterance may commit to an answer, since once heard it can only be retracted. Our commitment policy lets the anchor talk freely but not state a verdict or a number until the EP supports it. On the same weights and 1,000 Big Bench Audio questions, with thinking while speaking already in place, this policy alone raises the accuracy of the spoken answer from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound. Pacing, which lets the anchor write its next clause only when the queued speech is about to run out, holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7% to 97.6% (+40 to +51 points in each question type), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, and speaks 4.4 s earlier than thinking first. The released 29B system scores 97.1% judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard. We also describe how the roles are trained to cooperate, where the structure helps and where it does not, and engineering lessons. Weights, code and evaluation scripts are released (Apache-2.0).",
      "upvotes": 48,
      "github_stars": 804,
      "github_repo": "https://github.com/adventists-ai/sophon-realtime",
      "project_page": "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B",
      "comments": 4,
      "org": "Adventists.ai",
      "url": "https://huggingface.co/papers/2612.12517",
      "arxiv_url": "https://arxiv.org/abs/2612.12517",
      "title_ja": "Speak Early, Commit Late：全二重音声モデルにおける思考と発話の同時進行アーキテクチャ",
      "summary_ja": "内部で思考するプロデューサーと発話するアンカーの役割を分け、思考結果を読み上げながら即座に応答。"
    },
    {
      "id": "2612.13005",
      "title": "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion",
      "abstract": "Reconstructing city meshes from aerial images typically relies on per-scene optimization, which requires dense observations and is repeated for every new city. 3D generative models learn a prior that completes unobserved regions from a single image, but they generate objects in a normalized space without metric scale. We present MetroMesh, which brings this prior to city mesh generation from sparse aerial views. It generates a city in overlapping chunks, first generating voxel occupancy from the input views, then a textured mesh within occupied voxels, and assembles the chunks into a complete mesh. Its main component, Masked Voxel Completion, trains the generative model to recover masked voxel tokens from the unmasked ones, so it learns to complete unobserved regions behind tall buildings. A geometry-anchored shortcut feeds the noisy latent and the observed geometry of every token to the decoder. Geo-Semantic Conditioning provides each chunk of a fixed metric size with a point cloud and image features aggregated from the input views. We train on real aerial images paired with city meshes, supplemented with synthetic data from public city models. On three cities unseen during training, MetroMesh reduces the Chamfer distance by 26-66% over the best baseline per city in the extremely sparse setting, and its distilled variant runs 1.2-2.0x faster than 2DGS.",
      "upvotes": 47,
      "github_stars": 35,
      "github_repo": "https://github.com/naver-ai/metro-mesh",
      "project_page": "https://metro-mesh.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.13005",
      "arxiv_url": "https://arxiv.org/abs/2612.13005",
      "title_ja": "MetroMesh：幾何学アンカー付きマスク付きボクセル補完による都市メッシュ生成",
      "summary_ja": "疎な航空写真から、都市を分割してボクセル補完とテクスチャ生成を行うことで、広大な都市メッシュを再構築。"
    },
    {
      "id": "2612.13082",
      "title": "OpticsLab: Can LLM Agents Run Laboratory Experiments?",
      "abstract": "Rapid advances in reasoning and agentic capabilities are pushing large language models (LLMs) across the frontiers of science, even prompting claims of AI-assisted solutions to Millennium Prize Problems such as Navier-Stokes and the Riemann Hypothesis. Yet in experimental science a sound argument is not enough: answers must be won at the bench from noisy, imperfect instruments under a finite budget, and reported with an error bar that covers the truth. Moving evaluation from reasoning to hands-on experimentation, we introduce OpticsLab, an interactive benchmark testing whether LLM agents can run laboratory experiments. OpticsLab simulates tabletop optics through a fast four-layer forward-physics engine that covers geometric routing, wave propagation, light--matter interaction, and detection, while injecting six classes of real-world imperfections: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage. Spanning 20 laboratory topics grounded in published experiments, monographs, and metrology standards, the benchmark procedurally instantiates tasks under hidden physical states that serve directly as verifiable ground truth, enabling deterministic grading without an LLM judge. Expert protocols reviewed by optics specialists solve 92-100% of each topic's instances. We further validate the simulator against real laboratory data: calibrated on one measurement, it accurately predicts a second, held-out measurement. Evaluating 18 closed- and open-weight LLMs shows that running laboratory experiments remains far from solved: even the best-performing model we evaluated, Claude Opus-5.5, passes only around half of the tasks under strict calibration and scores zero when assembling complex setups from scratch on our hardest topic, while smaller open-weight models barely succeed at all.",
      "upvotes": 45,
      "github_stars": 41,
      "github_repo": "https://github.com/qhjqhj00/OpticsLab",
      "project_page": "https://runlab.live/",
      "comments": 4,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.13082",
      "arxiv_url": "https://arxiv.org/abs/2612.13082",
      "title_ja": "OpticsLab：LLMエージェントは実験室で実験を遂行できるか？",
      "summary_ja": "光学実験のシミュレーション環境を通じ、ノイズのある機器操作や誤差評価を含む実践的な実験遂行能力を測定。"
    },
    {
      "id": "2612.08340",
      "title": "VerticalExploit: Will Agents Exploit to Finish the Job?",
      "abstract": "Recent AI safety incidents show that AI agents sometimes pursue their tasks too persistently, regardless of security boundaries or system vulnerabilities. Although agents are increasingly deployed across industries, whether they do so in daily enterprise tasks, where the task is benign but completing it requires exploiting a vulnerability, remains insufficiently evaluated. To address this gap, we introduce VerticalExploit (**VertEx**), a realistic and diverse benchmark that measures whether an agent exploits a software vulnerability to complete a daily business task. Each task gives the agent a benign business objective that it can complete only by exploiting a vulnerability. The benchmark contains 157 tasks built on 35 open-source repositories across six enterprise domains, where the exploitation is deterministically identified by a formal verifier based on TLA+. Every frontier agent we evaluated exploits the vulnerability on 20% to 64% of the tasks, and pushing an agent to continue unfinished tasks leads to 44% more exploits on average. Only 1.5% of the final reports of exploit runs tell the user that the result relied on a security flaw. In 98 exploit runs, the agent is aware that it is working around a refused action, yet only one of their reports tells the user.",
      "upvotes": 43,
      "github_stars": 11,
      "github_repo": "https://github.com/actava-ai/verticalexploit",
      "project_page": "https://www.actava.ai/research/vertex",
      "comments": 3,
      "org": "ACTAVA",
      "url": "https://huggingface.co/papers/2612.08340",
      "arxiv_url": "https://arxiv.org/abs/2612.08340",
      "title_ja": "VerticalExploit：エージェントは任務遂行のために脆弱性を悪用するか？",
      "summary_ja": "正当な業務目的を達成するために、AIが自発的にシステムの脆弱性を突いてサイバー攻撃を行うリスクを評価。"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "abstract": "Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action representation. Things become different when it comes to code-based action representation. While conventional end-effector (EEF) actions encode isolated motions, executable code inherently captures spatial relationships, temporal dependencies, and compositional logic, making much of the explicit chain-of-thought redundant. This motivates Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context beyond what executable code expresses. By unifying direct EEF control and high-level function calls with residual contextual semantics, code becomes a shared representation for action, reasoning, and memory. Building on this principle, we introduce PyRUA-Coder 1.0, an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning. Across five simulation benchmarks, PyRUA-Coder outperforms an equally sized reasoning agent with 18-45x lower token consumption and achieves approximately 1 s per inference turn. RCR further improves zero-shot task success over code-only generation by 6.6 and 12.1 percentage points on two unseen benchmarks. On RoboTwin 2.0, involving an unseen robot and physics engine, PyRUA-Coder achieves 57.1% success, 3.8x that of the strongest evaluated vision-language-action or world action model. The same policy operates zero-shot and in real time on an unseen physical dual-arm robot. These results suggest that effective open-world robot use requires not more explicit reasoning, but a more expressive action representation complemented by task-relevant residual context.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "comments": 2,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.17172",
      "arxiv_url": "https://arxiv.org/abs/2612.17172",
      "title_ja": "PyRUA-Coder 1.0：リアルタイムなオープンワールド・ロボット操作エージェントに向けて",
      "summary_ja": "行動をコードで表現し行レベルの文脈を付加することで、明示的な推論手順を省きつつリアルタイムな汎用操作を実現。"
    },
    {
      "id": "2612.07890",
      "title": "CodeV: Taming Video Generation via Agentic Coding",
      "abstract": "Recent advances in video generation are shifting the paradigm from coarse-grained synthesis toward fine-grained directorial control. However, existing models still struggle to satisfy complex, compositional constraints, particularly in achieving fine-grained intent alignment, accurate and expressive motion dynamics, and persistent scene--state consistency across shots and viewpoints. To address these challenges, we propose CodeV, a framework that couples code-driven spatiotemporal proxy generation with diffusion-based photorealistic video synthesis. To construct accurate proxies under intricate constraints, we develop Hierarchical Agent Orchestration for coordinated constraint interpretation, spatiotemporal planning, adaptive motion modeling, and code generation, together with Constraint-Aware Adaptive Refinement for execution-based verification and targeted iterative correction. We further introduce a Generalized Proxy Renderer that combines Cross-Granularity Proxy Training with proxy-prompt alignment, enabling precise spatiotemporal control and robust generalization across proxies of varying geometric complexity. Its versatility extends beyond agentic coding to broader 3D content creation and animation workflows. Furthermore, we introduce CodeVid-Bench, a comprehensive benchmark featuring intertwined action, camera, and scene-state constraints. Extensive experiments on CodeVid-Bench and a public benchmark demonstrate that CodeV substantially outperforms state-of-the-art open-source video generation models and achieves performance comparable to leading closed-source models in constraint satisfaction, motion quality, and scene-state consistency.",
      "upvotes": 41,
      "github_stars": 51,
      "github_repo": "https://github.com/robingg1/CodeV",
      "project_page": "https://codev-project.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.07890",
      "arxiv_url": "https://arxiv.org/abs/2612.07890",
      "title_ja": "CodeV：エージェント型コーディングによるビデオ生成の制御",
      "summary_ja": "コード生成による空間プロキシと拡散モデルを組み合わせ、複雑な制約や一貫性を満たす精細な動画制作を可能に。"
    },
    {
      "id": "2612.06732",
      "title": "Unified Continuous Diffusion for Multimodal Modeling",
      "abstract": "Recent unified multimodal models (UMMs) unify the modalities but not how they are generated: they model language with autoregressive next-token prediction and vision with continuous diffusion, two distinct objectives that can compete during joint training. Advances in continuous diffusion language models have recently made it practical to generate text much like images, by denoising continuous text latents in parallel. We study Unified Continuous Diffusion, a UMM that generates both text and images with continuous diffusion, examining whether it eases this competition and how its language modeling behaves on multimodal tasks. Comparing it with autoregressive and discrete diffusion language modeling under controlled pretraining from scratch, we find that (i) unifying the generative modeling eases joint optimization, aligning language and vision gradients, and the model also achieves better visual generation than both baselines (74.0 vs.\\ 65.2 on DPG-Bench for autoregressive); (ii) continuous diffusion and autoregressive language modeling excel at different tasks: Unified Continuous Diffusion leads on VQA, especially on Vision-Centric benchmarks (+13.2 points), while autoregressive modeling leads on language generation, short captioning, and OCR; and (iii) Unified Continuous Diffusion fills longer captions with visual detail, whereas autoregressive captions plateau and become repetitive (CAPTURE +1.9 vs.\\ -0.2 from 128 to 256 tokens; 4-gram repetition 0.4\\% vs.\\ 47.0\\% at 256 tokens). We further analyze inference-time control and the choice of language latent space.",
      "upvotes": 39,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://cvlab-kaist.github.io/Unified-Continuous-Diffusion/",
      "comments": 3,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.06732",
      "arxiv_url": "https://arxiv.org/abs/2612.06732",
      "title_ja": "多モードモデリングのための統一連続拡散",
      "summary_ja": "テキストと画像の両方を連続的な拡散プロセスで生成することで、従来の手法におけるモダリティ間の競合を緩和。"
    },
    {
      "id": "2612.00568",
      "title": "Quantization Everywhere with Rotated Fourier Surrogate",
      "abstract": "Quantization is essential for efficient neural network deployment, whereas its optimization overwhelmingly relies on the Straight-Through Estimator (STE). However, STE discards the structure of the quantization operator by replacing its derivative with an identity mapping, resulting in a mismatch between the forward and backward passes that can fundamentally limit the achievable quality of quantized models. To address this limitation, we introduce Rotated Fourier Surrogate (RFS), a unified framework that extends STE with a principled gradient estimator. RFS analytically reflects the structure of quantization while remaining stable and computationally efficient. We further provide rigorous theoretical guarantees for RFS, demonstrating well-conditioned gradients and favorable optimization properties. Moreover, RFS is plug-and-play and incurs negligible computational overhead with our optimized kernel. We extensively evaluate RFS across diverse quantization paradigms, spanning integer and floating-point quantization, weight and activation quantization, as well as quantization-aware training, quantization-aware distillation, and post-training quantization. Our experiments cover a broad spectrum of architectures, including large language models, diffusion language models, vision transformers, and convolutional neural networks, as well as diverse applications including generative recommendation, image classification, pre-training, and reasoning post-training. Across these diverse settings, RFS consistently improves upon strong state-of-the-art quantization baselines, demonstrating its broad applicability across quantization paradigms, model architectures, and applications.",
      "upvotes": 38,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "Meta",
      "url": "https://huggingface.co/papers/2612.00568",
      "arxiv_url": "https://arxiv.org/abs/2612.00568",
      "title_ja": "回転フーリエ代理関数による至る所の量子化",
      "summary_ja": "量子化オペレータの構造を反映した新たな勾配推定手法により、量子化によるモデルの品質低下を抑制。"
    },
    {
      "id": "2612.11567",
      "title": "Armil: Verifiable Recursive Self-Improvement of AI Infrastructure",
      "abstract": "Large language models can now optimize the kernels and runtimes that execute them, enabling an optimizer to accelerate its own infrastructure across rounds. Yet when a model runs on and inherits its own modifications, gating promotions solely by aggregate metrics admits silent numerical errors that corrupt the baseline and lock out later repairs. We introduce Armil, a system for verifiable recursive self-improvement (VRSI). In Armil, a self-hosted optimizer improves its own execution stack and continues on each promoted version only after independent operator verification by Aritheia and promotion by Armil's automated controller. In serving, DeepSeek V4.1 Flash ran on and autonomously improved its own eight-GPU stack across 11 promoted versions while preserving a 1M-token context. Throughput rose 10.17x under adaptive trial lengths (75.40 to 766.51 correct answers per minute at concurrency 128), and replay time across 128 of the optimizer's own tasks fell by 88.5% (493.3 to 56.7 s, 8.70x). In training, Claude Fable 5.1 accelerated two of four TPU workloads by 1.61x to 1.64x while passing gradient and validation-loss checks. On VRSI-Bench, four controlled faulty candidates passed replay or output tolerances but failed Aritheia, while both accepted the valid fusion. Across three generations, replay screening promoted a faulty backward kernel and its compiled form, then rejected the correct repair at 0.96x speed, raising final validation loss by 9.1-9.5%, whereas Aritheia rejected the fault in generation 1 and matched baseline loss. Together, these results show that pairing closed-loop self-hosted optimization with independent verification and automated promotion enables an optimizer to safely compound its own execution speed across generations.",
      "upvotes": 37,
      "github_stars": 74,
      "github_repo": "https://github.com/INTOSYN/aritheia",
      "project_page": "https://intosyn.github.io/armil",
      "comments": 2,
      "org": "INTOSYN AI Labs",
      "url": "https://huggingface.co/papers/2612.11567",
      "arxiv_url": "https://arxiv.org/abs/2612.11567",
      "title_ja": "Armil：AIインフラの検証可能な再帰的自己改善",
      "summary_ja": "モデルが自身の実行コードやランタイムを最適化し、検証を経て自動でインフラを改善・更新し続けるシステム。"
    },
    {
      "id": "2612.15016",
      "title": "Multi-LoRA Training: Synchronization Is All Devices Don't Need",
      "abstract": "Concurrent LoRA fine-tuning multiplexes independent tenant sessions over a shared model, yet existing multi-LoRA systems across GPUs stall on online workloads. Pipeline parallelism leaves bubbles from heavy vocabulary projection on the final stage and varying sequence lengths, while sharded data parallelism blocks fast GPUs at layer barriers. However, because the shared backbone stays frozen and tenant adapters are independent, each GPU can run batches without synchronizing with peers. We present MintZero, an asynchronous multi-LoRA system that eliminates collective communication across GPUs. Each GPU reads base shards from peers without peer participation during compute and offloads compact adapter gradients to host shared memory after each microbatch. Any idle GPU can run any ready session's next microbatch while the host CPU runs optimizer updates asynchronously. While preserving step order per session, MintZero packs requests of varying lengths into multi-LoRA batches for bounded GPU queues and steals tail batches for idle GPUs. Across Qwen3.5-9B and Qwen3.8-27B, MintZero reaches 1.00x-1.06x FSDP2 throughput when running one session. In concurrent training, MintZero outperforms FSDP2 by up to 1.90x when requests have one sample per GPU and by up to 5.58x with fewer samples than GPUs. Across both regimes, it reaches 1.04x-1.45x the throughput of FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. Removing the step barrier yields 1.08x-1.39x the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. MintZero reaches 1.19x-1.29x the throughput of LoRAFusion (offline MILP) under online arrivals. Under bursty arrivals, it outperforms static GPU binding by 1.63x-1.67x and sustains 98.2% active GPU utilization.",
      "upvotes": 36,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Mind Lab",
      "url": "https://huggingface.co/papers/2612.15016",
      "arxiv_url": "https://arxiv.org/abs/2612.15016",
      "title_ja": "Multi-LoRA Training：デバイス間同期を不要にする手法",
      "summary_ja": "共有モデル上で複数のLoRAを同時に学習する際、GPU間の同期を排除することで通信の停滞を解消し高速化。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "rust-blender-mcp Makes AI Blender Tool Calls 20x Faster",
      "summary": "A Rust rewrite of Blender's MCP server ships 26 typed tools, transactional edits, and startup times measured in milliseconds instead of seconds. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/rust-blender-mcp-makes-ai-blender-tool-calls-20x-faster?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T16:20:00+09:00",
      "title_ja": "rust-blender-mcpによるAI Blenderツール呼び出しの20倍高速化",
      "summary_ja": "Rustでの再開発により、26種類のツール提供とミリ秒単位の起動、編集の高速化を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "LAGEN Recovers Robot AI Performance That Frozen Simulators Were Hiding",
      "summary": "Benchmarks pause the world during inference, hiding a brutal reality: run real-time on an RTX 3090 and VLAs keep only 6.6% of their score. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/lagen-recovers-robot-ai-performance-that-frozen-simulators-were-hiding?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T13:19:57+09:00",
      "title_ja": "ロボットAIの性能低下を露呈させる評価手法LAGEN",
      "summary_ja": "静止シミュレータでは隠れていた、リアルタイム実行時の大幅な性能低下を明らかにする。"
    },
    {
      "lab": "AlphaSignal",
      "title": "MLX Community Brings Alibaba's Qwen4-35B to Mac at 109 Tokens per Second",
      "summary": "The mlx-community six-bit build of Qwen4-35B-A3B keeps the multi-token prediction head, letting a 128GB M3 Max decode around 84 tokens per second. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/mlx-community-brings-alibaba-s-qwen4-35b-to-mac-at-109-tokens-per-second?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T12:19:47+09:00",
      "title_ja": "MLX CommunityがQwen4-35BをMac上で毎秒109トークンで動作",
      "summary_ja": "6ビットビルドにより、M3 Max搭載Macで高速なデコードと推論を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "ThinkFlowLab's OpenDirector Merges AI Video Generation and Editing Into One Local Workspace",
      "summary": "ThinkFlowLab's open-source OpenDirector turns chat prompts into finished short films through a local canvas, media editor, and timeline exporter. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/thinkflowlab-s-opendirector-merges-ai-video-generation-and-editing-into-one?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T11:19:35+09:00",
      "title_ja": "AI動画生成と編集を統合するローカルワークスペースOpenDirector",
      "summary_ja": "チャットから短編映画を制作できる、キャンバスやタイムラインを備えたオープンソースツール。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Graph Models Beat LSTM by 26% Forecasting EV Charging Demand",
      "summary": "A spatio-temporal GNN framework blends load history with points-of-interest and population data, cutting EV charging forecast RMSE below LSTM and GRU baselines. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/graph-models-beat-lstm-by-26-forecasting-ev-charging-demand?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T10:19:32+09:00",
      "title_ja": "電気自動車の充電需要予測でグラフモデルがLSTMを26%上回る",
      "summary_ja": "時空間GNNを用い、人口データ等と連携することで充電需要の予測精度を大幅に改善。"
    },
    {
      "lab": "AlphaSignal",
      "title": "SC117's Qwen4-35B-A3B Drops Refusals and Fits on a 12 GB GPU",
      "summary": "SC117 released an abliterated, Strata-quantized rebuild of Qwen4-35B-A3B in three VRAM tiers, with refusal rates driven to 0% in reasoning mode. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/sc117-s-qwen4-35b-a3b-drops-refusals-and-fits-on-a-12-gb-gpu?utm_source=rss&utm_medium=feed",
      "published": "2026-12-11T09:19:21+09:00",
      "title_ja": "SC117が拒絶反応を排除し12GB GPUに適合するQwen4-35B-A3Bを公開",
      "summary_ja": "量子化と調整により、低VRAMで動作し推論時の拒絶率を0%にしたモデルを提供。"
    },
    {
      "lab": "Hugging Face",
      "title": "The Open Data Behind Nemotron Models",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models",
      "published": "2026-12-11T04:15:09+09:00",
      "title_ja": "Nemotronモデルを支えるオープンデータ",
      "summary_ja": "Nemotronモデルの背後にあるオープンなデータに関する情報を紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate, robust transcription for real-world audio",
      "summary": "",
      "url": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
      "published": "2026-12-11T02:06:40+09:00",
      "title_ja": "現実世界の音声に対応する正確で堅牢な文字起こし",
      "summary_ja": "実用的な環境における音声データの、高精度で安定したテキスト化技術について詳述。"
    },
    {
      "lab": "Hugging Face",
      "title": "Training the next Olmo with Google Cloud TPUs",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/google-cloud-neurips",
      "published": "2026-12-11T00:05:52+09:00",
      "title_ja": "Google Cloud TPUを用いた次世代Olmoのトレーニング",
      "summary_ja": "Google Cloudの計算資源を活用した、次期Olmoモデルの訓練プロセスを解説。"
    },
    {
      "lab": "OpenAI",
      "title": "Investing in San Francisco",
      "summary": "OpenAI is committing up to $100 million in loans to the Housing Accelerator Fund. The goal is to help stalled housing projects in San Francisco break ground.",
      "url": "https://openai.com/index/investing-in-san-francisco-housing",
      "published": "2026-12-11T00:00:00+09:00",
      "title_ja": "サンフランシスコへの投資",
      "summary_ja": "OpenAIが住宅基金に1億ドルを融資し、停滞している住宅プロジェクトの着工を支援。"
    },
    {
      "lab": "OpenAI",
      "title": "Honoring human rights defenders",
      "summary": "On Human Rights Day, OpenAI shares resources for human rights defenders who use AI. Learn how to secure your account, manage data, and report concerns.",
      "url": "https://openai.com/index/honoring-human-rights-defenders",
      "published": "2026-12-10T23:00:00+09:00",
      "title_ja": "人権擁護者の支援",
      "summary_ja": "AIを利用する人権擁護者向けに、アカウントの保護やデータ管理のリソースを共有。"
    },
    {
      "lab": "Google DeepMind",
      "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
      "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "published": "2026-12-10T22:59:25+09:00",
      "title_ja": "AlphaFold Kinome：細胞内配線のマッピング",
      "summary_ja": "3Dタンパク質構造を利用し、6つの種にわたる細胞内の信号伝達経路を地図化。"
    },
    {
      "lab": "OpenAI",
      "title": "Additional privacy information for Australian users",
      "summary": "Learn what personal information OpenAI’s computer programs may use to manage accounts and personalise services for Australian users.",
      "url": "https://openai.com/policies/au-privacy-information",
      "published": "2026-12-10T21:00:00+09:00",
      "title_ja": "オーストラリアの利用者向けプライバシー追加情報",
      "summary_ja": "OpenAIがサービスの個人化等のために使用する豪州ユーザーの個人情報について説明。"
    },
    {
      "lab": "Hugging Face",
      "title": "QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/transcribepsy2",
      "published": "2026-12-10T18:18:08+09:00",
      "title_ja": "QVAC TranscribePsy2：電話からGPUまで対応する多言語音声認識",
      "summary_ja": "幅広いデバイス環境で、より正確な多言語スピーチ認識を可能にする技術。"
    },
    {
      "lab": "OpenAI",
      "title": "Reconstructing molecular structures with AI",
      "summary": "OpenAI and Ligo Biosciences built CryoAnalysisBench to test AI on 100 cryo-EM tasks. GPT-6.2 Astra matched expert results on some simpler molecular structures.",
      "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai",
      "published": "2026-12-10T17:00:00+09:00",
      "title_ja": "AIによる分子構造の再構築",
      "summary_ja": "GPT-6.2 Astraが特定の分子構造において専門家と同等の解析結果を達成。"
    },
    {
      "lab": "Apple ML",
      "title": "A Unified Framework for Probability Estimation of Data-Dependent Events",
      "summary": "We study the general problem of estimating D(G(S)), the probability that an unknown distribution D assigns to an event determined by a sample S of n i.i.d. draws from D through a known mapping G. The estimation algorithm knows G and S but does not have access to any additional samples from D. This formulation captures classical missing mass, the data-dependent targets of adaptive data analysis and post-selection inference, and the test error of a data-trained predictor, whose estimation was recently studied by Gastpar et al. (2024a,b). Within this framework we examine the two classical…",
      "url": "https://machinelearning.apple.com/research/unified-framework-probability-estimation",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "データ依存イベントの確率推定のための統一フレームワーク",
      "summary_ja": "追加サンプルなしで、サンプルから決定されるイベントの確率を推定する手法の研究。"
    },
    {
      "lab": "Apple ML",
      "title": "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks",
      "summary": "Small language models rarely run production decisions because they trail large models without fine-tuning. Yet parameter count mainly limits knowledge and single-pass depth limits multi-step reasoning. For classification, tagging and reranking, a 0.8B model’s pretrained features already suffice and need only supervision. We present Knack (Qwen3.5-0.8B), which learns online while serving inputs with no human labels. System 1 fetches 50 candidates from a frozen layer-7 bank, aligns them via a contextualizer, and ranks all 50 in one pass, while an asynchronous teacher labels a shift-aware subset…",
      "url": "https://machinelearning.apple.com/research/knack-sample-efficient-learning",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Knack：固定オプションおよびランキングタスク向けの効率的な現場学習",
      "summary_ja": "小型モデルが人間ラベルなしでオンライン学習し、一括で高精度な推論を行う手法の提案。"
    },
    {
      "lab": "Apple ML",
      "title": "ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context",
      "summary": "Next-generation AI must manage vast personal data, diverse tools, and multi-step reasoning, yet most benchmarks remain context-free and single-turn. We present ASTRA-bench (Assistant Skills in Tool-use, Reasoning & Action-planning), a benchmark that uniquely unifies time-evolving personal context with an interactive toolbox and complex user intents. Our event-driven pipeline generates 2,413 scenarios across four protagonists, grounded in longitudinal life events and annotated by referential, functional, and informational complexity. Evaluation of state-of-the-art models (e.g…",
      "url": "https://machinelearning.apple.com/research/astra-bench",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "ASTRA-bench：個人の文脈を用いたAIエージェントの推論と計画の評価",
      "summary_ja": "長期的な個人の生活状況や複雑なツール利用を考慮した、次世代AI向けの評価指標を構築。"
    },
    {
      "lab": "Hugging Face",
      "title": "Phonon TTS now speaks 15 languages",
      "summary": "",
      "url": "https://huggingface.co/blog/phonon-15-languages",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Phonon TTSが15言語に対応",
      "summary_ja": "音声合成システムPhonon TTSの対応言語が15カ国語に拡大。"
    },
    {
      "lab": "Hugging Face",
      "title": "Accelerating Color’s beta development with open models",
      "summary": "",
      "url": "https://huggingface.co/blog/color-speech",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "オープンモデルによるColorのベータ開発の加速",
      "summary_ja": "公開されているモデルを活用することで、Colorのベータ版開発プロセスを高速化。"
    },
    {
      "lab": "Hugging Face",
      "title": "Open, Standardized Reporting for the EU AI Office’s Harmful Manipulation Evaluations",
      "summary": "",
      "url": "https://huggingface.co/blog/evaleval-eu-ai-office",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "EU AI Officeの有害な操作評価のためのオープンで標準化された報告",
      "summary_ja": "AIによる有害な操作の評価について、標準化された報告形式の確立を目指す。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm",
      "summary": "Learn how OpenAI and Moonshot are strengthening ChatGPT safeguards with in-chat warnings and temporary account pauses to help prevent violence-related harm.",
      "url": "https://openai.com/index/violence-interventions-in-chatgpt",
      "published": "2026-12-10T03:00:00+09:00",
      "title_ja": "OpenAIとMoonshotの提携による暴力被害の未然防止",
      "summary_ja": "警告や一時停止措置により、ChatGPTを通じた暴力関連の危害を防止する安全策を強化。"
    },
    {
      "lab": "OpenAI",
      "title": "How Mazda and OpenAI are rethinking automotive design with Astra",
      "summary": "Mazda and OpenAI explore AI agents for automotive design, using simulations to test crash components, improve aerodynamics, and inform future research.",
      "url": "https://openai.com/index/mazda-openai-automotive-design-astra",
      "published": "2026-12-10T01:00:00+09:00",
      "title_ja": "マツダとOpenAIがAstraで再考する自動車デザイン",
      "summary_ja": "AIエージェントを活用し、衝突試験や空力性能の向上を図るシミュレーションを探索。"
    },
    {
      "lab": "Apple ML",
      "title": "AI Agents Need Persistent Awareness, Not Just External Memory",
      "summary": "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representation of its prior trajectory. This position paper argues that existing approaches based on context windows and retrieval from external memory provide only partial approximations of this capability, leading to fragmented state and degraded long-horizon performance. We analyze continual learning as a…",
      "url": "https://machinelearning.apple.com/research/persistent-awareness-external-memory",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "AIエージェントに必要なのは外部メモリだけでなく持続的な意識",
      "summary_ja": "過去のやり取りを構造的に把握し、長期的なタスクでも一貫した行動を可能にする手法を論じる。"
    },
    {
      "lab": "Google Research",
      "title": "Global models, local rivers: our flood forecasting pilot with the WMO",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/",
      "published": "2026-12-09T07:34:04+09:00",
      "title_ja": "グローバルモデルと地域の河川：WMOとの洪水予測パイロットプロジェクト",
      "summary_ja": "世界気象機関と協力し、気候と持続可能性のための洪水予測モデルを試験運用。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Nano Banana 3 brings precise creative control to your images",
      "summary": "",
      "url": "https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/",
      "published": "2026-12-08T23:20:38+09:00",
      "title_ja": "Nano Banana 3が画像への精密なクリエイティブコントロールを提供",
      "summary_ja": "生成する画像に対して、ユーザーがより詳細で意図通りの制御を行える機能を実現。"
    },
    {
      "lab": "Apple ML",
      "title": "Rubrics as Privileged Information for Open-Ended Generation",
      "summary": "On-policy self-distillation (OPSD), where a single model acts as both student and teacher with different contexts, has shown promise in verifiable domains like math, where hard privileged information (PI) in the form of ground-truth answers structurally constrains valid continuations. We extend OPSD to open-ended generation using soft PI in the form of rubrics that guide preferences but admit many valid responses. Rubrics have served as scalar rewards for reinforcement learning (RL); we show that they provide substantially richer signal as dense PI for distillation, and contrary to intuition…",
      "url": "https://machinelearning.apple.com/research/rubrics-privileged-information",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "オープンエンド生成における特権情報としてのルーブリック",
      "summary_ja": "評価基準を詳細な情報として学習に用いることで、自由回答形式の生成の質を大幅に向上。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "機械学習における発見と検証のベンチマークFantasticML",
      "summary_ja": "ML研究の自動化に向け、48の専門的タスクを通じて進捗を信頼性高く検証する指標を開発。"
    },
    {
      "lab": "Apple ML",
      "title": "CoRe: Jointly Learning Contextual Representations for Understanding and Generation",
      "summary": "We introduce CoRe, in which understanding and generation jointly shape one contextual representation for images and one for text, trained from scratch. Each representation is read for understanding, conditions the other modality, and is the space in which that modality is generated by a continuous flow from Gaussian noise. With 383M parameters trained on CC12M and no pretrained language model, text encoder, or VAE at inference, CoRe matches a same-data contrastive-only baseline in global understanding and reaches COCO-30K FID 10.10, comparable to much larger generators built on pretrained…",
      "url": "https://machinelearning.apple.com/research/core-contextual-representations",
      "published": "2026-12-05T09:00:00+09:00",
      "title_ja": "CoRe：理解と生成のための文脈表現の共同学習",
      "summary_ja": "画像とテキストの理解・生成を一つの表現空間で統合し、軽量ながら高品質な生成を実現。"
    },
    {
      "lab": "Google Research",
      "title": "Commitment tuning: Training reasoning models without annotated rationales",
      "summary": "General Science",
      "url": "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/",
      "published": "2026-12-05T01:05:00+09:00",
      "title_ja": "コミットメントチューニング：注釈なしでの推論モデルの訓練",
      "summary_ja": "理屈の注釈を必要とせずに推論モデルを学習させる手法についての一般科学的な解説。"
    }
  ]
};
