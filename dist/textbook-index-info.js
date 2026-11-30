"use strict";
{
  const topics = [
    ["info-1", "情報社会の問題解決", [
      ["改善効果の比較（ポイントと相対変化率）", ["info-01-point-relative-change"]],
      ["問題解決と指標設定・資料確認（PPDAC）", ["info-02-problem-solving-kpi"]],
      ["著作権と適法な引用の要件", ["info-03-citation-copyright", "term-info-copyright-citation"]],
      ["個人情報と公開範囲の設計", ["info-04-personal-info-scope", "term-info-personal-data"]],
      ["情報セキュリティの3要素（CIA）", ["info-05-cia-triad", "term-info-cia-triad"]],
      ["アクセス権とバックアップの役割", ["info-06-backup-access-control"]]
    ], "info"],
    ["info-1", "コミュニケーションと情報デザイン", [
      ["必要なビット数と2の累乗の境界", ["info-07-required-bits", "term-info-bit-byte"]],
      ["2進数と16進数の相互変換", ["info-08-binary-hex"]],
      ["単位の統一（B・bit・MB・MiB）", ["info-09-units-byte-mib"]],
      ["非圧縮画像のデータ量計算", ["info-10-image-data-size"]],
      ["非圧縮 PCM 音声のデータ量計算", ["info-11-audio-pcm-size", "term-info-sampling-quantization"]],
      ["文字コードと UTF-8 のバイト数", ["info-12-utf8-bytes", "term-info-utf8-encoding"]],
      ["データ圧縮（圧縮後割合・削減割合・可逆/非可逆）", ["info-13-compression-ratio", "term-info-compression"]],
      ["情報デザインとアクセシビリティ", ["info-14-accessibility-design", "term-info-accessibility"]]
    ], "info"],
    ["info-1", "コンピュータとプログラミング", [
      ["CPU・主記憶・補助記憶と揮発性", ["info-15-cpu-memory-storage", "term-info-memory-hierarchy"]],
      ["商と余りによる周期処理（剰余演算）", ["info-16-quotient-remainder-cycle"]],
      ["論理式の否定とド・モルガンの法則", ["info-17-logic-demorgan", "term-info-logic-gates"]],
      ["反復回数とループ端点・配列添字", ["info-18-loop-count"]],
      ["二分探索と最大ステップ数", ["info-19-binary-search", "term-info-search-complexity"]],
      ["選択ソートと比較回数（三角数）", ["info-20-selection-sort"]],
      ["モデル化と乱数シミュレーション", ["info-21-monte-carlo-simulation", "term-info-simulation"]]
    ], "info"],
    ["info-1", "情報通信ネットワークとデータの活用", [
      ["ネットワークの役割分担（IP・ルータ・DNS・HTTPS）", ["info-22-network-roles", "term-info-ip-dns-https"]],
      ["暗号化・ハッシュ・デジタル署名の使い分け", ["info-23-crypto-hash-signature", "term-info-crypto-signature"]],
      ["ファイル転送時間の計算（bit 統一）", ["info-24-transfer-time"]],
      ["回線利用率と実効転送速度", ["info-25-effective-throughput"]],
      ["関係データベース（選択・射影・結合・主キー）", ["info-26-relational-db", "term-info-rdb-keys"]],
      ["データの4つの尺度水準", ["info-27-measurement-scales", "term-info-measurement-scales"]],
      ["全体平均と加重平均", ["info-28-weighted-mean"]],
      ["散布図と相関係数・疑似相関", ["info-29-correlation-scatter", "term-info-correlation-causation"]],
      ["データクレンジング（欠損値とゼロの区別）", ["info-30-missing-vs-zero"]]
    ], "info"]
  ];

  (globalThis.TextbookTopics = globalThis.TextbookTopics || []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources["info"] = [
    { title: "文部科学省『高等学校学習指導要領解説 情報編』", url: "https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_01831.html" },
    { title: "文部科学省『高等学校情報科「情報Ⅰ」教員研修用教材』", url: "https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/1416756.htm" },
    { title: "IPA『基本情報技術者試験シラバス・情報セキュリティ対策』", url: "https://www.ipa.go.jp/security/anshin/measures/everyday.html" },
    { title: "総務省統計局『なるほど統計学園（データ分析の基礎）』", url: "https://www.stat.go.jp/naruhodo/12_ppdac/analysis.html" }
  ];
}
