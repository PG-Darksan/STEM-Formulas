"use strict";
{
  Object.assign((globalThis.FormulaDiagrams ??= {}), {
    // =========================================================================
    // 中1 生物 (8)
    // =========================================================================

    // 1. 顕微鏡の構造と倍率・視野の向き
    "bio-mid-microscope": {
      caption: "顕微鏡は総合倍率＝接眼×対物。高倍率ほど視野は狭く暗くなり、像は上下左右が逆に見える。",
      shapes: [
        // Fills: 顕微鏡パーツ背景・右パネル
        ["rect", 86, 26, 28, 22, "blue", "blue-fill"],
        ["rect", 90, 48, 20, 40, "muted", "transparent"],
        ["rect", 74, 88, 52, 10, "purple", "purple-fill"],
        ["rect", 92, 98, 16, 24, "green", "green-fill"],
        ["rect", 56, 134, 88, 8, "muted", "blue-fill"],
        ["rect", 48, 184, 114, 12, "muted", "blue-fill"],
        ["rect", 242, 22, 220, 62, "blue", "blue-fill"],
        ["circle", 294, 150, 34, "muted", "blue-fill"],
        ["circle", 412, 150, 34, "amber", "amber-fill"],
        // Guides: 光路・視野十字線
        ["dash", 100, 174, 100, 26, "amber"],
        ["dash", 260, 150, 328, 150, "dim"],
        ["dash", 294, 116, 294, 184, "dim"],
        ["dash", 378, 150, 446, 150, "dim"],
        ["dash", 412, 116, 412, 184, "dim"],
        // Curves/Lines: アーム・反射鏡・プレパラート・変換矢印
        ["path", "M 110 64 Q 154 74 150 134 Q 148 164 132 184", "muted", "transparent"],
        ["line", 82, 176, 118, 164, "amber"],
        ["line", 78, 132, 122, 132, "amber"],
        ["arrow", 334, 150, 372, 150, "amber"],
        // Dots: 実物の位置(右上)と像の位置(左下)
        ["circle", 310, 134, 6, "green", "green"],
        ["circle", 396, 166, 6, "red", "red"],
        // Text
        ["text", 174, 36, "接眼レンズ", "blue", 12, "center"],
        ["text", 184, 108, "対物レンズ", "green", 12, "center"],
        ["text", 186, 140, "ステージ", "muted", 12, "center"],
        ["text", 184, 172, "反射鏡", "amber", 12, "center"],
        ["text", 352, 40, "倍率 = 接眼 × 対物", "text", 14, "center"],
        ["text", 352, 64, "高倍率: 視野は狭く暗い", "amber", 12, "center"],
        ["text", 294, 102, "実物 (右上)", "green", 12, "center"],
        ["text", 412, 102, "像 (左下)", "red", 12, "center"],
        ["text", 353, 198, "上下左右が逆に見える", "text", 12, "center"]
      ]
    },

    // 2. 植物細胞と動物細胞のつくり
    "bio-mid-cell-structure": {
      caption: "植物細胞には動物細胞にない細胞壁・葉緑体・発達した液胞がある。核・細胞質・細胞膜は両者に共通。",
      shapes: [
        // Fills: 植物細胞(左)と動物細胞(右)
        ["rect", 34, 42, 184, 128, "green", "green-fill"],
        ["rect", 44, 52, 164, 108, "blue", "transparent"],
        ["rect", 112, 92, 82, 56, "blue", "blue-fill"],
        ["circle", 80, 84, 16, "red", "red-fill"],
        ["circle", 148, 70, 9, "green", "green"],
        ["circle", 182, 72, 9, "green", "green"],
        ["circle", 74, 136, 9, "green", "green"],
        ["circle", 356, 106, 60, "blue", "purple-fill"],
        ["circle", 356, 102, 18, "red", "red-fill"],
        // Guides: 中央仕切り・引出線
        ["dash", 240, 22, 240, 198, "dim"],
        ["line", 34, 114, 24, 114, "green"],
        // Dots: 細胞質の小点
        ["circle", 322, 86, 3, "muted", "muted"],
        ["circle", 390, 126, 3, "muted", "muted"],
        ["circle", 332, 134, 3, "muted", "muted"],
        // Text
        ["text", 126, 24, "植物細胞", "green", 15, "center"],
        ["text", 356, 24, "動物細胞", "purple", 15, "center"],
        ["text", 80, 84, "核", "text", 13, "center"],
        ["text", 153, 120, "液胞", "blue", 13, "center"],
        ["text", 104, 148, "葉緑体", "green", 12, "left"],
        ["text", 356, 102, "核", "text", 13, "center"],
        ["text", 356, 144, "細胞質", "muted", 12, "center"],
        ["text", 436, 64, "細胞膜", "blue", 12, "center"],
        ["text", 126, 188, "細胞壁・葉緑体・大液胞あり", "green", 12, "center"],
        ["text", 356, 188, "共通: 核・細胞質・細胞膜", "blue", 12, "center"]
      ]
    },

    // 3. 光合成のしくみとヨウ素液反応
    "bio-mid-photosynthesis": {
      caption: "光合成は葉緑体で光のエネルギーを使い、水と二酸化炭素からデンプン（養分）と酸素をつくるはたらき。",
      shapes: [
        // Fills: 太陽と葉緑体
        ["circle", 240, 32, 14, "amber", "amber-fill"],
        ["path", "M 164 108 Q 164 68 240 68 Q 316 68 316 108 Q 316 148 240 148 Q 164 148 164 108 Z", "green", "green-fill"],
        ["rect", 34, 174, 412, 26, "muted", "blue-fill"],
        // Guides: 葉緑体内のチラコイド装飾線
        ["line", 190, 96, 222, 96, "green"],
        ["line", 258, 96, 290, 96, "green"],
        ["line", 194, 120, 226, 120, "green"],
        ["line", 254, 120, 286, 120, "green"],
        // Arrows: 光・入力(CO₂, 水)・出力(デンプン, O₂)
        ["arrow", 240, 48, 240, 66, "amber"],
        ["arrow", 120, 88, 162, 96, "blue"],
        ["arrow", 120, 130, 162, 122, "blue"],
        ["arrow", 318, 96, 360, 88, "purple"],
        ["arrow", 318, 122, 360, 130, "red"],
        // Text
        ["text", 308, 32, "光エネルギー", "amber", 13, "center"],
        ["text", 240, 108, "葉緑体", "text", 15, "center"],
        ["text", 68, 84, "二酸化炭素", "blue", 13, "center"],
        ["text", 68, 100, "(気孔から)", "muted", 12, "center"],
        ["text", 68, 128, "水 (H₂O)", "blue", 13, "center"],
        ["text", 68, 144, "(道管から)", "muted", 12, "center"],
        ["text", 412, 82, "デンプン", "purple", 13, "center"],
        ["text", 412, 98, "ヨウ素→青紫", "purple", 12, "center"],
        ["text", 412, 128, "酸素 (O₂)", "red", 13, "center"],
        ["text", 412, 144, "(気孔から放出)", "muted", 12, "center"],
        ["text", 240, 187, "水 + 二酸化炭素 —(光・葉緑体)→ デンプン + 酸素", "text", 13, "center"]
      ]
    },

    // 4. 植物の呼吸と光合成の昼夜ガス交換
    "bio-mid-plant-respiration": {
      caption: "明所・暗所ともに呼吸を行う。十分な光のもとでは光合成が呼吸を上回り CO₂ を吸収する。暗所では光合成が止まり、呼吸による O₂ の吸収と CO₂ の放出が現れる。",
      shapes: [
        // Fills: 太陽・月・昼の葉・夜の葉
        ["circle", 46, 40, 12, "amber", "amber-fill"],
        ["circle", 280, 40, 12, "blue", "blue-fill"],
        ["path", "M 74 114 Q 124 72 174 114 Q 124 156 74 114 Z", "green", "green-fill"],
        ["path", "M 306 114 Q 356 72 406 114 Q 356 156 306 114 Z", "blue", "blue-fill"],
        // Guides: 中央仕切り・葉脈
        ["dash", 240, 18, 240, 202, "dim"],
        ["line", 84, 114, 164, 114, "green"],
        ["line", 316, 114, 396, 114, "blue"],
        // Arrows: 昼(光合成大・呼吸小) vs 夜(呼吸のみ)
        ["arrow", 28, 96, 74, 102, "green"],
        ["arrow", 174, 102, 220, 96, "amber"],
        ["dash", 28, 134, 74, 128, "red"],
        ["dash", 174, 128, 220, 134, "blue"],
        ["arrow", 260, 106, 306, 110, "red"],
        ["arrow", 406, 110, 452, 106, "blue"],
        // Text
        ["text", 132, 34, "昼 (明るいとき)", "amber", 14, "center"],
        ["text", 364, 34, "夜 (暗いとき)", "blue", 14, "center"],
        ["text", 48, 82, "CO₂大", "green", 12, "center"],
        ["text", 198, 82, "O₂大", "amber", 12, "center"],
        ["text", 48, 150, "O₂小", "red", 12, "center"],
        ["text", 198, 150, "CO₂小", "blue", 12, "center"],
        ["text", 124, 174, "光合成 > 呼吸", "green", 13, "center"],
        ["text", 124, 194, "見かけ: CO₂吸収・O₂放出", "text", 12, "center"],
        ["text", 280, 88, "O₂吸収", "red", 12, "center"],
        ["text", 430, 88, "CO₂放出", "blue", 12, "center"],
        ["text", 356, 174, "呼吸のみ (24時間実施)", "blue", 13, "center"],
        ["text", 356, 194, "O₂を吸収しCO₂を放出", "text", 12, "center"]
      ]
    },

    // 5. 蒸散と葉の気孔・水分の移動
    "bio-mid-transpiration": {
      caption: "葉の裏に多い気孔から水蒸気が蒸散することで、根から道管を通って水を吸い上げる原動力になる。",
      shapes: [
        // Fills: 植物体の葉・土・気孔の孔辺細胞2個
        ["rect", 34, 166, 154, 24, "amber", "amber-fill"],
        ["path", "M 110 82 Q 162 56 196 86 Q 158 110 110 82 Z", "green", "green-fill"],
        ["path", "M 110 100 Q 58 76 32 104 Q 68 126 110 100 Z", "green", "green-fill"],
        ["path", "M 342 56 Q 294 64 294 110 Q 294 156 342 164 Q 326 138 326 110 Q 326 82 342 56 Z", "green", "green-fill"],
        ["path", "M 358 56 Q 406 64 406 110 Q 406 156 358 164 Q 374 138 374 110 Q 374 82 358 56 Z", "green", "green-fill"],
        // Guides: 中央区切り・茎と根
        ["dash", 232, 20, 232, 200, "dim"],
        ["line", 110, 82, 110, 168, "green"],
        ["line", 110, 168, 76, 186, "amber"],
        ["line", 110, 168, 110, 188, "amber"],
        ["line", 110, 168, 144, 186, "amber"],
        // Arrows: 吸水・道管上昇・蒸散
        ["arrow", 60, 178, 96, 172, "blue"],
        ["arrow", 120, 156, 120, 108, "blue"],
        ["arrow", 156, 66, 174, 42, "blue"],
        ["arrow", 64, 84, 48, 58, "blue"],
        // Dots: 孔辺細胞内の葉緑体
        ["circle", 312, 92, 4, "green", "green"],
        ["circle", 310, 124, 4, "green", "green"],
        ["circle", 388, 92, 4, "green", "green"],
        ["circle", 390, 124, 4, "green", "green"],
        // Text
        ["text", 114, 26, "蒸散と水の吸い上げ", "blue", 14, "center"],
        ["text", 174, 124, "道管", "blue", 12, "center"],
        ["text", 112, 198, "根毛で吸水", "amber", 12, "center"],
        ["text", 350, 26, "気孔の拡大 (葉の裏に多い)", "green", 14, "center"],
        ["text", 350, 110, "気孔", "amber", 13, "center"],
        ["text", 436, 110, "孔辺細胞", "green", 12, "center"],
        ["text", 350, 182, "孔辺細胞には葉緑体あり", "green", 12, "center"],
        ["text", 350, 198, "水蒸気・CO₂・O₂の出入口", "muted", 12, "center"]
      ]
    },

    // 6. 被子植物の花のつくりと受粉・胚珠と子房
    "bio-mid-flower-seed": {
      caption: "被子植物は胚珠が子房に包まれ、受精後に子房は果実、胚珠は種子になる。裸子植物は子房がなく胚珠がむき出し。",
      shapes: [
        // Fills: 花弁・子房・胚珠・変換ボックス
        ["path", "M 134 156 Q 62 124 72 60 Q 112 72 134 128 Z", "purple", "purple-fill"],
        ["path", "M 154 156 Q 226 124 216 60 Q 176 72 154 128 Z", "purple", "purple-fill"],
        ["circle", 144, 140, 24, "green", "green-fill"],
        ["circle", 144, 144, 10, "amber", "amber-fill"],
        ["rect", 286, 46, 62, 30, "green", "green-fill"],
        ["rect", 392, 46, 62, 30, "green", "green-fill"],
        ["rect", 286, 98, 62, 30, "amber", "amber-fill"],
        ["rect", 392, 98, 62, 30, "amber", "amber-fill"],
        ["rect", 276, 148, 184, 48, "blue", "blue-fill"],
        // Curves/Lines: めしべ・おしべ・がく・花柄・受粉矢印
        ["line", 144, 52, 144, 116, "green"],
        ["rect", 132, 44, 24, 10, "green", "green-fill"],
        ["path", "M 130 158 Q 100 116 96 76", "amber", "transparent"],
        ["path", "M 158 158 Q 188 116 192 76", "amber", "transparent"],
        ["path", "M 144 166 Q 106 176 92 162", "green", "transparent"],
        ["path", "M 144 166 Q 182 176 196 162", "green", "transparent"],
        ["line", 144, 166, 144, 196, "green"],
        ["arrow", 104, 62, 130, 48, "red"],
        ["arrow", 352, 61, 388, 61, "green"],
        ["arrow", 352, 113, 388, 113, "amber"],
        // Dots: やく
        ["circle", 96, 74, 7, "amber", "amber"],
        ["circle", 192, 74, 7, "amber", "amber"],
        // Text
        ["text", 144, 24, "被子植物の花のつくり", "purple", 14, "center"],
        ["text", 184, 44, "柱頭", "green", 12, "left"],
        ["text", 64, 74, "やく", "amber", 12, "right"],
        ["text", 56, 114, "花弁", "purple", 12, "right"],
        ["text", 66, 146, "子房", "green", 12, "right"],
        ["text", 212, 146, "胚珠", "amber", 12, "left"],
        ["text", 84, 182, "がく", "green", 12, "right"],
        ["text", 370, 24, "受精後の変化", "text", 14, "center"],
        ["text", 317, 61, "子房", "text", 13, "center"],
        ["text", 423, 61, "果実", "green", 13, "center"],
        ["text", 317, 113, "胚珠", "text", 13, "center"],
        ["text", 423, 113, "種子", "amber", 13, "center"],
        ["text", 368, 164, "裸子植物 (マツ・イチョウ)", "blue", 12, "center"],
        ["text", 368, 184, "子房なし・胚珠がむき出し", "text", 12, "center"]
      ]
    },

    // 7. 単子葉類と双子葉類の4大比較
    "bio-mid-monocot-dicot": {
      caption: "単子葉類は平行脈・維管束が散在・ひげ根。双子葉類は網状脈・維管束が輪状（内が道管・外が師管）・主根と側根。",
      shapes: [
        // Fills: 単子葉の葉・茎(左) vs 双子葉の葉・茎(右)
        ["path", "M 36 86 Q 70 46 104 86 Q 70 126 36 86 Z", "green", "green-fill"],
        ["circle", 174, 86, 30, "green", "green-fill"],
        ["path", "M 268 86 Q 302 46 336 86 Q 302 126 268 86 Z", "amber", "amber-fill"],
        ["circle", 408, 86, 30, "amber", "amber-fill"],
        // Guides: 中央仕切り
        ["dash", 240, 18, 240, 202, "dim"],
        // Lines: 平行脈(左)・網状脈(右)・ひげ根(左)・主根と側根(右)
        ["line", 46, 86, 94, 86, "green"],
        ["path", "M 50 74 Q 70 68 90 74", "green", "transparent"],
        ["path", "M 50 98 Q 70 104 90 98", "green", "transparent"],
        ["line", 276, 86, 328, 86, "amber"],
        ["line", 290, 86, 304, 72, "amber"],
        ["line", 306, 86, 318, 74, "amber"],
        ["line", 290, 86, 304, 100, "amber"],
        ["line", 306, 86, 318, 98, "amber"],
        // ひげ根 (左)
        ["line", 120, 134, 92, 174, "blue"],
        ["line", 120, 134, 108, 176, "blue"],
        ["line", 120, 134, 126, 176, "blue"],
        ["line", 120, 134, 146, 174, "blue"],
        // 主根と側根 (右)
        ["line", 356, 134, 356, 180, "red"],
        ["line", 356, 146, 330, 160, "red"],
        ["line", 356, 148, 382, 162, "red"],
        ["line", 356, 162, 334, 174, "red"],
        ["line", 356, 164, 378, 176, "red"],
        // Dots: 散在維管束(左) vs 輪状維管束(右)
        ["circle", 162, 74, 4, "blue", "blue"],
        ["circle", 184, 76, 4, "blue", "blue"],
        ["circle", 174, 90, 4, "blue", "blue"],
        ["circle", 158, 96, 4, "blue", "blue"],
        ["circle", 188, 98, 4, "blue", "blue"],
        ["circle", 408, 66, 4, "blue", "blue"],
        ["circle", 426, 76, 4, "blue", "blue"],
        ["circle", 426, 96, 4, "blue", "blue"],
        ["circle", 408, 106, 4, "blue", "blue"],
        ["circle", 390, 96, 4, "blue", "blue"],
        ["circle", 390, 76, 4, "blue", "blue"],
        // Text
        ["text", 120, 24, "単子葉類 (イネ・ユリ)", "green", 14, "center"],
        ["text", 356, 24, "双子葉類 (アブラナ等)", "amber", 14, "center"],
        ["text", 70, 46, "平行脈", "green", 12, "center"],
        ["text", 174, 46, "散在", "blue", 12, "center"],
        ["text", 302, 46, "網状脈", "amber", 12, "center"],
        ["text", 408, 46, "輪状 (内:道管)", "blue", 12, "center"],
        ["text", 120, 194, "ひげ根・子葉1枚", "text", 12, "center"],
        ["text", 356, 194, "主根と側根・子葉2枚", "text", 12, "center"]
      ]
    },

    // 8. シダ植物・コケ植物のつくりと胞子
    "bio-mid-seedless-plants": {
      caption: "シダ植物は維管束と根・茎・葉の区別があるが、コケ植物は維管束がなく仮根で体を支え体全体で水を吸収する。",
      shapes: [
        // Fills: 地面・シダの葉・コケの体とさく
        ["rect", 24, 134, 196, 18, "amber", "amber-fill"],
        ["rect", 260, 134, 196, 18, "amber", "amber-fill"],
        ["path", "M 104 42 Q 134 62 114 108 Q 92 78 104 42 Z", "green", "green-fill"],
        ["path", "M 118 46 Q 156 68 134 114 Q 112 88 118 46 Z", "green", "green-fill"],
        ["path", "M 322 134 Q 354 102 386 134 Z", "blue", "blue-fill"],
        ["circle", 354, 58, 10, "amber", "amber-fill"],
        // Guides: 中央仕切り
        ["dash", 240, 18, 240, 202, "dim"],
        // Curves/Lines: 地下茎・根・コケの柄・仮根
        ["line", 78, 142, 168, 142, "green"],
        ["line", 112, 108, 112, 142, "green"],
        ["line", 96, 142, 86, 164, "amber"],
        ["line", 122, 142, 122, 166, "amber"],
        ["line", 148, 142, 158, 164, "amber"],
        ["line", 354, 68, 354, 120, "blue"],
        ["line", 342, 134, 336, 156, "muted"],
        ["line", 354, 134, 354, 158, "muted"],
        ["line", 366, 134, 372, 156, "muted"],
        // Dots: 胞子のう(シダ)・飛ぶ胞子(コケ)
        ["circle", 108, 66, 3, "amber", "amber"],
        ["circle", 116, 82, 3, "amber", "amber"],
        ["circle", 132, 74, 3, "amber", "amber"],
        ["circle", 384, 48, 3, "amber", "amber"],
        ["circle", 398, 56, 3, "amber", "amber"],
        ["circle", 392, 68, 3, "amber", "amber"],
        // Text
        ["text", 122, 24, "シダ植物 (イヌワラビ)", "green", 14, "center"],
        ["text", 358, 24, "コケ植物 (スギゴケ)", "blue", 14, "center"],
        ["text", 174, 72, "葉(胞子のう)", "amber", 12, "center"],
        ["text", 56, 124, "地下茎", "green", 12, "center"],
        ["text", 184, 160, "根", "amber", 12, "center"],
        ["text", 422, 58, "さく(胞子)", "amber", 12, "center"],
        ["text", 412, 154, "仮根(固定)", "muted", 12, "center"],
        ["text", 122, 180, "維管束あり・根茎葉あり", "green", 12, "center"],
        ["text", 122, 196, "胞子でふえる", "text", 12, "center"],
        ["text", 358, 180, "維管束なし・体全体で吸水", "blue", 12, "center"],
        ["text", 358, 196, "胞子でふえる", "text", 12, "center"]
      ]
    },

    // =========================================================================
    // 中2 生物 (9)
    // =========================================================================

    // 9. 三大栄養素の消化と消化酵素の流れ
    "bio-mid-digestion-enzymes": {
      caption: "デンプンはアミラーゼでブドウ糖、タンパク質はペプシン等でアミノ酸、脂肪は胆汁の乳化後リパーゼで脂肪酸等に分解。",
      shapes: [
        // Fills: 左(栄養素)と右(吸収物質)のボックス
        ["rect", 24, 36, 112, 34, "amber", "amber-fill"],
        ["rect", 316, 36, 140, 34, "amber", "amber-fill"],
        ["rect", 24, 90, 112, 34, "red", "red-fill"],
        ["rect", 316, 90, 140, 34, "red", "red-fill"],
        ["rect", 24, 144, 112, 34, "green", "green-fill"],
        ["rect", 316, 144, 140, 34, "green", "green-fill"],
        // Arrows: 酵素反応
        ["arrow", 142, 53, 310, 53, "amber"],
        ["arrow", 142, 107, 310, 107, "red"],
        ["arrow", 142, 161, 310, 161, "green"],
        // Text
        ["text", 80, 53, "デンプン", "text", 14, "center"],
        ["text", 226, 40, "アミラーゼ (だ液・すい液)", "amber", 12, "center"],
        ["text", 386, 53, "ブドウ糖", "amber", 14, "center"],
        ["text", 80, 107, "タンパク質", "text", 14, "center"],
        ["text", 226, 94, "ペプシン・トリプシン", "red", 12, "center"],
        ["text", 386, 107, "アミノ酸", "red", 14, "center"],
        ["text", 80, 161, "脂肪", "text", 14, "center"],
        ["text", 226, 148, "胆汁で乳化 → リパーゼ", "green", 12, "center"],
        ["text", 386, 161, "脂肪酸+モノグリセリド", "green", 12, "center"],
        ["text", 240, 196, "※胆汁(肝臓で生成)は消化酵素を含まず脂肪の消化を助ける", "muted", 12, "center"]
      ]
    },

    // 10. 小腸の柔毛と栄養分の吸収経路
    "bio-mid-villi-absorption": {
      caption: "小腸の柔毛は表面積を広げて吸収効率を高める。ブドウ糖とアミノ酸は毛細血管へ、脂肪はリンパ管へ吸収される。",
      shapes: [
        // Fills: 柔毛の外形と2つの吸収経路ボックス
        ["path", "M 64 176 L 64 82 Q 64 38 118 38 Q 172 38 172 82 L 172 176 Z", "amber", "amber-fill"],
        ["rect", 108, 66, 20, 110, "green", "green-fill"],
        ["rect", 226, 44, 232, 62, "red", "red-fill"],
        ["rect", 226, 122, 232, 62, "green", "green-fill"],
        // Curves/Lines: 柔毛内の毛細血管ループ
        ["path", "M 86 176 L 86 78 Q 86 52 118 52 Q 150 52 150 78 L 150 176", "red", "transparent"],
        ["line", 86, 102, 106, 102, "red"],
        ["line", 130, 118, 150, 118, "blue"],
        ["arrow", 174, 76, 222, 76, "red"],
        ["arrow", 174, 152, 222, 152, "green"],
        // Text
        ["text", 118, 22, "小腸の柔毛 (表面積UP)", "amber", 13, "center"],
        ["text", 42, 112, "毛細", "red", 12, "center"],
        ["text", 42, 128, "血管", "red", 12, "center"],
        ["text", 118, 194, "中央: リンパ管", "green", 12, "center"],
        ["text", 342, 64, "ブドウ糖・アミノ酸", "text", 13, "center"],
        ["text", 342, 88, "毛細血管 → 肝臓 → 全身", "red", 12, "center"],
        ["text", 342, 142, "脂肪酸・モノグリセリド", "text", 13, "center"],
        ["text", 342, 166, "脂肪に戻り リンパ管 → 静脈", "green", 12, "center"]
      ]
    },

    // 11. 肺胞のガス交換と横隔膜による呼吸運動
    "bio-mid-lungs-breathing": {
      caption: "多数の肺胞で表面積を広げO₂とCO₂を交換。息を吸うときは横隔膜が下がり肋骨が上がって胸腔が広がる。",
      shapes: [
        // Fills: 肺胞(左)と胸腔モデル(右: 吸気・呼気)
        ["circle", 86, 104, 24, "blue", "blue-fill"],
        ["circle", 122, 86, 24, "blue", "blue-fill"],
        ["circle", 124, 124, 24, "blue", "blue-fill"],
        ["rect", 262, 54, 76, 104, "muted", "blue-fill"],
        ["rect", 374, 54, 76, 104, "muted", "purple-fill"],
        // Guides: 中央仕切り・気管支
        ["dash", 232, 18, 232, 202, "dim"],
        ["line", 46, 84, 72, 96, "blue"],
        // Curves/Lines: 毛細血管・ガス交換矢印・横隔膜
        ["path", "M 54 166 Q 112 166 154 146 Q 186 126 186 72", "red", "transparent"],
        ["arrow", 142, 118, 168, 134, "red"],
        ["arrow", 162, 102, 138, 92, "blue"],
        // 吸気(横隔膜平坦・下向き矢印)
        ["path", "M 264 148 Q 300 156 336 148", "green", "transparent"],
        ["arrow", 300, 126, 300, 146, "green"],
        ["arrow", 300, 34, 300, 56, "amber"],
        // 呼気(横隔膜上に湾曲・上向き矢印)
        ["path", "M 376 148 Q 412 118 448 148", "red", "transparent"],
        ["arrow", 412, 148, 412, 128, "red"],
        ["arrow", 412, 56, 412, 34, "purple"],
        // Text
        ["text", 118, 24, "肺胞のガス交換", "blue", 14, "center"],
        ["text", 114, 104, "肺胞", "text", 13, "center"],
        ["text", 196, 144, "O₂→血", "red", 12, "center"],
        ["text", 196, 86, "CO₂→肺", "blue", 12, "center"],
        ["text", 118, 190, "表面積が極めて大きい", "muted", 12, "center"],
        ["text", 300, 88, "息を吸う", "green", 13, "center"],
        ["text", 300, 106, "体積増・圧減", "text", 12, "center"],
        ["text", 300, 174, "横隔膜↓", "green", 12, "center"],
        ["text", 412, 88, "息を吐く", "red", 13, "center"],
        ["text", 412, 106, "体積減・圧増", "text", 12, "center"],
        ["text", 412, 174, "横隔膜↑", "red", 12, "center"],
        ["text", 356, 196, "肺に筋肉はなく胸腔の拡縮で呼吸", "muted", 12, "center"]
      ]
    },

    // 12. 心臓の4室と肺循環・体循環の二重循環
    "bio-mid-blood-circulation": {
      caption: "心臓は2心房2心室。右心室→肺動脈(静脈血)→肺→肺静脈(動脈血)→左心房が肺循環、左心室→全身→右心房が体循環。",
      shapes: [
        // Fills: 肺・心臓4室・全身
        ["rect", 194, 18, 92, 28, "purple", "purple-fill"],
        ["rect", 174, 72, 66, 36, "blue", "blue-fill"],
        ["rect", 240, 72, 66, 36, "red", "red-fill"],
        ["rect", 174, 108, 66, 40, "blue", "blue-fill"],
        ["rect", 240, 108, 66, 40, "red", "red-fill"],
        ["rect", 184, 176, 112, 28, "amber", "amber-fill"],
        // Arrows: 肺循環(上ループ)と体循環(下ループ)
        // 右心室 → 肺 (肺動脈: 静脈血=青)
        ["path", "M 174 128 L 122 128 L 122 32 L 190 32", "blue", "transparent"],
        ["arrow", 162, 32, 190, 32, "blue"],
        // 肺 → 左心房 (肺静脈: 動脈血=赤)
        ["path", "M 286 32 L 358 32 L 358 88 L 310 88", "red", "transparent"],
        ["arrow", 336, 88, 310, 88, "red"],
        // 左心室 → 全身 (大動脈: 動脈血=赤)
        ["path", "M 306 128 L 358 128 L 358 190 L 300 190", "red", "transparent"],
        ["arrow", 330, 190, 300, 190, "red"],
        // 全身 → 右心房 (大静脈: 静脈血=青)
        ["path", "M 184 190 L 122 190 L 122 150", "blue", "transparent"],
        ["path", "M 122 150 L 122 88 L 170 88", "blue", "transparent"],
        ["arrow", 142, 88, 170, 88, "blue"],
        // 内部流れ矢印
        ["arrow", 207, 102, 207, 114, "blue"],
        ["arrow", 273, 102, 273, 114, "red"],
        // Text
        ["text", 240, 32, "肺 (ガス交換)", "text", 13, "center"],
        ["text", 207, 90, "右心房", "text", 12, "center"],
        ["text", 273, 90, "左心房", "text", 12, "center"],
        ["text", 207, 128, "右心室", "text", 12, "center"],
        ["text", 273, 128, "左心室", "text", 12, "center"],
        ["text", 240, 190, "全身の組織", "text", 13, "center"],
        ["text", 66, 54, "肺動脈", "blue", 13, "center"],
        ["text", 66, 70, "(静脈血)", "muted", 12, "center"],
        ["text", 414, 54, "肺静脈", "red", 13, "center"],
        ["text", 414, 70, "(動脈血)", "muted", 12, "center"],
        ["text", 66, 152, "大静脈", "blue", 13, "center"],
        ["text", 66, 168, "(静脈血)", "muted", 12, "center"],
        ["text", 414, 152, "大動脈", "red", 13, "center"],
        ["text", 414, 168, "(動脈血)", "muted", 12, "center"]
      ]
    },

    // 13. 血液の4成分と組織液を介した物質交換
    "bio-mid-blood-components": {
      caption: "血液は赤血球・白血球・血小板・血しょうの4成分。毛細血管からしみ出た血しょうが組織液となり細胞と物質交換する。",
      shapes: [
        // Fills: 4成分カード(左)と組織液交換図(右)
        ["rect", 22, 24, 120, 78, "red", "red-fill"],
        ["rect", 152, 24, 120, 78, "purple", "purple-fill"],
        ["rect", 22, 114, 120, 78, "amber", "amber-fill"],
        ["rect", 152, 114, 120, 78, "blue", "blue-fill"],
        ["rect", 294, 24, 166, 36, "red", "red-fill"],
        ["rect", 294, 60, 166, 62, "blue", "blue-fill"],
        ["rect", 326, 138, 104, 54, "green", "green-fill"],
        // Icons inside cards
        ["circle", 46, 50, 11, "red", "red"],
        ["circle", 46, 50, 4, "red", "transparent"],
        ["circle", 176, 50, 12, "purple", "purple-fill"],
        ["circle", 176, 50, 5, "purple", "purple"],
        ["circle", 42, 140, 4, "amber", "amber"],
        ["circle", 52, 146, 3, "amber", "amber"],
        ["circle", 48, 134, 3, "amber", "amber"],
        // Arrows: 血しょう→組織液↔細胞
        ["arrow", 342, 60, 342, 82, "blue"],
        ["arrow", 352, 114, 352, 136, "red"],
        ["arrow", 404, 136, 404, 114, "blue"],
        // Text
        ["text", 98, 50, "赤血球", "red", 13, "center"],
        ["text", 82, 82, "O₂を運ぶ", "text", 12, "center"],
        ["text", 228, 50, "白血球", "purple", 13, "center"],
        ["text", 212, 82, "細菌を食作用", "text", 12, "center"],
        ["text", 98, 140, "血小板", "amber", 13, "center"],
        ["text", 82, 172, "血液を凝固", "text", 12, "center"],
        ["text", 212, 140, "血しょう(液体)", "blue", 13, "center"],
        ["text", 212, 172, "養分・CO₂運搬", "text", 12, "center"],
        ["text", 377, 42, "毛細血管 (血液)", "text", 13, "center"],
        ["text", 377, 94, "組織液", "blue", 13, "center"],
        ["text", 378, 165, "体細胞", "green", 13, "center"],
        ["text", 308, 132, "O₂・養", "red", 12, "center"],
        ["text", 442, 132, "CO₂", "blue", 12, "center"]
      ]
    },

    // 14. 肝臓での尿素合成と腎臓による排出
    "bio-mid-excretion-kidney": {
      caption: "細胞で生じた有害なアンモニアは肝臓で無害な尿素に変えられ、腎臓で血液からこし出されて尿として排出される。",
      shapes: [
        // Fills: 細胞 → 肝臓 → 腎臓 → ぼうこう
        ["rect", 22, 46, 108, 76, "red", "red-fill"],
        ["rect", 172, 46, 126, 76, "amber", "amber-fill"],
        ["path", "M 358 46 Q 422 40 434 84 Q 422 128 358 122 Q 344 102 356 84 Q 344 66 358 46 Z", "blue", "blue-fill"],
        ["rect", 336, 162, 120, 34, "purple", "purple-fill"],
        ["rect", 22, 162, 240, 34, "green", "green-fill"],
        // Arrows
        ["arrow", 134, 84, 168, 84, "red"],
        ["arrow", 302, 84, 342, 84, "amber"],
        ["arrow", 396, 126, 396, 158, "blue"],
        // Text
        ["text", 240, 24, "不要物の無害化と排出経路", "text", 14, "center"],
        ["text", 76, 68, "全身の細胞", "text", 13, "center"],
        ["text", 76, 90, "有害な", "red", 12, "center"],
        ["text", 76, 106, "アンモニア", "red", 12, "center"],
        ["text", 235, 68, "肝臓", "amber", 14, "center"],
        ["text", 235, 92, "無害な尿素", "text", 12, "center"],
        ["text", 235, 108, "に変換", "text", 12, "center"],
        ["text", 392, 74, "腎臓", "blue", 14, "center"],
        ["text", 392, 96, "尿素・余分な", "text", 12, "center"],
        ["text", 392, 110, "水塩をろ過", "text", 12, "center"],
        ["text", 396, 179, "輸尿管→ぼうこう→尿", "purple", 12, "center"],
        ["text", 142, 179, "※CO₂は血液→肺から体外へ排出", "green", 12, "center"]
      ]
    },

    // 15. 意識的な反応と反射の神経経路
    "bio-mid-nervous-reflex": {
      caption: "手を引く脊髄反射では、脊髄を介する経路で筋肉へ信号が伝わる。",
      shapes: [
        // Fills: 大脳・皮膚・せきずい・筋肉
        ["path", "M 176 58 Q 176 22 240 22 Q 304 22 304 58 Z", "blue", "blue-fill"],
        ["rect", 24, 106, 86, 42, "amber", "amber-fill"],
        ["circle", 240, 127, 30, "purple", "purple-fill"],
        ["rect", 370, 106, 86, 42, "green", "green-fill"],
        // Paths: 意識的経路(青破線: せきずい↔大脳) & 反射経路(赤実線: 短絡)
        ["dash", 224, 98, 224, 62, "blue"],
        ["dash", 256, 62, 256, 98, "blue"],
        ["arrow", 114, 127, 206, 127, "red"],
        ["arrow", 274, 127, 366, 127, "red"],
        // Text
        ["text", 240, 42, "大脳 (意識の中枢)", "blue", 13, "center"],
        ["text", 67, 120, "感覚器官", "amber", 13, "center"],
        ["text", 67, 138, "(皮膚など)", "text", 12, "center"],
        ["text", 240, 127, "せきずい", "text", 13, "center"],
        ["text", 413, 120, "運動器官", "green", 13, "center"],
        ["text", 413, 138, "(筋肉)", "text", 12, "center"],
        ["text", 160, 112, "感覚神経", "red", 12, "center"],
        ["text", 320, 112, "運動神経", "red", 12, "center"],
        ["text", 164, 78, "意識的反応", "blue", 12, "center"],
        ["text", 324, 78, "大脳経由(遅)", "blue", 12, "center"],
        ["text", 240, 180, "反射 (赤実線): 大脳を通らずせきずいで折り返し極めて速い", "red", 12, "center"]
      ]
    },

    // 16. 骨格・関節と筋肉の拮抗運動
    "bio-mid-skeleton-muscle": {
      caption: "筋肉は「けん」で関節をまたぐ2本の骨に付着し、内側の筋肉が縮み外側の筋肉がゆるむ拮抗運動で腕を曲げる。",
      shapes: [
        // Fills: 上腕二頭筋(内側・縮む)・上腕三頭筋(外側・ゆるむ)・右解説パネル
        ["path", "M 134 56 Q 168 92 146 132 Q 126 98 134 56 Z", "red", "red-fill"],
        ["path", "M 92 56 Q 74 96 92 138 Q 104 96 92 56 Z", "blue", "blue-fill"],
        ["circle", 116, 152, 12, "amber", "amber-fill"],
        ["rect", 282, 34, 178, 154, "muted", "blue-fill"],
        // Lines: 上腕骨・前腕骨・けん
        ["line", 116, 36, 116, 140, "text"],
        ["line", 126, 148, 250, 116, "text"],
        ["line", 146, 130, 168, 136, "amber"],
        ["line", 94, 138, 108, 158, "amber"],
        ["arrow", 224, 104, 198, 72, "green"],
        // Text
        ["text", 136, 22, "腕を曲げるときの筋肉と骨", "text", 14, "center"],
        ["text", 184, 54, "内側の筋肉", "red", 12, "center"],
        ["text", 184, 70, "(縮む)", "red", 12, "center"],
        ["text", 52, 92, "外側", "blue", 12, "center"],
        ["text", 52, 108, "(ゆるむ)", "blue", 12, "center"],
        ["text", 116, 180, "関節", "amber", 12, "center"],
        ["text", 216, 144, "けん", "amber", 12, "center"],
        ["text", 371, 56, "骨格と筋肉の要点", "amber", 13, "center"],
        ["text", 371, 86, "・筋肉は対で拮抗運動", "text", 12, "center"],
        ["text", 371, 112, "・縮む力だけで骨を引く", "red", 12, "center"],
        ["text", 371, 138, "・けんが関節をまたぐ", "green", 12, "center"],
        ["text", 371, 164, "・伸ばすときは逆が縮む", "blue", 12, "center"]
      ]
    },

    // 17. 脊椎動物の5分類と陸上進出の進化
    "bio-mid-vertebrates-evolution": {
      caption: "脊椎動物は魚類→両生類→爬虫類→鳥類・哺乳類へと進化。殻のある卵とうろこで完全陸上化し、鳥・哺乳類で恒温性を獲得。",
      shapes: [
        // Fills: 5分類カード
        ["rect", 18, 48, 82, 102, "blue", "blue-fill"],
        ["rect", 108, 48, 82, 102, "blue", "blue-fill"],
        ["rect", 198, 48, 82, 102, "green", "green-fill"],
        ["rect", 288, 48, 82, 102, "amber", "amber-fill"],
        ["rect", 378, 48, 84, 102, "red", "red-fill"],
        // Guides: 陸上化ライン・変温/恒温ブラケット
        ["dash", 194, 44, 194, 154, "green"],
        ["line", 20, 166, 278, 166, "blue"],
        ["line", 290, 166, 460, 166, "red"],
        ["arrow", 24, 34, 456, 34, "amber"],
        // Text
        ["text", 88, 21, "水中生活", "blue", 12, "center"],
        ["text", 378, 21, "完全な陸上生活・進化", "amber", 12, "center"],
        ["text", 59, 62, "魚類", "blue", 14, "center"],
        ["text", 59, 86, "えら呼吸", "text", 12, "center"],
        ["text", 59, 106, "殻なし卵", "muted", 12, "center"],
        ["text", 59, 128, "うろこ", "muted", 12, "center"],
        ["text", 149, 62, "両生類", "blue", 14, "center"],
        ["text", 149, 86, "えら→肺", "text", 12, "center"],
        ["text", 149, 106, "殻なし卵", "muted", 12, "center"],
        ["text", 149, 128, "皮膚呼吸", "muted", 12, "center"],
        ["text", 239, 62, "爬虫類", "green", 14, "center"],
        ["text", 239, 86, "肺呼吸", "text", 12, "center"],
        ["text", 239, 106, "殻あり卵", "green", 12, "center"],
        ["text", 239, 128, "乾いた鱗", "muted", 12, "center"],
        ["text", 329, 62, "鳥類", "amber", 14, "center"],
        ["text", 329, 86, "肺呼吸", "text", 12, "center"],
        ["text", 329, 106, "殻あり卵", "amber", 12, "center"],
        ["text", 329, 128, "羽毛", "muted", 12, "center"],
        ["text", 420, 62, "哺乳類", "red", 14, "center"],
        ["text", 420, 86, "肺呼吸", "text", 12, "center"],
        ["text", 420, 106, "胎生", "red", 12, "center"],
        ["text", 420, 128, "体毛・乳", "muted", 12, "center"],
        ["text", 149, 184, "変温動物 (体温が周囲で変化)", "blue", 12, "center"],
        ["text", 375, 184, "恒温動物 (体温一定)", "red", 12, "center"]
      ]
    },

    // =========================================================================
    // 中3 生物 (8)
    // =========================================================================

    // 18. 体細胞分裂の過程と染色体数の維持
    "bio-mid-mitosis": {
      caption: "体細胞分裂では染色体が複製されたあと中央に並び、両端に分かれて同じ染色体数(2n)をもつ2つの細胞ができる。",
      shapes: [
        // Fills: 4段階の細胞
        ["circle", 64, 108, 36, "blue", "blue-fill"],
        ["circle", 64, 108, 18, "red", "red-fill"],
        ["circle", 178, 108, 36, "blue", "blue-fill"],
        ["circle", 292, 108, 36, "blue", "blue-fill"],
        ["circle", 386, 108, 28, "green", "green-fill"],
        ["circle", 438, 108, 28, "green", "green-fill"],
        // Guides: 紡錘糸(中期・後期)
        ["dash", 148, 108, 208, 108, "dim"],
        ["dash", 262, 108, 322, 108, "dim"],
        // Lines/Arrows: 染色体と進行矢印
        // 間期: 核内染色体
        ["line", 58, 100, 62, 116, "amber"],
        ["line", 68, 100, 72, 116, "green"],
        // 中期: 中央整列
        ["line", 174, 86, 182, 94, "amber"],
        ["line", 182, 86, 174, 94, "amber"],
        ["line", 174, 104, 182, 112, "green"],
        ["line", 182, 104, 174, 112, "green"],
        ["line", 174, 122, 182, 130, "red"],
        ["line", 182, 122, 174, 130, "red"],
        // 後期: 両極分離
        ["line", 272, 92, 278, 100, "amber"],
        ["line", 272, 110, 278, 118, "green"],
        ["line", 306, 92, 312, 100, "amber"],
        ["line", 306, 110, 312, 118, "green"],
        // 終期: 2細胞それぞれの染色体
        ["line", 380, 100, 384, 116, "amber"],
        ["line", 390, 100, 394, 116, "green"],
        ["line", 432, 100, 436, 116, "amber"],
        ["line", 442, 100, 446, 116, "green"],
        // 段階矢印
        ["arrow", 106, 108, 136, 108, "amber"],
        ["arrow", 220, 108, 250, 108, "amber"],
        ["arrow", 334, 108, 354, 108, "green"],
        // Text
        ["text", 240, 24, "体細胞分裂の過程 (染色体数は 2n のまま不変)", "text", 14, "center"],
        ["text", 64, 56, "① 複製", "blue", 12, "center"],
        ["text", 178, 56, "② 中央に並ぶ", "amber", 12, "center"],
        ["text", 292, 56, "③ 両極へ移動", "red", 12, "center"],
        ["text", 412, 56, "④ 2つの細胞", "green", 12, "center"],
        ["text", 64, 162, "2n → 倍増", "muted", 12, "center"],
        ["text", 178, 162, "中期", "muted", 12, "center"],
        ["text", 292, 162, "後期", "muted", 12, "center"],
        ["text", 412, 162, "各 2n 個", "green", 12, "center"],
        ["text", 240, 192, "根の先端付近(成長点)で盛んに起こり個体が成長する", "muted", 12, "center"]
      ]
    },

    // 19. 無性生殖と有性生殖・減数分裂と受精
    "bio-mid-reproduction": {
      caption: "無性生殖は親と同じ遺伝子をもつ子をつくる。有性生殖は減数分裂で染色体を半減(n)し、受精で2nに戻って多様性を生む。",
      shapes: [
        // Fills: 上(無性生殖)と下(有性生殖)
        ["rect", 24, 38, 88, 32, "green", "green-fill"],
        ["rect", 232, 38, 88, 32, "green", "green-fill"],
        ["rect", 24, 108, 76, 30, "blue", "blue-fill"],
        ["rect", 24, 156, 76, 30, "red", "red-fill"],
        ["circle", 204, 123, 21, "blue", "blue-fill"],
        ["circle", 204, 171, 21, "red", "red-fill"],
        ["circle", 312, 147, 27, "purple", "purple-fill"],
        ["rect", 386, 131, 76, 32, "purple", "purple-fill"],
        // Guides: 上下区切り
        ["dash", 20, 82, 460, 82, "dim"],
        // Arrows
        ["arrow", 116, 54, 228, 54, "green"],
        ["arrow", 104, 123, 179, 123, "blue"],
        ["arrow", 104, 171, 179, 171, "red"],
        ["arrow", 228, 127, 282, 141, "blue"],
        ["arrow", 228, 167, 282, 153, "red"],
        ["arrow", 344, 147, 382, 147, "purple"],
        // Text
        ["text", 122, 22, "無性生殖 (栄養生殖・分裂など)", "green", 13, "center"],
        ["text", 68, 54, "親 (2n)", "text", 13, "center"],
        ["text", 172, 40, "体細胞分裂のみ", "green", 12, "center"],
        ["text", 276, 54, "子 (2n)", "text", 13, "center"],
        ["text", 398, 54, "親と全く同じ遺伝子", "green", 12, "center"],
        ["text", 62, 95, "有性生殖", "purple", 13, "center"],
        ["text", 62, 123, "雄の親 2n", "text", 12, "center"],
        ["text", 62, 171, "雌の親 2n", "text", 12, "center"],
        ["text", 142, 147, "減数分裂", "amber", 12, "center"],
        ["text", 204, 123, "精子 n", "blue", 12, "center"],
        ["text", 204, 171, "卵 n", "red", 12, "center"],
        ["text", 264, 108, "受精", "purple", 12, "center"],
        ["text", 312, 147, "受精卵2n", "text", 12, "center"],
        ["text", 424, 147, "子 (2n)", "purple", 13, "center"],
        ["text", 344, 196, "両親の形質を受け継ぎ多様性が生じる", "muted", 12, "center"]
      ]
    },

    // 20. メンデルの優性の法則：P → F₁
    "bio-mid-mendel-dominance": {
      caption: "対立形質をもつ純系の親(RR×rr)を掛け合わせると、子(F₁)はすべてRrとなり顕性(優性)形質である丸のみが現れる。",
      shapes: [
        // Fills: 親(丸RR, しわrr), 生殖細胞, 子(F₁: すべて丸Rr)
        ["circle", 74, 68, 24, "amber", "amber-fill"],
        ["path", "M 184 46 Q 198 52 204 66 Q 196 80 186 90 Q 170 86 160 76 Q 162 56 184 46 Z", "blue", "blue-fill"],
        ["circle", 74, 134, 16, "amber", "amber-fill"],
        ["circle", 182, 134, 16, "blue", "blue-fill"],
        ["circle", 364, 100, 32, "amber", "amber-fill"],
        // Lines/Arrows
        ["line", 120, 60, 136, 76, "text"],
        ["line", 136, 60, 120, 76, "text"],
        ["arrow", 74, 96, 74, 114, "muted"],
        ["arrow", 182, 96, 182, 114, "muted"],
        ["arrow", 94, 134, 326, 106, "amber"],
        ["arrow", 202, 134, 326, 102, "blue"],
        // Text
        ["text", 128, 22, "親 (P: 純系どうし)", "text", 14, "center"],
        ["text", 74, 68, "丸 RR", "text", 13, "center"],
        ["text", 182, 68, "しわ rr", "text", 12, "center"],
        ["text", 74, 134, "R", "amber", 14, "center"],
        ["text", 182, 134, "r", "blue", 14, "center"],
        ["text", 128, 160, "生殖細胞 (減数分裂)", "muted", 12, "center"],
        ["text", 364, 28, "子 (F₁)", "amber", 15, "center"],
        ["text", 364, 100, "丸 Rr", "text", 15, "center"],
        ["text", 364, 152, "すべて丸い種子!", "amber", 13, "center"],
        ["text", 240, 192, "顕性(優性)の法則: F₁には顕性形質(R)のみが現れる", "green", 12, "center"]
      ]
    },

    // 21. 分離の法則とF₂の 3:1 パネット方陣
    "bio-mid-mendel-segregation": {
      caption: "F₁(Rr)の自家受粉では対の遺伝子Rとrが分離して生殖細胞に入り、F₂は丸:しわ＝3:1(遺伝子型1:2:1)に分離する。",
      shapes: [
        // Fills: 2x2 パネット方陣 (丸3マス=amber, しわ1マス=blue)
        ["rect", 72, 54, 72, 64, "amber", "amber-fill"],
        ["rect", 144, 54, 72, 64, "amber", "amber-fill"],
        ["rect", 72, 118, 72, 64, "amber", "amber-fill"],
        ["rect", 144, 118, 72, 64, "blue", "blue-fill"],
        ["rect", 242, 38, 218, 148, "muted", "blue-fill"],
        // Dots: 表現型 3:1 ビジュアル
        ["circle", 294, 136, 10, "amber", "amber"],
        ["circle", 322, 136, 10, "amber", "amber"],
        ["circle", 350, 136, 10, "amber", "amber"],
        ["circle", 408, 136, 10, "blue", "blue"],
        // Text
        ["text", 144, 24, "F₁ (Rr × Rr) のパネット方陣", "text", 13, "center"],
        ["text", 108, 42, "R", "amber", 14, "center"],
        ["text", 180, 42, "r", "blue", 14, "center"],
        ["text", 54, 86, "R", "amber", 14, "center"],
        ["text", 54, 150, "r", "blue", 14, "center"],
        ["text", 108, 80, "RR", "text", 14, "center"],
        ["text", 108, 100, "(丸)", "amber", 12, "center"],
        ["text", 180, 80, "Rr", "text", 14, "center"],
        ["text", 180, 100, "(丸)", "amber", 12, "center"],
        ["text", 108, 144, "Rr", "text", 14, "center"],
        ["text", 108, 164, "(丸)", "amber", 12, "center"],
        ["text", 180, 144, "rr", "text", 14, "center"],
        ["text", 180, 164, "(しわ)", "blue", 12, "center"],
        ["text", 351, 58, "孫 (F₂) の分離比", "amber", 14, "center"],
        ["text", 351, 86, "遺伝子型 RR:Rr:rr = 1:2:1", "text", 12, "center"],
        ["text", 351, 108, "表現型  丸 : しわ = 3 : 1", "green", 13, "center"],
        ["text", 379, 136, ":", "text", 14, "center"],
        ["text", 351, 168, "対の遺伝子が分かれる(分離の法則)", "muted", 12, "center"]
      ]
    },

    // 22. 食物連鎖と生態ピラミッド
    "bio-mid-food-chain": {
      caption: "エネルギー生産量のピラミッドでは上位栄養段階ほど値が小さくなる。個体数・現存量では逆転もある。",
      shapes: [
        // Fills: 4段生態ピラミッド(下から生産者→高次消費者) + 太陽
        ["path", "M 36 184 L 284 184 L 260 144 L 60 144 Z", "green", "green-fill"],
        ["path", "M 64 140 L 256 140 L 234 102 L 86 102 Z", "blue", "blue-fill"],
        ["path", "M 90 98 L 230 98 L 208 60 L 112 60 Z", "amber", "amber-fill"],
        ["path", "M 116 56 L 204 56 L 160 22 Z", "red", "red-fill"],
        ["circle", 364, 174, 16, "amber", "amber-fill"],
        // Arrows: エネルギー・有機物の流れ + 太陽→生産者
        ["arrow", 312, 174, 312, 34, "amber"],
        ["arrow", 344, 174, 286, 170, "green"],
        // Text
        ["text", 160, 44, "高次", "red", 12, "center"],
        ["text", 160, 80, "二次消費者 (肉食)", "amber", 12, "center"],
        ["text", 160, 122, "一次消費者 (草食)", "blue", 13, "center"],
        ["text", 160, 164, "生産者 (植物・藻類)", "green", 14, "center"],
        ["text", 392, 48, "上位ほど個体数", "red", 12, "center"],
        ["text", 392, 66, "・生物量が減少", "red", 12, "center"],
        ["text", 392, 106, "有機物と", "amber", 13, "center"],
        ["text", 392, 124, "エネルギー移動", "amber", 12, "center"],
        ["text", 422, 174, "光エネルギー", "amber", 12, "center"],
        ["text", 160, 198, "食べる ← 食べられる の関係(食物連鎖)", "muted", 12, "center"]
      ]
    },

    // 23. 分解者のはたらきと炭素の循環
    "bio-mid-decomposers-carbon": {
      caption: "炭素は光合成で生産者に取り込まれ消費者へ移り、呼吸や分解者(菌類・細菌類)の分解によって再び大気中のCO₂に戻る。",
      shapes: [
        // Fills: 4ノード (CO₂, 生産者, 消費者, 分解者)
        ["rect", 172, 20, 136, 34, "blue", "blue-fill"],
        ["rect", 34, 108, 126, 38, "green", "green-fill"],
        ["rect", 320, 108, 126, 38, "amber", "amber-fill"],
        ["rect", 166, 166, 148, 36, "purple", "purple-fill"],
        // Arrows: 炭素循環ループ
        ["arrow", 172, 42, 92, 104, "green"],
        ["arrow", 122, 104, 196, 56, "red"],
        ["arrow", 362, 104, 286, 56, "red"],
        ["arrow", 164, 127, 316, 127, "amber"],
        ["arrow", 118, 148, 174, 176, "purple"],
        ["arrow", 362, 148, 308, 176, "purple"],
        ["arrow", 240, 164, 240, 58, "purple"],
        // Text
        ["text", 240, 37, "大気中の CO₂", "blue", 14, "center"],
        ["text", 97, 127, "生産者 (植物)", "green", 13, "center"],
        ["text", 383, 127, "消費者 (動物)", "amber", 13, "center"],
        ["text", 240, 184, "分解者 (菌類・細菌)", "purple", 13, "center"],
        ["text", 92, 66, "光合成", "green", 12, "center"],
        ["text", 184, 86, "呼吸", "red", 12, "center"],
        ["text", 354, 72, "呼吸", "red", 12, "center"],
        ["text", 240, 114, "食物連鎖", "amber", 12, "center"],
        ["text", 276, 98, "分解・呼吸", "purple", 12, "center"],
        ["text", 112, 174, "遺骸・排出物", "muted", 12, "center"],
        ["text", 374, 174, "遺骸・排出物", "muted", 12, "center"]
      ]
    },

    // 24. 生態系のつり合いと個体数の振動回復
    "bio-mid-natural-balance": {
      caption: "草食動物が一時的に増えても、植物の減少と肉食動物の増加が起こり、やがて元の数量のつり合いへ戻る。",
      shapes: [
        // Fills: 4時点の生態ピラミッド横棒 (肉食=赤, 草食=黄, 植物=緑)
        // T1: つり合い
        ["rect", 46, 56, 36, 22, "red", "red-fill"],
        ["rect", 34, 86, 60, 22, "amber", "amber-fill"],
        ["rect", 22, 116, 84, 22, "green", "green-fill"],
        // T2: 草食が一時増
        ["rect", 160, 56, 36, 22, "red", "red-fill"],
        ["rect", 136, 86, 84, 22, "amber", "amber-fill"],
        ["rect", 136, 116, 84, 22, "green", "green-fill"],
        // T3: 肉食増・植物減
        ["rect", 264, 56, 56, 22, "red", "red-fill"],
        ["rect", 268, 86, 48, 22, "amber", "amber-fill"],
        ["rect", 262, 116, 60, 22, "green", "green-fill"],
        // T4: つり合い回復
        ["rect", 392, 56, 36, 22, "red", "red-fill"],
        ["rect", 380, 86, 60, 22, "amber", "amber-fill"],
        ["rect", 368, 116, 84, 22, "green", "green-fill"],
        // Arrows: 時間経過
        ["arrow", 110, 96, 130, 96, "muted"],
        ["arrow", 226, 96, 254, 96, "muted"],
        ["arrow", 332, 96, 362, 96, "muted"],
        // Text
        ["text", 240, 24, "生態系の数量のつり合いと回復", "text", 14, "center"],
        ["text", 64, 67, "肉", "red", 12, "center"],
        ["text", 64, 97, "草食", "amber", 12, "center"],
        ["text", 64, 127, "植物", "green", 12, "center"],
        ["text", 178, 97, "草食 増!", "amber", 12, "center"],
        ["text", 292, 67, "肉食 増", "red", 12, "center"],
        ["text", 292, 127, "植物 減", "green", 12, "center"],
        ["text", 410, 97, "回復", "text", 12, "center"],
        ["text", 64, 158, "① つり合い", "muted", 12, "center"],
        ["text", 178, 158, "② 一時増加", "amber", 12, "center"],
        ["text", 292, 158, "③ 餌減・捕食増", "red", 12, "center"],
        ["text", 410, 158, "④ 元に戻る", "green", 12, "center"],
        ["text", 240, 190, "食物連鎖の相互作用により個体数は一定範囲で保たれる", "muted", 12, "center"]
      ]
    },

    // 25. 相同器官と始祖鳥・進化の証拠
    "bio-mid-fossils-evolution": {
      caption: "ヒトの腕・クジラのひれ・コウモリの翼は相同器官であり共通祖先を示す。初期の鳥類系統に属する始祖鳥は歯や長い骨の尾、羽毛や翼を併せもつ。",
      shapes: [
        // Fills: 3種の相同器官枠 + 右側始祖鳥パネル
        ["rect", 22, 42, 74, 120, "muted", "blue-fill"],
        ["rect", 104, 42, 74, 120, "muted", "blue-fill"],
        ["rect", 186, 42, 74, 120, "muted", "blue-fill"],
        ["rect", 278, 42, 182, 148, "purple", "purple-fill"],
        // Lines: 共通骨格の色分け (上腕=amber, 前腕=blue, 指=green)
        // ヒトの腕
        ["line", 58, 62, 58, 94, "amber"],
        ["line", 54, 96, 54, 126, "blue"],
        ["line", 62, 96, 62, 126, "blue"],
        ["line", 50, 128, 44, 148, "green"],
        ["line", 58, 128, 58, 152, "green"],
        ["line", 66, 128, 72, 148, "green"],
        // クジラのひれ(短く幅広い)
        ["line", 140, 66, 140, 84, "amber"],
        ["line", 134, 86, 132, 106, "blue"],
        ["line", 146, 86, 148, 106, "blue"],
        ["line", 128, 108, 122, 144, "green"],
        ["line", 140, 108, 140, 152, "green"],
        ["line", 152, 108, 158, 142, "green"],
        // コウモリの翼(指が極めて長い)
        ["line", 214, 62, 224, 86, "amber"],
        ["line", 224, 88, 210, 114, "blue"],
        ["line", 210, 116, 200, 154, "green"],
        ["line", 210, 116, 226, 154, "green"],
        ["line", 210, 116, 248, 148, "green"],
        // 始祖鳥の進化矢印
        ["arrow", 336, 168, 366, 168, "amber"],
        ["arrow", 408, 168, 434, 168, "amber"],
        // Text
        ["text", 141, 24, "相同器官 (基本骨格が共通)", "green", 14, "center"],
        ["text", 59, 52, "ヒトの腕", "text", 12, "center"],
        ["text", 141, 52, "クジラひれ", "text", 12, "center"],
        ["text", 223, 52, "コウモリ翼", "text", 12, "center"],
        ["text", 141, 184, "形・働きは異なるが共通祖先由来", "amber", 12, "center"],
        ["text", 369, 24, "中間型化石: 始祖鳥", "purple", 14, "center"],
        ["text", 369, 66, "爬虫類の特徴", "green", 13, "center"],
        ["text", 369, 86, "歯・長い尾骨・翼のつめ", "text", 12, "center"],
        ["text", 369, 114, "鳥類の特徴", "amber", 13, "center"],
        ["text", 369, 134, "羽毛・翼をもつ", "text", 12, "center"],
        ["text", 308, 168, "爬虫類", "green", 12, "center"],
        ["text", 387, 168, "始祖鳥", "purple", 12, "center"],
        ["text", 448, 168, "鳥", "amber", 12, "center"]
      ]
    },

    // =========================================================================
    // 生物基礎 (18) — Part 1 (9)
    // =========================================================================

    // 26. 原核細胞と真核細胞の構造比較
    "bio-basic-cell-types": {
      caption: "原核細胞(細菌など)は核膜やミトコンドリアをもたず環状DNAが細胞質に露出。真核細胞は核膜と膜構造の小器官をもつ。",
      shapes: [
        // Fills: 原核細胞(左カプセル)と真核細胞(右)
        ["path", "M 54 74 L 166 74 Q 196 74 196 106 Q 196 138 166 138 L 54 138 Q 24 138 24 106 Q 24 74 54 74 Z", "amber", "amber-fill"],
        ["circle", 356, 108, 60, "blue", "blue-fill"],
        ["circle", 342, 100, 20, "red", "red-fill"],
        ["path", "M 378 86 Q 396 80 400 94 Q 394 108 378 102 Q 372 94 378 86 Z", "amber", "amber-fill"],
        ["path", "M 362 128 Q 384 122 392 136 Q 382 150 362 144 Q 354 136 362 128 Z", "green", "green-fill"],
        // Guides: 中央仕切り
        ["dash", 248, 18, 248, 202, "dim"],
        // Curves/Lines: 環状DNA・べん毛
        ["path", "M 76 106 Q 92 84 116 98 Q 142 86 146 108 Q 134 128 106 118 Q 82 128 76 106 Z", "red", "transparent"],
        ["path", "M 196 106 Q 214 92 224 108 Q 232 122 240 106", "amber", "transparent"],
        // Dots: リボソーム(両者に共通)
        ["circle", 54, 96, 3, "purple", "purple"],
        ["circle", 168, 118, 3, "purple", "purple"],
        ["circle", 316, 128, 3, "purple", "purple"],
        ["circle", 336, 146, 3, "purple", "purple"],
        // Text
        ["text", 120, 24, "原核細胞 (1〜10 μm)", "amber", 14, "center"],
        ["text", 356, 24, "真核細胞 (10〜100 μm)", "blue", 14, "center"],
        ["text", 110, 56, "大腸菌・シアノバクテリア", "muted", 12, "center"],
        ["text", 110, 156, "環状DNA(核膜なし)", "red", 12, "center"],
        ["text", 120, 178, "ミトコンドリア・葉緑体なし", "muted", 12, "center"],
        ["text", 120, 196, "リボソーム・細胞壁あり", "purple", 12, "center"],
        ["text", 342, 100, "核膜", "text", 12, "center"],
        ["text", 438, 72, "ミトコン", "amber", 12, "center"],
        ["text", 438, 148, "葉緑体", "green", 12, "center"],
        ["text", 356, 184, "核膜・膜構造の小器官あり", "blue", 12, "center"]
      ]
    },

    // 27. ATP の構造と ATP–ADP サイクル
    "bio-basic-atp-energy": {
      caption: "ATPは高エネルギーリン酸結合にエネルギーを蓄え、ADPとリン酸(Pi)への分解と再合成を繰り返して代謝を仲介する。",
      shapes: [
        // Fills: 上部ATP構造 (アデニン・リボース・リン酸3個) + 下部サイクル2ボックス
        ["rect", 34, 34, 86, 34, "blue", "blue-fill"],
        ["rect", 136, 34, 86, 34, "purple", "purple-fill"],
        ["circle", 268, 51, 17, "amber", "amber-fill"],
        ["circle", 332, 51, 17, "amber", "amber-fill"],
        ["circle", 396, 51, 17, "red", "red-fill"],
        ["rect", 46, 134, 96, 38, "amber", "amber-fill"],
        ["rect", 322, 134, 126, 38, "blue", "blue-fill"],
        // Lines/Curves: 結合線とATP-ADPサイクル矢印
        ["line", 120, 51, 136, 51, "text"],
        ["line", 222, 51, 250, 51, "text"],
        ["path", "M 286 51 Q 294 42 300 51 Q 306 60 314 51", "red", "transparent"],
        ["path", "M 350 51 Q 358 42 364 51 Q 370 60 378 51", "red", "transparent"],
        ["path", "M 146 138 Q 232 104 316 138", "red", "transparent"],
        ["arrow", 296, 130, 318, 138, "red"],
        ["path", "M 318 168 Q 232 202 148 168", "green", "transparent"],
        ["arrow", 168, 176, 146, 168, "green"],
        // Text
        ["text", 77, 51, "アデニン", "blue", 12, "center"],
        ["text", 179, 51, "リボース", "purple", 12, "center"],
        ["text", 268, 51, "P", "amber", 14, "center"],
        ["text", 332, 51, "P", "amber", 14, "center"],
        ["text", 396, 51, "P", "red", 14, "center"],
        ["text", 348, 84, "高エネルギーリン酸結合 (~)", "red", 12, "center"],
        ["text", 126, 84, "アデノシン", "muted", 12, "center"],
        ["text", 94, 153, "ATP (高)", "amber", 14, "center"],
        ["text", 385, 153, "ADP + リン酸", "blue", 13, "center"],
        ["text", 232, 114, "分解: エネルギー放出(活動)", "red", 12, "center"],
        ["text", 232, 194, "合成: 呼吸・光合成で吸収", "green", 12, "center"]
      ]
    },

    // 28. 同化と異化・エネルギー収支
    "bio-basic-metabolism-pathways": {
      caption: "単純な物質から複雑な物質を合成しエネルギーを吸収する反応が同化(光合成など)、分解しエネルギーを放出する反応が異化(呼吸など)。",
      shapes: [
        // Fills: 左(同化)と右(異化)の高低エネルギーボックス
        ["rect", 86, 42, 144, 38, "green", "green-fill"],
        ["rect", 86, 146, 144, 38, "blue", "blue-fill"],
        ["rect", 284, 42, 154, 38, "amber", "amber-fill"],
        ["rect", 284, 146, 154, 38, "blue", "blue-fill"],
        // Axes/Guides: 左エネルギー軸・中央仕切り
        ["arrow", 42, 186, 42, 34, "muted"],
        ["dash", 258, 22, 258, 198, "dim"],
        // Arrows: 同化(上向き)・異化(下向き)
        ["arrow", 158, 142, 158, 84, "green"],
        ["arrow", 361, 84, 361, 142, "red"],
        // Text
        ["text", 42, 22, "高E", "muted", 12, "center"],
        ["text", 42, 198, "低E", "muted", 12, "center"],
        ["text", 158, 24, "同化 (例: 光合成)", "green", 14, "center"],
        ["text", 361, 24, "異化 (例: 呼吸)", "red", 14, "center"],
        ["text", 158, 61, "複雑な有機物 (糖など)", "text", 12, "center"],
        ["text", 158, 165, "単純な物質 (CO₂・H₂O)", "text", 12, "center"],
        ["text", 206, 113, "エネルギー吸収", "green", 12, "center"],
        ["text", 361, 61, "複雑な有機物 (グルコース)", "text", 12, "center"],
        ["text", 361, 165, "単純な物質 (CO₂・H₂O)", "text", 12, "center"],
        ["text", 412, 113, "E放出(ATP)", "red", 12, "center"],
        ["text", 158, 198, "合成反応 (吸エルゴン)", "green", 12, "center"],
        ["text", 361, 198, "分解反応 (発エルゴン)", "red", 12, "center"]
      ]
    },

    // 29. 細胞内共生説：ミトコンドリアと葉緑体の起源
    "bio-basic-endosymbiosis": {
      caption: "好気性細菌が共生してミトコンドリアに、シアノバクテリアが共生して葉緑体になったとするのが細胞内共生説。",
      shapes: [
        // Fills: 3段階の進化
        ["circle", 78, 100, 42, "blue", "blue-fill"],
        ["circle", 72, 94, 14, "purple", "purple-fill"],
        ["circle", 126, 62, 12, "red", "red-fill"],
        ["circle", 232, 100, 44, "blue", "blue-fill"],
        ["circle", 220, 92, 14, "purple", "purple-fill"],
        ["circle", 252, 114, 11, "red", "red-fill"],
        ["circle", 286, 62, 12, "green", "green-fill"],
        ["circle", 398, 100, 46, "green", "blue-fill"],
        ["circle", 382, 92, 14, "purple", "purple-fill"],
        ["circle", 416, 116, 10, "red", "red-fill"],
        ["circle", 418, 84, 11, "green", "green-fill"],
        ["rect", 24, 168, 432, 30, "amber", "amber-fill"],
        // Arrows: 共生プロセス
        ["arrow", 122, 74, 108, 88, "red"],
        ["arrow", 136, 100, 182, 100, "amber"],
        ["arrow", 280, 74, 264, 88, "green"],
        ["arrow", 292, 100, 346, 100, "green"],
        // Text
        ["text", 240, 22, "細胞内共生説 (真核細胞の誕生)", "text", 14, "center"],
        ["text", 134, 42, "好気性細菌", "red", 12, "center"],
        ["text", 296, 42, "シアノバクテリア", "green", 12, "center"],
        ["text", 78, 154, "祖先型真核細胞", "blue", 12, "center"],
        ["text", 232, 154, "動物・菌類の祖先", "red", 12, "center"],
        ["text", 398, 154, "植物の祖先", "green", 12, "center"],
        ["text", 240, 183, "証拠: 二重膜構造・独自の環状DNA・独自に分裂増殖", "amber", 12, "center"]
      ]
    },

    // 30. 接眼・対物ミクロメーターの目盛り合わせと計測
    "bio-basic-microscope-micrometer": {
      caption: "対物ミクロメーター(1目盛り10 μm)と接眼ミクロメーターの重なりから接眼1目盛りの長さを算出する。",
      shapes: [
        // Fills: 下部計算式パネル
        ["rect", 34, 146, 412, 52, "green", "green-fill"],
        // Guides: 一致点(x=120 と x=280)の縦破線
        ["dash", 120, 44, 120, 134, "green"],
        ["dash", 280, 44, 280, 134, "green"],
        // Lines: 上＝接眼ミクロメーター(1目盛り=32px, 0..7)
        ["line", 88, 78, 376, 78, "blue"],
        ["line", 120, 58, 120, 78, "blue"],
        ["line", 152, 64, 152, 78, "blue"],
        ["line", 184, 64, 184, 78, "blue"],
        ["line", 216, 64, 216, 78, "blue"],
        ["line", 248, 64, 248, 78, "blue"],
        ["line", 280, 58, 280, 78, "blue"],
        ["line", 312, 64, 312, 78, "blue"],
        ["line", 344, 64, 344, 78, "blue"],
        // 下＝対物ミクロメーター(1目盛り=40px = 10μm, 0..6)
        ["line", 88, 100, 376, 100, "amber"],
        ["line", 120, 100, 120, 120, "amber"],
        ["line", 160, 100, 160, 114, "amber"],
        ["line", 200, 100, 200, 114, "amber"],
        ["line", 240, 100, 240, 114, "amber"],
        ["line", 280, 100, 280, 120, "amber"],
        ["line", 320, 100, 320, 114, "amber"],
        ["line", 360, 100, 360, 114, "amber"],
        // Dots: 一致点マーカー
        ["circle", 120, 89, 4, "green", "green"],
        ["circle", 280, 89, 4, "green", "green"],
        // Text
        ["text", 240, 22, "ミクロメーターの目盛り合わせ", "text", 14, "center"],
        ["text", 422, 68, "接眼(5目盛)", "blue", 12, "center"],
        ["text", 422, 112, "対物(4目盛)", "amber", 12, "center"],
        ["text", 120, 42, "一致①", "green", 12, "center"],
        ["text", 280, 42, "一致②", "green", 12, "center"],
        ["text", 200, 134, "対物 4目盛り = 40 μm", "amber", 12, "center"],
        ["text", 240, 162, "接眼1目盛り = (対物の目盛り数 × 10 μm) ÷ 接眼の目盛り数", "text", 12, "center"],
        ["text", 240, 184, "この例: (4 × 10 μm) ÷ 5 = 8.0 μm / 目盛り", "green", 13, "center"]
      ]
    },

    // 31. DNA 二重らせんと塩基の相補性・シャルガフの規則
    "bio-basic-dna-base-pairing": {
      caption: "DNAは2本のヌクレオチド鎖がA–T、G–Cの相補的塩基対で結合した二重らせん構造。A＝T、G＝C(シャルガフの規則)が成り立つ。",
      shapes: [
        // Fills: 塩基ブロック(左はしご)と右シャルガフ解説
        ["rect", 64, 46, 54, 24, "green", "green-fill"],
        ["rect", 142, 46, 54, 24, "red", "red-fill"],
        ["rect", 64, 82, 54, 24, "amber", "amber-fill"],
        ["rect", 142, 82, 54, 24, "blue", "blue-fill"],
        ["rect", 64, 118, 54, 24, "red", "red-fill"],
        ["rect", 142, 118, 54, 24, "green", "green-fill"],
        ["rect", 64, 154, 54, 24, "blue", "blue-fill"],
        ["rect", 142, 154, 54, 24, "amber", "amber-fill"],
        ["rect", 246, 36, 214, 152, "purple", "purple-fill"],
        // Lines: 糖-リン酸骨格と水素結合(2本/3本)
        ["line", 56, 36, 56, 188, "blue"],
        ["line", 204, 36, 204, 188, "purple"],
        ["dash", 118, 55, 142, 55, "muted"],
        ["dash", 118, 61, 142, 61, "muted"],
        ["dash", 118, 88, 142, 88, "muted"],
        ["dash", 118, 94, 142, 94, "muted"],
        ["dash", 118, 100, 142, 100, "muted"],
        ["dash", 118, 127, 142, 127, "muted"],
        ["dash", 118, 133, 142, 133, "muted"],
        ["dash", 118, 160, 142, 160, "muted"],
        ["dash", 118, 166, 142, 166, "muted"],
        ["dash", 118, 172, 142, 172, "muted"],
        // Text
        ["text", 130, 22, "DNAの相補的塩基対", "blue", 14, "center"],
        ["text", 91, 58, "A", "green", 14, "center"],
        ["text", 169, 58, "T", "red", 14, "center"],
        ["text", 91, 94, "G", "amber", 14, "center"],
        ["text", 169, 94, "C", "blue", 14, "center"],
        ["text", 91, 130, "T", "red", 14, "center"],
        ["text", 169, 130, "A", "green", 14, "center"],
        ["text", 91, 166, "C", "blue", 14, "center"],
        ["text", 169, 166, "G", "amber", 14, "center"],
        ["text", 130, 198, "糖(デオキシリボース)+リン酸骨格", "muted", 12, "center"],
        ["text", 353, 56, "シャルガフの規則", "purple", 14, "center"],
        ["text", 353, 86, "A = T  (水素結合 2本)", "green", 13, "center"],
        ["text", 353, 110, "G = C  (水素結合 3本)", "amber", 13, "center"],
        ["text", 353, 138, "(A + G) / (T + C) = 1", "text", 13, "center"],
        ["text", 353, 166, "(A + T)/(G + C)は種で固有", "muted", 12, "center"]
      ]
    },

    // 32. 細胞周期と細胞1個あたりの DNA 量の変化
    "bio-basic-cell-cycle-dna": {
      caption: "細胞周期はG₁期→S期(DNA複製で2倍)→G₂期→M期(分裂で半減)を繰り返す。間期(G₁+S+G₂)が大半を占める。",
      shapes: [
        // Fills: 各期の帯域
        ["rect", 60, 44, 84, 134, "transparent", "blue-fill"],
        ["rect", 144, 44, 96, 134, "transparent", "amber-fill"],
        ["rect", 240, 44, 64, 134, "transparent", "purple-fill"],
        ["rect", 304, 44, 52, 134, "transparent", "red-fill"],
        ["rect", 356, 44, 82, 134, "transparent", "blue-fill"],
        // Axes/Guides
        ["arrow", 60, 178, 452, 178, "muted"],
        ["arrow", 60, 178, 60, 24, "muted"],
        ["dash", 60, 68, 444, 68, "dim"],
        ["dash", 60, 128, 444, 128, "dim"],
        ["dash", 144, 44, 144, 178, "dim"],
        ["dash", 240, 44, 240, 178, "dim"],
        ["dash", 304, 44, 304, 178, "dim"],
        ["dash", 356, 44, 356, 178, "dim"],
        // Curve: DNA量推移 (2 → 4 → 4 → 2)
        ["path", "M 60 128 L 144 128 L 240 68 L 356 68 L 356 128 L 438 128", "green", "transparent"],
        // Dots: 折れ点
        ["circle", 144, 128, 4, "amber", "amber"],
        ["circle", 240, 68, 4, "amber", "amber"],
        ["circle", 356, 68, 4, "red", "red"],
        ["circle", 356, 128, 4, "red", "red"],
        // Text
        ["text", 42, 24, "DNA量", "text", 12, "center"],
        ["text", 44, 68, "4", "amber", 13, "right"],
        ["text", 44, 128, "2", "blue", 13, "right"],
        ["text", 102, 34, "G₁期", "blue", 13, "center"],
        ["text", 192, 34, "S期(複製)", "amber", 13, "center"],
        ["text", 272, 34, "G₂期", "purple", 13, "center"],
        ["text", 330, 34, "M期", "red", 13, "center"],
        ["text", 398, 34, "G₁期", "blue", 13, "center"],
        ["text", 192, 114, "DNA倍増", "amber", 12, "center"],
        ["text", 404, 98, "分裂で半減", "red", 12, "center"],
        ["text", 252, 196, "時間 (間期 = G₁ + S + G₂ が大半)", "muted", 12, "center"]
      ]
    },

    // 33. セントラルドグマ：複製・転写・翻訳
    "bio-basic-central-dogma": {
      caption: "遺伝情報はDNAからmRNAへ転写(核内)され、リボソームで3塩基(コドン)ごとにアミノ酸へ翻訳されてタンパク質になる。",
      shapes: [
        // Fills: DNA, mRNA, タンパク質 の3ボックス
        ["rect", 24, 80, 108, 62, "blue", "blue-fill"],
        ["rect", 186, 80, 108, 62, "green", "green-fill"],
        ["rect", 348, 80, 110, 62, "amber", "amber-fill"],
        ["rect", 24, 166, 434, 30, "muted", "purple-fill"],
        // Curves/Arrows: 複製ループ・転写・翻訳
        ["path", "M 54 78 Q 54 36 78 36 Q 102 36 102 74", "blue", "transparent"],
        ["arrow", 102, 64, 102, 78, "blue"],
        ["arrow", 136, 111, 182, 111, "green"],
        ["arrow", 298, 111, 344, 111, "amber"],
        // Text
        ["text", 78, 22, "複製 (DNA合成)", "blue", 12, "center"],
        ["text", 78, 102, "DNA", "blue", 15, "center"],
        ["text", 78, 124, "A・T・G・C", "text", 12, "center"],
        ["text", 159, 94, "転写", "green", 13, "center"],
        ["text", 159, 130, "(核内)", "muted", 12, "center"],
        ["text", 240, 102, "mRNA", "green", 15, "center"],
        ["text", 240, 124, "A・U・G・C", "text", 12, "center"],
        ["text", 321, 94, "翻訳", "amber", 13, "center"],
        ["text", 321, 130, "(リボソーム)", "muted", 12, "center"],
        ["text", 403, 102, "タンパク質", "amber", 14, "center"],
        ["text", 403, 124, "アミノ酸配列", "text", 12, "center"],
        ["text", 241, 181, "3塩基(コドン) = 1アミノ酸を指定 (セントラルドグマ)", "text", 12, "center"]
      ]
    },

    // 34. ゲノム・染色体・DNA・遺伝子の階層とヒトゲノム
    "bio-basic-genome-gene-count": {
      caption: "ゲノムは生命維持に必要な1セットの遺伝情報。ヒトの1ゲノムは約30億塩基対だが、タンパク質を指定する遺伝子は約2万個(約1.5%)。",
      shapes: [
        // Fills: DNAバー(全体 vs 遺伝子領域)と右ヒトゲノム比較パネル
        ["rect", 24, 62, 232, 34, "blue", "blue-fill"],
        ["rect", 46, 62, 28, 34, "green", "green-fill"],
        ["rect", 118, 62, 22, 34, "amber", "amber-fill"],
        ["rect", 196, 62, 26, 34, "red", "red-fill"],
        ["rect", 282, 36, 178, 152, "purple", "purple-fill"],
        // Guides: 領域引出線
        ["arrow", 60, 118, 60, 98, "green"],
        ["arrow", 166, 118, 166, 98, "muted"],
        ["line", 24, 156, 256, 156, "blue"],
        // Text
        ["text", 140, 24, "DNA全体における遺伝子の割合", "blue", 13, "center"],
        ["text", 140, 48, "1本のDNA (染色体)", "muted", 12, "center"],
        ["text", 60, 132, "遺伝子", "green", 12, "center"],
        ["text", 60, 146, "(約1.5%)", "green", 12, "center"],
        ["text", 174, 132, "非コード領域", "muted", 12, "center"],
        ["text", 174, 146, "(約98.5%)", "muted", 12, "center"],
        ["text", 140, 178, "ゲノム ⊃ 染色体・DNA ⊃ 遺伝子", "text", 12, "center"],
        ["text", 371, 56, "ヒトのゲノム構成", "purple", 14, "center"],
        ["text", 371, 86, "1ゲノム (n = 23本)", "blue", 13, "center"],
        ["text", 371, 108, "約30億塩基対 / 約2万遺伝子", "text", 12, "center"],
        ["text", 371, 140, "体細胞 (2n = 46本)", "amber", 13, "center"],
        ["text", 371, 164, "2ゲノム (父・母から各1組)", "text", 12, "center"]
      ]
    },

    // =========================================================================
    // 生物基礎 (18) — Part 2 (9)
    // =========================================================================

    // 35. 同じゲノムと分化細胞での選択的遺伝子発現
    "bio-basic-tissue-gene-expression": {
      caption: "多細胞生物の体細胞はすべて同一のゲノムをもつが、分化先ごとに必要な遺伝子だけを選択的に発現することで形態と働きが異なる。",
      shapes: [
        // Fills: 受精卵ゲノム(上) + 3種の分化細胞(下)
        ["rect", 156, 22, 168, 34, "muted", "blue-fill"],
        ["rect", 168, 30, 40, 18, "red", "red-fill"],
        ["rect", 220, 30, 40, 18, "green", "green-fill"],
        ["rect", 272, 30, 40, 18, "blue", "blue-fill"],
        // 左: 赤血球のもと(AのみON)
        ["rect", 22, 102, 134, 72, "red", "red-fill"],
        ["rect", 34, 114, 32, 18, "red", "red"],
        ["rect", 73, 114, 32, 18, "dim", "transparent"],
        ["rect", 112, 114, 32, 18, "dim", "transparent"],
        // 中: すい臓β細胞(BのみON)
        ["rect", 173, 102, 134, 72, "green", "green-fill"],
        ["rect", 185, 114, 32, 18, "dim", "transparent"],
        ["rect", 224, 114, 32, 18, "green", "green"],
        ["rect", 263, 114, 32, 18, "dim", "transparent"],
        // 右: 骨格筋細胞(CのみON)
        ["rect", 324, 102, 134, 72, "blue", "blue-fill"],
        ["rect", 336, 114, 32, 18, "dim", "transparent"],
        ["rect", 375, 114, 32, 18, "dim", "transparent"],
        ["rect", 414, 114, 32, 18, "blue", "blue"],
        // Arrows: 分化
        ["arrow", 196, 58, 96, 98, "red"],
        ["arrow", 240, 58, 240, 98, "green"],
        ["arrow", 284, 58, 384, 98, "blue"],
        // Text
        ["text", 84, 38, "受精卵のDNA", "text", 13, "center"],
        ["text", 188, 39, "A", "text", 12, "center"],
        ["text", 240, 39, "B", "text", 12, "center"],
        ["text", 292, 39, "C", "text", 12, "center"],
        ["text", 396, 38, "全細胞で同一", "amber", 12, "center"],
        ["text", 89, 146, "赤血球 (AのみON)", "red", 12, "center"],
        ["text", 89, 162, "ヘモグロビン合成", "text", 12, "center"],
        ["text", 240, 146, "すい臓β (BのみON)", "green", 12, "center"],
        ["text", 240, 162, "インスリン合成", "text", 12, "center"],
        ["text", 391, 146, "筋細胞 (CのみON)", "blue", 12, "center"],
        ["text", 391, 162, "ミオシン等合成", "text", 12, "center"],
        ["text", 240, 194, "選択的遺伝子発現により組織・器官が分化する", "amber", 12, "center"]
      ]
    },

    // 36. 酸素解離曲線と肺胞・組織での酸素運搬
    "bio-basic-oxygen-dissociation": {
      caption: "酸素解離曲線は酸素分圧とHb酸素飽和度の関係を表す。二酸化炭素分圧の上昇などで曲線が右へずれると、同じ酸素分圧で結合する酸素が少なくなる。",
      shapes: [
        // Fills: 放出O₂領域ハイライト
        ["rect", 376, 36, 16, 86, "transparent", "amber-fill"],
        // Axes/Guides
        ["arrow", 60, 174, 446, 174, "muted"],
        ["arrow", 60, 174, 60, 22, "muted"],
        ["dash", 60, 36, 384, 36, "dim"],
        ["dash", 60, 122, 384, 122, "dim"],
        ["dash", 168, 122, 168, 174, "blue"],
        ["dash", 384, 36, 384, 174, "red"],
        // Curves: 肺胞(CO₂低:赤)と組織(CO₂高:青)のS字型曲線
        ["path", "M 60 174 C 102 170 116 86 168 62 C 220 38 302 36 426 32", "red", "transparent"],
        ["path", "M 60 174 C 118 172 142 146 168 122 C 216 74 294 46 426 38", "blue", "transparent"],
        // Arrows: 右シフト矢印と解離量矢印
        ["arrow", 196, 62, 232, 74, "purple"],
        ["arrow", 384, 40, 384, 118, "amber"],
        // Dots: 肺胞(O₂=100, 95%) と 組織(O₂=30, 35%)
        ["circle", 384, 36, 5, "red", "red"],
        ["circle", 168, 122, 5, "blue", "blue"],
        // Text
        ["text", 42, 22, "HbO₂%", "text", 12, "center"],
        ["text", 52, 36, "95", "red", 12, "right"],
        ["text", 52, 122, "35", "blue", 12, "right"],
        ["text", 168, 188, "30 (組織)", "blue", 12, "center"],
        ["text", 384, 188, "100 (肺胞)", "red", 12, "center"],
        ["text", 280, 198, "酸素濃度 (mmHg)", "muted", 12, "center"],
        ["text", 136, 46, "CO₂低 (肺)", "red", 12, "center"],
        ["text", 296, 76, "CO₂高で右シフト", "purple", 12, "center"],
        ["text", 428, 78, "解離約60%", "amber", 12, "center"]
      ]
    },

    // 37. ネフロンのろ過・再吸収と濃縮率
    "bio-basic-kidney-reabsorption": {
      caption: "糸球体からボーマンのうへろ過された原尿のうち、細尿管でグルコースは100%、水や塩類は約99%が毛細血管へ再吸収される。",
      shapes: [
        // Fills: 糸球体・ボーマンのう・細尿管・集合管・下式ボックス
        ["circle", 74, 84, 24, "red", "red-fill"],
        ["path", "M 106 50 Q 52 46 42 84 Q 52 122 106 118", "amber", "transparent"],
        ["rect", 132, 66, 228, 36, "blue", "blue-fill"],
        ["rect", 132, 126, 228, 22, "red", "red-fill"],
        ["rect", 374, 48, 84, 100, "purple", "purple-fill"],
        ["rect", 24, 168, 434, 30, "green", "green-fill"],
        // Arrows: ろ過・再吸収・尿排出
        ["arrow", 102, 84, 128, 84, "amber"],
        ["arrow", 174, 104, 174, 124, "green"],
        ["arrow", 246, 104, 246, 124, "green"],
        ["arrow", 318, 104, 318, 124, "green"],
        ["arrow", 360, 84, 372, 84, "purple"],
        // Text
        ["text", 74, 26, "糸球体・ボーマンのう", "amber", 12, "center"],
        ["text", 74, 84, "糸球体", "text", 12, "center"],
        ["text", 74, 136, "ろ過→原尿", "amber", 12, "center"],
        ["text", 246, 52, "細尿管 (再吸収の場)", "blue", 13, "center"],
        ["text", 246, 84, "原尿 → (グルコース100%・水99%再吸収)", "text", 12, "center"],
        ["text", 246, 137, "毛細血管 (再吸収した物質を回収)", "red", 12, "center"],
        ["text", 416, 74, "集合管", "purple", 13, "center"],
        ["text", 416, 98, "尿の生成", "text", 12, "center"],
        ["text", 416, 122, "約1%排出", "muted", 12, "center"],
        ["text", 241, 183, "濃縮率 = 尿中濃度 ÷ 血しょう中濃度 (イヌリンは再吸収0%)", "green", 12, "center"]
      ]
    },

    // 38. 血糖濃度調節：インスリンと血糖上昇ホルモン
    "bio-basic-blood-sugar-hormone": {
      caption: "高血糖時はすい臓B細胞のインスリンが血糖を下げ、低血糖時はグルカゴン・アドレナリン・糖質コルチコイドが血糖を上げる。",
      shapes: [
        // Fills: 高血糖(上)・正常基準帯(中)・低血糖(下)
        ["rect", 24, 24, 126, 46, "blue", "blue-fill"],
        ["rect", 204, 24, 254, 46, "blue", "blue-fill"],
        ["rect", 134, 92, 212, 36, "green", "green-fill"],
        ["rect", 24, 150, 126, 46, "red", "red-fill"],
        ["rect", 204, 150, 254, 46, "red", "red-fill"],
        // Arrows: フィードバックループ
        ["arrow", 154, 47, 200, 47, "blue"],
        ["arrow", 330, 72, 290, 90, "blue"],
        ["arrow", 190, 90, 114, 72, "amber"],
        ["arrow", 154, 173, 200, 173, "red"],
        ["arrow", 330, 148, 290, 130, "red"],
        ["arrow", 190, 130, 114, 148, "amber"],
        // Text
        ["text", 87, 40, "食後・高血糖", "blue", 13, "center"],
        ["text", 87, 58, "副交感神経", "muted", 12, "center"],
        ["text", 331, 40, "インスリン (すい臓B細胞)", "blue", 13, "center"],
        ["text", 331, 58, "グリコーゲン合成・消費促進", "text", 12, "center"],
        ["text", 240, 110, "正常血糖値  約 0.1%", "green", 14, "center"],
        ["text", 87, 166, "空腹・低血糖", "red", 13, "center"],
        ["text", 87, 184, "交感神経・下垂体", "muted", 12, "center"],
        ["text", 331, 166, "グルカゴン・アドレナリン等", "red", 13, "center"],
        ["text", 331, 184, "グリコーゲン分解・糖新生", "text", 12, "center"]
      ]
    },

    // 39. 自然免疫・適応免疫と一次応答・二次応答
    "bio-basic-immunity-response": {
      caption: "自然免疫(食作用)に続き適応免疫(抗体・キラーT)が働く。記憶細胞により2回目の侵入では迅速かつ大量に抗体を産生(二次応答)。",
      shapes: [
        // Fills: 左側(自然免疫・適応免疫)
        ["rect", 20, 38, 196, 68, "green", "green-fill"],
        ["rect", 20, 122, 196, 74, "blue", "blue-fill"],
        // Axes/Guides: 右側抗体量グラフ
        ["arrow", 244, 176, 456, 176, "muted"],
        ["arrow", 244, 176, 244, 30, "muted"],
        ["dash", 268, 176, 268, 142, "blue"],
        ["dash", 356, 176, 356, 42, "red"],
        // Curves: 一次応答(青・小さく遅い) → 二次応答(赤・速く巨大)
        ["path", "M 244 176 L 278 176 Q 304 128 324 148 Q 340 166 356 168", "blue", "transparent"],
        ["path", "M 356 168 Q 374 40 392 46 Q 416 58 448 84", "red", "transparent"],
        // Dots: ピーク
        ["circle", 306, 138, 4, "blue", "blue"],
        ["circle", 386, 46, 4, "red", "red"],
        // Text
        ["text", 118, 22, "免疫の2段階防御", "text", 13, "center"],
        ["text", 118, 56, "自然免疫 (非特異的)", "green", 13, "center"],
        ["text", 118, 76, "皮膚・粘膜 → 食細胞", "text", 12, "center"],
        ["text", 118, 94, "(マクロファージ・好中球)", "muted", 12, "center"],
        ["text", 118, 140, "適応免疫 (特異的)", "blue", 13, "center"],
        ["text", 118, 160, "体液性: B細胞→抗体", "text", 12, "center"],
        ["text", 118, 178, "細胞性: キラーT細胞", "text", 12, "center"],
        ["text", 244, 20, "抗体量", "text", 12, "center"],
        ["text", 308, 122, "一次応答", "blue", 12, "center"],
        ["text", 422, 34, "二次応答", "red", 13, "center"],
        ["text", 418, 126, "記憶細胞で", "amber", 12, "center"],
        ["text", 418, 142, "迅速・大量", "amber", 12, "center"],
        ["text", 274, 192, "1回目", "blue", 12, "center"],
        ["text", 362, 192, "2回目侵入", "red", 12, "center"]
      ]
    },

    // 40. 光合成曲線：陽生植物 vs 陰生植物・光補償点・光飽和点
    "bio-basic-light-compensation": {
      caption: "陰生植物は呼吸速度が小さく光補償点・光飽和点ともに低い。陽生植物は強い光で高い光合成速度を示す。",
      shapes: [
        // Axes/Guides: CO₂吸収=0 の水平軸(y=138)と縦軸(x=60)
        ["arrow", 60, 138, 452, 138, "muted"],
        ["arrow", 60, 196, 60, 22, "muted"],
        ["dash", 60, 42, 336, 42, "amber"],
        ["dash", 336, 42, 336, 138, "amber"],
        ["dash", 60, 92, 224, 92, "green"],
        ["dash", 224, 92, 224, 138, "green"],
        // Curves: 陽生植物(amber) & 陰生植物(green)
        ["path", "M 60 184 Q 168 128 240 66 Q 288 42 336 42 L 434 42", "amber", "transparent"],
        ["path", "M 60 162 Q 114 134 166 102 Q 198 92 224 92 L 434 92", "green", "transparent"],
        // Dots: 光補償点2つ & 光飽和点2つ
        ["circle", 112, 138, 4, "green", "green"],
        ["circle", 162, 138, 4, "amber", "amber"],
        ["circle", 224, 92, 4, "green", "green"],
        ["circle", 336, 42, 4, "amber", "amber"],
        // Text
        ["text", 40, 22, "CO₂", "text", 12, "center"],
        ["text", 38, 66, "吸収+", "green", 12, "center"],
        ["text", 38, 174, "放出−", "red", 12, "center"],
        ["text", 434, 154, "光の強さ", "muted", 12, "center"],
        ["text", 392, 30, "陽生植物 (高飽和点)", "amber", 12, "center"],
        ["text", 392, 80, "陰生植物 (低飽和点)", "green", 12, "center"],
        ["text", 112, 158, "陰補償点", "green", 12, "center"],
        ["text", 184, 158, "陽補償点", "amber", 12, "center"],
        ["text", 268, 124, "陰飽和点", "green", 12, "center"],
        ["text", 374, 124, "陽飽和点", "amber", 12, "center"],
        ["text", 254, 194, "真の光合成速度 = 見かけの光合成速度 + 呼吸速度", "text", 12, "center"]
      ]
    },

    // 41. 一次遷移の段階：裸地 → 草原 → 陽樹林 → 陰樹林
    "bio-basic-succession": {
      caption: "一次遷移は裸地→荒原・草原→低木林→陽樹林→陰樹林(極相)と進む。土壌が厚くなり林床が暗くなることで陰樹が優占する。",
      shapes: [
        // Fills: 土壌の厚みの増加(左薄→右厚) + 植生シルエット
        ["path", "M 22 152 L 458 152 L 458 176 L 22 158 Z", "amber", "amber-fill"],
        // 裸地の岩
        ["path", "M 32 152 L 44 134 L 64 138 L 74 152 Z", "muted", "blue-fill"],
        // 低木
        ["circle", 206, 122, 18, "green", "green-fill"],
        ["circle", 224, 128, 14, "green", "green-fill"],
        // 陽樹林(アカマツ・コナラ等: 明るく背が高い)
        ["circle", 296, 86, 26, "amber", "amber-fill"],
        ["circle", 322, 96, 20, "amber", "amber-fill"],
        // 陰樹林(シイ・カシ等: 密な樹冠で林床が暗い)
        ["circle", 394, 78, 30, "green", "green-fill"],
        ["circle", 426, 82, 28, "green", "green-fill"],
        ["circle", 410, 96, 26, "green", "green-fill"],
        // Lines: 草原の草・木の幹・遷移矢印
        ["line", 112, 152, 108, 128, "green"],
        ["line", 124, 152, 124, 122, "green"],
        ["line", 136, 152, 140, 128, "green"],
        ["line", 206, 140, 206, 152, "amber"],
        ["line", 296, 112, 296, 152, "amber"],
        ["line", 322, 116, 322, 152, "amber"],
        ["line", 396, 108, 396, 152, "amber"],
        ["line", 424, 108, 424, 152, "amber"],
        ["arrow", 26, 36, 452, 36, "green"],
        // Text
        ["text", 240, 20, "一次遷移の進行 (時間経過・土壌の富栄養化)", "text", 13, "center"],
        ["text", 52, 118, "裸地", "muted", 12, "center"],
        ["text", 124, 108, "草原", "green", 12, "center"],
        ["text", 214, 92, "低木林", "green", 12, "center"],
        ["text", 308, 52, "陽樹林", "amber", 13, "center"],
        ["text", 412, 52, "陰樹林(極相)", "green", 13, "center"],
        ["text", 240, 192, "陽樹林の林床は暗い → 陰樹の芽生えが成長し極相へ", "amber", 12, "center"]
      ]
    },

    // 42. 世界のバイオームと年平均気温・年降水量の分布
    "bio-basic-biome-climate": {
      caption: "バイオームは主に年平均気温と年降水量で決まる。高温多雨で熱帯多雨林、温暖湿潤で照葉樹林・夏緑樹林、乾燥で草原・砂漠になる。",
      shapes: [
        // Fills: 気候帯ごとのバイオーム領域
        ["rect", 68, 154, 130, 26, "blue", "blue-fill"],
        ["rect", 68, 122, 186, 32, "purple", "purple-fill"],
        ["rect", 68, 34, 86, 88, "red", "red-fill"],
        ["rect", 154, 34, 110, 88, "amber", "amber-fill"],
        ["rect", 264, 78, 184, 58, "green", "green-fill"],
        ["rect", 264, 30, 184, 48, "green", "green-fill"],
        // Axes
        ["arrow", 68, 180, 456, 180, "muted"],
        ["arrow", 68, 180, 68, 20, "muted"],
        // Text
        ["text", 44, 22, "気温℃", "text", 12, "center"],
        ["text", 58, 44, "25", "red", 12, "right"],
        ["text", 58, 106, "10", "amber", 12, "right"],
        ["text", 58, 166, "-5", "blue", 12, "right"],
        ["text", 133, 167, "ツンドラ", "blue", 12, "center"],
        ["text", 161, 138, "針葉樹林 (タイガ)", "purple", 12, "center"],
        ["text", 111, 78, "砂漠", "red", 13, "center"],
        ["text", 209, 68, "サバンナ", "amber", 12, "center"],
        ["text", 209, 92, "ステップ", "amber", 12, "center"],
        ["text", 356, 54, "熱帯多雨林 (高温多雨)", "green", 13, "center"],
        ["text", 356, 98, "照葉樹林 (西日本)", "green", 12, "center"],
        ["text", 356, 118, "夏緑樹林 (東日本)", "text", 12, "center"],
        ["text", 262, 196, "年降水量 (mm)  少ない ←  → 多い", "muted", 12, "center"]
      ]
    },

    // 43. 窒素循環：窒素固定・硝化・窒素同化・脱窒
    "bio-basic-nitrogen-carbon-cycle": {
      caption: "大気中のN₂は根粒菌などの窒素固定でNH₄⁺となり、硝化菌でNO₃⁻に酸化されて植物に窒素同化される。脱窒菌でN₂に戻る。",
      shapes: [
        // Fills: 4つの窒素形態ノード
        ["rect", 174, 20, 132, 34, "blue", "blue-fill"],
        ["rect", 24, 96, 132, 38, "green", "green-fill"],
        ["rect", 174, 166, 132, 34, "amber", "amber-fill"],
        ["rect", 324, 96, 134, 38, "purple", "purple-fill"],
        // Arrows: 循環の矢印
        ["arrow", 174, 42, 92, 92, "green"],
        ["arrow", 92, 136, 174, 176, "amber"],
        ["arrow", 160, 115, 320, 115, "green"],
        ["arrow", 306, 172, 376, 138, "amber"],
        ["arrow", 386, 94, 308, 42, "red"],
        ["arrow", 324, 102, 160, 102, "purple"],
        // Text
        ["text", 240, 37, "大気中の N₂", "blue", 14, "center"],
        ["text", 90, 115, "NH₄⁺", "green", 14, "center"],
        ["text", 240, 183, "NO₃⁻ (硝酸)", "amber", 13, "center"],
        ["text", 391, 115, "植物・動物(有機N)", "purple", 12, "center"],
        ["text", 88, 60, "窒素固定(根粒菌)", "green", 12, "center"],
        ["text", 92, 166, "硝化(硝化菌)", "amber", 12, "center"],
        ["text", 240, 88, "分解(遺骸→NH₄⁺)", "purple", 12, "center"],
        ["text", 240, 132, "窒素同化 (アミノ酸合成)", "green", 12, "center"],
        ["text", 394, 62, "脱窒(脱窒菌)", "red", 12, "center"],
        ["text", 392, 168, "吸収・同化", "amber", 12, "center"]
      ]
    },

    // =========================================================================
    // 生物 (25) — Part 1 (8)
    // =========================================================================

    // 44. ミカエリス・メンテン式と酵素の競争的・非競争的阻害
    "bio-enzyme-kinetics": {
      caption: "競争的阻害は基質を増やせばVmaxに達するがKmが増大。非競争的阻害は活性部位以外に結合しVmax自体が低下する。",
      shapes: [
        // Axes/Guides
        ["arrow", 58, 178, 446, 178, "muted"],
        ["arrow", 58, 178, 58, 22, "muted"],
        ["dash", 58, 44, 434, 44, "green"],
        ["dash", 58, 111, 214, 111, "dim"],
        ["dash", 124, 111, 124, 178, "green"],
        ["dash", 214, 111, 214, 178, "amber"],
        ["dash", 58, 102, 434, 102, "red"],
        // Curves: 阻害なし(green)・競争的阻害(amber)・非競争的阻害(red)
        ["path", "M 58 178 Q 92 84 166 58 Q 260 46 434 45", "green", "transparent"],
        ["path", "M 58 178 Q 146 116 250 72 Q 338 52 434 48", "amber", "transparent"],
        ["path", "M 58 178 Q 102 122 184 108 Q 280 103 434 102", "red", "transparent"],
        // Dots: Km と Km'
        ["circle", 124, 111, 4, "green", "green"],
        ["circle", 214, 111, 4, "amber", "amber"],
        // Text
        ["text", 42, 22, "速度v", "text", 12, "center"],
        ["text", 50, 44, "Vmax", "green", 12, "right"],
        ["text", 50, 111, "½Vm", "muted", 12, "right"],
        ["text", 124, 192, "Km", "green", 12, "center"],
        ["text", 214, 192, "Km'(増)", "amber", 12, "center"],
        ["text", 386, 192, "基質濃度 [S]", "muted", 12, "center"],
        ["text", 242, 32, "阻害なし", "green", 12, "center"],
        ["text", 342, 74, "競争的阻害 (Vmax不変)", "amber", 12, "center"],
        ["text", 342, 122, "非競争的阻害 (Vmax低下)", "red", 12, "center"]
      ]
    },

    // 45. 好気呼吸の3段階と最大38(32) ATP の産生場所
    "bio-cellular-respiration": {
      caption: "好気呼吸では、解糖系、ピルビン酸の酸化とクエン酸回路、電子伝達系と酸化的リン酸化を経てATPが合成される。真核細胞の代表的な収量はグルコース1分子あたり約30～32 ATP。",
      shapes: [
        // Fills: 細胞質基質(左)とミトコンドリア外枠(右) + 3ステージボックス
        ["rect", 20, 34, 118, 128, "blue", "blue-fill"],
        ["rect", 154, 34, 306, 128, "amber", "amber-fill"],
        ["rect", 168, 60, 130, 88, "purple", "purple-fill"],
        ["rect", 316, 60, 130, 88, "red", "red-fill"],
        ["rect", 20, 172, 440, 28, "green", "green-fill"],
        // Arrows
        ["arrow", 138, 102, 166, 102, "amber"],
        ["arrow", 298, 102, 314, 102, "red"],
        // Text
        ["text", 79, 22, "細胞質基質", "blue", 13, "center"],
        ["text", 307, 22, "ミトコンドリア", "amber", 13, "center"],
        ["text", 79, 54, "① 解糖系", "blue", 13, "center"],
        ["text", 79, 78, "グルコース", "text", 12, "center"],
        ["text", 79, 96, "→ 2ピルビン酸", "text", 12, "center"],
        ["text", 79, 120, "+2 ATP", "green", 13, "center"],
        ["text", 79, 142, "NADH産生", "muted", 12, "center"],
        ["text", 233, 76, "② クエン酸回路", "purple", 13, "center"],
        ["text", 233, 96, "(マトリックス)", "muted", 12, "center"],
        ["text", 233, 116, "→ 6CO₂ / +2 ATP", "green", 12, "center"],
        ["text", 233, 136, "NADH・FADH₂", "amber", 12, "center"],
        ["text", 381, 76, "③ 電子伝達系", "red", 13, "center"],
        ["text", 381, 96, "(内膜クリステ)", "muted", 12, "center"],
        ["text", 381, 116, "+6O₂ → 12H₂O", "blue", 12, "center"],
        ["text", 381, 136, "+34(28) ATP!", "green", 13, "center"],
        ["text", 240, 186, "計: グルコース + 6O₂ + 6H₂O → 6CO₂ + 12H₂O + 最大38(32)ATP", "text", 12, "center"]
      ]
    },

    // 46. アルコール発酵・乳酸発酵と呼吸商 RQ
    "bio-fermentation-rq": {
      caption: "無酸素下では細胞質基質で解糖系に続きアルコール発酵や乳酸発酵が起こり2ATPを得る。呼吸商RQは炭水化物1.0・脂肪約0.7。",
      shapes: [
        // Fills: 左(発酵経路) + 右(RQ棒グラフ)
        ["rect", 34, 34, 198, 30, "blue", "blue-fill"],
        ["rect", 34, 84, 198, 28, "amber", "amber-fill"],
        ["rect", 22, 146, 112, 48, "green", "green-fill"],
        ["rect", 142, 146, 112, 48, "purple", "purple-fill"],
        // RQ bars (右)
        ["rect", 336, 76, 110, 22, "green", "green-fill"],
        ["rect", 336, 114, 88, 22, "blue", "blue-fill"],
        ["rect", 336, 152, 77, 22, "red", "red-fill"],
        // Guides: 中央仕切り
        ["dash", 268, 18, 268, 202, "dim"],
        // Arrows
        ["arrow", 133, 64, 133, 82, "amber"],
        ["arrow", 104, 112, 80, 144, "green"],
        ["arrow", 162, 112, 196, 144, "purple"],
        // Text
        ["text", 136, 20, "発酵 (無酸素・細胞質基質)", "amber", 13, "center"],
        ["text", 133, 49, "グルコース (C₆)", "text", 12, "center"],
        ["text", 188, 74, "+2 ATP", "green", 12, "center"],
        ["text", 133, 98, "2ピルビン酸 (C₃)", "amber", 12, "center"],
        ["text", 78, 162, "アルコール発酵", "green", 12, "center"],
        ["text", 78, 180, "エタノール+CO₂", "text", 12, "center"],
        ["text", 198, 162, "乳酸発酵", "purple", 12, "center"],
        ["text", 198, 180, "2乳酸 (CO₂なし)", "text", 12, "center"],
        ["text", 368, 24, "呼吸商 RQ", "text", 14, "center"],
        ["text", 368, 48, "RQ = CO₂放出 / O₂吸収", "amber", 12, "center"],
        ["text", 304, 87, "糖質", "green", 12, "center"],
        ["text", 390, 87, "1.0", "text", 13, "center"],
        ["text", 304, 125, "蛋白", "blue", 12, "center"],
        ["text", 380, 125, "約 0.8", "text", 13, "center"],
        ["text", 304, 163, "脂肪", "red", 12, "center"],
        ["text", 374, 163, "約 0.7", "text", 13, "center"]
      ]
    },

    // 47. 光合成のチラコイド反応とカルビン・ベンソン回路
    "bio-photosynthesis-light-calvin": {
      caption: "チラコイドで光エネルギーにより水を分解(O₂発生)してATPとNADPHをつくり、ストロマのカルビン・ベンソン回路でCO₂を有機物に固定する。",
      shapes: [
        // Fills: 葉緑体全体枠・チラコイド(左)・カルビン回路(右)
        ["rect", 18, 28, 444, 174, "green", "transparent"],
        ["rect", 34, 54, 148, 120, "green", "green-fill"],
        ["circle", 346, 114, 56, "purple", "purple-fill"],
        // Arrows: 光・H₂O→O₂、ATP/NADPH往来、CO₂→糖
        ["arrow", 72, 20, 72, 52, "amber"],
        ["arrow", 140, 52, 140, 22, "red"],
        ["arrow", 186, 86, 284, 86, "amber"],
        ["arrow", 284, 142, 186, 142, "blue"],
        ["arrow", 346, 22, 346, 56, "blue"],
        ["arrow", 404, 114, 448, 114, "green"],
        // Text
        ["text", 104, 40, "光+H₂O", "amber", 12, "center"],
        ["text", 174, 40, "O₂放出", "red", 12, "center"],
        ["text", 108, 96, "チラコイド", "green", 14, "center"],
        ["text", 108, 118, "光化学系Ⅰ・Ⅱ", "text", 12, "center"],
        ["text", 108, 140, "電子伝達・H⁺勾配", "muted", 12, "center"],
        ["text", 235, 72, "ATP・NADPH", "amber", 12, "center"],
        ["text", 235, 156, "ADP・NADP⁺", "blue", 12, "center"],
        ["text", 392, 40, "CO₂固定", "blue", 12, "center"],
        ["text", 346, 98, "カルビン・", "purple", 12, "center"],
        ["text", 346, 116, "ベンソン回路", "purple", 12, "center"],
        ["text", 346, 136, "(ストロマ)", "muted", 12, "center"],
        ["text", 434, 134, "糖合成", "green", 12, "center"],
        ["text", 240, 190, "RuBP(C₅) + CO₂ —RuBisCO→ PGA(C₃) → GAP → グルコース", "text", 12, "center"]
      ]
    },

    // 48. C₄植物の空間分離と CAM植物の時間分離
    "bio-c4-cam-plants": {
      caption: "C₄植物は葉肉細胞と維管束鞘細胞で空間的に、CAM植物は夜と昼で時間的にCO₂固定とカルビン回路を分離し乾燥・強光に適応。",
      shapes: [
        // Fills: 左(C₄植物: 上下2細胞) vs 右(CAM植物: 夜→昼)
        ["rect", 24, 44, 196, 62, "amber", "amber-fill"],
        ["rect", 24, 134, 196, 62, "green", "green-fill"],
        ["rect", 260, 44, 196, 62, "blue", "blue-fill"],
        ["rect", 260, 134, 196, 62, "amber", "amber-fill"],
        // Guides: 中央仕切り
        ["dash", 240, 18, 240, 202, "dim"],
        // Arrows
        ["arrow", 122, 108, 122, 132, "amber"],
        ["arrow", 358, 108, 358, 132, "blue"],
        // Text
        ["text", 122, 24, "C₄植物 (空間分離)", "green", 14, "center"],
        ["text", 358, 24, "CAM植物 (時間分離)", "blue", 14, "center"],
        ["text", 122, 62, "葉肉細胞 (PEPカルボキシラーゼ)", "amber", 12, "center"],
        ["text", 122, 86, "CO₂ → C₄化合物(リンゴ酸)", "text", 12, "center"],
        ["text", 174, 120, "C₄を輸送", "amber", 12, "center"],
        ["text", 122, 154, "維管束鞘細胞", "green", 13, "center"],
        ["text", 122, 178, "CO₂濃集 → カルビン回路", "text", 12, "center"],
        ["text", 358, 62, "夜: 気孔を開いてCO₂吸収", "blue", 12, "center"],
        ["text", 358, 86, "リンゴ酸として液胞に貯蔵", "text", 12, "center"],
        ["text", 412, 120, "昼へ移行", "blue", 12, "center"],
        ["text", 358, 154, "昼: 気孔を閉じ蒸散防止", "amber", 12, "center"],
        ["text", 358, 178, "CO₂放出 → カルビン回路", "text", 12, "center"]
      ]
    },

    // 49. 光合成細菌・シアノバクテリアと化学合成細菌
    "bio-bacterial-chemosynthesis": {
      caption: "植物やシアノバクテリアはH₂OからO₂を発生するが、光合成細菌はH₂Sを使いO₂非発生。化学合成細菌は光不要で無機物酸化エネルギーで炭酸同化。",
      shapes: [
        // Fills: 3行の独立栄養比較カード
        ["rect", 22, 38, 436, 46, "green", "green-fill"],
        ["rect", 22, 94, 436, 46, "purple", "purple-fill"],
        ["rect", 22, 150, 436, 46, "amber", "amber-fill"],
        // Arrows inside rows
        ["arrow", 268, 61, 304, 61, "green"],
        ["arrow", 268, 117, 304, 117, "purple"],
        ["arrow", 268, 173, 304, 173, "amber"],
        // Text
        ["text", 240, 20, "独立栄養生物の炭酸同化3タイプ", "text", 14, "center"],
        ["text", 104, 52, "植物・シアノバクテリア", "green", 12, "center"],
        ["text", 104, 70, "(光エネルギー + H₂O)", "muted", 12, "center"],
        ["text", 224, 61, "CO₂+H₂O", "text", 12, "center"],
        ["text", 380, 61, "有機物 + O₂発生", "green", 13, "center"],
        ["text", 104, 108, "光合成細菌 (硫黄細菌)", "purple", 12, "center"],
        ["text", 104, 126, "(光エネルギー + H₂S)", "muted", 12, "center"],
        ["text", 224, 117, "CO₂+H₂S", "text", 12, "center"],
        ["text", 380, 117, "有機物 + S (O₂なし)", "purple", 13, "center"],
        ["text", 104, 164, "化学合成細菌 (硝化菌等)", "amber", 12, "center"],
        ["text", 104, 182, "(無機物の酸化E・光不要)", "muted", 12, "center"],
        ["text", 224, 173, "酸化→ATP", "text", 12, "center"],
        ["text", 380, 173, "CO₂固定→有機物", "amber", 13, "center"]
      ]
    },

    // 50. DNA の半保存的複製とリーディング鎖・ラギング鎖
    "bio-dna-semiconservative": {
      caption: "DNAは5'→3'方向へのみ伸長するためリーディング鎖は連続、ラギング鎖は岡崎フラグメントを不連続合成。複製は半保存的(¹⁵N→¹⁴N実験)。",
      shapes: [
        // Fills: 右側メセルソン・スタールの3試験管
        ["rect", 286, 56, 38, 112, "muted", "blue-fill"],
        ["rect", 346, 56, 38, 112, "muted", "blue-fill"],
        ["rect", 406, 56, 38, 112, "muted", "blue-fill"],
        // Guides: 中央仕切り
        ["dash", 264, 18, 264, 202, "dim"],
        // Lines/Arrows: 左複製フォーク
        ["line", 24, 96, 116, 96, "blue"],
        ["line", 24, 116, 116, 116, "blue"],
        ["line", 116, 96, 242, 54, "blue"],
        ["line", 116, 116, 242, 158, "blue"],
        // リーディング鎖(連続・上)
        ["arrow", 232, 68, 134, 100, "green"],
        // ラギング鎖(岡崎フラグメント・下)
        ["arrow", 138, 112, 174, 124, "amber"],
        ["arrow", 184, 128, 224, 142, "amber"],
        // 試験管バンド (0世代:重, 1世代:中間, 2世代:中間+軽)
        ["line", 292, 146, 318, 146, "red"],
        ["line", 352, 114, 378, 114, "amber"],
        ["line", 412, 114, 438, 114, "amber"],
        ["line", 412, 82, 438, 82, "blue"],
        // Text
        ["text", 136, 22, "複製フォーク (5'→3'伸長)", "green", 13, "center"],
        ["text", 148, 56, "リーディング鎖(連続)", "green", 12, "center"],
        ["text", 148, 154, "ラギング鎖(不連続)", "amber", 12, "center"],
        ["text", 148, 174, "岡崎フラグメント→リガーゼ", "muted", 12, "center"],
        ["text", 364, 22, "半保存的複製 (¹⁵N→¹⁴N)", "amber", 13, "center"],
        ["text", 305, 42, "0代", "red", 12, "center"],
        ["text", 365, 42, "1代", "amber", 12, "center"],
        ["text", 425, 42, "2代", "blue", 12, "center"],
        ["text", 305, 186, "重100%", "red", 12, "center"],
        ["text", 365, 186, "中100%", "amber", 12, "center"],
        ["text", 425, 186, "中:軽=1:1", "blue", 12, "center"]
      ]
    },

    // 51. 真核生物の転写とスプライシング・選択的スプライシング
    "bio-transcription-splicing": {
      caption: "真核生物ではmRNA前駆体からイントロンを除きエキソンをつなぐスプライシングが起こる。組合せを変える選択的スプライシングで多様なタンパク質を生む。",
      shapes: [
        // Fills: 1段目 mRNA前駆体 (エキソン1-イントロン-エキソン2-イントロン-エキソン3)
        ["rect", 44, 38, 76, 30, "blue", "blue-fill"],
        ["rect", 120, 38, 72, 30, "dim", "transparent"],
        ["rect", 192, 38, 76, 30, "green", "green-fill"],
        ["rect", 268, 38, 72, 30, "dim", "transparent"],
        ["rect", 340, 38, 76, 30, "amber", "amber-fill"],
        // 2段目 通常成熟mRNA
        ["rect", 126, 98, 76, 28, "blue", "blue-fill"],
        ["rect", 202, 98, 76, 28, "green", "green-fill"],
        ["rect", 278, 98, 76, 28, "amber", "amber-fill"],
        // 3段目 選択的スプライシング (2通り)
        ["rect", 48, 160, 72, 28, "blue", "blue-fill"],
        ["rect", 120, 160, 72, 28, "green", "green-fill"],
        ["rect", 286, 160, 72, 28, "blue", "blue-fill"],
        ["rect", 358, 160, 72, 28, "amber", "amber-fill"],
        // Arrows
        ["arrow", 240, 70, 240, 94, "purple"],
        ["arrow", 180, 130, 134, 156, "green"],
        ["arrow", 300, 130, 346, 156, "amber"],
        // Text
        ["text", 240, 22, "mRNA前駆体 (核内での転写直後)", "text", 13, "center"],
        ["text", 82, 53, "エキソン1", "blue", 12, "center"],
        ["text", 156, 53, "イントロン", "muted", 12, "center"],
        ["text", 230, 53, "エキソン2", "green", 12, "center"],
        ["text", 304, 53, "イントロン", "muted", 12, "center"],
        ["text", 378, 53, "エキソン3", "amber", 12, "center"],
        ["text", 342, 82, "スプライシング(除去)", "purple", 12, "center"],
        ["text", 164, 112, "1", "text", 13, "center"],
        ["text", 240, 112, "2", "text", 13, "center"],
        ["text", 316, 112, "3", "text", 13, "center"],
        ["text", 70, 112, "成熟mRNA", "text", 12, "center"],
        ["text", 84, 174, "1", "text", 12, "center"],
        ["text", 156, 174, "2", "text", 12, "center"],
        ["text", 322, 174, "1", "text", 12, "center"],
        ["text", 394, 174, "3", "text", 12, "center"],
        ["text", 240, 198, "選択的スプライシング: 1遺伝子から異なるタンパク質を合成", "purple", 12, "center"]
      ]
    },

    // =========================================================================
    // 生物 (25) — Part 2 (17)
    // =========================================================================

    // 52. 大腸菌のラクトースオペロン調節機構
    "bio-lac-operon": {
      caption: "ラクトースがないときはリプレッサーがオペレーターに結合し転写を阻害。ラクトースがあるとリプレッサーが外れ分解酵素群が転写される。",
      shapes: [
        // Fills: 上段 OFF (ラクトースなし)
        ["rect", 34, 66, 76, 26, "blue", "blue-fill"],
        ["rect", 110, 66, 72, 26, "amber", "amber-fill"],
        ["rect", 182, 66, 72, 26, "red", "red-fill"],
        ["rect", 254, 66, 194, 26, "muted", "transparent"],
        ["circle", 218, 48, 16, "red", "red-fill"],
        // 下段 ON (ラクトースあり)
        ["rect", 34, 164, 76, 26, "blue", "blue-fill"],
        ["rect", 110, 164, 72, 26, "amber", "amber-fill"],
        ["rect", 182, 164, 72, 26, "green", "green-fill"],
        ["rect", 254, 164, 194, 26, "green", "green-fill"],
        ["circle", 122, 136, 14, "purple", "purple-fill"],
        ["circle", 218, 130, 12, "amber", "amber-fill"],
        ["circle", 232, 130, 6, "green", "green"],
        // Guides: 上下仕切り
        ["dash", 20, 108, 460, 108, "dim"],
        // Lines/Arrows: OFFの✕マークとONの転写進行矢印
        ["line", 268, 42, 286, 58, "red"],
        ["line", 286, 42, 268, 58, "red"],
        ["arrow", 146, 146, 434, 146, "green"],
        // Text
        ["text", 112, 22, "① ラクトースなし (転写 OFF)", "red", 13, "center"],
        ["text", 72, 79, "調節", "blue", 12, "center"],
        ["text", 146, 79, "P", "amber", 12, "center"],
        ["text", 218, 79, "O", "red", 12, "center"],
        ["text", 351, 79, "構造遺伝子 (Z・Y・A)", "muted", 12, "center"],
        ["text", 358, 46, "リプレッサー結合で阻止", "red", 12, "center"],
        ["text", 112, 120, "② ラクトースあり (転写 ON)", "green", 13, "center"],
        ["text", 72, 177, "調節", "blue", 12, "center"],
        ["text", 146, 177, "P", "amber", 12, "center"],
        ["text", 218, 177, "O", "green", 12, "center"],
        ["text", 351, 177, "分解酵素群を転写・合成!", "green", 12, "center"],
        ["text", 346, 128, "ラクトース結合→遊離→RNAポリメラーゼ進行", "green", 12, "center"]
      ]
    },

    // 53. PCR 法の3段階温度サイクルと電気泳動
    "bio-pcr-electrophoresis": {
      caption: "PCRは95℃変性→55℃プライマー結合→72℃伸長を繰り返しDNAを2ⁿ倍に増幅。電気泳動では負帯電DNAが短いほど速く+極へ移動。",
      shapes: [
        // Fills: 右側電気泳動ゲル
        ["rect", 308, 42, 134, 134, "blue", "blue-fill"],
        ["rect", 322, 48, 22, 10, "muted", "transparent"],
        ["rect", 364, 48, 22, 10, "muted", "transparent"],
        ["rect", 406, 48, 22, 10, "muted", "transparent"],
        // Axes/Guides: 左PCR温度グラフ・中央仕切り
        ["arrow", 50, 168, 250, 168, "muted"],
        ["arrow", 50, 168, 50, 26, "muted"],
        ["dash", 272, 18, 272, 202, "dim"],
        // Curves/Lines: PCR温度ステップ + 電気泳動バンド
        ["path", "M 54 48 L 106 48 L 116 126 L 172 126 L 182 86 L 242 86", "amber", "transparent"],
        ["line", 54, 48, 106, 48, "red"],
        ["line", 116, 126, 172, 126, "blue"],
        ["line", 182, 86, 242, 86, "green"],
        // ゲルバンド
        ["line", 322, 80, 344, 80, "muted"],
        ["line", 322, 114, 344, 114, "muted"],
        ["line", 322, 150, 344, 150, "muted"],
        ["line", 364, 84, 386, 84, "amber"],
        ["line", 364, 146, 386, 146, "green"],
        ["line", 406, 114, 428, 114, "green"],
        ["arrow", 292, 56, 292, 164, "amber"],
        // Text
        ["text", 150, 20, "PCR 1サイクル (2ⁿ倍増幅)", "amber", 13, "center"],
        ["text", 44, 48, "95℃", "red", 12, "right"],
        ["text", 44, 86, "72℃", "green", 12, "right"],
        ["text", 44, 126, "55℃", "blue", 12, "right"],
        ["text", 82, 36, "①変性", "red", 12, "center"],
        ["text", 146, 144, "②結合", "blue", 12, "center"],
        ["text", 214, 72, "③伸長", "green", 12, "center"],
        ["text", 150, 190, "耐熱性DNAポリメラーゼ使用", "muted", 12, "center"],
        ["text", 376, 20, "アガロースゲル電気泳動", "blue", 13, "center"],
        ["text", 376, 36, "−極 (ウェル)", "muted", 12, "center"],
        ["text", 376, 192, "+極 (短いDNAほど速く下へ)", "green", 12, "center"]
      ]
    },

    // 54. 制限酵素・DNAリガーゼによる遺伝子組換えとプラスミド
    "bio-restriction-recombination": {
      caption: "目的遺伝子とプラスミドを同じ制限酵素で切断し、相補的な付着末端をDNAリガーゼで連結して大腸菌へ導入する。",
      shapes: [
        // Fills: プラスミド・組換えプラスミド・大腸菌
        ["rect", 24, 48, 108, 22, "green", "green-fill"],
        ["circle", 78, 128, 28, "blue", "blue-fill"],
        ["circle", 240, 102, 36, "blue", "blue-fill"],
        ["path", "M 358 64 L 424 64 Q 452 64 452 102 Q 452 140 424 140 L 358 140 Q 330 140 330 102 Q 330 64 358 64 Z", "purple", "purple-fill"],
        ["circle", 408, 102, 22, "blue", "blue-fill"],
        // Guides: 制限酵素切断点
        ["dash", 42, 42, 42, 76, "amber"],
        ["dash", 114, 42, 114, 76, "amber"],
        ["dash", 98, 110, 112, 122, "amber"],
        // Curves/Arrows: 挿入遺伝子ハイライトと進行矢印
        ["path", "M 240 66 Q 274 68 276 102", "green", "transparent"],
        ["path", "M 408 80 Q 428 82 430 102", "green", "transparent"],
        ["arrow", 136, 72, 196, 92, "green"],
        ["arrow", 114, 124, 196, 110, "blue"],
        ["arrow", 282, 102, 326, 102, "purple"],
        // Text
        ["text", 240, 22, "プラスミドを用いた遺伝子組換え", "text", 14, "center"],
        ["text", 78, 59, "目的遺伝子", "green", 12, "center"],
        ["text", 78, 128, "プラスミド", "blue", 12, "center"],
        ["text", 84, 170, "同じ制限酵素で切断", "amber", 12, "center"],
        ["text", 240, 102, "組換え体", "text", 12, "center"],
        ["text", 240, 158, "リガーゼで連結", "green", 12, "center"],
        ["text", 391, 158, "大腸菌へ導入(形質転換)", "purple", 12, "center"],
        ["text", 240, 194, "目的タンパク質(インスリン等)を大量生産・薬剤耐性で選別", "muted", 12, "center"]
      ]
    },

    // 55. 塩基置換とフレームシフト突然変異
    "bio-mutation-frameshift": {
      caption: "塩基置換は原則1アミノ酸の変化にとどまるが、1塩基の欠失・挿入は以降のコドン読み枠がすべてずれるフレームシフトを引き起こす。",
      shapes: [
        // Fills: 3行のコドン比較ボックス
        ["rect", 22, 42, 436, 44, "green", "green-fill"],
        ["rect", 22, 98, 436, 44, "amber", "amber-fill"],
        ["rect", 22, 154, 436, 44, "red", "red-fill"],
        // Highlights on mutated codons
        ["rect", 172, 104, 42, 32, "amber", "amber-fill"],
        ["rect", 130, 160, 142, 32, "red", "red-fill"],
        // Arrows
        ["arrow", 276, 64, 304, 64, "green"],
        ["arrow", 276, 120, 304, 120, "amber"],
        ["arrow", 276, 176, 304, 176, "red"],
        // Text
        ["text", 240, 22, "塩基配列の突然変異とアミノ酸配列への影響", "text", 14, "center"],
        ["text", 64, 64, "正常", "green", 13, "center"],
        ["text", 188, 64, "AUG | UUC | GGA | UAC", "text", 12, "center"],
        ["text", 380, 64, "Met-Phe-Gly-Tyr", "green", 12, "center"],
        ["text", 64, 120, "置換", "amber", 13, "center"],
        ["text", 188, 120, "AUG | UUC | AGA | UAC", "amber", 12, "center"],
        ["text", 380, 120, "Met-Phe-Arg-Tyr (1個変化)", "amber", 12, "center"],
        ["text", 64, 176, "欠失", "red", 13, "center"],
        ["text", 188, 176, "AUG | UCG | GAU | AC...", "red", 12, "center"],
        ["text", 380, 176, "Met-Ser-Asp... (枠ずれ!)", "red", 12, "center"]
      ]
    },

    // 56. 減数分裂の乗換えと組換え価の計算
    "bio-meiosis-recombination": {
      caption: "減数分裂第一分裂前期に相同染色体が対合・乗換えを起こすと組換え型配偶子が生じる。組換え価は全配偶子中の組換え型の割合(%)。",
      shapes: [
        // Fills: 左(二価染色体と乗換え) + 右(組換え価ボックス)
        ["rect", 248, 38, 212, 152, "purple", "purple-fill"],
        // Lines: 相同染色体の乗換え (青AB × 赤ab)
        ["line", 46, 54, 46, 166, "blue"],
        ["path", "M 74 54 L 74 96 L 116 124 L 116 166", "blue", "transparent"],
        ["path", "M 116 54 L 116 96 L 74 124 L 74 166", "red", "transparent"],
        ["line", 144, 54, 144, 166, "red"],
        // Arrow toward 4 gametes summary & fraction bar
        ["arrow", 168, 110, 240, 110, "amber"],
        ["line", 268, 102, 440, 102, "text"],
        // Dots: 遺伝子座 (A/a, B/b)
        ["circle", 46, 70, 5, "blue", "blue"],
        ["circle", 74, 70, 5, "blue", "blue"],
        ["circle", 116, 70, 5, "red", "red"],
        ["circle", 144, 70, 5, "red", "red"],
        ["circle", 46, 148, 5, "blue", "blue"],
        ["circle", 74, 148, 5, "red", "red"],
        ["circle", 116, 148, 5, "blue", "blue"],
        ["circle", 144, 148, 5, "red", "red"],
        // Text
        ["text", 96, 24, "乗換え (キアズマ形成)", "amber", 13, "center"],
        ["text", 30, 70, "A", "blue", 12, "center"],
        ["text", 160, 70, "a", "red", 12, "center"],
        ["text", 30, 148, "B", "blue", 12, "center"],
        ["text", 160, 148, "b", "red", 12, "center"],
        ["text", 95, 186, "AB / Ab / aB / ab の4種", "text", 12, "center"],
        ["text", 354, 58, "組換え価の公式", "purple", 14, "center"],
        ["text", 354, 88, "組換え型 (Ab + aB)", "amber", 13, "center"],
        ["text", 354, 116, "全配偶子 (AB+Ab+aB+ab)", "text", 12, "center"],
        ["text", 354, 144, "× 100 (%)", "amber", 13, "center"],
        ["text", 354, 172, "不完全連鎖: 0% < 値 < 50%", "green", 12, "center"]
      ]
    },

    // 57. 三点交雑による遺伝子地図の作成
    "bio-three-point-cross": {
      caption: "三点交雑では最少頻度の二重乗換え型から中央の遺伝子座を特定し、組換え価(%)を相対距離として染色体地図を作成する。",
      shapes: [
        // Fills: 下部解説ボックス
        ["rect", 34, 140, 412, 56, "blue", "blue-fill"],
        // Lines: 染色体バーと距離ブラケット
        ["line", 44, 86, 436, 86, "muted"],
        ["line", 88, 56, 214, 56, "blue"],
        ["line", 214, 56, 392, 56, "green"],
        ["line", 88, 114, 392, 114, "amber"],
        ["dash", 88, 56, 88, 114, "dim"],
        ["dash", 214, 56, 214, 86, "dim"],
        ["dash", 392, 56, 392, 114, "dim"],
        // Dots: 3つの遺伝子座 A, B, C
        ["circle", 88, 86, 8, "blue", "blue"],
        ["circle", 214, 86, 8, "green", "green"],
        ["circle", 392, 86, 8, "amber", "amber"],
        // Text
        ["text", 240, 22, "三点交雑による染色体地図 (遺伝子地図)", "text", 14, "center"],
        ["text", 151, 42, "組換え価 10%", "blue", 12, "center"],
        ["text", 303, 42, "組換え価 15%", "green", 12, "center"],
        ["text", 88, 102, "A", "blue", 14, "center"],
        ["text", 214, 102, "B (中央)", "green", 14, "center"],
        ["text", 392, 102, "C", "amber", 14, "center"],
        ["text", 240, 128, "地図距離 A–C = 10 + 15 = 25% (実測は二重乗換え分だけ小)", "amber", 12, "center"],
        ["text", 240, 158, "① 最多頻度: 親型   ② 最少頻度: 二重乗換え型 → 中央遺伝子特定", "text", 12, "center"],
        ["text", 240, 180, "③ 各2遺伝子間の組換え価(%)を染色体上の相対距離とする", "green", 12, "center"]
      ]
    },

    // 58. シュペーマンの形成体・誘導連鎖と眼の形成
    "bio-embryonic-induction": {
      caption: "原口背唇(形成体)は外胚葉に作用して神経管を誘導する。さらに間脳→眼杯→水晶体→角膜へと誘導の連鎖が続く。",
      shapes: [
        // Fills: 左(原腸胚の形成体) + 右(眼の誘導連鎖4ステップ)
        ["circle", 110, 110, 58, "blue", "blue-fill"],
        ["circle", 118, 114, 34, "amber", "amber-fill"],
        ["rect", 136, 98, 28, 22, "red", "red-fill"],
        ["rect", 260, 38, 196, 28, "red", "red-fill"],
        ["rect", 260, 82, 196, 28, "purple", "purple-fill"],
        ["rect", 260, 126, 196, 28, "amber", "amber-fill"],
        ["rect", 260, 170, 196, 28, "green", "green-fill"],
        // Guides: 中央仕切り
        ["dash", 224, 18, 224, 202, "dim"],
        // Arrows: 神経誘導 & 眼の誘導連鎖
        ["arrow", 146, 94, 114, 62, "red"],
        ["arrow", 358, 66, 358, 80, "red"],
        ["arrow", 358, 110, 358, 124, "purple"],
        ["arrow", 358, 154, 358, 168, "amber"],
        // Text
        ["text", 112, 22, "原腸胚の形成体 (誘導)", "red", 13, "center"],
        ["text", 88, 66, "神経管", "purple", 12, "center"],
        ["text", 184, 110, "原口背唇", "red", 12, "center"],
        ["text", 110, 184, "移植すると二次胚を形成", "amber", 12, "center"],
        ["text", 358, 22, "眼の誘導連鎖", "amber", 13, "center"],
        ["text", 358, 52, "原口背唇 (形成体)", "text", 12, "center"],
        ["text", 358, 96, "神経管 → 間脳 → 眼胞", "text", 12, "center"],
        ["text", 358, 140, "眼杯 (網膜) → 表皮へ誘導", "amber", 12, "center"],
        ["text", 358, 184, "水晶体 → 角膜を誘導", "green", 12, "center"]
      ]
    },

    // 59. ショウジョウバエのモルフォゲン勾配と花の ABC モデル
    "bio-abc-morphogen-homeobox": {
      caption: "ショウジョウバエ卵の前後軸はビコイド等の濃度勾配で決まる。被子植物の花器官はA・B・Cの3遺伝子群の組合せで決まる。",
      shapes: [
        // Fills: 左(卵の前後軸) + 右(ABCモデルの4列スタック)
        ["path", "M 32 104 Q 32 54 124 54 Q 216 54 216 104 Q 216 154 124 154 Q 32 154 32 104 Z", "muted", "blue-fill"],
        // ABC 4列 (がく=A, 花弁=A+B, おしべ=B+C, めしべ=C)
        ["rect", 262, 134, 44, 36, "green", "green-fill"],
        ["rect", 312, 134, 44, 36, "green", "green-fill"],
        ["rect", 312, 92, 44, 36, "amber", "amber-fill"],
        ["rect", 362, 92, 44, 36, "amber", "amber-fill"],
        ["rect", 362, 134, 44, 36, "red", "red-fill"],
        ["rect", 412, 134, 44, 36, "red", "red-fill"],
        // Guides: 中央仕切り・体節境界
        ["dash", 242, 18, 242, 202, "dim"],
        ["dash", 92, 56, 92, 152, "dim"],
        ["dash", 156, 56, 156, 152, "dim"],
        // Curves: ビコイド(赤:前高→後低)とナノス(青:後高→前低)の濃度勾配
        ["path", "M 38 72 Q 92 98 208 144", "red", "transparent"],
        ["path", "M 38 144 Q 156 98 208 72", "blue", "transparent"],
        // Text
        ["text", 124, 22, "モルフォゲン濃度勾配", "red", 13, "center"],
        ["text", 64, 42, "前(ビコイド高)", "red", 12, "center"],
        ["text", 186, 42, "後(ナノス高)", "blue", 12, "center"],
        ["text", 62, 126, "頭", "text", 12, "center"],
        ["text", 124, 126, "胸", "text", 12, "center"],
        ["text", 186, 126, "腹", "text", 12, "center"],
        ["text", 124, 182, "ホメオティック遺伝子が体節指定", "muted", 12, "center"],
        ["text", 358, 22, "花の ABC モデル", "amber", 13, "center"],
        ["text", 284, 152, "A", "green", 13, "center"],
        ["text", 334, 152, "A", "green", 13, "center"],
        ["text", 334, 110, "B", "amber", 13, "center"],
        ["text", 384, 110, "B", "amber", 13, "center"],
        ["text", 384, 152, "C", "red", 13, "center"],
        ["text", 434, 152, "C", "red", 13, "center"],
        ["text", 284, 186, "がく", "green", 12, "center"],
        ["text", 334, 186, "花弁", "amber", 12, "center"],
        ["text", 384, 186, "おしべ", "red", 12, "center"],
        ["text", 434, 186, "めしべ", "red", 12, "center"],
        ["text", 358, 62, "外側から内側への器官決定", "muted", 12, "center"]
      ]
    },

    // 60. 活動電位と有髄神経の跳躍伝導
    "bio-action-potential-conduction": {
      caption: "閾値以上の刺激でNa⁺が急流入し活動電位(+30mV)が発生、次いでK⁺流出で静止電位(-70mV)に戻る。有髄神経ではランビエ絞輪を跳躍伝導。",
      shapes: [
        // Fills: 右側有髄神経の髄鞘(3ブロック)
        ["rect", 272, 108, 42, 26, "amber", "amber-fill"],
        ["rect", 334, 108, 42, 26, "amber", "amber-fill"],
        ["rect", 396, 108, 42, 26, "amber", "amber-fill"],
        // Axes/Guides: 左活動電位グラフ・中央仕切り
        ["arrow", 54, 176, 240, 176, "muted"],
        ["arrow", 54, 176, 54, 24, "muted"],
        ["dash", 54, 82, 232, 82, "dim"],
        ["dash", 54, 134, 232, 134, "amber"],
        ["dash", 254, 18, 254, 202, "dim"],
        // Curves/Lines: 活動電位スパイク + 軸索 + 跳躍伝導の弧
        ["path", "M 56 150 L 94 150 L 116 44 L 146 164 Q 166 150 228 150", "red", "transparent"],
        ["line", 264, 121, 452, 121, "blue"],
        ["path", "M 324 106 Q 355 62 386 106", "green", "transparent"],
        ["arrow", 378, 94, 386, 106, "green"],
        ["path", "M 386 106 Q 417 62 448 106", "green", "transparent"],
        ["arrow", 440, 94, 448, 106, "green"],
        // Dots: ピーク & ランビエ絞輪
        ["circle", 116, 44, 4, "red", "red"],
        ["circle", 324, 121, 4, "green", "green"],
        ["circle", 386, 121, 4, "green", "green"],
        // Text
        ["text", 48, 44, "+30", "red", 12, "right"],
        ["text", 48, 82, "0", "muted", 12, "right"],
        ["text", 48, 150, "-70", "blue", 12, "right"],
        ["text", 150, 22, "活動電位 (mV)", "red", 13, "center"],
        ["text", 84, 72, "Na⁺流入", "red", 12, "center"],
        ["text", 174, 72, "K⁺流出", "blue", 12, "center"],
        ["text", 196, 124, "閾値", "amber", 12, "center"],
        ["text", 148, 192, "時間 (全か無かの法則)", "muted", 12, "center"],
        ["text", 360, 22, "有髄神経の跳躍伝導", "green", 13, "center"],
        ["text", 360, 56, "ランビエ絞輪のみ興奮", "green", 12, "center"],
        ["text", 355, 154, "髄鞘 (絶縁体)", "amber", 12, "center"],
        ["text", 360, 186, "伝導速度が極めて速い", "text", 12, "center"]
      ]
    },

    // 61. シナプスにおける神経伝達物質と一方向伝達
    "bio-synapse-transmission": {
      caption: "興奮が軸索末端(シナプス小体)に届くとシナプス小胞から神経伝達物質が放出され、次のニューロンの受容体に結合して一方向に伝達される。",
      shapes: [
        // Fills: シナプス小体(左)・後ニューロン(右)
        ["path", "M 24 72 L 132 72 Q 198 48 198 106 Q 198 164 132 140 L 24 140 Z", "blue", "blue-fill"],
        ["path", "M 284 44 L 456 44 L 456 168 L 284 168 Q 268 106 284 44 Z", "purple", "purple-fill"],
        // シナプス小胞 & 受容体
        ["circle", 136, 90, 12, "amber", "amber-fill"],
        ["circle", 154, 122, 12, "amber", "amber-fill"],
        ["rect", 272, 74, 18, 16, "green", "green-fill"],
        ["rect", 272, 118, 18, 16, "green", "green-fill"],
        // Arrows: 興奮進入・放出・一方向伝達
        ["arrow", 36, 106, 114, 106, "red"],
        ["arrow", 204, 86, 266, 82, "amber"],
        ["arrow", 204, 122, 266, 126, "amber"],
        ["arrow", 302, 106, 434, 106, "green"],
        // Dots: 放出された神経伝達物質
        ["circle", 224, 96, 4, "amber", "amber"],
        ["circle", 242, 108, 4, "amber", "amber"],
        ["circle", 230, 116, 4, "amber", "amber"],
        ["circle", 252, 84, 4, "amber", "amber"],
        // Text
        ["text", 112, 24, "シナプス小体 (軸索末端)", "blue", 13, "center"],
        ["text", 370, 24, "次のニューロン (樹状突起)", "purple", 13, "center"],
        ["text", 116, 158, "シナプス小胞", "amber", 12, "center"],
        ["text", 238, 58, "間隙", "muted", 12, "center"],
        ["text", 364, 78, "受容体結合", "green", 12, "center"],
        ["text", 364, 134, "チャネル開口→興奮", "green", 12, "center"],
        ["text", 240, 190, "伝達は必ず一方向 (神経伝達物質: アセチルコリン等)", "amber", 12, "center"]
      ]
    },

    // 62. 眼の遠近調節・網膜細胞と耳のうずまき管
    "bio-eye-ear-receptors": {
      caption: "眼は毛様体とチン小帯で水晶体の厚さを変え遠近調節し、網膜の桿体・錐体細胞で受容。耳は鼓膜→耳小骨→うずまき管の有毛細胞で聴覚受容。",
      shapes: [
        // Fills: 左(眼の断面) + 右(耳の伝達経路)
        ["circle", 136, 96, 56, "blue", "blue-fill"],
        ["path", "M 88 76 Q 102 96 88 116 Q 74 96 88 76 Z", "amber", "amber-fill"],
        ["rect", 258, 52, 66, 30, "amber", "amber-fill"],
        ["rect", 346, 52, 68, 30, "blue", "blue-fill"],
        ["circle", 360, 130, 30, "purple", "purple-fill"],
        // Guides: 中央仕切り
        ["dash", 240, 18, 240, 202, "dim"],
        // Lines/Curves: 光線(水晶体→網膜) + うずまき管の渦巻き + 矢印
        ["line", 24, 80, 88, 84, "amber"],
        ["line", 24, 112, 88, 108, "amber"],
        ["line", 88, 84, 190, 96, "amber"],
        ["line", 88, 108, 190, 96, "amber"],
        ["arrow", 326, 67, 344, 67, "amber"],
        ["arrow", 380, 84, 372, 100, "blue"],
        ["path", "M 360 130 Q 374 124 372 138 Q 362 152 346 142 Q 336 126 350 112 Q 372 104 384 124", "purple", "transparent"],
        // Dots: 黄斑(網膜焦点)
        ["circle", 190, 96, 4, "red", "red"],
        // Text
        ["text", 122, 22, "眼の遠近調節・網膜", "blue", 13, "center"],
        ["text", 56, 56, "水晶体", "amber", 12, "center"],
        ["text", 208, 72, "網膜", "red", 12, "center"],
        ["text", 124, 172, "近く: 毛様体収縮→水晶体厚く", "amber", 12, "center"],
        ["text", 124, 192, "桿体(明暗)・錐体(赤緑青)", "text", 12, "center"],
        ["text", 358, 22, "耳の聴覚経路 (うずまき管)", "purple", 13, "center"],
        ["text", 291, 67, "鼓膜", "text", 12, "center"],
        ["text", 380, 67, "耳小骨", "blue", 12, "center"],
        ["text", 288, 130, "うずまき管", "purple", 12, "center"],
        ["text", 428, 130, "聴神経", "green", 12, "center"],
        ["text", 358, 174, "基底膜・コルチ器(有毛細胞)", "text", 12, "center"],
        ["text", 358, 192, "入口側: 高音 / 奥側: 低音", "amber", 12, "center"]
      ]
    },

    // 63. 筋原繊維のサルコメア構造と滑り説
    "bio-muscle-sliding-filament": {
      caption: "筋収縮ではATPとCa²⁺の働きでアクチンがミオシンの間に滑り込む(滑り説)。I帯とH帯は狭くなるがA帯の長さは不変。",
      shapes: [
        // Fills: A帯ハイライト(上下同じ幅!)
        ["rect", 168, 42, 144, 52, "transparent", "red-fill"],
        ["rect", 168, 128, 144, 52, "transparent", "red-fill"],
        // Guides: A帯の縦破線(幅不変を示す)
        ["dash", 168, 40, 168, 182, "dim"],
        ["dash", 312, 40, 312, 182, "dim"],
        // 上段: 弛緩したサルコメア (Z膜: x=68 と x=412)
        ["line", 68, 44, 68, 92, "blue"],
        ["line", 412, 44, 412, 92, "blue"],
        ["line", 68, 54, 212, 54, "green"],
        ["line", 68, 82, 212, 82, "green"],
        ["line", 268, 54, 412, 54, "green"],
        ["line", 268, 82, 412, 82, "green"],
        ["line", 168, 64, 312, 64, "red"],
        ["line", 168, 72, 312, 72, "red"],
        // 下段: 収縮したサルコメア (Z膜: x=116 と x=364, アクチン滑り込み!)
        ["line", 116, 130, 116, 178, "blue"],
        ["line", 364, 130, 364, 178, "blue"],
        ["line", 116, 140, 236, 140, "green"],
        ["line", 116, 168, 236, 168, "green"],
        ["line", 244, 140, 364, 140, "green"],
        ["line", 244, 168, 364, 168, "green"],
        ["line", 168, 150, 312, 150, "red"],
        ["line", 168, 158, 312, 158, "red"],
        // 滑り込み矢印
        ["arrow", 78, 154, 108, 154, "amber"],
        ["arrow", 402, 154, 372, 154, "amber"],
        // Text
        ["text", 240, 22, "サルコメアの構造と筋収縮 (滑り説)", "text", 14, "center"],
        ["text", 46, 68, "弛緩", "muted", 13, "center"],
        ["text", 46, 154, "収縮", "amber", 13, "center"],
        ["text", 118, 42, "I帯(明)", "green", 12, "center"],
        ["text", 240, 42, "A帯(暗・ミオシン)", "red", 12, "center"],
        ["text", 364, 42, "Z膜", "blue", 12, "center"],
        ["text", 240, 110, "Ca²⁺結合・ATP分解 → アクチンが滑り込む", "amber", 12, "center"],
        ["text", 240, 196, "結果: I帯・H帯・サルコメア長は短縮 / A帯の長さは不変!", "green", 12, "center"]
      ]
    },

    // 64. オーキシンによる光屈性と短日・長日植物の光周性
    "bio-plant-hormones-photoperiod": {
      caption: "オーキシンは光の当たらない側へ移動し細胞伸長を促進するため光屈性が起こる。開花は連続した暗期の長さと限界暗期で決まる。",
      shapes: [
        // Fills: 左(太陽と曲がる芽生え) + 右(光周性3パターンの明期/暗期バー)
        ["circle", 44, 52, 14, "amber", "amber-fill"],
        ["path", "M 134 176 Q 134 112 96 66 Q 112 56 124 68 Q 162 114 162 176 Z", "green", "green-fill"],
        // 光周性バー (幅160: x=244..404, 限界暗期=中央324)
        // Row1: 長い暗期 (明=60, 暗=100)
        ["rect", 244, 56, 60, 24, "amber", "amber-fill"],
        ["rect", 304, 56, 100, 24, "blue", "blue-fill"],
        // Row2: 短い暗期 (明=104, 暗=56)
        ["rect", 244, 102, 104, 24, "amber", "amber-fill"],
        ["rect", 348, 102, 56, 24, "blue", "blue-fill"],
        // Row3: 長い暗期に光中断 (明=60, 暗=44, 光=12, 暗=44)
        ["rect", 244, 148, 60, 24, "amber", "amber-fill"],
        ["rect", 304, 148, 44, 24, "blue", "blue-fill"],
        ["rect", 348, 148, 12, 24, "red", "amber-fill"],
        ["rect", 360, 148, 44, 24, "blue", "blue-fill"],
        // Guides: 中央仕切り & 限界暗期ライン
        ["dash", 224, 18, 224, 202, "dim"],
        ["dash", 324, 46, 324, 182, "red"],
        // Arrows: 光線
        ["arrow", 60, 62, 86, 78, "amber"],
        // Dots: 日陰側に集中するオーキシン
        ["circle", 132, 92, 4, "amber", "amber"],
        ["circle", 142, 114, 4, "amber", "amber"],
        ["circle", 148, 138, 4, "amber", "amber"],
        ["circle", 150, 160, 4, "amber", "amber"],
        // Text
        ["text", 116, 22, "正の光屈性 (オーキシン)", "green", 13, "center"],
        ["text", 184, 116, "日陰側", "amber", 12, "center"],
        ["text", 184, 132, "濃度高", "amber", 12, "center"],
        ["text", 116, 194, "日陰側がより伸長し光へ曲がる", "text", 12, "center"],
        ["text", 346, 22, "光周性と限界暗期 (24時間)", "amber", 13, "center"],
        ["text", 324, 40, "限界暗期", "red", 12, "center"],
        ["text", 436, 68, "短○ 長×", "green", 12, "center"],
        ["text", 436, 114, "短× 長○", "blue", 12, "center"],
        ["text", 436, 160, "短× 長○", "red", 12, "center"],
        ["text", 346, 194, "光中断で連続暗期が短くなる!", "amber", 12, "center"]
      ]
    },

    // 65. ロジスティック成長曲線と標識再捕法
    "bio-population-growth-mark": {
      caption: "個体群は環境抵抗により環境収容力Kで頭打ちとなるS字型(ロジスティック)成長曲線を描く。総個体数は標識再捕法 N＝MC/R で推定。",
      shapes: [
        // Fills: 右側標識再捕法ボックス
        ["rect", 284, 34, 176, 156, "purple", "purple-fill"],
        // Axes/Guides: 左成長曲線・中央仕切り
        ["arrow", 52, 176, 258, 176, "muted"],
        ["arrow", 52, 176, 52, 24, "muted"],
        ["dash", 52, 58, 252, 58, "red"],
        ["dash", 272, 18, 272, 202, "dim"],
        // Curves: J字型(指数: amber破線風path) vs S字型(ロジスティック: green)
        ["path", "M 54 172 Q 112 168 144 106 Q 160 66 172 30", "amber", "transparent"],
        ["path", "M 54 172 C 110 170 124 114 156 84 C 186 62 216 59 250 58", "green", "transparent"],
        // Arrow: 環境抵抗
        ["arrow", 168, 48, 168, 76, "red"],
        // Text
        ["text", 38, 24, "個体数N", "text", 12, "center"],
        ["text", 44, 58, "K", "red", 13, "right"],
        ["text", 216, 42, "環境収容力 K", "red", 12, "center"],
        ["text", 116, 46, "J字型(指数)", "amber", 12, "center"],
        ["text", 212, 92, "S字型", "green", 12, "center"],
        ["text", 212, 108, "ロジスティック", "green", 12, "center"],
        ["text", 156, 194, "時間 t (環境抵抗で頭打ち)", "muted", 12, "center"],
        ["text", 372, 56, "標識再捕法", "purple", 14, "center"],
        ["text", 372, 84, "1回目: M個体に標識", "amber", 12, "center"],
        ["text", 372, 106, "2回目: C個体再捕", "blue", 12, "center"],
        ["text", 372, 126, "(うち標識 R個体)", "green", 12, "center"],
        ["text", 372, 162, "総数 N = M × C / R", "text", 14, "center"]
      ]
    },

    // 66. 総生産量・純生産量・成長量の収支構造
    "bio-ecosystem-productivity": {
      caption: "総生産量(光合成量)から呼吸量を引いたものが純生産量、さらに被食量と枯死量を引いたものが植物体の成長量となる。",
      shapes: [
        // Fills: 3段の生態系生産収支ウォーターフォールバー
        // 1段目: 総生産量 (幅400: x=40..440)
        ["rect", 40, 44, 400, 32, "green", "green-fill"],
        // 2段目: 呼吸量 (130) + 純生産量 (270)
        ["rect", 40, 92, 130, 32, "red", "red-fill"],
        ["rect", 170, 92, 270, 32, "blue", "blue-fill"],
        // 3段目: 被食量 (80) + 枯死量 (90) + 成長量 (100)
        ["rect", 170, 140, 80, 32, "amber", "amber-fill"],
        ["rect", 250, 140, 90, 32, "purple", "purple-fill"],
        ["rect", 340, 140, 100, 32, "green", "green-fill"],
        // Guides: 整列縦破線
        ["dash", 170, 76, 170, 172, "dim"],
        ["dash", 440, 76, 440, 172, "dim"],
        // Text
        ["text", 240, 22, "生産者の物質生産とエネルギー収支", "text", 14, "center"],
        ["text", 240, 60, "総生産量 (光合成による全有機物生産)", "green", 13, "center"],
        ["text", 105, 108, "呼吸量", "red", 13, "center"],
        ["text", 305, 108, "純生産量 = 総生産量 − 呼吸量", "blue", 13, "center"],
        ["text", 210, 156, "被食量", "amber", 12, "center"],
        ["text", 295, 156, "枯死量", "purple", 12, "center"],
        ["text", 390, 156, "成長量", "green", 13, "center"],
        ["text", 240, 192, "成長量 = 純生産量 − (被食量 + 枯死量)", "text", 13, "center"]
      ]
    },

    // 67. ハーディ・ワインベルグの法則：p² + 2pq + q² = 1
    "bio-hardy-weinberg": {
      caption: "十分大きな自由交配集団で進化要因がなければ遺伝子頻度(p, q)は不変で、遺伝子型頻度は AA:Aa:aa ＝ p²:2pq:q² に保たれる。",
      shapes: [
        // Fills: 面積図 (140x140: p=0.7→98, q=0.3→42) + 右解説ボックス
        ["rect", 56, 48, 98, 98, "blue", "blue-fill"],
        ["rect", 154, 48, 42, 98, "purple", "purple-fill"],
        ["rect", 56, 146, 98, 42, "purple", "purple-fill"],
        ["rect", 154, 146, 42, 42, "amber", "amber-fill"],
        ["rect", 224, 34, 236, 158, "green", "green-fill"],
        // Text
        ["text", 126, 22, "ハーディ・ワインベルグ面積図", "blue", 13, "center"],
        ["text", 105, 38, "A (p)", "blue", 12, "center"],
        ["text", 175, 38, "a (q)", "amber", 12, "center"],
        ["text", 36, 97, "A(p)", "blue", 12, "center"],
        ["text", 36, 167, "a(q)", "amber", 12, "center"],
        ["text", 105, 97, "AA : p²", "text", 14, "center"],
        ["text", 175, 97, "pq", "purple", 12, "center"],
        ["text", 105, 167, "Aa : pq", "purple", 13, "center"],
        ["text", 175, 167, "q²", "amber", 12, "center"],
        ["text", 342, 56, "遺伝子頻度:  p + q = 1", "green", 14, "center"],
        ["text", 342, 86, "p² + 2pq + q² = 1", "text", 14, "center"],
        ["text", 342, 114, "AA : Aa : aa = p² : 2pq : q²", "blue", 12, "center"],
        ["text", 342, 146, "成立5条件: 大集団・自由交配", "amber", 12, "center"],
        ["text", 342, 168, "突然変異・選択・移出入なし", "muted", 12, "center"]
      ]
    },

    // 68. 分子時計の直線関係と分子系統樹
    "bio-molecular-clock-phylogeny": {
      caption: "中立進化説ではアミノ酸や塩基の置換速度がほぼ一定(分子時計)であり、配列の差から生物の分岐年代と分子系統樹を推定できる。",
      shapes: [
        // Axes/Guides: 左分子時計グラフ・中央仕切り
        ["arrow", 52, 172, 224, 172, "muted"],
        ["arrow", 52, 172, 52, 26, "muted"],
        ["dash", 242, 18, 242, 202, "dim"],
        // Lines: 分子時計の比例直線 + 右側分子系統樹
        ["line", 52, 172, 212, 42, "green"],
        // 分子系統樹 (左の根から右4種へ分岐)
        ["line", 254, 118, 282, 118, "blue"],
        ["line", 282, 118, 282, 168, "blue"],
        ["line", 282, 168, 384, 168, "blue"],
        ["line", 282, 118, 282, 84, "blue"],
        ["line", 282, 84, 322, 84, "blue"],
        ["line", 322, 84, 322, 126, "amber"],
        ["line", 322, 126, 384, 126, "amber"],
        ["line", 322, 84, 322, 62, "green"],
        ["line", 322, 62, 358, 62, "green"],
        ["line", 358, 62, 358, 46, "green"],
        ["line", 358, 46, 384, 46, "green"],
        ["line", 358, 62, 358, 84, "green"],
        ["line", 358, 84, 384, 84, "green"],
        // Dots: 分子時計のプロット点 & 分岐ノード
        ["circle", 96, 136, 4, "green", "green"],
        ["circle", 142, 98, 4, "green", "green"],
        ["circle", 192, 58, 4, "green", "green"],
        ["circle", 282, 118, 4, "blue", "blue"],
        ["circle", 322, 84, 4, "amber", "amber"],
        ["circle", 358, 62, 4, "green", "green"],
        // Text
        ["text", 136, 20, "分子時計 (中立進化)", "green", 13, "center"],
        ["text", 38, 40, "置換数", "text", 12, "center"],
        ["text", 138, 190, "分岐からの経過時間 (億年)", "muted", 12, "center"],
        ["text", 174, 132, "置換数 ∝ 時間", "green", 12, "center"],
        ["text", 358, 20, "分子系統樹", "blue", 13, "center"],
        ["text", 390, 46, "ヒト", "green", 12, "left"],
        ["text", 390, 84, "チンパンジー", "green", 12, "left"],
        ["text", 390, 126, "マウス", "amber", 12, "left"],
        ["text", 390, 168, "魚類", "blue", 12, "left"],
        ["text", 358, 192, "配列差が小さいほど近縁", "amber", 12, "center"]
      ]
    }
  });
}
