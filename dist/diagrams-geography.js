"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 1. 地図・時差・GISと防災（4図） ====================

    // 1. 世界の地図図法（メルカトル・モルワイデ・正距方位図法）
    "geo-map-projections": {
      caption: "目的に応じて『角度（メルカトル）』『面積（モルワイデ）』『中心からの距離と方位（正距方位）』を使い分ける。",
      shapes: [
        ["text", 240, 18, "世界の3大地図図法：何を正しく表すか", "lime", 14, "center"],

        // 左：メルカトル図法（長方形・直交格子）
        ["rect", 22, 42, 126, 92, "sky", "sky-fill"],
        ["line", 22, 88, 148, 88, "sky"],
        ["dash", 22, 62, 148, 62, "dim"],
        ["dash", 22, 114, 148, 114, "dim"],
        ["line", 64, 42, 64, 134, "dim"],
        ["line", 106, 42, 106, 134, "dim"],
        ["line", 34, 118, 136, 56, "amber"],
        ["text", 85, 150, "メルカトル図法", "sky", 13, "center"],
        ["text", 85, 168, "角度が正しい（正角）", "text", 12, "center"],
        ["text", 85, 186, "航海図・高緯度拡大", "muted", 12, "center"],

        // 中央：モルワイデ図法（楕円）
        ["path", "M 176 88 C 176 50 208 42 240 42 C 272 42 304 50 304 88 C 304 126 272 134 240 134 C 208 134 176 126 176 88 Z", "lime", "lime-fill"],
        ["line", 176, 88, 304, 88, "lime"],
        ["line", 240, 42, 240, 134, "dim"],
        ["path", "M 210 46 Q 198 88 210 130", "dim", "transparent"],
        ["path", "M 270 46 Q 282 88 270 130", "dim", "transparent"],
        ["text", 240, 150, "モルワイデ図法", "lime", 13, "center"],
        ["text", 240, 168, "面積が正しい（正積）", "text", 12, "center"],
        ["text", 240, 186, "世界の分布図に最適", "muted", 12, "center"],

        // 右：正距方位図法（同心円と放射直線）
        ["circle", 396, 88, 46, "teal", "teal-fill"],
        ["circle", 396, 88, 24, "dim", "transparent"],
        ["line", 396, 42, 396, 134, "dim"],
        ["line", 350, 88, 442, 88, "dim"],
        ["arrow", 396, 88, 430, 58, "orange"],
        ["circle", 396, 88, 4, "rose", "rose"],
        ["text", 396, 150, "正距方位図法", "teal", 13, "center"],
        ["text", 396, 168, "距離と方位が正しい", "text", 12, "center"],
        ["text", 396, 186, "航空図（大圏コース）", "muted", 12, "center"]
      ]
    },

    // 2. 経度・緯度と時差の計算・日付変更線
    "geo-mid-latlon-timezone": {
      caption: "北極から地球を見ると反時計回りに自転（15°＝1時間）。東へ行くほど時刻が進み、西へ行くほど遅れる。",
      shapes: [
        ["text", 240, 18, "経度と時差のしくみ（経度15°＝1時間）", "lime", 14, "center"],

        // 左：北極上空から見た地球の経度円
        ["circle", 142, 112, 74, "sky", "sky-fill"],
        ["circle", 142, 112, 4, "text", "text"],
        ["text", 142, 98, "北極", "muted", 12, "center"],
        // 本初子午線（0° 下方向）と180°（上方向）
        ["line", 142, 38, 142, 186, "muted"],
        ["line", 68, 112, 216, 112, "dim"],
        // 東経135°（日本）
        ["line", 142, 112, 194, 60, "lime"],
        ["circle", 194, 60, 5, "lime", "lime"],
        ["text", 224, 54, "日本 E135°", "lime", 12, "center"],
        // ロンドン 0°
        ["circle", 142, 186, 5, "amber", "amber"],
        ["text", 142, 200, "ロンドン 0°", "amber", 12, "center"],
        // ニューヨーク W75°
        ["line", 142, 112, 72, 134, "orange"],
        ["circle", 72, 134, 5, "orange", "orange"],
        ["text", 42, 148, "NY W75°", "orange", 12, "center"],
        // 日付変更線 180°
        ["dash", 142, 38, 142, 112, "rose"],
        ["text", 142, 28, "日付変更線 180°", "rose", 12, "center"],
        // 自転方向（反時計回り）
        ["path", "M 172 152 A 48 48 0 0 0 188 124", "teal", "transparent"],
        ["arrow", 184, 132, 188, 122, "teal"],

        // 右：計算ルールボックス
        ["rect", 268, 38, 194, 156, "dim", "transparent"],
        ["text", 365, 56, "時差計算 3ステップ", "amber", 13, "center"],
        ["line", 282, 68, 448, 68, "dim"],
        ["text", 280, 88, "① 経度差を出す", "lime", 12, "left"],
        ["text", 288, 104, "同側＝引き算／異側＝足し算", "muted", 12, "left"],
        ["text", 280, 126, "② 15°で割る ＝ 時差(時間)", "sky", 12, "left"],
        ["text", 280, 148, "③ 東は進み(＋)／西は遅れ(−)", "orange", 12, "left"],
        ["text", 280, 174, "日本(E135°) ＝ ロンドン＋9時間", "teal", 12, "left"]
      ]
    },

    // 3. 地形図の読み方（等高線・縮尺・地図記号）とGIS
    "geo-mid-topomap-gis": {
      caption: "等高線の間隔が狭いほど急斜面。GISは地形・道路・浸水想定などのレイヤーを重ねて分析する。",
      shapes: [
        ["text", 240, 18, "等高線と斜面・GISレイヤー構造", "lime", 14, "center"],

        // 左：等高線と断面図
        ["rect", 18, 34, 214, 170, "dim", "transparent"],
        ["text", 125, 48, "等高線（2万5千分の1：主10m/計50m）", "sky", 12, "center"],
        // 等高線ループ（左が急、右がゆるやか）
        ["path", "M 42 104 C 42 74 102 64 188 76 C 216 84 214 126 184 134 C 102 146 42 134 42 104 Z", "teal", "teal-fill"],
        ["path", "M 54 104 C 54 84 96 76 154 84 C 176 90 174 118 152 124 C 96 132 54 124 54 104 Z", "lime", "lime-fill"],
        ["path", "M 66 104 C 66 93 90 88 118 93 C 130 96 130 112 118 115 C 90 120 66 115 66 104 Z", "amber", "amber-fill"],
        ["text", 92, 104, "山頂", "amber", 12, "center"],
        ["arrow", 32, 148, 52, 126, "rose"],
        ["text", 56, 158, "狭い＝急斜面", "rose", 12, "center"],
        ["arrow", 204, 148, 174, 128, "sky"],
        ["text", 174, 158, "広い＝緩斜面", "sky", 12, "center"],
        ["text", 125, 188, "1cm＝250m（5万分の1は500m）", "muted", 12, "center"],

        // 右：GISレイヤー重ね合わせ
        ["rect", 248, 34, 214, 170, "dim", "transparent"],
        ["text", 355, 48, "GIS（地理情報システム）の重ね合わせ", "teal", 12, "center"],
        // 3枚の平行四辺形レイヤー
        ["path", "M 278 86 L 368 68 L 436 86 L 346 104 Z", "rose", "rose-fill"],
        ["text", 356, 86, "浸水・ハザード層", "rose", 12, "center"],
        ["path", "M 278 124 L 368 106 L 436 124 L 346 142 Z", "amber", "amber-fill"],
        ["text", 356, 124, "道路・避難所層", "amber", 12, "center"],
        ["path", "M 278 162 L 368 144 L 436 162 L 346 180 Z", "lime", "lime-fill"],
        ["text", 356, 162, "地形・標高データ層", "lime", 12, "center"],
        ["text", 355, 194, "位置情報を重ねて防災・都市分析", "muted", 12, "center"]
      ]
    },

    // 4. 自然災害とハザードマップ・防災対策
    "geo-hazard-disaster": {
      caption: "地形ごとに災害リスクが異なる。旧河道・後背湿地・埋立地は浸水や液状化に特に注意が必要。",
      shapes: [
        ["text", 240, 18, "地形の成り立ちと自然災害リスク", "lime", 14, "center"],

        // 断面地形（山地→扇状地→台地→後背湿地→自然堤防→川→埋立地→海）
        ["path", "M 18 166 L 18 70 L 76 112 L 130 130 L 186 124 L 222 146 L 266 138 L 288 156 L 310 138 L 352 148 L 408 148 L 418 166 Z", "lime", "lime-fill"],
        // 川と海
        ["path", "M 276 146 L 288 156 L 300 146 Z", "sky", "sky-fill"],
        ["rect", 408, 148, 56, 18, "sky", "sky-fill"],
        ["line", 18, 166, 464, 166, "muted"],

        // 各地点の災害ラベル
        ["text", 48, 56, "山地・急崖", "orange", 12, "center"],
        ["text", 56, 70, "土石流・崖崩れ", "rose", 12, "center"],
        ["arrow", 54, 78, 74, 106, "rose"],

        ["text", 156, 98, "台地", "lime", 12, "center"],
        ["text", 156, 112, "地盤良好", "teal", 12, "center"],

        ["text", 222, 86, "後背湿地", "sky", 12, "center"],
        ["text", 222, 100, "浸水リスク高", "rose", 12, "center"],
        ["arrow", 222, 108, 222, 138, "rose"],

        ["text", 292, 114, "自然堤防", "amber", 12, "center"],
        ["text", 292, 128, "やや微高", "muted", 12, "center"],

        ["text", 386, 92, "三角州・埋立地", "orange", 12, "center"],
        ["text", 386, 106, "液状化・津波", "rose", 12, "center"],
        ["arrow", 386, 114, 386, 142, "rose"],

        // 下部：自助・共助・公助
        ["rect", 24, 176, 134, 28, "teal", "teal-fill"],
        ["text", 91, 190, "自助：備蓄・早期避難", "teal", 12, "center"],
        ["rect", 173, 176, 134, 28, "lime", "lime-fill"],
        ["text", 240, 190, "共助：地域で助け合い", "lime", 12, "center"],
        ["rect", 322, 176, 134, 28, "sky", "sky-fill"],
        ["text", 389, 190, "公助：堤防・警報整備", "sky", 12, "center"]
      ]
    },

    // ==================== 2. 世界の地形（4図） ====================

    // 5. プレート境界と大地形
    "geo-plate-macro-landforms": {
      caption: "プレートの運動が海嶺・海溝・造山帯を生み、3つの大地形はそれぞれ異なる鉱産資源をもたらす。",
      shapes: [
        ["text", 240, 18, "プレート境界と3大地形・資源の対応", "lime", 14, "center"],

        // 上段：プレート断面模式図
        ["rect", 20, 32, 440, 74, "dim", "transparent"],
        // 広がる境界（海嶺）
        ["path", "M 86 96 L 106 66 L 118 66 L 138 96 Z", "orange", "orange-fill"],
        ["arrow", 112, 98, 112, 72, "rose"],
        ["arrow", 96, 78, 56, 78, "amber"],
        ["arrow", 128, 78, 186, 78, "amber"],
        ["text", 112, 48, "広がる境界（海嶺）", "orange", 12, "center"],
        // 狭まる境界（海溝と新期造山帯）
        ["path", "M 186 72 L 296 72 L 336 102 L 318 102 L 288 82 L 186 82 Z", "sky", "sky-fill"],
        ["path", "M 300 72 L 332 48 L 368 44 L 444 64 L 444 96 L 334 96 Z", "lime", "lime-fill"],
        ["arrow", 268, 66, 294, 72, "sky"],
        ["arrow", 392, 66, 356, 66, "lime"],
        ["text", 274, 48, "海溝", "sky", 12, "center"],
        ["text", 382, 48, "狭まる境界（造山帯）", "lime", 12, "center"],

        // 下段：3大地形カード
        ["rect", 20, 118, 138, 86, "sky", "sky-fill"],
        ["text", 89, 136, "安定陸塊", "sky", 13, "center"],
        ["text", 89, 154, "先カンブリア時代", "muted", 12, "center"],
        ["text", 89, 172, "平坦・地震少ない", "text", 12, "center"],
        ["text", 89, 190, "資源：鉄鉱石・金", "amber", 12, "center"],

        ["rect", 171, 118, 138, 86, "teal", "teal-fill"],
        ["text", 240, 136, "古期造山帯", "teal", 13, "center"],
        ["text", 240, 154, "古生代（なだらか）", "muted", 12, "center"],
        ["text", 240, 172, "アパラチア・ウラル", "text", 12, "center"],
        ["text", 240, 190, "資源：石炭が豊富", "amber", 12, "center"],

        ["rect", 322, 118, 138, 86, "rose", "rose-fill"],
        ["text", 391, 136, "新期造山帯", "rose", 13, "center"],
        ["text", 391, 154, "中生代末〜新生代", "muted", 12, "center"],
        ["text", 391, 172, "険しい・火山地震多", "text", 12, "center"],
        ["text", 391, 190, "資源：石油・銅・銀", "amber", 12, "center"]
      ]
    },

    // 6. 河川がつくる小地形（扇状地・氾濫原・三角州）
    "geo-mid-fluvial-landforms": {
      caption: "川の上流から河口へ土砂の粒が細かくなり、扇状地・氾濫原・三角州の順に地形と土地利用が変化する。",
      shapes: [
        ["text", 240, 18, "川がつくる沖積平野（上流 → 中流 → 河口）", "lime", 14, "center"],

        // 山地と河川の鳥瞰レイアウト
        ["path", "M 18 148 L 18 52 L 88 92 L 166 122 L 328 134 L 418 148 Z", "lime", "lime-fill"],
        // 扇状地ゾーン
        ["path", "M 88 92 L 154 78 L 168 128 L 88 122 Z", "amber", "amber-fill"],
        ["text", 126, 62, "扇状地", "amber", 13, "center"],
        ["text", 126, 102, "砂れき", "text", 12, "center"],
        ["text", 126, 146, "果樹園・伏流水", "amber", 12, "center"],
        ["text", 126, 164, "扇端に湧水・集落", "muted", 12, "center"],

        // 氾濫原ゾーン（蛇行川＋自然堤防＋後背湿地）
        ["path", "M 168 104 Q 204 82 238 104 Q 272 126 306 104", "sky", "transparent"],
        ["path", "M 218 82 Q 238 72 254 84", "teal", "transparent"],
        ["text", 246, 62, "氾濫原（中流）", "teal", 13, "center"],
        ["text", 246, 146, "自然堤防＝集落・畑", "teal", 12, "center"],
        ["text", 246, 164, "後背湿地＝水田", "muted", 12, "center"],

        // 三角州ゾーン（分流と海）
        ["path", "M 306 104 L 386 88 L 404 128 L 306 116 Z", "orange", "orange-fill"],
        ["line", 306, 104, 392, 96, "sky"],
        ["line", 306, 104, 396, 118, "sky"],
        ["rect", 402, 74, 60, 74, "sky", "sky-fill"],
        ["text", 432, 112, "海", "sky", 14, "center"],
        ["text", 360, 62, "三角州", "orange", 13, "center"],
        ["text", 366, 146, "細かい泥・低平", "orange", 12, "center"],
        ["text", 366, 164, "水田・大都市発達", "muted", 12, "center"],

        // 下部粒サイズ矢印
        ["arrow", 72, 192, 412, 192, "muted"],
        ["text", 240, 184, "運ばれる土砂の粒：大きい（れき・砂） ──→ 小さい（泥）", "text", 12, "center"]
      ]
    },

    // 7. 海岸地形（リアス海岸・フィヨルド・砂嘴/ラグーン・サンゴ礁）
    "geo-coastal-landforms": {
      caption: "沈水（リアス・フィヨルド）、堆積（砂嘴・ラグーン）、生物作用（サンゴ礁）による代表的海岸地形。",
      shapes: [
        ["text", 240, 18, "代表的な4つの海岸地形", "lime", 14, "center"],

        // 左上：リアス海岸（V字谷が沈水）
        ["rect", 18, 32, 216, 82, "dim", "transparent"],
        ["text", 126, 46, "リアス海岸（V字谷が沈水）", "sky", 12, "center"],
        ["path", "M 32 98 L 78 62 L 126 96 L 174 62 L 220 98", "lime", "lime-fill"],
        ["line", 64, 78, 188, 78, "sky"],
        ["text", 126, 102, "三陸・志摩／養殖・津波注意", "muted", 12, "center"],

        // 右上：フィヨルド（U字谷が沈水）
        ["rect", 246, 32, 216, 82, "dim", "transparent"],
        ["text", 354, 46, "フィヨルド（氷河U字谷が沈水）", "teal", 12, "center"],
        ["path", "M 260 62 L 308 62 L 314 96 L 394 96 L 400 62 L 448 62", "teal", "teal-fill"],
        ["rect", 312, 74, 84, 22, "sky", "sky-fill"],
        ["text", 354, 102, "北欧・チリ南部／深く急崖", "muted", 12, "center"],

        // 左下：砂嘴・砂州・ラグーン
        ["rect", 18, 122, 216, 82, "dim", "transparent"],
        ["text", 126, 136, "砂州・ラグーン（潟湖）", "amber", 12, "center"],
        ["rect", 32, 146, 188, 42, "sky", "sky-fill"],
        ["path", "M 32 146 L 116 146 Q 100 168 32 188 Z", "lime", "lime-fill"],
        ["path", "M 112 148 Q 146 164 114 186", "amber", "transparent"],
        ["text", 104, 168, "潟湖", "teal", 12, "center"],
        ["text", 168, 168, "外海", "sky", 12, "center"],
        ["text", 126, 196, "サロマ湖・天橋立・ヴェネツィア", "muted", 12, "center"],

        // 右下：サンゴ礁（裾礁→堡礁→環礁）
        ["rect", 246, 122, 216, 82, "dim", "transparent"],
        ["text", 354, 136, "サンゴ礁（裾礁→堡礁→環礁）", "orange", 12, "center"],
        ["circle", 290, 168, 15, "orange", "orange-fill"],
        ["circle", 290, 168, 8, "lime", "lime-fill"],
        ["arrow", 310, 168, 326, 168, "muted"],
        ["circle", 354, 168, 17, "orange", "sky-fill"],
        ["circle", 354, 168, 6, "lime", "lime-fill"],
        ["arrow", 376, 168, 392, 168, "muted"],
        ["circle", 418, 168, 17, "orange", "sky-fill"],
        ["text", 354, 196, "温暖20℃以上の浅海（ツバル等）", "muted", 12, "center"]
      ]
    },

    // 8. 乾燥地形・氷河地形・カルスト地形
    "geo-arid-glacial-karst": {
      caption: "風・まれな豪雨（乾燥）、氷河の侵食堆積（寒冷）、石灰岩の溶食（カルスト）がつくる特殊地形。",
      shapes: [
        ["text", 240, 18, "乾燥・氷河・カルストの3大特殊地形", "lime", 14, "center"],

        // 左：乾燥地形（メサ・ビュート・ワジ）
        ["rect", 16, 36, 142, 168, "amber", "transparent"],
        ["text", 87, 52, "乾燥地形", "amber", 13, "center"],
        ["path", "M 24 134 L 40 86 L 86 86 L 100 134 Z", "orange", "orange-fill"],
        ["path", "M 114 134 L 122 96 L 136 96 L 144 134 Z", "amber", "amber-fill"],
        ["line", 22, 134, 150, 134, "amber"],
        ["text", 62, 76, "メサ", "orange", 12, "center"],
        ["text", 129, 86, "ビュート", "amber", 12, "center"],
        ["text", 87, 154, "ワジ（涸れ川）", "text", 12, "center"],
        ["text", 87, 172, "塩湖・砂丘", "muted", 12, "center"],
        ["text", 87, 190, "岩石砂漠が大半", "muted", 12, "center"],

        // 中央：氷河地形（ホルン・カール・U字谷・モレーン）
        ["rect", 169, 36, 142, 168, "sky", "transparent"],
        ["text", 240, 52, "氷河地形", "sky", 13, "center"],
        ["path", "M 178 134 L 210 68 L 228 106 Q 246 122 264 106 L 284 74 L 302 134 Z", "sky", "sky-fill"],
        ["text", 206, 62, "ホルン", "sky", 12, "center"],
        ["text", 246, 98, "U字谷", "text", 12, "center"],
        ["text", 240, 154, "カール（圏谷）", "text", 12, "center"],
        ["text", 240, 172, "モレーン（堆石）", "muted", 12, "center"],
        ["text", 240, 190, "氷食湖（北欧等）", "muted", 12, "center"],

        // 右：カルスト地形（ドリーネ・鍾乳洞）
        ["rect", 322, 36, 142, 168, "teal", "transparent"],
        ["text", 393, 52, "カルスト地形", "teal", 13, "center"],
        ["path", "M 330 88 L 364 88 Q 382 110 400 88 L 456 88 L 456 138 L 330 138 Z", "lime", "lime-fill"],
        ["path", "M 358 118 C 358 106 426 106 426 118 C 426 130 358 130 358 118 Z", "teal", "sky-fill"],
        ["text", 382, 76, "ドリーネ", "lime", 12, "center"],
        ["text", 393, 118, "鍾乳洞", "text", 12, "center"],
        ["text", 393, 154, "石灰岩の溶食", "text", 12, "center"],
        ["text", 393, 172, "秋吉台・平尾台", "muted", 12, "center"],
        ["text", 393, 190, "桂林タワーカルスト", "muted", 12, "center"]
      ]
    },

    // ==================== 3. 世界の気候（4図） ====================

    // 9. 気候因子と大気大循環
    "geo-climate-factors-circulation": {
      caption: "緯度別の気圧帯（赤道低圧帯・亜熱帯高圧帯・亜寒帯低圧帯）と恒常風・季節移動が世界の気候を決める。",
      shapes: [
        ["text", 240, 18, "地球の大気大循環（気圧帯と恒常風）", "lime", 14, "center"],

        // 左：緯度帯図（北極90°〜赤道0°〜南極90°）
        ["rect", 24, 34, 212, 168, "dim", "transparent"],
        // 緯線
        ["line", 24, 118, 236, 118, "rose"],
        ["dash", 24, 78, 236, 78, "amber"],
        ["dash", 24, 158, 236, 158, "amber"],
        ["dash", 24, 52, 236, 52, "sky"],
        ["dash", 24, 184, 236, 184, "sky"],

        // 緯度ラベル
        ["text", 46, 52, "60°N", "sky", 12, "center"],
        ["text", 46, 78, "30°N", "amber", 12, "center"],
        ["text", 46, 118, "赤道 0°", "rose", 12, "center"],
        ["text", 46, 158, "30°S", "amber", 12, "center"],
        ["text", 46, 184, "60°S", "sky", 12, "center"],

        // 恒常風矢印
        ["arrow", 126, 76, 168, 56, "teal"],
        ["text", 184, 66, "偏西風", "teal", 12, "center"],
        ["arrow", 168, 84, 124, 110, "orange"],
        ["text", 188, 98, "北東貿易風", "orange", 12, "center"],
        ["arrow", 168, 152, 124, 126, "orange"],
        ["text", 188, 140, "南東貿易風", "orange", 12, "center"],
        ["arrow", 126, 160, 168, 180, "teal"],
        ["text", 184, 172, "偏西風", "teal", 12, "center"],

        // 右：気圧帯と気候の対応表
        ["rect", 252, 34, 210, 168, "dim", "transparent"],
        ["text", 357, 50, "気圧帯と季節移動の法則", "amber", 13, "center"],
        ["rect", 264, 62, 186, 28, "rose", "rose-fill"],
        ["text", 357, 76, "赤道低圧帯：上昇気流→多雨(Af)", "text", 12, "center"],
        ["rect", 264, 96, 186, 28, "amber", "amber-fill"],
        ["text", 357, 110, "亜熱帯高圧帯：下降→乾燥(BW)", "text", 12, "center"],
        ["rect", 264, 130, 186, 28, "sky", "sky-fill"],
        ["text", 357, 144, "亜寒帯低圧帯：前線→多雨(Cfb)", "text", 12, "center"],
        ["text", 357, 174, "夏に高緯度・冬に低緯度へ移動", "lime", 12, "center"],
        ["text", 357, 192, "→ Aw(夏雨) と Cs(冬雨) を生む", "teal", 12, "center"]
      ]
    },

    // 10. 熱帯（Af/Aw）と乾燥帯（BW/BS）の雨温図
    "geo-mid-tropical-arid-climate": {
      caption: "熱帯(Af/Aw)は年中高温（18℃以上）、乾燥帯(BW/BS)は降水量が極端に少ないのが雨温図の見分け方。",
      shapes: [
        ["text", 240, 18, "熱帯（Af・Aw）と乾燥帯（BW）の雨温図比較", "lime", 14, "center"],

        // 1. Af 熱帯雨林（シンガポール型）
        ["rect", 16, 36, 140, 144, "dim", "transparent"],
        ["text", 86, 50, "Af 熱帯雨林", "teal", 13, "center"],
        ["line", 30, 164, 144, 164, "muted"],
        ["line", 30, 64, 30, 164, "muted"],
        // 降水量バー（年中多い）
        ["rect", 34, 108, 12, 56, "sky", "sky-fill"],
        ["rect", 50, 116, 12, 48, "sky", "sky-fill"],
        ["rect", 66, 112, 12, 52, "sky", "sky-fill"],
        ["rect", 82, 118, 12, 46, "sky", "sky-fill"],
        ["rect", 98, 110, 12, 54, "sky", "sky-fill"],
        ["rect", 114, 104, 12, 60, "sky", "sky-fill"],
        ["rect", 130, 100, 12, 64, "sky", "sky-fill"],
        // 気温線（ほぼ水平27℃）
        ["path", "M 36 82 L 56 80 L 76 79 L 96 80 L 116 81 L 136 82", "rose", "transparent"],
        ["text", 86, 194, "年中27℃・毎日スコール", "muted", 12, "center"],

        // 2. Aw サバナ（バンコク型）
        ["rect", 170, 36, 140, 144, "dim", "transparent"],
        ["text", 240, 50, "Aw サバナ", "lime", 13, "center"],
        ["line", 184, 164, 298, 164, "muted"],
        ["line", 184, 64, 184, 164, "muted"],
        // 降水量バー（夏雨季・冬乾季）
        ["rect", 188, 158, 12, 6, "sky", "sky-fill"],
        ["rect", 204, 148, 12, 16, "sky", "sky-fill"],
        ["rect", 220, 124, 12, 40, "sky", "sky-fill"],
        ["rect", 236, 106, 12, 58, "sky", "sky-fill"],
        ["rect", 252, 98, 12, 66, "sky", "sky-fill"],
        ["rect", 268, 134, 12, 30, "sky", "sky-fill"],
        ["rect", 284, 158, 12, 6, "sky", "sky-fill"],
        // 気温線（年中25〜30℃）
        ["path", "M 190 86 L 210 76 L 230 78 L 250 80 L 270 82 L 290 86", "rose", "transparent"],
        ["text", 240, 194, "夏＝雨季／冬＝乾季", "muted", 12, "center"],

        // 3. BW 砂漠（カイロ型）
        ["rect", 324, 36, 140, 144, "dim", "transparent"],
        ["text", 394, 50, "BW 砂漠気候", "amber", 13, "center"],
        ["line", 338, 164, 452, 164, "muted"],
        ["line", 338, 64, 338, 164, "muted"],
        // 降水量バー（ほぼゼロ）
        ["rect", 342, 160, 12, 4, "sky", "sky-fill"],
        ["rect", 358, 162, 12, 2, "sky", "sky-fill"],
        ["rect", 374, 163, 12, 1, "sky", "sky-fill"],
        ["rect", 390, 163, 12, 1, "sky", "sky-fill"],
        ["rect", 406, 163, 12, 1, "sky", "sky-fill"],
        ["rect", 422, 162, 12, 2, "sky", "sky-fill"],
        ["rect", 438, 160, 12, 4, "sky", "sky-fill"],
        // 気温線（夏高温・冬涼しい）
        ["path", "M 344 114 Q 394 68 444 112", "orange", "transparent"],
        ["text", 394, 194, "年降水250mm未満・日較差大", "muted", 12, "center"]
      ]
    },

    // 11. 温帯（Cfa/Cfb/Cs/Cw）の雨温図4区分
    "geo-temperate-climate": {
      caption: "温帯(C)は4区分。雨の季節（夏雨・冬雨・年中適雨）と気温の年較差で確実に見分ける。",
      shapes: [
        ["text", 240, 18, "温帯（C）4区分の雨温図パターン比較", "lime", 14, "center"],

        // 1. Cfa 温暖湿潤
        ["rect", 14, 36, 108, 152, "dim", "transparent"],
        ["text", 68, 50, "Cfa 温暖湿潤", "lime", 12, "center"],
        ["line", 24, 154, 112, 154, "muted"],
        ["rect", 28, 138, 11, 16, "sky", "sky-fill"],
        ["rect", 42, 124, 11, 30, "sky", "sky-fill"],
        ["rect", 56, 104, 11, 50, "sky", "sky-fill"],
        ["rect", 70, 108, 11, 46, "sky", "sky-fill"],
        ["rect", 84, 122, 11, 32, "sky", "sky-fill"],
        ["rect", 98, 140, 11, 14, "sky", "sky-fill"],
        ["path", "M 28 126 Q 68 62 108 124", "rose", "transparent"],
        ["text", 68, 174, "夏高温多雨・東京", "muted", 12, "center"],

        // 2. Cfb 西岸海洋性
        ["rect", 128, 36, 108, 152, "dim", "transparent"],
        ["text", 182, 50, "Cfb 西岸海洋性", "teal", 12, "center"],
        ["line", 138, 154, 226, 154, "muted"],
        ["rect", 142, 134, 11, 20, "sky", "sky-fill"],
        ["rect", 156, 136, 11, 18, "sky", "sky-fill"],
        ["rect", 170, 136, 11, 18, "sky", "sky-fill"],
        ["rect", 184, 134, 11, 20, "sky", "sky-fill"],
        ["rect", 198, 132, 11, 22, "sky", "sky-fill"],
        ["rect", 212, 132, 11, 22, "sky", "sky-fill"],
        ["path", "M 142 122 Q 182 88 222 120", "orange", "transparent"],
        ["text", 182, 174, "年較差小・ロンドン", "muted", 12, "center"],

        // 3. Cs 地中海性
        ["rect", 242, 36, 108, 152, "dim", "transparent"],
        ["text", 296, 50, "Cs 地中海性", "amber", 12, "center"],
        ["line", 252, 154, 340, 154, "muted"],
        ["rect", 256, 114, 11, 40, "sky", "sky-fill"],
        ["rect", 270, 128, 11, 26, "sky", "sky-fill"],
        ["rect", 284, 148, 11, 6, "sky", "sky-fill"],
        ["rect", 298, 148, 11, 6, "sky", "sky-fill"],
        ["rect", 312, 122, 11, 32, "sky", "sky-fill"],
        ["rect", 326, 110, 11, 44, "sky", "sky-fill"],
        ["path", "M 256 122 Q 296 72 336 120", "rose", "transparent"],
        ["text", 296, 174, "夏乾燥・冬雨ローマ", "muted", 12, "center"],

        // 4. Cw 温暖冬季少雨
        ["rect", 356, 36, 108, 152, "dim", "transparent"],
        ["text", 410, 50, "Cw 冬季少雨", "sky", 12, "center"],
        ["line", 366, 154, 454, 154, "muted"],
        ["rect", 370, 150, 11, 4, "sky", "sky-fill"],
        ["rect", 384, 146, 11, 8, "sky", "sky-fill"],
        ["rect", 398, 96, 11, 58, "sky", "sky-fill"],
        ["rect", 412, 94, 11, 60, "sky", "sky-fill"],
        ["rect", 426, 144, 11, 10, "sky", "sky-fill"],
        ["rect", 440, 150, 11, 4, "sky", "sky-fill"],
        ["path", "M 370 116 Q 410 66 450 114", "orange", "transparent"],
        ["text", 410, 174, "夏集中雨・デリー", "muted", 12, "center"],

        ["text", 240, 202, "※南半球（シドニー・パース・ケープタウン等）は7月が冬で気温曲線が下に凸！", "amber", 12, "center"]
      ]
    },

    // 12. 亜寒帯（Df/Dw）・寒帯（ET/EF）・高山気候（H）
    "geo-subarctic-polar-highland": {
      caption: "亜寒帯(D)は激しい年較差、寒帯(E)は最暖月10℃未満、高山気候(H)は低緯度でも年中涼しい常春。",
      shapes: [
        ["text", 240, 18, "亜寒帯（D）・寒帯（E）・高山気候（H）の雨温図", "lime", 14, "center"],

        // 1. Dw 亜寒帯（ヤクーツク型）
        ["rect", 16, 36, 140, 148, "dim", "transparent"],
        ["text", 86, 50, "Dw 亜寒帯（シベリア）", "sky", 12, "center"],
        ["dash", 30, 114, 144, 114, "dim"],
        ["text", 24, 114, "0℃", "dim", 12, "left"],
        ["line", 30, 166, 144, 166, "muted"],
        ["rect", 40, 161, 12, 5, "sky", "sky-fill"],
        ["rect", 60, 156, 12, 10, "sky", "sky-fill"],
        ["rect", 80, 140, 12, 26, "sky", "sky-fill"],
        ["rect", 100, 144, 12, 22, "sky", "sky-fill"],
        ["rect", 120, 160, 12, 6, "sky", "sky-fill"],
        // 気温：冬−40℃〜夏＋19℃の極端な山
        ["path", "M 34 158 Q 86 64 138 158", "rose", "transparent"],
        ["text", 86, 198, "年較差60℃・タイガ", "muted", 12, "center"],

        // 2. ET ツンドラ（寒帯）
        ["rect", 170, 36, 140, 148, "dim", "transparent"],
        ["text", 240, 50, "ET ツンドラ（寒帯）", "teal", 12, "center"],
        ["dash", 184, 114, 298, 114, "dim"],
        ["line", 184, 166, 298, 166, "muted"],
        ["rect", 194, 160, 12, 6, "sky", "sky-fill"],
        ["rect", 214, 158, 12, 8, "sky", "sky-fill"],
        ["rect", 234, 150, 12, 16, "sky", "sky-fill"],
        ["rect", 254, 152, 12, 14, "sky", "sky-fill"],
        ["rect", 274, 160, 12, 6, "sky", "sky-fill"],
        // 気温：夏のみわずかに0℃超え（10℃未満）
        ["path", "M 188 148 Q 240 104 292 148", "sky", "transparent"],
        ["text", 240, 198, "最暖月0〜10℃・永久凍土", "muted", 12, "center"],

        // 3. H 高山気候（キト型）
        ["rect", 324, 36, 140, 148, "dim", "transparent"],
        ["text", 394, 50, "H 高山気候（アンデス）", "amber", 12, "center"],
        ["dash", 338, 114, 452, 114, "dim"],
        ["line", 338, 166, 452, 166, "muted"],
        ["rect", 346, 134, 12, 32, "sky", "sky-fill"],
        ["rect", 366, 122, 12, 44, "sky", "sky-fill"],
        ["rect", 386, 148, 12, 18, "sky", "sky-fill"],
        ["rect", 406, 130, 12, 36, "sky", "sky-fill"],
        ["rect", 426, 128, 12, 38, "sky", "sky-fill"],
        // 気温：年中13℃前後で横一線
        ["path", "M 342 96 L 394 96 L 446 96", "amber", "transparent"],
        ["text", 394, 198, "年中13℃（常春）・垂直分布", "muted", 12, "center"]
      ]
    },

    // ==================== 4. 世界の農林水産業（4図） ====================

    // 13. ホイットルセー農業区分
    "geo-whittlesey-agriculture": {
      caption: "気候・土壌・市場距離によって世界の主要農業（稲作・混合・酪農・地中海式）が明確に地域分化する。",
      shapes: [
        ["text", 240, 18, "主要4大農業形態：気候と特徴のマトリクス", "lime", 14, "center"],

        ["rect", 20, 36, 212, 76, "lime", "lime-fill"],
        ["text", 126, 54, "アジア式稲作農業", "lime", 13, "center"],
        ["text", 126, 74, "モンスーン（Cfa・Am・Aw）", "text", 12, "center"],
        ["text", 126, 94, "狭い農地・高土地生産性・人口扶養大", "muted", 12, "center"],

        ["rect", 248, 36, 212, 76, "teal", "teal-fill"],
        ["text", 354, 54, "混合農業", "teal", 13, "center"],
        ["text", 354, 74, "西・中欧／米国コーンベルト（Cfb/Df）", "text", 12, "center"],
        ["text", 354, 94, "穀物・飼料栽培 ＋ 豚・肉牛飼育", "muted", 12, "center"],

        ["rect", 20, 124, 212, 76, "sky", "sky-fill"],
        ["text", 126, 142, "酪農", "sky", 13, "center"],
        ["text", 126, 162, "冷涼・氷河土壌・大都市近郊（北欧/NZ）", "text", 12, "center"],
        ["text", 126, 182, "牧草＋乳牛（生乳／遠隔地はバター等）", "muted", 12, "center"],

        ["rect", 248, 124, 212, 76, "amber", "amber-fill"],
        ["text", 354, 142, "地中海式農業", "amber", 13, "center"],
        ["text", 354, 162, "地中海沿岸（Cs：夏乾燥・冬雨）", "text", 12, "center"],
        ["text", 354, 182, "夏＝オリーブ・ぶどう／冬＝小麦", "muted", 12, "center"]
      ]
    },

    // 14. 企業的穀物農業・プランテーション・三大穀物
    "geo-commercial-plantation": {
      caption: "三大穀物（小麦・米・とうもろこし）は栽培気候だけでなく『自給中心か輸出中心か』の貿易構造も異なる。",
      shapes: [
        ["text", 240, 18, "世界の三大穀物と農業形態（自給 vs 商業）", "lime", 14, "center"],

        // 上段：3大穀物カード
        ["rect", 18, 36, 140, 84, "amber", "amber-fill"],
        ["text", 88, 54, "小麦（冷涼・半乾燥）", "amber", 12, "center"],
        ["text", 88, 74, "企業的穀物農業", "text", 12, "center"],
        ["text", 88, 92, "輸出率が高い", "lime", 12, "center"],
        ["text", 88, 108, "露・豪・加・米・仏", "muted", 12, "center"],

        ["rect", 170, 36, 140, 84, "teal", "teal-fill"],
        ["text", 240, 54, "米（高温・多雨）", "teal", 12, "center"],
        ["text", 240, 74, "アジア式稲作農業", "text", 12, "center"],
        ["text", 240, 92, "自給率が高い", "sky", 12, "center"],
        ["text", 240, 108, "印・タイ・越が輸出", "muted", 12, "center"],

        ["rect", 322, 36, 140, 84, "orange", "orange-fill"],
        ["text", 392, 54, "とうもろこし（温暖）", "orange", 12, "center"],
        ["text", 392, 74, "飼料＋バイオ燃料", "text", 12, "center"],
        ["text", 392, 92, "米・中・伯が3強", "amber", 12, "center"],
        ["text", 392, 108, "輸出：米・伯・亜", "muted", 12, "center"],

        // 下段：プランテーション vs 焼畑・遊牧
        ["rect", 18, 132, 214, 72, "rose", "rose-fill"],
        ["text", 125, 150, "プランテーション（輸出特化）", "rose", 12, "center"],
        ["text", 125, 170, "旧植民地×資本×安価な労働力", "text", 12, "center"],
        ["text", 125, 188, "天然ゴム・油やし・カカオ・コーヒー", "muted", 12, "center"],

        ["rect", 248, 132, 214, 72, "lime", "lime-fill"],
        ["text", 355, 150, "伝統的自給農業（焼畑・遊牧）", "lime", 12, "center"],
        ["text", 355, 170, "Af：焼畑（キャッサバ・イモ類）", "text", 12, "center"],
        ["text", 355, 188, "BS：遊牧（羊・やぎ・ラクダ）", "muted", 12, "center"]
      ]
    },

    // 15. 世界の林業と水産業（好漁場3条件・養殖）
    "geo-forestry-fishery": {
      caption: "好漁場は『大陸棚』『潮目』『湧昇流』に形成。現在はEEZ規制下で養殖業（中国が世界1位）が急成長。",
      shapes: [
        ["text", 240, 18, "好漁場の3大条件と林業・水産業の構造", "lime", 14, "center"],

        // 左：好漁場の断面イメージ（大陸棚・湧昇流・潮目）
        ["rect", 18, 34, 252, 170, "dim", "transparent"],
        ["text", 144, 48, "好漁場ができる海のしくみ", "sky", 12, "center"],
        // 海面と海底
        ["rect", 26, 62, 236, 114, "sky", "sky-fill"],
        ["path", "M 26 62 L 46 62 L 64 114 L 146 118 L 182 176 L 26 176 Z", "lime", "lime-fill"],
        ["text", 96, 136, "大陸棚（水深200m未満）", "lime", 12, "center"],
        ["text", 96, 152, "日光が届きプランクトン豊富", "text", 12, "center"],
        // 暖流・寒流の潮目
        ["arrow", 154, 76, 198, 76, "rose"],
        ["arrow", 252, 76, 206, 76, "teal"],
        ["text", 204, 92, "潮目（三陸沖等）", "amber", 12, "center"],
        // 湧昇流
        ["arrow", 196, 166, 196, 114, "teal"],
        ["text", 224, 146, "湧昇流", "teal", 12, "center"],
        ["text", 222, 162, "ペルー沖", "muted", 12, "center"],
        ["text", 144, 192, "200海里EEZで遠洋漁業は縮小", "muted", 12, "center"],

        // 右上：林業比較
        ["rect", 284, 34, 178, 80, "lime", "lime-fill"],
        ["text", 373, 50, "世界の林業（2大森林帯）", "lime", 12, "center"],
        ["text", 373, 70, "冷帯針葉樹：建築材・パルプ", "text", 12, "center"],
        ["text", 373, 86, "（露・加・北欧・米）", "muted", 12, "center"],
        ["text", 373, 102, "熱帯広葉樹：薪炭材・合板", "amber", 12, "center"],

        // 右下：養殖業と環境
        ["rect", 284, 124, 178, 80, "teal", "teal-fill"],
        ["text", 373, 140, "養殖業の急拡大", "teal", 12, "center"],
        ["text", 373, 160, "中国が世界生産の過半数", "text", 12, "center"],
        ["text", 373, 178, "課題：エビ養殖による", "rose", 12, "center"],
        ["text", 373, 194, "マングローブ林の伐採", "rose", 12, "center"]
      ]
    },

    // 16. 食料問題・フードマイレージと緑の革命
    "geo-mid-food-problem": {
      caption: "食料の偏在（飢餓と食品ロス）、遠距離輸入のフードマイレージ、緑の革命の光と影を整理する。",
      shapes: [
        ["text", 240, 18, "世界の食料問題：フードマイレージと緑の革命", "lime", 14, "center"],

        // 上段：食料の偏在（途上国 vs 先進国）
        ["rect", 18, 36, 206, 68, "rose", "rose-fill"],
        ["text", 121, 54, "発展途上国の一部（飢餓）", "rose", 12, "center"],
        ["text", 121, 74, "貧困・干ばつ・紛争で栄養不足", "text", 12, "center"],
        ["text", 121, 92, "サハラ以南アフリカ・南アジア", "muted", 12, "center"],

        ["rect", 256, 36, 206, 68, "sky", "sky-fill"],
        ["text", 359, 54, "先進国（飽食・食品ロス）", "sky", 12, "center"],
        ["text", 359, 74, "大量の輸入＋食べ残し・廃棄", "text", 12, "center"],
        ["text", 359, 92, "肉食化による飼料穀物の急増", "muted", 12, "center"],

        ["arrow", 226, 70, 254, 70, "amber"],
        ["arrow", 254, 70, 226, 70, "amber"],

        // 下左：フードマイレージ
        ["rect", 18, 116, 214, 88, "amber", "amber-fill"],
        ["text", 125, 134, "フードマイレージ（日本は世界最大級）", "amber", 12, "center"],
        ["text", 125, 154, "輸入量(t) × 輸送距離(km)", "text", 13, "center"],
        ["text", 125, 174, "長距離輸送ほどCO₂排出が増大", "muted", 12, "center"],
        ["text", 125, 192, "対策：地産地消・食品ロス削減", "lime", 12, "center"],

        // 下右：緑の革命
        ["rect", 248, 116, 214, 88, "teal", "teal-fill"],
        ["text", 355, 134, "緑の革命（高収量品種の導入）", "teal", 12, "center"],
        ["text", 355, 154, "○：アジアの米・小麦収量が急増", "lime", 12, "center"],
        ["text", 355, 174, "×：大農家と貧農の格差拡大", "rose", 12, "center"],
        ["text", 355, 192, "×：地下水枯渇・塩類集積", "orange", 12, "center"]
      ]
    },

    // ==================== 5. 資源・エネルギーと工業立地（4図） ====================

    // 17. 化石燃料と鉱産資源の分布
    "geo-mineral-fossil-resources": {
      caption: "主要資源の分布は大地形と強く結びつく。アルミ精錬は原料産地でなく安価な電力地域へ立地する。",
      shapes: [
        ["text", 240, 18, "主要エネルギー・鉱産資源の偏在マップ", "lime", 14, "center"],

        // 5行の資源バー表
        ["rect", 20, 34, 440, 30, "orange", "orange-fill"],
        ["text", 84, 49, "石油（原油）", "orange", 12, "center"],
        ["text", 296, 49, "中東（埋蔵約半分・OPEC）・米国（シェール）・ロシア", "text", 12, "center"],

        ["rect", 20, 68, 440, 30, "sky", "sky-fill"],
        ["text", 84, 83, "天然ガス", "sky", 12, "center"],
        ["text", 296, 83, "米国・ロシア・イラン・カタール・豪（LNGタンカー）", "text", 12, "center"],

        ["rect", 20, 102, 440, 30, "teal", "teal-fill"],
        ["text", 84, 117, "石炭（古期）", "teal", 12, "center"],
        ["text", 296, 117, "中国・インド・豪州・インドネシア（偏在小さくCO₂多）", "text", 12, "center"],

        ["rect", 20, 136, 440, 30, "lime", "lime-fill"],
        ["text", 84, 151, "鉄鉱石（安定）", "lime", 12, "center"],
        ["text", 296, 151, "豪州西部・ブラジル・中国・インド（先カンブリア層）", "text", 12, "center"],

        ["rect", 20, 170, 440, 34, "rose", "rose-fill"],
        ["text", 84, 187, "非鉄・希少金属", "rose", 12, "center"],
        ["text", 296, 181, "銅：チリ・ペルー ／ リチウム：豪・チリ ／ コバルト：コンゴ民主", "text", 12, "center"],
        ["text", 296, 196, "ボーキサイト（熱帯）→ 精錬は安価な電力国（加・北欧・中東）", "amber", 12, "center"]
      ]
    },

    // 18. 発電構成と再生可能エネルギー（4か国横棒比較）
    "geo-mid-power-renewables": {
      caption: "国別の発電構成（帯グラフ）はその国の自然地形・資源・エネルギー政策をそのまま反映する。",
      shapes: [
        ["text", 240, 18, "主要国の発電構成（電源ミックス）比較", "lime", 14, "center"],

        // 凡例
        ["rect", 34, 32, 12, 10, "orange", "orange-fill"],
        ["text", 68, 37, "火力", "orange", 12, "left"],
        ["rect", 118, 32, 12, 10, "sky", "sky-fill"],
        ["text", 136, 37, "水力", "sky", 12, "left"],
        ["rect", 186, 32, 12, 10, "rose", "rose-fill"],
        ["text", 204, 37, "原子力", "rose", 12, "left"],
        ["rect", 268, 32, 12, 10, "lime", "lime-fill"],
        ["text", 286, 37, "太陽光・風力・地熱等", "lime", 12, "left"],

        // 日本（火力約70%・再エネ約22%・原子力約8%）
        ["text", 64, 68, "日本", "text", 13, "center"],
        ["rect", 114, 56, 232, 24, "orange", "orange-fill"],
        ["text", 230, 68, "火力 約7割（LNG・石炭）", "orange", 12, "center"],
        ["rect", 346, 56, 26, 24, "rose", "rose-fill"],
        ["rect", 372, 56, 28, 24, "sky", "sky-fill"],
        ["rect", 400, 56, 54, 24, "lime", "lime-fill"],
        ["text", 427, 68, "再エネ", "lime", 12, "center"],

        // ノルウェー（水力約90%＋風力）
        ["text", 64, 106, "ノルウェー", "text", 13, "center"],
        ["rect", 114, 94, 302, 24, "sky", "sky-fill"],
        ["text", 265, 106, "水力 約9割（フィヨルド急崖）", "sky", 12, "center"],
        ["rect", 416, 94, 38, 24, "lime", "lime-fill"],

        // フランス（原子力約65%・水力/再エネ）
        ["text", 64, 144, "フランス", "text", 13, "center"],
        ["rect", 114, 132, 224, 24, "rose", "rose-fill"],
        ["text", 226, 144, "原子力 約6〜7割", "rose", 12, "center"],
        ["rect", 338, 132, 42, 24, "sky", "sky-fill"],
        ["rect", 380, 132, 48, 24, "lime", "lime-fill"],
        ["rect", 428, 132, 26, 24, "orange", "orange-fill"],

        // デンマーク（風力中心の再エネ約8割）
        ["text", 64, 182, "デンマーク", "text", 13, "center"],
        ["rect", 114, 170, 268, 24, "lime", "lime-fill"],
        ["text", 248, 182, "風力・バイオマス等 約8割（偏西風）", "lime", 12, "center"],
        ["rect", 382, 170, 72, 24, "orange", "orange-fill"],
        ["text", 418, 182, "火力", "orange", 12, "center"]
      ]
    },

    // 19. 工業立地論（ウェーバー）と世界の工業地域
    "geo-weber-industrial-regions": {
      caption: "ウェーバー立地三角形で輸送費最小点を求め、原料指向・市場指向・臨海型・臨空型へ立地が変化する。",
      shapes: [
        ["text", 240, 18, "ウェーバー工業立地論と工業立地の歴史変化", "lime", 14, "center"],

        // 左：ウェーバー立地三角形
        ["rect", 18, 34, 206, 170, "dim", "transparent"],
        ["text", 121, 50, "ウェーバーの立地三角形", "amber", 12, "center"],
        ["path", "M 121 68 L 48 164 L 194 164 Z", "teal", "teal-fill"],
        ["circle", 121, 68, 6, "amber", "amber"],
        ["text", 162, 74, "消費市場", "amber", 12, "center"],
        ["circle", 48, 164, 6, "orange", "orange"],
        ["text", 56, 180, "原料産地A", "orange", 12, "center"],
        ["circle", 194, 164, 6, "sky", "sky"],
        ["text", 182, 180, "原料産地B", "sky", 12, "center"],
        ["circle", 121, 132, 6, "rose", "rose"],
        ["line", 121, 68, 121, 132, "muted"],
        ["line", 48, 164, 121, 132, "muted"],
        ["line", 194, 164, 121, 132, "muted"],
        ["text", 121, 148, "輸送費最小点", "rose", 12, "center"],
        ["text", 121, 196, "＋労働費・集積の利益で移動", "muted", 12, "center"],

        // 右：4タイプの立地変化
        ["rect", 238, 34, 224, 38, "orange", "orange-fill"],
        ["text", 350, 48, "① 原料立地型（セメント・旧製鉄）", "orange", 12, "center"],
        ["text", 350, 64, "ルール炭田・ピッツバーグ（重量減損）", "text", 12, "center"],

        ["rect", 238, 78, 224, 38, "sky", "sky-fill"],
        ["text", 350, 92, "② 臨海型（資源輸入・港湾立地）", "sky", 12, "center"],
        ["text", 350, 108, "日本太平洋ベルト・韓国浦項・上海", "text", 12, "center"],

        ["rect", 238, 122, 224, 38, "amber", "amber-fill"],
        ["text", 350, 136, "③ 市場指向型（飲料・パン・印刷）", "amber", 12, "center"],
        ["text", 350, 152, "製品が重い・腐敗しやすい・大都市近く", "text", 12, "center"],

        ["rect", 238, 166, 224, 38, "lime", "lime-fill"],
        ["text", 350, 180, "④ 臨空型・頭脳立地（先端産業）", "lime", 12, "center"],
        ["text", 350, 196, "シリコンバレー・九州IC・空港周辺", "text", 12, "center"]
      ]
    },

    // 20. 自動車・ICT・半導体産業のグローバル立地変化
    "geo-auto-ict-semiconductor": {
      caption: "多国籍企業は設計・装置・製造・組立を最適地へ分散させる国際分業（サプライチェーン）を構築している。",
      shapes: [
        ["text", 240, 18, "半導体・自動車産業のグローバル国際分業", "lime", 14, "center"],

        // 上段：半導体の水平分業フロー
        ["text", 240, 38, "半導体の国際サプライチェーン（水平分業）", "sky", 12, "center"],
        ["rect", 18, 48, 100, 56, "sky", "sky-fill"],
        ["text", 68, 66, "設計・ファブレス", "sky", 12, "center"],
        ["text", 68, 86, "米国（Apple等）", "text", 12, "center"],

        ["arrow", 120, 76, 136, 76, "amber"],

        ["rect", 138, 48, 104, 56, "teal", "teal-fill"],
        ["text", 190, 66, "露光装置・素材", "teal", 12, "center"],
        ["text", 190, 86, "オランダ・日本", "text", 12, "center"],

        ["arrow", 244, 76, 260, 76, "amber"],

        ["rect", 262, 48, 98, 56, "lime", "lime-fill"],
        ["text", 311, 66, "受託製造(前工程)", "lime", 12, "center"],
        ["text", 311, 86, "台湾TSMC・韓国", "text", 12, "center"],

        ["arrow", 362, 76, 378, 76, "amber"],

        ["rect", 380, 48, 84, 56, "orange", "orange-fill"],
        ["text", 422, 66, "組立(EMS)", "orange", 12, "center"],
        ["text", 422, 86, "中国・東南亜", "text", 12, "center"],

        // 下段：自動車の地域経済統合シフト
        ["text", 240, 122, "自動車産業の現地生産・低賃金近隣国シフトとEV化", "amber", 12, "center"],
        ["rect", 18, 134, 140, 68, "amber", "amber-fill"],
        ["text", 88, 152, "北米（USMCA）", "amber", 12, "center"],
        ["text", 88, 170, "米国市場 ← メキシコ", "text", 12, "center"],
        ["text", 88, 188, "関税ゼロ＋低賃金", "muted", 12, "center"],

        ["rect", 170, 134, 140, 68, "teal", "teal-fill"],
        ["text", 240, 152, "欧州（EU域内）", "teal", 12, "center"],
        ["text", 240, 170, "西欧市場 ← 東欧", "text", 12, "center"],
        ["text", 240, 188, "チェコ・スロバキア等", "muted", 12, "center"],

        ["rect", 322, 134, 140, 68, "rose", "rose-fill"],
        ["text", 392, 152, "アジア・EV急成長", "rose", 12, "center"],
        ["text", 392, 170, "中国1位・タイ・印", "text", 12, "center"],
        ["text", 392, 188, "日米欧で半導体回帰も", "muted", 12, "center"]
      ]
    },

    // ==================== 6. 人口・都市・村落と生活文化（4図） ====================

    // 21. 人口転換モデルと人口ピラミッド3型
    "geo-demographic-transition": {
      caption: "死亡率が先に低下し出生率が遅れて低下するため第2〜3段階で人口が急増。ピラミッドも3型へ推移する。",
      shapes: [
        ["text", 240, 18, "人口転換モデル（4段階）と人口ピラミッド3型", "lime", 14, "center"],

        // 左：人口転換曲線
        ["rect", 16, 34, 240, 170, "dim", "transparent"],
        ["line", 36, 176, 244, 176, "muted"],
        ["line", 36, 46, 36, 176, "muted"],
        ["dash", 84, 46, 84, 176, "dim"],
        ["dash", 142, 46, 142, 176, "dim"],
        ["dash", 196, 46, 196, 176, "dim"],
        // 自然増加ゾーン（塗り）
        ["path", "M 84 72 L 138 74 C 166 84 184 128 202 146 L 202 148 C 166 150 132 146 84 78 Z", "transparent", "lime-fill"],
        // 出生率（オレンジ）
        ["path", "M 40 70 L 132 72 C 160 76 178 124 200 144 L 240 150", "orange", "transparent"],
        // 死亡率（スカイ）
        ["path", "M 40 76 L 82 76 C 102 92 118 136 142 146 L 202 148 L 240 142", "sky", "transparent"],
        ["text", 112, 60, "出生率", "orange", 12, "center"],
        ["text", 114, 158, "死亡率", "sky", 12, "center"],
        ["text", 136, 112, "人口急増", "lime", 12, "center"],
        ["text", 60, 190, "1段階", "muted", 12, "center"],
        ["text", 113, 190, "2段階", "lime", 12, "center"],
        ["text", 169, 190, "3段階", "teal", 12, "center"],
        ["text", 220, 190, "4段階", "rose", 12, "center"],

        // 右：人口ピラミッド3型（富士山型・つり鐘型・つぼ型）
        ["rect", 266, 34, 198, 170, "dim", "transparent"],
        ["text", 365, 48, "人口ピラミッド3型（男｜女）", "amber", 12, "center"],

        // 富士山型
        ["path", "M 304 72 L 274 160 L 334 160 Z", "lime", "lime-fill"],
        ["line", 304, 72, 304, 160, "dim"],
        ["text", 304, 176, "富士山型", "lime", 12, "center"],
        ["text", 304, 192, "多産少死", "muted", 12, "center"],

        // つり鐘型
        ["path", "M 366 72 Q 388 94 388 160 L 344 160 Q 344 94 366 72 Z", "teal", "teal-fill"],
        ["line", 366, 72, 366, 160, "dim"],
        ["text", 366, 176, "つり鐘型", "teal", 12, "center"],
        ["text", 366, 192, "人口安定", "muted", 12, "center"],

        // つぼ型
        ["path", "M 428 72 Q 452 98 446 126 Q 440 146 438 160 L 418 160 Q 416 146 410 126 Q 404 98 428 72 Z", "rose", "rose-fill"],
        ["line", 428, 72, 428, 160, "dim"],
        ["text", 428, 176, "つぼ型", "rose", 12, "center"],
        ["text", 428, 192, "少子高齢", "muted", 12, "center"]
      ]
    },

    // 22. 人口移動・少子高齢化と発展途上国の人口爆発
    "geo-migration-aging-explosion": {
      caption: "国際労働移動は途上国から欧米・湾岸産油国へ向かい、湾岸諸国では男性出稼ぎ層が突出したピラミッドになる。",
      shapes: [
        ["text", 240, 18, "国際人口移動の流れと特殊ピラミッド（湾岸産油国）", "lime", 14, "center"],

        // 左：主な国際労働移動の矢印図
        ["rect", 16, 34, 272, 170, "dim", "transparent"],
        ["text", 152, 50, "現代の主な国際労働移動ルート", "sky", 12, "center"],

        ["rect", 26, 64, 108, 28, "orange", "orange-fill"],
        ["text", 80, 78, "中南米(ヒスパニック)", "orange", 12, "center"],
        ["arrow", 136, 78, 170, 78, "amber"],
        ["rect", 174, 64, 104, 28, "sky", "sky-fill"],
        ["text", 226, 78, "アメリカ・カナダ", "sky", 12, "center"],

        ["rect", 26, 102, 108, 28, "amber", "amber-fill"],
        ["text", 80, 116, "北アフリカ・東欧", "amber", 12, "center"],
        ["arrow", 136, 116, 170, 116, "amber"],
        ["rect", 174, 102, 104, 28, "teal", "teal-fill"],
        ["text", 226, 116, "西欧（独・仏・英）", "teal", 12, "center"],

        ["rect", 26, 140, 108, 28, "lime", "lime-fill"],
        ["text", 80, 154, "南・東南アジア", "lime", 12, "center"],
        ["arrow", 136, 154, 170, 154, "amber"],
        ["rect", 174, 140, 104, 28, "rose", "rose-fill"],
        ["text", 226, 154, "湾岸産油国・日本", "rose", 12, "center"],

        ["text", 152, 188, "＋高度IT人材の『頭脳流出』・紛争難民の増加", "muted", 12, "center"],

        // 右：湾岸産油国（UAE・カタール）の突出ピラミッド
        ["rect", 298, 34, 166, 170, "dim", "transparent"],
        ["text", 381, 50, "UAE・カタール型ピラミッド", "rose", 12, "center"],
        ["line", 394, 64, 394, 168, "muted"],
        ["text", 346, 68, "男（出稼ぎ多）", "sky", 12, "center"],
        ["text", 426, 68, "女", "rose", 12, "center"],
        // 棒グラフ（男20-40代が極端に突出）
        ["rect", 384, 78, 10, 12, "sky", "sky-fill"],
        ["rect", 394, 78, 8, 12, "rose", "rose-fill"],
        ["rect", 348, 94, 46, 14, "sky", "sky-fill"],
        ["rect", 394, 94, 18, 14, "rose", "rose-fill"],
        ["rect", 314, 112, 80, 16, "amber", "amber-fill"],
        ["rect", 394, 112, 24, 16, "rose", "rose-fill"],
        ["rect", 330, 132, 64, 14, "sky", "sky-fill"],
        ["rect", 394, 132, 22, 14, "rose", "rose-fill"],
        ["rect", 374, 150, 20, 14, "sky", "sky-fill"],
        ["rect", 394, 150, 18, 14, "rose", "rose-fill"],
        ["text", 381, 186, "20〜40代男性が極端に突出", "amber", 12, "center"]
      ]
    },

    // 23. 都市の内部構造と村落形態（集村・散村）
    "geo-urban-rural-structure": {
      caption: "都市はCBDを中心に同心円状に構造分化し、村落は水利用や防衛・開拓様式によって集村・散村に分かれる。",
      shapes: [
        ["text", 240, 18, "都市の内部構造（CBD・郊外）と村落形態", "lime", 14, "center"],

        // 左：都市の同心円構造
        ["rect", 16, 34, 214, 170, "dim", "transparent"],
        ["text", 123, 48, "大都市の内部構造", "sky", 12, "center"],
        ["circle", 123, 122, 64, "lime", "lime-fill"],
        ["circle", 123, 122, 42, "teal", "teal-fill"],
        ["circle", 123, 122, 20, "rose", "rose-fill"],
        ["text", 123, 122, "CBD", "text", 12, "center"],
        ["text", 123, 90, "住宅・遷移帯", "teal", 12, "center"],
        ["text", 123, 66, "郊外・スプロール", "lime", 12, "center"],
        ["text", 123, 194, "都心回帰／途上国はスラム拡大", "muted", 12, "center"],

        // 右：村落形態（集村 vs 散村）
        ["rect", 242, 34, 222, 170, "dim", "transparent"],
        ["text", 353, 48, "村落形態：集村 と 散村", "amber", 12, "center"],

        // 集村（塊村＋路村）
        ["rect", 252, 60, 98, 102, "teal", "transparent"],
        ["text", 301, 74, "集村（塊村・路村）", "teal", 12, "center"],
        ["rect", 282, 92, 10, 10, "amber", "amber-fill"],
        ["rect", 296, 88, 10, 10, "amber", "amber-fill"],
        ["rect", 310, 96, 10, 10, "amber", "amber-fill"],
        ["rect", 288, 106, 10, 10, "amber", "amber-fill"],
        ["rect", 302, 110, 10, 10, "amber", "amber-fill"],
        ["text", 301, 134, "共同作業・防衛", "text", 12, "center"],
        ["text", 301, 150, "用水管理に有利", "muted", 12, "center"],

        // 散村（砺波平野・タウンシップ）
        ["rect", 358, 60, 98, 102, "lime", "transparent"],
        ["text", 407, 74, "散村（分散立地）", "lime", 12, "center"],
        ["line", 362, 106, 452, 106, "dim"],
        ["line", 407, 84, 407, 132, "dim"],
        ["rect", 374, 88, 10, 10, "orange", "orange-fill"],
        ["rect", 422, 90, 10, 10, "orange", "orange-fill"],
        ["rect", 378, 114, 10, 10, "orange", "orange-fill"],
        ["rect", 426, 116, 10, 10, "orange", "orange-fill"],
        ["text", 407, 140, "砺波平野カイニョ", "text", 12, "center"],
        ["text", 407, 154, "米国タウンシップ", "muted", 12, "center"],

        ["text", 353, 188, "首位都市＝プライメイトシティ（バンコク等）", "amber", 12, "center"]
      ]
    },

    // 24. 世界の宗教と言語・民族
    "geo-mid-religions-languages": {
      caption: "4大宗教（キリスト教・イスラーム・仏教・ヒンドゥー教）の分布地域と食のタブー・建築文化を対比する。",
      shapes: [
        ["text", 240, 18, "世界の主要4宗教：分布・建築・食文化の比較", "lime", 14, "center"],

        ["rect", 18, 36, 214, 78, "sky", "sky-fill"],
        ["text", 125, 52, "キリスト教（世界最多）", "sky", 13, "center"],
        ["text", 125, 70, "欧米・オセアニア・フィリピン", "text", 12, "center"],
        ["text", 125, 86, "カトリック(南欧/中南米)・プロテスタント", "muted", 12, "center"],
        ["text", 125, 102, "正教会(露/東欧) ／ 日曜礼拝・教会", "muted", 12, "center"],

        ["rect", 248, 36, 214, 78, "lime", "lime-fill"],
        ["text", 355, 52, "イスラーム（急増中）", "lime", 13, "center"],
        ["text", 355, 70, "西アジア・北アフリカ・インドネシア", "text", 12, "center"],
        ["text", 355, 86, "豚肉・飲酒を禁止（ハラル）／断食月", "amber", 12, "center"],
        ["text", 355, 102, "聖地メッカへ1日5回礼拝・モスク", "muted", 12, "center"],

        ["rect", 18, 124, 214, 78, "amber", "amber-fill"],
        ["text", 125, 140, "仏教（インド発祥→東・東南亜）", "amber", 13, "center"],
        ["text", 125, 158, "タイ・ミャンマー（上座部仏教）", "text", 12, "center"],
        ["text", 125, 174, "日本・中国・韓国（大乗仏教）", "text", 12, "center"],
        ["text", 125, 190, "チベット仏教・寺院や仏塔", "muted", 12, "center"],

        ["rect", 248, 124, 214, 78, "orange", "orange-fill"],
        ["text", 355, 140, "ヒンドゥー教（民族宗教）", "orange", 13, "center"],
        ["text", 355, 158, "インドの約8割・ネパール", "text", 12, "center"],
        ["text", 355, 174, "牛を神聖視（牛肉を食べない）", "rose", 12, "center"],
        ["text", 355, 190, "ガンジス川の沐浴・カーストの伝統", "muted", 12, "center"]
      ]
    },

    // ==================== 7. 貿易・交通・地球環境問題（3図） ====================

    // 25. 国際貿易・地域経済統合と交通手段
    "geo-trade-blocs-transport": {
      caption: "大量輸送の海運と高速高付加価値の航空を使い分け、EU・USMCA・ASEAN・RCEPなど地域統合が進む。",
      shapes: [
        ["text", 240, 18, "主要地域経済統合と輸送手段の使い分け", "lime", 14, "center"],

        // 上段：4大地域経済統合
        ["rect", 16, 36, 104, 74, "sky", "sky-fill"],
        ["text", 68, 52, "EU（27か国）", "sky", 12, "center"],
        ["text", 68, 70, "単一市場・ユーロ", "text", 12, "center"],
        ["text", 68, 86, "最も深い統合", "lime", 12, "center"],
        ["text", 68, 100, "英は2020離脱", "muted", 12, "center"],

        ["rect", 130, 36, 104, 74, "amber", "amber-fill"],
        ["text", 182, 52, "USMCA", "amber", 12, "center"],
        ["text", 182, 70, "米・メキシコ・加", "text", 12, "center"],
        ["text", 182, 86, "旧NAFTA改称", "muted", 12, "center"],
        ["text", 182, 100, "北米自由貿易圏", "muted", 12, "center"],

        ["rect", 244, 36, 104, 74, "teal", "teal-fill"],
        ["text", 296, 52, "ASEAN(10)", "teal", 12, "center"],
        ["text", 296, 70, "東南アジア連合", "text", 12, "center"],
        ["text", 296, 86, "AFTAで関税削減", "muted", 12, "center"],
        ["text", 296, 100, "世界の生産拠点", "muted", 12, "center"],

        ["rect", 358, 36, 106, 74, "lime", "lime-fill"],
        ["text", 411, 52, "RCEP / CPTPP", "lime", 12, "center"],
        ["text", 411, 70, "日中韓+ASEAN+豪NZ", "text", 12, "center"],
        ["text", 411, 86, "世界最大GDP規模", "amber", 12, "center"],
        ["text", 411, 100, "広域EPA", "muted", 12, "center"],

        // 下段：海上輸送 vs 航空輸送
        ["rect", 16, 122, 218, 82, "sky", "transparent"],
        ["text", 125, 138, "海上輸送（重量ベース99%）", "sky", 12, "center"],
        ["text", 125, 158, "コンテナ船・タンカー・ばら積み船", "text", 12, "center"],
        ["text", 125, 176, "安価で大量（原油・鉄鉱石・穀物）", "muted", 12, "center"],
        ["text", 125, 194, "要衝：スエズ・パナマ・マラッカ海峡", "amber", 12, "center"],

        ["rect", 246, 122, 218, 82, "orange", "transparent"],
        ["text", 355, 138, "航空輸送（金額ベースで高比率）", "orange", 12, "center"],
        ["text", 355, 158, "高速だが高運賃 → 軽量・高価・生鮮", "text", 12, "center"],
        ["text", 355, 176, "半導体・精密機器・医薬品・切花", "muted", 12, "center"],
        ["text", 355, 194, "成田・香港・メンフィスなどハブ空港", "teal", 12, "center"]
      ]
    },

    // 26. 地球環境問題（5大問題と国際条約）
    "geo-global-environment": {
      caption: "5つの地球環境問題は『原因・被害地域・国際条約』を1セットで押さえるのが整理のコツ。",
      shapes: [
        ["text", 240, 18, "5大地球環境問題：原因・地域・国際条約", "lime", 14, "center"],

        ["rect", 18, 34, 444, 30, "rose", "rose-fill"],
        ["text", 84, 49, "地球温暖化", "rose", 12, "center"],
        ["text", 298, 49, "CO₂等増加 → ツバル海面上昇・極端気象 ／ パリ協定（全参加国）", "text", 12, "center"],

        ["rect", 18, 68, 444, 30, "amber", "amber-fill"],
        ["text", 84, 83, "砂漠化・塩害", "amber", 12, "center"],
        ["text", 298, 83, "過放牧・過耕作・薪伐採 → サヘル・アラル海縮小・塩類集積", "text", 12, "center"],

        ["rect", 18, 102, 444, 30, "lime", "lime-fill"],
        ["text", 84, 117, "熱帯林減少", "lime", 12, "center"],
        ["text", 298, 117, "牧場・大豆畑（アマゾン）・アブラヤシ農園（東南亜）・焼畑過剰", "text", 12, "center"],

        ["rect", 18, 136, 444, 30, "orange", "orange-fill"],
        ["text", 84, 151, "酸性雨", "orange", 12, "center"],
        ["text", 298, 151, "SOx・NOxの越境汚染 → 北欧・独・北米・東アジアで森林枯死", "text", 12, "center"],

        ["rect", 18, 170, 444, 32, "sky", "sky-fill"],
        ["text", 84, 186, "オゾン層破壊", "sky", 12, "center"],
        ["text", 298, 186, "フロン類 → 南極オゾンホール ／ モントリオール議定書で回復中", "teal", 12, "center"]
      ]
    },

    // 27. 南北問題・SDGs・フェアトレードと持続可能な社会
    "geo-north-south-sdgs": {
      caption: "南北問題に加え途上国間の南南問題も拡大。ODA・フェアトレード・SDGsで持続可能な社会を目指す。",
      shapes: [
        ["text", 240, 18, "南北・南南問題の構造とSDGs・フェアトレード", "lime", 14, "center"],

        // 左：格差の3層ピラミッド構造
        ["rect", 18, 36, 212, 168, "dim", "transparent"],
        ["text", 124, 52, "世界経済の格差構造", "amber", 12, "center"],

        ["rect", 34, 64, 180, 34, "sky", "sky-fill"],
        ["text", 124, 76, "北：先進国（高所得）", "sky", 12, "center"],
        ["text", 124, 91, "工業品・ICT・金融を輸出", "muted", 12, "center"],

        ["arrow", 124, 100, 124, 114, "rose"],
        ["text", 184, 107, "南北問題", "rose", 12, "center"],

        ["rect", 34, 116, 180, 34, "teal", "teal-fill"],
        ["text", 124, 128, "新興国（BRICS・ASEAN等）", "teal", 12, "center"],
        ["text", 124, 143, "工業化で急成長", "muted", 12, "center"],

        ["arrow", 124, 152, 124, 164, "orange"],
        ["text", 184, 158, "南南問題", "orange", 12, "center"],

        ["rect", 34, 166, 180, 30, "rose", "rose-fill"],
        ["text", 124, 181, "後発開発途上国(LDC：貧困)", "rose", 12, "center"],

        // 右：解決アプローチ（SDGs・フェアトレード・循環経済）
        ["rect", 244, 36, 218, 168, "dim", "transparent"],
        ["text", 353, 52, "持続可能な社会への3つの柱", "lime", 12, "center"],

        ["rect", 256, 66, 194, 38, "lime", "lime-fill"],
        ["text", 353, 79, "SDGs（2030年・17目標）", "lime", 12, "center"],
        ["text", 353, 95, "先進国も含め『誰一人取り残さない』", "text", 12, "center"],

        ["rect", 256, 112, 194, 38, "amber", "amber-fill"],
        ["text", 353, 125, "フェアトレード（公正貿易）", "amber", 12, "center"],
        ["text", 353, 141, "適正価格で生産者の自立・環境を守る", "text", 12, "center"],

        ["rect", 256, 158, 194, 38, "teal", "teal-fill"],
        ["text", 353, 171, "ODA・NGO・循環型経済(3R)", "teal", 12, "center"],
        ["text", 353, 187, "技術協力＋脱炭素・エシカル消費", "text", 12, "center"]
      ]
    },

    // ==================== 8. アジア・ヨーロッパ・アメリカの地誌（4図） ====================

    // 28. 東アジアと東南アジアの自然・経済
    "geo-mid-east-se-asia": {
      caption: "中国は年降水量1000mmを境に北＝畑作・南＝稲作、西＝乾燥。ASEANは宗教多様性と工業化が特徴。",
      shapes: [
        ["text", 240, 18, "東アジア（中国・韓国）と東南アジア（ASEAN）の構造", "lime", 14, "center"],

        // 左：中国の東西・南北区分模式図
        ["rect", 16, 36, 224, 168, "dim", "transparent"],
        ["text", 128, 50, "中国の地域構造（東西・南北差）", "amber", 12, "center"],
        // 西部（乾燥・高原）
        ["rect", 24, 62, 74, 114, "amber", "amber-fill"],
        ["text", 61, 96, "西部", "amber", 13, "center"],
        ["text", 61, 116, "乾燥・高原", "text", 12, "center"],
        ["text", 61, 134, "遊牧・資源", "muted", 12, "center"],
        ["text", 61, 152, "人口希薄", "muted", 12, "center"],
        // 東部北（畑作）
        ["rect", 100, 62, 130, 56, "orange", "orange-fill"],
        ["text", 165, 80, "華北・東北（年1000mm未満）", "orange", 12, "center"],
        ["text", 165, 100, "小麦・とうもろこし畑作", "text", 12, "center"],
        // 秦嶺・淮河ライン
        ["dash", 100, 118, 230, 118, "rose"],
        // 東部南（稲作＋経済特区）
        ["rect", 100, 120, 130, 56, "lime", "lime-fill"],
        ["text", 165, 138, "華中・華南（年1000mm超）", "lime", 12, "center"],
        ["text", 165, 158, "稲作・経済特区(深圳等)", "text", 12, "center"],
        ["text", 128, 192, "沿岸部の経済発展と内陸格差・少子高齢化", "muted", 12, "center"],

        // 右：韓国・台湾・東南アジア
        ["rect", 252, 36, 212, 72, "sky", "sky-fill"],
        ["text", 358, 52, "韓国・台湾（輸出主導ハイテク）", "sky", 12, "center"],
        ["text", 358, 72, "韓国：半導体・スマホ・自動車・造船", "text", 12, "center"],
        ["text", 358, 92, "台湾：TSMCなど最先端半導体", "muted", 12, "center"],

        ["rect", 252, 118, 212, 86, "teal", "teal-fill"],
        ["text", 358, 134, "東南アジア（ASEAN 10か国）", "teal", 12, "center"],
        ["text", 358, 154, "大陸部：仏教・メコン稲作・タイ自動車", "text", 12, "center"],
        ["text", 358, 172, "島嶼部：イスラーム(尼/馬)・比(キリスト)", "text", 12, "center"],
        ["text", 358, 190, "シンガポール：金融・中継貿易ハブ", "amber", 12, "center"]
      ]
    },

    // 29. 南アジア（インド）と西アジア（石油・乾燥）
    "geo-south-west-asia": {
      caption: "南アジアはモンスーン農業とインドICT産業、西アジアは乾燥気候・イスラーム・石油と脱石油多角化。",
      shapes: [
        ["text", 240, 18, "南アジア（インド）と西アジアの地域特色", "lime", 14, "center"],

        // 左：インド（モンスーン・農業・ICT）
        ["rect", 16, 36, 218, 168, "teal", "transparent"],
        ["text", 125, 52, "南アジア：インド（世界一の人口）", "teal", 13, "center"],
        ["rect", 26, 64, 198, 42, "sky", "sky-fill"],
        ["text", 125, 78, "夏の南西モンスーン（多雨）", "sky", 12, "center"],
        ["text", 125, 95, "東＝米・茶 ／ 西＝小麦 ／ デカン＝綿花", "text", 12, "center"],
        ["rect", 26, 114, 198, 46, "lime", "lime-fill"],
        ["text", 125, 129, "ベンガルール（ICT産業急成長）", "lime", 12, "center"],
        ["text", 125, 147, "理数教育＋英語＋米国との時差12時間", "text", 12, "center"],
        ["text", 125, 178, "ヒンドゥー教約8割（牛肉タブー）", "orange", 12, "center"],
        ["text", 125, 194, "パキスタン・バングラはイスラーム", "muted", 12, "center"],

        // 右：西アジア（乾燥・石油・脱石油）
        ["rect", 246, 36, 218, 168, "amber", "transparent"],
        ["text", 355, 52, "西アジア：乾燥気候と石油経済", "amber", 13, "center"],
        ["rect", 256, 64, 198, 42, "orange", "orange-fill"],
        ["text", 355, 78, "ペルシャ湾岸（世界最大の原油埋蔵）", "orange", 12, "center"],
        ["text", 355, 95, "サウジ・イラク・UAE・イラン・カタール", "text", 12, "center"],
        ["rect", 256, 114, 198, 46, "rose", "rose-fill"],
        ["text", 355, 129, "ポスト石油への産業多角化", "rose", 12, "center"],
        ["text", 355, 147, "ドバイ・ドーハ：金融・観光・航空ハブ", "text", 12, "center"],
        ["text", 355, 178, "乾燥地：カナート・オアシス・海水淡水化", "sky", 12, "center"],
        ["text", 355, 194, "イスラーム中心／パレスチナ問題", "muted", 12, "center"]
      ]
    },

    // 30. ヨーロッパの自然・EU統合と農業/工業の地域差
    "geo-europe-eu": {
      caption: "ヨーロッパは北大西洋海流と偏西風の恩恵で温暖。北から南へ酪農・混合・地中海式農業が帯状に並ぶ。",
      shapes: [
        ["text", 240, 18, "ヨーロッパの南北3帯構造（自然・農業・文化・EU）", "lime", 14, "center"],

        // 左：暖流・偏西風矢印
        ["rect", 16, 38, 86, 164, "sky", "sky-fill"],
        ["text", 59, 60, "大西洋", "sky", 12, "center"],
        ["arrow", 36, 166, 78, 82, "rose"],
        ["text", 59, 104, "北大西洋", "rose", 12, "center"],
        ["text", 59, 118, "海流(暖流)", "rose", 12, "center"],
        ["arrow", 26, 146, 94, 146, "teal"],
        ["text", 59, 166, "偏西風", "teal", 12, "center"],
        ["text", 59, 188, "高緯度でも温暖", "text", 12, "center"],

        // 右：南北3帯（北欧・中欧/西欧・南欧）
        ["rect", 112, 38, 352, 48, "sky", "sky-fill"],
        ["text", 166, 54, "北欧・高緯度", "sky", 12, "center"],
        ["text", 166, 72, "氷河地形・Df", "muted", 12, "center"],
        ["text", 342, 54, "酪農・林業・水力発電（ノルウェー）", "text", 12, "center"],
        ["text", 342, 72, "ゲルマン系・プロテスタント中心", "muted", 12, "center"],

        ["rect", 112, 92, 352, 52, "lime", "lime-fill"],
        ["text", 166, 108, "西欧・中欧", "lime", 12, "center"],
        ["text", 166, 126, "平野・Cfb気候", "muted", 12, "center"],
        ["text", 342, 108, "混合農業（小麦＋豚牛）・ライン国際河川", "text", 12, "center"],
        ["text", 342, 126, "工業は西欧(ルール)→南独・東欧へ展開", "amber", 12, "center"],

        ["rect", 112, 150, 352, 52, "amber", "amber-fill"],
        ["text", 166, 166, "南欧（地中海）", "amber", 12, "center"],
        ["text", 166, 184, "新期造山帯・Cs", "muted", 12, "center"],
        ["text", 342, 166, "地中海式農業（オリーブ・ぶどう・冬小麦）", "text", 12, "center"],
        ["text", 342, 184, "ラテン系・カトリック／EU共通通貨ユーロ", "muted", 12, "center"]
      ]
    },

    // 31. 北アメリカ（適地適作・サンベルト）と南アメリカ
    "geo-americas-regional": {
      caption: "アメリカは西経100度線（年降水量500mm）が農業の大境界、北緯37度以南が先端産業のサンベルト。",
      shapes: [
        ["text", 240, 18, "アメリカの西経100°線・サンベルトと南アメリカ", "lime", 14, "center"],

        // 左：アメリカの地図模式ブロック
        ["rect", 16, 36, 280, 168, "dim", "transparent"],
        ["text", 156, 50, "アメリカ合衆国の農業・工業空間構造", "sky", 12, "center"],

        // 西部乾燥側（西経100°より西）
        ["rect", 24, 62, 112, 124, "amber", "amber-fill"],
        ["text", 80, 78, "西（年500mm未満）", "amber", 12, "center"],
        ["text", 80, 96, "乾燥放牧・小麦", "text", 12, "center"],
        ["text", 80, 114, "センターピボット", "muted", 12, "center"],
        ["text", 80, 134, "CA：園芸・Cs", "teal", 12, "center"],
        ["text", 80, 154, "シリコンバレー", "rose", 12, "center"],
        ["text", 80, 172, "シアトル航空機", "muted", 12, "center"],

        // 東部湿潤側（西経100°より東）
        ["rect", 138, 62, 150, 62, "sky", "sky-fill"],
        ["text", 213, 78, "北東：酪農・五大湖工業", "sky", 12, "center"],
        ["text", 213, 96, "コーンベルト(混合)", "text", 12, "center"],
        ["text", 213, 112, "旧スノーベルト(衰退)", "muted", 12, "center"],

        ["rect", 138, 126, 150, 60, "rose", "rose-fill"],
        ["text", 213, 142, "南：綿花・大豆・米", "text", 12, "center"],
        ["text", 213, 160, "サンベルト（37°N以南）", "rose", 12, "center"],
        ["text", 213, 176, "宇宙・ICT・人口急増", "amber", 12, "center"],

        // 西経100°縦破線と移動矢印
        ["line", 137, 58, 137, 190, "orange"],
        ["text", 137, 197, "西経100°線（年降水500mm）", "orange", 12, "center"],
        ["arrow", 268, 108, 268, 148, "lime"],

        // 右：南アメリカ
        ["rect", 306, 36, 158, 168, "lime", "transparent"],
        ["text", 385, 52, "南アメリカ", "lime", 13, "center"],
        ["rect", 314, 66, 142, 42, "teal", "teal-fill"],
        ["text", 385, 80, "ブラジル（葡語）", "teal", 12, "center"],
        ["text", 385, 96, "鉄鉱石・大豆・バイオ燃料", "text", 12, "center"],
        ["rect", 314, 114, 142, 42, "amber", "amber-fill"],
        ["text", 385, 128, "アンデス・パンパ", "amber", 12, "center"],
        ["text", 385, 144, "チリ銅・亜牛肉/小麦", "text", 12, "center"],
        ["text", 385, 174, "課題：格差・ファヴェーラ", "rose", 12, "center"],
        ["text", 385, 192, "アマゾン熱帯林保全", "muted", 12, "center"]
      ]
    },

    // ==================== 9. アフリカ・オセアニアの地誌（2図） ====================

    // 32. アフリカの自然・モノカルチャー・人口成長
    "geo-mid-africa-regional": {
      caption: "アフリカは赤道を中心に気候帯が南北対称に並ぶ。モノカルチャー脱却と急増する人口が現代の焦点。",
      shapes: [
        ["text", 240, 18, "アフリカの南北対称気候帯と経済・人口構造", "lime", 14, "center"],

        // 左：南北対称気候バンド
        ["rect", 18, 36, 206, 168, "dim", "transparent"],
        ["text", 121, 50, "赤道を軸に南北対称の気候帯", "amber", 12, "center"],

        ["rect", 30, 60, 182, 18, "sky", "sky-fill"],
        ["text", 121, 69, "Cs 地中海沿岸", "sky", 12, "center"],
        ["rect", 30, 80, 182, 22, "amber", "amber-fill"],
        ["text", 121, 91, "BW サハラ砂漠・BS サヘル", "amber", 12, "center"],
        ["rect", 30, 104, 182, 18, "lime", "lime-fill"],
        ["text", 121, 113, "Aw サバナ（草原）", "lime", 12, "center"],
        ["rect", 30, 124, 182, 22, "teal", "teal-fill"],
        ["text", 121, 135, "★ 赤道 Af 熱帯雨林（コンゴ）", "text", 12, "center"],
        ["rect", 30, 148, 182, 18, "lime", "lime-fill"],
        ["text", 121, 157, "Aw サバナ", "lime", 12, "center"],
        ["rect", 30, 168, 182, 16, "amber", "amber-fill"],
        ["text", 121, 176, "BW ナミブ・カラハリ砂漠", "amber", 12, "center"],
        ["rect", 30, 186, 182, 16, "sky", "sky-fill"],
        ["text", 121, 194, "Cs ケープタウン周辺", "sky", 12, "center"],

        // 右：経済・歴史・現代の課題と成長
        ["rect", 236, 36, 228, 76, "rose", "rose-fill"],
        ["text", 350, 52, "植民地時代の遺産と課題", "rose", 12, "center"],
        ["text", 350, 70, "・直線的国境（多民族紛争の一因）", "text", 12, "center"],
        ["text", 350, 86, "・モノカルチャー経済（価格変動に弱い）", "text", 12, "center"],
        ["text", 350, 102, "  カカオ(象牙海岸)・原油(尼日)・銅・レアメタル", "muted", 12, "center"],

        ["rect", 236, 122, 228, 82, "teal", "teal-fill"],
        ["text", 350, 138, "21世紀の急成長と可能性", "teal", 12, "center"],
        ["text", 350, 156, "・世界最速の人口増加（若い労働力）", "lime", 12, "center"],
        ["text", 350, 174, "・モバイル決済普及（リープフロッグ）", "text", 12, "center"],
        ["text", 350, 192, "・南アフリカ：プラチナ・金・工業拠点", "muted", 12, "center"]
      ]
    },

    // 33. オセアニア（オーストラリア・NZ）の資源輸出・多文化主義
    "geo-oceania-regional": {
      caption: "オーストラリアは『西の鉄鉱石・東の石炭』と乾燥内陸の牧畜が特徴。貿易も政策もアジア太平洋へ転換。",
      shapes: [
        ["text", 240, 18, "オーストラリア・NZの資源配置とアジア太平洋転換", "lime", 14, "center"],

        // 左：オーストラリア大陸模式（西・中央・東）
        ["rect", 16, 36, 242, 168, "dim", "transparent"],
        ["text", 137, 50, "オーストラリアの東西資源・地形構造", "amber", 12, "center"],

        ["rect", 24, 64, 72, 114, "orange", "orange-fill"],
        ["text", 60, 84, "西部", "orange", 13, "center"],
        ["text", 60, 104, "安定陸塊", "text", 12, "center"],
        ["text", 60, 124, "鉄鉱石", "amber", 13, "center"],
        ["text", 60, 144, "金・リチウム", "muted", 12, "center"],
        ["text", 60, 164, "乾燥(BW)", "muted", 12, "center"],

        ["rect", 98, 64, 76, 114, "amber", "amber-fill"],
        ["text", 136, 84, "内陸盆地", "amber", 12, "center"],
        ["text", 136, 104, "大鑽井盆地", "text", 12, "center"],
        ["text", 136, 124, "掘り抜き井戸", "sky", 12, "center"],
        ["text", 136, 144, "羊・肉牛牧畜", "text", 12, "center"],
        ["text", 136, 164, "北：ボーキサイト", "muted", 12, "center"],

        ["rect", 176, 64, 74, 114, "lime", "lime-fill"],
        ["text", 213, 84, "東部・南東", "lime", 12, "center"],
        ["text", 213, 104, "古期造山帯", "text", 12, "center"],
        ["text", 213, 124, "石炭", "sky", 13, "center"],
        ["text", 213, 144, "小麦・大都市", "text", 12, "center"],
        ["text", 213, 164, "人口集中", "muted", 12, "center"],

        ["text", 137, 192, "面積の約2/3が乾燥帯→南東部沿岸に人口集中", "muted", 12, "center"],

        // 右上：歴史的転換
        ["rect", 268, 36, 196, 82, "teal", "teal-fill"],
        ["text", 366, 52, "1970年代以降の大転換", "teal", 12, "center"],
        ["text", 366, 72, "貿易：旧宗主国英国 → 中国・日本", "lime", 12, "center"],
        ["text", 366, 90, "移民：白豪主義 → 多文化主義", "amber", 12, "center"],
        ["text", 366, 108, "先住民アボリジニの権利尊重", "muted", 12, "center"],

        // 右下：NZと太平洋島嶼
        ["rect", 268, 126, 196, 78, "sky", "sky-fill"],
        ["text", 366, 142, "ニュージーランド ＆ 太平洋島嶼", "sky", 12, "center"],
        ["text", 366, 160, "NZ：Cfb・酪農/羊・水力地熱・マオリ", "text", 12, "center"],
        ["text", 366, 178, "島嶼3域：ポリ/ミクロ/メラネシア", "muted", 12, "center"],
        ["text", 366, 194, "ツバル等：温暖化で海面上昇危機", "rose", 12, "center"]
      ]
    },

    // ==================== 10. 日本の自然と各地域の特色（5図） ====================

    // 34. 日本の地形・6つの気候区分
    "geo-mid-japan-nature-climate": {
      caption: "列島中央の山脈と夏の南東風・冬の北西風が、日本海側・太平洋側・瀬戸内など6つの気候区を生む。",
      shapes: [
        ["text", 240, 18, "日本の季節風と6つの気候区分", "lime", 14, "center"],

        // 上段：日本海〜脊梁山脈〜太平洋の冬の断面模式
        ["rect", 16, 32, 448, 76, "dim", "transparent"],
        ["text", 240, 44, "冬の北西季節風と日本海側豪雪・太平洋側乾燥のしくみ", "sky", 12, "center"],
        ["rect", 26, 86, 118, 16, "sky", "sky-fill"],
        ["text", 85, 94, "日本海（暖流：対馬海流）", "sky", 12, "center"],
        ["path", "M 144 102 L 228 54 L 312 102 Z", "lime", "lime-fill"],
        ["text", 228, 92, "脊梁山脈", "lime", 12, "center"],
        ["rect", 312, 86, 142, 16, "teal", "teal-fill"],
        ["text", 383, 94, "太平洋（暖流：黒潮）", "teal", 12, "center"],
        // 冬の風矢印
        ["arrow", 44, 68, 162, 68, "sky"],
        ["text", 104, 58, "北西風＋水蒸気", "sky", 12, "center"],
        ["text", 184, 72, "豪雪", "text", 12, "center"],
        ["arrow", 274, 62, 392, 74, "orange"],
        ["text", 358, 58, "乾燥したからっ風", "orange", 12, "center"],

        // 下段：6気候区カード（2行×3列）
        ["rect", 16, 116, 144, 42, "sky", "sky-fill"],
        ["text", 88, 130, "日本海側（金沢等）", "sky", 12, "center"],
        ["text", 88, 148, "冬に降水ピーク・豪雪", "text", 12, "center"],

        ["rect", 168, 116, 144, 42, "teal", "teal-fill"],
        ["text", 240, 130, "太平洋側（東京等）", "teal", 12, "center"],
        ["text", 240, 148, "夏多雨(梅雨/台風)・冬晴", "text", 12, "center"],

        ["rect", 320, 116, 144, 42, "amber", "amber-fill"],
        ["text", 392, 130, "瀬戸内（高松等）", "amber", 12, "center"],
        ["text", 392, 148, "山地に挟まれ年中少雨温暖", "text", 12, "center"],

        ["rect", 16, 164, 144, 42, "orange", "orange-fill"],
        ["text", 88, 178, "中央高地（松本等）", "orange", 12, "center"],
        ["text", 88, 196, "内陸少雨・年較差/日較差大", "text", 12, "center"],

        ["rect", 168, 164, 144, 42, "lime", "lime-fill"],
        ["text", 240, 178, "北海道（札幌等）", "lime", 12, "center"],
        ["text", 240, 196, "亜寒帯(冬氷点下)・梅雨なし", "text", 12, "center"],

        ["rect", 320, 164, 144, 42, "rose", "rose-fill"],
        ["text", 392, 178, "南西諸島（那覇等）", "rose", 12, "center"],
        ["text", 392, 196, "亜熱帯・年中高温多雨/台風", "text", 12, "center"]
      ]
    },

    // 35. 日本の農林水産業（促成・抑制・近郊農業カレンダー）
    "geo-mid-japan-agriculture": {
      caption: "温暖地の促成栽培（冬〜春）、高冷地の抑制栽培（夏〜秋）、大都市周辺の近郊農業で端境期をねらう。",
      shapes: [
        ["text", 240, 18, "日本の園芸農業3タイプ（出荷時期カレンダー）と自給率", "lime", 14, "center"],

        // カレンダー軸（1月〜12月）
        ["rect", 18, 34, 444, 114, "dim", "transparent"],
        ["text", 156, 48, "冬(1〜2)", "sky", 12, "center"],
        ["text", 232, 48, "春(3〜5)", "lime", 12, "center"],
        ["text", 316, 48, "夏(6〜8)", "orange", 12, "center"],
        ["text", 402, 48, "秋〜冬(9〜12)", "amber", 12, "center"],
        ["line", 118, 58, 452, 58, "dim"],

        // 促成栽培（宮崎・高知）
        ["text", 68, 76, "促成栽培", "rose", 13, "center"],
        ["rect", 122, 65, 146, 22, "rose", "rose-fill"],
        ["text", 195, 76, "冬〜春に早出し（宮崎・高知）", "rose", 12, "center"],
        ["text", 364, 76, "ビニールハウス＋温暖気候", "muted", 12, "center"],

        // 抑制栽培（長野・群馬）
        ["text", 68, 104, "抑制栽培", "teal", 13, "center"],
        ["rect", 274, 93, 140, 22, "teal", "teal-fill"],
        ["text", 344, 104, "夏〜秋出荷（長野・群馬）", "teal", 12, "center"],
        ["text", 196, 104, "涼しい高冷地", "muted", 12, "center"],

        // 近郊農業（千葉・茨城・愛知）
        ["text", 68, 132, "近郊農業", "lime", 13, "center"],
        ["rect", 122, 121, 326, 22, "lime", "lime-fill"],
        ["text", 285, 132, "年中・新鮮な葉物野菜・花きを大都市へ迅速出荷（千葉・茨城等）", "lime", 12, "center"],

        // 下段：日本の食料自給率と課題
        ["rect", 18, 158, 444, 46, "amber", "amber-fill"],
        ["text", 132, 174, "カロリーベース食料自給率：約38%", "amber", 12, "center"],
        ["text", 132, 192, "米＝約100% ／ 小麦・大豆＝低水準", "text", 12, "center"],
        ["line", 252, 164, 252, 198, "dim"],
        ["text", 358, 174, "つくり育てる漁業（養殖・栽培）", "sky", 12, "center"],
        ["text", 358, 192, "課題：高齢化・耕作放棄地 → 6次産業化", "muted", 12, "center"]
      ]
    },

    // 36. 日本の三大工業地帯と瀬戸内・北九州・シリコンアイランド
    "geo-mid-japan-industry-belts": {
      caption: "工業地帯・地域ごとの業種割合（機械・化学・金属・食料品）の差を見抜くことが統計問題の決め手。",
      shapes: [
        ["text", 240, 18, "主要工業地帯・地域の製造品出荷額構成（業種別）", "lime", 14, "center"],

        // 凡例
        ["rect", 42, 32, 12, 10, "sky", "sky-fill"],
        ["text", 60, 37, "機械（自動車等）", "sky", 12, "left"],
        ["rect", 174, 32, 12, 10, "amber", "amber-fill"],
        ["text", 192, 37, "化学", "amber", 12, "left"],
        ["rect", 242, 32, 12, 10, "orange", "orange-fill"],
        ["text", 260, 37, "金属（鉄鋼等）", "orange", 12, "left"],
        ["rect", 364, 32, 12, 10, "lime", "lime-fill"],
        ["text", 382, 37, "食料品・その他", "lime", 12, "left"],

        // 中京（出荷額1位・機械が6割超）
        ["text", 66, 66, "中京(1位)", "sky", 12, "center"],
        ["rect", 118, 54, 218, 24, "sky", "sky-fill"],
        ["text", 227, 66, "機械 約6割超（自動車突出）", "sky", 12, "center"],
        ["rect", 336, 54, 42, 24, "amber", "amber-fill"],
        ["rect", 378, 54, 38, 24, "orange", "orange-fill"],
        ["rect", 416, 54, 42, 24, "lime", "lime-fill"],

        // 京浜（機械・化学・印刷/食品）
        ["text", 66, 100, "京浜", "teal", 12, "center"],
        ["rect", 118, 88, 134, 24, "sky", "sky-fill"],
        ["text", 185, 100, "機械", "sky", 12, "center"],
        ["rect", 252, 88, 66, 24, "amber", "amber-fill"],
        ["text", 285, 100, "化学", "amber", 12, "center"],
        ["rect", 318, 88, 42, 24, "orange", "orange-fill"],
        ["rect", 360, 88, 98, 24, "lime", "lime-fill"],
        ["text", 409, 100, "印刷・食品等", "lime", 12, "center"],

        // 阪神（金属・機械・化学バランス＋中小工場）
        ["text", 66, 134, "阪神", "orange", 12, "center"],
        ["rect", 118, 122, 114, 24, "sky", "sky-fill"],
        ["text", 175, 134, "機械", "sky", 12, "center"],
        ["rect", 232, 122, 68, 24, "amber", "amber-fill"],
        ["text", 266, 134, "化学", "amber", 12, "center"],
        ["rect", 300, 122, 74, 24, "orange", "orange-fill"],
        ["text", 337, 134, "金属(高)", "orange", 12, "center"],
        ["rect", 374, 122, 84, 24, "lime", "lime-fill"],
        ["text", 416, 134, "食品・中小", "lime", 12, "center"],

        // 瀬戸内（化学と金属が極めて高い）
        ["text", 66, 168, "瀬戸内", "amber", 12, "center"],
        ["rect", 118, 156, 98, 24, "sky", "sky-fill"],
        ["text", 167, 168, "機械/造船", "sky", 12, "center"],
        ["rect", 216, 156, 106, 24, "amber", "amber-fill"],
        ["text", 269, 168, "石油化学(高)", "amber", 12, "center"],
        ["rect", 322, 156, 68, 24, "orange", "orange-fill"],
        ["text", 356, 168, "鉄鋼", "orange", 12, "center"],
        ["rect", 390, 156, 68, 24, "lime", "lime-fill"],

        ["text", 240, 198, "＋九州シリコンアイランド（熊本TSMC等）・北関東（自動車内陸）・京葉（化学/鉄鋼）", "muted", 12, "center"]
      ]
    },

    // 37. 日本の地方別特色①（九州・中国四国・近畿・中部）
    "geo-japan-regions-west": {
      caption: "西日本〜中部の4地方は山脈と海の配列が地域差を生み、本四架橋や新幹線で結びつきが強まっている。",
      shapes: [
        ["text", 240, 18, "日本の地方別特色①（九州・中国四国・近畿・中部）", "lime", 14, "center"],

        ["rect", 16, 36, 218, 78, "orange", "orange-fill"],
        ["text", 125, 52, "九州地方（アジアの玄関口）", "orange", 12, "center"],
        ["text", 125, 70, "シラス台地（畑作・畜産）・火山/温泉", "text", 12, "center"],
        ["text", 125, 86, "宮崎促成栽培・自動車/半導体(熊本)", "text", 12, "center"],
        ["text", 125, 102, "北九州エコタウン・沖縄観光", "muted", 12, "center"],

        ["rect", 246, 36, 218, 78, "amber", "amber-fill"],
        ["text", 355, 52, "中国・四国地方（3帯構造）", "amber", 12, "center"],
        ["text", 355, 70, "瀬戸内：少雨ため池・石油化学/造船", "text", 12, "center"],
        ["text", 355, 86, "山陰：過疎化 ／ 南四国：高知促成栽培", "text", 12, "center"],
        ["text", 355, 102, "本州四国連絡橋とストロー現象", "muted", 12, "center"],

        ["rect", 16, 124, 218, 78, "sky", "sky-fill"],
        ["text", 125, 140, "近畿地方（京阪神大都市圏）", "sky", 12, "center"],
        ["text", 125, 158, "大阪(商業/中小)・京都(伝統)・神戸(港)", "text", 12, "center"],
        ["text", 125, 174, "琵琶湖（近畿の水がめ・水質保全）", "text", 12, "center"],
        ["text", 125, 190, "紀伊半島：林業・みかん・真珠養殖", "muted", 12, "center"],

        ["rect", 246, 124, 218, 78, "lime", "lime-fill"],
        ["text", 355, 140, "中部地方（東海・中央高地・北陸）", "lime", 12, "center"],
        ["text", 355, 158, "東海：中京/東海工業（自動車・楽器）", "text", 12, "center"],
        ["text", 355, 174, "中央高地：盆地果樹・抑制栽培・精密機械", "text", 12, "center"],
        ["text", 355, 190, "北陸：越後平野稲作・雪国の地場産業", "muted", 12, "center"]
      ]
    },

    // 38. 日本の地方別特色②（関東・東北・北海道）と過疎・過密・国土課題
    "geo-japan-regions-east": {
      caption: "東京一極集中（過密）と地方農山村の過疎化・限界集落に対し、コンパクトシティ等の国土再設計が進む。",
      shapes: [
        ["text", 240, 18, "日本の地方別特色②（関東・東北・北海道）と国土課題", "lime", 14, "center"],

        // 上段：3地方カード
        ["rect", 16, 36, 142, 86, "rose", "rose-fill"],
        ["text", 87, 52, "関東地方", "rose", 13, "center"],
        ["text", 87, 70, "東京一極集中", "text", 12, "center"],
        ["text", 87, 86, "近郊農業・ローム層", "muted", 12, "center"],
        ["text", 87, 102, "京浜/京葉/北関東工業", "muted", 12, "center"],

        ["rect", 169, 36, 142, 86, "sky", "sky-fill"],
        ["text", 240, 52, "東北地方", "sky", 13, "center"],
        ["text", 240, 70, "稲作・果樹・三陸漁業", "text", 12, "center"],
        ["text", 240, 86, "夏の冷風『ヤマセ』", "muted", 12, "center"],
        ["text", 240, 102, "内陸IC工場・震災復興", "muted", 12, "center"],

        ["rect", 322, 36, 142, 86, "lime", "lime-fill"],
        ["text", 393, 52, "北海道地方", "lime", 13, "center"],
        ["text", 393, 70, "食料基地(自給200%超)", "text", 12, "center"],
        ["text", 393, 86, "石狩稲作・十勝輪作", "muted", 12, "center"],
        ["text", 393, 102, "根釧酪農・札幌集中", "muted", 12, "center"],

        // 下段：過密 vs 過疎 → コンパクトシティ
        ["rect", 16, 134, 152, 70, "orange", "orange-fill"],
        ["text", 92, 150, "都市の『過密』課題", "orange", 12, "center"],
        ["text", 92, 168, "地価高騰・ヒートアイランド", "text", 12, "center"],
        ["text", 92, 186, "都心回帰と郊外高齢化", "muted", 12, "center"],

        ["rect", 178, 134, 152, 70, "teal", "teal-fill"],
        ["text", 254, 150, "地方の『過疎』課題", "teal", 12, "center"],
        ["text", 254, 168, "若年流出・限界集落", "text", 12, "center"],
        ["text", 254, 186, "医療/交通の維持困難", "muted", 12, "center"],

        ["arrow", 332, 169, 344, 169, "lime"],

        ["rect", 346, 134, 118, 70, "lime", "lime-fill"],
        ["text", 405, 150, "持続可能な国土", "lime", 12, "center"],
        ["text", 405, 168, "コンパクトシティ", "text", 12, "center"],
        ["text", 405, 186, "LRT・多極分散", "muted", 12, "center"]
      ]
    }
  });
}
