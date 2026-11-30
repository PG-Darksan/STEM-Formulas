"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    "info-01-point-relative-change": {
      caption: "回答率 60% → 75% の変化は、差で +15 ポイント、元の 60% を基準にした相対変化率では +25%。",
      shapes: [
        ["text", 240, 18, "ポイント差と相対変化率の違い（60% → 75%）", "sky", 13, "center"],
        ["rect", 46, 86, 86, 90, "blue", "blue-fill"],
        ["text", 89, 131, "60%", "blue", 15, "center"],
        ["text", 89, 192, "変更前", "muted", 11, "center"],
        ["rect", 162, 64, 86, 112, "teal", "teal-fill"],
        ["text", 205, 120, "75%", "teal", 15, "center"],
        ["text", 205, 192, "変更後", "muted", 11, "center"],
        ["dash", 46, 86, 248, 86, "amber"],
        ["arrow", 260, 86, 260, 64, "amber"],
        ["rect", 276, 48, 180, 58, "amber", "amber-fill"],
        ["text", 366, 68, "ポイント差 = 75 − 60", "amber", 12, "center"],
        ["text", 366, 90, "+15 ポイント", "text", 13, "center"],
        ["rect", 276, 120, 180, 58, "purple", "purple-fill"],
        ["text", 366, 140, "相対変化率 = 15 / 60", "purple", 12, "center"],
        ["text", 366, 162, "+25% 増", "text", 13, "center"]
      ]
    },

    "info-02-problem-solving-kpi": {
      caption: "問題定義→データ収集・仮説→対策実行→指標検証のサイクルで、資料の定義と時点を必ずそろえる。",
      shapes: [
        ["text", 240, 18, "問題解決サイクル（PPDAC）と資料確認の4点", "sky", 13, "center"],
        ["rect", 22, 48, 96, 54, "blue", "blue-fill"],
        ["text", 70, 68, "① 問題定義", "blue", 11, "center"],
        ["text", 70, 88, "指標を決める", "text", 10, "center"],
        ["arrow", 122, 75, 140, 75, "muted"],
        ["rect", 144, 48, 96, 54, "teal", "teal-fill"],
        ["text", 192, 68, "② データ収集", "teal", 11, "center"],
        ["text", 192, 88, "原因を仮説化", "text", 10, "center"],
        ["arrow", 244, 75, 262, 75, "muted"],
        ["rect", 266, 48, 96, 54, "amber", "amber-fill"],
        ["text", 314, 68, "③ 対策実行", "amber", 11, "center"],
        ["text", 314, 88, "条件を統一", "text", 10, "center"],
        ["arrow", 366, 75, 384, 75, "muted"],
        ["rect", 388, 48, 74, 54, "green", "green-fill"],
        ["text", 425, 68, "④ 検証", "green", 11, "center"],
        ["text", 425, 88, "効果確認", "text", 10, "center"],
        ["rect", 32, 126, 416, 70, "purple", "purple-fill"],
        ["text", 240, 148, "資料比較前の4チェック項目", "purple", 12, "center"],
        ["text", 240, 174, "作成主体  ／  調査対象  ／  データの定義  ／  対象時点", "text", 12, "center"]
      ]
    },

    "info-03-citation-copyright": {
      caption: "適法な引用には、公表済み・正当な範囲・主従関係・明瞭区別・出所の明示が求められる。",
      shapes: [
        ["text", 240, 18, "著作権法における適法な引用の構造", "sky", 13, "center"],
        ["rect", 30, 42, 420, 154, "blue", "blue-fill"],
        ["text", 240, 62, "自分の本文（主：論考・批評・研究の本体）", "blue", 12, "center"],
        ["rect", 66, 82, 348, 62, "amber", "amber-fill"],
        ["text", 240, 102, "「 引用部分（従：必要最小限・原則改変なし） 」", "amber", 12, "center"],
        ["text", 240, 126, "引用符や枠で本文と明瞭に区別する", "text", 11, "center"],
        ["text", 240, 164, "出典：著者名・記事名・書籍名・URL等を明示", "green", 12, "center"],
        ["text", 240, 184, "※ ライセンス（CC等）に基づく利用は表示条件を確認", "muted", 10, "center"]
      ]
    },

    "info-04-personal-info-scope": {
      caption: "収集・共有前に利用目的と閲覧者を決め、外部公開には個票ではなく集計結果を用いる。",
      shapes: [
        ["text", 240, 18, "個人情報と公開範囲のコントロール", "sky", 13, "center"],
        ["rect", 24, 48, 178, 122, "rose", "rose-fill"],
        ["text", 113, 68, "外部公開NG（個票）", "rose", 12, "center"],
        ["text", 113, 94, "氏名・学籍番号・住所", "text", 11, "center"],
        ["text", 113, 116, "自由記述の個人特定箇所", "text", 11, "center"],
        ["text", 113, 138, "写真背景の名札・Exif", "muted", 11, "center"],
        ["arrow", 208, 108, 258, 108, "green"],
        ["text", 233, 92, "集計・匿名化", "green", 10, "center"],
        ["rect", 264, 48, 192, 122, "green", "green-fill"],
        ["text", 360, 68, "外部公開OK（集計結果）", "green", 12, "center"],
        ["text", 360, 96, "クラス全体の平均・割合", "text", 11, "center"],
        ["text", 360, 120, "目的と閲覧者を事前決定", "text", 11, "center"],
        ["text", 360, 144, "他情報との照合リスク確認", "amber", 11, "center"],
        ["text", 240, 192, "必要最小限の項目だけを扱う（データ最小化の原則）", "muted", 11, "center"]
      ]
    },

    "info-05-cia-triad": {
      caption: "情報セキュリティの3要素：機密性（漏えい防止）・完全性（改ざん防止）・可用性（停止防止）。",
      shapes: [
        ["text", 240, 18, "情報セキュリティの3要素（CIA トライアド）", "sky", 13, "center"],
        ["rect", 150, 42, 180, 56, "blue", "blue-fill"],
        ["text", 240, 62, "機密性 (C)", "blue", 13, "center"],
        ["text", 240, 82, "権限外閲覧・漏えいを防ぐ", "text", 11, "center"],
        ["rect", 26, 132, 194, 62, "amber", "amber-fill"],
        ["text", 123, 152, "完全性 (I)", "amber", 13, "center"],
        ["text", 123, 174, "改ざん・破損・欠損を防ぐ", "text", 11, "center"],
        ["rect", 260, 132, 194, 62, "green", "green-fill"],
        ["text", 357, 152, "可用性 (A)", "green", 13, "center"],
        ["text", 357, 174, "障害・停止せず使える状態", "text", 11, "center"],
        ["line", 180, 98, 123, 132, "dim"],
        ["line", 300, 98, 357, 132, "dim"],
        ["line", 220, 163, 260, 163, "dim"]
      ]
    },

    "info-06-backup-access-control": {
      caption: "アクセス権は閲覧・編集者を制限し、バックアップは原本消失後の復元に備えて同期とは別に保管する。",
      shapes: [
        ["text", 240, 18, "アクセス権（予防）とバックアップ（復元）の役割分担", "sky", 13, "center"],
        ["rect", 24, 46, 206, 98, "blue", "blue-fill"],
        ["text", 127, 66, "アクセス権の制御", "blue", 13, "center"],
        ["text", 127, 90, "管理者：閲覧＋編集", "green", 11, "center"],
        ["text", 127, 110, "一般：閲覧専用（誤編集防止）", "text", 11, "center"],
        ["text", 127, 130, "→ 機密性・完全性を守る", "muted", 10, "center"],
        ["rect", 250, 46, 206, 98, "green", "green-fill"],
        ["text", 353, 66, "バックアップの保管", "green", 13, "center"],
        ["text", 353, 90, "別媒体・別世代で保存", "text", 11, "center"],
        ["text", 353, 110, "復元テストまで確認する", "amber", 11, "center"],
        ["text", 353, 130, "→ 可用性を守る", "muted", 10, "center"],
        ["rect", 34, 160, 412, 40, "rose", "rose-fill"],
        ["text", 240, 180, "注意：クラウド同期は原本の誤削除も同期されるためバックアップと別！", "rose", 11, "center"]
      ]
    },

    "info-07-required-bits": {
      caption: "n bit で表せるのは 2ⁿ 通り。100 種類は 64 < 100 ≦ 128 なので最小 7 bit が必要。",
      shapes: [
        ["text", 240, 18, "必要なビット数と 2 の累乗の境界（2ⁿ ≧ N）", "sky", 13, "center"],
        ["line", 30, 116, 450, 116, "muted"],
        ["circle", 70, 116, 5, "blue", "blue"],
        ["text", 70, 96, "32", "blue", 11, "center"],
        ["text", 70, 136, "5bit", "muted", 10, "center"],
        ["circle", 150, 116, 5, "blue", "blue"],
        ["text", 150, 96, "64", "blue", 11, "center"],
        ["text", 150, 136, "6bit", "muted", 10, "center"],
        ["circle", 224, 116, 6, "amber", "amber"],
        ["text", 224, 72, "N = 100", "amber", 12, "center"],
        ["arrow", 224, 82, 224, 108, "amber"],
        ["circle", 290, 116, 6, "green", "green"],
        ["text", 290, 96, "128", "green", 12, "center"],
        ["text", 290, 136, "7bit (OK)", "green", 11, "center"],
        ["circle", 400, 116, 5, "purple", "purple"],
        ["text", 400, 96, "256", "purple", 11, "center"],
        ["text", 400, 136, "8bit", "muted", 10, "center"],
        ["rect", 46, 160, 388, 42, "green", "green-fill"],
        ["text", 240, 181, "符号なし n bit 整数：0 〜 2ⁿ−1（8 bit なら 0〜255 の 256 通り）", "text", 11, "center"]
      ]
    },

    "info-08-binary-hex": {
      caption: "2進数を右から4桁ずつ区切ると、重み 8・4・2・1 の和がそのまま16進数の1桁になる。",
      shapes: [
        ["text", 240, 18, "2進数と16進数の 4桁⇔1桁 対応（10110110₂ = B6₁₆）", "sky", 13, "center"],
        ["rect", 42, 46, 180, 62, "blue", "blue-fill"],
        ["text", 132, 64, "上位4桁：1  0  1  1", "blue", 13, "center"],
        ["text", 132, 88, "8 + 0 + 2 + 1 = 11", "text", 12, "center"],
        ["rect", 258, 46, 180, 62, "amber", "amber-fill"],
        ["text", 348, 64, "下位4桁：0  1  1  0", "amber", 13, "center"],
        ["text", 348, 88, "0 + 4 + 2 + 0 = 6", "text", 12, "center"],
        ["arrow", 132, 112, 170, 140, "blue"],
        ["arrow", 348, 112, 310, 140, "amber"],
        ["rect", 110, 144, 260, 54, "green", "green-fill"],
        ["text", 240, 164, "16進数：B6₁₆", "green", 15, "center"],
        ["text", 240, 184, "検算：11×16 + 6 = 182₁₀", "text", 12, "center"]
      ]
    },

    "info-09-units-byte-mib": {
      caption: "1 B = 8 bit。また 10進接頭語（MB = 10⁶ B）と 2進接頭語（MiB = 2²⁰ B）を区別する。",
      shapes: [
        ["text", 240, 18, "情報量の単位体系：bit / B と MB / MiB", "sky", 13, "center"],
        ["rect", 34, 44, 412, 44, "amber", "amber-fill"],
        ["text", 240, 66, "1 B（バイト） ＝ 8 bit（ビット）  ／  B/s ＝ 8 × bit/s", "amber", 13, "center"],
        ["rect", 28, 106, 202, 92, "blue", "blue-fill"],
        ["text", 129, 126, "10進接頭語（1000倍ごと）", "blue", 12, "center"],
        ["text", 129, 150, "1 KB = 1,000 B", "text", 11, "center"],
        ["text", 129, 168, "1 MB = 1,000,000 B (10⁶)", "text", 11, "center"],
        ["text", 129, 186, "1 GB = 10⁹ B", "muted", 11, "center"],
        ["rect", 250, 106, 202, 92, "purple", "purple-fill"],
        ["text", 351, 126, "2進接頭語（1024倍ごと）", "purple", 12, "center"],
        ["text", 351, 150, "1 KiB = 1,024 B (2¹⁰)", "text", 11, "center"],
        ["text", 351, 168, "1 MiB = 1,048,576 B (2²⁰)", "text", 11, "center"],
        ["text", 351, 186, "1 GiB = 2³⁰ B", "muted", 11, "center"]
      ]
    },

    "info-10-image-data-size": {
      caption: "非圧縮画像の容量は「横画素 × 縦画素 × 1画素のbit数 ÷ 8」。RGB各8bitなら1画素ちょうど3B。",
      shapes: [
        ["text", 240, 18, "非圧縮ラスター画像のデータ量計算", "sky", 13, "center"],
        ["rect", 42, 54, 156, 98, "blue", "blue-fill"],
        ["text", 120, 44, "横 1,280 px", "blue", 11, "center"],
        ["text", 28, 103, "縦", "blue", 11, "center"],
        ["text", 28, 118, "720", "blue", 10, "center"],
        ["rect", 156, 66, 24, 24, "amber", "amber-fill"],
        ["text", 120, 118, "総画素数", "text", 11, "center"],
        ["text", 120, 134, "921,600 px", "green", 12, "center"],
        ["arrow", 184, 78, 240, 78, "amber"],
        ["rect", 244, 48, 210, 62, "amber", "amber-fill"],
        ["text", 349, 68, "1画素 = R(8) + G(8) + B(8)", "amber", 12, "center"],
        ["text", 349, 90, "= 24 bit = 3 B", "text", 13, "center"],
        ["rect", 244, 124, 210, 64, "green", "green-fill"],
        ["text", 349, 144, "921,600 × 3 B", "text", 12, "center"],
        ["text", 349, 168, "= 2,764,800 B", "green", 14, "center"]
      ]
    },

    "info-11-audio-pcm-size": {
      caption: "音声のデジタル化は標本化（時間軸の分割）と量子化（振幅の段階化）。まず1秒あたりの容量を出す。",
      shapes: [
        ["text", 240, 18, "非圧縮 PCM 音声：標本化・量子化と容量計算", "sky", 13, "center"],
        ["line", 36, 104, 224, 104, "muted"],
        ["path", "M 42 104 Q 84 44 126 104 T 210 104", "blue", "transparent"],
        ["line", 64, 104, 64, 76, "amber"],
        ["line", 84, 104, 84, 68, "amber"],
        ["line", 104, 104, 104, 76, "amber"],
        ["line", 148, 104, 148, 132, "amber"],
        ["line", 168, 104, 168, 140, "amber"],
        ["line", 188, 104, 188, 132, "amber"],
        ["text", 130, 158, "標本化 (Hz) × 量子化 (bit)", "amber", 11, "center"],
        ["rect", 242, 46, 216, 134, "green", "green-fill"],
        ["text", 350, 66, "① 1秒あたりの容量を先に算出", "green", 11, "center"],
        ["text", 350, 90, "48,000 Hz × (16÷8 B) × 2ch", "text", 11, "center"],
        ["text", 350, 114, "= 192,000 B/s", "amber", 13, "center"],
        ["text", 350, 140, "② 秒数を掛ける（例：10秒）", "green", 11, "center"],
        ["text", 350, 162, "= 1,920,000 B", "green", 13, "center"]
      ]
    },

    "info-12-utf8-bytes": {
      caption: "UTF-8 は文字種によって1〜4バイトを使う可変長符号化。ASCII文字は1B、日本語のかな・漢字は主に3B。",
      shapes: [
        ["text", 240, 18, "UTF-8 の可変長バイト数（例：「Aあ」＝ 4 B）", "sky", 13, "center"],
        ["rect", 28, 48, 126, 68, "green", "green-fill"],
        ["text", 91, 68, "ASCII (英数字)", "green", 12, "center"],
        ["text", 91, 92, "1 B / 文字", "text", 14, "center"],
        ["rect", 174, 48, 136, 68, "blue", "blue-fill"],
        ["text", 242, 68, "日本語 (かな・漢字)", "blue", 12, "center"],
        ["text", 242, 92, "主に 3 B / 文字", "text", 14, "center"],
        ["rect", 330, 48, 124, 68, "purple", "purple-fill"],
        ["text", 392, 68, "絵文字・補助漢字", "purple", 12, "center"],
        ["text", 392, 92, "4 B / スカラー値", "text", 13, "center"],
        ["rect", 50, 136, 380, 62, "amber", "amber-fill"],
        ["text", 240, 156, "「Aあ」（BOM・改行なし） → [ 1 B ] + [ 3 B ] = 4 B", "amber", 13, "center"],
        ["text", 240, 180, "※ ファイル全体では改行コードや BOM (3 B) の有無も確認", "muted", 11, "center"]
      ]
    },

    "info-13-compression-ratio": {
      caption: "120 MB を 30 MB に圧縮すると、圧縮後は元の 25%、削減された割合は 75%。",
      shapes: [
        ["text", 240, 18, "圧縮後の割合 (25%) と削減割合 (75%) の区別", "sky", 13, "center"],
        ["rect", 40, 56, 400, 34, "blue", "blue-fill"],
        ["text", 240, 73, "圧縮前：120 MB（100%）", "blue", 12, "center"],
        ["rect", 40, 108, 100, 34, "green", "green-fill"],
        ["text", 90, 125, "30 MB (25%)", "green", 11, "center"],
        ["rect", 140, 108, 300, 34, "amber", "amber-fill"],
        ["text", 290, 125, "削減分：90 MB（削減割合 75%）", "amber", 12, "center"],
        ["rect", 40, 160, 192, 42, "teal", "teal-fill"],
        ["text", 136, 181, "可逆圧縮：完全復元 (PNG/ZIP)", "teal", 11, "center"],
        ["rect", 248, 160, 192, 42, "rose", "rose-fill"],
        ["text", 344, 181, "非可逆圧縮：間引き (JPEG/MP3)", "rose", 11, "center"]
      ]
    },

    "info-14-accessibility-design": {
      caption: "色だけに頼らず、文字・形・線種を併用し、文字と背景に十分な明暗差（コントラスト）を確保する。",
      shapes: [
        ["text", 240, 18, "アクセシビリティに配慮した情報デザイン", "sky", 13, "center"],
        ["rect", 24, 48, 204, 146, "rose", "rose-fill"],
        ["text", 126, 68, "NG：色だけに依存", "rose", 12, "center"],
        ["rect", 50, 88, 152, 30, "red", "transparent"],
        ["text", 126, 103, "（赤枠だけでエラー表示）", "muted", 10, "center"],
        ["line", 52, 148, 198, 134, "red"],
        ["line", 52, 168, 198, 158, "green"],
        ["text", 126, 182, "白黒印刷・色覚差で判別不能", "rose", 10, "center"],
        ["rect", 252, 48, 204, 146, "green", "green-fill"],
        ["text", 354, 68, "OK：形・文字・線種を併用", "green", 12, "center"],
        ["rect", 274, 88, 160, 30, "amber", "amber-fill"],
        ["text", 354, 103, "⚠ 入力必須（文字＋記号）", "amber", 11, "center"],
        ["line", 276, 148, 422, 134, "blue"],
        ["dash", 276, 168, 422, 158, "amber"],
        ["text", 354, 182, "実線・破線＋高コントラスト", "green", 10, "center"]
      ]
    },

    "info-15-cpu-memory-storage": {
      caption: "CPUが命令を実行し、主記憶（RAM・揮発性）が作業領域、補助記憶（SSD・不揮発性）が永続保存を担う。",
      shapes: [
        ["text", 240, 18, "CPU・主記憶（RAM）・補助記憶（SSD）の役割", "sky", 13, "center"],
        ["rect", 24, 58, 118, 90, "amber", "amber-fill"],
        ["text", 83, 82, "CPU", "amber", 15, "center"],
        ["text", 83, 106, "制御・演算", "text", 11, "center"],
        ["text", 83, 126, "命令を実行", "muted", 10, "center"],
        ["arrow", 146, 94, 176, 94, "blue"],
        ["arrow", 176, 112, 146, 112, "blue"],
        ["rect", 180, 58, 124, 90, "blue", "blue-fill"],
        ["text", 242, 80, "主記憶 (RAM)", "blue", 12, "center"],
        ["text", 242, 102, "実行中のデータ", "text", 11, "center"],
        ["text", 242, 124, "高速・揮発性", "rose", 11, "center"],
        ["arrow", 308, 94, 336, 94, "green"],
        ["arrow", 336, 112, 308, 112, "green"],
        ["rect", 340, 58, 118, 90, "green", "green-fill"],
        ["text", 399, 80, "補助記憶 (SSD)", "green", 12, "center"],
        ["text", 399, 102, "ファイル保存", "text", 11, "center"],
        ["text", 399, 124, "大容量・不揮発性", "green", 11, "center"],
        ["text", 240, 184, "停電時：主記憶の未保存データは消え、補助記憶の保存ファイルは残る", "text", 11, "center"]
      ]
    },

    "info-16-quotient-remainder-cycle": {
      caption: "周期 n の繰り返しは 0 番目から並べて x % n を取るだけで、どの位置にあるか一発で求まる。",
      shapes: [
        ["text", 240, 18, "商と余りによる周期の位置決定（x mod n）", "sky", 13, "center"],
        ["rect", 70, 48, 100, 50, "blue", "blue-fill"],
        ["text", 120, 66, "余り 0", "blue", 12, "center"],
        ["text", 120, 86, "A (0, 3, 6…)", "text", 11, "center"],
        ["rect", 190, 48, 100, 50, "amber", "amber-fill"],
        ["text", 240, 66, "余り 1", "amber", 12, "center"],
        ["text", 240, 86, "B (1, 4, 7…)", "text", 11, "center"],
        ["rect", 310, 48, 100, 50, "green", "green-fill"],
        ["text", 360, 66, "余り 2", "green", 12, "center"],
        ["text", 360, 86, "C (2, 5, 8…)", "text", 11, "center"],
        ["arrow", 240, 126, 360, 104, "green"],
        ["rect", 50, 130, 380, 64, "purple", "purple-fill"],
        ["text", 240, 152, "例：17番目（0始まり） → 17 = 3 × 5 + 2", "purple", 13, "center"],
        ["text", 240, 176, "17 mod 3 = 2 なので該当文字は C", "green", 13, "center"]
      ]
    },

    "info-17-logic-demorgan": {
      caption: "ド・モルガンの法則：複合条件を否定するときは各条件を反転し、AND と OR も入れ替える。",
      shapes: [
        ["text", 240, 18, "ド・モルガンの法則と境界の否定", "sky", 13, "center"],
        ["rect", 28, 44, 424, 48, "blue", "blue-fill"],
        ["text", 240, 60, "NOT(A AND B)  ＝  (NOT A) OR (NOT B)", "blue", 13, "center"],
        ["text", 240, 80, "NOT(A OR B)   ＝  (NOT A) AND (NOT B)", "teal", 13, "center"],
        ["rect", 28, 108, 206, 86, "amber", "amber-fill"],
        ["text", 131, 128, "不等号の否定に注意", "amber", 12, "center"],
        ["text", 131, 152, "x < 3  の否定 →  x ≧ 3", "text", 12, "center"],
        ["text", 131, 174, "等号の有無が必ず反転！", "rose", 11, "center"],
        ["rect", 246, 108, 206, 86, "purple", "purple-fill"],
        ["text", 349, 128, "XOR（排他的論理和）", "purple", 12, "center"],
        ["text", 349, 152, "A ≠ B のとき真 (1)", "text", 12, "center"],
        ["text", 349, 174, "A = B のとき偽 (0)", "muted", 11, "center"]
      ]
    },

    "info-18-loop-count": {
      caption: "range(2, 11, 3) は 2 から 11 未満まで 3 ずつ進み、2, 5, 8 の 3 回で終了する（11 は含まない）。",
      shapes: [
        ["text", 240, 18, "反復回数：a から b 未満まで d ずつ進む（range(2, 11, 3)）", "sky", 13, "center"],
        ["line", 44, 104, 436, 104, "muted"],
        ["circle", 90, 104, 7, "green", "green"],
        ["text", 90, 84, "2 (1回目)", "green", 11, "center"],
        ["circle", 186, 104, 7, "green", "green"],
        ["text", 186, 84, "5 (2回目)", "green", 11, "center"],
        ["circle", 282, 104, 7, "green", "green"],
        ["text", 282, 84, "8 (3回目)", "green", 11, "center"],
        ["circle", 378, 104, 7, "rose", "transparent"],
        ["text", 378, 84, "11 (未満で除外)", "rose", 11, "center"],
        ["arrow", 98, 118, 178, 118, "amber"],
        ["arrow", 194, 118, 274, 118, "amber"],
        ["text", 138, 132, "+3", "amber", 11, "center"],
        ["text", 234, 132, "+3", "amber", 11, "center"],
        ["rect", 48, 154, 384, 46, "blue", "blue-fill"],
        ["text", 240, 177, "回数 = max(0, ⌈(b − a) / d⌉) = ⌈(11 − 2) / 3⌉ = 3 回", "blue", 12, "center"]
      ]
    },

    "info-19-binary-search": {
      caption: "二分探索は毎回候補を半分に絞るため、1,000 件でも最大 ⌊log₂1000⌋ + 1 = 10 ステップで終わる。",
      shapes: [
        ["text", 240, 18, "二分探索：毎回候補を半分に絞る（最大 ⌊log₂ n⌋ + 1 回）", "sky", 13, "center"],
        ["rect", 40, 44, 400, 24, "blue", "blue-fill"],
        ["text", 240, 56, "1回目：候補 1,000 件（中央と比較）", "blue", 11, "center"],
        ["rect", 240, 76, 200, 24, "teal", "teal-fill"],
        ["text", 340, 88, "2回目：500 件", "teal", 11, "center"],
        ["rect", 240, 108, 100, 24, "amber", "amber-fill"],
        ["text", 290, 120, "3回目：250 件", "amber", 11, "center"],
        ["rect", 290, 140, 50, 22, "green", "green-fill"],
        ["text", 360, 151, "… 10回目で1件に確定！", "green", 11, "left"],
        ["text", 130, 116, "前提：データが", "rose", 12, "center"],
        ["text", 130, 136, "整列済みであること", "rose", 12, "center"],
        ["text", 240, 194, "2⁹ (512) ≦ 1,000 < 2¹⁰ (1,024) → 最大 10 ステップ", "text", 12, "center"]
      ]
    },

    "info-20-selection-sort": {
      caption: "選択ソートは未整列部分の最小値を毎回探すため、比較回数は (n−1)+(n−2)+…+1 = n(n−1)/2 回。",
      shapes: [
        ["text", 240, 18, "選択ソートの比較回数 ＝ 三角数 n(n − 1) / 2", "sky", 13, "center"],
        ["rect", 44, 46, 210, 20, "blue", "blue-fill"],
        ["text", 268, 56, "1周目：n − 1 回（7回）", "blue", 11, "left"],
        ["rect", 44, 72, 180, 20, "teal", "teal-fill"],
        ["text", 238, 82, "2周目：n − 2 回（6回）", "teal", 11, "left"],
        ["rect", 44, 98, 150, 20, "amber", "amber-fill"],
        ["text", 208, 108, "3周目：n − 3 回（5回）", "amber", 11, "left"],
        ["text", 104, 130, "⋮", "muted", 14, "center"],
        ["rect", 44, 144, 34, 20, "green", "green-fill"],
        ["text", 92, 154, "最終周：1 回", "green", 11, "left"],
        ["rect", 34, 174, 412, 32, "purple", "purple-fill"],
        ["text", 240, 190, "合計 = n(n−1)/2（例：n = 8 → 28回。交換回数とは区別！）", "purple", 12, "center"]
      ]
    },

    "info-21-monte-carlo-simulation": {
      caption: "モデル上で乱数試行を繰り返すと成功割合はモデルの理論値に近づくが、モデルの仮定誤りは直らない。",
      shapes: [
        ["text", 240, 18, "乱数シミュレーションによる確率推定", "sky", 13, "center"],
        ["arrow", 56, 168, 426, 168, "muted"],
        ["arrow", 56, 168, 56, 44, "muted"],
        ["text", 426, 184, "試行回数 N", "muted", 11, "right"],
        ["text", 44, 44, "割合", "muted", 11, "center"],
        ["dash", 56, 104, 420, 104, "green"],
        ["text", 48, 104, "1/6", "green", 11, "right"],
        ["path", "M 66 64 L 106 142 L 150 86 L 200 118 L 260 96 L 330 108 L 410 105", "amber", "transparent"],
        ["text", 310, 68, "試行回数↑で理論値に収束", "green", 11, "center"],
        ["text", 240, 196, "注意：モデル自体の仮定が現実とズレていると、回数を増やしても直らない", "rose", 10, "center"]
      ]
    },

    "info-22-network-roles": {
      caption: "DNSでIPを調べ、ルータがIP宛先へパケットを中継し、HTTPS(TLS)が通信経路を暗号化保護する。",
      shapes: [
        ["text", 240, 18, "Web通信の4役割：DNS・IP・ルータ・HTTPS", "sky", 13, "center"],
        ["rect", 22, 92, 86, 56, "blue", "blue-fill"],
        ["text", 65, 114, "端末", "blue", 12, "center"],
        ["text", 65, 134, "ブラウザ", "text", 10, "center"],
        ["rect", 150, 38, 140, 44, "amber", "amber-fill"],
        ["text", 220, 54, "① DNS サーバー", "amber", 11, "center"],
        ["text", 220, 72, "ドメイン名 → IP解決", "text", 10, "center"],
        ["arrow", 80, 90, 146, 62, "amber"],
        ["rect", 184, 104, 106, 44, "teal", "teal-fill"],
        ["text", 237, 120, "② ルータ群", "teal", 11, "center"],
        ["text", 237, 138, "IP宛先へ中継", "text", 10, "center"],
        ["arrow", 112, 124, 180, 124, "green"],
        ["arrow", 294, 124, 360, 124, "green"],
        ["rect", 364, 92, 94, 56, "green", "green-fill"],
        ["text", 411, 114, "Webサーバ", "green", 12, "center"],
        ["text", 411, 134, "IPアドレス", "text", 10, "center"],
        ["rect", 40, 166, 400, 36, "purple", "purple-fill"],
        ["text", 240, 184, "③ HTTPS (TLS)：通信経路を暗号化（※記事内容の真偽は別確認）", "purple", 11, "center"]
      ]
    },

    "info-23-crypto-hash-signature": {
      caption: "暗号化は機密性、ハッシュ値は改ざん検知（完全性）、デジタル署名は完全性＋送信者証明（真正性）。",
      shapes: [
        ["text", 240, 18, "暗号化・ハッシュ値・デジタル署名の目的比較", "sky", 13, "center"],
        ["rect", 20, 48, 138, 144, "blue", "blue-fill"],
        ["text", 89, 70, "暗号化", "blue", 13, "center"],
        ["text", 89, 96, "目的：内容を隠す", "text", 11, "center"],
        ["text", 89, 118, "(機密性)", "blue", 11, "center"],
        ["text", 89, 146, "鍵を持つ相手だけ", "muted", 10, "center"],
        ["text", 89, 164, "復号して読める", "muted", 10, "center"],
        ["rect", 171, 48, 138, 144, "amber", "amber-fill"],
        ["text", 240, 70, "ハッシュ値", "amber", 13, "center"],
        ["text", 240, 96, "目的：同一性照合", "text", 11, "center"],
        ["text", 240, 118, "(完全性)", "amber", 11, "center"],
        ["text", 240, 146, "データの指紋", "muted", 10, "center"],
        ["text", 240, 164, "1bit変化で激変", "muted", 10, "center"],
        ["rect", 322, 48, 138, 144, "green", "green-fill"],
        ["text", 391, 70, "デジタル署名", "green", 13, "center"],
        ["text", 391, 96, "目的：改変+本人検証", "text", 10, "center"],
        ["text", 391, 118, "(完全性+真正性)", "green", 10, "center"],
        ["text", 391, 146, "秘密鍵で署名", "muted", 10, "center"],
        ["text", 391, 164, "公開鍵で検証", "muted", 10, "center"]
      ]
    },

    "info-24-transfer-time": {
      caption: "データ量 [B] を 8 倍して [bit] にそろえてから、実効速度 [bit/s] で割ると転送時間 [秒] が出る。",
      shapes: [
        ["text", 240, 18, "ファイル転送時間の計算（バイト → ビット換算）", "sky", 13, "center"],
        ["rect", 28, 52, 134, 62, "blue", "blue-fill"],
        ["text", 95, 72, "ファイル容量", "blue", 11, "center"],
        ["text", 95, 96, "150 MB", "text", 14, "center"],
        ["arrow", 166, 83, 206, 83, "amber"],
        ["text", 186, 68, "× 8", "amber", 13, "center"],
        ["rect", 210, 52, 128, 62, "amber", "amber-fill"],
        ["text", 274, 72, "ビットに統一", "amber", 11, "center"],
        ["text", 274, 96, "1,200 Mbit", "text", 14, "center"],
        ["arrow", 342, 83, 378, 83, "green"],
        ["text", 360, 68, "÷60", "green", 12, "center"],
        ["rect", 382, 52, 76, 62, "green", "green-fill"],
        ["text", 420, 72, "転送時間", "green", 11, "center"],
        ["text", 420, 96, "20 秒", "green", 14, "center"],
        ["rect", 40, 138, 400, 54, "purple", "purple-fill"],
        ["text", 240, 158, "転送時間 [秒] = データ量 [bit] ÷ 実効転送速度 [bit/s]", "purple", 12, "center"],
        ["text", 240, 178, "※ M の定義 (10⁶ か 2²⁰ か) も両方そろえる", "muted", 11, "center"]
      ]
    },

    "info-25-effective-throughput": {
      caption: "公称速度 S に利用率 u を掛けて先に実効速度 S×u を求め、データ量を割って転送時間を出す。",
      shapes: [
        ["text", 240, 18, "回線利用率と実効転送速度（40 Mbit/s × 25% = 10 Mbit/s）", "sky", 13, "center"],
        ["rect", 40, 52, 400, 32, "dim", "transparent"],
        ["rect", 40, 52, 100, 32, "green", "green-fill"],
        ["text", 90, 68, "実効 25%", "green", 11, "center"],
        ["text", 290, 68, "混雑・再送・ヘッダー等（75%）", "muted", 11, "center"],
        ["text", 240, 100, "公称速度 S = 40 Mbit/s → 実効速度 = 40 × 0.25 = 10 Mbit/s", "amber", 12, "center"],
        ["rect", 50, 124, 380, 70, "blue", "blue-fill"],
        ["text", 240, 148, "転送時間 = データ量 ÷ (S × u)", "blue", 14, "center"],
        ["text", 240, 174, "例：80 Mbit ÷ 10 Mbit/s = 8 秒", "green", 13, "center"]
      ]
    },

    "info-26-relational-db": {
      caption: "選択は条件で行を絞り、射影は必要な列を取り出し、結合は共通キー（主キー等）で複数の表をつなぐ。",
      shapes: [
        ["text", 240, 18, "関係データベースの基本3操作：選択・射影・結合", "sky", 13, "center"],
        ["rect", 22, 46, 134, 114, "blue", "blue-fill"],
        ["text", 89, 64, "選択 (行を絞る)", "blue", 11, "center"],
        ["rect", 34, 78, 110, 18, "dim", "transparent"],
        ["rect", 34, 100, 110, 18, "green", "green-fill"],
        ["rect", 34, 122, 110, 18, "dim", "transparent"],
        ["text", 89, 150, "WHERE 条件", "muted", 10, "center"],
        ["rect", 173, 46, 134, 114, "amber", "amber-fill"],
        ["text", 240, 64, "射影 (列を抜く)", "amber", 11, "center"],
        ["rect", 190, 78, 28, 62, "amber", "amber-fill"],
        ["rect", 224, 78, 28, 62, "dim", "transparent"],
        ["rect", 258, 78, 28, 62, "amber", "amber-fill"],
        ["text", 240, 150, "SELECT 列名", "muted", 10, "center"],
        ["rect", 324, 46, 134, 114, "purple", "purple-fill"],
        ["text", 391, 64, "結合 (キーで接続)", "purple", 11, "center"],
        ["rect", 336, 84, 46, 48, "blue", "blue-fill"],
        ["text", 359, 108, "生徒表", "text", 10, "center"],
        ["rect", 400, 84, 46, 48, "teal", "teal-fill"],
        ["text", 423, 108, "提出表", "text", 10, "center"],
        ["line", 382, 108, 400, 108, "amber"],
        ["text", 391, 150, "JOIN (1対多で行増)", "muted", 10, "center"],
        ["text", 240, 190, "主キー：各行を一意に識別する列（重複・空欄不可）", "green", 11, "center"]
      ]
    },

    "info-27-measurement-scales": {
      caption: "4つの尺度水準は右へ行くほど許される演算が増える。摂氏温度は間隔尺度、絶対温度は比例尺度。",
      shapes: [
        ["text", 240, 18, "データの4つの尺度水準（名義 → 順序 → 間隔 → 比例）", "sky", 13, "center"],
        ["rect", 16, 48, 104, 140, "muted", "transparent"],
        ["text", 68, 68, "名義尺度", "text", 12, "center"],
        ["text", 68, 92, "分類のみ", "muted", 11, "center"],
        ["text", 68, 118, "例：学籍番号", "muted", 10, "center"],
        ["text", 68, 146, "集計：件数", "blue", 10, "center"],
        ["text", 68, 166, "最頻値", "blue", 10, "center"],
        ["rect", 130, 48, 104, 140, "blue", "blue-fill"],
        ["text", 182, 68, "順序尺度", "blue", 12, "center"],
        ["text", 182, 92, "＋ 大小順", "text", 11, "center"],
        ["text", 182, 118, "例：順位・評価", "muted", 10, "center"],
        ["text", 182, 146, "＋ 中央値", "blue", 10, "center"],
        ["text", 182, 166, "四分位数", "blue", 10, "center"],
        ["rect", 244, 48, 104, 140, "amber", "amber-fill"],
        ["text", 296, 68, "間隔尺度", "amber", 12, "center"],
        ["text", 296, 92, "＋ 差に意味", "text", 11, "center"],
        ["text", 296, 118, "例：摂氏℃", "muted", 10, "center"],
        ["text", 296, 146, "＋ 平均・差", "amber", 10, "center"],
        ["text", 296, 166, "比は不可！", "rose", 10, "center"],
        ["rect", 358, 48, 106, 140, "green", "green-fill"],
        ["text", 411, 68, "比例尺度", "green", 12, "center"],
        ["text", 411, 92, "＋ 比・絶対0", "text", 11, "center"],
        ["text", 411, 118, "例：身長・K", "muted", 10, "center"],
        ["text", 411, 146, "＋ 比率・倍", "green", 10, "center"],
        ["text", 411, 166, "全演算OK", "green", 10, "center"]
      ]
    },

    "info-28-weighted-mean": {
      caption: "人数が異なる群を統合するときは件数で重みづけする。10人80点と30人60点の全体平均は65点。",
      shapes: [
        ["text", 240, 18, "全体平均は各群の件数で重みづけ（加重平均）", "sky", 13, "center"],
        ["rect", 32, 54, 96, 72, "blue", "blue-fill"],
        ["text", 80, 74, "A組 (10人)", "blue", 12, "center"],
        ["text", 80, 96, "平均 80点", "text", 12, "center"],
        ["text", 80, 114, "合計 800", "muted", 10, "center"],
        ["rect", 148, 54, 296, 72, "amber", "amber-fill"],
        ["text", 296, 74, "B組 (30人：A組の3倍の重み)", "amber", 12, "center"],
        ["text", 296, 96, "平均 60点", "text", 12, "center"],
        ["text", 296, 114, "合計 1,800", "muted", 10, "center"],
        ["rect", 46, 144, 388, 56, "green", "green-fill"],
        ["text", 240, 164, "全体平均 = (800 + 1800) ÷ 40 = 65 点", "green", 14, "center"],
        ["text", 240, 186, "※ 単純平均 (80+60)/2 = 70 点は誤り！", "rose", 11, "center"]
      ]
    },

    "info-29-correlation-scatter": {
      caption: "y = x² のように明確な曲線関係があっても、左右の偏差積が打ち消し合い相関係数は r = 0 になる。",
      shapes: [
        ["text", 240, 18, "散布図を先に見る理由（曲線関係 y = x² で r = 0）", "sky", 13, "center"],
        ["arrow", 50, 168, 224, 168, "muted"],
        ["arrow", 137, 178, 137, 46, "muted"],
        ["circle", 77, 68, 5, "amber", "amber"],
        ["circle", 107, 138, 5, "amber", "amber"],
        ["circle", 137, 162, 5, "amber", "amber"],
        ["circle", 167, 138, 5, "amber", "amber"],
        ["circle", 197, 68, 5, "amber", "amber"],
        ["path", "M 77 68 Q 137 220 197 68", "blue", "transparent"],
        ["text", 137, 194, "強い曲線関係なのに r = 0", "amber", 11, "center"],
        ["rect", 248, 50, 208, 138, "purple", "purple-fill"],
        ["text", 352, 72, "散布図チェック3項目", "purple", 12, "center"],
        ["text", 352, 100, "① 曲線関係（U字など）がないか", "text", 11, "center"],
        ["text", 352, 124, "② 外れ値が r を歪めていないか", "text", 11, "center"],
        ["text", 352, 148, "③ 疑似相関（第3の要因）でないか", "text", 11, "center"],
        ["text", 352, 172, "→ 相関があっても因果とは限らない", "rose", 10, "center"]
      ]
    },

    "info-30-missing-vs-zero": {
      caption: "未入力（欠損）は有効件数から外し、実測の 0 は母数に含める。前処理ルールを必ず記録する。",
      shapes: [
        ["text", 240, 18, "欠損値（未入力）とゼロ（実測 0）の区別", "sky", 13, "center"],
        ["rect", 100, 42, 280, 34, "blue", "blue-fill"],
        ["text", 240, 59, "データ： [ 60点,   空欄 / 0,   90点 ]", "blue", 12, "center"],
        ["arrow", 160, 78, 128, 104, "green"],
        ["arrow", 320, 78, 352, 104, "amber"],
        ["rect", 24, 108, 206, 86, "green", "green-fill"],
        ["text", 127, 128, "空欄 ＝ 欠損値（未入力）", "green", 12, "center"],
        ["text", 127, 152, "有効 2 件で割る", "text", 12, "center"],
        ["text", 127, 174, "(60 + 90) ÷ 2 = 75 点", "green", 13, "center"],
        ["rect", 250, 108, 206, 86, "amber", "amber-fill"],
        ["text", 353, 128, "0 ＝ 実測された 0 点", "amber", 12, "center"],
        ["text", 353, 152, "全 3 件で割る", "text", 12, "center"],
        ["text", 353, 174, "(60 + 0 + 90) ÷ 3 = 50 点", "amber", 13, "center"]
      ]
    }
  });
}
