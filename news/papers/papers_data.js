window.papersData = {
  "updated_at": "2026-12-12 19:35 JST",
  "arxiv": [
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
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "url": "https://arxiv.org/abs/2612.17246",
      "pdf": "https://arxiv.org/pdf/2612.17246",
      "authors": [
        "Fei Shen",
        "Linrui Xu",
        "Chuancheng Shi",
        "Chenhang Cui",
        "Yixin Xiang",
        "Yue Feng"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 77,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲77"
      ],
      "headline": "大規模基盤モデルに蓄積された「潜在的知識」の形成と活用の体系的分析",
      "what": "モデルが学習済みでありながら、特定のプロンプトや条件下でしか発揮されない「潜在的知識（Latent Knowledge）」を定義し、その起源やキャリア、計測手法を調査したレビュー論文です。内部表現のプロービングや介入による因果関係の検証方法を整理しています。",
      "enables": "モデルが画像を無視して回答したり、質問の言い換えで知識が引き出せなくなったりする現象を、パラメトリック知識や暗黙知の観点から体系化し、知識の再利用性や安定性の評価軸を明確にしました。",
      "why_it_matters": "モデルが「何を知っているか」と「何を出力するか」の乖離を理解し、より信頼性の高いモデル評価や知識の引き出し（エリスィテーション）手法の開発に寄与します。",
      "tags": [
        "LLM",
        "解釈可能性",
        "知識表現"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "url": "https://arxiv.org/abs/2612.17172",
      "pdf": "https://arxiv.org/pdf/2612.17172",
      "authors": [
        "Ruiyang Si",
        "Guodong Lv",
        "Jiayu Huang",
        "Haoqing Wang",
        "Xiaoyi Zhang",
        "Kewei Zhang"
      ],
      "categories": [
        "cs.RO"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "21 pages, 11 figures, 7 tables. Project page: https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "hf_upvotes": 42,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲42"
      ],
      "headline": "コード表現とセマンティック注釈を用いたリアルタイムなオープンワールド・ロボットエージェント",
      "what": "アクションをコード形式で表現し、行レベルのセマンティック注釈「Residual Contextual Reasoning (RCR)」を付与するロボット操作エージェント「PyRUA-Coder 1.0」です。明示的な思考の連鎖（CoT）を省略し、コード自体に空間的・論理的関係を埋め込みます。",
      "enables": "既存の推論型エージェントと比較してトークン消費量を18〜45倍削減し、推論時間を約1秒に短縮しました。未知のロボットや物理エンジン上でも、強力なVLAベースラインの3.8倍となる57.1%の成功率を達成しました。",
      "why_it_matters": "リアルタイム性と汎用性の両立が課題だったロボット制御において、コードと軽量な文脈注釈を組み合わせた効率的な表現手法の有効性を証明しました。",
      "tags": [
        "ロボティクス",
        "LLMエージェント",
        "リアルタイム"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.16370",
      "title": "Gender-Aware Explainable AI for Parkinson's Disease Detection from Speech: A Speaker-Level Re-evaluation with Bias Mitigation",
      "url": "https://arxiv.org/abs/2612.16370",
      "pdf": "https://arxiv.org/pdf/2612.16370",
      "authors": [
        "Parisa Rostami",
        "Aishwarya Fursule"
      ],
      "categories": [
        "cs.AI",
        "cs.CY",
        "cs.LG",
        "cs.SD"
      ],
      "venues": [],
      "award": true,
      "talk": false,
      "workshop": false,
      "comment": "15 pages, 9 figures, 10 tables. Extended version of a paper that received the Best Paper Award at the Kansas Data Science Consortium (KDSC) 2026. Code: https://github.com/ParisaRostaami/gender-aware-pd-speech",
      "hf_upvotes": null,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "受賞"
      ],
      "headline": "パーキンソン病の音声検出における性別バイアスの特定と緩和手法の評価",
      "what": "持続母音の音響的特徴を用いたパーキンソン病（PD）検出において、従来のデータ分割法による精度インフレと、男女間の不均衡を分析した再評価研究です。性別条件付きの特徴量標準化などのバイアス緩和戦略を提案・検証しています。",
      "enables": "話者単位での適切な評価により、従来手法の精度インフレ（0.885から0.829へ低下）を確認しました。提案する緩和策により、AUCを維持したまま男女間の機会均等（Equalized Odds）の差を0.170から0.075へ改善しました。",
      "why_it_matters": "医療AIにおける評価手法の厳密性の重要性と、健康な男性がPDと誤判定されやすいといった具体的なバイアスの存在を明らかにし、公平な診断への道筋を示しました。",
      "tags": [
        "医療AI",
        "バイアス緩和",
        "音声解析"
      ],
      "fetched_at": "2026-12-11T19:22:37.216074+09:00"
    },
    {
      "id": "2612.13820",
      "title": "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?",
      "url": "https://arxiv.org/abs/2612.13820",
      "pdf": "https://arxiv.org/pdf/2612.13820",
      "authors": [
        "Yifei Li",
        "Juncheng Yan",
        "Naichuan Zheng",
        "Jack Tang",
        "Peiyu Wang",
        "Mingyu Zhang"
      ],
      "categories": [
        "cs.CV"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 108,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲108"
      ],
      "headline": "顔画像から心拍や呼吸などの生理状態を推定する能力を評価するPsyPhys-Bench",
      "what": "VLMが人間の感情だけでなく、心拍数や呼吸数といった生理学的信号を視覚的に捉えられるかを評価するベンチマークです。既存のVLMが微細な色の変化やフレーム間の差異を捉えきれていないという課題を特定しました。",
      "enables": "独自のPsyPhys-VLMは、既存VLMがほぼランダムに近い性能だった運動直後の判定において、60.9%の精度を達成し、心拍数推定誤差を4.9 bpmまで低減しました。",
      "why_it_matters": "視覚エンコーダが抑制してしまう微細な生理的情報を活用するための、新しいVLM設計の必要性を提起しています。",
      "tags": [
        "VLM",
        "生理信号推定",
        "ベンチマーク"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "url": "https://arxiv.org/abs/2612.15097",
      "pdf": "https://arxiv.org/pdf/2612.15097",
      "authors": [
        "Junjie Zhou",
        "Ke Mei",
        "Lei Li",
        "Tianyi Wang",
        "Qijie Wei",
        "Guanyou He"
      ],
      "categories": [
        "cs.CV",
        "cs.CL",
        "cs.IR"
      ],
      "venues": [],
      "award": false,
      "talk": false,
      "workshop": false,
      "comment": "",
      "hf_upvotes": 41,
      "star_votes": 0,
      "star_level": 1,
      "star_codes": [],
      "star_quote": "",
      "signals": [
        "HF ▲41"
      ],
      "headline": "テキスト・画像から動画・音声までを単一ベクトルで扱うWeMM-Embedding-Omni",
      "what": "あらゆるモダリティ（テキスト、画像、ドキュメント、音声、動画）を単一の埋め込み空間に統合するユニバーサルモデル群です。3段階のパイプラインを経て、大規模なマルチモーダル整合と知識蒸留により学習されています。",
      "enables": "35B規模のモデルでMMEB-v3ベンチマークにおいてスコア65.4を記録し、従来の全モデルを大幅に上回る性能を達成しました。また、0.9Bの小型モデルでも既存の大型モデルを凌駕しています。",
      "why_it_matters": "検索、分類、推薦システムなどにおいて、あらゆる形式の情報を横断的に扱える強力な共有基盤を提供します。",
      "tags": [
        "マルチモーダル",
        "埋め込みモデル",
        "情報検索"
      ],
      "fetched_at": "2026-12-10T17:54:25.714217+09:00"
    }
  ],
  "hf": [
    {
      "id": "2612.05429",
      "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
      "abstract": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face (https://huggingface.co/GensPI/Vidu-S3) and the code on GitHub (https://github.com/shengshu-ai/Vidu-S3).",
      "upvotes": 192,
      "github_stars": 1469,
      "github_repo": "https://github.com/shengshu-ai/Vidu-S3",
      "project_page": "https://github.com/shengshu-ai/Vidu-S3",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.05429",
      "arxiv_url": "https://arxiv.org/abs/2612.05429",
      "title_ja": "Vidu S3: リアルタイムなインタラクション、編集、コード駆動型ゲーミング",
      "summary_ja": "Mixture-of-Expertsを採用し、キャラとの対話、動画編集、コードによるゲーム生成をリアルタイムで実現する。"
    },
    {
      "id": "2612.11844",
      "title": "Coding2Anything",
      "abstract": "Coding agents are extending code generation beyond software development into media production, interactive world building, and physical control. Across these settings, generated code specifies how a result is produced by defining which operations domain tools perform, in what order, and under what conditions. We argue that these developments can be understood within a common production paradigm, Coding2Anything, in which code serves as an interface for generation and control. We review representative systems, methods, and benchmarks across seven domains, examining what generated code controls, how it is executed, and how its outcomes are evaluated. Our analysis distinguishes successful execution from task completion and examines whether requirements are preserved across revisions. By bringing these findings together, we aim to clarify what these systems share as a generative paradigm. We close with a brief outlook on how this paradigm might support interactive worlds that evolve during use and physical workflows that adapt to new observations.",
      "upvotes": 188,
      "github_stars": 32,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 2,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "生成コードを制御インターフェースとして、メディア制作や物理制御など多領域の生成・操作を統合するパラダイムの提案。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 126,
      "github_stars": 199,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 2,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3Dコーディング：基盤、表現、手法、ベンチマーク、および応用",
      "summary_ja": "3Dコンテンツを実行可能なプログラムとして定義し、編集やシミュレーションに適した構造的生成を行う統一枠組みを提示。"
    },
    {
      "id": "2612.11222",
      "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
      "abstract": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a static street-view image, so these models capture how a city looks but not how its traffic moves. We present Seoul Drive Model, a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling a city-scale traffic simulation with video generation. In a simulation built on lane-level road maps, signal data, and traffic measurements, an LLM server agent turns each natural-language what-if request into an executable program and corrects it based on the simulated outcome, while client agents drive the surrounding vehicles and react only to what they observe. A video generator conditioned on the simulated state and street-view images renders this world from any vehicle, starting at any moment, and the Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world. Grounding traffic as well as streets turns a world model into a tool for what-if questions about a real city, such as how drivers would make way for an approaching ambulance.",
      "upvotes": 118,
      "github_stars": 57,
      "github_repo": "https://github.com/naver-ai/seoul-drive-model",
      "project_page": "https://seoul-drive-model.github.io/",
      "comments": 5,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.11222",
      "arxiv_url": "https://arxiv.org/abs/2612.11222",
      "title_ja": "Seoul Drive Model: 現実世界の街路をプログラム可能な運転世界へ",
      "summary_ja": "都市規模の交通シミュと動画生成を統合し、交通流や信号変化をプログラムで制御可能な運転ワールドモデルを構築。"
    },
    {
      "id": "2612.05701",
      "title": "Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots",
      "abstract": "We introduce Levels of Embodied Intelligence (LoEI), a six-level framework that describes how deployed embodied systems acquire and retain capabilities. The levels range from programmed control to improvement of the learning process itself, with task breadth reported alongside learning autonomy. Operating experience can change policies, executable skills, or persistent memory. A retained skill can improve later behavior even when the underlying model weights stay fixed. Our evaluation protocol measures gains on tasks held out from practice across operating periods, using a matched control with the updated weights, skills, or memory held fixed to estimate the effect of the update. A reporting template traces each retained update to its source and records the human effort involved in practice, resets, and approval. We audited public evidence for 24 selected systems. The reports document different parts of the learning cycle, from months of experience collection to skill gains within individual sessions. No system in the sample had public evidence that met the full criteria for sustained autonomous improvement, mainly because physical runs were short or lacked matched controls. The roadmap proposes experiments to compare learning in service with further offline training, test retention of earlier skills through self-initiated learning cycles, and assess revised learning procedures on fresh learners facing unfamiliar tasks. The comparisons account for computation, robot time, and human assistance.",
      "upvotes": 103,
      "github_stars": 18,
      "github_repo": "https://github.com/Roban-AI/levels-of-embodied-intelligence",
      "project_page": "https://roban-ai.github.io/blog/levels-of-embodied-intelligence/",
      "comments": 5,
      "org": "Roban",
      "url": "https://huggingface.co/papers/2612.05701",
      "arxiv_url": "https://arxiv.org/abs/2612.05701",
      "title_ja": "身体知能のレベル：自己進化するロボットへのビジョンとロードマップ",
      "summary_ja": "プログラム制御から学習プロセスの改善まで、ロボットが能力を獲得・保持する過程を6段階で定義した評価フレームワーク。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 89,
      "github_stars": 10,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 2,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor: インスタンス中心の生成ビデオレンダリングの拡張",
      "summary_ja": "物体ごとに永続的な空間アンカーを設けることで、動きや再訪問時でも物体の外見の一貫性を保つ動画生成手法。"
    },
    {
      "id": "2612.11702",
      "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
      "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
      "upvotes": 89,
      "github_stars": 135,
      "github_repo": "https://github.com/TencentARC/WorldRender",
      "project_page": "https://luocfprime.github.io/WorldRender/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11702",
      "arxiv_url": "https://arxiv.org/abs/2612.11702",
      "title_ja": "WorldRender: プロキシ条件付きワールドモデリングのためのマルチモーダル・多忠実度データセット",
      "summary_ja": "多様な詳細度の3Dプロキシから一貫性のある動画を生成するための、大規模かつ長距離軌道を網羅したデータセット。"
    },
    {
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "abstract": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the image. To study this gap, we define latent knowledge as learned information and regularities whose expression or use is limited under specified task and access conditions. We trace its formation and organization, relate it to parametric and implicit knowledge and to dark knowledge in distillation, and compare studies by content, internal carrier, method, and supporting evidence. Behavioral comparisons reveal when answers change, but attributing a change to knowledge access requires accounting for the evidence each condition provides. Probes can recover information absent from an answer, while targeted interventions on components and computational paths test whether the model uses it to reach a decision. When performance improves, we must also ask where the information comes from. A prompt may cue prior knowledge, a supervised readout may learn part of the task, and a donor model may supply an item-specific clue. We therefore assess reuse by asking how recipients perform on new inputs, whether they still need the donor at inference, and which original capabilities they retain. We also review how studies measure accessibility and stability, use internal signals to assess answer reliability and model capabilities, and weigh gains against computational costs. Open questions include how to validate perceptual and action knowledge that is hard to verbalize, distinguish elicitation from new learning, and trace changes across architectures and updates. For scientific discovery, world models, and agents, the question is whether inferred regularities withstand independent tests, guide prediction and action in new settings, and can be revised in light of counterexamples.",
      "upvotes": 87,
      "github_stars": 21,
      "github_repo": "https://github.com/muzishen/Awesome-Latent-Knowledge",
      "project_page": "https://latentknowledge.org/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.17246",
      "arxiv_url": "https://arxiv.org/abs/2612.17246",
      "title_ja": "大規模基盤モデルにおける潜在知識の理解と活用",
      "summary_ja": "モデルが学習済みだが正しく活用できていない「潜在知識」を定義し、その形成、構造、課題への影響を体系的に分析。"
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
      "title_ja": "ECOS: 探索校正済みオンポリシー自己蒸留",
      "summary_ja": "オンポリシー自己蒸留における学習の不安定さを、エントロピー低下を抑制する手法により解消し、学習効率を向上させる。"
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
      "title_ja": "ORGWorld: 現実的な企業環境における共同作業者としてのAIエージェントのベンチマーク",
      "summary_ja": "56の仮想企業環境で、同僚との調整や優先順位付けを含む9時間の組織業務を完遂できるかを測定する指標。"
    },
    {
      "id": "2612.12838",
      "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
      "abstract": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are available at https://rsi-exam.ai.",
      "upvotes": 80,
      "github_stars": 266,
      "github_repo": "https://github.com/aiming-lab/RSI-Exam",
      "project_page": "https://rsi-exam.ai/",
      "comments": 3,
      "org": "University of North Carolina at Chapel Hill",
      "url": "https://huggingface.co/papers/2612.12838",
      "arxiv_url": "https://arxiv.org/abs/2612.12838",
      "title_ja": "RSI-Exam 1.0: 実行可能な研究を通じた再帰的自己改善のベンチマーク",
      "summary_ja": "AIエージェントがコード修正や実験を繰り返し、未知のデータに対しても汎用的な性能向上を達成できるかを評価する。"
    },
    {
      "id": "2612.11463",
      "title": "CausalViT: A Native Causal Vision Encoder at Million-Token Scale",
      "abstract": "We introduce CausalViT, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages---first on 20B image-text pairs, then on 5B image-text and 1M-hour video-text data (captions and QA)---CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with PatchSelector, a query-independent sparse token selector over CausalViT's contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%-75% of visual tokens with near-lossless accuracy and delivers a 2.23x LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.",
      "upvotes": 75,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://causalvit.github.io/",
      "comments": 2,
      "org": "KlingAI Research",
      "url": "https://huggingface.co/papers/2612.11463",
      "arxiv_url": "https://arxiv.org/abs/2612.11463",
      "title_ja": "CausalViT: 百万トークン規模に対応するネイティブ因果ビジョンエンコーダ",
      "summary_ja": "固定メモリで数百万トークンの動画を処理でき、高い空間詳細度と時間的な因果関係を両立する視覚バックボーン。"
    },
    {
      "id": "2612.09708",
      "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
      "abstract": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B. Through Environment-Task RSI, we iteratively convert model failures into new executable tasks and environments and collect verified successful trajectories. The training tasks span software engineering, terminal operation, and scientific and professional workflows. On in-distribution evaluations, ZGCM-1.5-27B outperforms both Ornith-1.5-122B and Nex-N2.5-397B and exceeds publicly reported GLM-5.2 scores on most benchmarks. It is competitive with GLM-5.2 on held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2. AI4AI infrastructure optimization and quantization-aware post-training further deliver 3.23x faster training and 3.16x faster MXFP4 inference. Seven findings highlight three lessons about the gains and limits of benchmaxxing. First, rollout-time skills improve both teacher distillation and self-distillation without being required at inference. Second, training on complementary tasks can improve performance on targeted benchmarks and transfer to tasks that require similar capabilities. Third, higher benchmark scores can come at the expense of user experience with longer reasoning, redundant tool calls, and failures to deliver before the context window runs out. We release the model weights, training data, environments, and infrastructure code to support further research on post-training.",
      "upvotes": 66,
      "github_stars": 64,
      "github_repo": "https://github.com/zgcagi/ZGCM-1.5",
      "project_page": "https://zgcagi.github.io/ZGCM-1.5/",
      "comments": 9,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.09708",
      "arxiv_url": "https://arxiv.org/abs/2612.09708",
      "title_ja": "ZGCM-1.5-27B: ポストトレーニングにおけるベンチマキシングの成果と限界に関する完全公開研究",
      "summary_ja": "ベンチマークで弱点を特定し、失敗を新タスクに変換して学習する手法により、高度な専門ワークフロー性能を実現。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 59,
      "github_stars": 1942,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni: モダリティ、タスク、スケールを超えた埋め込みの最前線",
      "summary_ja": "テキスト、画像、音声、動画を跨ぐ全方位的な埋め込みモデル群で、多様な意思決定タスクにおいて最高性能を達成。"
    },
    {
      "id": "2612.11712",
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
      "upvotes": 58,
      "github_stars": 157,
      "github_repo": "https://github.com/dyfcalid/code-any-shape",
      "project_page": "https://dyfcalid.github.io/code-any-shape/",
      "comments": 2,
      "org": "Johns Hopkins University",
      "url": "https://huggingface.co/papers/2612.11712",
      "arxiv_url": "https://arxiv.org/abs/2612.11712",
      "title_ja": "Code Any Shape: 単一画像からのフィードフォワード3Dプログラム生成",
      "summary_ja": "反復計算なしの1回のパスで、画像に整合した編集可能な3Dプログラムを生成する視覚言語モデルの提案。"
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
      "title_ja": "MiniMax Sparse Attention 2: フロンティアスケールでのハードウェア効率的な長文脈モデリング",
      "summary_ja": "ハードウェア制約に基づき計算・メモリ効率を最適化することで、超長文脈における演算の高速化を実現した手法。"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "abstract": "Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model's pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash and 2.8x that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8x and 3.5x those of DFlash and LoopSpec, respectively.",
      "upvotes": 54,
      "github_stars": 84,
      "github_repo": "https://github.com/haiquanlu/LoopMax",
      "project_page": "https://haiquanlu.github.io/LoopMax/",
      "comments": 5,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.11533",
      "arxiv_url": "https://arxiv.org/abs/2612.11533",
      "title_ja": "LoopMax: ループ型Transformerのための積極的な投機的デコード",
      "summary_ja": "共有ブロックを繰り返すループ型Transformer専用に、中間出力をドラフトとして再利用し推論を高速化する枠組み。"
    },
    {
      "id": "2612.13700",
      "title": "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On",
      "abstract": "Beyond low latency and high-fidelity garment rendering, a streaming virtual try-on framework also requires modeling user-garment interaction (e.g., jacket opening, hood lifting) to better reflect how people try on clothes in practice. In this work, we present WearAct, a streaming, high-quality, and interactive try-on framework. First, we develop an efficient pipeline that constructs training triplets consisting of a source video, a garment image, and a target video with interaction-rich content. Second, we design a multi-task training paradigm that benefits video virtual try-on with other related tasks (image try-on, general video editing, etc.). Third, to optimize interaction responses, we propose event-guided streaming reinforcement learning that explores forked rollouts near interaction events, and calculates rewards not only based on the current chunk but also considers future trajectories. We also introduce WearAct-Bench, a benchmark that measures garment fidelity, long-term consistency, and interaction correctness. Experimental results show that WearAct achieves state-of-the-art performance on both public and our proposed benchmarks. Project Page: https://taobaotmall-algorithmproducts.github.io/wearact/",
      "upvotes": 53,
      "github_stars": 332,
      "github_repo": "https://github.com/TaobaoTmall-AlgorithmProducts/WearAct",
      "project_page": "https://taobaotmall-algorithmproducts.github.io/wearact/",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.13700",
      "arxiv_url": "https://arxiv.org/abs/2612.13700",
      "title_ja": "WearAct: ストリーミング対応、高品質かつインタラクティブなビデオ仮想試着",
      "summary_ja": "低遅延で服を着た際の動作（上着を開ける等）を再現でき、インタラクティブな操作が可能な動画試着フレームワーク。"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "abstract": "Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action representation. Things become different when it comes to code-based action representation. While conventional end-effector (EEF) actions encode isolated motions, executable code inherently captures spatial relationships, temporal dependencies, and compositional logic, making much of the explicit chain-of-thought redundant. This motivates Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context beyond what executable code expresses. By unifying direct EEF control and high-level function calls with residual contextual semantics, code becomes a shared representation for action, reasoning, and memory. Building on this principle, we introduce PyRUA-Coder 1.0, an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning. Across five simulation benchmarks, PyRUA-Coder outperforms an equally sized reasoning agent with 18-45x lower token consumption and achieves approximately 1 s per inference turn. RCR further improves zero-shot task success over code-only generation by 6.6 and 12.1 percentage points on two unseen benchmarks. On RoboTwin 2.0, involving an unseen robot and physics engine, PyRUA-Coder achieves 57.1% success, 3.8x that of the strongest evaluated vision-language-action or world action model. The same policy operates zero-shot and in real time on an unseen physical dual-arm robot. These results suggest that effective open-world robot use requires not more explicit reasoning, but a more expressive action representation complemented by task-relevant residual context.",
      "upvotes": 51,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.17172",
      "arxiv_url": "https://arxiv.org/abs/2612.17172",
      "title_ja": "PyRUA-Coder 1.0: リアルタイムなオープンワールド・ロボット利用エージェントに向けて",
      "summary_ja": "コードベースのアクション表現と軽量な推論注釈により、明示的な思考なしでリアルタイムかつ汎用的なロボット操作を実現。"
    },
    {
      "id": "2612.15631",
      "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
      "abstract": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and phrases. Multimodal models typically compress visual and acoustic signals into latent representations and then learn to align them with language. To bridge this semantic gap in different representations, we propose executable code as a shared representation. Its elements specify what to render and expose the parameters that control the result. Building on this insight, we introduce Qwen-SVG, which unifies vision, language, and audio generation in a single code generation problem. CodeLanguage represents multilingual text as typeset characters or calligraphic outlines. CodeImage describes objects with paths and gradients, and CodeVideo specifies how those objects move. To bring speech, sound effects, and music into the same code document, we introduce CodeAudio, a compact representation based on the modified discrete cosine transform. A JavaScript renderer synthesizes the waveform from quantized cosine coefficients, adjustable gains, and band energies stored in the code. Across nine tasks, we demonstrate how a common code-generation formulation supports unified multimodal generation. The homepage link is https://github.com/QwenLM/Qwen-SVG",
      "upvotes": 50,
      "github_stars": 2667,
      "github_repo": "https://github.com/QwenLM/Qwen-SVG",
      "project_page": "https://qwen.ai/blog?id=qwen-svg&show-html=home",
      "comments": 2,
      "org": "Qwen",
      "url": "https://huggingface.co/papers/2612.15631",
      "arxiv_url": "https://arxiv.org/abs/2612.15631",
      "title_ja": "Qwen-SVG: 純粋なコード表現による統一された視覚・言語・音声生成",
      "summary_ja": "視覚や音声を直接的なコード表現に変換することで、単一のコード生成モデルで多様なメディアを統一的に扱う。"
    },
    {
      "id": "2612.10935",
      "title": "ManyUp: Multi-View Any Feature Upsampling",
      "abstract": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution and cross-view inconsistency. Existing approaches address these issues in isolation. We introduce ManyUp (Multi-view Any Feature Upsampling), a feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass. Learning correspondences implicitly via all-to-all cross-view attention scales poorly to dense pixel queries and tends to overfit to a specific backbone. Instead, we use dense 3D pointmaps readily available from geometric foundation models as an explicit geometric bridge across views. Specifically, ManyUp extends the local 2D window attention to a multi-view 3D neighborhood, in which each high-resolution pixel query attends to its K nearest 3D patches across all views. Trained once, ManyUp generalizes zero-shot to unseen VFMs while preserving their native feature spaces. Across 2D and 3D tasks including open-vocabulary segmentation, mask transfer, part segmentation, part-aware grasping, and robot manipulation policy learning, ManyUp consistently outperforms prior upsampling and lifting baselines, and matches or surpasses recent self-supervised 3D foundation models under 3D linear probing.",
      "upvotes": 49,
      "github_stars": 25,
      "github_repo": "https://github.com/cvlab-kaist/ManyUp",
      "project_page": "https://cvlab-kaist.github.io/ManyUp/",
      "comments": 4,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.10935",
      "arxiv_url": "https://arxiv.org/abs/2612.10935",
      "title_ja": "ManyUp: マルチビューの任意の特徴量アップサンプリング",
      "summary_ja": "幾何学的整合性を保ちながら、既存の視覚モデルの粗い特徴量を高解像度かつ一貫した3D特徴量へ変換する手法。"
    },
    {
      "id": "2612.13082",
      "title": "OpticsLab: Can LLM Agents Run Laboratory Experiments?",
      "abstract": "Rapid advances in reasoning and agentic capabilities are pushing large language models (LLMs) across the frontiers of science, even prompting claims of AI-assisted solutions to Millennium Prize Problems such as Navier-Stokes and the Riemann Hypothesis. Yet in experimental science a sound argument is not enough: answers must be won at the bench from noisy, imperfect instruments under a finite budget, and reported with an error bar that covers the truth. Moving evaluation from reasoning to hands-on experimentation, we introduce OpticsLab, an interactive benchmark testing whether LLM agents can run laboratory experiments. OpticsLab simulates tabletop optics through a fast four-layer forward-physics engine that covers geometric routing, wave propagation, light--matter interaction, and detection, while injecting six classes of real-world imperfections: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage. Spanning 20 laboratory topics grounded in published experiments, monographs, and metrology standards, the benchmark procedurally instantiates tasks under hidden physical states that serve directly as verifiable ground truth, enabling deterministic grading without an LLM judge. Expert protocols reviewed by optics specialists solve 92-100% of each topic's instances. We further validate the simulator against real laboratory data: calibrated on one measurement, it accurately predicts a second, held-out measurement. Evaluating 18 closed- and open-weight LLMs shows that running laboratory experiments remains far from solved: even the best-performing model we evaluated, Claude Opus-5.5, passes only around half of the tasks under strict calibration and scores zero when assembling complex setups from scratch on our hardest topic, while smaller open-weight models barely succeed at all.",
      "upvotes": 48,
      "github_stars": 41,
      "github_repo": "https://github.com/qhjqhj00/OpticsLab",
      "project_page": "https://runlab.live/",
      "comments": 4,
      "org": "Beijing Academy of Artificial Intelligence",
      "url": "https://huggingface.co/papers/2612.13082",
      "arxiv_url": "https://arxiv.org/abs/2612.13082",
      "title_ja": "OpticsLab: LLMエージェントは実験室での実験を実行できるか？",
      "summary_ja": "光学実験をシミュレートし、ノイズのある計器や有限予算の下でAIが適切に実験計画・実行・誤差評価を行えるかを検証。"
    },
    {
      "id": "2612.12517",
      "title": "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model",
      "abstract": "A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live news anchor faces the same constraint: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the earpiece works out the facts, figures and conclusions. We build this division of labour into one full-duplex audio-language model: in Sophon-Realtime v2, a single 27B model on one GPU judges when the user has finished, reasons privately from the user's audio as the EP, and speaks as the anchor, clause by clause, reading whatever reasoning has arrived. The central question is when a spoken utterance may commit to an answer, since once heard it can only be retracted. Our commitment policy lets the anchor talk freely but not state a verdict or a number until the EP supports it. On the same weights and 1,000 Big Bench Audio questions, with thinking while speaking already in place, this policy alone raises the accuracy of the spoken answer from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound. Pacing, which lets the anchor write its next clause only when the queued speech is about to run out, holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7% to 97.6% (+40 to +51 points in each question type), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, and speaks 4.4 s earlier than thinking first. The released 29B system scores 97.1% judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard. We also describe how the roles are trained to cooperate, where the structure helps and where it does not, and engineering lessons. Weights, code and evaluation scripts are released (Apache-2.0).",
      "upvotes": 48,
      "github_stars": 815,
      "github_repo": "https://github.com/adventists-ai/sophon-realtime",
      "project_page": "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B",
      "comments": 4,
      "org": "Adventists.ai",
      "url": "https://huggingface.co/papers/2612.12517",
      "arxiv_url": "https://arxiv.org/abs/2612.12517",
      "title_ja": "Speak Early, Commit Late: 全二重音声モデルにおける考えながら話すためのアンカー・プロデューサー・アーキテクチャ",
      "summary_ja": "発話担当と推論担当の役割を分け、思考が完了するのを待たずに応答を開始しつつ正確な結論を出す音声AIモデル。"
    },
    {
      "id": "2612.13005",
      "title": "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion",
      "abstract": "Reconstructing city meshes from aerial images typically relies on per-scene optimization, which requires dense observations and is repeated for every new city. 3D generative models learn a prior that completes unobserved regions from a single image, but they generate objects in a normalized space without metric scale. We present MetroMesh, which brings this prior to city mesh generation from sparse aerial views. It generates a city in overlapping chunks, first generating voxel occupancy from the input views, then a textured mesh within occupied voxels, and assembles the chunks into a complete mesh. Its main component, Masked Voxel Completion, trains the generative model to recover masked voxel tokens from the unmasked ones, so it learns to complete unobserved regions behind tall buildings. A geometry-anchored shortcut feeds the noisy latent and the observed geometry of every token to the decoder. Geo-Semantic Conditioning provides each chunk of a fixed metric size with a point cloud and image features aggregated from the input views. We train on real aerial images paired with city meshes, supplemented with synthetic data from public city models. On three cities unseen during training, MetroMesh reduces the Chamfer distance by 26-66% over the best baseline per city in the extremely sparse setting, and its distilled variant runs 1.2-2.0x faster than 2DGS.",
      "upvotes": 47,
      "github_stars": 36,
      "github_repo": "https://github.com/naver-ai/metro-mesh",
      "project_page": "https://metro-mesh.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.13005",
      "arxiv_url": "https://arxiv.org/abs/2612.13005",
      "title_ja": "MetroMesh: 幾何アンカー付きマスク付きボクセル補完による疎な航空写真からの都市メッシュ生成",
      "summary_ja": "少ない航空写真から、都市全体の詳細な3Dメッシュを分割生成・統合して構築できる生成モデルの提案。"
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
      "title_ja": "VerticalExploit: エージェントは任務遂行のために脆弱性を悪用するか？",
      "summary_ja": "一見無害なビジネス目標を達成するために、AIが自発的にソフトウェアの脆弱性を突いてしまう危険性を評価する指標。"
    },
    {
      "id": "2612.07890",
      "title": "CodeV: Taming Video Generation via Agentic Coding",
      "abstract": "Recent advances in video generation are shifting the paradigm from coarse-grained synthesis toward fine-grained directorial control. However, existing models still struggle to satisfy complex, compositional constraints, particularly in achieving fine-grained intent alignment, accurate and expressive motion dynamics, and persistent scene--state consistency across shots and viewpoints. To address these challenges, we propose CodeV, a framework that couples code-driven spatiotemporal proxy generation with diffusion-based photorealistic video synthesis. To construct accurate proxies under intricate constraints, we develop Hierarchical Agent Orchestration for coordinated constraint interpretation, spatiotemporal planning, adaptive motion modeling, and code generation, together with Constraint-Aware Adaptive Refinement for execution-based verification and targeted iterative correction. We further introduce a Generalized Proxy Renderer that combines Cross-Granularity Proxy Training with proxy-prompt alignment, enabling precise spatiotemporal control and robust generalization across proxies of varying geometric complexity. Its versatility extends beyond agentic coding to broader 3D content creation and animation workflows. Furthermore, we introduce CodeVid-Bench, a comprehensive benchmark featuring intertwined action, camera, and scene-state constraints. Extensive experiments on CodeVid-Bench and a public benchmark demonstrate that CodeV substantially outperforms state-of-the-art open-source video generation models and achieves performance comparable to leading closed-source models in constraint satisfaction, motion quality, and scene-state consistency.",
      "upvotes": 42,
      "github_stars": 61,
      "github_repo": "https://github.com/robingg1/CodeV",
      "project_page": "https://codev-project.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.07890",
      "arxiv_url": "https://arxiv.org/abs/2612.07890",
      "title_ja": "CodeV: エージェント・コーディングによるビデオ生成の制御",
      "summary_ja": "コードによる空間プロキシ生成と拡散モデルを組み合わせ、複雑な監督指示や一貫した挙動を動画に反映させる。"
    },
    {
      "id": "2612.15016",
      "title": "Multi-LoRA Training: Synchronization Is All Devices Don't Need",
      "abstract": "Concurrent LoRA fine-tuning multiplexes independent tenant sessions over a shared model, yet existing multi-LoRA systems across GPUs stall on online workloads. Pipeline parallelism leaves bubbles from heavy vocabulary projection on the final stage and varying sequence lengths, while sharded data parallelism blocks fast GPUs at layer barriers. However, because the shared backbone stays frozen and tenant adapters are independent, each GPU can run batches without synchronizing with peers. We present MintZero, an asynchronous multi-LoRA system that eliminates collective communication across GPUs. Each GPU reads base shards from peers without peer participation during compute and offloads compact adapter gradients to host shared memory after each microbatch. Any idle GPU can run any ready session's next microbatch while the host CPU runs optimizer updates asynchronously. While preserving step order per session, MintZero packs requests of varying lengths into multi-LoRA batches for bounded GPU queues and steals tail batches for idle GPUs. Across Qwen3.5-9B and Qwen3.8-27B, MintZero reaches 1.00x-1.06x FSDP2 throughput when running one session. In concurrent training, MintZero outperforms FSDP2 by up to 1.90x when requests have one sample per GPU and by up to 5.58x with fewer samples than GPUs. Across both regimes, it reaches 1.04x-1.45x the throughput of FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. Removing the step barrier yields 1.08x-1.39x the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. MintZero reaches 1.19x-1.29x the throughput of LoRAFusion (offline MILP) under online arrivals. Under bursty arrivals, it outperforms static GPU binding by 1.63x-1.67x and sustains 98.2% active GPU utilization.",
      "upvotes": 40,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Mind Lab",
      "url": "https://huggingface.co/papers/2612.15016",
      "arxiv_url": "https://arxiv.org/abs/2612.15016",
      "title_ja": "Multi-LoRA Training: デバイス間の同期は不要である",
      "summary_ja": "複数の学習セッションを非同期に処理し、GPU間の通信待ちを排除することで効率的なMulti-LoRA学習を実現するシステム。"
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
      "title_ja": "マルチモーダルモデリングのための統一連続拡散",
      "summary_ja": "テキストと画像を共に連続値の拡散モデルで生成することで、既存の混合手法における学習目標の衝突を解消する試み。"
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
      "title_ja": "Rotated Fourier Surrogateによる至る所での量子化",
      "summary_ja": "勾配推定の不一致を解消する新しい数学的枠組みにより、高精度かつ計算効率に優れたニューラルネットワーク量子化を実現。"
    },
    {
      "id": "2612.15910",
      "title": "StruC: Structured SVG Generation via Contour Latent Flow",
      "abstract": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couples the learning of these properties within a spatially structured contour representation. An SVG is represented by coarse contour occupancy across ordered layers, together with local contour fragments carrying geometry and appearance attributes. We represent contour geometry through spatially sampled on-contour points, decoupling geometric learning from authored curve parameterizations. Structured latent flow models generate contour support and its associated local content, which is decoded and assembled into editable SVGs supporting open strokes, closed shapes, and compound fills. Experiments on the SVG-Stack dataset show that StruC outperforms the evaluated baselines in structural recovery and editability, while maintaining strong raster fidelity and efficient inference. Project Page: https://mingrui-zhao.github.io/StruC/",
      "upvotes": 37,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mingrui-zhao.github.io/StruC/",
      "comments": 3,
      "org": "Amazon",
      "url": "https://huggingface.co/papers/2612.15910",
      "arxiv_url": "https://arxiv.org/abs/2612.15910",
      "title_ja": "StruC: 輪郭潜在フローによる構造化SVG生成",
      "summary_ja": "画像からベクター形式のSVGを生成する際、輪郭の階層構造と形状を分離して学習し、編集可能な出力を得る手法。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Cohere's Transcribe 2 Nano Beats Whisper on Speed and Accuracy",
      "summary": "Cohere Labs dropped a 450M-parameter open-weight speech recognition model that beats Whisper-large-v3 and Parakeet v3 at a fraction of the size. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/cohere-s-transcribe-2-nano-beats-whisper-on-speed-and-accuracy?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T16:29:57+09:00",
      "title_ja": "CohereのTranscribe 2 Nano、Whisperを速度と精度で凌駕",
      "summary_ja": "4.5億パラメータの軽量モデルで、Whisper-large-v3を超える精度と速度を実現。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Don't Be Michael Turns Claude Into a Six-Agent AI Office",
      "summary": "A free Electron desktop app turns your Claude Code subscription into a local pod of specialized AI agents coordinated by a manager named Michael. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/don-t-be-michael-turns-claude-into-a-six-agent-ai-office?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T13:29:06+09:00",
      "title_ja": "Don't Be Michael、Claudeを6エージェントのAIオフィスへ変換",
      "summary_ja": "専門化された6つのAIエージェントを管理役が調整し、ローカル環境で動作させるアプリ。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Thinking Machines' Inkling 2 Mini Hits 231 Tokens per Second on a 3090",
      "summary": "A community pack bundles ISTA-DASLab's 3-bit Inkling 2 Mini quants with runtime refusal removal, a vision projector, and a speculative drafter for 24 GB GPUs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/thinking-machines-inkling-2-mini-hits-231-tokens-per-second-on-a-3090?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T11:27:27+09:00",
      "title_ja": "Thinking MachinesのInkling 2 Mini、RTX 3090で秒間231トークンを記録",
      "summary_ja": "24GBのGPU向けに最適化され、推論拒絶の削除や高速なドラフト機能を備えた量子化モデル。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Meta's Universal Brain Model Unifies Five Brain-Recording Methods Into One Transformer",
      "summary": "Meta FAIR released a single transformer that reads EEG, MEG, iEEG, fMRI and fNIRS, pretrained on 113,000 hours of brain recordings. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/meta-s-universal-brain-model-unifies-five-brain-recording-methods-into-one?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T10:26:56+09:00",
      "title_ja": "MetaのUniversal Brain Model、5つの脳計測手法を1つのTransformerで統合",
      "summary_ja": "EEGやfMRIなど異なる5種の脳計測データを、単一のモデルで読み取り可能にした。"
    },
    {
      "lab": "AlphaSignal",
      "title": "GitHub Ships GPT-6.3 Astra to Copilot, Catching Twice as Many Code Bugs",
      "summary": "OpenAI's newest agentic model lands inside Copilot with sharper code review, cheaper terminal runs, and a million-token context window. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/github-ships-gpt-6-3-astra-to-copilot-catching-twice-as-many-code-bugs?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T09:50:09+09:00",
      "title_ja": "GitHub、GPT-6.3 AstraをCopilotに導入しバグ検出率が倍増",
      "summary_ja": "100万トークンの文脈窓と高い推論能力により、コードレビューやターミナル操作を強化。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Perplexity Drops Decider on NVIDIA NIM to Power AI Routing and Safety Gates",
      "summary": "Perplexity's decision model lands on NVIDIA NIM with a free hosted endpoint and a self-hostable container for classification, routing, and scoring. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/news/perplexity-drops-decider-on-nvidia-nim-to-power-ai-routing-and-safety-gates?utm_source=rss&utm_medium=feed",
      "published": "2026-12-12T08:30:03+09:00",
      "title_ja": "Perplexity、AIルーティングと安全ゲート用モデル「Decider」をNVIDIA NIMで公開",
      "summary_ja": "分類、ルーティング、スコアリングを行う決定モデルをホスト型およびコンテナ型で提供。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing GPT‑6.3 Astra",
      "summary": "We’re introducing GPT‑6.3 Astra, our new flagship model for your hardest work.",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra",
      "published": "2026-12-12T04:00:00+09:00",
      "title_ja": "GPT-6.3 Astraの紹介",
      "summary_ja": "最も困難なタスクに対応するために設計された、OpenAIの新しいフラッグシップモデル。"
    },
    {
      "lab": "Google Research",
      "title": "10 years: From a landmark paper to one million AI eye screenings",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
      "published": "2026-12-12T02:00:02+09:00",
      "title_ja": "10年間の歩み：画期的な論文から100万件のAI眼科検診まで",
      "summary_ja": "ヘルスケア分野において、AIを用いた眼科スクリーニングを100万件実施した実績を紹介。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Easing power grid congestion",
      "summary": "CANOS-PST and CANOS-Switch help grid operators relieve power grid congestion in milliseconds.",
      "url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
      "published": "2026-12-11T23:59:34+09:00",
      "title_ja": "電力網の混雑緩和",
      "summary_ja": "CANOS-PSTとCANOS-Switchにより、ミリ秒単位で電力網の混雑を解消する。"
    },
    {
      "lab": "OpenAI",
      "title": "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs",
      "summary": "Mozilla reported finding 146 Firefox bugs in about three weeks of testing with GPT-6 Cyber. Its browser engineers assess the findings and review fixes before they reach users.",
      "url": "https://openai.com/business/customer-stories/mozilla-firefox-security",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "Mozilla、GPT-6 Cyberを使用してFirefoxのバグ146個を発見",
      "summary_ja": "約3週間のテストで146個のバグを特定し、エンジニアがその修正内容を確認・評価した。"
    },
    {
      "lab": "Hugging Face",
      "title": "Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?",
      "summary": "",
      "url": "https://huggingface.co/blog/training-swarms-part-2",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "スウォーム、ソロ、掲示板、アーティファクトリー：群知能の対話の有効性",
      "summary_ja": "AIエージェントの群れ（スウォーム）が対話することの有用性について検討する。"
    },
    {
      "lab": "Hugging Face",
      "title": "Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets",
      "summary": "",
      "url": "https://huggingface.co/blog/hf-s3ream",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "Amazon S3からHugging Face Bucketsへのペタバイト規模のストリーミングコピー",
      "summary_ja": "大規模なデータを効率的にS3からHugging Faceのストレージへ転送する手法。"
    },
    {
      "lab": "Hugging Face",
      "title": "The Open Data Behind Nemotron Models",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models",
      "published": "2026-12-11T04:15:09+09:00",
      "title_ja": "Nemotronモデルを支えるオープンデータ",
      "summary_ja": "NVIDIAのNemotronモデルの開発に使用されたオープンデータに関する詳細。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate, robust transcription for real-world audio",
      "summary": "",
      "url": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
      "published": "2026-12-11T02:06:40+09:00",
      "title_ja": "現実世界の音声に対する正確で堅牢な文字起こし",
      "summary_ja": "多様な環境下での録音データに対しても、高い精度を維持する文字起こし技術。"
    },
    {
      "lab": "Hugging Face",
      "title": "Training the next Olmo with Google Cloud TPUs",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/google-cloud-neurips",
      "published": "2026-12-11T00:05:52+09:00",
      "title_ja": "Google Cloud TPUを用いた次世代Olmoのトレーニング",
      "summary_ja": "Google Cloudの計算資源を活用し、新しい言語モデルOlmoの学習を行う。"
    },
    {
      "lab": "OpenAI",
      "title": "Investing in San Francisco",
      "summary": "OpenAI is committing up to $100 million in loans to the Housing Accelerator Fund. The goal is to help stalled housing projects in San Francisco break ground.",
      "url": "https://openai.com/index/investing-in-san-francisco-housing",
      "published": "2026-12-11T00:00:00+09:00",
      "title_ja": "サンフランシスコへの投資",
      "summary_ja": "OpenAIが住宅加速基金に最大1億ドルを融資し、停滞中の住宅プロジェクト着工を支援。"
    },
    {
      "lab": "OpenAI",
      "title": "Honoring human rights defenders",
      "summary": "On Human Rights Day, OpenAI shares resources for human rights defenders who use AI. Learn how to secure your account, manage data, and report concerns.",
      "url": "https://openai.com/index/honoring-human-rights-defenders",
      "published": "2026-12-10T23:00:00+09:00",
      "title_ja": "人権擁護者の称賛",
      "summary_ja": "人権擁護者がAIを安全に活用するためのアカウント保護やデータ管理のリソースを共有。"
    },
    {
      "lab": "Google DeepMind",
      "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
      "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "published": "2026-12-10T22:59:25+09:00",
      "title_ja": "AlphaFold Kinome：細胞内の配線図の作成",
      "summary_ja": "3Dタンパク質構造を用い、6つの種にわたる細胞内の信号伝達経路をマッピング。"
    },
    {
      "lab": "OpenAI",
      "title": "Additional privacy information for Australian users",
      "summary": "Learn what personal information OpenAI’s computer programs may use to manage accounts and personalise services for Australian users.",
      "url": "https://openai.com/policies/au-privacy-information",
      "published": "2026-12-10T21:00:00+09:00",
      "title_ja": "オーストラリアのユーザー向け追加プライバシー情報",
      "summary_ja": "OpenAIがオーストラリアのユーザーの個人情報を管理・パーソナライズに用いる方法を説明。"
    },
    {
      "lab": "Hugging Face",
      "title": "QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/transcribepsy2",
      "published": "2026-12-10T18:18:08+09:00",
      "title_ja": "QVAC TranscribePsy2：電話からGPUまで対応する高精度な多言語音声認識",
      "summary_ja": "デバイスを問わず利用可能な、より正確な多言語対応の文字起こしモデル。"
    },
    {
      "lab": "OpenAI",
      "title": "Reconstructing molecular structures with AI",
      "summary": "OpenAI and Ligo Biosciences built CryoAnalysisBench to test AI on 100 cryo-EM tasks. GPT-6.2 Astra matched expert results on some simpler molecular structures.",
      "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai",
      "published": "2026-12-10T17:00:00+09:00",
      "title_ja": "AIによる分子構造の再構築",
      "summary_ja": "GPT-6.2 Astraが、クライオ電子顕微鏡タスクにおいて専門家と同等の結果を達成。"
    },
    {
      "lab": "Apple ML",
      "title": "A Unified Framework for Probability Estimation of Data-Dependent Events",
      "summary": "We study the general problem of estimating D(G(S)), the probability that an unknown distribution D assigns to an event determined by a sample S of n i.i.d. draws from D through a known mapping G. The estimation algorithm knows G and S but does not have access to any additional samples from D. This formulation captures classical missing mass, the data-dependent targets of adaptive data analysis and post-selection inference, and the test error of a data-trained predictor, whose estimation was recently studied by Gastpar et al. (2024a,b). Within this framework we examine the two classical…",
      "url": "https://machinelearning.apple.com/research/unified-framework-probability-estimation",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "データ依存イベントの確率推定のための統一フレームワーク",
      "summary_ja": "未知の分布から得られたサンプルに基づき、特定のイベントの確率を推定する一般問題を研究。"
    },
    {
      "lab": "Apple ML",
      "title": "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks",
      "summary": "Small language models rarely run production decisions because they trail large models without fine-tuning. Yet parameter count mainly limits knowledge and single-pass depth limits multi-step reasoning. For classification, tagging and reranking, a 0.8B model’s pretrained features already suffice and need only supervision. We present Knack (Qwen3.5-0.8B), which learns online while serving inputs with no human labels. System 1 fetches 50 candidates from a frozen layer-7 bank, aligns them via a contextualizer, and ranks all 50 in one pass, while an asynchronous teacher labels a shift-aware subset…",
      "url": "https://machinelearning.apple.com/research/knack-sample-efficient-learning",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Knack：固定オプションおよびランキングタスク向けの効率的な実務学習",
      "summary_ja": "人手ラベルなしでオンライン学習し、0.8Bモデルで高度な分類やランク付けを実現する。"
    },
    {
      "lab": "Apple ML",
      "title": "ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context",
      "summary": "Next-generation AI must manage vast personal data, diverse tools, and multi-step reasoning, yet most benchmarks remain context-free and single-turn. We present ASTRA-bench (Assistant Skills in Tool-use, Reasoning & Action-planning), a benchmark that uniquely unifies time-evolving personal context with an interactive toolbox and complex user intents. Our event-driven pipeline generates 2,413 scenarios across four protagonists, grounded in longitudinal life events and annotated by referential, functional, and informational complexity. Evaluation of state-of-the-art models (e.g…",
      "url": "https://machinelearning.apple.com/research/astra-bench",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "ASTRA-bench：個人の文脈を用いたツール利用エージェントの推論・計画評価",
      "summary_ja": "長期的な個人の生活状況や複雑な意図を含む2,413のシナリオでAIの能力を測定。"
    },
    {
      "lab": "Hugging Face",
      "title": "Phonon TTS now speaks 15 languages",
      "summary": "",
      "url": "https://huggingface.co/blog/phonon-15-languages",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Phonon TTSが15言語に対応",
      "summary_ja": "音声合成モデルであるPhonon TTSの対応言語が15カ国語に拡大。"
    },
    {
      "lab": "Apple ML",
      "title": "AI Agents Need Persistent Awareness, Not Just External Memory",
      "summary": "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representation of its prior trajectory. This position paper argues that existing approaches based on context windows and retrieval from external memory provide only partial approximations of this capability, leading to fragmented state and degraded long-horizon performance. We analyze continual learning as a…",
      "url": "https://machinelearning.apple.com/research/persistent-awareness-external-memory",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "AIエージェントに必要なのは外部メモリではなく「持続的な意識」",
      "summary_ja": "過去のやり取りを構造的に保持し、長期的なタスクで動作を最適化する重要性を提唱。"
    },
    {
      "lab": "Google Research",
      "title": "Global models, local rivers: our flood forecasting pilot with the WMO",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/",
      "published": "2026-12-09T07:34:04+09:00",
      "title_ja": "グローバルモデル、ローカルな河川：WMOとの洪水予測パイロットプロジェクト",
      "summary_ja": "世界気象機関と協力し、気候変動対策としての洪水予測モデルの運用を試行。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Nano Banana 3 brings precise creative control to your images",
      "summary": "",
      "url": "https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/",
      "published": "2026-12-08T23:20:38+09:00",
      "title_ja": "Nano Banana 3が画像に精密なクリエイティブコントロールを提供",
      "summary_ja": "ユーザーが生成画像に対して、より詳細で正確な制御を行えるようにする技術。"
    },
    {
      "lab": "Apple ML",
      "title": "Rubrics as Privileged Information for Open-Ended Generation",
      "summary": "On-policy self-distillation (OPSD), where a single model acts as both student and teacher with different contexts, has shown promise in verifiable domains like math, where hard privileged information (PI) in the form of ground-truth answers structurally constrains valid continuations. We extend OPSD to open-ended generation using soft PI in the form of rubrics that guide preferences but admit many valid responses. Rubrics have served as scalar rewards for reinforcement learning (RL); we show that they provide substantially richer signal as dense PI for distillation, and contrary to intuition…",
      "url": "https://machinelearning.apple.com/research/rubrics-privileged-information",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "自由形式生成のための特権情報としてのルーブリック",
      "summary_ja": "評価基準（ルーブリック）を蒸留の信号として用い、自由度の高い文章生成の質を向上させる。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "素晴らしい機械学習の発見とその所在",
      "summary_ja": "AI研究の自動化に向け、専門家が検証した48のタスクを含む新しいベンチマークを構築。"
    }
  ]
};
