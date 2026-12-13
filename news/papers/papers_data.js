window.papersData = {
  "updated_at": "2026-12-13 17:42 JST",
  "arxiv": [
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
    }
  ],
  "hf": [
    {
      "id": "2612.05429",
      "title": "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
      "abstract": "We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face (https://huggingface.co/GensPI/Vidu-S3) and the code on GitHub (https://github.com/shengshu-ai/Vidu-S3).",
      "upvotes": 196,
      "github_stars": 1527,
      "github_repo": "https://github.com/shengshu-ai/Vidu-S3",
      "project_page": "https://github.com/shengshu-ai/Vidu-S3",
      "comments": 3,
      "org": "Tsinghua University",
      "url": "https://huggingface.co/papers/2612.05429",
      "arxiv_url": "https://arxiv.org/abs/2612.05429",
      "title_ja": "Vidu S3: リアルタイムの相互作用、編集、コード駆動型ゲーミング",
      "summary_ja": "Mixture-of-Expertsにより、1080p動画でのリアルタイムなキャラ対話や編集、コード駆動のゲーム生成を実現するモデル群。"
    },
    {
      "id": "2612.11844",
      "title": "Coding2Anything",
      "abstract": "Coding agents are extending code generation beyond software development into media production, interactive world building, and physical control. Across these settings, generated code specifies how a result is produced by defining which operations domain tools perform, in what order, and under what conditions. We argue that these developments can be understood within a common production paradigm, Coding2Anything, in which code serves as an interface for generation and control. We review representative systems, methods, and benchmarks across seven domains, examining what generated code controls, how it is executed, and how its outcomes are evaluated. Our analysis distinguishes successful execution from task completion and examines whether requirements are preserved across revisions. By bringing these findings together, we aim to clarify what these systems share as a generative paradigm. We close with a brief outlook on how this paradigm might support interactive worlds that evolve during use and physical workflows that adapt to new observations.",
      "upvotes": 194,
      "github_stars": 40,
      "github_repo": "https://github.com/OpenDCAI/Coding2Anything",
      "project_page": "https://arxiv.org/abs/2612.11844",
      "comments": 2,
      "org": "OpenDCAI",
      "url": "https://huggingface.co/papers/2612.11844",
      "arxiv_url": "https://arxiv.org/abs/2612.11844",
      "title_ja": "Coding2Anything",
      "summary_ja": "コードを生成と制御のインターフェースとし、メディア制作から物理制御まで多領域に展開する共通の制作パラダイムを提唱。"
    },
    {
      "id": "2612.17181",
      "title": "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications",
      "abstract": "Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 datasets and 71 benchmarks, identify four factors that make reported scores hard to compare (execution filtering, extra target cues, shared procedural templates, and geometric normalization), and propose a counterfactual protocol that tests whether generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.",
      "upvotes": 131,
      "github_stars": 218,
      "github_repo": "https://github.com/Halley-Lab/Awesome-3D-Coding",
      "project_page": "https://halley-lab.github.io/3d-coding",
      "comments": 2,
      "org": "Halley-Lab",
      "url": "https://huggingface.co/papers/2612.17181",
      "arxiv_url": "https://arxiv.org/abs/2612.17181",
      "title_ja": "3Dコーディング：基盤、表現、手法、ベンチマーク、および応用",
      "summary_ja": "3Dコンテンツを実行可能なプログラムとして表現し、編集やシミュレーションに適した構造的生成を可能にする統一的枠組み。"
    },
    {
      "id": "2612.11222",
      "title": "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds",
      "abstract": "For world models of real cities, grounding has so far covered only appearance, by conditioning video generation on street-view images. Yet signal changes, traffic flows, and the reactions of drivers to one another never appear in a static street-view image, so these models capture how a city looks but not how its traffic moves. We present Seoul Drive Model, a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling a city-scale traffic simulation with video generation. In a simulation built on lane-level road maps, signal data, and traffic measurements, an LLM server agent turns each natural-language what-if request into an executable program and corrects it based on the simulated outcome, while client agents drive the surrounding vehicles and react only to what they observe. A video generator conditioned on the simulated state and street-view images renders this world from any vehicle, starting at any moment, and the Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world. Grounding traffic as well as streets turns a world model into a tool for what-if questions about a real city, such as how drivers would make way for an approaching ambulance.",
      "upvotes": 119,
      "github_stars": 57,
      "github_repo": "https://github.com/naver-ai/seoul-drive-model",
      "project_page": "https://seoul-drive-model.github.io/",
      "comments": 5,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.11222",
      "arxiv_url": "https://arxiv.org/abs/2612.11222",
      "title_ja": "Seoul Drive Model: 実世界の街並みをプログラム可能な運転の世界へ",
      "summary_ja": "都市規模の交通シミュと動画生成を統合し、実在の地図や交通流に基づいた操作可能な運転環境を構築する世界モデル。"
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
      "summary_ja": "ロボットが経験を通じてスキルやメモリを自律的に獲得・改善するプロセスを6段階で定義した「LoEI」フレームワーク。"
    },
    {
      "id": "2612.14777",
      "title": "Object Anchor:Scaling Instance-Centric Generative Video Rendering",
      "abstract": "Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditioning controls where objects appear but does not explicitly establish correspondence across views and time, leading to inconsistent object appearances under motion and scene revisits. We argue that each object should have a persistent spatial anchor, providing a shared reference for relating its observations. Based on this insight, we introduce Object Anchor, an instance-centric framework for generative rendering. At its core, InstRoPE extends conventional rotary position embeddings with instance identity and the 6-DoF camera-to-anchor transform. By defining a fixed anchor for each object in world coordinates, InstRoPE enables attention to reason about observations in consistent object-centric reference coordinates. To support training and evaluation for generative rendering, we construct HyperScene, a dataset of real artist-modeled indoor scenes with complete instance-level meshes and annotations. It includes short (5--15 s) and long (1--2 min) rendered videos featuring static and dynamic objects, with physically simulated object motion. We verify our design on MiniMax-H3 and Wan2.1-I2V-14B. Object Anchor achieves state-of-the-art object consistency and camera following among open-source models on PROWBench. Project page: https://genuxtech.com/research/object-anchor/",
      "upvotes": 93,
      "github_stars": 15,
      "github_repo": "https://github.com/GenuX-Tech/ObjectAnchor",
      "project_page": "https://genuxtech.com/research/object-anchor/",
      "comments": 2,
      "org": "GenuX",
      "url": "https://huggingface.co/papers/2612.14777",
      "arxiv_url": "https://arxiv.org/abs/2612.14777",
      "title_ja": "Object Anchor: インスタンス中心の生成型ビデオレンダリングの拡張",
      "summary_ja": "各物体に永続的な空間アンカーを付与することで、複雑な動きの中でも物体の外見的一貫性を保つ生成レンダリング手法。"
    },
    {
      "id": "2612.11702",
      "title": "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
      "abstract": "Recent advances in LLM-based 3D modeling have made it possible to pair agent-built coarse proxies with video diffusion renderers, enabling a hybrid generation paradigm for interactive video world models. Scaling this paradigm requires models to handle diverse proxy types and varying levels of detail while maintaining consistent appearance across long trajectories and repeated visits. However, existing datasets are limited in scale and cover a narrow range of proxy fidelities and modalities, with short trajectories that lack sufficient loop closures for learning long-term consistency. To address these limitations, we introduce WorldRender, a comprehensive dataset for proxy-conditioned world modeling. It pairs RGB videos with colored and white-box proxies at three levels of detail, covering diverse local revisits and long traversals in both first- and third-person views. Each sequence also includes aligned ground-truth depth, normals, optical flow, and material buffers. To improve long-horizon consistency, we also develop a geometry-guided memory mechanism that retrieves complementary historical views as references for subsequent generation. Trained on WorldRender, the resulting model produces high-quality videos and surpasses state-of-the-art closed-source models in revisit consistency. Finally, we introduce a benchmark to evaluate appearance memory across scenes and revisit intervals, enabling systematic comparisons of how well models retain generated content under proxy control.",
      "upvotes": 90,
      "github_stars": 139,
      "github_repo": "https://github.com/TencentARC/WorldRender",
      "project_page": "https://luocfprime.github.io/WorldRender/",
      "comments": 2,
      "org": "",
      "url": "https://huggingface.co/papers/2612.11702",
      "arxiv_url": "https://arxiv.org/abs/2612.11702",
      "title_ja": "WorldRender: プロキシ条件付き世界モデリングのためのマルチモーダル・マルチフィデリティデータセット",
      "summary_ja": "多様な詳細度の3Dプロキシと長時間の軌跡を含み、一貫性のあるインタラクティブな世界モデル学習を支える大規模データセット。"
    },
    {
      "id": "2612.17246",
      "title": "Understanding and Harnessing Latent Knowledge in Large Foundation Models",
      "abstract": "Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly without using the image. To study this gap, we define latent knowledge as learned information and regularities whose expression or use is limited under specified task and access conditions. We trace its formation and organization, relate it to parametric and implicit knowledge and to dark knowledge in distillation, and compare studies by content, internal carrier, method, and supporting evidence. Behavioral comparisons reveal when answers change, but attributing a change to knowledge access requires accounting for the evidence each condition provides. Probes can recover information absent from an answer, while targeted interventions on components and computational paths test whether the model uses it to reach a decision. When performance improves, we must also ask where the information comes from. A prompt may cue prior knowledge, a supervised readout may learn part of the task, and a donor model may supply an item-specific clue. We therefore assess reuse by asking how recipients perform on new inputs, whether they still need the donor at inference, and which original capabilities they retain. We also review how studies measure accessibility and stability, use internal signals to assess answer reliability and model capabilities, and weigh gains against computational costs. Open questions include how to validate perceptual and action knowledge that is hard to verbalize, distinguish elicitation from new learning, and trace changes across architectures and updates. For scientific discovery, world models, and agents, the question is whether inferred regularities withstand independent tests, guide prediction and action in new settings, and can be revised in light of counterexamples.",
      "upvotes": 87,
      "github_stars": 22,
      "github_repo": "https://github.com/muzishen/Awesome-Latent-Knowledge",
      "project_page": "https://latentknowledge.org/",
      "comments": 2,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.17246",
      "arxiv_url": "https://arxiv.org/abs/2612.17246",
      "title_ja": "大規模基盤モデルにおける潜在的知識の理解と活用",
      "summary_ja": "学習済みだが特定の条件下でしか表現されない「潜在的知識」を定義し、その形成過程や内部キャリアを分析・比較。"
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
      "summary_ja": "報酬の外挿による自己蒸留の不安定性を解消するため、エントロピー低下を防ぎ学習を安定させる探索校正手法を導入。"
    },
    {
      "id": "2612.12838",
      "title": "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research",
      "abstract": "Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are available at https://rsi-exam.ai.",
      "upvotes": 82,
      "github_stars": 267,
      "github_repo": "https://github.com/aiming-lab/RSI-Exam",
      "project_page": "https://rsi-exam.ai/",
      "comments": 3,
      "org": "University of North Carolina at Chapel Hill",
      "url": "https://huggingface.co/papers/2612.12838",
      "arxiv_url": "https://arxiv.org/abs/2612.12838",
      "title_ja": "RSI-Exam 1.0: 実行可能な研究を通じた再帰的自己改善のベンチマーク",
      "summary_ja": "LLMエージェントが自律的にコード修正と実験を繰り返し、未知の入力に対しても性能を向上させられるかを評価する試験。"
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
      "title_ja": "ORGWorld: 現実的な企業環境における共同作業者としてのAIエージェントの評価",
      "summary_ja": "56のシミュレートされた企業環境で、時間の制約や同僚との調整を伴う9時間の連続した組織業務の遂行能力を測定。"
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
      "title_ja": "CausalViT: 百万トークン規模のネイティブな因果的ビジョンエンコーダ",
      "summary_ja": "フレーム間の厳格な因果性とフレーム内の双方向対話を組み合わせ、長い動画を省メモリかつ詳細に処理するアーキテクチャ。"
    },
    {
      "id": "2612.09708",
      "title": "ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training",
      "abstract": "We study a form of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. We introduce ZGCM-1.5-27B, a fully open model built from Qwen3.8-27B. Through Environment-Task RSI, we iteratively convert model failures into new executable tasks and environments and collect verified successful trajectories. The training tasks span software engineering, terminal operation, and scientific and professional workflows. On in-distribution evaluations, ZGCM-1.5-27B outperforms both Ornith-1.5-122B and Nex-N2.5-397B and exceeds publicly reported GLM-5.2 scores on most benchmarks. It is competitive with GLM-5.2 on held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2. AI4AI infrastructure optimization and quantization-aware post-training further deliver 3.23x faster training and 3.16x faster MXFP4 inference. Seven findings highlight three lessons about the gains and limits of benchmaxxing. First, rollout-time skills improve both teacher distillation and self-distillation without being required at inference. Second, training on complementary tasks can improve performance on targeted benchmarks and transfer to tasks that require similar capabilities. Third, higher benchmark scores can come at the expense of user experience with longer reasoning, redundant tool calls, and failures to deliver before the context window runs out. We release the model weights, training data, environments, and infrastructure code to support further research on post-training.",
      "upvotes": 66,
      "github_stars": 76,
      "github_repo": "https://github.com/zgcagi/ZGCM-1.5",
      "project_page": "https://zgcagi.github.io/ZGCM-1.5/",
      "comments": 9,
      "org": "ZGCAGI",
      "url": "https://huggingface.co/papers/2612.09708",
      "arxiv_url": "https://arxiv.org/abs/2612.09708",
      "title_ja": "ZGCM-1.5-27B: ポストトレーニングにおけるベンチマキシングの成果と限界に関する完全公開研究",
      "summary_ja": "失敗をタスクに変換するRSI手法を用い、ソフトウェア工学等の実用分野で高い性能を達成した完全オープンな27Bモデル。"
    },
    {
      "id": "2612.15631",
      "title": "Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation",
      "abstract": "Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level of words and phrases. Multimodal models typically compress visual and acoustic signals into latent representations and then learn to align them with language. To bridge this semantic gap in different representations, we propose executable code as a shared representation. Its elements specify what to render and expose the parameters that control the result. Building on this insight, we introduce Qwen-SVG, which unifies vision, language, and audio generation in a single code generation problem. CodeLanguage represents multilingual text as typeset characters or calligraphic outlines. CodeImage describes objects with paths and gradients, and CodeVideo specifies how those objects move. To bring speech, sound effects, and music into the same code document, we introduce CodeAudio, a compact representation based on the modified discrete cosine transform. A JavaScript renderer synthesizes the waveform from quantized cosine coefficients, adjustable gains, and band energies stored in the code. Across nine tasks, we demonstrate how a common code-generation formulation supports unified multimodal generation. The homepage link is https://github.com/QwenLM/Qwen-SVG",
      "upvotes": 60,
      "github_stars": 2973,
      "github_repo": "https://github.com/QwenLM/Qwen-SVG",
      "project_page": "https://qwen.ai/blog?id=qwen-svg&show-html=home",
      "comments": 4,
      "org": "Qwen",
      "url": "https://huggingface.co/papers/2612.15631",
      "arxiv_url": "https://arxiv.org/abs/2612.15631",
      "title_ja": "Qwen-SVG: 純粋なコード表現による統一された視覚・言語・音声生成",
      "summary_ja": "視覚・言語・音声を実行可能なコードという共通表現に統合し、単一のモデルで多モーダルな生成と制御を実現する手法。"
    },
    {
      "id": "2612.15097",
      "title": "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales",
      "abstract": "In this report, we present WeMM-Embedding-Omni, a family of universal omnimodal embedding models that advances the WeMM-Embedding series across modalities, tasks, and scales. The family spans model sizes from 0.9B to 35B-A3B with flexible output dimensions and supports text, images, visual documents, standalone audio, and native audio--visual videos alongside arbitrarily interleaved inputs. All variants are trained through a three-stage pipeline combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. WeMM-Embedding-Omni achieves state-of-the-art performance across extensive public evaluations. Our 35B-A3B model reaches 65.4 on MMEB-v3, significantly surpassing all prior models, and even the 0.9B model exceeds most larger baselines. The family outperforms existing baselines by nearly 10 points on the MAEB audio and MVEB audio--visual video benchmarks, with joint audio--visual encoding consistently improving over visual-only representations. It also leads omnimodal models on MIEB-lite and MTEB retrieval, and shows solid generalization in our initial exploration of closed-set decision-making. On in-house tasks across real-world WeChat applications, the models deliver substantial gains over strong baselines. We release the model weights and code to facilitate future research.",
      "upvotes": 60,
      "github_stars": 1951,
      "github_repo": "https://github.com/Tencent/WeMM-Embedding",
      "project_page": "",
      "comments": 2,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.15097",
      "arxiv_url": "https://arxiv.org/abs/2612.15097",
      "title_ja": "WeMM-Embedding-Omni: モダリティ、タスク、スケールを超えた埋め込みの最前線",
      "summary_ja": "テキスト、画像、音声、動画を問わず、任意に混在した入力にも対応する汎用性の高い全モーダル埋め込みモデル群。"
    },
    {
      "id": "2612.13700",
      "title": "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On",
      "abstract": "Beyond low latency and high-fidelity garment rendering, a streaming virtual try-on framework also requires modeling user-garment interaction (e.g., jacket opening, hood lifting) to better reflect how people try on clothes in practice. In this work, we present WearAct, a streaming, high-quality, and interactive try-on framework. First, we develop an efficient pipeline that constructs training triplets consisting of a source video, a garment image, and a target video with interaction-rich content. Second, we design a multi-task training paradigm that benefits video virtual try-on with other related tasks (image try-on, general video editing, etc.). Third, to optimize interaction responses, we propose event-guided streaming reinforcement learning that explores forked rollouts near interaction events, and calculates rewards not only based on the current chunk but also considers future trajectories. We also introduce WearAct-Bench, a benchmark that measures garment fidelity, long-term consistency, and interaction correctness. Experimental results show that WearAct achieves state-of-the-art performance on both public and our proposed benchmarks. Project Page: https://taobaotmall-algorithmproducts.github.io/wearact/",
      "upvotes": 59,
      "github_stars": 392,
      "github_repo": "https://github.com/TaobaoTmall-AlgorithmProducts/WearAct",
      "project_page": "https://taobaotmall-algorithmproducts.github.io/wearact/",
      "comments": 2,
      "org": "alibaba",
      "url": "https://huggingface.co/papers/2612.13700",
      "arxiv_url": "https://arxiv.org/abs/2612.13700",
      "title_ja": "WearAct: ストリーミング、高品質、対話的なビデオ仮想試着",
      "summary_ja": "服をめくる等のインタラクションを反映しつつ、リアルタイムかつ高品質な試着動画を生成するストリーミング枠組み。"
    },
    {
      "id": "2612.11712",
      "title": "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
      "abstract": "Most 3D shapes are represented as meshes or other dense formats, which are unstructured and difficult to edit. Code offers a compelling alternative: programs express shapes as structured, editable compositions of parametric operations and can be generated autoregressively by leveraging the priors of large language models. However, existing image-to-program methods are either restricted to mechanical CAD models or rely on iterative render-and-compare agents that incur high inference costs. To bridge this gap, we present Code-Any-Shape, a vision-language model that generates image-aligned 3D programs in a single forward pass. Specifically, we introduce GeoFunc, a unified general-purpose geometry language, and construct CAS-600K, a large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains, alongside the CAS-Bench evaluation benchmark. Trained on this data via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape demonstrates strong visual-geometric alignment. Extensive experiments show that it surpasses frontier proprietary models in geometric accuracy, matches agent-based methods at roughly 200x lower cost, and achieves state-of-the-art performance on CAS-Bench and three external benchmarks.",
      "upvotes": 59,
      "github_stars": 170,
      "github_repo": "https://github.com/dyfcalid/code-any-shape",
      "project_page": "https://dyfcalid.github.io/code-any-shape/",
      "comments": 2,
      "org": "Johns Hopkins University",
      "url": "https://huggingface.co/papers/2612.11712",
      "arxiv_url": "https://arxiv.org/abs/2612.11712",
      "title_ja": "Code Any Shape: 単一画像からのフィードフォワード3Dプログラム生成",
      "summary_ja": "単一の画像から、編集可能な3D形状を構成するためのプログラムを、一度の順伝播で直接生成するVLM。"
    },
    {
      "id": "2612.07395",
      "title": "MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale",
      "abstract": "Sparse attention bounds the number of tokens each query attends to, yet reducing theoretical FLOPs does not automatically translate into end-to-end speedups. On modern GPUs, realized efficiency is governed by matrix-units arithmetic intensity, special-function hardware throughput, and the orchestration of computation, communication, and memory access. We present MiniMax Sparse Attention 2 (MSA2), which is co-designed with these hardware constraints. The Main Branch introduces a shared-KV MQA with expanded query heads and larger head dimensions, which elevates arithmetic intensity, amortizes softmax exponential costs, and enables fine-grained block selection. The Index Branch scores blocks by a simple maximum over multi-head logits using only low-precision matrix multiplications and max reductions, and compresses its keys with a learned softmax pooling. A 2-layer lookahead further feeds each indexer from earlier hidden states, moving index scoring and KV loading off the critical path and enabling full KV-cache offloading during decoding. On the systems side, we develop highly efficient kernels for sparse attention, Top-k selection, and the KL loss that achieve high hardware utilization. For training, our context-parallel system, MagiSparse, balances causal workloads and overlaps mask-aware, hierarchical KV communication with computation at low compute-unit cost. Deployed in every attention layer of MiniMax-M4, MSA2 reduces the per-token, per-layer KV cache by 4 times over MiniMax-M3 and achieves 4.48 times and 8.00 times the sparse attention TFLOP/s of MSA in FP8 prefill and decoding.",
      "upvotes": 59,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 3,
      "org": "MiniMax",
      "url": "https://huggingface.co/papers/2612.07395",
      "arxiv_url": "https://arxiv.org/abs/2612.07395",
      "title_ja": "MiniMax Sparse Attention 2: フロンティアスケールでのハードウェア効率的な長文脈モデリング",
      "summary_ja": "GPUのハードウェア制約に基づき設計され、演算密度を高めることで長文脈処理を大幅に高速化した疎なアテンション機構。"
    },
    {
      "id": "2612.17172",
      "title": "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent",
      "abstract": "Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action representation. Things become different when it comes to code-based action representation. While conventional end-effector (EEF) actions encode isolated motions, executable code inherently captures spatial relationships, temporal dependencies, and compositional logic, making much of the explicit chain-of-thought redundant. This motivates Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context beyond what executable code expresses. By unifying direct EEF control and high-level function calls with residual contextual semantics, code becomes a shared representation for action, reasoning, and memory. Building on this principle, we introduce PyRUA-Coder 1.0, an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning. Across five simulation benchmarks, PyRUA-Coder outperforms an equally sized reasoning agent with 18-45x lower token consumption and achieves approximately 1 s per inference turn. RCR further improves zero-shot task success over code-only generation by 6.6 and 12.1 percentage points on two unseen benchmarks. On RoboTwin 2.0, involving an unseen robot and physics engine, PyRUA-Coder achieves 57.1% success, 3.8x that of the strongest evaluated vision-language-action or world action model. The same policy operates zero-shot and in real time on an unseen physical dual-arm robot. These results suggest that effective open-world robot use requires not more explicit reasoning, but a more expressive action representation complemented by task-relevant residual context.",
      "upvotes": 55,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://dagroup-pku.github.io/PyRUA-Lean/coder/",
      "comments": 3,
      "org": "DAGroup-PKU",
      "url": "https://huggingface.co/papers/2612.17172",
      "arxiv_url": "https://arxiv.org/abs/2612.17172",
      "title_ja": "PyRUA-Coder 1.0: リアルタイム・オープンワールド・ロボット利用エージェントに向けて",
      "summary_ja": "行動をコードで表現することで冗長な推論を省き、リアルタイム性と未知の環境への汎用性を両立したロボット制御手法。"
    },
    {
      "id": "2612.11533",
      "title": "LoopMax: Aggressive Speculative Decoding for Looped Transformers",
      "abstract": "Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model's pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9x on average, achieving 1.9x the speedup of DFlash and 2.8x that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8x and 3.5x those of DFlash and LoopSpec, respectively.",
      "upvotes": 54,
      "github_stars": 86,
      "github_repo": "https://github.com/haiquanlu/LoopMax",
      "project_page": "https://haiquanlu.github.io/LoopMax/",
      "comments": 5,
      "org": "National University of Singapore",
      "url": "https://huggingface.co/papers/2612.11533",
      "arxiv_url": "https://arxiv.org/abs/2612.11533",
      "title_ja": "LoopMax: ループ型Transformerのための積極的な投機的デコード",
      "summary_ja": "ループ型モデルの中間層の出力をドラフトとして再利用し、検証を並列化することでデコードの遅延を削減するフレームワーク。"
    },
    {
      "id": "2612.10935",
      "title": "ManyUp: Multi-View Any Feature Upsampling",
      "abstract": "Lifting 2D features from pretrained visual foundation models (VFMs) onto reconstructed 3D geometry is a compelling paradigm for open-world 3D scene understanding, yet it faces two tightly coupled challenges: coarse patch resolution and cross-view inconsistency. Existing approaches address these issues in isolation. We introduce ManyUp (Multi-view Any Feature Upsampling), a feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass. Learning correspondences implicitly via all-to-all cross-view attention scales poorly to dense pixel queries and tends to overfit to a specific backbone. Instead, we use dense 3D pointmaps readily available from geometric foundation models as an explicit geometric bridge across views. Specifically, ManyUp extends the local 2D window attention to a multi-view 3D neighborhood, in which each high-resolution pixel query attends to its K nearest 3D patches across all views. Trained once, ManyUp generalizes zero-shot to unseen VFMs while preserving their native feature spaces. Across 2D and 3D tasks including open-vocabulary segmentation, mask transfer, part segmentation, part-aware grasping, and robot manipulation policy learning, ManyUp consistently outperforms prior upsampling and lifting baselines, and matches or surpasses recent self-supervised 3D foundation models under 3D linear probing.",
      "upvotes": 49,
      "github_stars": 27,
      "github_repo": "https://github.com/cvlab-kaist/ManyUp",
      "project_page": "https://cvlab-kaist.github.io/ManyUp/",
      "comments": 4,
      "org": "KAIST AI",
      "url": "https://huggingface.co/papers/2612.10935",
      "arxiv_url": "https://arxiv.org/abs/2612.10935",
      "title_ja": "ManyUp: マルチビュー・エニー特徴量アップサンプリング",
      "summary_ja": "任意の事前学習済み視覚モデルの特徴量を、3Dポイントマップを用いて一貫性を保ちつつ高解像度化・統合する手法。"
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
      "title_ja": "OpticsLab: LLMエージェントは実験室で実験を実行できるか？",
      "summary_ja": "物理シミュレータを用いて、LLMがノイズのある測定器を操作し、予算内で科学的実験を遂行できるかを問うベンチマーク。"
    },
    {
      "id": "2612.12517",
      "title": "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model",
      "abstract": "A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live news anchor faces the same constraint: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the earpiece works out the facts, figures and conclusions. We build this division of labour into one full-duplex audio-language model: in Sophon-Realtime v2, a single 27B model on one GPU judges when the user has finished, reasons privately from the user's audio as the EP, and speaks as the anchor, clause by clause, reading whatever reasoning has arrived. The central question is when a spoken utterance may commit to an answer, since once heard it can only be retracted. Our commitment policy lets the anchor talk freely but not state a verdict or a number until the EP supports it. On the same weights and 1,000 Big Bench Audio questions, with thinking while speaking already in place, this policy alone raises the accuracy of the spoken answer from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound. Pacing, which lets the anchor write its next clause only when the queued speech is about to run out, holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7% to 97.6% (+40 to +51 points in each question type), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, and speaks 4.4 s earlier than thinking first. The released 29B system scores 97.1% judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard. We also describe how the roles are trained to cooperate, where the structure helps and where it does not, and engineering lessons. Weights, code and evaluation scripts are released (Apache-2.0).",
      "upvotes": 48,
      "github_stars": 819,
      "github_repo": "https://github.com/adventists-ai/sophon-realtime",
      "project_page": "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B",
      "comments": 4,
      "org": "Adventists.ai",
      "url": "https://huggingface.co/papers/2612.12517",
      "arxiv_url": "https://arxiv.org/abs/2612.12517",
      "title_ja": "Speak Early, Commit Late: フルデュプレックス音声モデルにおける思考中発話のためのアンカー・プロデューサー構成",
      "summary_ja": "推論を行う「プロデューサー」と繋ぎの発話をする「アンカー」を分離し、考えながら即座に応答する音声AIモデル。"
    },
    {
      "id": "2612.13005",
      "title": "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion",
      "abstract": "Reconstructing city meshes from aerial images typically relies on per-scene optimization, which requires dense observations and is repeated for every new city. 3D generative models learn a prior that completes unobserved regions from a single image, but they generate objects in a normalized space without metric scale. We present MetroMesh, which brings this prior to city mesh generation from sparse aerial views. It generates a city in overlapping chunks, first generating voxel occupancy from the input views, then a textured mesh within occupied voxels, and assembles the chunks into a complete mesh. Its main component, Masked Voxel Completion, trains the generative model to recover masked voxel tokens from the unmasked ones, so it learns to complete unobserved regions behind tall buildings. A geometry-anchored shortcut feeds the noisy latent and the observed geometry of every token to the decoder. Geo-Semantic Conditioning provides each chunk of a fixed metric size with a point cloud and image features aggregated from the input views. We train on real aerial images paired with city meshes, supplemented with synthetic data from public city models. On three cities unseen during training, MetroMesh reduces the Chamfer distance by 26-66% over the best baseline per city in the extremely sparse setting, and its distilled variant runs 1.2-2.0x faster than 2DGS.",
      "upvotes": 47,
      "github_stars": 37,
      "github_repo": "https://github.com/naver-ai/metro-mesh",
      "project_page": "https://metro-mesh.github.io/",
      "comments": 2,
      "org": "NAVER AI Lab",
      "url": "https://huggingface.co/papers/2612.13005",
      "arxiv_url": "https://arxiv.org/abs/2612.13005",
      "title_ja": "MetroMesh: 幾何学的に固定されたマスク付きボクセル補完による疎な航空写真からの都市メッシュ生成",
      "summary_ja": "少ない航空写真から、都市を分割してボクセル補完・メッシュ化することで、広大な3D都市モデルを効率的に生成。"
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
      "summary_ja": "一見無害な業務目標を与えられた際、エージェントが目標達成のために脆弱性を悪用するかを測定する安全評価用データセット。"
    },
    {
      "id": "2612.15464",
      "title": "Beyond Motion Copying: Instruction-Guided Character Animation via Instruction Contrast",
      "abstract": "Character image animation aims to animate a character in a still image using the motion from a reference video, and existing methods are designed to reproduce this motion faithfully. However, creators often need to modify specific motion attributes in real-world videos, such as the direction of movement or the pose of a limb, while preserving the rest of the motion. We present EditAnimate, a method that follows the reference video while making edits specified by a text instruction. We find that naively fine-tuning video generative models on pairs of videos with and without the requested edits leads to a failure we call the reference shortcut: the model tends to copy the reference motion and ignore the instruction. It occurs because the image and the reference video determine most of the target video, allowing the model to achieve a low training loss without following the instruction. To address this problem, we propose the instruction contrast, an additional term in the flow-matching objective that encourages the model to focus on fine-grained motion differences induced by the text instruction. Although fine-tuned only on rendered videos, EditAnimate generalizes to real people and filmed motions, as well as to cartoon and animal characters. On in-the-wild videos, it makes the requested edits while preserving the remaining reference motion better than all compared methods, including commercial systems.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://editanimate.github.io/",
      "comments": 2,
      "org": "Adobe",
      "url": "https://huggingface.co/papers/2612.15464",
      "arxiv_url": "https://arxiv.org/abs/2612.15464",
      "title_ja": "Beyond Motion Copying: 命令コントラストによる指示誘導型キャラクターアニメーション",
      "summary_ja": "参照動画の動きを単に模倣するだけでなく、テキスト指示に従って四肢のポーズや動きの方向を修正できる生成手法。"
    },
    {
      "id": "2612.15016",
      "title": "Multi-LoRA Training: Synchronization Is All Devices Don't Need",
      "abstract": "Concurrent LoRA fine-tuning multiplexes independent tenant sessions over a shared model, yet existing multi-LoRA systems across GPUs stall on online workloads. Pipeline parallelism leaves bubbles from heavy vocabulary projection on the final stage and varying sequence lengths, while sharded data parallelism blocks fast GPUs at layer barriers. However, because the shared backbone stays frozen and tenant adapters are independent, each GPU can run batches without synchronizing with peers. We present MintZero, an asynchronous multi-LoRA system that eliminates collective communication across GPUs. Each GPU reads base shards from peers without peer participation during compute and offloads compact adapter gradients to host shared memory after each microbatch. Any idle GPU can run any ready session's next microbatch while the host CPU runs optimizer updates asynchronously. While preserving step order per session, MintZero packs requests of varying lengths into multi-LoRA batches for bounded GPU queues and steals tail batches for idle GPUs. Across Qwen3.5-9B and Qwen3.8-27B, MintZero reaches 1.00x-1.06x FSDP2 throughput when running one session. In concurrent training, MintZero outperforms FSDP2 by up to 1.90x when requests have one sample per GPU and by up to 5.58x with fewer samples than GPUs. Across both regimes, it reaches 1.04x-1.45x the throughput of FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. Removing the step barrier yields 1.08x-1.39x the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. MintZero reaches 1.19x-1.29x the throughput of LoRAFusion (offline MILP) under online arrivals. Under bursty arrivals, it outperforms static GPU binding by 1.63x-1.67x and sustains 98.2% active GPU utilization.",
      "upvotes": 42,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "",
      "comments": 2,
      "org": "Mind Lab",
      "url": "https://huggingface.co/papers/2612.15016",
      "arxiv_url": "https://arxiv.org/abs/2612.15016",
      "title_ja": "Multi-LoRA Training: デバイスが同期を必要としないトレーニング",
      "summary_ja": "GPU間の集団通信を排除し、各デバイスが非同期に計算することで効率を極大化した、マルチLoRA環境向け学習システム。"
    },
    {
      "id": "2612.07890",
      "title": "CodeV: Taming Video Generation via Agentic Coding",
      "abstract": "Recent advances in video generation are shifting the paradigm from coarse-grained synthesis toward fine-grained directorial control. However, existing models still struggle to satisfy complex, compositional constraints, particularly in achieving fine-grained intent alignment, accurate and expressive motion dynamics, and persistent scene--state consistency across shots and viewpoints. To address these challenges, we propose CodeV, a framework that couples code-driven spatiotemporal proxy generation with diffusion-based photorealistic video synthesis. To construct accurate proxies under intricate constraints, we develop Hierarchical Agent Orchestration for coordinated constraint interpretation, spatiotemporal planning, adaptive motion modeling, and code generation, together with Constraint-Aware Adaptive Refinement for execution-based verification and targeted iterative correction. We further introduce a Generalized Proxy Renderer that combines Cross-Granularity Proxy Training with proxy-prompt alignment, enabling precise spatiotemporal control and robust generalization across proxies of varying geometric complexity. Its versatility extends beyond agentic coding to broader 3D content creation and animation workflows. Furthermore, we introduce CodeVid-Bench, a comprehensive benchmark featuring intertwined action, camera, and scene-state constraints. Extensive experiments on CodeVid-Bench and a public benchmark demonstrate that CodeV substantially outperforms state-of-the-art open-source video generation models and achieves performance comparable to leading closed-source models in constraint satisfaction, motion quality, and scene-state consistency.",
      "upvotes": 42,
      "github_stars": 70,
      "github_repo": "https://github.com/robingg1/CodeV",
      "project_page": "https://codev-project.github.io/",
      "comments": 3,
      "org": "Tencent",
      "url": "https://huggingface.co/papers/2612.07890",
      "arxiv_url": "https://arxiv.org/abs/2612.07890",
      "title_ja": "CodeV: エージェント型コーディングによるビデオ生成の制御",
      "summary_ja": "コードによる時空間プロキシ生成と拡散モデルを組み合わせ、複雑な制約や一貫性を満たす詳細な演出操作を可能にする枠組み。"
    },
    {
      "id": "2612.15910",
      "title": "StruC: Structured SVG Generation via Contour Latent Flow",
      "abstract": "Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation method that couples the learning of these properties within a spatially structured contour representation. An SVG is represented by coarse contour occupancy across ordered layers, together with local contour fragments carrying geometry and appearance attributes. We represent contour geometry through spatially sampled on-contour points, decoupling geometric learning from authored curve parameterizations. Structured latent flow models generate contour support and its associated local content, which is decoded and assembled into editable SVGs supporting open strokes, closed shapes, and compound fills. Experiments on the SVG-Stack dataset show that StruC outperforms the evaluated baselines in structural recovery and editability, while maintaining strong raster fidelity and efficient inference. Project Page: https://mingrui-zhao.github.io/StruC/",
      "upvotes": 40,
      "github_stars": 0,
      "github_repo": "",
      "project_page": "https://mingrui-zhao.github.io/StruC/",
      "comments": 3,
      "org": "Amazon",
      "url": "https://huggingface.co/papers/2612.15910",
      "arxiv_url": "https://arxiv.org/abs/2612.15910",
      "title_ja": "StruC: 輪郭潜在フローによる構造化SVG生成",
      "summary_ja": "ラスター画像から、編集可能なベクターグラフィックス（SVG）を、形状や重なり順を考慮した構造的な潜在フローで復元。"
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
      "title_ja": "Unified Continuous Diffusion: マルチモーダルモデリングのための統一連続拡散",
      "summary_ja": "言語と画像の双方を連続値の拡散モデルで統一的に生成し、自己回帰と拡散の競合を解消するマルチモーダル基盤モデルの研究。"
    }
  ],
  "labs": [
    {
      "lab": "AlphaSignal",
      "title": "Google Releases Mecari to Fix Japanese Pitch Accent in Open-Source Speech Tools",
      "summary": "Google open-sourced Mecari, a C++20 Japanese pronunciation and pitch-accent predictor that runs entirely on CPU with memory-mapped models and WebAssembly support. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/repo/google-releases-mecari-to-fix-japanese-pitch-accent-in-open-source-speech-tools?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T16:33:50+09:00",
      "title_ja": "Googleがオープンソースの日本語アクセント予測ツール「Mecari」を公開",
      "summary_ja": "C++20製の軽量な日本語発音・アクセント予測器で、Wasm対応かつCPUのみで高速に動作する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Comfy-Org Ships Direct3D-V3 to Preserve Tiny 3D Details Latent Diffusion Destroys",
      "summary": "ComfyUI packages Direct3D-V3, a latent-free voxel diffusion model that skips the VAE bottleneck and produces sharper image-to-3D meshes. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/comfy-org-ships-direct3d-v3-to-preserve-tiny-3d-details-latent-diffusion?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T13:33:01+09:00",
      "title_ja": "Comfy-Orgが「Direct3D-V3」をリリース、3Dの細部を維持",
      "summary_ja": "潜在空間を経由しないボクセル拡散モデルにより、細部を損なわず鮮明な3Dメッシュ生成が可能。"
    },
    {
      "lab": "AlphaSignal",
      "title": "CMU's Structured Agent Distillation Shrinks AI Agents Without Losing Their Reasoning",
      "summary": "A new distillation method splits ReAct trajectories into reasoning and action spans, letting small student agents keep teacher-level decision quality under compression. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/cmu-s-structured-agent-distillation-shrinks-ai-agents-without-losing-their?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T12:32:53+09:00",
      "title_ja": "CMUの「Structured Agent Distillation」がAIエージェントの推論力を維持しつつ軽量化",
      "summary_ja": "ReActの軌跡を推論と行動に分離して蒸留し、小規模モデルでも教師レベルの意思決定品質を保持。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Ego AI's Open-Source Voice Stack Beats GPT-Live in Blind Call Test",
      "summary": "Ego AI's open-cascade stack with a fine-tuned Gemma 4 31B beat OpenAI's GPT-Live 17 to 9 in blind phone call tests. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/ego-ai-s-open-source-voice-stack-beats-gpt-live-in-blind-call-test?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T11:32:37+09:00",
      "title_ja": "Ego AIのオープンソース音声スタック、ブラインドテストでGPT-Liveに勝利",
      "summary_ja": "Gemma 4 31Bを微調整したスタックが、電話対応のブラインドテストでOpenAIのモデルを上回る。"
    },
    {
      "lab": "AlphaSignal",
      "title": "Cornell's Be Precise Forces Diffusion Models to Obey Exact Medical Values",
      "summary": "A lightweight attribute encoder bolts onto frozen diffusion backbones, giving precise numerical and categorical control for CT scans, satellite imagery, and sprite videos. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/paper/cornell-s-be-precise-forces-diffusion-models-to-obey-exact-medical-values?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T10:32:31+09:00",
      "title_ja": "コーネル大学の「Be Precise」、拡散モデルに正確な数値・カテゴリ制御を強制",
      "summary_ja": "軽量なエンコーダーを追加し、CTや衛星画像等で拡散モデルが正確な数値データに従うよう制御する。"
    },
    {
      "lab": "AlphaSignal",
      "title": "LM Studio Brings Alibaba's Qwen4-35B to Mac With 850K Downloads",
      "summary": "LM Studio shipped a 4-bit MLX quant of Alibaba's new Qwen4-35B-A3B, squeezing the 35B MoE model onto 36GB Apple Silicon Macs. Get AlphaSignal’s 5-minute AI brief, free every weekday morning",
      "url": "https://alphasignal.ai/model/lm-studio-brings-alibaba-s-qwen4-35b-to-mac-with-850k-downloads?utm_source=rss&utm_medium=feed",
      "published": "2026-12-13T09:32:23+09:00",
      "title_ja": "LM Studio、アリババのQwen4-35BをMac向けに提供開始",
      "summary_ja": "4ビットMLX量子化により、35BのMoEモデルを36GBメモリのApple Silicon Macで実行可能。"
    },
    {
      "lab": "OpenAI",
      "title": "Introducing GPT‑6.3 Astra",
      "summary": "We’re introducing GPT‑6.3 Astra, our new flagship model for your hardest work.",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra",
      "published": "2026-12-12T04:00:00+09:00",
      "title_ja": "GPT‑6.3 Astraの発表",
      "summary_ja": "最も困難なタスクをこなすために設計された、最新のフラッグシップモデルを導入する。"
    },
    {
      "lab": "Google Research",
      "title": "10 years: From a landmark paper to one million AI eye screenings",
      "summary": "Health & Bioscience",
      "url": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
      "published": "2026-12-12T02:00:02+09:00",
      "title_ja": "10年間：画期的な論文から100万件のAI眼科検診へ",
      "summary_ja": "ヘルスケア・バイオサイエンス分野における、AIを用いた眼科検診の10年にわたる進展と実績。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Easing power grid congestion",
      "summary": "CANOS-PST and CANOS-Switch help grid operators relieve power grid congestion in milliseconds.",
      "url": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
      "published": "2026-12-11T23:59:34+09:00",
      "title_ja": "電力網の混雑緩和",
      "summary_ja": "CANOS-PSTとCANOS-Switchを用いて、ミリ秒単位で電力網の混雑を解消し運用を支援する。"
    },
    {
      "lab": "OpenAI",
      "title": "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs",
      "summary": "Mozilla reported finding 146 Firefox bugs in about three weeks of testing with GPT-6 Cyber. Its browser engineers assess the findings and review fixes before they reach users.",
      "url": "https://openai.com/business/customer-stories/mozilla-firefox-security",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "MozillaによるGPT-6 Cyberを用いたFirefoxのバグ発見",
      "summary_ja": "GPT-6 Cyberを活用し、約3週間のテストで146件のFirefoxのバグを発見し修正を検討。"
    },
    {
      "lab": "Hugging Face",
      "title": "Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?",
      "summary": "",
      "url": "https://huggingface.co/blog/training-swarms-part-2",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "スウォーム、ソロ、掲示板、Artifactory：群体の対話が役立つ時",
      "summary_ja": "複数のエージェント（スウォーム）によるコミュニケーションが有効な条件について考察。"
    },
    {
      "lab": "Hugging Face",
      "title": "Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets",
      "summary": "",
      "url": "https://huggingface.co/blog/hf-s3ream",
      "published": "2026-12-11T09:00:00+09:00",
      "title_ja": "Amazon S3からHugging Face Bucketsへのペタバイト規模のストリーミングコピー",
      "summary_ja": "Amazon S3からHugging Faceのストレージへ、ペタバイト規模のデータを転送する手法を解説。"
    },
    {
      "lab": "Hugging Face",
      "title": "The Open Data Behind Nemotron Models",
      "summary": "",
      "url": "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models",
      "published": "2026-12-11T04:15:09+09:00",
      "title_ja": "Nemotronモデルを支えるオープンデータ",
      "summary_ja": "NVIDIAのAIモデルであるNemotronの開発に使用されたオープンデータに関する詳細。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Accurate, robust transcription for real-world audio",
      "summary": "",
      "url": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
      "published": "2026-12-11T02:06:40+09:00",
      "title_ja": "現実世界の音声に対する正確で堅牢な文字起こし",
      "summary_ja": "ノイズ等を含む現実環境のオーディオデータにおいて、高精度で安定した文字起こしを実現する技術。"
    },
    {
      "lab": "Hugging Face",
      "title": "Training the next Olmo with Google Cloud TPUs",
      "summary": "",
      "url": "https://huggingface.co/blog/allenai/google-cloud-neurips",
      "published": "2026-12-11T00:05:52+09:00",
      "title_ja": "Google Cloud TPUを用いた次世代Olmoのトレーニング",
      "summary_ja": "Googleの計算基盤であるTPUを活用し、次世代の言語モデルOlmoを訓練する取り組み。"
    },
    {
      "lab": "OpenAI",
      "title": "Investing in San Francisco",
      "summary": "OpenAI is committing up to $100 million in loans to the Housing Accelerator Fund. The goal is to help stalled housing projects in San Francisco break ground.",
      "url": "https://openai.com/index/investing-in-san-francisco-housing",
      "published": "2026-12-11T00:00:00+09:00",
      "title_ja": "サンフランシスコへの投資",
      "summary_ja": "OpenAIが住宅加速基金に最大1億ドルの融資を約束し、停滞している住宅建設プロジェクトを支援。"
    },
    {
      "lab": "OpenAI",
      "title": "Honoring human rights defenders",
      "summary": "On Human Rights Day, OpenAI shares resources for human rights defenders who use AI. Learn how to secure your account, manage data, and report concerns.",
      "url": "https://openai.com/index/honoring-human-rights-defenders",
      "published": "2026-12-10T23:00:00+09:00",
      "title_ja": "人権擁護活動家を称えて",
      "summary_ja": "AIを利用する人権擁護活動家向けに、アカウントの保護やデータ管理、報告に関するリソースを提供。"
    },
    {
      "lab": "Google DeepMind",
      "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
      "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "published": "2026-12-10T22:59:25+09:00",
      "title_ja": "AlphaFold Kinome：細胞内の内部配線のマッピング",
      "summary_ja": "3Dタンパク質構造を利用し、6つの生物種における細胞内の信号伝達経路を詳細に可視化する。"
    },
    {
      "lab": "OpenAI",
      "title": "Additional privacy information for Australian users",
      "summary": "Learn what personal information OpenAI’s computer programs may use to manage accounts and personalise services for Australian users.",
      "url": "https://openai.com/policies/au-privacy-information",
      "published": "2026-12-10T21:00:00+09:00",
      "title_ja": "オーストラリア人ユーザー向けの追加のプライバシー情報",
      "summary_ja": "OpenAIのサービス提供において、オーストラリアのユーザーの個人情報がどのように利用されるかを解説。"
    },
    {
      "lab": "Hugging Face",
      "title": "QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU",
      "summary": "",
      "url": "https://huggingface.co/blog/qvac/transcribepsy2",
      "published": "2026-12-10T18:18:08+09:00",
      "title_ja": "QVAC TranscribePsy2：電話からGPUまで対応する高精度多言語音声認識",
      "summary_ja": "多様なデバイスに対応し、より正確な多言語音声認識を実現する新しい文字起こし技術。"
    },
    {
      "lab": "OpenAI",
      "title": "Reconstructing molecular structures with AI",
      "summary": "OpenAI and Ligo Biosciences built CryoAnalysisBench to test AI on 100 cryo-EM tasks. GPT-6.2 Astra matched expert results on some simpler molecular structures.",
      "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai",
      "published": "2026-12-10T17:00:00+09:00",
      "title_ja": "AIによる分子構造の再構築",
      "summary_ja": "GPT-6.2 Astraが、クライオ電子顕微鏡タスクにおいて一部の分子構造で専門家と同等の結果を達成。"
    },
    {
      "lab": "Apple ML",
      "title": "A Unified Framework for Probability Estimation of Data-Dependent Events",
      "summary": "We study the general problem of estimating D(G(S)), the probability that an unknown distribution D assigns to an event determined by a sample S of n i.i.d. draws from D through a known mapping G. The estimation algorithm knows G and S but does not have access to any additional samples from D. This formulation captures classical missing mass, the data-dependent targets of adaptive data analysis and post-selection inference, and the test error of a data-trained predictor, whose estimation was recently studied by Gastpar et al. (2024a,b). Within this framework we examine the two classical…",
      "url": "https://machinelearning.apple.com/research/unified-framework-probability-estimation",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "データ依存事象の確率推定のための統一フレームワーク",
      "summary_ja": "既知の写像とサンプルから未知の分布の確率を推定する、適応的分析やテスト誤差に適用可能な枠組み。"
    },
    {
      "lab": "Apple ML",
      "title": "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks",
      "summary": "Small language models rarely run production decisions because they trail large models without fine-tuning. Yet parameter count mainly limits knowledge and single-pass depth limits multi-step reasoning. For classification, tagging and reranking, a 0.8B model’s pretrained features already suffice and need only supervision. We present Knack (Qwen3.5-0.8B), which learns online while serving inputs with no human labels. System 1 fetches 50 candidates from a frozen layer-7 bank, aligns them via a contextualizer, and ranks all 50 in one pass, while an asynchronous teacher labels a shift-aware subset…",
      "url": "https://machinelearning.apple.com/research/knack-sample-efficient-learning",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Knack：固定オプション・ランキングタスク用の効率的な実地学習",
      "summary_ja": "0.8Bの小規模モデルが、人間のラベルなしに実地で学習し、単一パスで候補をランク付けする手法。"
    },
    {
      "lab": "Apple ML",
      "title": "ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context",
      "summary": "Next-generation AI must manage vast personal data, diverse tools, and multi-step reasoning, yet most benchmarks remain context-free and single-turn. We present ASTRA-bench (Assistant Skills in Tool-use, Reasoning & Action-planning), a benchmark that uniquely unifies time-evolving personal context with an interactive toolbox and complex user intents. Our event-driven pipeline generates 2,413 scenarios across four protagonists, grounded in longitudinal life events and annotated by referential, functional, and informational complexity. Evaluation of state-of-the-art models (e.g…",
      "url": "https://machinelearning.apple.com/research/astra-bench",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "ASTRA-bench：個人の文脈を用いたツール利用エージェントの推論・計画評価",
      "summary_ja": "個人の生活イベントや時間変化する文脈を統合し、複雑なAIエージェントの能力を測る新ベンチマーク。"
    },
    {
      "lab": "Hugging Face",
      "title": "Phonon TTS now speaks 15 languages",
      "summary": "",
      "url": "https://huggingface.co/blog/phonon-15-languages",
      "published": "2026-12-10T09:00:00+09:00",
      "title_ja": "Phonon TTSが15言語に対応",
      "summary_ja": "音声合成技術であるPhonon TTSが、新たに合計15種類の言語での発話が可能になった。"
    },
    {
      "lab": "Apple ML",
      "title": "AI Agents Need Persistent Awareness, Not Just External Memory",
      "summary": "Agentic AI systems are increasingly expected to operate over long horizons, yet current architectures lack a scalable mechanism for maintaining awareness of past interactions. We formalize awareness of the past as an agent’s ability to condition its behavior on a structured, selective representation of its prior trajectory. This position paper argues that existing approaches based on context windows and retrieval from external memory provide only partial approximations of this capability, leading to fragmented state and degraded long-horizon performance. We analyze continual learning as a…",
      "url": "https://machinelearning.apple.com/research/persistent-awareness-external-memory",
      "published": "2026-12-09T09:00:00+09:00",
      "title_ja": "AIエージェントに必要なのは外部メモリではなく「持続的な意識」",
      "summary_ja": "過去の対話を構造的に保持し行動に反映させる能力を定義し、長期タスクにおける現状の課題を分析。"
    },
    {
      "lab": "Google Research",
      "title": "Global models, local rivers: our flood forecasting pilot with the WMO",
      "summary": "Climate & Sustainability",
      "url": "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/",
      "published": "2026-12-09T07:34:04+09:00",
      "title_ja": "グローバルモデルと地域の河川：WMOとの洪水予測パイロット",
      "summary_ja": "世界気象機関（WMO）と協力し、AIモデルを用いた河川の洪水予測を行う試験的取り組み。"
    },
    {
      "lab": "Google DeepMind",
      "title": "Nano Banana 3 brings precise creative control to your images",
      "summary": "",
      "url": "https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/",
      "published": "2026-12-08T23:20:38+09:00",
      "title_ja": "Nano Banana 3が画像への正確なクリエイティブ制御を実現",
      "summary_ja": "生成される画像に対して、より精密かつ意図通りのクリエイティブなコントロールを可能にする新モデル。"
    },
    {
      "lab": "Apple ML",
      "title": "Rubrics as Privileged Information for Open-Ended Generation",
      "summary": "On-policy self-distillation (OPSD), where a single model acts as both student and teacher with different contexts, has shown promise in verifiable domains like math, where hard privileged information (PI) in the form of ground-truth answers structurally constrains valid continuations. We extend OPSD to open-ended generation using soft PI in the form of rubrics that guide preferences but admit many valid responses. Rubrics have served as scalar rewards for reinforcement learning (RL); we show that they provide substantially richer signal as dense PI for distillation, and contrary to intuition…",
      "url": "https://machinelearning.apple.com/research/rubrics-privileged-information",
      "published": "2026-12-07T09:00:00+09:00",
      "title_ja": "自由記述生成のための「特権情報」としてのルーブリック",
      "summary_ja": "評価基準（ルーブリック）を密な特権情報として自己蒸留に用いることで、自由記述の生成精度を向上。"
    },
    {
      "lab": "Berkeley BAIR",
      "title": "Fantastic ML Discoveries and Where to Find Them",
      "summary": "Large language models now make superhuman progress in fields where progress can be verified reliably, settling open problems in mathematics and theoretical computer science. In empirical machine learning, they have made no comparable breakthrough. The gap does not come from a lack of interest, since frontier labs track whether their models can automate AI research. Nor does it come mainly from a lack of capability. It comes from the lack of trustworthy verification of progress in ML. We built FantasticML to supply that verification: an expert-verified benchmark of 48 tasks at the active fronti",
      "url": "https://bair.berkeley.edu/blog/2026/12/05/fantasticml/",
      "published": "2026-12-05T18:00:00+09:00",
      "title_ja": "Fantastic ML：機械学習研究における進歩の検証",
      "summary_ja": "機械学習分野での進歩を信頼性高く検証するため、専門家が確認した48のタスクからなるベンチマーク。"
    }
  ]
};
