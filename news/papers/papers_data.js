window.papersData = {
  "updated_at": "2026-12-10 17:54 JST",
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
    },
    {
      "id": "2612.09873",
      "title": "FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition",
      "url": "https://arxiv.org/abs/2612.09873",
      "pdf": "https://arxiv.org/pdf/2612.09873",
      "authors": [
        "Yingyan Hou",
        "Yuhong Huang",
        "Zhenghao Lu",
        "Chao Ren",
        "Wanxuan Lu",
        "Yixiao Wang"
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
      "star_quote": "SPhy-DiT reduces FID by 56.85% on average relative to the second-best method.",
      "signals": [],
      "headline": "200万枚超の全方位SAR画像を生成したデータセット FAIR-SAR-2M",
      "what": "物理的制約を持つDiffusion Transformer（SPhy-DiT）を用い、実測データと物理条件を統合して全360度の観測角をカバーする合成開口レーダー（SAR）データセットです。",
      "enables": "生成データによる拡張で、物体検知のmAP@50を実測データのみの学習から約45.2%向上させ、FIDを56.85%改善しました。",
      "why_it_matters": "観測角度に強く依存しデータ収集が困難なSAR画像の課題を、物理整合性のある生成AIによって解決し、自動目標認識の精度を大幅に高めます。",
      "tags": [
        "コンピュータビジョン",
        "データセット",
        "拡散モデル"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10424",
      "title": "ParaOmniAgent: Towards Native Omnimodal Agent with Active Tool Use and Parallel Collaboration",
      "url": "https://arxiv.org/abs/2612.10424",
      "pdf": "https://arxiv.org/pdf/2612.10424",
      "authors": [
        "Keda Tao",
        "Yuxuan Wang",
        "Zhenghao Xing",
        "Minghao Han",
        "Wenjie Du",
        "Qize Yang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "Project Page: https://kd-tao.github.io/ParaOmniAgent/",
      "hf_upvotes": 15,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "ParaOmniAgent, a native omnimodal agent that synergizes active media exploration",
      "signals": [],
      "headline": "能動的な探索と並列サブエージェントを統合した動画理解エージェント ParaOmniAgent",
      "what": " reasoningの要求に応じてサンプリング密度や空間解像度を動的に調整する能動的探索と、サブエージェントへの並列タスク委譲を組み合わせたオムニモーダルエージェントです。",
      "enables": "従来のモデルと比較して、VQAタスクで8.3ポイント、音声映像QA（AVQA）で5.8ポイントの向上を、より少ないトークン数で達成しました。",
      "why_it_matters": "長時間の動画理解において課題となる、コンテキスト容量の制限と情報の密度（時間・空間）のトレードオフを、エージェントの能動性と並列処理で解決しています。",
      "tags": [
        "LLMエージェント",
        "ビデオ理解",
        "マルチモーダル"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10487",
      "title": "Where Should the Next Sample Go? A Marginal-Gain Policy for Budgeted Self-Consistency",
      "url": "https://arxiv.org/abs/2612.10487",
      "pdf": "https://arxiv.org/pdf/2612.10487",
      "authors": [
        "Siyang Wang",
        "Ziwei Wang",
        "Dongjin Wang",
        "Honggang Liu",
        "Ruixun Zhang"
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
      "star_quote": "the policy reaches matched accuracy with 29.8% fewer tokens than uniform sampling",
      "signals": [],
      "headline": "トークン予算を最適配分してLLMの推論精度を最大化する限界利得ポリシー",
      "what": "Self-consistencyを用いる際、どの質問に次のサンプルを割り当てるべきかを、過去の投票結果やサンプル数から期待される「正解への寄与（限界利得）」に基づき動的に決定する制御手法です。",
      "enables": "一様サンプリングと比較して、同じ精度を維持しながらトークン使用量を29.8%削減し、既存の適応的サンプリング手法よりも効率的に動作しました。",
      "why_it_matters": "計算リソースが限られた状況下で、難易度の高い質問に優先的にリソースを配分することで、システム全体の推論効率を最適化します。",
      "tags": [
        "LLM",
        "推論効率化",
        "自己整合性"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10559",
      "title": "LinearEWM: Linear-Time Action-Conditioned Embodied World Model as Robot Simulator",
      "url": "https://arxiv.org/abs/2612.10559",
      "pdf": "https://arxiv.org/pdf/2612.10559",
      "authors": [
        "Hongyu Yan",
        "Jiahang Cao",
        "Hang Lai",
        "Hangjun Ye",
        "Tao Kong",
        "Xinghang Li"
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
      "star_quote": "On the official TriWorldBench benchmark for video generation quality, LinearEWM achieves the state-of-the-art score.",
      "signals": [],
      "headline": "高速かつ高精度なロボットシミュレータとして機能する世界モデル LinearEWM",
      "what": "線形計算量のロボットアクションエンコーディング（URAE）と4ステップ蒸留を組み合わせ、3つの視点のカメラ映像を高速に生成するビデオ世界モデルです。",
      "enables": "生成されたビデオを用いたポリシー学習により、RoboTwinで26.5ポイント、LIBEROで8.7ポイントの成功率向上を達成し、実機データと同等の学習効果を示しました。",
      "why_it_matters": "物理シミュレータのSim-to-Realギャップを埋める、高速かつ現実味のある閉ループな「ビデオシミュレータ」として、ロボット学習を加速します。",
      "tags": [
        "世界モデル",
        "ロボティクス",
        "ビデオ生成"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.10948",
      "title": "Full-parameter Extraction of GPT-2",
      "url": "https://arxiv.org/abs/2612.10948",
      "pdf": "https://arxiv.org/pdf/2612.10948",
      "authors": [
        "Shi Tang",
        "Sunan Wang"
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
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "cap"
      ],
      "star_quote": "The extraction is functionally equivalent: it recovers all parameters of the model in canonical form",
      "signals": [],
      "headline": "GPT-2 smallの全パラメータをクエリのみで完全に抽出することに成功",
      "what": "モデルの埋め込み層後のベクトルを入力し、最終位置のlogit（float64）を受け取るという攻撃設定で、1億2400万個の全パラメータを特定の形式で復元する手法です。",
      "enables": "15時間の計算と7.5億回のクエリで、元のGPT-2と全テキストポジションにおいて同一のトークンを予測する、機能的に等価なモデルを抽出しました。",
      "why_it_matters": "クエリによるアクセスだけで、モデルの重みや構造を完全に盗み出すことが可能であることを実証し、モデルの秘匿性やセキュリティに対する警鐘を鳴らしています。",
      "tags": [
        "LLM",
        "セキュリティ",
        "モデル抽出"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11251",
      "title": "Cross-Token Linear Adapter Modules for Efficient Text-to-Image Finetuning of Diffusion Transformers",
      "url": "https://arxiv.org/abs/2612.11251",
      "pdf": "https://arxiv.org/pdf/2612.11251",
      "authors": [
        "Aryan Das",
        "Rini Smita Thakur",
        "Vinod K. Kurmi",
        "Vinay Kumar Verma"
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
      "star_quote": "CLAM at 12 sampling steps outperforms full finetuning at 20 steps in FID on all five datasets",
      "signals": [],
      "headline": "Diffusion Transformerの微調整を効率化し生成を40%高速化するCLAM",
      "what": "Linear Attentionの原理に基づきクロス・トークン・メモリを追加する軽量なアダプターモジュールと、層を跨いでノイズ推定を修正するProgressive Correction Guidance（PCG）からなる手法です。",
      "enables": "パラメータのわずか0.77%のみを更新することで、完全な微調整（Full finetuning）を超える精度を達成し、サンプリングステップ数を20から12へと40%削減しました。",
      "why_it_matters": "DiTの効率的なアダプテーション手法として、低リソースでの微調整と、推論時の高速化を同時に実現しています。",
      "tags": [
        "Diffusion",
        "Transformer",
        "転移学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11328",
      "title": "Chameleon: Compute in HE, Re-encode via MPC for Private Transformer Inference",
      "url": "https://arxiv.org/abs/2612.11328",
      "pdf": "https://arxiv.org/pdf/2612.11328",
      "authors": [
        "Caokai Liang",
        "Xinyuan Qian",
        "Xiangfu Song",
        "Hongwei Li",
        "Guowen Xu"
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
        "new"
      ],
      "star_quote": "evaluates all Transformer operators in HE while restricting MPC to secure re-encoding and refresh",
      "signals": [],
      "headline": "低遅延・高効率なプライバシー保護Transformer推論を実現する Chameleon",
      "what": "準同型暗号（HE）ですべての演算を行い、境界部分のみで秘密分散（MPC）による再符号化を行うことで、通信回数を劇的に削減したプライバシー保護推論フレームワークです。",
      "enables": "既存手法と比較して、BERT-baseモデルで通信ラウンド数を22.8〜32.6倍削減し、ネットワーク遅延が大きい環境下での推論時間を大幅に短縮しました。",
      "why_it_matters": "従来のHEとMPCを頻繁に行き来する手法のボトルネックであった通信遅延の問題を解決し、実用的なプライバシー保護推論を可能にします。",
      "tags": [
        "プライバシー保護",
        "準同型暗号",
        "LLM"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.11350",
      "title": "SWE-Fuzz: Coding Agents Are Autonomous Software Fuzzers",
      "url": "https://arxiv.org/abs/2612.11350",
      "pdf": "https://arxiv.org/pdf/2612.11350",
      "authors": [
        "Doha Nam",
        "Yihan Yang",
        "Chenyuan Yang",
        "Lingming Zhang",
        "Yiling Lou"
      ],
      "categories": [
        "cs.SE",
        "cs.AI",
        "cs.CR"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages, 9 figures, 7 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "SWE-Fuzz substantially outperforms developer tests and all studied fuzzing techniques",
      "signals": [],
      "headline": "コーディングエージェントを自律的なソフトウェアファザーとして活用する SWE-Fuzz",
      "what": "既存のコーディングエージェント（Claude Code等）にカバレッジフィードバックを与え、プログラムの未探索領域を自律的に探索させる、 coverage-guidedなファジング手法です。",
      "enables": "LLVMやGCCなどの大規模システムにおいて、人間が長年作成してきたテストを38.5%上回るブランチカバー率を達成し、339個の未知のバグを発見しました。",
      "why_it_matters": "特殊なファジングツールを介さず、汎用的なコーディングエージェントが自律的に高度な脆弱性診断を行える可能性を示しました。",
      "tags": [
        "ソフトウェア工学",
        "LLMエージェント",
        "セキュリティ"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08096",
      "title": "Wireless Reservoir Computing: The Multipath Channel as a Physical Reservoir Programmed by Channel State Information",
      "url": "https://arxiv.org/abs/2612.08096",
      "pdf": "https://arxiv.org/pdf/2612.08096",
      "authors": [
        "Ritabrata Maiti"
      ],
      "categories": [
        "stat.ML",
        "cs.LG",
        "eess.SP"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "32 pages, 11 figures, 6 tables; includes supplementary material",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "new"
      ],
      "star_quote": "We instead use the unmodified multipath channel as the reservoir of a reservoir computer",
      "signals": [],
      "headline": "無線マルチパスチャネルを物理的なリザーバとして演算に利用する手法",
      "what": "空間の電波伝搬路そのものをリザーバ計算のニューラルネットワークとして扱い、チャネル状態情報（CSI）を用いて読み出し層を構成する通信・演算融合技術です。",
      "enables": "特別な受信回路なしで、移動により変化する環境下でも95.0%〜99%という高い精度での振動監視などのエッジ推論を実現しました。",
      "why_it_matters": "電波が伝わる物理過程そのものを計算に利用することで、デジタル転送や計算エネルギーを削減し、エッジデバイスの効率を極限まで高める可能性を提示しています。",
      "tags": [
        "無線通信",
        "リザーバ計算",
        "エッジコンピューティング"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08125",
      "title": "You Only Look Focused: Detector-Guided Region Allocation and Geometry-Driven Global Suppression",
      "url": "https://arxiv.org/abs/2612.08125",
      "pdf": "https://arxiv.org/pdf/2612.08125",
      "authors": [
        "Priyangshu Mukherjee",
        "Rao Kumar Shrinidhi Reddy",
        "Ankitha Hathwar T N",
        "S. H. Shabbeer Basha"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "37 pages, 6 figures, 10 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "YOLF outperforms SAHI-NMS by +2.7 to +5.1 AP and SCAHI by +2.3 to +5.2 AP",
      "signals": [],
      "headline": "高解像度画像内の微小・巨大物体を正確に検知する学習不要フレームワーク YOLF",
      "what": "グローバルな全体把握と境界シフト、不確実性に基づくズームを調整し、幾何学的な抑制（GNMS）により重複や断片化を排除する、既存の検出器に付加可能な推論手法です。",
      "enables": "ドメイン学習済みの航空写真検出において、既存手法のSAHI-NMSを最大12ポイント上回る精度を、約2倍高速な処理で実現しました。",
      "why_it_matters": "モデルの再学習やアーキテクチャ変更なしで、タイリングに伴う物体の断片化や背景への計算浪費を解決し、実用的な高解像度検知を可能にします。",
      "tags": [
        "コンピュータビジョン",
        "物体検知",
        "推論最適化"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08153",
      "title": "SwiftEvGS: Efficient Event-Based Pose-Free Gaussian Splatting",
      "url": "https://arxiv.org/abs/2612.08153",
      "pdf": "https://arxiv.org/pdf/2612.08153",
      "authors": [
        "Xin Dong",
        "Wenhao Xu",
        "Yiqing Huang",
        "Shankai Chen",
        "Zixiao Jin",
        "Siyu Zhu"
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
      "star_quote": "reduces average training time and average model size by factors of 37 and 4",
      "signals": [],
      "headline": "イベントカメラを用いた高速・省メモリな3Dガウススプラッティング SwiftEvGS",
      "what": "イベントデータから直接3D点とカメラ姿勢を予測する初期化手法と、エッジ情報を利用した適応的なプルーニング（枝刈り）を組み合わせたポーズフリーな3D再構成手法です。",
      "enables": "最強の既存手法と比較して、再構成精度を維持したまま、学習時間を37倍、モデルサイズを4倍削減することに成功しました。",
      "why_it_matters": "イベントカメラの特性を活かし、従来時間がかかっていた段階的な再構成プロセスを大幅に効率化し、現実的な時間での3D表現を可能にします。",
      "tags": [
        "コンピュータビジョン",
        "3DGS",
        "イベントカメラ"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08281",
      "title": "GuideDock: Geometry-Guided Diffusion for Rigid Protein-Protein Docking",
      "url": "https://arxiv.org/abs/2612.08281",
      "pdf": "https://arxiv.org/pdf/2612.08281",
      "authors": [
        "Patrick Soga",
        "Zhenyu Lei",
        "Yinhan He",
        "Camille Bilodeau",
        "Jundong Li"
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
        "sota"
      ],
      "star_quote": "improving mean DockQ by 30% and reducing mean complex RMSD by 15%",
      "signals": [],
      "headline": "幾何学的制約をDiffusionに組み込んだ高速・高精度なタンパク質ドッキング",
      "what": "Latent Flow Matchingで予測された距離マップを幾何学的制約としてDiffusionプロセスに注入し、タンパク質間の結合ポーズを生成するフレームワークです。",
      "enables": "AlphaFold-Multimerより最大300倍高速に動作しつつ、既存の深層学習ベースの手法と比較して平均距離誤差（RMSD）を15%削減しました。",
      "why_it_matters": "物理的な界面の幾何学情報を明示的に考慮することで、従来のニューラルドッキング手法の課題であった不確実なサンプリングを改善しています。",
      "tags": [
        "バイオインフォマティクス",
        "Diffusion",
        "タンパク質構造予測"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08313",
      "title": "Ensemble-IF: Ensemble-IF: Towards Protein Design for Target Conformational Populations",
      "url": "https://arxiv.org/abs/2612.08313",
      "pdf": "https://arxiv.org/pdf/2612.08313",
      "authors": [
        "Patrick Soga",
        "Camille L. Bilodeau",
        "Jundong Li"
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
        "cap"
      ],
      "star_quote": "designing protein sequences that exhibit target equilibrium populations",
      "signals": [],
      "headline": "特定の構造アンサンブル比率を実現するタンパク質配列設計 Ensemble-IF",
      "what": "Inverse Foldingモデルとアンサンブル生成モデルを組み合わせ、アミノ酸の変異が複数の構造状態の平衡分布（ポピュレーション）をどう変化させるかをスコアリングする設計手法です。",
      "enables": "分子動態シミュレーションにおいて、目標とする構造分布からの誤差を既存手法比で90%以上削減することに成功しました。",
      "why_it_matters": "単一の静的な構造だけでなく、タンパク質の動的な挙動（状態の比率）を制御した設計が可能になり、創薬研究等への応用が期待されます。",
      "tags": [
        "バイオインフォマティクス",
        "タンパク質設計",
        "機械学習"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    },
    {
      "id": "2612.08478",
      "title": "SimpleFold2: Efficient Biomolecular Co-folding with Transformers",
      "url": "https://arxiv.org/abs/2612.08478",
      "pdf": "https://arxiv.org/pdf/2612.08478",
      "authors": [
        "Yuyang Wang",
        "Rohit Dilip",
        "Joshua M. Susskind",
        "Miguel Angel Bautista"
      ],
      "categories": [
        "cs.LG"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "25 pages, 15 figures, 8 tables",
      "hf_upvotes": null,
      "star_votes": 1,
      "star_level": 1,
      "star_codes": [
        "sota"
      ],
      "star_quote": "requires 0.3x the memory of AlphaFold-style models, runs 10x faster",
      "signals": [],
      "headline": "汎用Transformerのみで超高速・省メモリなタンパク質複合体構造予測 SimpleFold2",
      "what": "AlphaFoldのような専用の三角更新等の構造を排除し、事前学習済みのタンパク質言語モデルと純粋なTransformerブロックによるFlow Matchingを用いた構造生成モデルです。",
      "enables": "1,700アミノ酸の複合体においてAlphaFold系モデルより10倍速く、メモリ消費を0.3倍に抑え、4,960トークンの巨大複合体を単一のH100で予測可能です。",
      "why_it_matters": "ドメイン特化な設計を汎用アーキテクチャに置き換えることで、最新のハードウェアでの計算効率とテスト時スケーリングを大幅に向上させました。",
      "tags": [
        "バイオインフォマティクス",
        "Transformer",
        "構造予測"
      ],
      "fetched_at": "2026-12-09T13:52:03.615697+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.05429",
      "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
      "abstract": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face (https://huggingface.co/GensPI/Vidu-S3) and the code on GitHub (https://github.com/shengshu-ai/Vidu-S3).",
      "upvotes": 217,
      "github_stars": 1135,
      "github_repo": "https://github.com/shengshu-ai/Vidu-S3",
      "project_page": "https://github.com/shengshu-ai/Vidu-S3",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.05429",
      "arxiv_url": "https://arxiv.org/abs/2612.05429",
      "title_ja": "Vidu S3: リアルタイムの相互作用、編集、コード駆動型ゲーム",
      "summary_ja": "MoE基盤のモデルにより、1080p動画でのリアルタイムなキャラ対話や編集、ゲーム生成が可能。"
    },
    {
      "id": "2611.41659",
      "title": "Time to Ground: Can GUI Grounding Match Human Efficiency?",
      "abstract": "GUI tasks require repeated visual grounding, whose efficiency is key to completion time. Efficiency relative to humans matters for agents' practical value and adoption. High-performing agents often pursue accuracy through extended reasoning, zooming, and cropping at substantial latency costs, yet this trade-off lacks systematic human-referenced evaluation. We introduce ScreenSpot-Efficiency (SS-E), the most comprehensive GUI grounding efficiency benchmark to date. Its 9,160 tasks from real screen recordings span 36 scenario types across diverse devices, covering the vast majority of everyday work and life scenarios. These tasks cover routine grounding for fast localization in common operations and time-sensitive grounding for timely responses to interface changes and other participants' actions. We annotate every task in SS-E and 4 influential grounding benchmarks with human expert completion times. We propose Human-referenced Grounding Accuracy-Time Efficiency (H-GATE), a metric jointly evaluating accuracy and latency against per-task references. Our evaluation spans 5 benchmarks, 7 GPU types, 14 model families, 38 models, and 87 inference configurations. State-of-the-art agents approach human expert efficiency on simple tasks, yet all evaluated agents lag substantially behind on tasks involving small targets, complex interfaces, and stringent response-time requirements, as in SS-E. Extended reasoning and zooming generally reduce efficiency. Moderate reductions in visual-token budgets improve efficiency for some models. Some reduced budgets increase latency relative to the default setting, while aggressive reductions sharply lower grounding accuracy. The most efficient model varies across hardware, and mixture-of-experts models show strong efficiency potential. SS-E and H-GATE support human-referenced efficiency evaluation and guide the development of accurate, responsive GUI agents.",
      "upvotes": 217,
      "github_stars": 38,
      "github_repo": "https://github.com/DANG-ai/ScreenSpot-Efficiency-Code",
      "project_page": "https://dang-ai.github.io/ScreenSpot-Efficiency/",
      "comments": 10,
      "org": "OpenDataLab",
      "url": "https://huggingface.co/papers/2611.41659",
      "arxiv_url": "https://arxiv.org/abs/2611.41659",
      "title_ja": "Time to Ground: GUIグラウンディングは人間の効率に追いつけるか？",
      "summary_ja": "多様なデバイスの操作を含む新ベンチマークSS-Eにより、GUI操作の効率を人間と比較評価できる。"
    },
    {
      "id": "2612.05701",
      "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
      "abstract": "We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems acquire and retain capabilities. The levels range from programmed control to improvement of the learning process itself, with task breadth reported alongside learning autonomy. Operating experience can change policies, executable skills, or persistent memory. A retained skill can improve later behavior even when the underlying model weights stay fixed. Our evaluation protocol measures gains on tasks held out from practice across operating periods, using a matched control with the updated weights, skills, or memory held fixed to estimate the effect of the update. A reporting template traces each retained update to its source and records the human effort involved in practice, resets, and approval. We audited public evidence for 24 selected systems. The reports document different parts of the learning cycle, from months of experience collection to skill gains within individual sessions. No system in the sample had public evidence that met the full criteria for sustained autonomous improvement, mainly because physical runs were short or lacked matched controls. The roadmap proposes experiments to compare learning in service with further offline training, test retention of earlier skills through self-initiated learning cycles, and assess revised learning procedures on fresh learners facing unfamiliar tasks. The comparisons account for computation, robot time, and human assistance.",
      "upvotes": 153,
      "github_stars": 17,
      "github_repo": "https://github.com/Roban-AI/levels-of-embodied-intelligence",
      "project_page": "https://roban-ai.github.io/blog/levels-of-embodied-intelligence/",
      "comments": 5,
      "org": "Roban",
      "url": "https://huggingface.co/papers/2612.05701",
      "arxiv_url": "https://arxiv.org/abs/2612.05701",
      "title_ja": "身体知能のレベル：自己進化するロボットへのビジョンとロードマップ",
      "summary_ja": "展開後のロボットがスキルやメモリを保持・更新して自己改善する過程を6段階で定義する枠組みを提案。"
    },
    {
      "id": "2612.03907",
      "title": "Recurloop Transformer: Superposition Across Depth and Tokens",
      "abstract": "Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficiency can be pushed at fixed parameter count, in both finite-data and fresh-data regimes. A natural route is superposition, reusing shared weights for multiple computation steps along the two orthogonal dimensions of autoregressive modeling. Vertical depth loops iterate shared layers within each token, while horizontal cross-token loops pass each position's final state to the next token. Unifying both promises compounding gains, yet naive single-stream composition creates a representational conflict between token identity and carried history, trailing a plain Looped baseline at matched compute. Guided by ablations and mechanistic analysis, we introduce the Recurloop Transformer, combining gated RMS-rescaled feedback, asymmetric two-stream multiplexing, and a periodic multi-pass schedule, where preserving an unperturbed token pathway enables cleaner information fusion between current tokens and carried history. Across 113M-1.3B parameters, Recurloop outperforms standard and looped baselines at every scale under matched tokens and FLOPs, delivering up to 2.39x FLOP efficiency (2.0x without data repetition), higher effective dense capacity, and 1.64x-1.85x H100 wall-clock training speedups. At 1.3B, Recurloop also achieves substantially stronger entity tracking and scratchpad-free code execution while surpassing Qwen3.5-2B-Base on the ten-task mean and all four math and coding benchmarks. Full-prefix decoding with Parallel KV caching aligns inference with training, adding +7.6 points at 1.3B while retaining 87%-93% of single-pass decode speed. We release all models, data, and code.",
      "upvotes": 134,
      "github_stars": 102,
      "github_repo": "https://github.com/zgcagi/Recurloop",
      "project_page": "",
      "comments": 2,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.03907",
      "arxiv_url": "https://arxiv.org/abs/2612.03907",
      "title_ja": "Recurloop Transformer: 深さとトークンにわたる重ね合わせ",
      "summary_ja": "深さ方向とトークン方向の両方で重みを共有・再利用し、固定パラメータ数での学習効率を極限まで高める。"
    },
    {
      "id": "2612.05086",
      "title": "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky",
      "abstract": "Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a district is best seen from above; a tree falling onto a street, from the ground. A recent real-city world model, Seoul World Model (SWM1), renders long-range videos across Seoul from retrieved street-view images, but it leaves these decisions to user-specified text prompts and camera paths, and it observes the city only from street level. To mitigate these limitations, we present Seoul World Model 2 (SWM2), an agentic world simulator that makes these decisions from a natural-language query and observes the city from street level to aerial views. Its agentic workflow derives scenario constraints from terrain, building, and other geospatial records, and plans a camera route at the altitude the scenario calls for. It then edits the retrieved references into a simulation draft that shows the scenario's extent and progression while preserving the surrounding cityscape, and the world model synthesizes the dynamics between these states. To observe the city from above, we synthesize flight videos from sparse aerial panoramas. The world model is trained jointly on aerial and street-level videos, with camera motion normalized to a shared scale so that the same camera control applies at both altitudes. SWM2 reduces street-level FVD by 27.3% and aerial camera error by 65.9% relative to SWM1. It also achieves the best simulation performance among the evaluated video world models and video editing models.",
      "upvotes": 118,
      "github_stars": 145,
      "github_repo": "https://github.com/naver-ai/seoul-world-model-2",
      "project_page": "https://seoul-world-model-2.github.io/",
      "comments": 3,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.05086",
      "arxiv_url": "https://arxiv.org/abs/2612.05086",
      "title_ja": "Seoul World Model 2: 地上から空までを網羅する実都市のエージェント・シミュレーション",
      "summary_ja": "自然言語指示から適切な視点やカメラ位置を自律判断し、都市規模のシナリオを動画でシミュレートできる。"
    },
    {
      "id": "2612.11222",
      "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
      "abstract": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a static street-view image, so these models capture how a city looks but not how its traffic moves. We present Seoul Drive Model, a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling a city-scale traffic simulation with video generation. In a simulation built on lane-level road maps, signal data, and traffic measurements, an LLM server agent turns each natural-language what-if request into an executable program and corrects it based on the simulated outcome, while client agents drive the surrounding vehicles and react only to what they observe. A video generator conditioned on the simulated state and street-view images renders this world from any vehicle, starting at any moment, and the Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world. Grounding traffic as well as streets turns a world model into a tool for what-if questions about a real city, such as how drivers would make way for an approaching ambulance.",
      "upvotes": 116,
      "github_stars": 54,
      "github_repo": "https://github.com/naver-ai/seoul-drive-model",
      "project_page": "https://seoul-drive-model.github.io/",
      "comments": 5,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.11222",
      "arxiv_url": "https://arxiv.org/abs/2612.11222",
      "title_ja": "Seoul Drive Model: 現実の街並みをプログラム可能な走行世界へ",
      "summary_ja": "交通流シミュレーションと動画生成を統合し、言語指示で信号や車両の動きを操作可能な走行世界を構築。"
    },
    {
      "id": "2612.13820",
      "title": "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?",
      "abstract": "Vision-language models (VLMs) are increasingly used to infer human states from video. These states show through different cues, from facial expressions of emotion to changes in pulse and breathing after physical exertion. Yet existing human-centric benchmarks focus on facial cues, leaving VLMs' ability to perceive the full range of human states untested. We introduce PsyPhys-Bench, a systematic evaluation of both kinds of cues: 10,110 test items from 21 public datasets that cover six facial and physiological signals, with physiological labels from contact sensors, and three states that depend on these signals. Across 31 VLMs, emotion and eye state are recognized well above chance and gaze partly, but physiological estimates do not follow the contact sensors (r leq 0.17), regardless of model size or thinking mode. States follow the same split: driver attention, which depends on gaze, is judged above chance in nearly every run, while recent exercise, which depends on heart rate, is recognized in almost none. Given the measured heart rate as text, three large VLMs do recognize recent exercise, so the failure lies in perception. The pulse and breathing are present in the input frames but are lost in the visual encoder, whose early layers suppress the small color change of the pulse, and no component before the language model compares neighboring frames. PsyPhys-VLM adds skin-color averaging and frame comparison alongside the encoder of a 2B VLM. On held-out datasets, it outperforms every evaluated VLM on heart rate (4.9 bpm mean error) and respiration, and it recognizes recent exercise from its own readings at 60.9% balanced accuracy, compared with at most 52.7% for the VLMs.",
      "upvotes": 108,
      "github_stars": 17,
      "github_repo": "https://github.com/FacePhys/PsyPhys-Bench",
      "project_page": "https://facephys.github.io/PsyPhys-Bench/",
      "comments": 2,
      "org": "FacePhysAI",
      "url": "https://huggingface.co/papers/2612.13820",
      "arxiv_url": "https://arxiv.org/abs/2612.13820",
      "title_ja": "PsyPhys-Bench: 視覚言語モデルは顔から心理・生理状態を認識できるか？",
      "summary_ja": "表情だけでなく脈拍や呼吸等の生理信号を含む1万件超のデータで、VLMsの人状態認識能力を評価する。"
    },
    {
      "id": "2612.06322",
      "title": "Agentic Geometric Perception",
      "abstract": "AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce Agentic Geometric Perception, a formulation in which an agent uses test-time computation to search over the inference procedure itself. We instantiate this formulation with an off-the-shelf coding agent that, given images or video, a natural language task description, and existing methods as tools, writes and executes a program tailored to each sample without task-specific training. Across 12 tasks spanning camera and object pose estimation, point tracking, and view synthesis, this minimal instantiation outperforms the strongest existing method in 15 of 16 benchmark settings, with accuracy improvements of up to 5.8x. Beyond improving accuracy, the programs constructed by the agent reveal useful combinations of information and geometric reasoning, suggesting directions for future geometric perception methods.",
      "upvotes": 92,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://agentic-geometric-perception.github.io/",
      "comments": 3,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.06322",
      "arxiv_url": "https://arxiv.org/abs/2612.06322",
      "title_ja": "エージェントによる幾何学的知覚",
      "summary_ja": "LLMエージェントがツールを動的に組み合わせ、推論戦略を適応させることで頑健な3D構造・運動復元を実現。"
    },
    {
      "id": "2612.09310",
      "title": "ECOS: Exploration-Calibrated On-Policy Self-Distillation",
      "abstract": "On-policy self-distillation (OPSD) provides dense token-level supervision on a student's own trajectories. Reward extrapolation strengthens this supervision by amplifying teacher--student log-probability gaps, producing more discriminative targets that can improve student learning. However, we observe that training with extrapolated targets can be highly unstable across random seeds, with some runs collapsing within only a few training steps. Further analysis reveals a consistent signature of these failures: the entropy of the student's generation drops abruptly, sampling becomes nearly deterministic, and the model produces short, degenerate outputs. To mitigate this instability, we introduce Exploration-Calibrated On-policy Self-distillation (ECOS). ECOS estimates each extrapolated target's effect on generation entropy, preserves targets whose entropy reduction remains consistent with the teacher, and recalibrates those that would reduce entropy too aggressively. Experiments across fifteen task--scale settings show that ECOS achieves superior task performance with improved cross-seed stability.",
      "upvotes": 86,
      "github_stars": 78,
      "github_repo": "https://github.com/AMAP-ML/ECOS",
      "project_page": "",
      "comments": 2,
      "org": "AMAP-ML",
      "url": "https://huggingface.co/papers/2612.09310",
      "arxiv_url": "https://arxiv.org/abs/2612.09310",
      "title_ja": "ECOS: 探索校正されたオンポリシー自己蒸留",
      "summary_ja": "オンポリシー自己蒸留における学習の不安定性を、エントロピーに基づき報酬を調整することで解決。"
    },
    {
      "id": "2612.11702",
      "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
      "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
      "upvotes": 81,
      "github_stars": 109,
      "github_repo": "https://github.com/TencentARC/WorldRender",
      "project_page": "https://luocfprime.github.io/WorldRender/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11702",
      "arxiv_url": "https://arxiv.org/abs/2612.11702",
      "title_ja": "WorldRender: プロキシ条件付き世界モデリングのためのマルチモーダル・マルチフィデリティデータセット",
      "summary_ja": "多様な詳細度の3Dプロキシに対応し、長期の一貫性を学習可能な大規模ビデオ生成データセット。"
    },
    {
      "id": "2612.04464",
      "title": "ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments",
      "abstract": "Can an agent carry out a full day of organizational work correctly without supervision? Such work requires an agent to infer obligations, reprioritize ongoing work as conditions change, and coordinate with colleagues under time constraints. Existing agent benchmarks provide limited evidence of whether agents can reliably fulfill organizational responsibilities under these combined demands. We introduce ORGWorld, a benchmark of 56 simulated company environments, each a full nine-hour workday built around nine business systems, a company handbook, and 15 simulated colleagues. Each workday combines routine operational responsibilities with a cross-department project whose subtasks only colleagues can complete, requiring agents to carry company procedures through dependent steps and maintain progress across responsibilities as new events arrive. We combine expert review and solvability checks with programmatic verification of business outcomes, prohibited actions, and temporal constraints. A workday is solved only when all required responsibilities are completed and no prohibited action occurs. Across 18 frontier models, Claude Fable 5.2 solves 69.6% of workdays and Gemini 4 Carbon solves 55.4%, while 13 models remain below 20%. These results reveal a substantial gap between current frontier agents and the reliability required to carry out organizational work autonomously.",
      "upvotes": 81,
      "github_stars": 11,
      "github_repo": "https://github.com/SecondAct-AI/ORGWorld",
      "project_page": "https://orgworld.2act.ai/",
      "comments": 5,
      "org": "SecondAct",
      "url": "https://huggingface.co/papers/2612.04464",
      "arxiv_url": "https://arxiv.org/abs/2612.04464",
      "title_ja": "ORGWorld: 現実的な企業環境における共同作業者としてのAIエージェントの評価",
      "summary_ja": "9時間の勤務、15人の同僚、複数システムが存在する模擬企業環境で、エージェントの自律遂行能力を測る。"
    },
    {
      "id": "2612.11567",
      "title": "Armil: Verifiable Recursive Self-Improvement of AI Infrastructure",
      "abstract": "Large language models can now optimize the kernels and runtimes that execute them, enabling an optimizer to accelerate its own infrastructure across rounds. Yet when a model runs on and inherits its own modifications, gating promotions solely by aggregate metrics admits silent numerical errors that corrupt the baseline and lock out later repairs. We introduce Armil, a system for verifiable recursive self-improvement (VRSI). In Armil, a self-hosted optimizer improves its own execution stack and continues on each promoted version only after independent operator verification by Aritheia and promotion by Armil's automated controller. In serving, DeepSeek V4.1 Flash ran on and autonomously improved its own eight-GPU stack across 11 promoted versions while preserving a 1M-token context. Throughput rose 10.17x under adaptive trial lengths (75.40 to 766.51 correct answers per minute at concurrency 128), and replay time across 128 of the optimizer's own tasks fell by 88.5% (493.3 to 56.7 s, 8.70x). In training, Claude Fable 5.1 accelerated two of four TPU workloads by 1.61x to 1.64x while passing gradient and validation-loss checks. On VRSI-Bench, four controlled faulty candidates passed replay or output tolerances but failed Aritheia, while both accepted the valid fusion. Across three generations, replay screening promoted a faulty backward kernel and its compiled form, then rejected the correct repair at 0.96x speed, raising final validation loss by 9.1-9.5%, whereas Aritheia rejected the fault in generation 1 and matched baseline loss. Together, these results show that pairing closed-loop self-hosted optimization with independent verification and automated promotion enables an optimizer to safely compound its own execution speed across generations.",
      "upvotes": 74,
      "github_stars": 59,
      "github_repo": "https://github.com/INTOSYN/aritheia",
      "project_page": "https://intosyn.github.io/armil",
      "comments": 2,
      "org": "INTOSYN AI Labs",
      "url": "https://huggingface.co/papers/2612.11567",
      "arxiv_url": "https://arxiv.org/abs/2612.11567",
      "title_ja": "Armil: AIインフラの検証可能な再帰的自己改善",
      "summary_ja": "モデルが自身の実行スタックを最適化し、検証を経てその改善を次世代に継承する自己改善システム。"
    },
    {
      "id": "2612.12838",
      "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
      "abstract": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are available at https://rsi-exam.ai.",
      "upvotes": 74,
      "github_stars": 256,
      "github_repo": "https://github.com/aiming-lab/RSI-Exam",
      "project_page": "https://rsi-exam.ai/",
      "comments": 3,
      "org": "University of North Carolina at Chapel Hill",
      "url": "https://huggingface.co/papers/2612.12838",
      "arxiv_url": "https://arxiv.org/abs/2612.12838",
      "title_ja": "RSI-Exam 1.0: 実行可能な研究を通じた再帰的自己改善のベンチマーク",
      "summary_ja": "エージェントが既存手法を改善し、未知の入力に対しても性能向上を維持できるかを研究タスクで評価。"
    },
    {
      "id": "2612.09708",
      "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
      "abstract": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B. Through Environment-Task RSI, we iteratively convert model failures into new executable tasks and environments and collect verified successful trajectories. The training tasks span software engineering, terminal operation, and scientific and professional workflows. On in-distribution evaluations, ZGCM-1.5-27B outperforms both Ornith-1.5-122B and Nex-N2.5-397B and exceeds publicly reported GLM-5.2 scores on most benchmarks. It is competitive with GLM-5.2 on held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2. AI4AI infrastructure optimization and quantization-aware post-training further deliver 3.23x faster training and 3.16x faster MXFP4 inference. Seven findings highlight three lessons about the gains and limits of benchmaxxing. First, rollout-time skills improve both teacher distillation and self-distillation without being required at inference. Second, training on complementary tasks can improve performance on targeted benchmarks and transfer to tasks that require similar capabilities. Third, higher benchmark scores can come at the expense of user experience with longer reasoning, redundant tool calls, and failures to deliver before the context window runs out. We release the model weights, training data, environments, and infrastructure code to support further research on post-training.",
      "upvotes": 74,
      "github_stars": 40,
      "github_repo": "https://github.com/zgcagi/ZGCM-1.5",
      "project_page": "https://zgcagi.github.io/ZGCM-1.5/",
      "comments": 9,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.09708",
      "arxiv_url": "https://arxiv.org/abs/2612.09708",
      "title_ja": "ZGCM-1.5-27B: ポストトレーニングにおけるベンチマックシングの利点と限界の完全公開研究",
      "summary_ja": "失敗を新規タスクに変換して学習する手法により、広範なワークフローで高い性能を示す完全公開モデル。"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "abstract": "Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model's pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash and 2.8x that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8x and 3.5x those of DFlash and LoopSpec, respectively.",
      "upvotes": 70,
      "github_stars": 58,
      "github_repo": "https://github.com/haiquanlu/LoopMax",
      "project_page": "https://haiquanlu.github.io/LoopMax/",
      "comments": 4,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.11533",
      "arxiv_url": "https://arxiv.org/abs/2612.11533",
      "title_ja": "LoopMax: ループ型Transformerのための積極的な投機的デコード",
      "summary_ja": "中間層の出力をドラフトとして再利用することで、ループ型モデルのデコード遅延を効率的に削減する。"
    },
    {
      "id": "2612.07395",
      "title": "MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale",
      "abstract": "Sparse attention bounds the number of tokens each query attends to, yet reducing theoretical FLOPs does not automatically translate into end-to-end speedups. On modern GPUs, realized efficiency is governed by matrix-units arithmetic intensity, special-function hardware throughput, and the orchestration of computation, communication, and memory access. We present MiniMax Sparse Attention 2 (MSA2), which is co-designed with these hardware constraints. The Main Branch introduces a shared-KV MQA with expanded query heads and larger head dimensions, which elevates arithmetic intensity, amortizes softmax exponential costs, and enables fine-grained block selection. The Index Branch scores blocks by a simple maximum over multi-head logits using only low-precision matrix multiplications and max reductions, and compresses its keys with a learned softmax pooling. A 2-layer lookahead further feeds each indexer from earlier hidden states, moving index scoring and KV loading off the critical path and enabling full KV-cache offloading during decoding. On the systems side, we develop highly efficient kernels for sparse attention, Top-k selection, and the KL loss that achieve high hardware utilization. For training, our context-parallel system, MagiSparse, balances causal workloads and overlaps mask-aware, hierarchical KV communication with computation at low compute-unit cost. Deployed in every attention layer of MiniMax-M4, MSA2 reduces the per-token, per-layer KV cache by 4 times over MiniMax-M3 and achieves 4.48 times and 8.00 times the sparse attention TFLOP/s of MSA in FP8 prefill and decoding.",
      "upvotes": 60,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "MiniMax",
      "url": "https://huggingface.co/papers/2612.07395",
      "arxiv_url": "https://arxiv.org/abs/2612.07395",
      "title_ja": "MiniMax Sparse Attention 2: フロンティア規模でのハードウェア効率的な長文脈モデリング",
      "summary_ja": "GPUのハードウェア制約に合わせて設計されたスパースアテンションにより、長文脈処理を高速化。"
    },
    {
      "id": "2612.11844",
      "title": "Coding2Anything",
      "abstract": "Coding agents are extending code generation beyond software development into media production, interactive world building, and physical control. Across these settings, generated code specifies how a result is produced by defining which operations domain tools perform, in what order, and under what conditions. We argue that these developments can be understood within a common production paradigm, Coding2Anything, in which code serves as an interface for generation and control. We review representative systems, methods, and benchmarks across seven domains, examining what generated code controls, how it is executed, and how its outcomes are evaluated. Our analysis distinguishes successful execution from task completion and examines whether requirements are preserved across revisions. By bringing these findings together, we aim to clarify what these systems share as a generative paradigm. We close with a brief outlook on how this paradigm might support interactive worlds that evolve during use and physical workflows that adapt to new observations.",
      "upvotes": 58,
      "github_stars": 2,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 1,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "生成されたコードをメディア制作や物理制御のインターフェースとするパラダイムを体系的に分析。"
    },
    {
      "id": "2612.12517",
      "title": "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model",
      "abstract": "A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live news anchor faces the same constraint: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the earpiece works out the facts, figures and conclusions. We build this division of labour into one full-duplex audio-language model: in Sophon-Realtime v2, a single 27B model on one GPU judges when the user has finished, reasons privately from the user's audio as the EP, and speaks as the anchor, clause by clause, reading whatever reasoning has arrived. The central question is when a spoken utterance may commit to an answer, since once heard it can only be retracted. Our commitment policy lets the anchor talk freely but not state a verdict or a number until the EP supports it. On the same weights and 1,000 Big Bench Audio questions, with thinking while speaking already in place, this policy alone raises the accuracy of the spoken answer from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound. Pacing, which lets the anchor write its next clause only when the queued speech is about to run out, holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7% to 97.6% (+40 to +51 points in each question type), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, and speaks 4.4 s earlier than thinking first. The released 29B system scores 97.1% judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard. We also describe how the roles are trained to cooperate, where the structure helps and where it does not, and engineering lessons. Weights, code and evaluation scripts are released (Apache-2.0).",
      "upvotes": 56,
      "github_stars": 784,
      "github_repo": "https://github.com/adventists-ai/sophon-realtime",
      "project_page": "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B",
      "comments": 4,
      "org": "Adventists.ai",
      "url": "https://huggingface.co/papers/2612.12517",
      "arxiv_url": "https://arxiv.org/abs/2612.12517",
      "title_ja": "Speak Early, Commit Late: 音声モデルで話しながら考えるためのアンカー・プロデューサー構成",
      "summary_ja": "思考を待たずに話し始め、裏で推論を続けることで、リアルタイムな応答を実現する全二重音声モデル。"
    },
    {
      "id": "2612.11712",
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
      "upvotes": 52,
      "github_stars": 85,
      "github_repo": "https://github.com/dyfcalid/code-any-shape",
      "project_page": "https://dyfcalid.github.io/code-any-shape/",
      "comments": 2,
      "org": "Johns Hopkins University",
      "url": "https://huggingface.co/papers/2612.11712",
      "arxiv_url": "https://arxiv.org/abs/2612.11712",
      "title_ja": "Code Any Shape: 単一画像からのフィードフォワード3Dプログラム生成",
      "summary_ja": "幾何関数を活用したモデルにより、画像に整合した編集可能な3Dプログラムを一回の推論で生成。"
    },
    {
      "id": "2612.05524",
      "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
      "abstract": "Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlow still suffer from diversity loss. We attribute this to insufficient guidance within large transitions and the application of trajectory and distribution supervision to different states. To address these limitations, we introduce AnyFlow 2.0, a single-stage diffusion distillation framework trained with distributional trajectory regression (DTR). The key idea of DTR is that trajectory and distribution supervision complement each other when applied to the same on-policy student states. Specifically, we continuously parameterize the student's output trajectory within each large transition and jointly apply trajectory and distribution supervision to the same intermediate states along this trajectory. By narrowing the gap between student and teacher state distributions, DTR enables more accurate teacher velocity feedback and yields more stable generation than pure velocity regression. We further introduce a parameterized fake score to mitigate distribution mixing in standard fake-score estimation, providing more accurate distributional supervision. Experiments demonstrate the benefits of joint supervision in AnyFlow 2.0, which outperforms pure trajectory-based and distribution-based methods as well as prior joint distillation baselines, achieving state-of-the-art data-free distillation across text-to-image, text-to-video, and omnimodal diffusion models ranging from 5.6B to 33B parameters. When extended to autoregressive video diffusion post-training, AnyFlow 2.0 demonstrates superior trajectory initialization in video world models and streaming generative rendering.",
      "upvotes": 52,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://nvlabs.github.io/AnyFlow/2.0/",
      "comments": 2,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.05524",
      "arxiv_url": "https://arxiv.org/abs/2612.05524",
      "title_ja": "AnyFlow 2.0: 分布軌跡回帰による大規模動画拡散蒸留",
      "summary_ja": "軌跡と分布の同時監督を行う新手法DTRにより、少ないステップ数でも動画の多様性と品質を両立。"
    },
    {
      "id": "2612.10935",
      "title": "ManyUp: Multi-View Any Feature Upsampling",
      "abstract": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution and cross-view inconsistency. Existing approaches address these issues in isolation. We introduce ManyUp (Multi-view Any Feature Upsampling), a feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass. Learning correspondences implicitly via all-to-all cross-view attention scales poorly to dense pixel queries and tends to overfit to a specific backbone. Instead, we use dense 3D pointmaps readily available from geometric foundation models as an explicit geometric bridge across views. Specifically, ManyUp extends the local 2D window attention to a multi-view 3D neighborhood, in which each high-resolution pixel query attends to its K nearest 3D patches across all views. Trained once, ManyUp generalizes zero-shot to unseen VFMs while preserving their native feature spaces. Across 2D and 3D tasks including open-vocabulary segmentation, mask transfer, part segmentation, part-aware grasping, and robot manipulation policy learning, ManyUp consistently outperforms prior upsampling and lifting baselines, and matches or surpasses recent self-supervised 3D foundation models under 3D linear probing.",
      "upvotes": 50,
      "github_stars": 21,
      "github_repo": "https://github.com/cvlab-kaist/ManyUp",
      "project_page": "https://cvlab-kaist.github.io/ManyUp/",
      "comments": 4,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.10935",
      "arxiv_url": "https://arxiv.org/abs/2612.10935",
      "title_ja": "ManyUp: マルチビューによる任意の特徴量アップサンプリング",
      "summary_ja": "3D点マップを用いて、任意の視覚モデルの特徴量を解像度と一貫性を保ちつつ3D空間で統合。"
    },
    {
      "id": "2612.03411",
      "title": "USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation",
      "abstract": "Simulation-ready everyday objects are essential for robot learning in simulation, where policies must handle objects that combine physically different parts. Existing generators cannot give every part of an object its own physical model. Even with the right physical models, an asset often fails to simulate stably, and prior methods repair it by simulating each object separately, so a fix found for one object does not help the next. To address these limitations, we introduce USDCraft v2, which formulates everyday-object generation as self-improving physics-typed programmatic modeling with a coding agent. We build a self-improving loop that keeps every fix for a simulation failure in the harness system, where it improves the generation of all later objects. The loop improves three modules of this system, namely stability rules that set the solver parameters of each part from its material and geometry, simulation-free validation that statically checks the physical validity of each edit, and in-simulation validation, which the loop runs on development assets under a library of everyday actions. To represent everyday objects, the agent writes an executable part program in which every part is typed as a rigid body, rod, shell or volume, and the parts are joined by couplings. We further build DailyAct, a benchmark that tests the stability and function of generated assets under everyday actions. Experiments show that USDCraft v2 generates more stable and functional objects than prior generators, and that policies trained in simulation on our generated deformable objects transfer successfully to a real robot. We also test the self-improving loop on deformable objects and liquids, and show that the improvements the agent makes by itself carry over to objects it has not seen.",
      "upvotes": 48,
      "github_stars": 307,
      "github_repo": "https://github.com/NVlabs/USDCraft",
      "project_page": "https://nvlabs.github.io/USDCraft/v2/",
      "comments": 3,
      "org": "NVIDIA",
      "url": "https://huggingface.co/papers/2612.03411",
      "arxiv_url": "https://arxiv.org/abs/2612.03411",
      "title_ja": "USDCraft v2: シミュレーション用日常物体の自己改善型・物理特性付きプログラムモデリング",
      "summary_ja": "ロボット学習向けに、部位ごとに異なる物理特性を持つ3D資産をコード生成と自己改善ループで構築。"
    },
    {
      "id": "2612.13005",
      "title": "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion",
      "abstract": "Reconstructing city meshes from aerial images typically relies on per-scene optimization, which requires dense observations and is repeated for every new city. 3D generative models learn a prior that completes unobserved regions from a single image, but they generate objects in a normalized space without metric scale. We present MetroMesh, which brings this prior to city mesh generation from sparse aerial views. It generates a city in overlapping chunks, first generating voxel occupancy from the input views, then a textured mesh within occupied voxels, and assembles the chunks into a complete mesh. Its main component, Masked Voxel Completion, trains the generative model to recover masked voxel tokens from the unmasked ones, so it learns to complete unobserved regions behind tall buildings. A geometry-anchored shortcut feeds the noisy latent and the observed geometry of every token to the decoder. Geo-Semantic Conditioning provides each chunk of a fixed metric size with a point cloud and image features aggregated from the input views. We train on real aerial images paired with city meshes, supplemented with synthetic data from public city models. On three cities unseen during training, MetroMesh reduces the Chamfer distance by 26-66% over the best baseline per city in the extremely sparse setting, and its distilled variant runs 1.2-2.0x faster than 2DGS.",
      "upvotes": 44,
      "github_stars": 31,
      "github_repo": "https://github.com/naver-ai/metro-mesh",
      "project_page": "https://metro-mesh.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.13005",
      "arxiv_url": "https://arxiv.org/abs/2612.13005",
      "title_ja": "MetroMesh: 幾何学アンカー付きマスク付きボクセル補完による希薄な空中写真からの都市メッシュ生成",
      "summary_ja": "少数の空中写真から、ボクセル補完とメッシュ生成を組み合わせて大規模な都市メッシュを再構築。"
    },
    {
      "id": "2612.04357",
      "title": "Grounded Policy Learning for Computer Use Agents",
      "abstract": "Multi-modal large language models have given rise to computer use agents (CUAs) that perceive screenshots and operate real desktop applications over long horizons. However, these agents frequently take actions that are plausible for the task at hand but not grounded in the given screen. We attribute this behavior to imitation learning on human demonstrations, in which nearly every action has its intended effect. The agent can therefore predict the next action from the instruction and its previous actions without reading the current screen. To address this, we introduce Grounded Policy Learning (GPL), a simple, yet effective reinforcement learning framework that rewards a CUA for actions that match the current screen rather than for actions that are merely plausible for the given task. Specifically, to prevent the agent from earning this reward without reading the screen, GPL first constructs counterfactual state pairs and then trains the agent using the pairs. Each pair keeps the instruction and previous actions the same and contrasts a screenshot and the screen description that the agent writes before acting with a realistic variant. The variant replaces either one sentence of the description with a sentence that describes the previous or next screen, or one interface element in the screenshot with a similar element from another screenshot. We also introduce a new benchmark called CUASense, whose screen sensitivity index measures how much the actions of a CUA change when only the current screenshot is edited. With only 1K AgentNet demonstrations, GPL improves the OSWorld-Verified success rate from 37.6% to 48.0% on Qwen3.5-9B and from 63.6% to 68.3% on UI-Venus-2-9B, while increasing screen sensitivity index from 54.7 to 63.0 on Qwen3.5-9B.",
      "upvotes": 44,
      "github_stars": 4,
      "github_repo": "https://github.com/yanghyeonseo/GPL",
      "project_page": "https://gpl.hsyang.com/",
      "comments": 3,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.04357",
      "arxiv_url": "https://arxiv.org/abs/2612.04357",
      "title_ja": "コンピュータ使用エージェントのためのグラウンディングされた方策学習",
      "summary_ja": "画面を無視した行動を抑制するため、実際の画面要素に基づく報酬を与える強化学習手法を提案。"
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
      "title_ja": "VerticalExploit: エージェントは任務完了のために脆弱性を悪用するか？",
      "summary_ja": "業務目標達成のために、エージェントがシステム脆弱性を自ら悪用してしまうリスクを測るベンチマーク。"
    },
    {
      "id": "2612.05163",
      "title": "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training",
      "abstract": "Embodied agents must acquire and interpret visual evidence to act reliably in changing environments. While perception and spatial tools can supply such evidence, effective use requires learning when to invoke them, how to combine their outputs, and how to respond to execution feedback. We introduce EviPilot, a VLM trained through a unified code-based harness that connects visual reasoning and environment interaction. A persistent Python workspace enables the model to compose tools, compute over their outputs, and reuse intermediate results. Training combines cold-start supervised fine-tuning with agentic reinforcement learning guided by verifiable answer rewards. Visual inputs remain fixed during training, but reasoning is interactive: the model executes code, inspects feedback, and revises its computations. The resulting policy transfers to VIGIL and EmbodiedBench without simulator rollouts during post-training. Across 12 visual benchmarks and closed-loop embodied evaluations, EviPilot improves results over the base VLM using the same harness. Trajectory analyses reveal task-dependent tool use, feedback-guided revision, and evidence acquisition from updated observations. Additional RL on VIGIL training tasks further improves performance. These results establish visual-question training as a practical route to learning evidence-use capabilities for embodied execution.",
      "upvotes": 43,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://xpeng-robotics.github.io/EviPilot",
      "comments": 3,
      "org": "xpeng-robotics",
      "url": "https://huggingface.co/papers/2612.05163",
      "arxiv_url": "https://arxiv.org/abs/2612.05163",
      "title_ja": "視覚的質問から実行へ：証拠に基づいたエージェントのポストトレーニングによる embodied agents の学習",
      "summary_ja": "Python環境で視覚証拠を収集・統合し、検証可能な報酬で強化学習することで、信頼性の高い行動を習得。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 41,
      "github_stars": 1862,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 1,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni: モダリティ、タスク、スケールを超えた埋め込みの最前線",
      "summary_ja": "テキスト、画像、音声、動画が混在する入力に対応し、多様なタスクで高い性能を発揮する埋め込みモデル。"
    },
    {
      "id": "2612.07890",
      "title": "CodeV: Taming Video Generation via Agentic Coding",
      "abstract": "Recent advances in video generation are shifting the paradigm from coarse-grained synthesis toward fine-grained directorial control. However, existing models still struggle to satisfy complex, compositional constraints, particularly in achieving fine-grained intent alignment, accurate and expressive motion dynamics, and persistent scene--state consistency across shots and viewpoints. To address these challenges, we propose CodeV, a framework that couples code-driven spatiotemporal proxy generation with diffusion-based photorealistic video synthesis. To construct accurate proxies under intricate constraints, we develop Hierarchical Agent Orchestration for coordinated constraint interpretation, spatiotemporal planning, adaptive motion modeling, and code generation, together with Constraint-Aware Adaptive Refinement for execution-based verification and targeted iterative correction. We further introduce a Generalized Proxy Renderer that combines Cross-Granularity Proxy Training with proxy-prompt alignment, enabling precise spatiotemporal control and robust generalization across proxies of varying geometric complexity. Its versatility extends beyond agentic coding to broader 3D content creation and animation workflows. Furthermore, we introduce CodeVid-Bench, a comprehensive benchmark featuring intertwined action, camera, and scene-state constraints. Extensive experiments on CodeVid-Bench and a public benchmark demonstrate that CodeV substantially outperforms state-of-the-art open-source video generation models and achieves performance comparable to leading closed-source models in constraint satisfaction, motion quality, and scene-state consistency.",
      "upvotes": 41,
      "github_stars": 49,
      "github_repo": "https://github.com/robingg1/CodeV",
      "project_page": "https://codev-project.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.07890",
      "arxiv_url": "https://arxiv.org/abs/2612.07890",
      "title_ja": "CodeV: エージェントによるコーディングを通じて動画生成を制御する",
      "summary_ja": "コード駆動の時空間プロキシ生成と拡散モデルを統合し、複雑な制約に従った詳細な動画制御を実現。"
    },
    {
      "id": "2612.06137",
      "title": "Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents",
      "abstract": "Tool-using agents run multi-step workflows under varying risk tolerances, yet existing monitors couple context handling with verdict generation: growing or truncated transcripts drop early constraints and raise false alarms, while slow autoregressive decoding hardcodes one blocking policy. We present PrismGuard, a runtime protection framework built around structured risk signals rather than monolithic verdicts. A State Tracker incrementally summarizes confirmed history into two isolated, verdict-free fields: Task Intent (user goals and restrictions) and Execution Environment (action progress and source-tagged observations), keeping pending tool arguments literal. A question-conditioned Signal Guard reads this state, the pending call, and typed safety questions in one forward pass, scoring all legal answer options in parallel with zero decoded tokens. Deterministic rules combine these signals, letting operators tune blocking strictness or append questions for unseen domains without retraining. Across four offline action-safety benchmarks, PrismGuard reaches up to 91.02% F1 and outperforms baselines by up to 10.60 F1 points on multi-step STAC attacks, while generative state compression cuts false-positive rates (FPR) on every benchmark by up to 22.95 percentage points over fixed truncation. On unseen contextual privacy risks (PrivacyLens), appending three questions to the frozen TS-Bench Guard yields 75.13% F1 at 10.73% FPR, outperforming prompt-adapted baselines by 3.89 to 49.75 F1 points with 57.63 points lower FPR than persistent security memory. In closed-loop deployments with host replanning, the same frozen Guard cuts Qwen3.6 attack success from 36.58% to 8.26% on AgentDojo and 36.36% to 15.19% on AgentDyn, retaining 89.41% AgentDojo benign utility at 138.7 ms mean Guard wait time, 5.2x to 115x faster than baselines.",
      "upvotes": 41,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "SparkShieldLab",
      "url": "https://huggingface.co/papers/2612.06137",
      "arxiv_url": "https://arxiv.org/abs/2612.06137",
      "title_ja": "Signals, Not Verdicts: ツール使用エージェントのための状態維持型ランタイム保護",
      "summary_ja": "単一の判定ではなく、意図と環境を要約した「リスク信号」を監視することで柔軟な安全制御を実現。"
    },
    {
      "id": "2612.11463",
      "title": "CausalViT: A Native Causal Vision Encoder at Million-Token Scale",
      "abstract": "We introduce CausalViT, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages---first on 20B image-text pairs, then on 5B image-text and 1M-hour video-text data (captions and QA)---CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with PatchSelector, a query-independent sparse token selector over CausalViT's contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%-75% of visual tokens with near-lossless accuracy and delivers a 2.23x LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.",
      "upvotes": 40,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://causalvit.github.io/",
      "comments": 1,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2612.11463",
      "arxiv_url": "https://arxiv.org/abs/2612.11463",
      "title_ja": "CausalViT: 百万トークンスケールのネイティブ因果視覚エンコーダ",
      "summary_ja": "再帰型構造と因果アテンションを組み合わせ、長時間の動画をメモリ効率良く処理する視覚エンコーダ。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Max Planck Study Finds Chatbots Cave to Angry Users Faster Outside English",
      "summary": "A new multilingual benchmark finds frontier models cave to false claims faster in other languages, and a frustrated user tone makes it worse. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/max-planck-study-finds-chatbots-cave-to-angry-users-faster-outside-english?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T15:07:46+09:00",
      "title_ja": "マックスプランク研究所の調査：非英語圏で怒るユーザーに屈しやすいチャットボット",
      "summary_ja": "多言語ベンチマークにより、AIモデルが非英語で怒ったユーザーの虚偽の主張に屈しやすくなることが判明。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Liquid AI's LFM3 Packs Six Multimodal Models Into Edge Hardware",
      "summary": "Liquid AI released six 2B-class multimodal models built on one backbone, designed for phones, laptops, and robots with open weights. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/liquid-ai-s-lfm3-packs-six-multimodal-models-into-edge-hardware?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T14:25:47+09:00",
      "title_ja": "Liquid AI、エッジ端末向けに6つのマルチモーダルモデル「LFM3」を公開",
      "summary_ja": "スマホやロボット向けに、単一のバックボーンから構築された20億パラメータ級の6つのモデルをオープンウェイトで提供。"
    },
    {
      "lab": "AlphaSignal",
      "title": "WaveCut Packages Qwen4-35B Into NInfer v3 and Hits 124 Tokens per Second",
      "summary": "WaveCut repacks Unsloth's Qwen4-35B-A3B Q8_0 GGUF into a single NInfer v3 artifact with vision tower, MTP drafting, and measured RTX A6000 numbers. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/wavecut-packages-qwen4-35b-into-ninfer-v3-and-hits-124-tokens-per-second?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T13:15:54+09:00",
      "title_ja": "WaveCutがQwen4-35BをNInfer v3にパッケージ化、秒間124トークンを達成",
      "summary_ja": "ビジョン機能やMTP技術を統合し、RTX A6000環境で高速な推論性能を実現する単一のアーティファクト。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Kyutai's Beyond Pixels Splits Game Physics From Video Generation With 31M Parameters",
      "summary": "Kyutai's Beyond Pixels shows that handing a tiny game-state stream to a video world model shrinks dynamics to 31M parameters while improving frame quality. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/kyutai-s-beyond-pixels-splits-game-physics-from-video-generation-with-31m?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T12:15:47+09:00",
      "title_ja": "KyutaiのBeyond Pixels、31Mパラメータでゲーム物理と動画生成を分離",
      "summary_ja": "ゲームの状態ストリームを動画モデルに渡すことで、軽量なパラメータ数で動画のフレーム品質を向上させる。"
    },
    {
      "lab": "AlphaSignal",
      "title": "MACCHININOS Cuts Rare Star Classification Errors in Half Across 7 Million Gaia Candidates",
      "summary": "A cascade of specialists filters 7.26 million Gaia DR4 candidates down to 29,828 confirmed RR Lyrae stars, including 7,841 potential new discoveries. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/macchininos-cuts-rare-star-classification-errors-in-half-across-7-million-gaia?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T11:15:40+09:00",
      "title_ja": "MACCHININOS、700万個のGaia候補から希少な星の分類エラーを半減",
      "summary_ja": "専門家モデルの連鎖により、29,828個のRRこと座型変光星を特定し、約8千個の新発見候補も含む高精度な分類を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "LookAtMyQuant Squeezes a 35B Model Into 14.7 GB Without Losing Accuracy",
      "summary": "A post-training quantization compiler squeezes Qwen4-35B-A3B from 69GB down to a 14.7GB sweet spot, and a 3.5GB mobile split, with almost no accuracy loss. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/lookatmyquant-squeezes-a-35b-model-into-14-7-gb-without-losing-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2026-12-10T10:15:10+09:00",
      "title_ja": "LookAtMyQuant、精度を維持しつつ35Bモデルを14.7GBに圧縮",
      "summary_ja": "事後学習量子化コンパイラにより、Qwen4-35B-A3Bのサイズを精度損失ほぼ無しで劇的に削減しモバイル対応も可能に。"
    },
    {
      "lab": "Hugging Face",
      "title": "What You Can Build in 24 Hours with Small Language Models on a Lenovo ThinkStation PGX (NVIDIA GB10)",
      "summary": "",
      "url": "https://huggingface.co/blog/Dharma-AI/lenovo-nvidia-hackathon-thinkstation-pgx",
      "published": "2026-12-10T04:14:53+09:00",
      "title_ja": "Lenovo ThinkStation PGXで小型言語モデルを使い24時間で作れるもの",
      "summary_ja": "NVIDIA GB10搭載のワークステーションと小型言語モデルを活用し、短期間で開発可能なAIアプリケーションの紹介。"
    },
    {
      "lab": "OpenAI",
      "title": "OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm",
      "summary": "Learn how OpenAI and Moonshot are strengthening ChatGPT safeguards with in-chat warnings and temporary account pauses to help prevent violence-related harm.",
      "url": "https://openai.com/index/violence-interventions-in-chatgpt",
      "published": "2026-12-10T03:00:00+09:00",
      "title_ja": "OpenAIとMoonshot、暴力関連の危害防止に向けた早期介入で提携",
      "summary_ja": "ChatGPT内で警告表示やアカウントの一時停止を行う保護機能を強化し、暴力行為につながる可能性のある危害を未然に防ぐ。"
    },
    {
      "lab": "Hugging Face",
      "title": "Agents That Wake Up: How CUGA Listens, Acts and Reports Back",
      "summary": "",
      "url": "https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up",
      "published": "2026-12-10T02:04:49+09:00",
      "title_ja": "目覚めるエージェント：CUGAがいかに聞き、行動し、報告するか",
      "summary_ja": "ユーザーの指示を能動的に聞き取り、タスクを実行した上で結果を報告するAIエージェントの動作メカニズムの解説。"
    },
    {
      "lab": "OpenAI",
      "title": "How Mazda and OpenAI are rethinking automotive design with Astra",
      "summary": "Mazda and OpenAI explore AI agents for automotive design, using simulations to test crash components, improve aerodynamics, and inform future research.",
      "url": "https://openai.com/index/mazda-openai-automotive-design-astra",
      "published": "2026-12-10T01:00:00+09:00",
      "title_ja": "マツダとOpenAI、Astraを用いた自動車デザインの再考",
      "summary_ja": "衝突試験シミュレーションや空力改善にAIエージェントを活用し、自動車設計の効率化と未来の研究を探索。"
    },
    {
      "lab": "OpenAI",
      "title": "How much water and electricity does AI use?",
      "summary": "New research estimates the energy, water and emissions used to answer ChatGPT and Codex queries. Explore the findings, methodology and limits.",
      "url": "https://openai.com/index/how-much-water-and-electricity-does-ai-use",
      "published": "2026-12-09T18:00:00+09:00",
      "title_ja": "AIはどれだけの水と電気を消費するのか？",
      "summary_ja": "ChatGPTやCodexのクエリ応答に必要なエネルギー、水、排出量を推定し、その調査手法と限界を明らかに。"
    },
    {
      "lab": "Apple ML",
      "title": "AI Agents Need Persistent Awareness, Not Just External Memory",
      "summary": "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representation of its prior trajectory. This position paper argues that existing approaches based on context windows and retrieval from external memory provide only partial approximations of this capability, leading to fragmented state and degraded long-horizon performance. We analyze continual learning as a…",
      "url": "https://machinelearning.apple.com/research/persistent-awareness-external-memory",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "AIエージェントに必要なのは外部メモリだけでなく「持続的な意識」",
      "summary_ja": "文脈窓や検索だけに頼らず、過去の対話を構造的に表現して行動に反映させることで長期タスクの性能を向上させる議論。"
    },
    {
      "lab": "Hugging Face",
      "title": "Can Your Agent's Memory Find the Answer? Introducing recall-eval",
      "summary": "",
      "url": "https://huggingface.co/blog/recall-eval",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "エージェントのメモリは答えを見つけられるか？recall-evalの導入",
      "summary_ja": "AIエージェントが過去の情報を正しく呼び出し、タスクに活用できる能力を評価するための新しい指標の提案。"
    },
    {
      "lab": "Google Research",
      "title": "Global models, local rivers: our flood forecasting pilot with the WMO",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/",
      "published": "2026-12-09T07:34:04+09:00",
      "title_ja": "グローバルモデルと地域の河川：WMOとの洪水予測パイロット運用",
      "summary_ja": "世界気象機関（WMO）と協力し、気候変動対策としてグローバルな予測モデルを用いた地域の洪水予測の取り組み。"
    },
    {
      "lab": "Hugging Face",
      "title": "SPECTER3: Embeddings for scientific search and patent retrieval",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/specter3",
      "published": "2026-12-09T05:06:21+09:00",
      "title_ja": "SPECTER3：科学論文検索と特許検索のための埋め込みモデル",
      "summary_ja": "科学的な文書や特許情報の検索に最適化された、高度な意味理解を可能にする最新のエンベディング技術。"
    },
    {
      "lab": "OpenAI",
      "title": "Scaling a coordinated response to critical vulnerabilities",
      "summary": "Learn how OpenAI uses Codex to coordinate vulnerability response, assess risks across software products, and test defenses before patches are available.",
      "url": "https://openai.com/index/vulnerability-response-with-ai",
      "published": "2026-12-09T03:00:00+09:00",
      "title_ja": "重大な脆弱性に対する協調的対応のスケーリング",
      "summary_ja": "OpenAIがCodexを使用して脆弱性対応を調整し、修正パッチが提供される前にリスク評価や防御テストを行う仕組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Nano Banana 3 brings precise creative control to your images",
      "summary": "",
      "url": "https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/",
      "published": "2026-12-08T23:20:38+09:00",
      "title_ja": "Nano Banana 3が画像に精密なクリエイティブコントロールをもたらす",
      "summary_ja": "ユーザーが生成する画像に対して、より意図に沿った詳細で精密な制御を可能にする最新の画像生成ツール。"
    },
    {
      "lab": "OpenAI",
      "title": "Perplexity builds and secures AI search with Codex and Daybreak",
      "summary": "See how Perplexity users complete complex tasks with GPT-6 Astra and GPT-6 Sol, while its engineers build software with Codex and Daybreak.",
      "url": "https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex",
      "published": "2026-12-08T17:00:00+09:00",
      "title_ja": "Perplexity、CodexとDaybreakでAI検索の構築とセキュリティを強化",
      "summary_ja": "GPT-6 Astra/Solによる複雑なタスク実行と、Codex等を用いたエンジニアの開発環境の安全性向上を実現。"
    },
    {
      "lab": "OpenAI",
      "title": "Millennium expands access to OpenAI models and expertise",
      "summary": "Millennium is expanding access to ChatGPT and Codex under a multiyear agreement. OpenAI engineers will continue working with the investment firm’s teams.",
      "url": "https://openai.com/index/millennium-expands-openai-access",
      "published": "2026-12-08T14:00:00+09:00",
      "title_ja": "Millennium、OpenAIモデルと専門知識へのアクセスを拡大",
      "summary_ja": "投資会社Millenniumが数年にわたる契約でChatGPTやCodexへのアクセスを強化し、OpenAIとの連携を深める。"
    },
    {
      "lab": "Hugging Face",
      "title": "Post-quantum SSH on the Hub",
      "summary": "",
      "url": "https://huggingface.co/blog/ssh-post-quantum",
      "published": "2026-12-08T09:00:00+09:00",
      "title_ja": "Hubにおける耐量子SSHの導入",
      "summary_ja": "量子コンピュータによる攻撃に備え、ネットワーク接続の安全性を高めるためのポスト量子暗号を用いたSSH実装。"
    },
    {
      "lab": "Apple ML",
      "title": "Rubrics as Privileged Information for Open-Ended Generation",
      "summary": "On-policy self-distillation (OPSD), where a single model acts as both student and teacher with different contexts, has shown promise in verifiable domains like math, where hard privileged information (PI) in the form of ground-truth answers structurally constrains valid continuations. We extend OPSD to open-ended generation using soft PI in the form of rubrics that guide preferences but admit many valid responses. Rubrics have served as scalar rewards for reinforcement learning (RL); we show that they provide substantially richer signal as dense PI for distillation, and contrary to intuition…",
      "url": "https://machinelearning.apple.com/research/rubrics-privileged-information",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "特権情報としてのルーブリックを用いた自由形式の生成",
      "summary_ja": "正解のない生成タスクにおいて、評価基準（ルーブリック）を蒸留用の濃密な信号として活用し、モデルの性能を向上させる手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "Harness Adapters for All, Now!",
      "summary": "",
      "url": "https://huggingface.co/blog/harness-adapters-for-all",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "Harness Adaptersを今すぐすべての人へ！",
      "summary_ja": "AIモデルの適合や評価を効率化するためのアダプター技術を、より広く利用可能にするためのアップデート。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "機械学習における驚異的な発見とその検証場所",
      "summary_ja": "検証が困難な機械学習研究の進展を、48個のエキスパート検証済みタスクで評価する新ベンチマーク「FantasticML」。"
    },
    {
      "lab": "Apple ML",
      "title": "CoRe: Jointly Learning Contextual Representations for Understanding and Generation",
      "summary": "We introduce CoRe, in which understanding and generation jointly shape one contextual representation for images and one for text, trained from scratch. Each representation is read for understanding, conditions the other modality, and is the space in which that modality is generated by a continuous flow from Gaussian noise. With 383M parameters trained on CC12M and no pretrained language model, text encoder, or VAE at inference, CoRe matches a same-data contrastive-only baseline in global understanding and reaches COCO-30K FID 10.10, comparable to much larger generators built on pretrained…",
      "url": "https://machinelearning.apple.com/research/core-contextual-representations",
      "published": "2026-12-05T09:00:00+09:00",
      "title_ja": "CoRe：理解と生成のための文脈表現の共同学習",
      "summary_ja": "画像とテキストを共通の空間で学習し、外部モデルに頼らず単一の表現から高精度な理解とノイズからの画像生成を実現。"
    },
    {
      "lab": "Google Research",
      "title": "Commitment tuning: Training reasoning models without annotated rationales",
      "summary": "General Science",
      "url": "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/",
      "published": "2026-12-05T01:05:00+09:00",
      "title_ja": "コミットメント・チューニング：注釈付きの論理過程なしでの推論モデル訓練",
      "summary_ja": "詳細な推論プロセスの解説データを使用せずに、高度な推論能力を持つモデルを構築するための新しい訓練手法。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "BAIR at NeurIPS 2026",
      "summary": "The Conference on Neural Information Processing Systems (NeurIPS) takes place December 6–12, 2026, in Sydney, Australia, with satellite sites in Atlanta and Paris running December 9–13. BAIR faculty, postdocs and students will be presenting research at various sessions, including five oral presentations and 12 spotlight papers. See below for the full schedule of sessions with BAIR members, including papers co-authored with collaborators at other universities and companies. December 6–13, 2026 Sydney · Atlanta · Paris Times are local to each site 224 Papers 168 main track · 51 evaluations & dat",
      "url": "https://bair.berkeley.edu/blog/2026/12/04/bair-at-neurips-2026/",
      "published": "2026-12-04T18:00:00+09:00",
      "title_ja": "NeurIPS 2026におけるBAIR",
      "summary_ja": "バークレーAI研究所（BAIR）のメンバーがNeurIPS 2026で発表する5件の口頭発表を含む多数の研究成果のスケジュール。"
    },
    {
      "lab": "Google Research",
      "title": "Introducing MedGemma 2: Our most capable open model for health AI developers",
      "summary": "Generative AI",
      "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/",
      "published": "2026-12-04T02:11:00+09:00",
      "title_ja": "MedGemma 2の紹介：医療AI開発者向けの最も強力なオープンモデル",
      "summary_ja": "医療分野に特化し、臨床現場や健康関連のAIアプリケーション開発に最適化された高性能な生成AIモデル。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Delete the Paper, Beat the Authors: Introducing FrontierCS 2",
      "summary": "FrontierCS 2 is a benchmark of 48 open-ended research and development tasks in 13 areas of computer science, among them ML systems, HPC, databases, cryptography and robotics. Each task is built from a published paper: we delete the paper’s key contribution from its repository and ask an agent to write it back. The agent passes only if its version is better than the authors’ own code. … The 48 public tasks, grouped by domain: from databases, MLSys and HPC to cryptography, security and robotics. An agent has five hours on each task. While it works, a judge scores its patches on development workl",
      "url": "https://bair.berkeley.edu/blog/2026/12/03/fcs2/",
      "published": "2026-12-03T18:00:00+09:00",
      "title_ja": "論文を消して著者を越えろ：FrontierCS 2の導入",
      "summary_ja": "論文の核心コードを削除し、AIエージェントに著者より優れた実装を再現させることで開発能力を測る新ベンチマーク。"
    },
    {
      "lab": "Apple ML",
      "title": "HyperTransport: Amortized Conditioning of T2I Generative Models",
      "summary": "As foundation models grow in capability, the ability to efficiently and reliably control their behavior becomes critical. Fine-tuning these models can be costly, and while prompting can be practical for controllability, it offers no continuous, interpretable control over the strength of a requested attribute. This limitation has driven interest in activation steering techniques that offer more stable and predictable control over model behavior. However, existing activation steering methods require per-concept optimization, which makes them ill-suited to deployment scenarios where the concept…",
      "url": "https://machinelearning.apple.com/research/hypertransport-amortized-conditioning",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "HyperTransport：画像生成モデルの条件付けの償却",
      "summary_ja": "微調整なしで生成モデルの特定の属性を連続的かつ解釈可能に制御できる、効率的なアクティベーション・ステアリング手法。"
    },
    {
      "lab": "Apple ML",
      "title": "FastFrames: Video Generation at Interactive Latency",
      "summary": "Autoregressive video diffusion models generate frames based on new observations and inputs, making them a promising medium for interactive visual experiences. However, existing models can be orders of magnitude too slow for fluid interaction. This paper introduces FastFrames, a family of fast autoregressive video diffusion models that achieves interactive latency without compromising quality. We profile the inference pipeline of state-of-the-art models and find that operations often treated as fixed implementation details, such as VAE decoding and KV cache updates, in fact account for over…",
      "url": "https://machinelearning.apple.com/research/fastframes-video-generation",
      "published": "2026-12-03T09:00:00+09:00",
      "title_ja": "FastFrames：インタラクティブな遅延での動画生成",
      "summary_ja": "VAEデコードやキャッシュ更新を最適化し、品質を維持したままリアルタイム対話が可能な速度で動画を生成する手法。"
    }
  ]
};
