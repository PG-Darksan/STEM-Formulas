"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 中1：大地の変化（火山・地震・地層）（7図） ====================

    // 1. 火山の形とマグマの粘り気（3タイプ）
    "earth-mid-volcano-magma": {
      caption: "マグマの粘り気（SiO₂量）が大きいほど傾斜が急で激しい噴火になり、火山岩は白っぽくなる。",
      shapes: [
        // 上部傾向矢印
        ["arrow", 60, 26, 420, 26, "amber"],
        ["text", 240, 16, "マグマの粘り気・SiO₂量：小 → 大（噴火：穏やか → 激しい）", "amber", 12, "center"],
        // 地表ベースライン
        ["line", 20, 162, 460, 162, "muted"],

        // 左：盾状火山（傾斜ゆるやか）
        ["path", "M 24 162 Q 86 118 152 162 Z", "red", "red-fill"],
        ["path", "M 82 162 L 84 134 L 92 134 L 94 162 Z", "red", "red"],
        ["path", "M 70 140 Q 88 128 106 140", "amber", "transparent"],
        ["text", 88, 102, "盾状火山", "red", 13, "center"],
        ["text", 88, 178, "粘り気：小・黒っぽい", "text", 12, "center"],
        ["text", 88, 196, "例：マウナロア", "muted", 12, "center"],

        // 中央：成層火山（円すい形）
        ["path", "M 176 162 L 232 78 L 248 78 L 304 162 Z", "amber", "amber-fill"],
        ["path", "M 236 162 L 238 78 L 242 78 L 244 162 Z", "red", "red"],
        ["dash", 202, 124, 278, 124, "amber"],
        ["dash", 190, 144, 290, 144, "amber"],
        ["text", 240, 62, "成層火山", "amber", 13, "center"],
        ["text", 240, 178, "粘り気：中・円すい形", "text", 12, "center"],
        ["text", 240, 196, "例：富士山・桜島", "muted", 12, "center"],

        // 右：溶岩ドーム（急傾斜・激しい噴火）
        ["path", "M 358 162 Q 362 84 396 84 Q 430 84 434 162 Z", "purple", "purple-fill"],
        ["path", "M 390 162 L 392 92 L 400 92 L 402 162 Z", "red", "red"],
        ["circle", 386, 62, 8, "muted", "purple-fill"],
        ["circle", 406, 56, 10, "muted", "purple-fill"],
        ["text", 396, 44, "溶岩ドーム", "purple", 13, "center"],
        ["text", 396, 178, "粘り気：大・白っぽい", "text", 12, "center"],
        ["text", 396, 196, "例：昭和新山・雲仙", "muted", 12, "center"]
      ]
    },

    // 2. 火成岩の分類（火山岩・深成岩と組織・色）
    "earth-mid-igneous-rocks": {
      caption: "火成岩は冷え方で組織（斑状・等粒状）が、鉱物の割合で色（白っぽい〜黒っぽい）が決まる。",
      shapes: [
        // 上部カラー傾向
        ["arrow", 148, 24, 444, 24, "muted"],
        ["text", 184, 38, "白っぽい（無色鉱物 多）", "blue", 12, "center"],
        ["text", 404, 38, "黒っぽい（有色鉱物 多）", "purple", 12, "center"],

        // 上段：火山岩（斑状組織）
        ["text", 72, 62, "火山岩（急冷）", "amber", 13, "center"],
        ["circle", 54, 94, 22, "amber", "amber-fill"],
        ["rect", 42, 84, 9, 8, "text", "text"],
        ["rect", 58, 96, 8, 9, "text", "text"],
        ["circle", 46, 103, 2, "muted", "muted"],
        ["circle", 62, 84, 2, "muted", "muted"],
        ["circle", 54, 94, 2, "muted", "muted"],
        ["text", 104, 94, "斑状組織", "amber", 12, "center"],

        ["rect", 142, 54, 102, 54, "blue", "blue-fill"],
        ["text", 193, 76, "流紋岩", "text", 14, "center"],
        ["text", 193, 96, "（白っぽい）", "blue", 12, "center"],

        ["rect", 252, 54, 102, 54, "amber", "amber-fill"],
        ["text", 303, 76, "安山岩", "text", 14, "center"],
        ["text", 303, 96, "（中間色）", "amber", 12, "center"],

        ["rect", 362, 54, 102, 54, "purple", "purple-fill"],
        ["text", 413, 76, "玄武岩", "text", 14, "center"],
        ["text", 413, 96, "（黒っぽい）", "purple", 12, "center"],

        // 下段：深成岩（等粒状組織）
        ["text", 72, 130, "深成岩（徐冷）", "green", 13, "center"],
        ["circle", 54, 162, 22, "green", "green-fill"],
        ["path", "M 36 156 L 52 146 L 68 158 L 54 176 Z", "green", "transparent"],
        ["line", 52, 146, 54, 176, "green"],
        ["line", 36, 156, 68, 158, "green"],
        ["text", 106, 162, "等粒状組織", "green", 12, "center"],

        ["rect", 142, 122, 102, 54, "blue", "blue-fill"],
        ["text", 193, 144, "花こう岩", "text", 14, "center"],
        ["text", 193, 164, "（白っぽい）", "blue", 12, "center"],

        ["rect", 252, 122, 102, 54, "amber", "amber-fill"],
        ["text", 303, 144, "閃緑岩", "text", 14, "center"],
        ["text", 303, 164, "（中間色）", "amber", 12, "center"],

        ["rect", 362, 122, 102, 54, "purple", "purple-fill"],
        ["text", 413, 144, "斑れい岩", "text", 14, "center"],
        ["text", 413, 164, "（黒っぽい）", "purple", 12, "center"],

        // 語呂合わせ
        ["text", 240, 196, "覚え方：「りゅうあんげん（火山岩）」「か せん はん（深成岩）」", "muted", 12, "center"]
      ]
    },

    // 3. 地震波（P波・S波）の走時曲線と初期微動継続時間
    "earth-mid-earthquake-ps": {
      caption: "P波（速い）とS波（遅い）の到着時刻の差が初期微動継続時間Tで、震源距離dに比例する。",
      shapes: [
        // 走時グラフ軸
        ["arrow", 56, 184, 316, 184, "muted"],
        ["arrow", 56, 184, 56, 22, "muted"],
        ["text", 296, 198, "震源距離 d", "text", 12, "center"],
        ["text", 56, 16, "時刻 t", "text", 12, "center"],
        ["text", 44, 194, "発生", "muted", 12, "center"],

        // P波・S波直線（原点から）
        ["line", 56, 184, 296, 114, "blue"],
        ["line", 56, 184, 296, 36, "red"],
        ["text", 282, 128, "P波（速い）", "blue", 12, "center"],
        ["text", 256, 40, "S波（遅い）", "red", 12, "center"],

        // 距離 d₁ での初期微動継続時間 T
        ["dash", 196, 184, 196, 98, "dim"],
        ["circle", 196, 143, 4, "blue", "blue"],
        ["circle", 196, 98, 4, "red", "red"],
        ["arrow", 196, 140, 196, 102, "amber"],
        ["text", 148, 120, "初期微動", "amber", 12, "center"],
        ["text", 148, 134, "継続時間 T", "amber", 12, "center"],
        ["text", 196, 198, "d", "amber", 12, "center"],

        // 右：地震計の波形イメージ
        ["rect", 332, 26, 132, 166, "dim", "transparent"],
        ["text", 398, 40, "地震計の波形", "text", 13, "center"],
        ["line", 398, 52, 398, 178, "dim"],
        // P波到着〜S波到着（小振幅）
        ["path", "M 398 56 L 404 64 L 392 72 L 405 80 L 391 88 L 404 96", "blue", "transparent"],
        // S波到着〜主要動（大振幅）
        ["path", "M 404 96 L 368 106 L 430 116 L 364 126 L 432 136 L 374 146 L 420 156 L 386 166 L 398 174", "red", "transparent"],
        ["text", 362, 74, "初期", "blue", 12, "center"],
        ["text", 362, 88, "微動", "blue", 12, "center"],
        ["text", 364, 168, "主要動", "red", 12, "center"],
        ["text", 398, 198, "T ∝ 震源距離 d", "amber", 12, "center"]
      ]
    },

    // 4. 震度とマグニチュードの違い
    "earth-mid-magnitude-intensity": {
      caption: "マグニチュードMは地震そのものの規模（1つ）、震度は各地点のゆれの強さ（震源から離れるほど小さい）。",
      shapes: [
        // 上部説明
        ["text", 240, 20, "M（マグニチュード）＝規模（1つ） ／ 震度＝各地のゆれ（10階級）", "text", 12, "center"],

        // 地表と地下断面
        ["rect", 24, 92, 432, 108, "dim", "blue-fill"],
        ["line", 24, 92, 456, 92, "green"],

        // 震源と同心円状の地震波
        ["circle", 118, 164, 7, "red", "red"],
        ["path", "M 82 164 A 36 36 0 0 1 154 164", "red", "transparent"],
        ["path", "M 48 164 A 70 70 0 0 1 188 164", "amber", "transparent"],
        ["path", "M 30 106 A 110 110 0 0 1 228 164", "blue", "transparent"],
        ["dash", 118, 164, 118, 92, "amber"],
        ["circle", 118, 92, 5, "amber", "amber"],
        ["text", 118, 184, "震源（M = 7.0）", "red", 13, "center"],
        ["text", 118, 76, "震央", "amber", 13, "center"],

        // 地点A（震央に近い→震度大）
        ["rect", 196, 54, 18, 38, "red", "red-fill"],
        ["text", 205, 42, "地点A：震度6弱", "red", 12, "center"],
        ["arrow", 180, 66, 192, 66, "red"],
        ["arrow", 230, 66, 218, 66, "red"],

        // 地点B（震源から遠い→震度小）
        ["rect", 354, 68, 18, 24, "green", "green-fill"],
        ["text", 363, 52, "地点B：震度3", "green", 12, "center"],

        // 右下：エネルギーの目安
        ["rect", 254, 114, 192, 74, "amber", "amber-fill"],
        ["text", 350, 134, "マグニチュードとエネルギー", "amber", 12, "center"],
        ["text", 350, 154, "M が +1 → 約 32 倍", "text", 13, "center"],
        ["text", 350, 174, "M が +2 → 1000 倍", "text", 13, "center"]
      ]
    },

    // 5. 流水のはたらきと堆積岩の粒の大きさ
    "earth-mid-sedimentary-layers": {
      caption: "川から海へ運ばれた土砂は、粒が大きく重いれきから河口近くに積もり、沖合ほど砂・泥の順に堆積する。",
      shapes: [
        // 陸地・川・海面・海底
        ["path", "M 20 42 L 122 96 L 122 192 L 20 192 Z", "amber", "amber-fill"],
        ["line", 122, 96, 460, 96, "blue"],
        ["path", "M 122 96 Q 260 156 456 176 L 456 192 L 122 192 Z", "muted", "blue-fill"],
        ["arrow", 36, 42, 112, 82, "blue"],
        ["text", 64, 28, "川の流れ", "blue", 12, "center"],
        ["text", 424, 84, "海面", "blue", 12, "center"],

        // 上部傾向矢印
        ["arrow", 134, 34, 444, 34, "green"],
        ["text", 288, 22, "河口に近い（粒 大・重い） → 沖合（粒 小・軽い）", "green", 12, "center"],

        // れき（河口付近）
        ["circle", 142, 114, 6, "amber", "amber-fill"],
        ["circle", 158, 122, 5, "amber", "amber-fill"],
        ["circle", 174, 128, 6, "amber", "amber-fill"],
        ["text", 162, 62, "れき岩", "amber", 13, "center"],
        ["text", 162, 78, "2mm以上", "muted", 12, "center"],

        // 砂（中間）
        ["circle", 224, 144, 3, "green", "green"],
        ["circle", 238, 150, 3, "green", "green"],
        ["circle", 252, 152, 3, "green", "green"],
        ["circle", 266, 156, 3, "green", "green"],
        ["text", 248, 62, "砂岩", "green", 13, "center"],
        ["text", 248, 78, "中粒", "muted", 12, "center"],

        // 泥（沖合）
        ["line", 306, 162, 356, 166, "blue"],
        ["line", 310, 170, 358, 174, "blue"],
        ["text", 332, 62, "泥岩", "blue", 13, "center"],
        ["text", 332, 78, "1/16mm以下", "muted", 12, "center"],

        // 石灰岩・チャート（さらに沖の生物遺骸）
        ["circle", 410, 166, 5, "purple", "purple-fill"],
        ["circle", 426, 168, 5, "purple", "purple-fill"],
        ["text", 418, 62, "石灰岩など", "purple", 12, "center"],

        // 下部補足
        ["text", 240, 202, "※ 火山灰が堆積＝凝灰岩 ／ 石灰岩はうすい塩酸でCO₂発生", "text", 12, "center"]
      ]
    },

    // 6. 示準化石と示相化石の比較
    "earth-mid-index-facies-fossil": {
      caption: "示準化石は地層の「時代」を、示相化石は堆積当時の「環境」を特定する手がかりになる。",
      shapes: [
        // 左パネル：示準化石
        ["rect", 18, 20, 214, 182, "amber", "transparent"],
        ["rect", 18, 20, 214, 32, "amber", "amber-fill"],
        ["text", 125, 36, "示準化石（時代を知る）", "amber", 14, "center"],
        ["text", 125, 68, "条件：広い範囲 × 短い期間", "text", 12, "center"],
        ["line", 30, 82, 220, 82, "dim"],

        ["rect", 28, 92, 54, 24, "blue", "blue-fill"],
        ["text", 55, 104, "古生代", "blue", 12, "center"],
        ["text", 92, 104, "三葉虫・フズリナ", "text", 12, "left"],

        ["rect", 28, 126, 54, 24, "green", "green-fill"],
        ["text", 55, 138, "中生代", "green", 12, "center"],
        ["text", 92, 138, "アンモナイト・恐竜", "text", 12, "left"],

        ["rect", 28, 160, 54, 24, "purple", "purple-fill"],
        ["text", 55, 172, "新生代", "purple", 12, "center"],
        ["text", 92, 172, "ビカリア・マンモス", "text", 12, "left"],

        // 右パネル：示相化石
        ["rect", 248, 20, 214, 182, "green", "transparent"],
        ["rect", 248, 20, 214, 32, "green", "green-fill"],
        ["text", 355, 36, "示相化石（環境を知る）", "green", 14, "center"],
        ["text", 355, 68, "条件：限られた環境 × 長い期間", "text", 12, "center"],
        ["line", 260, 82, 450, 82, "dim"],

        ["circle", 272, 104, 6, "red", "red-fill"],
        ["text", 286, 104, "サンゴ → 暖かく浅い海", "text", 12, "left"],

        ["circle", 272, 138, 6, "blue", "blue-fill"],
        ["text", 286, 138, "アサリ → 浅い海・干潟", "text", 12, "left"],

        ["circle", 272, 172, 6, "green", "green-fill"],
        ["text", 286, 172, "ブナ → 涼しい陸地", "text", 12, "left"]
      ]
    },

    // 7. 柱状図の対比と鍵層による傾きの読み取り
    "earth-mid-columnar-strata": {
      caption: "各地点の柱状図を「標高」をそろえて並べ、同じ凝灰岩（鍵層）の高さを比べると地層の傾きが分かる。",
      shapes: [
        // 標高軸
        ["arrow", 54, 190, 54, 24, "muted"],
        ["text", 36, 20, "標高", "muted", 12, "center"],
        ["line", 48, 42, 60, 42, "muted"],
        ["text", 34, 42, "80m", "muted", 12, "center"],
        ["line", 48, 82, 60, 82, "muted"],
        ["text", 34, 82, "60m", "muted", 12, "center"],
        ["line", 48, 122, 60, 122, "muted"],
        ["text", 34, 122, "40m", "muted", 12, "center"],
        ["line", 48, 162, 60, 162, "muted"],
        ["text", 34, 162, "20m", "muted", 12, "center"],

        // 地点A（標高80m）
        ["text", 120, 26, "地点A (80m)", "text", 12, "center"],
        ["rect", 90, 42, 60, 36, "blue", "blue-fill"],
        ["text", 120, 60, "泥岩", "text", 12, "center"],
        ["rect", 90, 78, 60, 24, "amber", "amber-fill"],
        ["text", 120, 90, "凝灰岩", "amber", 12, "center"],
        ["rect", 90, 102, 60, 40, "green", "green-fill"],
        ["text", 120, 122, "砂岩", "text", 12, "center"],
        ["rect", 90, 142, 60, 34, "purple", "purple-fill"],
        ["text", 120, 159, "れき岩", "text", 12, "center"],

        // 地点B（標高60m）
        ["text", 262, 66, "地点B (60m)", "text", 12, "center"],
        ["rect", 232, 82, 60, 36, "blue", "blue-fill"],
        ["text", 262, 100, "泥岩", "text", 12, "center"],
        ["rect", 232, 118, 60, 24, "amber", "amber-fill"],
        ["text", 262, 130, "凝灰岩", "amber", 12, "center"],
        ["rect", 232, 142, 60, 34, "green", "green-fill"],
        ["text", 262, 159, "砂岩", "text", 12, "center"],
        ["rect", 232, 176, 60, 22, "purple", "purple-fill"],
        ["text", 262, 187, "れき岩", "text", 12, "center"],

        // 鍵層の対比ライン（A→Bで低く傾く）
        ["dash", 150, 78, 232, 118, "amber"],
        ["dash", 150, 102, 232, 142, "amber"],
        ["arrow", 168, 92, 214, 114, "red"],

        // 右解説パネル
        ["rect", 312, 34, 150, 152, "amber", "transparent"],
        ["text", 387, 56, "鍵層（凝灰岩）", "amber", 13, "center"],
        ["text", 387, 84, "① 標高をそろえる", "text", 12, "center"],
        ["text", 387, 110, "② 凝灰岩の高さを比較", "text", 12, "center"],
        ["text", 387, 136, "A(60m) → B(40m)", "red", 12, "center"],
        ["text", 387, 164, "⇒ B側へ低く傾く！", "green", 13, "center"]
      ]
    },

    // ==================== 中2：気象とその変化（6図） ====================

    // 8. 飽和水蒸気量曲線・露点・湿度
    "earth-mid-humidity-dewpoint": {
      caption: "空気を冷やして飽和水蒸気量曲線にぶつかる温度が「露点」。湿度は「実際の水蒸気量÷飽和水蒸気量×100」。",
      shapes: [
        // 座標軸
        ["arrow", 56, 184, 336, 184, "muted"],
        ["arrow", 56, 184, 56, 22, "muted"],
        ["text", 336, 170, "気温 [℃]", "muted", 12, "right"],
        ["text", 98, 20, "水蒸気量 [g/m³]", "text", 12, "center"],

        // 飽和水蒸気量曲線
        ["path", "M 68 176 Q 178 164 248 104 Q 290 66 318 32 L 318 184 L 68 184 Z", "transparent", "blue-fill"],
        ["path", "M 68 176 Q 178 164 248 104 Q 290 66 318 32", "blue", "transparent"],
        ["text", 214, 54, "飽和水蒸気量曲線", "blue", 12, "center"],

        // 現在の空気の状態点P (280, 118) と飽和点S (280, 74)
        ["dash", 280, 184, 280, 74, "dim"],
        ["circle", 280, 74, 4, "amber", "amber"],
        ["circle", 280, 118, 5, "green", "green"],
        ["text", 296, 74, "S", "amber", 13, "left"],
        ["text", 296, 118, "a", "green", 13, "left"],
        ["text", 286, 198, "現在の気温", "text", 12, "center"],

        // 冷やして露点へ到達 (230, 118)
        ["arrow", 274, 118, 236, 118, "red"],
        ["circle", 230, 118, 5, "red", "red"],
        ["dash", 230, 118, 230, 184, "red"],
        ["text", 224, 198, "露点", "red", 13, "center"],
        ["text", 254, 104, "冷却", "red", 12, "center"],

        // 右：計算公式
        ["rect", 344, 34, 120, 152, "green", "transparent"],
        ["text", 404, 56, "湿度の公式", "green", 13, "center"],
        ["text", 404, 86, "湿度(%)", "text", 12, "center"],
        ["text", 404, 108, "= a / S × 100", "amber", 13, "center"],
        ["line", 356, 126, 452, 126, "dim"],
        ["text", 404, 146, "露点以下まで", "red", 12, "center"],
        ["text", 404, 166, "冷えると水滴に", "red", 12, "center"]
      ]
    },

    // 9. 雲のでき方（上昇気流→断熱膨張→露点→凝結）
    "earth-mid-cloud-adiabatic": {
      caption: "空気が上昇すると周囲の気圧が下がって膨張し、温度が下がって露点以下になると水蒸気が凝結して雲ができる。",
      shapes: [
        // 左：上昇・膨張・雲のイラスト
        ["line", 24, 192, 224, 192, "green"],
        ["text", 124, 202, "地表（気圧が高い）", "muted", 12, "center"],

        // 下の空気塊（小）
        ["circle", 124, 166, 14, "amber", "amber-fill"],
        ["text", 124, 166, "暖", "amber", 12, "center"],
        ["arrow", 124, 150, 124, 134, "amber"],

        // 中の空気塊（膨張・中）
        ["circle", 124, 114, 20, "green", "green-fill"],
        ["arrow", 104, 114, 86, 114, "green"],
        ["arrow", 144, 114, 162, 114, "green"],
        ["text", 124, 114, "膨張", "green", 12, "center"],
        ["arrow", 124, 92, 124, 78, "blue"],

        // 上の雲（露点・凝結）
        ["path", "M 64 66 Q 58 46 78 44 Q 88 26 116 30 Q 142 22 160 38 Q 186 38 184 58 Q 190 74 166 74 L 78 74 Q 60 74 64 66 Z", "blue", "blue-fill"],
        ["text", 124, 54, "雲（水滴・氷晶）", "text", 13, "center"],
        ["text", 42, 46, "低気圧", "muted", 12, "center"],

        // 右：4ステップ因果フロー
        ["rect", 244, 22, 218, 32, "amber", "amber-fill"],
        ["text", 353, 38, "① 上昇気流で空気が上る", "text", 12, "center"],
        ["arrow", 353, 54, 353, 66, "muted"],

        ["rect", 244, 68, 218, 32, "green", "green-fill"],
        ["text", 353, 84, "② 周囲の気圧が下がり膨張", "text", 12, "center"],
        ["arrow", 353, 100, 353, 112, "muted"],

        ["rect", 244, 114, 218, 32, "blue", "blue-fill"],
        ["text", 353, 130, "③ 空気の温度が下がる", "text", 12, "center"],
        ["arrow", 353, 146, 353, 158, "muted"],

        ["rect", 244, 160, 218, 34, "purple", "purple-fill"],
        ["text", 353, 177, "④ 露点以下で凝結 → 雲発生", "text", 12, "center"]
      ]
    },

    // 10. 高気圧・低気圧と風向き・上昇/下降気流（北半球）
    "earth-mid-pressure-wind": {
      caption: "北半球では、高気圧は時計回りに吹き出して下降気流（晴れ）、低気圧は反時計回りに吹き込んで上昇気流（雨）。",
      shapes: [
        // 中央区切り線
        ["dash", 240, 18, 240, 202, "dim"],

        // 左：高気圧（時計回りに吹き出す）
        ["text", 124, 24, "高気圧（北半球）", "amber", 14, "center"],
        ["circle", 124, 92, 44, "amber", "transparent"],
        ["circle", 124, 92, 24, "amber", "amber-fill"],
        ["text", 124, 92, "高", "amber", 15, "center"],
        // 時計回りに吹き出す矢印（4方向）
        ["arrow", 124, 68, 162, 52, "amber"],
        ["arrow", 148, 92, 166, 130, "amber"],
        ["arrow", 124, 116, 86, 132, "amber"],
        ["arrow", 100, 92, 82, 54, "amber"],
        ["text", 124, 152, "時計回りに吹き出す", "text", 12, "center"],
        ["arrow", 72, 168, 72, 198, "amber"],
        ["text", 150, 182, "下降気流 → 晴れ", "amber", 13, "center"],

        // 右：低気圧（反時計回りに吹き込む）
        ["text", 356, 24, "低気圧（北半球）", "blue", 14, "center"],
        ["circle", 356, 92, 44, "blue", "transparent"],
        ["circle", 356, 92, 24, "blue", "blue-fill"],
        ["text", 356, 92, "低", "blue", 15, "center"],
        // 反時計回りに吹き込む矢印（4方向）
        ["arrow", 394, 52, 360, 68, "blue"],
        ["arrow", 396, 132, 380, 96, "blue"],
        ["arrow", 318, 132, 352, 116, "blue"],
        ["arrow", 316, 52, 332, 88, "blue"],
        ["text", 356, 152, "反時計回りに吹き込む", "text", 12, "center"],
        ["arrow", 296, 198, 296, 168, "blue"],
        ["text", 378, 182, "上昇気流 → 雲・雨", "blue", 13, "center"]
      ]
    },

    // 11. 温帯低気圧と温暖前線・寒冷前線の断面図
    "earth-mid-fronts-cyclone": {
      caption: "寒冷前線は寒気が暖気を急激に押し上げて狭い強い雨、温暖前線は暖気が緩やかに這い上がり広い穏やかな雨を降らす。",
      shapes: [
        // 上段：温帯低気圧の平面図
        ["circle", 240, 38, 14, "blue", "blue-fill"],
        ["text", 240, 38, "低", "text", 13, "center"],
        // 寒冷前線（南西側・青三角）
        ["path", "M 228 46 Q 176 62 118 76", "blue", "transparent"],
        ["path", "M 188 58 L 174 63 L 184 72 Z", "blue", "blue"],
        ["path", "M 152 67 L 138 72 L 148 81 Z", "blue", "blue"],
        ["text", 136, 46, "寒冷前線", "blue", 12, "center"],
        // 温暖前線（東側・赤半円）
        ["path", "M 254 42 Q 308 56 364 74", "red", "transparent"],
        ["path", "M 282 48 A 8 8 0 0 1 298 53 Z", "red", "red"],
        ["path", "M 322 60 A 8 8 0 0 1 338 65 Z", "red", "red"],
        ["text", 336, 42, "温暖前線", "red", 12, "center"],
        ["arrow", 380, 36, 444, 36, "amber"],
        ["text", 412, 24, "東へ移動", "amber", 12, "center"],

        // 下段：東西断面図
        ["line", 22, 188, 458, 188, "muted"],
        // 左の寒気（急斜面）
        ["path", "M 22 188 L 154 188 Q 134 140 94 128 L 22 128 Z", "blue", "blue-fill"],
        ["text", 64, 164, "寒気", "blue", 13, "center"],
        ["arrow", 82, 174, 128, 174, "blue"],

        // 中央の暖気
        ["path", "M 154 188 Q 134 140 94 128 L 320 128 L 320 188 Z", "transparent", "amber-fill"],
        ["text", 236, 166, "暖気（暖かい）", "amber", 13, "center"],

        // 右の寒気（緩やかな斜面）
        ["path", "M 320 188 L 458 188 L 458 134 Q 386 156 320 188 Z", "blue", "blue-fill"],
        ["text", 414, 172, "寒気", "blue", 13, "center"],
        ["arrow", 306, 166, 366, 136, "red"],

        // 積乱雲（寒冷前線付近）と乱層雲（温暖前線前方）
        ["path", "M 134 138 Q 126 112 146 106 Q 160 92 178 106 Q 194 114 184 138 Z", "purple", "purple-fill"],
        ["text", 160, 120, "積乱雲", "text", 12, "center"],
        ["dash", 148, 142, 142, 184, "blue"],
        ["dash", 166, 142, 160, 184, "blue"],
        ["text", 142, 200, "狭い強い雨", "blue", 12, "center"],

        ["path", "M 324 136 Q 354 116 394 116 Q 438 118 450 134 L 324 142 Z", "muted", "blue-fill"],
        ["text", 386, 128, "乱層雲", "text", 12, "center"],
        ["dash", 356, 146, 352, 184, "red"],
        ["dash", 386, 146, 382, 184, "red"],
        ["dash", 416, 146, 412, 184, "red"],
        ["text", 386, 200, "広い穏やかな雨", "red", 12, "center"]
      ]
    },

    // 12. 日本の四季と4つの気団・気圧配置
    "earth-mid-japan-seasons-airmass": {
      caption: "日本周辺の4つの気団の性質（寒暖・乾湿）と勢力バランスが、日本の四季の天気と気圧配置をつくる。",
      shapes: [
        // 4気団（北西・北東・南西・南東）
        // 北西：シベリア気団
        ["rect", 18, 18, 174, 72, "blue", "blue-fill"],
        ["text", 105, 36, "シベリア気団（冬）", "blue", 13, "center"],
        ["text", 105, 56, "冷たく乾燥", "text", 12, "center"],
        ["text", 105, 76, "西高東低・北西の季節風", "muted", 12, "center"],

        // 北東：オホーツク海気団
        ["rect", 288, 18, 174, 72, "purple", "purple-fill"],
        ["text", 375, 36, "オホーツク海気団", "purple", 13, "center"],
        ["text", 375, 56, "冷たく湿潤", "text", 12, "center"],
        ["text", 375, 76, "梅雨・やませの要因", "muted", 12, "center"],

        // 南西：揚子江気団
        ["rect", 18, 130, 174, 72, "amber", "amber-fill"],
        ["text", 105, 148, "揚子江気団（春・秋）", "amber", 13, "center"],
        ["text", 105, 168, "暖かく乾燥", "text", 12, "center"],
        ["text", 105, 188, "移動性高気圧で周期変化", "muted", 12, "center"],

        // 南東：小笠原気団
        ["rect", 288, 130, 174, 72, "red", "red-fill"],
        ["text", 375, 148, "小笠原気団（夏）", "red", 13, "center"],
        ["text", 375, 168, "暖かく湿潤", "text", 12, "center"],
        ["text", 375, 188, "南高北低・南東の季節風", "muted", 12, "center"],

        // 中央：日本列島イメージと季節風矢印
        ["path", "M 218 142 Q 232 126 244 106 Q 254 88 264 78 Q 270 86 258 106 Q 246 130 226 148 Z", "green", "green-fill"],
        ["text", 240, 112, "日本", "green", 14, "center"],
        ["arrow", 194, 76, 224, 96, "blue"],
        ["arrow", 286, 144, 256, 124, "red"],
        // 梅雨前線のせめぎ合い表示
        ["dash", 288, 110, 456, 110, "purple"],
        ["text", 374, 110, "梅雨前線（せめぎ合い）", "text", 12, "center"]
      ]
    },

    // 13. 天気図記号（天気・風向・風力）の読み方
    "earth-mid-weather-symbols": {
      caption: "天気記号の丸に伸びる矢羽の方向が「風が吹いてくる方角（風向）」、羽の本数が「風力（0〜12）」を表す。",
      shapes: [
        // 左パネル：主な天気記号 5種
        ["text", 118, 24, "主な天気記号", "amber", 14, "center"],

        // 快晴
        ["circle", 46, 68, 14, "text", "transparent"],
        ["text", 46, 98, "快晴", "text", 12, "center"],

        // 晴れ
        ["circle", 118, 68, 14, "text", "transparent"],
        ["line", 118, 54, 118, 82, "text"],
        ["text", 118, 98, "晴れ", "text", 12, "center"],

        // くもり
        ["circle", 190, 68, 14, "text", "transparent"],
        ["circle", 190, 68, 8, "text", "transparent"],
        ["text", 190, 98, "くもり", "text", 12, "center"],

        // 雨
        ["circle", 82, 152, 14, "blue", "blue"],
        ["text", 82, 182, "雨", "blue", 12, "center"],

        // 雪
        ["circle", 154, 152, 14, "blue", "transparent"],
        ["line", 154, 142, 154, 162, "text"],
        ["line", 145, 147, 163, 157, "text"],
        ["line", 163, 147, 145, 157, "text"],
        ["text", 154, 182, "雪", "text", 12, "center"],

        // 区切り
        ["dash", 232, 20, 232, 200, "dim"],

        // 右パネル：風向・風力の拡大例（晴れ・北東の風・風力4）
        ["text", 352, 24, "風向と風力の読み方", "green", 14, "center"],
        // 方位十字
        ["dash", 336, 52, 336, 174, "dim"],
        ["dash", 268, 128, 412, 128, "dim"],
        ["text", 336, 44, "北", "muted", 12, "center"],
        ["text", 422, 128, "東", "muted", 12, "center"],

        // 天気丸（晴れ）
        ["circle", 336, 128, 16, "amber", "amber-fill"],
        ["line", 336, 112, 336, 144, "amber"],

        // 北東へ伸びる矢羽（風力4：4本の羽）
        ["line", 347, 117, 404, 60, "green"],
        ["line", 404, 60, 420, 76, "green"],
        ["line", 394, 70, 410, 86, "green"],
        ["line", 384, 80, 400, 96, "green"],
        ["line", 374, 90, 390, 106, "green"],

        // 風の吹く向きガイド矢印
        ["arrow", 392, 52, 358, 86, "red"],
        ["text", 398, 152, "北東の風・風力4", "green", 13, "center"],
        ["text", 354, 184, "矢羽の方向＝風が吹いてくる方角", "text", 12, "center"]
      ]
    },

    // ==================== 中3：地球と宇宙（7図） ====================

    // 14. 天球と日周運動（東→南→西・1時間に15°）
    "earth-mid-diurnal-motion": {
      caption: "地球が西から東へ1日1回転（自転）するため、太陽や星は東から昇り南を通って西へ1時間に15°動く。",
      shapes: [
        // 地平線の楕円
        ["path", "M 36 160 A 144 30 0 1 0 324 160 A 144 30 0 1 0 36 160 Z", "muted", "blue-fill"],
        // 天球ドーム
        ["path", "M 36 160 A 144 134 0 0 1 324 160", "blue", "transparent"],
        // 観測者
        ["circle", 180, 160, 4, "green", "green"],
        ["text", 180, 174, "観測者", "green", 12, "center"],
        // 方位
        ["text", 24, 160, "東", "amber", 13, "center"],
        ["text", 336, 160, "西", "amber", 13, "center"],
        ["text", 180, 198, "南", "text", 13, "center"],
        ["text", 180, 122, "北", "muted", 12, "center"],

        // 天体の日周運動の軌跡（東→南→西）
        ["path", "M 58 158 Q 160 44 294 156", "amber", "transparent"],
        ["arrow", 128, 100, 156, 86, "amber"],
        ["arrow", 216, 94, 244, 114, "amber"],
        ["circle", 168, 82, 6, "amber", "amber"],
        ["text", 150, 62, "南中", "amber", 12, "center"],

        // 北極星と地軸方向
        ["dash", 180, 160, 260, 74, "purple"],
        ["circle", 260, 74, 4, "purple", "purple"],
        ["text", 268, 60, "北極星", "purple", 12, "center"],

        // 右：数値まとめカード
        ["rect", 346, 30, 118, 154, "amber", "transparent"],
        ["text", 405, 52, "日周運動", "amber", 14, "center"],
        ["text", 405, 82, "原因：地球の自転", "text", 12, "center"],
        ["text", 405, 104, "（西 → 東）", "muted", 12, "center"],
        ["line", 358, 120, 452, 120, "dim"],
        ["text", 405, 142, "360° ÷ 24時間", "text", 12, "center"],
        ["text", 405, 166, "= 15° / 時間", "green", 14, "center"]
      ]
    },

    // 15. 地球の公転と年周運動（季節の星座・1か月に30°）
    "earth-mid-annual-motion": {
      caption: "地球が太陽の周りを反時計回りに公転するため、同じ時刻に見える星は1か月に30°ずつ東から西へ移る。",
      shapes: [
        // 太陽（中心）
        ["circle", 174, 110, 16, "amber", "amber-fill"],
        ["text", 174, 110, "太陽", "amber", 12, "center"],

        // 地球の公転軌道
        ["circle", 174, 110, 56, "blue", "transparent"],
        ["arrow", 216, 72, 206, 62, "blue"],
        ["arrow", 132, 148, 142, 158, "blue"],

        // 4季節の地球位置
        ["circle", 174, 166, 7, "green", "green-fill"],
        ["circle", 230, 110, 7, "green", "green-fill"],
        ["circle", 174, 54, 7, "green", "green-fill"],
        ["circle", 118, 110, 7, "green", "green-fill"],

        // 真夜中に南中する星座（太陽の反対側）
        ["arrow", 174, 174, 174, 190, "purple"],
        ["text", 174, 200, "さそり座（夏）", "purple", 12, "center"],

        ["arrow", 174, 46, 174, 30, "purple"],
        ["text", 174, 20, "オリオン座（冬）", "purple", 12, "center"],

        ["arrow", 110, 110, 92, 110, "purple"],
        ["text", 54, 110, "しし座（春）", "purple", 12, "center"],

        ["arrow", 238, 110, 256, 110, "purple"],
        ["text", 290, 110, "ペガスス", "purple", 12, "center"],

        // 右：数値まとめカード
        ["rect", 336, 30, 128, 158, "blue", "transparent"],
        ["text", 400, 52, "年周運動", "blue", 14, "center"],
        ["text", 400, 80, "原因：地球の公転", "text", 12, "center"],
        ["text", 400, 102, "（反時計回り）", "muted", 12, "center"],
        ["line", 348, 118, 452, 118, "dim"],
        ["text", 400, 138, "360° ÷ 12か月", "text", 12, "center"],
        ["text", 400, 162, "= 30°/月（約1°/日）", "amber", 12, "center"]
      ]
    },

    // 16. 地軸の傾き（23.4°）と季節・南中高度の公式
    "earth-mid-sun-altitude-seasons": {
      caption: "地軸が公転面に垂直な方向から23.4°傾いて公転するため、季節ごとに太陽の南中高度と昼の長さが変化する。",
      shapes: [
        // 左：3つの季節の太陽の軌跡（天球断面）
        ["line", 24, 174, 250, 174, "muted"],
        ["circle", 136, 174, 4, "green", "green"],
        ["text", 34, 188, "北", "muted", 12, "center"],
        ["text", 136, 188, "観測者", "green", 12, "center"],
        ["text", 238, 188, "南", "text", 13, "center"],

        // 夏至（最高）・春分秋分（中）・冬至（低）
        ["path", "M 54 174 Q 150 28 214 58", "red", "transparent"],
        ["circle", 174, 46, 6, "red", "red"],
        ["dash", 136, 174, 174, 46, "red"],
        ["text", 198, 34, "夏至（高い）", "red", 12, "center"],

        ["path", "M 74 174 Q 160 66 226 94", "green", "transparent"],
        ["circle", 200, 84, 6, "green", "green"],
        ["dash", 136, 174, 200, 84, "green"],
        ["text", 216, 72, "春・秋分", "green", 12, "center"],

        ["path", "M 98 174 Q 176 112 238 132", "blue", "transparent"],
        ["circle", 222, 126, 6, "blue", "blue"],
        ["dash", 136, 174, 222, 126, "blue"],
        ["text", 224, 146, "冬至（低い）", "blue", 12, "center"],

        // 右：地軸傾きと南中高度公式カード
        ["rect", 268, 22, 194, 174, "amber", "transparent"],
        ["text", 365, 42, "南中高度の公式", "amber", 14, "center"],
        ["text", 365, 64, "地軸の傾き = 23.4°", "purple", 12, "center"],
        ["line", 280, 78, 450, 78, "dim"],
        ["text", 365, 100, "春・秋分：90° − 緯度", "green", 12, "center"],
        ["text", 365, 128, "夏至：90° − 緯度 + 23.4°", "red", 12, "center"],
        ["text", 365, 156, "冬至：90° − 緯度 − 23.4°", "blue", 12, "center"],
        ["text", 365, 182, "※ 高いほど日射が集中し暑い", "muted", 12, "center"]
      ]
    },

    // 17. 月の満ち欠け（太陽・地球・月の位置と位相）
    "earth-mid-moon-phases": {
      caption: "月は常に太陽側半分が光っており、地球から見た角度が変わることで新月→上弦→満月→下弦と満ち欠けする。",
      shapes: [
        // 右側からの太陽光
        ["arrow", 454, 48, 396, 48, "amber"],
        ["arrow", 454, 110, 396, 110, "amber"],
        ["arrow", 454, 172, 396, 172, "amber"],
        ["text", 426, 28, "太陽光", "amber", 13, "center"],

        // 中心：地球と月の公転軌道
        ["circle", 246, 110, 18, "blue", "blue-fill"],
        ["text", 246, 110, "地球", "text", 12, "center"],
        ["circle", 246, 110, 64, "dim", "transparent"],
        ["arrow", 294, 68, 282, 58, "green"],

        // 新月（右：310, 110）
        ["circle", 310, 110, 10, "muted", "transparent"],
        ["path", "M 310 100 A 10 10 0 0 1 310 120 Z", "amber", "amber"],
        ["text", 346, 110, "新月", "amber", 12, "center"],

        // 上弦の月（上：246, 46）
        ["circle", 246, 46, 10, "muted", "transparent"],
        ["path", "M 246 36 A 10 10 0 0 1 246 56 Z", "amber", "amber"],
        ["text", 246, 22, "上弦の月（夕方南中）", "text", 12, "center"],

        // 満月（左：182, 110）
        ["circle", 182, 110, 10, "muted", "transparent"],
        ["path", "M 182 100 A 10 10 0 0 1 182 120 Z", "amber", "amber"],
        ["text", 142, 110, "満月", "amber", 13, "center"],

        // 下弦の月（下：246, 174）
        ["circle", 246, 174, 10, "muted", "transparent"],
        ["path", "M 246 164 A 10 10 0 0 1 246 184 Z", "amber", "amber"],
        ["text", 246, 198, "下弦の月（明け方南中）", "text", 12, "center"],

        // 三日月（右上）
        ["circle", 291, 65, 8, "muted", "transparent"],
        ["path", "M 291 57 A 8 8 0 0 1 291 73 Z", "amber", "amber"],
        ["text", 340, 64, "三日月", "muted", 12, "center"],

        // 左側：周期メモ
        ["rect", 16, 36, 102, 148, "blue", "transparent"],
        ["text", 67, 58, "月の動き", "blue", 13, "center"],
        ["text", 67, 88, "反時計回りに", "text", 12, "center"],
        ["text", 67, 106, "地球を公転", "text", 12, "center"],
        ["line", 26, 124, 108, 124, "dim"],
        ["text", 67, 146, "満ち欠け周期", "muted", 12, "center"],
        ["text", 67, 166, "約 29.5 日", "amber", 13, "center"]
      ]
    },

    // 18. 日食と月食のしくみ（影の重なり）
    "earth-mid-solar-lunar-eclipse": {
      caption: "日食は新月のときに月の影が地球に落ちて起き、月食は満月のときに月が地球の影に入ることで起きる。",
      shapes: [
        // 上段：日食（太陽 — 月 — 地球）
        ["text", 34, 24, "日食（新月）", "amber", 13, "left"],
        ["circle", 66, 66, 24, "amber", "amber-fill"],
        ["text", 66, 66, "太陽", "amber", 12, "center"],
        // 光線と月の本影
        ["line", 66, 42, 316, 66, "dim"],
        ["line", 66, 90, 316, 66, "dim"],
        ["path", "M 206 56 L 316 66 L 206 76 Z", "purple", "purple-fill"],
        ["circle", 206, 66, 10, "muted", "text"],
        ["text", 206, 92, "月", "text", 12, "center"],
        ["circle", 336, 66, 20, "blue", "blue-fill"],
        ["text", 336, 66, "地球", "text", 12, "center"],
        ["circle", 316, 66, 4, "red", "red"],
        ["text", 412, 56, "月の影が", "red", 12, "center"],
        ["text", 412, 74, "地球に落ちる", "red", 12, "center"],

        // 区切り線
        ["dash", 24, 110, 456, 110, "dim"],

        // 下段：月食（太陽 — 地球 — 月）
        ["text", 34, 130, "月食（満月）", "red", 13, "left"],
        ["circle", 66, 168, 24, "amber", "amber-fill"],
        ["text", 66, 168, "太陽", "amber", 12, "center"],
        // 地球の本影
        ["line", 66, 144, 384, 168, "dim"],
        ["line", 66, 192, 384, 168, "dim"],
        ["path", "M 226 148 L 384 168 L 226 188 Z", "purple", "purple-fill"],
        ["circle", 226, 168, 20, "blue", "blue-fill"],
        ["text", 226, 168, "地球", "text", 12, "center"],
        ["circle", 316, 168, 10, "red", "red-fill"],
        ["text", 316, 194, "月（影の中）", "red", 12, "center"],
        ["text", 416, 160, "地球の影に", "purple", 12, "center"],
        ["text", 416, 178, "月が入る", "purple", 12, "center"]
      ]
    },

    // 19. 金星の満ち欠けと見かけの大きさの変化（内惑星）
    "earth-mid-venus-phases": {
      caption: "金星は地球より内側を公転するため、地球に近いときは大きく欠けて見え、遠いときは小さく丸く見える。",
      shapes: [
        // 左：太陽・金星軌道・地球
        ["circle", 136, 86, 15, "amber", "amber-fill"],
        ["text", 136, 86, "太陽", "amber", 12, "center"],
        ["circle", 136, 86, 52, "green", "transparent"],
        ["arrow", 174, 50, 162, 42, "green"],

        // 金星 4位置
        ["circle", 136, 34, 6, "amber", "amber"],
        ["text", 136, 20, "A（遠い）", "muted", 12, "center"],
        ["circle", 84, 86, 6, "amber", "amber-fill"],
        ["text", 44, 86, "よいの明星", "amber", 12, "center"],
        ["circle", 188, 86, 6, "amber", "amber-fill"],
        ["text", 226, 86, "明けの明星", "amber", 12, "center"],
        ["circle", 104, 126, 7, "red", "red-fill"],
        ["text", 56, 134, "B（近い）", "red", 12, "center"],

        // 地球（下）
        ["circle", 136, 180, 14, "blue", "blue-fill"],
        ["text", 136, 180, "地球", "text", 12, "center"],
        ["dash", 136, 166, 108, 132, "red"],
        ["dash", 136, 166, 136, 42, "dim"],

        // 右：望遠鏡での見え方比較
        ["rect", 272, 22, 190, 176, "green", "transparent"],
        ["text", 367, 40, "見かけの大きさと形", "green", 13, "center"],

        // A：小さく丸い
        ["circle", 312, 86, 8, "amber", "amber"],
        ["text", 312, 114, "A：遠い", "muted", 12, "center"],
        ["text", 312, 130, "小さく丸い", "text", 12, "center"],

        // 中間：半月形
        ["circle", 368, 86, 13, "muted", "transparent"],
        ["path", "M 368 73 A 13 13 0 0 1 368 99 Z", "amber", "amber"],
        ["text", 368, 114, "最大離角", "muted", 12, "center"],
        ["text", 368, 130, "半月形", "text", 12, "center"],

        // B：大きく三日月形
        ["circle", 428, 86, 20, "muted", "transparent"],
        ["path", "M 428 66 A 20 20 0 0 1 428 106 Q 438 86 428 66 Z", "red", "red"],
        ["text", 428, 118, "B：近い", "red", 12, "center"],
        ["text", 428, 134, "大きく欠ける", "red", 12, "center"],

        ["line", 284, 152, 450, 152, "dim"],
        ["text", 367, 174, "内惑星のため真夜中には見えない", "amber", 12, "center"]
      ]
    },

    // 20. 太陽系の8惑星（地球型惑星 vs 木星型惑星）
    "earth-mid-solar-system": {
      caption: "太陽系は内側の小型・高密度な「地球型惑星」4個と、外側の大型・低密度な「木星型惑星」4個に大別される。",
      shapes: [
        // 太陽（左端の大きな弧）
        ["path", "M 18 32 Q 52 106 18 180 Z", "amber", "amber-fill"],
        ["text", 30, 106, "太陽", "amber", 12, "center"],

        // 地球型惑星グループ（水・金・地・火）
        ["rect", 56, 22, 144, 24, "green", "green-fill"],
        ["text", 128, 34, "地球型惑星（岩石）", "green", 12, "center"],

        ["circle", 72, 106, 5, "muted", "muted"],
        ["text", 72, 132, "水", "text", 12, "center"],
        ["circle", 104, 106, 8, "amber", "amber-fill"],
        ["text", 104, 132, "金", "text", 12, "center"],
        ["circle", 142, 106, 8, "blue", "blue-fill"],
        ["text", 142, 132, "地", "blue", 12, "center"],
        ["circle", 178, 106, 6, "red", "red-fill"],
        ["text", 178, 132, "火", "red", 12, "center"],

        // 小惑星帯の仕切り
        ["dash", 208, 44, 208, 162, "dim"],

        // 木星型惑星グループ（木・土・天・海）
        ["rect", 220, 22, 242, 24, "purple", "purple-fill"],
        ["text", 341, 34, "木星型惑星（ガス・氷）", "purple", 12, "center"],

        ["circle", 252, 106, 24, "amber", "amber-fill"],
        ["text", 252, 146, "木星", "amber", 12, "center"],

        // 土星＋環
        ["circle", 326, 106, 18, "amber", "amber-fill"],
        ["path", "M 294 114 Q 326 124 358 98 Q 326 94 294 114", "purple", "transparent"],
        ["text", 326, 146, "土星", "amber", 12, "center"],

        ["circle", 390, 106, 13, "blue", "blue-fill"],
        ["text", 390, 146, "天王星", "blue", 12, "center"],

        ["circle", 440, 106, 13, "purple", "purple-fill"],
        ["text", 440, 146, "海王星", "purple", 12, "center"],

        // 下部特徴比較
        ["rect", 22, 166, 206, 34, "green", "transparent"],
        ["text", 125, 183, "小型・高密度・衛星が少ない", "green", 12, "center"],
        ["rect", 242, 166, 220, 34, "purple", "transparent"],
        ["text", 352, 183, "大型・低密度・環と多数の衛星", "purple", 12, "center"]
      ]
    },

    // ==================== 地学基礎（12図） ====================

    // 21. 地球の内部構造（地殻・マントル・外核・内核）
    "earth-basic-earth-layers": {
      caption: "地震波の伝わり方から、地球内部は地殻・マントル（固体）・外核（液体・S波不通）・内核（固体）に分かれる。",
      shapes: [
        // 地球の扇形断面（中心 (142, 198)）
        // 地殻（最外層）
        ["path", "M 142 198 L 40 60 A 170 170 0 0 1 244 60 Z", "green", "green-fill"],
        // マントル
        ["path", "M 142 198 L 46 68 A 160 160 0 0 1 238 68 Z", "amber", "amber-fill"],
        // 外核（液体）
        ["path", "M 142 198 L 88 126 A 90 90 0 0 1 196 126 Z", "red", "red-fill"],
        // 内核（固体）
        ["path", "M 142 198 L 118 166 A 40 40 0 0 1 166 166 Z", "purple", "purple-fill"],

        // 扇形内の層名
        ["text", 142, 18, "地殻", "green", 12, "center"],
        ["text", 142, 82, "マントル（固体）", "amber", 13, "center"],
        ["text", 142, 134, "外核（液体）", "red", 13, "center"],
        ["text", 142, 182, "内核", "purple", 12, "center"],

        // 右：深さと不連続面ラベル
        ["dash", 244, 60, 278, 42, "green"],
        ["text", 284, 34, "地殻（5〜70km）", "green", 12, "left"],
        ["text", 284, 52, "─ モホ不連続面 ─", "muted", 12, "left"],

        ["dash", 232, 92, 278, 86, "amber"],
        ["text", 284, 86, "マントル（〜2900km）", "amber", 12, "left"],
        ["text", 284, 106, "─ グーテンベルク面 ─", "muted", 12, "left"],

        ["dash", 196, 126, 278, 138, "red"],
        ["text", 284, 134, "外核（〜5100km・液体Fe）", "red", 12, "left"],
        ["text", 284, 152, "※ S波が伝わらない！", "red", 12, "left"],

        ["dash", 166, 166, 278, 184, "purple"],
        ["text", 284, 184, "内核（〜6400km・固体Fe）", "purple", 12, "left"]
      ]
    },

    // 22. プレートテクトニクス（海嶺と海溝・沈み込み）
    "earth-basic-plate-tectonics": {
      caption: "海洋プレートは海嶺で生まれ水平に移動し、海溝で大陸プレートの下に沈み込んで地震や火山活動を引き起こす。",
      shapes: [
        // 海面
        ["line", 20, 74, 360, 74, "blue"],
        // 大陸地殻（右側）
        ["path", "M 328 112 L 360 72 L 382 54 L 402 72 L 458 72 L 458 134 L 352 134 Z", "green", "green-fill"],
        ["text", 418, 96, "大陸プレート", "green", 12, "center"],

        // 海洋プレート（左の海嶺から右の海溝へ沈み込み）
        ["path", "M 22 104 L 92 92 L 108 92 L 312 106 L 418 196 L 386 198 L 296 124 L 108 114 L 92 114 L 22 124 Z", "blue", "blue-fill"],
        ["text", 204, 114, "海洋プレート", "text", 12, "center"],

        // 海嶺（広がる境界）
        ["arrow", 100, 166, 100, 106, "red"],
        ["arrow", 84, 84, 42, 84, "amber"],
        ["arrow", 116, 84, 166, 84, "amber"],
        ["text", 100, 44, "広がる境界（海嶺）", "amber", 13, "center"],
        ["text", 100, 62, "プレート誕生・正断層", "muted", 12, "center"],

        // 海溝（狭まる境界・沈み込み）
        ["arrow", 268, 92, 306, 98, "blue"],
        ["arrow", 336, 134, 376, 168, "blue"],
        ["text", 316, 44, "海溝（狭まる境界）", "blue", 13, "center"],
        ["text", 316, 62, "沈み込み・逆断層", "muted", 12, "center"],

        // 沈み込みに伴うマグマ上昇と火山・深発地震面
        ["arrow", 378, 152, 382, 76, "red"],
        ["text", 418, 42, "火山フロント", "red", 12, "center"],
        ["circle", 342, 140, 4, "red", "red"],
        ["circle", 368, 162, 4, "red", "red"],
        ["circle", 392, 182, 4, "red", "red"],
        ["text", 268, 182, "深発地震面（和達-ベニオフ帯）", "red", 12, "center"],
        ["text", 114, 184, "アセノスフェア", "muted", 12, "center"]
      ]
    },

    // 23. 大森公式（d = kT）とマグニチュード・エネルギーの関係
    "earth-basic-omori-magnitude": {
      caption: "震源距離は初期微動継続時間Tに比例する（大森公式 d = kT）。またMが2増えると地震エネルギーは1000倍になる。",
      shapes: [
        // 左パネル：大森公式グラフ
        ["text", 122, 22, "大森公式：d = k T", "blue", 14, "center"],
        ["arrow", 44, 174, 218, 174, "muted"],
        ["arrow", 44, 174, 44, 42, "muted"],
        ["line", 44, 174, 206, 56, "blue"],
        ["dash", 150, 174, 150, 97, "amber"],
        ["dash", 44, 97, 150, 97, "amber"],
        ["circle", 150, 97, 4, "amber", "amber"],
        ["text", 150, 188, "T [秒]", "amber", 12, "center"],
        ["text", 28, 97, "d", "amber", 12, "center"],
        ["text", 118, 70, "傾き k ≈ 7〜8 km/s", "blue", 12, "center"],
        ["text", 126, 202, "k = vP·vS / (vP − vS)", "muted", 12, "center"],

        // 区切り
        ["dash", 238, 20, 238, 200, "dim"],

        // 右パネル：マグニチュードとエネルギー
        ["text", 356, 22, "M と地震エネルギー E", "amber", 14, "center"],
        ["text", 356, 44, "log₁₀ E = 4.8 + 1.5 M", "text", 12, "center"],

        // 棒グラフ（対数比のイメージ）
        ["rect", 264, 156, 44, 20, "green", "green-fill"],
        ["text", 286, 146, "1倍", "green", 12, "center"],
        ["text", 286, 190, "M = 6", "text", 12, "center"],

        ["rect", 332, 120, 44, 56, "amber", "amber-fill"],
        ["text", 354, 110, "約32倍", "amber", 12, "center"],
        ["text", 354, 190, "M = 7", "text", 12, "center"],

        ["rect", 400, 68, 44, 108, "red", "red-fill"],
        ["text", 422, 58, "1000倍", "red", 12, "center"],
        ["text", 422, 190, "M = 8", "text", 12, "center"],

        ["arrow", 294, 134, 344, 96, "amber"],
        ["text", 308, 98, "+1", "amber", 12, "center"],
        ["arrow", 362, 92, 408, 56, "red"],
        ["text", 374, 62, "+1", "red", 12, "center"]
      ]
    },

    // 24. マグマの化学組成（SiO₂量）・鉱物・粘性
    "earth-basic-magma-series": {
      caption: "SiO₂量が増える（玄武岩質→安山岩質→流紋岩質）ほど無色鉱物が増え、マグマの温度は低く粘性は高くなる。",
      shapes: [
        // 上部ラベル
        ["text", 104, 22, "玄武岩質", "purple", 13, "center"],
        ["text", 196, 22, "安山岩質", "amber", 13, "center"],
        ["text", 288, 22, "流紋岩質", "blue", 13, "center"],

        // 鉱物組成ボックス (x: 56..334, y: 38..166)
        ["rect", 56, 38, 278, 128, "muted", "transparent"],
        // 無色鉱物領域（右上：明るい）
        ["path", "M 56 38 L 334 38 L 334 150 Q 210 138 56 88 Z", "blue", "blue-fill"],
        // 有色鉱物領域（左下：暗い）
        ["path", "M 56 88 Q 210 138 334 150 L 334 166 L 56 166 Z", "purple", "purple-fill"],
        // 区分破線
        ["dash", 148, 38, 148, 166, "dim"],
        ["dash", 242, 38, 242, 166, "dim"],

        // 領域内ラベル
        ["text", 224, 68, "無色鉱物（白っぽい）", "blue", 13, "center"],
        ["text", 224, 88, "石英・カリ長石・斜長石", "text", 12, "center"],
        ["text", 146, 134, "有色鉱物（黒っぽい）", "purple", 13, "center"],
        ["text", 146, 152, "かんらん石・輝石・角閃石", "text", 12, "center"],

        // 下部 SiO₂ 軸
        ["arrow", 56, 184, 334, 184, "amber"],
        ["text", 72, 198, "45%", "muted", 12, "center"],
        ["text", 195, 198, "SiO₂ 含有量（質量%）", "amber", 12, "center"],
        ["text", 322, 198, "75%", "muted", 12, "center"],

        // 右側：物理量の傾向
        ["rect", 346, 38, 118, 146, "dim", "transparent"],
        ["text", 405, 58, "SiO₂ が増えると", "amber", 12, "center"],
        ["text", 405, 88, "温度：高→低", "red", 12, "center"],
        ["text", 405, 112, "1200℃→800℃", "muted", 12, "center"],
        ["text", 405, 142, "粘性：低→高", "green", 12, "center"],
        ["text", 405, 166, "色：黒→白", "blue", 12, "center"]
      ]
    },

    // 25. 放射性同位体の半減期と絶対年代測定
    "earth-basic-radiometric-dating": {
      caption: "放射性同位体（親核種）は半減期Tごとに半分へ減少し、親核種と娘核種の比から岩石や化石の絶対年代を求める。",
      shapes: [
        // 座標軸
        ["arrow", 56, 180, 412, 180, "muted"],
        ["arrow", 56, 180, 56, 22, "muted"],
        ["text", 442, 180, "時間 t", "text", 12, "center"],
        ["text", 108, 22, "残存割合（N / N₀）", "text", 12, "center"],

        // 目盛り
        ["text", 36, 38, "100%", "muted", 12, "center"],
        ["text", 36, 109, "50%", "amber", 12, "center"],
        ["text", 36, 145, "25%", "muted", 12, "center"],
        ["text", 138, 196, "T", "amber", 12, "center"],
        ["text", 220, 196, "2T", "muted", 12, "center"],
        ["text", 302, 196, "3T", "muted", 12, "center"],
        ["text", 384, 196, "4T", "muted", 12, "center"],

        // 親核種（減少曲線）
        ["path", "M 56 38 Q 96 84 138 109 Q 178 134 220 145 Q 260 156 302 162 Q 342 168 384 171", "amber", "transparent"],
        // 娘核種（増加曲線）
        ["path", "M 56 180 Q 96 134 138 109 Q 178 84 220 73 Q 260 62 302 56 Q 342 50 384 47", "green", "transparent"],

        // 半減期ポイント
        ["dash", 56, 109, 138, 109, "dim"],
        ["dash", 138, 109, 138, 180, "dim"],
        ["circle", 138, 109, 5, "amber", "amber"],
        ["dash", 56, 145, 220, 145, "dim"],
        ["dash", 220, 145, 220, 180, "dim"],
        ["circle", 220, 145, 4, "amber", "amber"],
        ["circle", 302, 162, 4, "amber", "amber"],

        // ラベル
        ["text", 316, 40, "娘核種（増加）", "green", 12, "center"],
        ["text", 336, 146, "親核種 N = N₀(1/2)^(t/T)", "amber", 12, "center"],
        ["text", 236, 96, "t = T で 1:1", "text", 12, "center"]
      ]
    },

    // 26. 地質時代区分と生命・大気進化のタイムライン
    "earth-basic-geologic-time": {
      caption: "地球史46億年の約88%は先カンブリア時代。5.4億年前以降の顕生代は古生代・中生代・新生代に区分される。",
      shapes: [
        // 上段：地球史全体（46億年前 → 現在）
        ["text", 240, 22, "地球史 46億年の割合（上）と 顕生代の拡大（下）", "text", 12, "center"],
        ["rect", 22, 38, 354, 34, "purple", "purple-fill"],
        ["text", 199, 55, "先カンブリア時代（46〜5.4億年前：約88%）", "purple", 12, "center"],
        ["rect", 376, 38, 84, 34, "amber", "amber-fill"],
        ["text", 418, 55, "顕生代", "amber", 12, "center"],
        ["text", 48, 86, "46億年前", "muted", 12, "center"],
        ["text", 216, 86, "光合成でO₂増加・多細胞化", "muted", 12, "center"],

        // 顕生代の拡大ガイド線
        ["dash", 376, 72, 22, 114, "amber"],
        ["dash", 460, 72, 460, 114, "amber"],

        // 下段：顕生代の3区分
        ["rect", 22, 114, 196, 62, "blue", "blue-fill"],
        ["text", 120, 132, "古生代（5.4〜2.5億年前）", "blue", 12, "center"],
        ["text", 120, 156, "三葉虫・魚類・陸上進出", "text", 12, "center"],

        ["rect", 218, 114, 152, 62, "green", "green-fill"],
        ["text", 294, 132, "中生代（2.5〜0.66億）", "green", 12, "center"],
        ["text", 294, 156, "恐竜・アンモナイト", "text", 12, "center"],

        ["rect", 370, 114, 90, 62, "amber", "amber-fill"],
        ["text", 415, 132, "新生代", "amber", 12, "center"],
        ["text", 415, 156, "哺乳類・人類", "text", 12, "center"],

        // 大量絶滅マーカー
        ["circle", 218, 176, 5, "red", "red"],
        ["text", 218, 196, "P-T大量絶滅", "red", 12, "center"],
        ["circle", 370, 176, 5, "red", "red"],
        ["text", 370, 196, "K-Pg（隕石）", "red", 12, "center"]
      ]
    },

    // 27. 大気の鉛直構造（対流圏・成層圏・中間圏・熱圏）
    "earth-basic-atmosphere-layers": {
      caption: "大気は高度に対する気温変化の向きで4層に分かれる。成層圏の昇温はオゾン層による紫外線吸収が原因。",
      shapes: [
        // 座標軸
        ["arrow", 60, 192, 304, 192, "muted"],
        ["arrow", 60, 192, 60, 18, "muted"],
        ["text", 280, 204, "気温 [℃]", "text", 12, "center"],
        ["text", 34, 22, "高度", "text", 12, "center"],

        // 圏界面（水平破線）
        ["dash", 60, 156, 304, 156, "dim"],
        ["text", 36, 156, "11km", "muted", 12, "center"],
        ["dash", 60, 102, 304, 102, "dim"],
        ["text", 36, 102, "50km", "muted", 12, "center"],
        ["dash", 60, 56, 304, 56, "dim"],
        ["text", 36, 56, "80km", "muted", 12, "center"],

        // オゾン層ハイライト帯
        ["rect", 60, 120, 244, 24, "purple", "purple-fill"],
        ["text", 242, 132, "オゾン層", "purple", 12, "center"],

        // 気温プロファイル折れ線
        ["path", "M 234 192 L 136 156 L 214 102 L 104 56 L 286 24", "red", "transparent"],
        ["circle", 136, 156, 4, "amber", "amber"],
        ["circle", 214, 102, 4, "amber", "amber"],
        ["circle", 104, 56, 4, "blue", "blue"],
        ["text", 136, 204, "−56℃", "muted", 12, "center"],
        ["text", 218, 204, "0℃", "muted", 12, "center"],

        // 右：4層の特徴
        ["text", 316, 36, "熱圏：高温・オーロラ", "red", 12, "left"],
        ["text", 316, 78, "中間圏：最低温・流星", "blue", 12, "left"],
        ["text", 316, 128, "成層圏：紫外線吸収で昇温", "purple", 12, "left"],
        ["text", 316, 174, "対流圏：雲・気象現象", "green", 12, "left"]
      ]
    },

    // 28. 大気の大循環（ハドレー・フェレル・極循環）とコリオリの力
    "earth-basic-coriolis-circulation": {
      caption: "赤道と極の受熱差と地球自転（コリオリの力）により、各半球に3つの循環細胞と貿易風・偏西風が生じる。",
      shapes: [
        // 地球の北半球輪郭（中心 (110, 190), 半径 152 の正確な四分円）
        ["path", "M 110 38 A 152 152 0 0 1 262 190 L 110 190 Z", "blue", "blue-fill"],
        ["text", 162, 148, "北半球", "blue", 13, "center"],
        // 緯度線ラベル
        ["dash", 110, 190, 294, 190, "amber"],
        ["text", 134, 200, "0° 赤道", "amber", 12, "center"],
        ["dash", 110, 114, 276, 114, "dim"],
        ["text", 136, 106, "30°N", "muted", 12, "center"],
        ["dash", 110, 58, 240, 58, "dim"],
        ["text", 136, 50, "60°N", "muted", 12, "center"],
        ["text", 124, 24, "90°N 北極", "blue", 12, "center"],

        // 3つの循環細胞（右外周）
        // ハドレー循環（0°〜30°N）
        ["path", "M 266 184 Q 312 178 296 126 Q 268 118 248 122", "amber", "amber-fill"],
        ["arrow", 298, 170, 300, 142, "amber"],
        ["text", 386, 166, "ハドレー循環（貿易風）", "amber", 12, "center"],

        // フェレル循環（30°N〜60°N）
        ["path", "M 244 108 Q 290 94 252 60 Q 214 58 194 64", "green", "green-fill"],
        ["arrow", 262, 74, 272, 94, "green"],
        ["text", 386, 104, "フェレル循環（偏西風）", "green", 12, "center"],

        // 極循環（60°N〜90°N）
        ["path", "M 188 54 Q 212 32 154 22 Q 134 30 144 40", "blue", "blue-fill"],
        ["arrow", 190, 36, 164, 24, "blue"],
        ["text", 358, 44, "極循環（極東風）", "blue", 12, "center"],

        // 左下：コリオリの力（北半球は右向き）
        ["rect", 16, 46, 76, 80, "purple", "transparent"],
        ["text", 54, 62, "コリオリ力", "purple", 12, "center"],
        ["arrow", 54, 114, 54, 78, "dim"],
        ["path", "M 54 114 Q 58 92 78 80", "purple", "transparent"],
        ["arrow", 68, 86, 78, 80, "purple"],
        ["text", 54, 146, "北半球は", "muted", 12, "center"],
        ["text", 54, 162, "右へ転向", "purple", 12, "center"]
      ]
    },

    // 29. 世界の海洋表層循環と日本周辺の海流・深層循環
    "earth-basic-ocean-currents": {
      caption: "表層海流は風とコリオリの力で北半球は時計回りに還流。日本近海では暖流の黒潮と寒流の親潮が出会う。",
      shapes: [
        // 左メイン：太平洋の表層循環
        ["rect", 20, 22, 290, 176, "blue", "blue-fill"],
        ["dash", 20, 116, 310, 116, "dim"],
        ["text", 164, 116, "赤道 (0°)", "muted", 12, "center"],

        // 日本列島位置
        ["path", "M 54 96 Q 68 74 78 56", "green", "transparent"],
        ["text", 42, 74, "日本", "green", 12, "center"],

        // 北太平洋亜熱帯還流（時計回り）
        ["arrow", 268, 102, 104, 102, "amber"],
        ["text", 186, 92, "北赤道海流", "amber", 12, "center"],
        ["arrow", 72, 100, 92, 60, "red"],
        ["text", 118, 74, "黒潮(暖)", "red", 12, "center"],
        ["arrow", 110, 44, 258, 44, "amber"],
        ["text", 186, 34, "北太平洋海流", "text", 12, "center"],
        ["arrow", 282, 52, 282, 98, "blue"],

        // 親潮（寒流）と潮目
        ["arrow", 104, 28, 86, 56, "blue"],
        ["text", 126, 54, "親潮(寒)", "blue", 12, "center"],
        ["circle", 86, 62, 5, "green", "green"],

        // 南太平洋（反時計回り）
        ["arrow", 268, 132, 92, 132, "amber"],
        ["arrow", 74, 138, 74, 174, "red"],
        ["arrow", 94, 182, 268, 182, "blue"],
        ["text", 182, 170, "南極環流（反時計回り）", "blue", 12, "center"],

        // 右パネル：深層循環（熱塩循環）
        ["rect", 322, 22, 140, 176, "purple", "transparent"],
        ["text", 392, 42, "深層循環", "purple", 14, "center"],
        ["text", 392, 60, "（熱塩循環）", "muted", 12, "center"],
        ["path", "M 346 92 L 434 92 Q 446 92 446 114 L 446 132 Q 446 144 432 144 L 350 144", "red", "transparent"],
        ["arrow", 360, 92, 424, 92, "red"],
        ["arrow", 436, 98, 436, 138, "blue"],
        ["arrow", 424, 144, 354, 144, "blue"],
        ["text", 392, 80, "表層（暖）", "red", 12, "center"],
        ["text", 392, 132, "深層水（冷・高塩）", "blue", 12, "center"],
        ["text", 392, 166, "約2000年で", "text", 12, "center"],
        ["text", 392, 184, "全海洋を一周", "purple", 12, "center"]
      ]
    },

    // 30. 太陽定数・アルベドと地球の熱収支（温室効果）
    "earth-basic-solar-constant": {
      caption: "太陽放射100のうち30は反射（アルベド0.3）され、吸収した70と同量の赤外線を宇宙へ放出して放射平衡を保つ。",
      shapes: [
        // 3層（宇宙・大気・地表）
        ["dash", 20, 32, 460, 32, "dim"],
        ["text", 424, 22, "大気上端", "muted", 12, "center"],
        ["rect", 20, 84, 440, 34, "blue", "blue-fill"],
        ["text", 232, 101, "大気・雲（温室効果ガス H₂O・CO₂）", "blue", 12, "center"],
        ["rect", 20, 174, 440, 26, "green", "green-fill"],
        ["text", 240, 187, "地表（平均気温 約15℃）", "green", 12, "center"],

        // 左：太陽放射の入射 100 と反射 30（アルベド）
        ["arrow", 72, 22, 72, 172, "amber"],
        ["text", 108, 48, "太陽放射 100", "amber", 13, "center"],
        ["text", 118, 66, "I = 1.37 kW/m²", "muted", 12, "center"],

        // 反射 30
        ["arrow", 72, 84, 36, 28, "blue"],
        ["text", 36, 60, "反射30", "blue", 12, "center"],
        ["text", 46, 146, "地表吸収50", "amber", 12, "left"],
        ["text", 136, 134, "大気吸収20", "amber", 12, "center"],

        // 右：赤外放射と温室効果
        ["arrow", 364, 172, 364, 26, "red"],
        ["text", 364, 52, "宇宙へ赤外放射 70", "red", 13, "center"],

        // 温室効果のループ矢印（大気→地表へ再放射）
        ["arrow", 276, 172, 276, 120, "red"],
        ["arrow", 316, 120, 316, 172, "purple"],
        ["text", 296, 146, "温室効果", "purple", 12, "center"],
        ["text", 422, 146, "吸収70＝放射70", "green", 12, "center"]
      ]
    },

    // 31. HR図（ヘルツシュプルング・ラッセル図）と恒星の進化
    "earth-basic-hr-diagram": {
      caption: "HR図は横軸が表面温度（左が高温！）、縦軸が光度。太陽のような主系列星は赤色巨星を経て白色矮星へ進化する。",
      shapes: [
        // 座標軸
        ["arrow", 58, 176, 444, 176, "muted"],
        ["arrow", 58, 176, 58, 22, "muted"],
        ["text", 36, 42, "明", "amber", 12, "center"],
        ["text", 36, 102, "光度", "text", 12, "center"],
        ["text", 36, 162, "暗", "muted", 12, "center"],

        // 横軸：左が高温・右が低温！
        ["text", 92, 194, "高温 (O・B・青白)", "blue", 12, "center"],
        ["text", 252, 194, "表面温度（左ほど高温）", "text", 12, "center"],
        ["text", 408, 194, "低温 (K・M・赤)", "red", 12, "center"],

        // 主系列星帯（左上→右下）
        ["path", "M 88 38 L 128 38 L 414 156 L 372 168 Z", "amber", "amber-fill"],
        ["text", 174, 72, "主系列星", "amber", 13, "center"],

        // 赤色巨星・超巨星（右上）
        ["path", "M 304 64 A 62 24 0 1 0 428 64 A 62 24 0 1 0 304 64 Z", "red", "red-fill"],
        ["text", 366, 64, "赤色巨星", "red", 13, "center"],
        ["rect", 242, 22, 180, 22, "purple", "purple-fill"],
        ["text", 332, 33, "超巨星", "purple", 12, "center"],

        // 白色矮星（左下）
        ["path", "M 92 148 A 48 16 0 1 0 188 148 A 48 16 0 1 0 92 148 Z", "blue", "blue-fill"],
        ["text", 140, 148, "白色矮星", "blue", 12, "center"],

        // 太陽と進化ルート
        ["circle", 246, 106, 6, "amber", "amber"],
        ["text", 232, 122, "太陽", "amber", 13, "center"],
        ["arrow", 254, 100, 314, 72, "green"],
        ["dash", 330, 82, 180, 142, "green"],
        ["text", 296, 106, "進化", "green", 12, "center"]
      ]
    },

    // 32. ハッブル＝ルメートルの法則（v = H₀d）と宇宙の膨張
    "earth-basic-hubble-bigbang": {
      caption: "遠い銀河ほど速く遠ざかり（v = H₀d）、スペクトルが赤方偏移する。空間の膨張を逆算すると約138億年前のビッグバンに至る。",
      shapes: [
        // 左：ハッブル＝ルメートルの法則グラフ
        ["text", 142, 22, "ハッブル＝ルメートルの法則", "amber", 13, "center"],
        ["arrow", 52, 178, 256, 178, "muted"],
        ["arrow", 52, 178, 52, 38, "muted"],
        ["text", 214, 194, "銀河までの距離 d", "text", 12, "center"],
        ["text", 30, 56, "速度", "text", 12, "center"],
        ["text", 30, 72, "v", "text", 12, "center"],

        // 直線と銀河プロット点
        ["line", 52, 178, 238, 48, "amber"],
        ["circle", 96, 148, 4, "blue", "blue"],
        ["circle", 132, 120, 4, "blue", "blue"],
        ["circle", 174, 94, 4, "blue", "blue"],
        ["circle", 216, 62, 4, "blue", "blue"],
        ["text", 136, 70, "v = H₀ d", "amber", 14, "center"],
        ["text", 168, 152, "宇宙年齢 ≈ 1/H₀", "green", 12, "center"],
        ["text", 168, 168, "約 138 億年", "green", 12, "center"],

        // 区切り
        ["dash", 270, 20, 270, 200, "dim"],

        // 右：膨張する空間と赤方偏移
        ["text", 368, 24, "宇宙膨張と赤方偏移", "red", 13, "center"],
        ["circle", 302, 86, 8, "blue", "blue-fill"],
        ["text", 302, 108, "地球", "blue", 12, "center"],

        // 近い銀河（遅い）と遠い銀河（速い）
        ["circle", 350, 86, 6, "green", "green-fill"],
        ["arrow", 358, 86, 382, 86, "green"],
        ["circle", 408, 86, 6, "red", "red-fill"],
        ["arrow", 416, 86, 458, 86, "red"],
        ["text", 386, 62, "遠いほど速く遠ざかる", "text", 12, "center"],

        // 赤方偏移（波長が引き伸ばされるイメージ）
        ["path", "M 288 152 Q 294 138 300 152 Q 306 166 312 152 Q 320 138 328 152 Q 338 166 348 152 Q 362 138 376 152 Q 394 166 412 152 Q 434 138 454 152", "red", "transparent"],
        ["text", 306, 174, "短波長", "blue", 12, "center"],
        ["arrow", 336, 174, 386, 174, "red"],
        ["text", 424, 174, "赤方偏移", "red", 12, "center"],
        ["text", 372, 196, "ビッグバン（約138億年前）", "purple", 12, "center"]
      ]
    }
  });
}
