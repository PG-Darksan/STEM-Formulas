"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 1. 四大文明・オリエント・地中海世界（4図） ====================

    // 1. 四大文明
    "wh-mid1-four-civilizations": {
      caption: "紀元前3000年ごろ、4つの大河流域でかんがい農業とともに文字・青銅器・王権をもつ古代文明が誕生した。",
      shapes: [
        ["text", 240, 20, "四大文明の比較（大河・文字・暦・代表遺産）", "sky", 14, "center"],

        // エジプト
        ["rect", 16, 36, 106, 166, "amber", "amber-fill"],
        ["text", 69, 52, "エジプト", "amber", 14, "center"],
        ["path", "M 32 68 Q 50 62 69 68 Q 88 74 106 68", "sky", "transparent"],
        ["text", 69, 82, "ナイル川", "sky", 12, "center"],
        ["text", 69, 106, "象形文字", "text", 12, "center"],
        ["text", 69, 128, "太陽暦(365日)", "text", 12, "center"],
        ["path", "M 48 176 L 69 144 L 90 176 Z", "amber", "amber-fill"],
        ["text", 69, 190, "ピラミッド", "muted", 12, "center"],

        // メソポタミア
        ["rect", 130, 36, 106, 166, "purple", "purple-fill"],
        ["text", 183, 52, "メソポタミア", "purple", 13, "center"],
        ["path", "M 146 66 Q 164 60 183 66 Q 202 72 220 66", "sky", "transparent"],
        ["path", "M 146 73 Q 164 67 183 73 Q 202 79 220 73", "sky", "transparent"],
        ["text", 183, 86, "チグリス/ユーフラ", "sky", 12, "center"],
        ["text", 183, 108, "くさび形文字", "text", 12, "center"],
        ["text", 183, 130, "太陰暦・60進法", "text", 12, "center"],
        ["text", 183, 156, "ハンムラビ", "text", 12, "center"],
        ["text", 183, 174, "法典", "text", 12, "center"],
        ["text", 183, 192, "シュメール人", "muted", 12, "center"],

        // インダス
        ["rect", 244, 36, 106, 166, "teal", "teal-fill"],
        ["text", 297, 52, "インダス", "teal", 14, "center"],
        ["path", "M 260 68 Q 278 62 297 68 Q 316 74 334 68", "sky", "transparent"],
        ["text", 297, 82, "インダス川", "sky", 12, "center"],
        ["text", 297, 106, "インダス文字", "text", 12, "center"],
        ["text", 297, 126, "（未解読）", "muted", 12, "center"],
        ["rect", 268, 144, 58, 28, "teal", "transparent"],
        ["line", 268, 158, 326, 158, "teal"],
        ["line", 297, 144, 297, 172, "teal"],
        ["text", 297, 190, "モヘンジョ=ダロ", "muted", 12, "center"],

        // 黄河
        ["rect", 358, 36, 106, 166, "orange", "orange-fill"],
        ["text", 411, 52, "黄河文明", "orange", 14, "center"],
        ["path", "M 374 68 Q 392 62 411 68 Q 430 74 448 68", "sky", "transparent"],
        ["text", 411, 82, "黄河・長江", "sky", 12, "center"],
        ["text", 411, 106, "甲骨文字", "text", 12, "center"],
        ["text", 411, 128, "青銅器", "text", 12, "center"],
        ["text", 411, 154, "殷(商)→周", "text", 12, "center"],
        ["text", 411, 174, "封建制", "text", 12, "center"],
        ["text", 411, 192, "漢字の原型", "muted", 12, "center"]
      ]
    },

    // 2. 古代オリエントとアケメネス朝ペルシア
    "wh-inq-ancient-orient-persia": {
      caption: "アッシリアの強圧統治と対照的に、アケメネス朝ペルシアは寛容政策とサトラップ制・王の道で長期安定を築いた。",
      shapes: [
        ["text", 240, 20, "古代オリエントの統一とアケメネス朝ペルシアの支配機構", "sky", 13, "center"],

        // 左：前段階（諸民族＋アッシリア）
        ["rect", 16, 36, 158, 72, "purple", "purple-fill"],
        ["text", 95, 52, "東地中海の革新", "purple", 13, "center"],
        ["text", 95, 72, "鉄器（ヒッタイト）", "text", 12, "center"],
        ["text", 95, 92, "表音文字・ユダヤ教", "text", 12, "center"],

        ["rect", 16, 120, 158, 78, "rose", "rose-fill"],
        ["text", 95, 136, "アッシリア（前7世紀）", "rose", 12, "center"],
        ["text", 95, 156, "初のオリエント統一", "text", 12, "center"],
        ["text", 95, 176, "重税・強圧→短命", "muted", 12, "center"],

        ["arrow", 174, 158, 200, 130, "amber"],

        // 右：アケメネス朝ペルシア
        ["rect", 204, 36, 260, 162, "amber", "amber-fill"],
        ["text", 334, 54, "アケメネス朝ペルシア（ダレイオス1世）", "amber", 13, "center"],

        ["rect", 218, 68, 110, 44, "sky", "sky-fill"],
        ["text", 273, 84, "サトラップ制", "sky", 12, "center"],
        ["text", 273, 100, "約20州に知事", "text", 12, "center"],

        ["rect", 342, 68, 110, 44, "teal", "teal-fill"],
        ["text", 397, 84, "王の目・王の耳", "teal", 12, "center"],
        ["text", 397, 100, "監察官で監視", "text", 12, "center"],

        // 王の道
        ["line", 232, 134, 436, 134, "orange"],
        ["circle", 232, 134, 6, "orange", "orange-fill"],
        ["circle", 436, 134, 6, "orange", "orange-fill"],
        ["text", 242, 150, "サルディス", "orange", 12, "center"],
        ["text", 334, 124, "「王の道」駅伝制・金貨", "text", 12, "center"],
        ["text", 432, 150, "スサ", "orange", 12, "center"],

        ["rect", 218, 164, 234, 26, "purple", "purple-fill"],
        ["text", 335, 177, "諸民族への寛容政策＋ゾロアスター教", "text", 12, "center"]
      ]
    },

    // 3. ギリシアのポリス民主政とヘレニズム世界
    "wh-inq-greece-hellenism": {
      caption: "アテネ直接民主政の完成と衰退を経て、アレクサンドロス大王の東方遠征がギリシア×オリエントのヘレニズム世界を生んだ。",
      shapes: [
        ["text", 240, 20, "アテネ直接民主政の発展 → ヘレニズム世界の成立", "sky", 13, "center"],

        // 上段：アテネ民主政ステップ
        ["rect", 16, 36, 98, 52, "sky", "sky-fill"],
        ["text", 65, 54, "ソロン", "sky", 13, "center"],
        ["text", 65, 74, "財産政治", "text", 12, "center"],

        ["arrow", 114, 62, 134, 62, "sky"],

        ["rect", 138, 36, 112, 52, "teal", "teal-fill"],
        ["text", 194, 54, "クレイステネス", "teal", 12, "center"],
        ["text", 194, 74, "陶片追放", "text", 12, "center"],

        ["arrow", 250, 62, 270, 62, "teal"],

        ["rect", 274, 36, 112, 52, "amber", "amber-fill"],
        ["text", 330, 54, "ペリクレス", "amber", 13, "center"],
        ["text", 330, 74, "直接民主政完成", "text", 12, "center"],

        ["arrow", 386, 62, 404, 62, "rose"],

        ["rect", 408, 36, 56, 52, "rose", "rose-fill"],
        ["text", 436, 54, "衰退", "rose", 12, "center"],
        ["text", 436, 74, "内戦", "muted", 12, "center"],

        ["text", 240, 102, "ペルシア戦争勝利→無産市民の地位向上（※女性・奴隷・外人は除外）", "muted", 12, "center"],

        // 下段：ヘレニズム融合
        ["rect", 16, 118, 136, 82, "sky", "sky-fill"],
        ["text", 84, 140, "ギリシア古典文化", "sky", 13, "center"],
        ["text", 84, 162, "ポリス・理性・調和", "text", 12, "center"],
        ["text", 84, 182, "哲学・美術", "muted", 12, "center"],

        ["text", 168, 158, "×", "amber", 17, "center"],

        ["rect", 184, 118, 112, 82, "orange", "orange-fill"],
        ["text", 240, 140, "オリエント", "orange", 13, "center"],
        ["text", 240, 162, "専制王権・広域", "text", 12, "center"],
        ["text", 240, 182, "東方遠征", "muted", 12, "center"],

        ["arrow", 296, 158, 320, 158, "amber"],

        ["rect", 324, 118, 140, 82, "purple", "purple-fill"],
        ["text", 394, 138, "ヘレニズム世界", "purple", 13, "center"],
        ["text", 394, 160, "世界市民主義", "text", 12, "center"],
        ["text", 394, 178, "アレクサンドリア", "text", 12, "center"],
        ["text", 394, 193, "ガンダーラ美術へ", "muted", 12, "center"]
      ]
    },

    // 4. ローマ共和政〜帝政とキリスト教の成立
    "wh-inq-rome-christianity": {
      caption: "ローマは共和政から元首政・専制君主政へと変容し、キリスト教は迫害から公認・国教化を経て西欧の基盤となった。",
      shapes: [
        ["text", 240, 20, "ローマ政体の推移とキリスト教の地位変化", "sky", 14, "center"],

        // 上段：ローマ政体の流れ
        ["rect", 16, 36, 132, 62, "sky", "sky-fill"],
        ["text", 82, 54, "共和政（前509〜）", "sky", 12, "center"],
        ["text", 82, 72, "元老院・護民官", "text", 12, "center"],
        ["text", 82, 88, "ポエニ戦争→内乱", "muted", 12, "center"],

        ["arrow", 148, 67, 168, 67, "amber"],

        ["rect", 172, 36, 136, 62, "amber", "amber-fill"],
        ["text", 240, 54, "元首政（前27〜）", "amber", 12, "center"],
        ["text", 240, 72, "アウグストゥス", "text", 12, "center"],
        ["text", 240, 88, "パクス=ロマーナ", "muted", 12, "center"],

        ["arrow", 308, 67, 328, 67, "rose"],

        ["rect", 332, 36, 132, 62, "rose", "rose-fill"],
        ["text", 398, 54, "専制君主政（284〜）", "rose", 12, "center"],
        ["text", 398, 72, "ディオクレティアヌス", "text", 12, "center"],
        ["text", 398, 88, "395年 東西分裂", "muted", 12, "center"],

        // 下段：キリスト教の階段
        ["text", 240, 114, "キリスト教の4段階（迫害 → 国教化）", "purple", 12, "center"],

        ["rect", 16, 160, 102, 42, "rose", "rose-fill"],
        ["text", 67, 175, "1世紀：成立", "rose", 12, "center"],
        ["text", 67, 193, "皇帝崇拝拒否・迫害", "text", 12, "center"],

        ["arrow", 118, 172, 134, 164, "purple"],

        ["rect", 136, 146, 102, 56, "teal", "teal-fill"],
        ["text", 187, 164, "313年：公認", "teal", 12, "center"],
        ["text", 187, 184, "ミラノ勅令", "text", 12, "center"],

        ["arrow", 238, 160, 254, 152, "purple"],

        ["rect", 256, 134, 100, 68, "sky", "sky-fill"],
        ["text", 306, 154, "325年：正統", "sky", 12, "center"],
        ["text", 306, 174, "ニケーア", "text", 12, "center"],
        ["text", 306, 190, "公会議", "text", 12, "center"],

        ["arrow", 356, 148, 372, 140, "purple"],

        ["rect", 374, 124, 90, 78, "purple", "purple-fill"],
        ["text", 419, 146, "392年：国教", "purple", 12, "center"],
        ["text", 419, 168, "テオドシウス", "text", 12, "center"],
        ["text", 419, 188, "西欧の基盤へ", "muted", 12, "center"]
      ]
    },

    // ==================== 2. 古代インド・中国王朝とシルクロード（4図） ====================

    // 5. 古代インド
    "wh-inq-ancient-india": {
      caption: "アーリア人のヴァルナ制を背景に仏教が誕生し、マウリヤ→クシャーナ→グプタの3王朝で宗教と古典文化が展開した。",
      shapes: [
        ["text", 240, 20, "古代インドの身分制度（ヴァルナ）と3王朝の宗教・文化", "sky", 13, "center"],

        // 左：ヴァルナ制ピラミッド
        ["text", 104, 42, "ヴァルナ制（4身分）", "orange", 13, "center"],
        ["path", "M 104 54 L 136 86 L 72 86 Z", "amber", "amber-fill"],
        ["text", 104, 76, "バラモン", "amber", 12, "center"],
        ["path", "M 72 88 L 136 88 L 154 120 L 54 120 Z", "rose", "rose-fill"],
        ["text", 104, 105, "クシャトリヤ（武士）", "text", 12, "center"],
        ["path", "M 54 122 L 154 122 L 172 154 L 36 154 Z", "teal", "teal-fill"],
        ["text", 104, 139, "ヴァイシャ（平民）", "text", 12, "center"],
        ["path", "M 36 156 L 172 156 L 190 190 L 18 190 Z", "purple", "purple-fill"],
        ["text", 104, 174, "シュードラ（隷属民）", "text", 12, "center"],
        ["text", 104, 202, "バラモン教への批判→仏教誕生", "muted", 12, "center"],

        // 右：3王朝
        ["rect", 214, 38, 250, 46, "teal", "teal-fill"],
        ["text", 339, 54, "マウリヤ朝（アショーカ王）", "teal", 13, "center"],
        ["text", 339, 73, "上座部仏教（スリランカ・東南アジアへ）", "text", 12, "center"],

        ["arrow", 339, 84, 339, 98, "muted"],

        ["rect", 214, 100, 250, 46, "sky", "sky-fill"],
        ["text", 339, 116, "クシャーナ朝（カニシカ王）", "sky", 13, "center"],
        ["text", 339, 135, "大乗仏教・ガンダーラ美術（初の仏像）", "text", 12, "center"],

        ["arrow", 339, 146, 339, 160, "muted"],

        ["rect", 214, 162, 250, 44, "amber", "amber-fill"],
        ["text", 339, 177, "グプタ朝（インド古典文化の完成）", "amber", 13, "center"],
        ["text", 339, 195, "ヒンドゥー教・アジャンター・ゼロの概念", "text", 12, "center"]
      ]
    },

    // 6. 春秋戦国・諸子百家と秦・漢の帝国
    "wh-mid1-qin-han-dynasty": {
      caption: "春秋戦国の諸子百家を経て、秦が法家と郡県制で初の統一を果たし、漢が儒学・製紙法・シルクロードで帝国を定着させた。",
      shapes: [
        ["text", 240, 20, "春秋戦国・諸子百家 → 秦の統一 → 漢帝国", "sky", 14, "center"],

        // 左：諸子百家
        ["rect", 16, 38, 126, 164, "purple", "purple-fill"],
        ["text", 79, 56, "春秋戦国時代", "purple", 13, "center"],
        ["text", 79, 74, "鉄器・牛耕→戦乱", "muted", 12, "center"],
        ["rect", 22, 86, 114, 30, "amber", "amber-fill"],
        ["text", 79, 101, "儒家:孔子(仁・礼)", "text", 12, "center"],
        ["rect", 22, 122, 114, 30, "rose", "rose-fill"],
        ["text", 79, 137, "法家:韓非子(法)", "text", 12, "center"],
        ["rect", 22, 158, 114, 30, "teal", "teal-fill"],
        ["text", 79, 173, "道家:老子(無為)", "text", 12, "center"],

        ["arrow", 142, 120, 160, 120, "rose"],

        // 中央：秦
        ["rect", 164, 38, 138, 164, "rose", "rose-fill"],
        ["text", 233, 56, "秦（前221年統一）", "rose", 13, "center"],
        ["text", 233, 76, "始皇帝（法家）", "amber", 12, "center"],
        ["text", 233, 100, "・全国に郡県制", "text", 12, "center"],
        ["text", 233, 122, "・文字/貨幣/度量衡", "text", 12, "center"],
        ["text", 233, 144, "・万里の長城(匈奴)", "text", 12, "center"],
        ["text", 233, 168, "厳しい統治で短命", "muted", 12, "center"],
        ["text", 233, 188, "（約15年で滅亡）", "muted", 12, "center"],

        ["arrow", 302, 120, 320, 120, "sky"],

        // 右：漢
        ["rect", 324, 38, 140, 164, "sky", "sky-fill"],
        ["text", 394, 56, "漢（前漢・後漢）", "sky", 13, "center"],
        ["text", 394, 76, "武帝（儒学官学化）", "amber", 12, "center"],
        ["text", 394, 100, "・郡国制→郡県制", "text", 12, "center"],
        ["text", 394, 122, "・張騫と西域開拓", "text", 12, "center"],
        ["text", 394, 144, "・蔡倫の製紙法", "text", 12, "center"],
        ["text", 394, 166, "・倭の奴国王へ金印", "teal", 12, "center"],
        ["text", 394, 188, "約400年の大帝国", "muted", 12, "center"]
      ]
    },

    // 7. 魏晋南北朝〜隋・唐の律令と東アジア文化圏
    "wh-mid1-sui-tang-east-asia": {
      caption: "唐の律令体制（前期→後期の転換）と、長安を中心に漢字・儒教・大乗仏教・律令を共有した東アジア文化圏。",
      shapes: [
        ["text", 240, 20, "唐の律令体制の転換と東アジア文化圏の広がり", "sky", 13, "center"],

        // 左：唐の前期→後期転換
        ["rect", 16, 38, 198, 72, "amber", "amber-fill"],
        ["text", 115, 54, "隋→唐前期（律令体制）", "amber", 13, "center"],
        ["text", 115, 74, "均田制・租庸調・府兵制", "text", 12, "center"],
        ["text", 115, 94, "三省六部・科挙・大運河", "muted", 12, "center"],

        ["arrow", 115, 110, 115, 134, "rose"],
        ["text", 162, 122, "安史の乱(755)", "rose", 12, "center"],

        ["rect", 16, 136, 198, 66, "rose", "rose-fill"],
        ["text", 115, 154, "唐後期（制度転換）", "rose", 13, "center"],
        ["text", 115, 174, "荘園拡大→両税法・募兵制", "text", 12, "center"],
        ["text", 115, 192, "節度使の自立→907年滅亡", "muted", 12, "center"],

        // 右：東アジア文化圏の放射図
        ["circle", 342, 122, 80, "sky", "sky-fill"],
        ["circle", 342, 122, 34, "orange", "orange-fill"],
        ["text", 342, 116, "唐", "orange", 14, "center"],
        ["text", 342, 132, "長安", "text", 12, "center"],

        ["arrow", 342, 88, 342, 62, "teal"],
        ["text", 342, 52, "渤海", "teal", 12, "center"],

        ["arrow", 374, 114, 404, 102, "teal"],
        ["text", 428, 96, "新羅", "teal", 12, "center"],

        ["arrow", 374, 132, 412, 148, "amber"],
        ["text", 436, 152, "日本", "amber", 13, "center"],
        ["text", 436, 168, "遣唐使", "muted", 12, "center"],

        ["text", 342, 190, "4要素：漢字・儒教・大乗仏教・律令", "sky", 12, "center"]
      ]
    },

    // 8. シルクロードと東西文明の交流
    "wh-inq-silk-road-exchange": {
      caption: "ユーラシアを結んだシルクロードは草原・オアシス・海の3大ルートから成り、物資・技術・宗教が双方向に移動した。",
      shapes: [
        ["text", 240, 20, "シルクロードの3大ルートと東西交流（陸と海のネットワーク）", "sky", 13, "center"],

        // 西端（ローマ・西アジア）
        ["rect", 16, 46, 94, 120, "purple", "purple-fill"],
        ["text", 63, 70, "西アジア", "purple", 13, "center"],
        ["text", 63, 88, "地中海", "purple", 13, "center"],
        ["text", 63, 116, "ガラス・馬", "text", 12, "center"],
        ["text", 63, 134, "ブドウ・銀器", "text", 12, "center"],
        ["text", 63, 152, "景教・祆教", "muted", 12, "center"],

        // 東端（長安・東アジア）
        ["rect", 370, 46, 94, 120, "orange", "orange-fill"],
        ["text", 417, 70, "中国・長安", "orange", 13, "center"],
        ["text", 417, 88, "東アジア", "orange", 13, "center"],
        ["text", 417, 116, "絹織物・紙", "text", 12, "center"],
        ["text", 417, 134, "陶磁器・茶", "text", 12, "center"],
        ["text", 417, 152, "正倉院へ", "muted", 12, "center"],

        // 3大ルート
        // 1. 草原の道
        ["path", "M 110 66 Q 240 36 370 66", "teal", "transparent"],
        ["text", 240, 44, "① 草原の道（スキタイ・匈奴・突厥）", "teal", 12, "center"],

        // 2. オアシスの道
        ["line", 110, 106, 370, 106, "amber"],
        ["circle", 206, 106, 5, "amber", "amber"],
        ["circle", 294, 106, 5, "amber", "amber"],
        ["text", 206, 92, "サマルカンド", "amber", 12, "center"],
        ["text", 294, 92, "敦煌", "amber", 12, "center"],
        ["text", 240, 122, "② オアシスの道（ソグド商人・大乗仏教・製紙法）", "text", 12, "center"],

        // 3. 海の道
        ["path", "M 110 150 Q 240 184 370 150", "sky", "transparent"],
        ["text", 240, 160, "③ 海の道（季節風貿易・ダウ船・陶磁の道）", "sky", 12, "center"],

        // 下部ポイント
        ["rect", 46, 180, 388, 24, "rose", "rose-fill"],
        ["text", 240, 192, "751年タラス河畔の戦い：中国製紙法→サマルカンド→西欧へ伝播", "text", 12, "center"]
      ]
    },

    // ==================== 3. イスラーム世界と東西交流（3図） ====================

    // 9. イスラーム教の成立とウマイヤ朝・アッバース朝
    "wh-mid1-islam-caliphates": {
      caption: "622年のヒジュラから拡大したイスラーム世界は、アラブ人優遇のウマイヤ朝から全ムスリム平等のアッバース朝へ発展した。",
      shapes: [
        ["text", 240, 20, "イスラーム教の誕生とウマイヤ朝 → アッバース朝の転換", "sky", 13, "center"],

        // 流れ4ステップ
        ["rect", 16, 38, 100, 92, "teal", "teal-fill"],
        ["text", 66, 56, "ムハンマド", "teal", 13, "center"],
        ["text", 66, 76, "610年ごろ開教", "text", 12, "center"],
        ["text", 66, 96, "622年ヒジュラ", "amber", 12, "center"],
        ["text", 66, 114, "クルアーン・五行", "muted", 12, "center"],

        ["arrow", 116, 84, 130, 84, "teal"],

        ["rect", 134, 38, 92, 92, "sky", "sky-fill"],
        ["text", 180, 56, "正統カリフ", "sky", 13, "center"],
        ["text", 180, 76, "632〜661", "muted", 12, "center"],
        ["text", 180, 96, "ササン朝滅亡", "text", 12, "center"],
        ["text", 180, 114, "スンナ・シーア", "rose", 12, "center"],

        ["arrow", 226, 84, 240, 84, "amber"],

        ["rect", 244, 38, 102, 92, "amber", "amber-fill"],
        ["text", 295, 56, "ウマイヤ朝", "amber", 13, "center"],
        ["text", 295, 74, "都：ダマスクス", "text", 12, "center"],
        ["text", 295, 94, "アラブ人優遇", "rose", 12, "center"],
        ["text", 295, 114, "イベリア半島進出", "muted", 12, "center"],

        ["arrow", 346, 84, 360, 84, "purple"],

        ["rect", 364, 38, 100, 92, "purple", "purple-fill"],
        ["text", 414, 56, "アッバース朝", "purple", 13, "center"],
        ["text", 414, 74, "都：バグダード", "text", 12, "center"],
        ["text", 414, 94, "全ムスリム平等", "teal", 12, "center"],
        ["text", 414, 114, "750〜1258年", "muted", 12, "center"],

        // 下段：異教徒政策と宗派
        ["rect", 16, 146, 218, 56, "sky", "sky-fill"],
        ["text", 125, 164, "啓典の民への寛容政策", "sky", 12, "center"],
        ["text", 125, 184, "ジズヤ(人頭税)納付で信仰を容認", "text", 12, "center"],

        ["rect", 246, 146, 218, 56, "orange", "orange-fill"],
        ["text", 355, 164, "アラブ帝国 → イスラーム帝国", "orange", 12, "center"],
        ["text", 355, 184, "非アラブ改宗者のジズヤ免除で統合", "text", 12, "center"]
      ]
    },

    // 10. イスラームの商業ネットワーク・科学と文化
    "wh-inq-islam-commerce-science": {
      caption: "バグダードの「知恵の館」で古代の知を翻訳・統合したイスラーム科学は、トレドやシチリア経由で西欧ルネサンスを促した。",
      shapes: [
        ["text", 240, 20, "イスラーム科学の知的統合とヨーロッパへの伝播", "sky", 13, "center"],

        // 左：3つの源流
        ["rect", 16, 38, 108, 42, "sky", "sky-fill"],
        ["text", 70, 54, "ギリシア古典", "sky", 12, "center"],
        ["text", 70, 70, "哲学・医学", "muted", 12, "center"],

        ["rect", 16, 90, 108, 42, "teal", "teal-fill"],
        ["text", 70, 106, "インド数学", "teal", 12, "center"],
        ["text", 70, 122, "ゼロ・十進法", "muted", 12, "center"],

        ["rect", 16, 142, 108, 42, "orange", "orange-fill"],
        ["text", 70, 158, "ペルシア・中国", "orange", 12, "center"],
        ["text", 70, 174, "天文・製紙法", "muted", 12, "center"],

        ["arrow", 124, 59, 154, 96, "sky"],
        ["arrow", 124, 111, 154, 111, "teal"],
        ["arrow", 124, 163, 154, 126, "orange"],

        // 中央：知恵の館と科学成果
        ["rect", 158, 38, 156, 146, "purple", "purple-fill"],
        ["text", 236, 56, "知恵の館（バグダード）", "purple", 12, "center"],
        ["text", 236, 74, "アラビア語翻訳と発展", "amber", 12, "center"],
        ["line", 170, 86, 302, 86, "purple"],
        ["text", 236, 102, "代数学(フワーリズミー)", "text", 12, "center"],
        ["text", 236, 122, "医学典範(イブン=シーナー)", "text", 12, "center"],
        ["text", 236, 142, "化学・光学・天文学", "text", 12, "center"],
        ["text", 236, 164, "ダウ船・為替手形・商業網", "teal", 12, "center"],

        ["arrow", 314, 90, 344, 72, "amber"],
        ["arrow", 314, 132, 344, 150, "amber"],

        // 右：ヨーロッパへの2大窓口
        ["rect", 348, 42, 116, 58, "amber", "amber-fill"],
        ["text", 406, 60, "イベリア半島", "amber", 12, "center"],
        ["text", 406, 78, "トレド翻訳学派", "text", 12, "center"],

        ["rect", 348, 118, 116, 58, "amber", "amber-fill"],
        ["text", 406, 136, "シチリア島", "amber", 12, "center"],
        ["text", 406, 154, "ラテン語重訳", "text", 12, "center"],

        ["text", 240, 200, "中世西欧の「12世紀ルネサンス」・大学誕生・近代科学の原動力に", "sky", 12, "center"]
      ]
    },

    // 11. トルコ系イスラーム王朝（セルジューク朝・ティムール朝）
    "wh-inq-turkic-islamic-dynasties": {
      caption: "セルジューク朝でカリフ（宗教）とスルタン（世俗）の分担とイクター制が定着し、のちにティムール朝が中央アジアに栄えた。",
      shapes: [
        ["text", 240, 20, "トルコ系イスラーム王朝の政治構造と展開", "sky", 14, "center"],

        // 左：セルジューク朝
        ["rect", 16, 38, 214, 162, "amber", "amber-fill"],
        ["text", 123, 56, "セルジューク朝（11世紀〜）", "amber", 13, "center"],

        ["rect", 28, 70, 90, 44, "purple", "purple-fill"],
        ["text", 73, 86, "カリフ", "purple", 12, "center"],
        ["text", 73, 102, "宗教的権威", "text", 12, "center"],

        ["rect", 128, 70, 90, 44, "orange", "orange-fill"],
        ["text", 173, 86, "スルタン", "orange", 12, "center"],
        ["text", 173, 102, "世俗の最高権力", "text", 12, "center"],

        ["text", 123, 132, "軍事制度：イクター制（徴税権付与）", "text", 12, "center"],
        ["text", 123, 154, "1071年マンジケルトの戦い勝利", "rose", 12, "center"],
        ["arrow", 123, 164, 123, 178, "rose"],
        ["text", 123, 190, "ビザンツ救援要請→十字軍の契機", "text", 12, "center"],

        // 右：アイユーブ/マムルーク＆ティムール朝
        ["rect", 246, 38, 218, 66, "teal", "teal-fill"],
        ["text", 355, 56, "アイユーブ朝 → マムルーク朝", "teal", 12, "center"],
        ["text", 355, 76, "サラディン(エルサレム奪回)", "text", 12, "center"],
        ["text", 355, 94, "カイロでモンゴル西進を阻止", "muted", 12, "center"],

        ["rect", 246, 114, 218, 86, "sky", "sky-fill"],
        ["text", 355, 132, "ティムール帝国（1370〜1507）", "sky", 13, "center"],
        ["text", 355, 152, "都サマルカンド・アンカラの戦い勝利", "text", 12, "center"],
        ["text", 355, 172, "ティムール=ルネサンス（細密画・天文）", "amber", 12, "center"],
        ["text", 355, 190, "子孫バーブル→インド・ムガル帝国へ", "muted", 12, "center"]
      ]
    },

    // ==================== 4. 中世ヨーロッパと十字軍（3図） ====================

    // 12. ゲルマン民族移動・フランク王国と封建社会・荘園制
    "wh-inq-medieval-feudal-manor": {
      caption: "西欧中世社会は、主君と家臣の双務的契約に基づく封建的主従関係と、農奴・三圃制による荘園制の二層で成り立った。",
      shapes: [
        ["text", 240, 20, "中世西欧の封建社会（主従関係）と荘園制・三圃制", "sky", 13, "center"],

        // 左：主従関係（双務的契約）
        ["rect", 16, 38, 218, 164, "sky", "sky-fill"],
        ["text", 125, 56, "① 封建的主従関係（双務契約）", "sky", 12, "center"],

        ["rect", 72, 70, 106, 32, "amber", "amber-fill"],
        ["text", 125, 86, "国王・大諸侯(主君)", "amber", 12, "center"],

        ["arrow", 94, 102, 94, 146, "teal"],
        ["text", 56, 124, "封土・保護", "teal", 12, "center"],

        ["arrow", 156, 146, 156, 102, "orange"],
        ["text", 194, 124, "軍役・忠誠", "orange", 12, "center"],

        ["rect", 72, 148, 106, 32, "purple", "purple-fill"],
        ["text", 125, 164, "家臣（騎士・領主）", "text", 12, "center"],
        ["text", 125, 192, "不輸不入権→地方分権", "muted", 12, "center"],

        // 右：荘園制と三圃制
        ["rect", 246, 38, 218, 164, "teal", "teal-fill"],
        ["text", 355, 56, "② 荘園制と三圃制（自給自足）", "teal", 12, "center"],

        ["circle", 355, 114, 42, "amber", "amber-fill"],
        ["line", 355, 114, 355, 72, "amber"],
        ["line", 355, 114, 391, 135, "amber"],
        ["line", 355, 114, 319, 135, "amber"],
        ["text", 336, 98, "春耕", "text", 12, "center"],
        ["text", 374, 98, "秋耕", "text", 12, "center"],
        ["text", 355, 138, "休閑地", "muted", 12, "center"],

        ["text", 355, 170, "農奴：移動不可・賦役/貢納", "text", 12, "center"],
        ["text", 355, 190, "フランク分裂→仏・独・伊原型", "muted", 12, "center"]
      ]
    },

    // 13. ローマ教皇権の伸長と十字軍
    "wh-inq-papacy-crusades": {
      caption: "カノッサの屈辱から頂点に達したローマ教皇権は、十字軍の失敗とアナーニ事件を境に衰退し王権伸長へ移った。",
      shapes: [
        ["text", 240, 20, "ローマ教皇権の盛衰カーブと十字軍の歴史的影響", "sky", 13, "center"],

        // 軸
        ["line", 24, 132, 456, 132, "dim"],
        // 盛衰曲線
        ["path", "M 36 120 Q 170 28 240 44 Q 330 62 436 122", "purple", "transparent"],

        ["circle", 66, 102, 5, "amber", "amber"],
        ["text", 68, 86, "1077 カノッサ", "amber", 12, "center"],
        ["text", 68, 122, "教皇＞皇帝", "muted", 12, "center"],

        ["circle", 156, 56, 5, "rose", "rose"],
        ["text", 152, 42, "1096 十字軍開始", "rose", 12, "center"],

        ["circle", 246, 44, 6, "purple", "purple"],
        ["text", 236, 62, "インノケンティウス3世", "purple", 12, "center"],
        ["text", 236, 78, "（教皇権の頂点）", "text", 12, "center"],

        ["circle", 344, 78, 5, "orange", "orange"],
        ["text", 376, 56, "1291 十字軍失敗", "orange", 12, "center"],

        ["circle", 418, 114, 5, "sky", "sky"],
        ["text", 412, 98, "1303 アナーニ事件", "sky", 12, "center"],
        ["text", 412, 124, "バビロン捕囚へ", "muted", 12, "center"],

        // 下段：十字軍の4大結果
        ["rect", 16, 144, 106, 58, "rose", "rose-fill"],
        ["text", 69, 164, "① 教皇・諸侯", "rose", 12, "center"],
        ["text", 69, 184, "威信低下・没落", "text", 12, "center"],

        ["rect", 130, 144, 106, 58, "sky", "sky-fill"],
        ["text", 183, 164, "② 国王権力", "sky", 12, "center"],
        ["text", 183, 184, "中央集権化", "text", 12, "center"],

        ["rect", 244, 144, 106, 58, "amber", "amber-fill"],
        ["text", 297, 164, "③ 東方貿易", "amber", 12, "center"],
        ["text", 297, 184, "伊都市が繁栄", "text", 12, "center"],

        ["rect", 358, 144, 106, 58, "teal", "teal-fill"],
        ["text", 411, 164, "④ 文化流入", "teal", 12, "center"],
        ["text", 411, 184, "イスラーム科学", "text", 12, "center"]
      ]
    },

    // 14. 中世都市・ギルド・商業ルネサンスと百年戦争
    "wh-inq-medieval-cities-hundred-years": {
      caption: "南北の商業圏が結ぶ商業ルネサンスと都市・ギルドの成長、黒死病・百年戦争を経て、封建社会は解体へ向かった。",
      shapes: [
        ["text", 240, 20, "商業ルネサンスの2大商業圏と封建社会の解体", "sky", 13, "center"],

        // 左：2大商業圏と結節点
        ["rect", 16, 36, 210, 44, "sky", "sky-fill"],
        ["text", 121, 52, "北ドイツ・バルト海商業圏", "sky", 12, "center"],
        ["text", 121, 69, "ハンザ同盟（穀物・毛皮）", "text", 12, "center"],

        ["arrow", 121, 80, 121, 98, "amber"],
        ["arrow", 121, 152, 121, 134, "amber"],

        ["rect", 30, 100, 182, 34, "amber", "amber-fill"],
        ["text", 121, 117, "フランドル・シャンパーニュ大市", "text", 12, "center"],

        ["rect", 16, 154, 210, 46, "teal", "teal-fill"],
        ["text", 121, 170, "北イタリア商業圏（地中海）", "teal", 12, "center"],
        ["text", 121, 188, "ヴェネツィア・ジェノヴァ（香辛料）", "text", 12, "center"],

        // 右：中世解体の3要因→王権国家
        ["rect", 244, 36, 220, 38, "purple", "purple-fill"],
        ["text", 354, 50, "中世都市の自治・ギルド(ツンフト)", "purple", 12, "center"],
        ["text", 354, 66, "貨幣経済→労働地代から貨幣地代へ", "text", 12, "center"],

        ["rect", 244, 82, 220, 38, "rose", "rose-fill"],
        ["text", 354, 96, "14世紀ペスト(黒死病)と農民反乱", "rose", 12, "center"],
        ["text", 354, 112, "人手不足→西欧で農奴解放が加速", "text", 12, "center"],

        ["rect", 244, 128, 220, 38, "orange", "orange-fill"],
        ["text", 354, 142, "百年戦争(1337〜1453)・ばら戦争", "orange", 12, "center"],
        ["text", 354, 158, "火砲・歩兵→騎士没落・ジャンヌ=ダルク", "text", 12, "center"],

        ["arrow", 354, 166, 354, 178, "amber"],
        ["rect", 268, 178, 172, 24, "amber", "amber-fill"],
        ["text", 354, 190, "英仏の強力な中央集権王権へ", "text", 12, "center"]
      ]
    },

    // ==================== 5. モンゴル帝国・明清・オスマン帝国（4図） ====================

    // 15. モンゴル帝国とパクス・モンゴリカ
    "wh-mid2-mongol-pax-mongolica": {
      caption: "元朝（大都）と諸ハン国が駅伝制（ジャムチ）と海路で結ばれ、ユーラシアを横断する「パクス＝モンゴリカ」が生まれた。",
      shapes: [
        ["text", 240, 20, "モンゴル帝国の諸ハン国とパクス＝モンゴリカ", "sky", 13, "center"],

        // 諸ハン国配置（西→東）
        ["rect", 16, 44, 108, 48, "purple", "purple-fill"],
        ["text", 70, 62, "キプチャク", "purple", 12, "center"],
        ["text", 70, 79, "ハン国(ロシア)", "text", 12, "center"],

        ["rect", 16, 106, 108, 48, "teal", "teal-fill"],
        ["text", 70, 124, "イル=ハン国", "teal", 12, "center"],
        ["text", 70, 141, "(西アジア)", "text", 12, "center"],

        ["rect", 156, 74, 114, 52, "sky", "sky-fill"],
        ["text", 213, 92, "チャガタイ", "sky", 12, "center"],
        ["text", 213, 110, "ハン国(中央亜)", "text", 12, "center"],

        ["rect", 304, 52, 160, 96, "amber", "amber-fill"],
        ["text", 384, 72, "元（フビライ=ハン）", "amber", 13, "center"],
        ["text", 384, 92, "都：大都（北京）", "text", 12, "center"],
        ["text", 384, 112, "色目人重用・交鈔", "text", 12, "center"],
        ["text", 384, 132, "日本へ元寇(1274/81)", "rose", 12, "center"],

        // 駅伝制（ジャムチ）の接続線
        ["line", 124, 68, 156, 90, "orange"],
        ["line", 124, 130, 156, 110, "orange"],
        ["line", 270, 100, 304, 100, "orange"],
        ["text", 213, 52, "駅伝制(ジャムチ)・通行証", "orange", 12, "center"],

        // 海の道＆交流成果
        ["path", "M 70 154 Q 220 180 384 148", "sky", "transparent"],
        ["text", 230, 174, "南海・インド洋貿易（泉州〜ペルシア湾）", "sky", 12, "center"],

        ["rect", 24, 184, 432, 22, "purple", "purple-fill"],
        ["text", 240, 195, "マルコ=ポーロ・イブン=バットゥータ ／ 三大発明(羅針盤・火薬・印刷)が西欧へ", "text", 12, "center"]
      ]
    },

    // 16. 明朝と清朝の統治
    "wh-inq-ming-qing-empires": {
      caption: "明・清では世界銀の流入に伴い税制が一条鞭法から地丁銀へ進み、清は満漢併用と藩部統治で多民族帝国を築いた。",
      shapes: [
        ["text", 240, 20, "明朝・清朝の統治体制と世界銀による税制変化", "sky", 13, "center"],

        // 左：明朝
        ["rect", 16, 38, 198, 118, "orange", "orange-fill"],
        ["text", 115, 56, "明朝（1368〜1644・漢人）", "orange", 13, "center"],
        ["text", 115, 76, "洪武帝：皇帝独裁・里甲制・海禁", "text", 12, "center"],
        ["text", 115, 96, "永楽帝：北京遷都・鄭和の大航海", "text", 12, "center"],
        ["text", 115, 116, "北虜南倭→張居正の改革", "muted", 12, "center"],
        ["rect", 34, 126, 162, 22, "amber", "amber-fill"],
        ["text", 115, 137, "税制：一条鞭法（銀納一括）", "text", 12, "center"],

        ["arrow", 214, 98, 240, 98, "amber"],

        // 右：清朝
        ["rect", 244, 38, 220, 118, "sky", "sky-fill"],
        ["text", 354, 56, "清朝（1616〜1912・満洲族）", "sky", 13, "center"],
        ["text", 354, 76, "アメ：満漢併用・科挙・儒教保護", "teal", 12, "center"],
        ["text", 354, 96, "ムチ：辮髪強制・文字の獄", "rose", 12, "center"],
        ["text", 354, 114, "康熙・雍正・乾隆（藩部・公行貿易）", "text", 12, "center"],
        ["rect", 264, 126, 180, 22, "amber", "amber-fill"],
        ["text", 354, 137, "税制：地丁銀制（人口急増）", "text", 12, "center"],

        // 下段：世界銀の流入
        ["rect", 16, 168, 448, 34, "purple", "purple-fill"],
        ["text", 240, 185, "日本銀・アメリカ大陸銀（ポトシ）が茶・生糸・陶磁器の代価として中国へ流入", "text", 12, "center"]
      ]
    },

    // 17. オスマン帝国とサファヴィー朝
    "wh-inq-ottoman-safavid": {
      caption: "スンナ派のオスマン帝国はミッレト制とデヴシルメ制で多民族を統治し、東ではシーア派のサファヴィー朝が並び立った。",
      shapes: [
        ["text", 240, 20, "オスマン帝国の多民族統治とサファヴィー朝ペルシア", "sky", 13, "center"],

        // 左：オスマン帝国
        ["rect", 16, 38, 276, 164, "teal", "teal-fill"],
        ["text", 154, 56, "オスマン帝国（スンナ派・都イスタンブール）", "teal", 12, "center"],

        ["rect", 64, 68, 180, 28, "amber", "amber-fill"],
        ["text", 154, 82, "スルタン(スレイマン1世等)", "amber", 12, "center"],

        ["arrow", 114, 96, 76, 114, "sky"],
        ["arrow", 194, 96, 228, 114, "orange"],

        ["rect", 24, 116, 124, 52, "sky", "sky-fill"],
        ["text", 86, 132, "ミッレト制", "sky", 12, "center"],
        ["text", 86, 148, "非ムスリムに宗派別", "text", 12, "center"],
        ["text", 86, 162, "自治(ジズヤ納付)", "muted", 12, "center"],

        ["rect", 156, 116, 128, 52, "orange", "orange-fill"],
        ["text", 220, 132, "デヴシルメ制", "orange", 12, "center"],
        ["text", 220, 148, "常備歩兵イェニチェリ", "text", 12, "center"],
        ["text", 220, 162, "＋騎兵ティマール制", "muted", 12, "center"],

        ["text", 154, 188, "1453ビザンツ滅亡・プレヴェザ・特権協定", "text", 12, "center"],

        // 右：サファヴィー朝
        ["rect", 304, 38, 160, 164, "purple", "purple-fill"],
        ["text", 384, 58, "サファヴィー朝", "purple", 13, "center"],
        ["text", 384, 78, "（1501〜1736・イラン）", "muted", 12, "center"],
        ["rect", 316, 92, 136, 30, "rose", "rose-fill"],
        ["text", 384, 107, "シーア派を国教化", "rose", 12, "center"],
        ["text", 384, 140, "アッバース1世", "amber", 12, "center"],
        ["text", 384, 160, "都イスファハーン", "text", 12, "center"],
        ["text", 384, 180, "「世界の半分」・生糸", "muted", 12, "center"]
      ]
    },

    // 18. ムガル帝国とインド洋海域世界
    "wh-inq-mughal-indian-ocean": {
      caption: "アクバルの融和政策で栄えたムガル帝国とインド洋海域世界は、18世紀の英仏抗争（プラッシーの戦い）を経てイギリス支配へ傾いた。",
      shapes: [
        ["text", 240, 20, "ムガル帝国の盛衰とインド洋海域世界の交易網", "sky", 13, "center"],

        // 上段：ムガル帝国4代の流れ
        ["rect", 16, 36, 82, 56, "amber", "amber-fill"],
        ["text", 57, 54, "バーブル", "amber", 12, "center"],
        ["text", 57, 74, "1526建国", "text", 12, "center"],

        ["arrow", 98, 64, 110, 64, "teal"],

        ["rect", 112, 36, 110, 56, "teal", "teal-fill"],
        ["text", 167, 54, "アクバル", "teal", 13, "center"],
        ["text", 167, 74, "ジズヤ廃止・融和", "text", 12, "center"],

        ["arrow", 222, 64, 234, 64, "sky"],

        ["rect", 236, 36, 108, 56, "sky", "sky-fill"],
        ["text", 290, 54, "シャー=ジャハーン", "sky", 12, "center"],
        ["text", 290, 74, "タージ=マハル", "text", 12, "center"],

        ["arrow", 344, 64, 356, 64, "rose"],

        ["rect", 358, 36, 106, 56, "rose", "rose-fill"],
        ["text", 411, 54, "アウラングゼーブ", "rose", 12, "center"],
        ["text", 411, 74, "ジズヤ復活→衰退", "text", 12, "center"],

        // 下段：インド洋海域世界
        ["rect", 16, 108, 448, 94, "purple", "purple-fill"],
        ["text", 240, 124, "インド洋海域世界（季節風・モンスーン交易ネットワーク）", "purple", 12, "center"],

        ["rect", 26, 138, 124, 52, "orange", "orange-fill"],
        ["text", 88, 156, "インド・ムガル", "orange", 12, "center"],
        ["text", 88, 174, "綿織物(キャラコ)", "text", 12, "center"],

        ["arrow", 150, 164, 176, 164, "amber"],
        ["arrow", 176, 164, 150, 164, "amber"],

        ["rect", 180, 138, 124, 52, "teal", "teal-fill"],
        ["text", 242, 156, "東南アジア港市", "teal", 12, "center"],
        ["text", 242, 174, "香辛料・マラッカ", "text", 12, "center"],

        ["arrow", 304, 164, 328, 164, "sky"],

        ["rect", 332, 138, 122, 52, "sky", "sky-fill"],
        ["text", 393, 154, "欧州東インド会社", "sky", 12, "center"],
        ["text", 393, 170, "蘭:ジャワ / 英:インド", "text", 12, "center"],
        ["text", 393, 184, "1757プラッシー勝利", "rose", 12, "center"]
      ]
    },

    // ==================== 6. 大航海時代・ルネサンス・宗教改革（4図） ====================

    // 19. ルネサンスと三大発明
    "wh-inq-renaissance-inventions": {
      caption: "イタリアに始まった人文主義ルネサンスは北方で社会・教会批判へ発展し、三大発明と相まって中世から近代への扉を開いた。",
      shapes: [
        ["text", 240, 20, "ルネサンスの展開（イタリア→北方）と三大発明の衝撃", "sky", 13, "center"],

        // 左：イタリア＝ルネサンス
        ["rect", 16, 38, 204, 86, "amber", "amber-fill"],
        ["text", 118, 54, "イタリア＝ルネサンス（14〜16c）", "amber", 12, "center"],
        ["text", 118, 74, "フィレンツェ・メディチ家保護", "text", 12, "center"],
        ["text", 118, 92, "3大巨匠(ダ=ヴィンチ等)", "text", 12, "center"],
        ["text", 118, 110, "人間性の賛美・古典復興・君主論", "muted", 12, "center"],

        ["arrow", 220, 81, 256, 81, "amber"],
        ["text", 238, 68, "波及", "amber", 12, "center"],

        // 右：北方ルネサンス
        ["rect", 260, 38, 204, 86, "purple", "purple-fill"],
        ["text", 362, 54, "北方ルネサンス（16世紀）", "purple", 12, "center"],
        ["text", 362, 74, "エラスムス・トマス=モア", "text", 12, "center"],
        ["text", 362, 92, "シェイクスピア・セルバンテス", "text", 12, "center"],
        ["text", 362, 110, "教会・社会批判→宗教改革へ", "rose", 12, "center"],

        // 下段：三大発明
        ["rect", 16, 138, 142, 64, "sky", "sky-fill"],
        ["text", 87, 156, "① 活版印刷術", "sky", 13, "center"],
        ["text", 87, 175, "グーテンベルク", "text", 12, "center"],
        ["text", 87, 192, "思想・聖書が爆発拡散", "muted", 12, "center"],

        ["rect", 169, 138, 142, 64, "teal", "teal-fill"],
        ["text", 240, 156, "② 羅針盤", "teal", 13, "center"],
        ["text", 240, 175, "外洋航海が可能に", "text", 12, "center"],
        ["text", 240, 192, "大航海時代へ直結", "muted", 12, "center"],

        ["rect", 322, 138, 142, 64, "rose", "rose-fill"],
        ["text", 393, 156, "③ 火薬（火砲）", "rose", 13, "center"],
        ["text", 393, 175, "中世騎士・城壁が没落", "text", 12, "center"],
        ["text", 393, 192, "国王の中央集権化", "muted", 12, "center"]
      ]
    },

    // 20. 大航海時代と価格革命・三角貿易
    "wh-mid2-age-of-discovery": {
      caption: "ポルトガル（東回り）とスペイン（西回り）の航路開拓により大西洋三角貿易が始まり、銀流入が価格革命を引き起こした。",
      shapes: [
        ["text", 240, 20, "大航海時代の航路開拓と大西洋三角貿易・価格革命", "sky", 13, "center"],

        // 左：大西洋三角貿易の三角形
        ["rect", 16, 38, 224, 164, "sky", "sky-fill"],
        ["text", 128, 54, "大西洋三角貿易（商業革命）", "sky", 12, "center"],

        ["rect", 134, 66, 94, 28, "amber", "amber-fill"],
        ["text", 181, 80, "ヨーロッパ", "amber", 12, "center"],

        ["rect", 24, 108, 86, 30, "teal", "teal-fill"],
        ["text", 67, 123, "アメリカ大陸", "teal", 12, "center"],

        ["rect", 134, 160, 94, 28, "rose", "rose-fill"],
        ["text", 181, 174, "アフリカ", "rose", 12, "center"],

        ["arrow", 181, 94, 181, 156, "orange"],
        ["text", 210, 125, "武器・綿布", "orange", 12, "center"],

        ["arrow", 134, 172, 74, 140, "rose"],
        ["text", 78, 166, "黒人奴隷", "rose", 12, "center"],

        ["arrow", 98, 108, 146, 92, "teal"],
        ["text", 74, 82, "砂糖・銀・綿花", "teal", 12, "center"],

        // 右：航路開拓＆価格革命
        ["rect", 252, 38, 212, 52, "teal", "teal-fill"],
        ["text", 358, 54, "ポルトガル（東回り）", "teal", 12, "center"],
        ["text", 358, 74, "ディアス(喜望峰)→1498ガマ(インド)", "text", 12, "center"],

        ["rect", 252, 98, 212, 52, "amber", "amber-fill"],
        ["text", 358, 114, "スペイン（西回り）", "amber", 12, "center"],
        ["text", 358, 134, "1492コロンブス・1519マゼラン周航", "text", 12, "center"],

        ["rect", 252, 158, 212, 44, "purple", "purple-fill"],
        ["text", 358, 172, "価格革命（米大陸の銀流入→物価高）", "purple", 12, "center"],
        ["text", 358, 190, "封建領主没落・市民階級が台頭", "text", 12, "center"]
      ]
    },

    // 21. 宗教改革と三十年戦争
    "wh-inq-reformation-thirty-years": {
      caption: "ルター・カルヴァン・イギリス国教会のプロテスタント諸派が分立し、カトリックの対抗宗教改革と激突して三十年戦争へ至った。",
      shapes: [
        ["text", 240, 20, "16世紀の宗教改革（プロテスタント分立）と三十年戦争", "sky", 13, "center"],

        // 上：カトリック教会
        ["rect", 156, 34, 168, 30, "amber", "amber-fill"],
        ["text", 240, 49, "ローマ＝カトリック教会", "amber", 13, "center"],

        ["arrow", 190, 64, 80, 82, "sky"],
        ["arrow", 240, 64, 240, 82, "teal"],
        ["arrow", 290, 64, 400, 82, "purple"],

        // プロテスタント3派
        ["rect", 16, 84, 140, 60, "sky", "sky-fill"],
        ["text", 86, 100, "ルター派（独）", "sky", 12, "center"],
        ["text", 86, 118, "1517九十五カ条", "text", 12, "center"],
        ["text", 86, 134, "信仰義認説・諸侯支持", "muted", 12, "center"],

        ["rect", 170, 84, 140, 60, "teal", "teal-fill"],
        ["text", 240, 100, "カルヴァン派", "teal", 12, "center"],
        ["text", 240, 118, "予定説・職業召命観", "text", 12, "center"],
        ["text", 240, 134, "商工業者・ユグノー等", "muted", 12, "center"],

        ["rect", 324, 84, 140, 60, "purple", "purple-fill"],
        ["text", 394, 100, "イギリス国教会", "purple", 12, "center"],
        ["text", 394, 118, "ヘンリ8世(首長法)", "text", 12, "center"],
        ["text", 394, 134, "エリザベス1世(統一法)", "muted", 12, "center"],

        // 下段：対抗宗教改革 vs 三十年戦争
        ["rect", 16, 156, 214, 46, "orange", "orange-fill"],
        ["text", 123, 172, "対抗宗教改革（カトリック）", "orange", 12, "center"],
        ["text", 123, 190, "トリエント公会議・イエズス会", "text", 12, "center"],

        ["arrow", 230, 179, 250, 179, "rose"],

        ["rect", 254, 156, 210, 46, "rose", "rose-fill"],
        ["text", 359, 172, "宗教戦争 → 三十年戦争(1618〜48)", "rose", 12, "center"],
        ["text", 359, 190, "仏参戦で国際戦争化→ウェストファリア", "text", 12, "center"]
      ]
    },

    // 22. 主権国家体制（ウェストファリア条約）と科学革命
    "wh-inq-westphalia-scientific-rev": {
      caption: "1648年ウェストファリア条約で対等な主権国家体制が成立し、同時期の科学革命が近代合理主義の世界観を確立した。",
      shapes: [
        ["text", 240, 20, "主権国家体制の成立（1648）と17世紀の科学革命", "sky", 13, "center"],

        // 左：中世垂直→近代水平
        ["rect", 16, 38, 216, 164, "sky", "sky-fill"],
        ["text", 124, 54, "ウェストファリア条約（1648）", "sky", 12, "center"],

        ["rect", 52, 66, 144, 24, "dim", "transparent"],
        ["text", 124, 78, "中世：教皇・皇帝が上位", "muted", 12, "center"],
        ["arrow", 124, 90, 124, 108, "amber"],
        ["text", 184, 99, "転換", "amber", 12, "center"],

        ["rect", 26, 110, 58, 34, "teal", "teal-fill"],
        ["text", 55, 127, "国家A", "teal", 12, "center"],
        ["rect", 95, 110, 58, 34, "amber", "amber-fill"],
        ["text", 124, 127, "国家B", "amber", 12, "center"],
        ["rect", 164, 110, 58, 34, "purple", "purple-fill"],
        ["text", 193, 127, "国家C", "purple", 12, "center"],

        ["line", 84, 127, 95, 127, "text"],
        ["line", 153, 127, 164, 127, "text"],

        ["text", 124, 162, "対等な主権・内政不干渉・勢力均衡", "text", 12, "center"],
        ["text", 124, 180, "蘭・スイス独立 / グロティウス国際法", "muted", 12, "center"],

        // 右：科学革命チェーン
        ["rect", 246, 38, 218, 164, "purple", "purple-fill"],
        ["text", 355, 54, "17世紀の科学革命と近代哲学", "purple", 12, "center"],

        ["rect", 260, 68, 190, 26, "amber", "amber-fill"],
        ["text", 355, 81, "コペルニクス（地動説）→ケプラー", "text", 12, "center"],
        ["arrow", 355, 94, 355, 104, "amber"],

        ["rect", 260, 106, 190, 26, "teal", "teal-fill"],
        ["text", 355, 119, "ガリレイ（望遠鏡・落体の法則）", "text", 12, "center"],
        ["arrow", 355, 132, 355, 142, "teal"],

        ["rect", 260, 144, 190, 28, "sky", "sky-fill"],
        ["text", 355, 158, "ニュートン(万有引力・力学)", "sky", 12, "center"],

        ["text", 355, 188, "ベーコン(経験論)・デカルト(合理論)", "muted", 12, "center"]
      ]
    },

    // ==================== 7. 絶対王政と欧米の市民革命（4図） ====================

    // 23. ヨーロッパ絶対王政
    "wh-mod-absolutism-mercantilism": {
      caption: "絶対王政は王権神授説を掲げ、官僚制・常備軍・重商主義の3本柱で国家を統治し、東欧では啓蒙専制君主が現れた。",
      shapes: [
        ["text", 240, 20, "ヨーロッパ絶対王政の構造（西欧 vs 東欧啓蒙専制君主）", "sky", 13, "center"],

        // 左：絶対王政の3本柱
        ["rect", 46, 38, 166, 34, "amber", "amber-fill"],
        ["text", 129, 55, "絶対君主（王権神授説）", "amber", 13, "center"],

        ["arrow", 82, 72, 54, 94, "sky"],
        ["arrow", 129, 72, 129, 94, "rose"],
        ["arrow", 176, 72, 204, 94, "teal"],

        ["rect", 16, 96, 70, 56, "sky", "sky-fill"],
        ["text", 51, 116, "官僚制", "sky", 12, "center"],
        ["text", 51, 136, "中央統治", "text", 12, "center"],

        ["rect", 94, 96, 70, 56, "rose", "rose-fill"],
        ["text", 129, 116, "常備軍", "rose", 12, "center"],
        ["text", 129, 136, "国王直属", "text", 12, "center"],

        ["rect", 172, 96, 70, 56, "teal", "teal-fill"],
        ["text", 207, 116, "重商主義", "teal", 12, "center"],
        ["text", 207, 136, "保護貿易", "text", 12, "center"],

        ["rect", 16, 162, 226, 40, "purple", "purple-fill"],
        ["text", 129, 176, "封建貴族と市民階級の均衡の上に成立", "text", 12, "center"],
        ["text", 129, 193, "財源確保→植民地抗争（七年戦争）", "muted", 12, "center"],

        // 右：西欧と東欧の代表君主
        ["rect", 254, 38, 210, 74, "orange", "orange-fill"],
        ["text", 359, 54, "西欧絶対王政（市民成長）", "orange", 12, "center"],
        ["text", 359, 74, "仏：ルイ14世・コルベール", "text", 12, "center"],
        ["text", 359, 92, "英：エリザベス1世 / 西：フェリペ2世", "muted", 12, "center"],

        ["rect", 254, 122, 210, 80, "sky", "sky-fill"],
        ["text", 359, 138, "東欧：啓蒙専制君主（上から近代化）", "sky", 12, "center"],
        ["text", 359, 158, "普:フリードリヒ2世 / 墺:テレジア", "text", 12, "center"],
        ["text", 359, 176, "露：ピョートル1世・エカチェリーナ2世", "text", 12, "center"],
        ["text", 359, 194, "農奴制存続・ポーランド3分割", "rose", 12, "center"]
      ]
    },

    // 24. イギリス革命
    "wh-mod-english-revolutions": {
      caption: "ステュアート朝の専制に対し、清教徒革命と名誉革命・権利の章典（1689）を経て議会主権の立憲君主制が確立した。",
      shapes: [
        ["text", 240, 20, "イギリス革命の展開（1628〜1689）と立憲君主制の確立", "sky", 13, "center"],

        // 年表ライン
        ["line", 24, 92, 456, 92, "dim"],

        // 1. 権利の請願
        ["rect", 16, 36, 94, 46, "amber", "amber-fill"],
        ["text", 63, 52, "1628年", "amber", 12, "center"],
        ["text", 63, 69, "権利の請願", "text", 12, "center"],
        ["circle", 63, 92, 5, "amber", "amber"],

        // 2. 清教徒革命
        ["rect", 104, 106, 142, 62, "rose", "rose-fill"],
        ["text", 175, 122, "清教徒革命", "rose", 12, "center"],
        ["text", 175, 140, "1642〜49 クロムウェル", "text", 12, "center"],
        ["text", 175, 157, "王処刑→共和政・航海法", "muted", 12, "center"],
        ["circle", 175, 92, 5, "rose", "rose"],

        // 3. 王政復古
        ["rect", 214, 36, 108, 46, "purple", "purple-fill"],
        ["text", 268, 52, "1660 王政復古", "purple", 12, "center"],
        ["text", 268, 69, "審査法・人身保護法", "text", 12, "center"],
        ["circle", 268, 92, 5, "purple", "purple"],

        // 4. 名誉革命・権利の章典
        ["rect", 332, 36, 132, 132, "teal", "teal-fill"],
        ["text", 398, 54, "1688 名誉革命", "teal", 13, "center"],
        ["text", 398, 72, "（無血革命）", "muted", 12, "center"],
        ["rect", 342, 84, 112, 32, "sky", "sky-fill"],
        ["text", 398, 100, "1689 権利の章典", "sky", 12, "center"],
        ["text", 398, 132, "立憲君主制の確立", "amber", 12, "center"],
        ["text", 398, 152, "責任内閣制へ", "text", 12, "center"],
        ["circle", 332, 92, 5, "teal", "teal"],

        // 下部まとめ
        ["rect", 16, 178, 448, 26, "sky", "sky-fill"],
        ["text", 240, 191, "ロック(社会契約・抵抗権) → 責任内閣制「王は君臨すれども統治せず」", "text", 12, "center"]
      ]
    },

    // 25. アメリカ独立革命と合衆国憲法
    "wh-mod-american-revolution": {
      caption: "「代表なくして課税なし」から始まった独立戦争は、ロックの人権思想とモンテスキューの三権分立を史上初めて国家体制化した。",
      shapes: [
        ["text", 240, 20, "アメリカ独立革命の流れと合衆国憲法の三権分立", "sky", 13, "center"],

        // 左：独立のステップ
        ["rect", 16, 38, 202, 46, "rose", "rose-fill"],
        ["text", 117, 54, "英の重税（印紙法・茶法）", "rose", 12, "center"],
        ["text", 117, 72, "1773 ボストン茶会事件", "text", 12, "center"],

        ["arrow", 117, 84, 117, 96, "amber"],

        ["rect", 16, 98, 202, 48, "amber", "amber-fill"],
        ["text", 117, 114, "1776 アメリカ独立宣言", "amber", 12, "center"],
        ["text", 117, 132, "ジェファソン起草（ロック抵抗権）", "text", 12, "center"],

        ["arrow", 117, 146, 117, 158, "teal"],

        ["rect", 16, 160, 202, 42, "teal", "teal-fill"],
        ["text", 117, 175, "1783 パリ条約（独立承認）", "teal", 12, "center"],
        ["text", 117, 193, "仏の参戦→仏財政破綻・革命へ", "muted", 12, "center"],

        ["arrow", 218, 122, 244, 122, "sky"],

        // 右：1787年合衆国憲法（三権分立三角形）
        ["rect", 248, 38, 216, 164, "sky", "sky-fill"],
        ["text", 356, 54, "1787年 合衆国憲法（連邦・共和政）", "sky", 12, "center"],

        ["rect", 308, 68, 96, 30, "amber", "amber-fill"],
        ["text", 356, 83, "大統領（行政）", "amber", 12, "center"],

        ["rect", 256, 142, 92, 30, "teal", "teal-fill"],
        ["text", 302, 157, "連邦議会(立法)", "teal", 12, "center"],

        ["rect", 364, 142, 92, 30, "purple", "purple-fill"],
        ["text", 410, 157, "最高裁(司法)", "purple", 12, "center"],

        ["line", 336, 98, 308, 142, "text"],
        ["line", 376, 98, 404, 142, "text"],
        ["line", 348, 157, 364, 157, "text"],
        ["text", 356, 126, "抑制と均衡", "muted", 12, "center"],

        ["text", 356, 188, "三権分立(モンテスキュー) / ワシントン", "text", 12, "center"]
      ]
    },

    // 26. フランス革命とナポレオン帝国
    "wh-mid2-french-revolution-napoleon": {
      caption: "不平等なアンシャン＝レジームを打倒したフランス革命は人権宣言を生み、ナポレオン遠征を通じて欧州へ自由と民族意識を広げた。",
      shapes: [
        ["text", 240, 20, "旧制度（アンシャン＝レジーム）→ フランス革命 → ナポレオン", "sky", 13, "center"],

        // 左：アンシャン＝レジーム三角形
        ["text", 92, 42, "革命前の3身分", "rose", 12, "center"],
        ["path", "M 92 54 L 122 88 L 62 88 Z", "amber", "amber-fill"],
        ["text", 92, 78, "第1聖職", "amber", 12, "center"],
        ["path", "M 62 90 L 122 90 L 140 120 L 44 120 Z", "orange", "orange-fill"],
        ["text", 92, 106, "第2貴族(計2%)", "text", 12, "center"],
        ["path", "M 44 122 L 140 122 L 166 184 L 18 184 Z", "sky", "sky-fill"],
        ["text", 92, 146, "第3身分（98%）", "sky", 13, "center"],
        ["text", 92, 166, "市民・農民・労働者", "text", 12, "center"],
        ["text", 92, 198, "特権階級は免税→不満爆発", "muted", 12, "center"],

        ["arrow", 156, 118, 184, 118, "rose"],

        // 右：革命5段階→ナポレオン
        ["rect", 188, 38, 276, 36, "teal", "teal-fill"],
        ["text", 326, 56, "1789 バスティーユ襲撃 → 『人権宣言』採択", "teal", 12, "center"],

        ["arrow", 326, 74, 326, 86, "text"],

        ["rect", 188, 88, 276, 40, "rose", "rose-fill"],
        ["text", 326, 102, "国民公会（第一共和政・ルイ16世処刑）", "rose", 12, "center"],
        ["text", 326, 119, "ロベスピエールの恐怖政治 → 総裁政府", "text", 12, "center"],

        ["arrow", 326, 128, 326, 140, "amber"],

        ["rect", 188, 142, 276, 60, "purple", "purple-fill"],
        ["text", 326, 158, "ナポレオン帝国（1804〜1815）", "purple", 13, "center"],
        ["text", 326, 176, "ナポレオン法典・大陸封鎖令・ロシア遠征失敗", "text", 12, "center"],
        ["text", 326, 193, "欧州各地へ『自由主義』と『ナショナリズム』拡散", "amber", 12, "center"]
      ]
    },

    // ==================== 8. 産業革命と国民国家・帝国主義（4図） ====================

    // 27. イギリス産業革命と資本主義・社会主義
    "wh-mid2-industrial-revolution": {
      caption: "4条件を満たしたイギリスで綿工業→蒸気機関→交通革命が連鎖し、資本主義の確立と労働問題から社会主義が誕生した。",
      shapes: [
        ["text", 240, 20, "イギリス産業革命の連鎖と資本主義・社会主義の誕生", "sky", 13, "center"],

        // 上段：技術革新の連鎖
        ["rect", 16, 38, 108, 56, "amber", "amber-fill"],
        ["text", 70, 54, "4つの前提条件", "amber", 12, "center"],
        ["text", 70, 70, "植民地・資本", "text", 12, "center"],
        ["text", 70, 84, "囲い込み・石炭", "muted", 12, "center"],

        ["arrow", 124, 66, 140, 66, "amber"],

        ["rect", 144, 38, 96, 56, "sky", "sky-fill"],
        ["text", 192, 56, "綿工業の革新", "sky", 12, "center"],
        ["text", 192, 76, "紡績機・力織機", "text", 12, "center"],

        ["arrow", 240, 66, 256, 66, "sky"],

        ["rect", 260, 38, 94, 56, "orange", "orange-fill"],
        ["text", 307, 56, "動力革命", "orange", 12, "center"],
        ["text", 307, 76, "ワット蒸気機関", "text", 12, "center"],

        ["arrow", 354, 66, 370, 66, "orange"],

        ["rect", 374, 38, 90, 56, "teal", "teal-fill"],
        ["text", 419, 56, "交通革命", "teal", 12, "center"],
        ["text", 419, 76, "蒸気船・鉄道", "text", 12, "center"],

        ["arrow", 240, 94, 240, 114, "purple"],
        ["text", 324, 105, "「世界の工場」へ", "muted", 12, "center"],

        // 下段：資本主義 vs 社会主義
        ["rect", 16, 116, 214, 86, "sky", "sky-fill"],
        ["text", 123, 134, "資本主義の確立", "sky", 13, "center"],
        ["text", 123, 154, "資本家（工場所有）vs 労働者", "text", 12, "center"],
        ["text", 123, 172, "アダム=スミス：自由放任主義", "amber", 12, "center"],
        ["text", 123, 190, "長時間労働・児童労働が深刻化", "rose", 12, "center"],

        ["arrow", 230, 159, 250, 159, "rose"],

        ["rect", 254, 116, 210, 86, "purple", "purple-fill"],
        ["text", 359, 134, "労働運動と社会主義", "purple", 13, "center"],
        ["text", 359, 154, "チャーティスト運動・工場法", "text", 12, "center"],
        ["text", 359, 172, "オーウェン（空想的社会主義）", "teal", 12, "center"],
        ["text", 359, 190, "マルクス『資本論・共産党宣言』", "amber", 12, "center"]
      ]
    },

    // 28. ウィーン体制の崩壊とイタリア・ドイツ統一・アメリカ南北戦争
    "wh-mod-vienna-unification-civil-war": {
      caption: "1848年の二月革命でウィーン体制が崩壊したのち、1860〜70年代に欧米と日本で一斉に近代国民国家が形成された。",
      shapes: [
        ["text", 240, 20, "ウィーン体制の崩壊（1848）と1860〜70年代の国民国家形成", "sky", 13, "center"],

        // 上段：ウィーン体制→崩壊
        ["rect", 16, 38, 184, 52, "purple", "purple-fill"],
        ["text", 108, 54, "ウィーン体制（1815〜）", "purple", 12, "center"],
        ["text", 108, 74, "メッテルニヒ・正統主義", "text", 12, "center"],

        ["arrow", 200, 64, 232, 64, "rose"],

        ["rect", 236, 38, 228, 52, "rose", "rose-fill"],
        ["text", 350, 54, "1830七月革命 → 1848二月革命", "rose", 12, "center"],
        ["text", 350, 74, "諸国民の春 → ウィーン体制崩壊", "text", 12, "center"],

        ["arrow", 240, 90, 240, 110, "amber"],
        ["text", 346, 102, "自由主義＋ナショナリズムの実現", "amber", 12, "center"],

        // 下段：1860〜70年代の同時進行4地域
        ["rect", 16, 114, 106, 88, "teal", "teal-fill"],
        ["text", 69, 132, "イタリア統一", "teal", 12, "center"],
        ["text", 69, 150, "1861年", "amber", 12, "center"],
        ["text", 69, 168, "カヴール＋", "text", 12, "center"],
        ["text", 69, 186, "ガリバルディ", "text", 12, "center"],

        ["rect", 130, 114, 106, 88, "orange", "orange-fill"],
        ["text", 183, 132, "ドイツ帝国", "orange", 12, "center"],
        ["text", 183, 150, "1871年", "amber", 12, "center"],
        ["text", 183, 168, "ビスマルク", "text", 12, "center"],
        ["text", 183, 186, "鉄血政策・普仏", "text", 12, "center"],

        ["rect", 244, 114, 106, 88, "sky", "sky-fill"],
        ["text", 297, 132, "米南北戦争", "sky", 12, "center"],
        ["text", 297, 150, "1861〜65年", "amber", 12, "center"],
        ["text", 297, 168, "リンカン", "text", 12, "center"],
        ["text", 297, 186, "奴隷解放宣言", "text", 12, "center"],

        ["rect", 358, 114, 106, 88, "purple", "purple-fill"],
        ["text", 411, 132, "露・日の近代化", "purple", 12, "center"],
        ["text", 411, 150, "1861/1868", "amber", 12, "center"],
        ["text", 411, 168, "露:農奴解放令", "text", 12, "center"],
        ["text", 411, 186, "日:明治維新", "text", 12, "center"]
      ]
    },

    // 29. 帝国主義とアフリカ分割・アジアの植民地化
    "wh-mod-imperialism-scramble": {
      caption: "ベルリン会議以降、イギリスの3C（縦断）・フランスの横断（ファショダで衝突）・ドイツの3Bが交錯し世界分割が完了した。",
      shapes: [
        ["text", 240, 20, "帝国主義の世界分割（3C政策・3B政策・仏横断政策の交錯）", "sky", 13, "center"],

        // 左：アフリカ・西アジア交錯模式図
        ["rect", 16, 36, 266, 166, "sky", "sky-fill"],

        // 独3B（左上→右上・中東）
        ["arrow", 126, 52, 246, 88, "orange"],
        ["text", 164, 52, "独:3B政策(ベルリン〜バグダード)", "orange", 12, "center"],

        // 英3C（縦断：カイロ→ケープ＋カルカッタ）
        ["arrow", 164, 72, 164, 176, "rose"],
        ["arrow", 164, 86, 264, 116, "rose"],
        ["text", 220, 158, "英：3C(縦断)", "rose", 12, "center"],
        ["text", 242, 130, "カルカッタへ", "rose", 12, "center"],

        // 仏横断（西→東）
        ["arrow", 32, 126, 224, 126, "teal"],
        ["text", 74, 112, "仏：アフリカ横断", "teal", 12, "center"],

        // 交差点：ファショダ事件
        ["circle", 164, 126, 7, "amber", "amber"],
        ["text", 94, 148, "1898 ファショダ事件", "amber", 12, "center"],

        ["text", 148, 190, "独立維持：エチオピア・リベリア", "muted", 12, "center"],

        // 右：背景とアジア・太平洋分割
        ["rect", 294, 36, 170, 74, "purple", "purple-fill"],
        ["text", 379, 52, "帝国主義の原動力", "purple", 12, "center"],
        ["text", 379, 72, "独占資本・金融資本", "text", 12, "center"],
        ["text", 379, 92, "1884ベルリン会議(先占権)", "amber", 12, "center"],

        ["rect", 294, 118, 170, 84, "amber", "amber-fill"],
        ["text", 379, 134, "アジア・太平洋分割", "amber", 12, "center"],
        ["text", 379, 152, "英:インド帝国・マレー", "text", 12, "center"],
        ["text", 379, 169, "仏:インドシナ / 蘭:東インド", "text", 12, "center"],
        ["text", 379, 186, "米:比・ハワイ (タイ独立)", "muted", 12, "center"]
      ]
    },

    // 30. 清の動揺（アヘン戦争〜辛亥革命）とアジアの民族運動
    "wh-mod-qing-decline-asia-nationalism": {
      caption: "英印中の三角貿易からアヘン戦争に敗れた清は半植民地化が進み、洋務・変法の挫折を経て1911年辛亥革命で中華民国が誕生した。",
      shapes: [
        ["text", 240, 20, "清朝の半植民地化（アヘン戦争〜義和団）→ 辛亥革命", "sky", 13, "center"],

        // 上段：英印中三角貿易
        ["rect", 16, 36, 448, 44, "purple", "purple-fill"],
        ["text", 72, 58, "イギリス", "sky", 12, "center"],
        ["arrow", 104, 58, 168, 58, "amber"],
        ["text", 136, 48, "綿織物", "amber", 12, "center"],
        ["text", 204, 58, "インド", "teal", 12, "center"],
        ["arrow", 236, 58, 304, 58, "rose"],
        ["text", 270, 48, "アヘン密輸", "rose", 12, "center"],
        ["text", 336, 58, "清（中国）", "orange", 12, "center"],
        ["arrow", 368, 58, 434, 58, "sky"],
        ["text", 404, 48, "茶・銀流出", "sky", 12, "center"],

        // 中段：清の動揺4ステップ
        ["rect", 16, 94, 104, 62, "rose", "rose-fill"],
        ["text", 68, 110, "アヘン戦争", "rose", 12, "center"],
        ["text", 68, 128, "1840〜42", "muted", 12, "center"],
        ["text", 68, 144, "南京条約・香港", "text", 12, "center"],

        ["arrow", 120, 125, 132, 125, "muted"],

        ["rect", 134, 94, 102, 62, "amber", "amber-fill"],
        ["text", 185, 110, "太平天国→洋務", "amber", 12, "center"],
        ["text", 185, 128, "中体西用", "text", 12, "center"],
        ["text", 185, 144, "日清敗北で挫折", "muted", 12, "center"],

        ["arrow", 236, 125, 248, 125, "muted"],

        ["rect", 250, 94, 100, 62, "orange", "orange-fill"],
        ["text", 300, 110, "中国分割・義和団", "orange", 12, "center"],
        ["text", 300, 128, "1900〜01", "muted", 12, "center"],
        ["text", 300, 144, "半植民地化", "text", 12, "center"],

        ["arrow", 350, 125, 362, 125, "teal"],

        ["rect", 364, 94, 100, 62, "teal", "teal-fill"],
        ["text", 414, 110, "辛亥革命", "teal", 12, "center"],
        ["text", 414, 128, "1911 孫文", "amber", 12, "center"],
        ["text", 414, 144, "中華民国誕生", "text", 12, "center"],

        // 下段：アジアの覚醒
        ["rect", 16, 168, 448, 34, "sky", "sky-fill"],
        ["text", 240, 185, "アジアの民族運動：印(国民会議・スワラージ) / イラン立憲革命 / 青年トルコ革命", "text", 12, "center"]
      ]
    },

    // ==================== 9. 第一次世界大戦と世界恐慌（3図） ====================

    // 31. 第一次世界大戦と総力戦
    "wh-mid3-world-war-1": {
      caption: "三国同盟と三国協商の対立がバルカン半島で爆発して第一次世界大戦となり、総力戦の末に欧州の4帝国が崩壊した。",
      shapes: [
        ["text", 240, 20, "第一次世界大戦（1914〜1918）の対立構図と総力戦", "sky", 13, "center"],

        // 左：三国同盟
        ["rect", 16, 38, 142, 86, "rose", "rose-fill"],
        ["text", 87, 56, "三国同盟（同盟国側）", "rose", 12, "center"],
        ["text", 87, 78, "ドイツ・オーストリア", "text", 12, "center"],
        ["text", 87, 96, "(イタリアは離脱)", "muted", 12, "center"],
        ["text", 87, 114, "＋オスマン・ブルガリア", "text", 12, "center"],

        // 中央：バルカン半島（火薬庫）
        ["circle", 240, 81, 46, "amber", "amber-fill"],
        ["text", 240, 66, "バルカン半島", "amber", 12, "center"],
        ["text", 240, 84, "1914.6.28", "rose", 12, "center"],
        ["text", 240, 100, "サライェヴォ事件", "text", 12, "center"],

        ["arrow", 158, 81, 192, 81, "rose"],
        ["arrow", 322, 81, 288, 81, "sky"],

        // 右：三国協商
        ["rect", 322, 38, 142, 86, "sky", "sky-fill"],
        ["text", 393, 56, "三国協商（連合国側）", "sky", 12, "center"],
        ["text", 393, 78, "英・仏・露（三国協商）", "text", 12, "center"],
        ["text", 393, 96, "＋日本・イタリア", "text", 12, "center"],
        ["text", 393, 114, "＋1917アメリカ参戦", "teal", 12, "center"],

        // 下段：総力戦と戦後変化
        ["rect", 16, 138, 224, 64, "purple", "purple-fill"],
        ["text", 128, 154, "史上初の『総力戦』", "purple", 12, "center"],
        ["text", 128, 173, "塹壕戦・戦車・毒ガス・潜水艦", "text", 12, "center"],
        ["text", 128, 191, "女性(銃後労働)・植民地を総動員", "muted", 12, "center"],

        ["rect", 252, 138, 212, 64, "teal", "teal-fill"],
        ["text", 358, 154, "1918年終結（ドイツ革命）", "teal", 12, "center"],
        ["text", 358, 173, "4帝国崩壊(独・墺・露・オスマン)", "text", 12, "center"],
        ["text", 358, 191, "世界の重心：欧州→アメリカへ", "amber", 12, "center"]
      ]
    },

    // 32. ロシア革命とソ連の成立
    "wh-mod-russian-revolution-ussr": {
      caption: "1917年の三月・十一月革命で世界初の社会主義政権が誕生し、ネップを経てソ連成立・スターリンの五カ年計画へ進んだ。",
      shapes: [
        ["text", 240, 20, "ロシア革命（1917）からソ連成立・スターリン体制へ", "sky", 13, "center"],

        // 上段：1917年の2段階革命
        ["rect", 16, 38, 204, 68, "amber", "amber-fill"],
        ["text", 118, 54, "① 1917年 三月革命（二月）", "amber", 12, "center"],
        ["text", 118, 74, "ロマノフ朝滅亡・皇帝退位", "text", 12, "center"],
        ["text", 118, 92, "臨時政府×ソヴィエトの二重権力", "muted", 12, "center"],

        ["arrow", 220, 72, 248, 72, "rose"],

        ["rect", 252, 38, 212, 68, "rose", "rose-fill"],
        ["text", 358, 54, "② 1917年 十一月革命（十月）", "rose", 12, "center"],
        ["text", 358, 74, "レーニン蜂起→初の社会主義政権", "text", 12, "center"],
        ["text", 358, 92, "平和/土地の布告・独と単独講和", "muted", 12, "center"],

        ["arrow", 358, 106, 358, 122, "rose"],

        // 下段：経済政策と体制の推移
        ["rect", 16, 126, 134, 76, "orange", "orange-fill"],
        ["text", 83, 144, "戦時共産主義", "orange", 12, "center"],
        ["text", 83, 164, "対ソ干渉戦争に勝利", "text", 12, "center"],
        ["text", 83, 184, "経済疲弊→転換へ", "muted", 12, "center"],

        ["arrow", 150, 164, 166, 164, "teal"],

        ["rect", 170, 126, 130, 76, "teal", "teal-fill"],
        ["text", 235, 144, "ネップ(NEP)・ソ連", "teal", 12, "center"],
        ["text", 235, 164, "1921 部分市場容認", "text", 12, "center"],
        ["text", 235, 184, "1922 ソ連成立", "amber", 12, "center"],

        ["arrow", 300, 164, 316, 164, "purple"],

        ["rect", 320, 126, 144, 76, "purple", "purple-fill"],
        ["text", 392, 144, "スターリン体制", "purple", 12, "center"],
        ["text", 392, 164, "1928〜 五カ年計画", "text", 12, "center"],
        ["text", 392, 184, "重工業・農業集団化・粛清", "rose", 12, "center"]
      ]
    },

    // 33. ヴェルサイユ体制・世界恐慌とファシズム
    "wh-mod-versailles-depression-fascism": {
      caption: "1929年世界恐慌に対し、米・英仏・ソ連・独伊日が全く異なる経済政治路線をとったことが第二次世界大戦の遠因となった。",
      shapes: [
        ["text", 240, 20, "1929年 世界恐慌に対する4大地域の対応比較", "sky", 13, "center"],

        // 上部中央：世界恐慌ハブ
        ["rect", 128, 36, 224, 38, "rose", "rose-fill"],
        ["text", 240, 50, "1929年 世界恐慌（NY株価大暴落）", "rose", 12, "center"],
        ["text", 240, 66, "ヴェルサイユ体制・国際協調が崩壊", "text", 12, "center"],

        ["arrow", 170, 74, 72, 98, "sky"],
        ["arrow", 215, 74, 184, 98, "teal"],
        ["arrow", 265, 74, 296, 98, "purple"],
        ["arrow", 310, 74, 408, 98, "orange"],

        // 4対応カード
        ["rect", 16, 100, 106, 102, "sky", "sky-fill"],
        ["text", 69, 118, "アメリカ", "sky", 13, "center"],
        ["text", 69, 138, "ニューディール", "amber", 12, "center"],
        ["text", 69, 158, "ローズヴェルト", "text", 12, "center"],
        ["text", 69, 176, "公共事業(TVA)", "text", 12, "center"],
        ["text", 69, 193, "国家の市場介入", "muted", 12, "center"],

        ["rect", 130, 100, 106, 102, "teal", "teal-fill"],
        ["text", 183, 118, "イギリス・仏", "teal", 13, "center"],
        ["text", 183, 138, "ブロック経済", "amber", 12, "center"],
        ["text", 183, 158, "植民地を囲い込み", "text", 12, "center"],
        ["text", 183, 176, "他国に高関税", "text", 12, "center"],
        ["text", 183, 193, "世界貿易が縮小", "muted", 12, "center"],

        ["rect", 244, 100, 106, 102, "purple", "purple-fill"],
        ["text", 297, 118, "ソ連", "purple", 13, "center"],
        ["text", 297, 138, "五カ年計画", "amber", 12, "center"],
        ["text", 297, 158, "計画経済", "text", 12, "center"],
        ["text", 297, 176, "恐慌の影響なし", "text", 12, "center"],
        ["text", 297, 193, "急速に重工業化", "muted", 12, "center"],

        ["rect", 358, 100, 106, 102, "orange", "orange-fill"],
        ["text", 411, 118, "独・伊・日", "orange", 13, "center"],
        ["text", 411, 138, "ファシズム", "rose", 12, "center"],
        ["text", 411, 158, "ヒトラー・伊独裁", "text", 12, "center"],
        ["text", 411, 176, "軍拡・対外侵略", "text", 12, "center"],
        ["text", 411, 193, "第二次大戦へ", "rose", 12, "center"]
      ]
    },

    // ==================== 10. 第二次世界大戦と国際連合（3図） ====================

    // 34. 第二次世界大戦の勃発と攻防
    "wh-mid3-world-war-2": {
      caption: "日独伊の枢軸国と英米ソ中の連合国が地球規模で激突し、1942〜43年の二大決戦を機に連合国が反攻して勝利した。",
      shapes: [
        ["text", 240, 20, "第二次世界大戦（1939〜1945）：枢軸国 vs 連合国と戦局転換", "sky", 13, "center"],

        // 上段：二大陣営
        ["rect", 16, 36, 194, 52, "rose", "rose-fill"],
        ["text", 113, 52, "枢軸国（1940三国同盟）", "rose", 12, "center"],
        ["text", 113, 72, "ドイツ・イタリア・日本", "text", 12, "center"],

        ["text", 240, 62, "VS", "amber", 16, "center"],

        ["rect", 270, 36, 194, 52, "sky", "sky-fill"],
        ["text", 367, 52, "連合国（1941大西洋憲章）", "sky", 12, "center"],
        ["text", 367, 72, "英・米・ソ・仏・中国", "text", 12, "center"],

        // 下段：戦局タイムライン
        ["line", 24, 146, 456, 146, "dim"],

        ["rect", 16, 102, 102, 36, "orange", "orange-fill"],
        ["text", 67, 114, "1939.9 勃発", "orange", 12, "center"],
        ["text", 67, 130, "独ポーランド侵攻", "text", 12, "center"],
        ["circle", 67, 146, 5, "orange", "orange"],

        ["rect", 126, 156, 108, 44, "rose", "rose-fill"],
        ["text", 180, 170, "1941 拡大", "rose", 12, "center"],
        ["text", 180, 188, "独ソ戦・真珠湾", "text", 12, "center"],
        ["circle", 180, 146, 5, "rose", "rose"],

        ["rect", 210, 98, 164, 40, "amber", "amber-fill"],
        ["text", 292, 112, "1942〜43 転機", "amber", 12, "center"],
        ["text", 292, 128, "ミッドウェー/スターリング", "text", 12, "center"],
        ["circle", 292, 146, 6, "amber", "amber"],

        ["rect", 334, 156, 130, 44, "teal", "teal-fill"],
        ["text", 399, 170, "1944〜45 決着", "teal", 12, "center"],
        ["text", 399, 188, "ノルマンディー→降伏", "text", 12, "center"],
        ["circle", 399, 146, 5, "teal", "teal"]
      ]
    },

    // 35. ホロコースト・原爆投下と大戦の終結
    "wh-mod-holocaust-atomic-end-ww2": {
      caption: "ホロコーストや原爆投下という未曾有の惨禍と連合国首脳会談を経て終戦を迎え、戦後裁判と世界人権宣言へつながった。",
      shapes: [
        ["text", 240, 20, "大戦末期の首脳会談・未曾有の惨禍と戦後国際正義の原点", "sky", 13, "center"],

        // 上段：首脳会談チェーン
        ["rect", 16, 36, 136, 54, "sky", "sky-fill"],
        ["text", 84, 52, "1943 カイロ会談", "sky", 12, "center"],
        ["text", 84, 72, "米英中・朝鮮独立", "text", 12, "center"],

        ["arrow", 152, 63, 170, 63, "amber"],

        ["rect", 174, 36, 136, 54, "amber", "amber-fill"],
        ["text", 242, 52, "1945.2 ヤルタ会談", "amber", 12, "center"],
        ["text", 242, 72, "独分割・ソ連参戦密約", "text", 12, "center"],

        ["arrow", 310, 63, 328, 63, "teal"],

        ["rect", 332, 36, 132, 54, "teal", "teal-fill"],
        ["text", 398, 52, "1945.7 ポツダム宣言", "teal", 12, "center"],
        ["text", 398, 72, "無条件降伏・民主化", "text", 12, "center"],

        // 中段：人道の惨禍2柱
        ["rect", 16, 102, 214, 52, "rose", "rose-fill"],
        ["text", 123, 118, "ホロコースト（アウシュヴィッツ）", "rose", 12, "center"],
        ["text", 123, 138, "ナチスによる約600万人の組織的虐殺", "text", 12, "center"],

        ["rect", 246, 102, 218, 52, "orange", "orange-fill"],
        ["text", 355, 118, "1945.8.6 広島 / 8.9 長崎 原爆投下", "orange", 12, "center"],
        ["text", 355, 138, "＋8.8ソ連対日参戦 → 8.15 日本降伏", "text", 12, "center"],

        // 下段：戦後裁判と人権
        ["arrow", 123, 154, 180, 168, "purple"],
        ["arrow", 355, 154, 300, 168, "purple"],
        ["rect", 32, 168, 416, 36, "purple", "purple-fill"],
        ["text", 240, 180, "ニュルンベルク裁判・東京裁判（平和に対する罪・人道に対する罪）", "purple", 12, "center"],
        ["text", 240, 196, "→ 1948年『世界人権宣言』・核廃絶への原点", "text", 12, "center"]
      ]
    },

    // 36. 国際連合・ブレトンウッズ体制
    "wh-mod-un-bretton-woods": {
      caption: "政治の「国際連合（安保理の拒否権と強制力）」と経済の「ブレトンウッズ体制（IMF・世銀・GATT）」が戦後秩序の2本柱となった。",
      shapes: [
        ["text", 240, 20, "戦後国際秩序の2本柱：国際連合（政治）× ブレトンウッズ体制（経済）", "sky", 12, "center"],

        // 左：国際連合
        ["rect", 16, 38, 218, 164, "sky", "sky-fill"],
        ["text", 125, 56, "国際連合（UN・1945年発足）", "sky", 13, "center"],

        ["rect", 28, 70, 194, 42, "amber", "amber-fill"],
        ["text", 125, 85, "安全保障理事会（拒否権）", "amber", 12, "center"],
        ["text", 125, 102, "常任5カ国：米・英・仏・露・中", "text", 12, "center"],

        ["rect", 28, 120, 92, 36, "teal", "teal-fill"],
        ["text", 74, 134, "総会", "teal", 12, "center"],
        ["text", 74, 148, "1国1票・多数決", "text", 12, "center"],

        ["rect", 130, 120, 92, 36, "purple", "purple-fill"],
        ["text", 176, 134, "PKO・専門機関", "purple", 12, "center"],
        ["text", 176, 148, "WHO・ユネスコ", "text", 12, "center"],

        ["text", 125, 178, "連盟の反省：米ソ加盟・軍事制裁可能", "muted", 12, "center"],

        // 右：ブレトンウッズ体制
        ["rect", 246, 38, 218, 164, "teal", "teal-fill"],
        ["text", 355, 56, "ブレトンウッズ体制（1944〜）", "teal", 13, "center"],

        ["rect", 260, 70, 190, 32, "orange", "orange-fill"],
        ["text", 355, 86, "金ドル本位制（固定為替相場）", "orange", 12, "center"],

        ["arrow", 294, 102, 294, 118, "amber"],
        ["arrow", 355, 102, 355, 118, "sky"],
        ["arrow", 416, 102, 416, 118, "purple"],

        ["rect", 256, 120, 62, 46, "amber", "amber-fill"],
        ["text", 287, 136, "IMF", "amber", 12, "center"],
        ["text", 287, 154, "通貨安定", "text", 12, "center"],

        ["rect", 324, 120, 62, 46, "sky", "sky-fill"],
        ["text", 355, 136, "世銀", "sky", 12, "center"],
        ["text", 355, 154, "復興融資", "text", 12, "center"],

        ["rect", 392, 120, 62, 46, "purple", "purple-fill"],
        ["text", 423, 136, "GATT", "purple", 12, "center"],
        ["text", 423, 154, "自由貿易", "text", 12, "center"],

        ["text", 355, 184, "ブロック経済の反省→高度成長の土台", "muted", 12, "center"]
      ]
    },

    // ==================== 11. 冷戦・脱植民地化と現代の国際社会（4図） ====================

    // 37. 東西冷戦の展開
    "wh-mid3-cold-war-conflicts": {
      caption: "鉄のカーテンを挟む西側（米・NATO）と東側（ソ連・WTO）の対立は、アジアでの熱戦とキューバ危機を引き起こした。",
      shapes: [
        ["text", 240, 20, "東西冷戦の二大陣営対立とアジアの熱戦・核危機", "sky", 13, "center"],

        // 左：西側陣営
        ["rect", 16, 36, 198, 104, "sky", "sky-fill"],
        ["text", 115, 52, "西側陣営（アメリカ・資本主義）", "sky", 12, "center"],
        ["text", 115, 74, "政治：トルーマン＝ドクトリン", "text", 12, "center"],
        ["text", 115, 94, "経済：マーシャル＝プラン", "teal", 12, "center"],
        ["text", 115, 114, "軍事：NATO（1949）", "amber", 12, "center"],
        ["text", 115, 131, "西ドイツ・日米安保", "muted", 12, "center"],

        // 中央：鉄のカーテン
        ["dash", 240, 36, 240, 140, "rose"],
        ["rect", 218, 66, 44, 44, "rose", "rose-fill"],
        ["text", 240, 82, "鉄の", "rose", 12, "center"],
        ["text", 240, 98, "カーテン", "rose", 12, "center"],

        // 右：東側陣営
        ["rect", 266, 36, 198, 104, "rose", "rose-fill"],
        ["text", 365, 52, "東側陣営（ソ連・社会主義）", "rose", 12, "center"],
        ["text", 365, 74, "政治：コミンフォルム", "text", 12, "center"],
        ["text", 365, 94, "経済：コメコン（COMECON）", "orange", 12, "center"],
        ["text", 365, 114, "軍事：ワルシャワ条約機構(1955)", "amber", 12, "center"],
        ["text", 365, 131, "東ドイツ・1961ベルリンの壁", "muted", 12, "center"],

        // 下段：熱戦と核危機
        ["rect", 16, 152, 142, 50, "amber", "amber-fill"],
        ["text", 87, 168, "朝鮮戦争（1950〜53）", "amber", 12, "center"],
        ["text", 87, 188, "38度線で南北分断固定", "text", 12, "center"],

        ["rect", 169, 152, 142, 50, "purple", "purple-fill"],
        ["text", 240, 168, "キューバ危機（1962）", "purple", 12, "center"],
        ["text", 240, 188, "核戦争寸前→核管理へ", "text", 12, "center"],

        ["rect", 322, 152, 142, 50, "orange", "orange-fill"],
        ["text", 393, 168, "ベトナム戦争（〜1975）", "orange", 12, "center"],
        ["text", 393, 188, "米撤退→南北統一", "text", 12, "center"]
      ]
    },

    // 38. アジア・アフリカの脱植民地化と第三世界
    "wh-mod-decolonization-bandung": {
      caption: "戦後のアジア・アフリカ独立のうねりは1955年バンドン会議で第三世界（非同盟運動）へ結集し、東西対立に南北問題が交差した。",
      shapes: [
        ["text", 240, 20, "戦後の脱植民地化と第三世界（バンドン会議・非同盟運動）", "sky", 13, "center"],

        // 独立の3大波
        ["rect", 16, 38, 138, 86, "amber", "amber-fill"],
        ["text", 85, 56, "1945〜50年代 アジア", "amber", 12, "center"],
        ["text", 85, 76, "印パ分離独立(1947)", "text", 12, "center"],
        ["text", 85, 94, "インドネシア・ベトナム", "text", 12, "center"],
        ["text", 85, 112, "中華人民共和国(1949)", "muted", 12, "center"],

        ["arrow", 154, 81, 168, 81, "teal"],

        ["rect", 172, 38, 140, 86, "teal", "teal-fill"],
        ["text", 242, 56, "1955 バンドン会議", "teal", 12, "center"],
        ["text", 242, 76, "29カ国・平和十原則", "amber", 12, "center"],
        ["text", 242, 94, "非同盟『第三世界』", "text", 12, "center"],
        ["text", 242, 112, "1961 非同盟首脳会議", "muted", 12, "center"],

        ["arrow", 312, 81, 326, 81, "orange"],

        ["rect", 330, 38, 134, 86, "orange", "orange-fill"],
        ["text", 397, 56, "1960 アフリカの年", "orange", 12, "center"],
        ["text", 397, 76, "一気に17カ国が独立", "text", 12, "center"],
        ["text", 397, 94, "56スエズ運河国有化", "text", 12, "center"],
        ["text", 397, 112, "94南ア・マンデラ", "muted", 12, "center"],

        // 下段：現代へ続く2大課題
        ["rect", 16, 138, 218, 64, "rose", "rose-fill"],
        ["text", 125, 156, "中東・パレスチナ問題", "rose", 12, "center"],
        ["text", 125, 175, "1948イスラエル建国→4次中東戦争", "text", 12, "center"],
        ["text", 125, 192, "英の三枚舌外交が遠因", "muted", 12, "center"],

        ["rect", 246, 138, 218, 64, "purple", "purple-fill"],
        ["text", 355, 156, "南北問題と地域課題", "purple", 12, "center"],
        ["text", 355, 175, "先進国(北)と途上国(南)の経済格差", "text", 12, "center"],
        ["text", 355, 192, "直線国境・モノカルチャー・OPEC", "muted", 12, "center"]
      ]
    },

    // 39. 石油危機・デタント・東欧革命と冷戦終結
    "wh-mod-oil-crisis-detente-end-cold-war": {
      caption: "1970年代のドル危機・石油危機を経て、ゴルバチョフの改革から東欧革命・ベルリンの壁崩壊・ソ連解体へ至り冷戦は終結した。",
      shapes: [
        ["text", 240, 20, "1970年代の経済転換 → 1989〜1991年の冷戦終結・ソ連解体", "sky", 13, "center"],

        // 上段：1970〜80年代前半
        ["rect", 16, 38, 142, 66, "amber", "amber-fill"],
        ["text", 87, 54, "1971 ニクソン=ショック", "amber", 12, "center"],
        ["text", 87, 72, "金ドル交換停止→変動相場", "text", 12, "center"],
        ["text", 87, 90, "米中接近・デタント", "teal", 12, "center"],

        ["arrow", 158, 71, 172, 71, "orange"],

        ["rect", 176, 38, 136, 66, "orange", "orange-fill"],
        ["text", 244, 54, "1973 第1次石油危機", "orange", 12, "center"],
        ["text", 244, 72, "第4次中東戦争・OAPEC", "text", 12, "center"],
        ["text", 244, 90, "高度成長終焉・G7開始", "muted", 12, "center"],

        ["arrow", 312, 71, 326, 71, "purple"],

        ["rect", 330, 38, 134, 66, "purple", "purple-fill"],
        ["text", 397, 54, "1985 ゴルバチョフ", "purple", 12, "center"],
        ["text", 397, 72, "ペレストロイカ", "text", 12, "center"],
        ["text", 397, 90, "グラスノスチ・INF全廃", "teal", 12, "center"],

        // 下段：1989〜91年 劇的フィナーレ
        ["arrow", 397, 104, 397, 120, "teal"],

        ["rect", 16, 124, 140, 76, "teal", "teal-fill"],
        ["text", 86, 142, "1989.11 東欧革命", "teal", 12, "center"],
        ["text", 86, 162, "ベルリンの壁崩壊", "amber", 13, "center"],
        ["text", 86, 184, "ポーランド連帯・民主化", "muted", 12, "center"],

        ["arrow", 156, 162, 172, 162, "sky"],

        ["rect", 176, 124, 136, 76, "sky", "sky-fill"],
        ["text", 244, 142, "1989.12 マルタ会談", "sky", 12, "center"],
        ["text", 244, 162, "冷戦の終結宣言", "amber", 13, "center"],
        ["text", 244, 184, "1990 ドイツ再統一", "text", 12, "center"],

        ["arrow", 312, 162, 328, 162, "rose"],

        ["rect", 332, 124, 132, 76, "rose", "rose-fill"],
        ["text", 398, 142, "1991.12 ソ連解体", "rose", 12, "center"],
        ["text", 398, 162, "独立国家共同体(CIS)", "text", 12, "center"],
        ["text", 398, 184, "東西二極体制の終焉", "muted", 12, "center"]
      ]
    },

    // 40. EU統合・グローバル化と21世紀の国際課題
    "wh-mid3-eu-globalization-21c": {
      caption: "ヨーロッパ統合（EU）とグローバル化・多極化が進む一方、地域紛争・気候変動・SDGsなど国境を越えた国際協調が問われている。",
      shapes: [
        ["text", 240, 20, "EU統合の歩みとグローバル化・21世紀の国際課題", "sky", 13, "center"],

        // 左：EU統合の階段
        ["rect", 16, 38, 198, 164, "sky", "sky-fill"],
        ["text", 115, 56, "ヨーロッパ統合の歩み", "sky", 13, "center"],

        ["rect", 28, 70, 174, 24, "purple", "purple-fill"],
        ["text", 115, 82, "1952 ECSC → 1967 EC", "text", 12, "center"],
        ["arrow", 115, 94, 115, 106, "amber"],

        ["rect", 28, 108, 174, 34, "amber", "amber-fill"],
        ["text", 115, 120, "1993 EU（欧州連合）発足", "amber", 12, "center"],
        ["text", 115, 134, "マーストリヒト条約・2002ユーロ", "text", 12, "center"],
        ["arrow", 115, 142, 115, 154, "teal"],

        ["rect", 28, 156, 174, 34, "teal", "teal-fill"],
        ["text", 115, 168, "東欧拡大と課題", "teal", 12, "center"],
        ["text", 115, 182, "2020 英離脱(ブレグジット)", "muted", 12, "center"],

        // 右：21世紀のグローバル化と4課題
        ["rect", 228, 38, 236, 164, "purple", "purple-fill"],
        ["text", 346, 56, "グローバル化と21世紀の課題", "purple", 13, "center"],

        ["rect", 238, 70, 104, 56, "teal", "teal-fill"],
        ["text", 290, 88, "経済の多極化", "teal", 12, "center"],
        ["text", 290, 104, "WTO・IT革命", "text", 12, "center"],
        ["text", 290, 118, "BRICS・G20", "muted", 12, "center"],

        ["rect", 350, 70, 104, 56, "rose", "rose-fill"],
        ["text", 402, 88, "地域紛争・テロ", "rose", 12, "center"],
        ["text", 402, 104, "9.11・中東危機", "text", 12, "center"],
        ["text", 402, 118, "ウクライナ侵攻", "muted", 12, "center"],

        ["rect", 238, 134, 104, 58, "amber", "amber-fill"],
        ["text", 290, 152, "地球環境問題", "amber", 12, "center"],
        ["text", 290, 168, "京都議定書→", "text", 12, "center"],
        ["text", 290, 183, "2015パリ協定", "text", 12, "center"],

        ["rect", 350, 134, 104, 58, "orange", "orange-fill"],
        ["text", 402, 152, "持続可能性", "orange", 12, "center"],
        ["text", 402, 168, "国連 SDGs(17目標)", "text", 12, "center"],
        ["text", 402, 183, "格差・AI・核廃絶", "muted", 12, "center"]
      ]
    }
  });
}
