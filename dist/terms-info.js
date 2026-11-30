"use strict";
{
  globalThis.FormulaTerms = globalThis.FormulaTerms || [];
  globalThis.FormulaTerms.push(
    {
      id: "term-info-copyright-citation",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報社会の問題解決",
      title: "著作権と適法な引用・CCライセンス",
      summary: "著作物を創作した時点で自動的に発生する著作権と、報道・批評・研究などのために許諾なく利用できる『引用』の要件。",
      definition: "著作権は登録不要で創作と同時に発生（無方式主義）し、原則として著作者の死後70年間保護される。公表済み著作物を引用する際は、公正な慣行・正当な範囲・主従関係・明瞭区別・出所の明示を満たす必要がある。",
      points: [
        { text: "クリエイティブ・コモンズ（CC）ライセンスは、BY（表示）・NC（非営利）・ND（改変禁止）・SA（継承）の条件組み合わせで二次利用の範囲を示す。" },
        { text: "私的使用のための複製は認められるが、違法にアップロードされたと知りながらのダウンロードは禁止されている。" }
      ],
      example: {
        question: "Web記事を自分のレポートで批評する際、適法な引用とするための必須条件を3つ挙げよ。",
        answer: "①自分の本文が主で引用が従（必要最小限）、②引用符等で本文と明瞭に区別、③記事名・著者名・URLなどの出所を明示。"
      },
      related: ["info-03-citation-copyright"],
      keywords: "著作権 引用 出所の明示 CCライセンス 知的財産権 情報Ⅰ"
    },
    {
      id: "term-info-personal-data",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報社会の問題解決",
      title: "個人情報と要配慮個人情報・匿名加工",
      summary: "生存する個人を識別できる情報（他の情報と容易に照合して識別できるものを含む）の保護原則。",
      definition: "氏名・生年月日・顔写真・個人識別符号（マイナンバー・指紋データ等）などにより特定の個人を識別できる情報を個人情報という。人種・信条・病歴など不当な差別につながり得るものは『要配慮個人情報』として取得に原則本人同意が必要。",
      points: [
        { text: "外部公開する際は個票ではなく集計値を用い、少数該当で個人が特定されないか確認する。" },
        { text: "写真の背景や位置情報（Exif）からも自宅・学校・本人が特定されるリスクがある。" }
      ],
      example: {
        question: "氏名を含まないデータであっても個人情報に該当する場合があるのはなぜか。",
        answer: "学籍番号や生年月日・行動履歴などが他の情報と容易に照合でき、それによって特定の個人を識別できる場合があるため。"
      },
      related: ["info-04-personal-info-scope"],
      keywords: "個人情報 要配慮個人情報 プライバシー Exif 照合 匿名加工 情報Ⅰ"
    },
    {
      id: "term-info-cia-triad",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報社会の問題解決",
      title: "情報セキュリティの3要素（CIA）",
      summary: "情報資産を守るための基本3特性：機密性（Confidentiality）・完全性（Integrity）・可用性（Availability）。",
      definition: "機密性は許可された者だけがアクセスできること、完全性は情報が正確で改ざん・欠損がないこと、可用性は許可された者が必要なときにいつでも利用できることを指す。",
      points: [
        { text: "暗号化・アクセス制御は主に機密性、ハッシュ値・デジタル署名・入力検証は主に完全性、冗長化・バックアップは主に可用性を高める。" }
      ],
      example: {
        question: "DDoS攻撃によって学校のWebサイトにアクセスできなくなった場合、CIAのどれが最も直接的に損なわれたか。",
        answer: "可用性（Availability）。"
      },
      related: ["info-05-cia-triad", "info-06-backup-access-control"],
      keywords: "情報セキュリティ 機密性 完全性 可用性 CIA 情報Ⅰ"
    },
    {
      id: "term-info-bit-byte",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コミュニケーションと情報デザイン",
      title: "ビット（bit）・バイト（B）と二進接頭語（MiB）",
      summary: "デジタル情報の最小単位ビットと8ビット単位のバイト、および10進接頭語（MB）と2進接頭語（MiB）の違い。",
      definition: "1 bit は 0 と 1 の2通りを表す最小単位で、n bit では 2ⁿ 通りを区別できる。8 bit をまとめて 1 B（バイト）という。1 MB = 10⁶ B、1 MiB = 2²⁰ B = 1,048,576 B。",
      points: [
        { text: "通信速度は bit/s（bps）、ファイル容量は B で表されることが多く、両者の換算では8倍差に注意する。" }
      ],
      example: {
        question: "8 bit で表せる符号なし整数の範囲と種類数を答えよ。",
        answer: "0 から 255 までの 256 種類（2⁸ = 256、上限は 2⁸ − 1 = 255）。"
      },
      related: ["info-07-required-bits", "info-08-binary-hex", "info-09-units-byte-mib"],
      keywords: "ビット バイト bit B MB MiB 二進接頭語 情報Ⅰ"
    },
    {
      id: "term-info-sampling-quantization",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コミュニケーションと情報デザイン",
      title: "標本化・量子化・符号化（A/D変換）",
      summary: "連続的なアナログ信号（音・光）を離散的なデジタルデータへ変換する3段階のプロセス。",
      definition: "時間軸（または空間軸）を一定間隔で区切って値を取り出す『標本化（サンプリング）』、取り出した連続値を段階的な数値へ丸める『量子化』、それらを2進数ビット列で表す『符号化』の3工程からなる。",
      points: [
        { text: "標本化周波数 [Hz] は1秒間に標本化する回数。CD音質は 44,100 Hz・16 bit・ステレオ（2ch）。" },
        { text: "標本化周波数と量子化ビット数を上げるほど原音に忠実になるが、データ量は比例して増加する。" }
      ],
      example: {
        question: "アナログ音声をデジタル化するときの3つの工程を順に答えよ。",
        answer: "標本化 → 量子化 → 符号化。"
      },
      related: ["info-10-image-data-size", "info-11-audio-pcm-size"],
      keywords: "標本化 量子化 符号化 サンプリング AD変換 PCM デジタル化 情報Ⅰ"
    },
    {
      id: "term-info-utf8-encoding",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コミュニケーションと情報デザイン",
      title: "文字コード（ASCII・Unicode・UTF-8）",
      summary: "文字に番号（符号点）を割り当てる文字集合と、それをバイト列へ変換する符号化方式。",
      definition: "ASCIIは英数字・基本記号を7 bit（1 B）で表す規格。Unicodeは世界中の文字に一意の符号点を与え、UTF-8はそのスカラー値を1〜4 Bの可変長バイト列で表現する（ASCIIは1 B、日本語の多くは3 B）。",
      points: [
        { text: "送信側と受信側で文字コードの解釈が食い違うと『文字化け』が発生する。" }
      ],
      example: {
        question: "UTF-8 が Web の標準として広く使われる主な利点は何か。",
        answer: "世界中の多言語文字（Unicode）を1つの体系で扱え、しかも ASCII と完全互換で英数字が1バイトのまま効率よく表現できること。"
      },
      related: ["info-12-utf8-bytes"],
      keywords: "文字コード ASCII Unicode UTF-8 文字化け 可変長 情報Ⅰ"
    },
    {
      id: "term-info-compression",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コミュニケーションと情報デザイン",
      title: "可逆圧縮と非可逆圧縮（ランレングス・ハフマン符号）",
      summary: "元のデータを完全に復元できる可逆圧縮と、人間の知覚しにくい情報を削って高圧縮する非可逆圧縮。",
      definition: "可逆圧縮は文書・プログラム・PNG・ZIPなどに用いられ、連長圧縮（ランレングス符号化）や出現頻度の高い記号に短い符号を割り当てるハフマン符号化がある。非可逆圧縮はJPEG（静止画）・MP3/AAC（音声）・MP4（動画）などに使われる。",
      points: [
        { text: "圧縮後の割合（圧縮後÷圧縮前）と削減割合（1−圧縮後÷圧縮前）を混同しないこと。" }
      ],
      example: {
        question: "プログラムのソースコードや表計算ファイルを圧縮する場合、可逆圧縮と非可逆圧縮のどちらを使うべきか。",
        answer: "1ビットでも欠損すると正しく動作しなくなるため、必ず可逆圧縮（ZIP等）を使う。"
      },
      related: ["info-13-compression-ratio"],
      keywords: "可逆圧縮 非可逆圧縮 ランレングス ハフマン符号 PNG JPEG 情報Ⅰ"
    },
    {
      id: "term-info-accessibility",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コミュニケーションと情報デザイン",
      title: "ユニバーサルデザインとアクセシビリティ",
      summary: "年齢・障害・利用環境に関わらず、誰もが情報やサービスを支障なく利用できる設計思想。",
      definition: "Webアクセシビリティ（WCAG等）では、色だけに依存しない情報伝達（形・文字・線種の併用）、十分なコントラスト比、画像への代替テキスト（alt属性）、キーボード操作対応などが求められる。",
      points: [
        { text: "ユーザビリティ（使いやすさ）とアクセシビリティ（誰でも到達・利用できる度合い）の両面から情報デザインを評価する。" }
      ],
      example: {
        question: "Webページの画像に代替テキスト（alt属性）を設定する主な目的は何か。",
        answer: "視覚障害者がスクリーンリーダーで内容を理解できるようにするため（また画像が読み込めない環境でも内容を伝えるため）。"
      },
      related: ["info-14-accessibility-design"],
      keywords: "アクセシビリティ ユニバーサルデザイン WCAG コントラスト 代替テキスト 情報Ⅰ"
    },
    {
      id: "term-info-memory-hierarchy",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コンピュータとプログラミング",
      title: "コンピュータの五大装置と記憶階層",
      summary: "制御・演算・記憶・入力・出力の五大装置と、高速小容量から低速大容量へ階層化された記憶装置。",
      definition: "CPU（制御装置＋演算装置）はレジスタ・キャッシュメモリ・主記憶（RAM）・補助記憶（SSD/HDD）の記憶階層を通じて命令とデータを処理する。CPUに近いほど高速・高価・小容量で揮発性が高い。",
      points: [
        { text: "通常の RAM は揮発性（電源断で消去）、SSD/HDD/フラッシュメモリは不揮発性（電源断でも保持）。" }
      ],
      example: {
        question: "レジスタ・キャッシュメモリ・主記憶（RAM）・SSD をアクセス速度が速い順に並べよ。",
        answer: "レジスタ ＞ キャッシュメモリ ＞ 主記憶（RAM） ＞ SSD。"
      },
      related: ["info-15-cpu-memory-storage"],
      keywords: "五大装置 CPU レジスタ キャッシュメモリ 主記憶 RAM 補助記憶 SSD 情報Ⅰ"
    },
    {
      id: "term-info-logic-gates",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コンピュータとプログラミング",
      title: "論理演算・真理値表と半加算器",
      summary: "0 と 1 の2値で行う論理演算（AND・OR・NOT・XOR）と、それを組み合わせた計算回路の基礎。",
      definition: "AND（両方1で1）、OR（どちらか1で1）、NOT（反転）、XOR（異なれば1）を組み合わせると任意のデジタル回路を構成できる。1桁の2進数加算を行う半加算器は、和 S = A XOR B、桁上がり C = A AND B で実現される。",
      points: [
        { text: "ド・モルガンの法則により、AND/OR の否定を等価な式へ変形できる。" }
      ],
      example: {
        question: "半加算器に A = 1, B = 1 を入力したときの和 S と桁上がり C の値を答えよ。",
        answer: "S = 1 XOR 1 = 0、C = 1 AND 1 = 1（2進数の 1 + 1 = 10₂ に対応）。"
      },
      related: ["info-17-logic-demorgan"],
      keywords: "論理演算 真理値表 AND OR NOT XOR 半加算器 ド・モルガン 情報Ⅰ"
    },
    {
      id: "term-info-search-complexity",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コンピュータとプログラミング",
      title: "探索・整列アルゴリズムと計算量",
      summary: "データ件数 n に対する処理手数の増え方（線形探索 O(n)・二分探索 O(log n)・選択ソート O(n²)）。",
      definition: "未整列データには先頭から順に調べる線形探索（最大 n 回）、整列済みデータには中央と比較して範囲を半減させる二分探索（最大 ⌊log₂ n⌋ + 1 回）を使う。選択ソートの比較回数は常に n(n−1)/2 回。",
      points: [
        { text: "二分探索は極めて高速だが、事前にデータがソートされていることが必須条件。" }
      ],
      example: {
        question: "データ件数が 100 件から 1,000 件（10倍）になったとき、選択ソートの比較回数はおよそ何倍になるか。",
        answer: "比較回数は n(n−1)/2 なので、およそ 10² = 100 倍（4,950回 → 499,500回）になる。"
      },
      related: ["info-19-binary-search", "info-20-selection-sort"],
      keywords: "アルゴリズム 計算量 線形探索 二分探索 選択ソート オーダー 情報Ⅰ"
    },
    {
      id: "term-info-simulation",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "コンピュータとプログラミング",
      title: "モデル化と確率的シミュレーション",
      summary: "複雑な現実現象から重要な要素だけを抜き出してモデル化し、コンピュータ上で仮想実験を行う手法。",
      definition: "時間変化を数式で追う確定的モデルと、乱数を用いて不確実な現象を再現する確率的モデル（モンテカルロ法・待ち行列シミュレーション等）がある。",
      points: [
        { text: "シミュレーション結果の妥当性は、前提としたモデルの仮定が現実と合っているかの検証が不可欠。" }
      ],
      example: {
        question: "乱数シミュレーションで試行回数を増やすことの効果と限界を述べよ。",
        answer: "試行回数を増やすと偶然のばらつきが減りモデルの理論値に近づくが、モデル自体の仮定が現実とズレている場合はその誤差は解消されない。"
      },
      related: ["info-21-monte-carlo-simulation"],
      keywords: "モデル化 シミュレーション 乱数 モンテカルロ法 待ち行列 情報Ⅰ"
    },
    {
      id: "term-info-ip-dns-https",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報通信ネットワークとデータの活用",
      title: "TCP/IP・パケット交換・DNS・HTTPS",
      summary: "インターネット通信を支えるプロトコル群：データ分割（パケット）、宛先識別（IP）、名前解決（DNS）、暗号化（HTTPS）。",
      definition: "データを小さなパケットに分割してルータ経由で送るパケット交換方式により、回線を効率共有する。TCP は順序復元と再送制御で信頼性を確保し、IP は宛先管理、DNS はドメイン名と IP の対応付け、HTTPS は TLS による暗号化とサーバー認証を担う。",
      points: [
        { text: "IPv4 は 32 bit（約43億個）で枯渇したため、128 bit の IPv6 や NAT（プライベートIP変換）が普及している。" }
      ],
      example: {
        question: "通信途中で一部のパケットが欠損したとき、再送要求を行ってデータの完全性を保つプロトコルは TCP と IP のどちらか。",
        answer: "TCP（IP は宛先への配送・経路選択を担当し、再送制御は行わない）。"
      },
      related: ["info-22-network-roles", "info-24-transfer-time"],
      keywords: "TCP/IP パケット交換 ルータ DNS HTTPS TLS IPv4 IPv6 情報Ⅰ"
    },
    {
      id: "term-info-crypto-signature",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報通信ネットワークとデータの活用",
      title: "共通鍵暗号・公開鍵暗号・デジタル署名・認証局",
      summary: "安全な通信と本人確認を実現する暗号技術と、公開鍵の正当性を保証する公開鍵基盤（PKI）。",
      definition: "共通鍵暗号は高速だが鍵配送が課題。公開鍵暗号は受信者の公開鍵で暗号化し秘密鍵で復号するため鍵配送問題を解決できる。実際の HTTPS では共通鍵を公開鍵暗号で安全に共有するハイブリッド暗号を用いる。デジタル署名は送信者の秘密鍵でハッシュ値に署名し、公開鍵で改ざんと送信者を検証する。",
      points: [
        { text: "認証局（CA）が発行するデジタル証明書により、公開鍵がなりすましでないことを保証する。" }
      ],
      example: {
        question: "公開鍵暗号による『暗号化』と『デジタル署名』では、送信者が使う鍵はそれぞれどれか。",
        answer: "暗号化は『受信者の公開鍵』、デジタル署名は『送信者自身の秘密鍵』を使う。"
      },
      related: ["info-23-crypto-hash-signature"],
      keywords: "共通鍵暗号 公開鍵暗号 ハイブリッド暗号 デジタル署名 ハッシュ 認証局 情報Ⅰ"
    },
    {
      id: "term-info-rdb-keys",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報通信ネットワークとデータの活用",
      title: "関係データベース・主キー・外部キー・正規化",
      summary: "データを二次元の表（テーブル）で管理し、冗長性や更新矛盾を防ぐデータベース設計の基礎。",
      definition: "表の各行をレコード、列をフィールド（属性）という。行を一意に識別する列が『主キー』、別の表の主キーを参照して関連づける列が『外部キー』。重複を分離して表を分割する設計を『正規化』と呼ぶ。",
      points: [
        { text: "1対多の表を結合（JOIN）すると行数が増えるため、集計時は対象単位（人数か件数か）を確認する。" }
      ],
      example: {
        question: "注文表と商品表を分ける（正規化する）ことで防げる問題の例を挙げよ。",
        answer: "商品名の変更時に全注文行を書き換える手間や書き換え漏れ（更新異常）、データの重複による容量増大を防げる。"
      },
      related: ["info-26-relational-db"],
      keywords: "関係データベース 主キー 外部キー 正規化 選択 射影 結合 情報Ⅰ"
    },
    {
      id: "term-info-measurement-scales",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報通信ネットワークとデータの活用",
      title: "データの4つの尺度水準（名義・順序・間隔・比例）",
      summary: "データの数値が持つ意味の段階を4分類し、適切な代表値・演算・グラフを選ぶための基礎分類。",
      definition: "分類のみの名義尺度（学籍番号・血液型）、大小関係をもつ順序尺度（順位・5段階評価）、差に意味がある間隔尺度（摂氏温度・西暦）、絶対0点があり比にも意味がある比例尺度（身長・質量・絶対温度）の4水準がある。",
      points: [
        { text: "名義・順序尺度は質的データ、間隔・比例尺度は量的データに分類される。" },
        { text: "摂氏20℃は10℃の2倍の熱量ではない（比を比較するには絶対温度 K を用いる）。" }
      ],
      example: {
        question: "郵便番号・テストの順位・摂氏温度・通学時間の4つは、それぞれどの尺度水準に当たるか。",
        answer: "郵便番号＝名義尺度、テストの順位＝順序尺度、摂氏温度＝間隔尺度、通学時間＝比例尺度。"
      },
      related: ["info-27-measurement-scales"],
      keywords: "尺度水準 名義尺度 順序尺度 間隔尺度 比例尺度 質的データ 量的データ 情報Ⅰ"
    },
    {
      id: "term-info-correlation-causation",
      subject: "info",
      level: "high",
      course: "info-1",
      unit: "情報通信ネットワークとデータの活用",
      title: "相関関係・因果関係・疑似相関（交絡因子）",
      summary: "2変数がいっしょに増減する『相関』と、一方が原因で他方が結果となる『因果』の厳密な区別。",
      definition: "相関係数 r が高くても、A が B の原因であるとは限らない。背後にある第3の変数（交絡因子）が A と B の両方に影響を与えて見かけ上の相関が生じる現象を『疑似相関』という。",
      points: [
        { text: "典型例：アイスクリームの売上と水難事故件数には強い正の相関があるが、原因は『気温の上昇』という交絡因子。" }
      ],
      example: {
        question: "「学習時間が長い生徒ほどテストの点が高い」という強い正の相関があるとき、散布図や背景要因で確認すべきことは何か。",
        answer: "外れ値や学年・クラス差の影響がないか、また元の学力や指導環境などの交絡因子がないかを検証し、相関だけで単純な因果を断定しないこと。"
      },
      related: ["info-27-measurement-scales", "info-29-correlation-scatter", "info-30-missing-vs-zero"],
      keywords: "相関関係 因果関係 疑似相関 交絡因子 相関係数 散布図 情報Ⅰ"
    }
  );
}
