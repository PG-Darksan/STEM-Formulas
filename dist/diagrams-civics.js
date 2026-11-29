"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // =========================================================================
    // 科目1：公共（civics-public：12図）
    // =========================================================================

    // 1. 公共の扉と自立した主体・合意形成
    "civ-pub-public-door": {
      caption: "『私』と『公』をつなぐ公共空間（共）で、効率と公正のバランスから熟議・合意形成を行う。",
      shapes: [
        ["text", 240, 18, "公・共・私の3領域と合意形成の2軸", "sky", 13, "center"],
        // 3領域の重なり（円）
        ["circle", 145, 92, 54, "blue", "blue-fill"],
        ["text", 122, 82, "公", "blue", 14, "center"],
        ["text", 122, 100, "国家・行政", "text", 11, "center"],
        ["circle", 335, 92, 54, "amber", "amber-fill"],
        ["text", 358, 82, "私", "amber", 14, "center"],
        ["text", 358, 100, "個人・家族", "text", 11, "center"],
        ["circle", 240, 92, 56, "teal", "teal-fill"],
        ["text", 240, 74, "共（公共空間）", "teal", 12, "center"],
        ["text", 240, 94, "市民の対話・熟議", "text", 11, "center"],
        ["text", 240, 112, "NPO・地域協働", "muted", 11, "center"],
        // 下段：合意形成の2基準
        ["arrow", 240, 150, 240, 162, "teal"],
        ["rect", 24, 164, 204, 42, "green", "green-fill"],
        ["text", 126, 178, "効率（むだを省き最大化）", "green", 12, "center"],
        ["text", 126, 195, "限られた資源の最適配分", "text", 11, "center"],
        ["text", 240, 185, "×", "amber", 14, "center"],
        ["rect", 252, 164, 204, 42, "purple", "purple-fill"],
        ["text", 354, 178, "公正（公平な機会と手続き）", "purple", 12, "center"],
        ["text", 354, 195, "少数者の尊重・格差是正", "text", 11, "center"]
      ]
    },

    // 2. 倫理的思考の枠組み
    "civ-pub-ethical-frameworks": {
      caption: "倫理的ジレンマを『結果・動機・徳・公正な制度』の4つの視座から多角的に判断する。",
      shapes: [
        ["text", 240, 18, "倫理的思考の4つの枠組み（比較マトリクス）", "sky", 13, "center"],
        // 左上：功利主義
        ["rect", 20, 36, 212, 76, "amber", "amber-fill"],
        ["text", 126, 52, "① 功利主義（結果重視）", "amber", 12, "center"],
        ["line", 32, 64, 220, 64, "amber"],
        ["text", 126, 78, "ベンサム（量）・ミル（質）", "text", 11, "center"],
        ["text", 126, 96, "最大多数の最大幸福／少数犠牲に注意", "muted", 11, "center"],
        // 右上：義務論
        ["rect", 248, 36, 212, 76, "blue", "blue-fill"],
        ["text", 354, 52, "② 義務論（動機・ルール重視）", "blue", 12, "center"],
        ["line", 260, 64, 448, 64, "blue"],
        ["text", 354, 78, "カント（定言命法・善意志）", "text", 11, "center"],
        ["text", 354, 96, "人格を手段でなく目的として扱う", "muted", 11, "center"],
        // 左下：徳倫理
        ["rect", 20, 126, 212, 76, "green", "green-fill"],
        ["text", 126, 142, "③ 徳倫理（性格・習慣重視）", "green", 12, "center"],
        ["line", 32, 154, 220, 154, "green"],
        ["text", 126, 168, "アリストテレス（中庸の徳）", "text", 11, "center"],
        ["text", 126, 186, "過大と過小を避け思慮深く生きる", "muted", 11, "center"],
        // 右下：現代正義論
        ["rect", 248, 126, 212, 76, "purple", "purple-fill"],
        ["text", 354, 142, "④ 正義論（公正な制度重視）", "purple", 12, "center"],
        ["line", 260, 154, 448, 154, "purple"],
        ["text", 354, 168, "ロールズ（無知のヴェール・格差原理）", "text", 11, "center"],
        ["text", 354, 186, "セン（潜在能力＝ケイパビリティ）", "muted", 11, "center"]
      ]
    },

    // 3. 青年期の課題と自己形成・社会的役割
    "civ-pub-adolescence-identity": {
      caption: "子どもと大人の境界（マージナルマン）にある青年期は、心理的離乳を経てアイデンティティを確立する。",
      shapes: [
        ["text", 240, 18, "青年期の過渡期と自己確立のプロセス", "sky", 13, "center"],
        // 左：子ども社会
        ["rect", 18, 46, 114, 94, "blue", "blue-fill"],
        ["text", 75, 68, "子ども社会", "blue", 12, "center"],
        ["text", 75, 92, "親・家族への", "text", 11, "center"],
        ["text", 75, 110, "依存と保護", "text", 11, "center"],
        // 中央：青年期（境界）
        ["arrow", 134, 93, 154, 93, "amber"],
        ["rect", 156, 36, 168, 114, "amber", "amber-fill"],
        ["text", 240, 54, "青年期（第二の誕生）", "amber", 12, "center"],
        ["line", 168, 66, 312, 66, "amber"],
        ["text", 240, 82, "マージナルマン（境界人）", "text", 11, "center"],
        ["text", 240, 100, "心理的離乳（精神的独立）", "text", 11, "center"],
        ["text", 240, 118, "モラトリアム（猶予期間）", "green", 11, "center"],
        ["text", 240, 136, "葛藤と他者との対話", "muted", 11, "center"],
        ["arrow", 326, 93, 346, 93, "green"],
        // 右：大人社会
        ["rect", 348, 46, 114, 94, "green", "green-fill"],
        ["text", 405, 68, "大人社会", "green", 12, "center"],
        ["text", 405, 92, "社会的自立と", "text", 11, "center"],
        ["text", 405, 110, "役割・責任", "text", 11, "center"],
        // 下段：到達点
        ["rect", 48, 164, 384, 40, "teal", "teal-fill"],
        ["text", 240, 178, "課題：アイデンティティ（自我同一性）の確立", "teal", 12, "center"],
        ["text", 240, 194, "主体的自己像 × 社会からの承認（未達成＝アイデンティティの拡散）", "text", 11, "center"]
      ]
    },

    // 4. 立憲主義・法の支配と日本国憲法の三大原則
    "civ-pub-constitutionalism": {
      caption: "立憲主義とは、国民が憲法によって国家権力を縛り、基本的人権と平和を守る仕組みである。",
      shapes: [
        ["text", 240, 18, "立憲主義の構図と日本国憲法の三大原則", "sky", 13, "center"],
        // 上段：立憲主義の矢印構造
        ["rect", 24, 36, 112, 54, "green", "green-fill"],
        ["text", 80, 54, "国 民", "green", 13, "center"],
        ["text", 80, 74, "主権者（1条）", "text", 11, "center"],
        ["arrow", 138, 63, 174, 63, "amber"],
        ["rect", 176, 36, 128, 54, "amber", "amber-fill"],
        ["text", 240, 54, "日本国憲法", "amber", 13, "center"],
        ["text", 240, 74, "最高法規（98条）", "text", 11, "center"],
        ["arrow", 306, 63, 342, 63, "red"],
        ["text", 324, 48, "制限", "red", 11, "center"],
        ["rect", 344, 36, 112, 54, "red", "red-fill"],
        ["text", 400, 54, "国家権力", "red", 13, "center"],
        ["text", 400, 74, "尊重義務（99条）", "text", 11, "center"],
        // 下段：三大原則の3柱
        ["rect", 24, 110, 136, 92, "blue", "blue-fill"],
        ["text", 92, 128, "① 国民主権", "blue", 12, "center"],
        ["line", 36, 140, 148, 140, "blue"],
        ["text", 92, 158, "象徴天皇制（1条）", "text", 11, "center"],
        ["text", 92, 176, "国事行為のみ（4・7条）", "muted", 11, "center"],
        ["text", 92, 192, "代表民主制", "muted", 11, "center"],
        ["rect", 172, 110, 136, 92, "teal", "teal-fill"],
        ["text", 240, 128, "② 基本的人権", "teal", 12, "center"],
        ["line", 184, 140, 296, 140, "teal"],
        ["text", 240, 158, "永久不可侵（11・97）", "text", 11, "center"],
        ["text", 240, 176, "個人の尊厳（13条）", "muted", 11, "center"],
        ["text", 240, 192, "平等・自由・社会権", "muted", 11, "center"],
        ["rect", 320, 110, 136, 92, "purple", "purple-fill"],
        ["text", 388, 128, "③ 平和主義", "purple", 12, "center"],
        ["line", 332, 140, 444, 140, "purple"],
        ["text", 388, 158, "戦争放棄（9条1項）", "text", 11, "center"],
        ["text", 388, 176, "戦力不保持（9条2項）", "muted", 11, "center"],
        ["text", 388, 192, "交戦権否認", "muted", 11, "center"]
      ]
    },

    // 5. 平等権・自由権と公共の福祉・違憲審査基準
    "civ-pub-equality-freedom": {
      caption: "自由権は3分野に分かれ、民主政治の土台となる精神的自由は経済的自由より厳格に審査される（二重の基準論）。",
      shapes: [
        ["text", 240, 18, "平等権・自由権の体系と二重の基準論", "sky", 13, "center"],
        // 上段：平等権
        ["rect", 24, 34, 432, 34, "amber", "amber-fill"],
        ["text", 240, 51, "法の下の平等（14条）：尊属殺・非嫡出子相続分・再婚禁止期間など違憲判決", "amber", 11, "center"],
        // 中段：3つの自由権
        ["rect", 24, 80, 144, 72, "rose", "rose-fill"],
        ["text", 96, 96, "精神の自由", "rose", 12, "center"],
        ["text", 96, 114, "思想良心19・信教20", "text", 11, "center"],
        ["text", 96, 130, "表現21(検閲禁止)・学問23", "text", 11, "center"],
        ["text", 96, 145, "★厳格審査（優越的地位）", "rose", 11, "center"],

        ["rect", 176, 80, 136, 72, "blue", "blue-fill"],
        ["text", 244, 96, "経済活動の自由", "blue", 12, "center"],
        ["text", 244, 114, "居住移転・職業選択22", "text", 11, "center"],
        ["text", 244, 130, "財産権29（正当補償）", "text", 11, "center"],
        ["text", 244, 145, "緩やかな審査(例外あり)", "sky", 11, "center"],

        ["rect", 320, 80, 136, 72, "teal", "teal-fill"],
        ["text", 388, 96, "人身の自由", "teal", 12, "center"],
        ["text", 388, 114, "適正手続31・令状33/35", "text", 11, "center"],
        ["text", 388, 130, "黙秘権38・一事不再理39", "text", 11, "center"],
        ["text", 388, 145, "不当逮捕・拷問の禁止", "muted", 11, "center"],

        // 下段：公共の福祉と二重の基準
        ["rect", 24, 164, 432, 40, "purple", "purple-fill"],
        ["text", 240, 178, "公共の福祉（12・13条）：人権相互の衝突を調整する内在的制約", "purple", 12, "center"],
        ["text", 240, 195, "※経済的自由でも消極目的規制（薬局距離制限など）は厳格審査で違憲", "text", 11, "center"]
      ]
    },

    // 6. 社会権・参政権・請求権と新しい人権
    "civ-pub-social-new-rights": {
      caption: "20世紀の社会権・参政権・請求権に加え、憲法13条などを根拠に新しい人権が現代社会で拡充された。",
      shapes: [
        ["text", 240, 18, "社会権・参政権・請求権と新しい人権（13条）", "sky", 13, "center"],
        // 左上：社会権
        ["rect", 20, 36, 214, 78, "green", "green-fill"],
        ["text", 127, 52, "社会権（国家による自由）", "green", 12, "center"],
        ["text", 127, 70, "生存権25（朝日・堀木訴訟）", "text", 11, "center"],
        ["text", 127, 86, "教育を受ける権利26・勤労27", "text", 11, "center"],
        ["text", 127, 102, "労働三権28（団結・交渉・行動）", "muted", 11, "center"],
        // 右上：参政権・請求権
        ["rect", 246, 36, 214, 78, "blue", "blue-fill"],
        ["text", 353, 52, "参政権・請求権（人権を守る権利）", "blue", 12, "center"],
        ["text", 353, 70, "選挙権15（18歳〜）・請願権16", "text", 11, "center"],
        ["text", 353, 86, "国家賠償17（不法行為あり）", "text", 11, "center"],
        ["text", 353, 102, "裁判32・刑事補償40（無罪確定）", "amber", 11, "center"],
        // 下段：新しい人権（4ボックス）
        ["rect", 20, 128, 440, 76, "purple", "purple-fill"],
        ["text", 240, 144, "新しい人権（憲法13条 幸福追求権・21条・25条が根拠）", "purple", 12, "center"],
        ["rect", 30, 156, 100, 38, "teal", "teal-fill"],
        ["text", 80, 170, "プライバシー権", "teal", 11, "center"],
        ["text", 80, 186, "個人情報保護法", "text", 11, "center"],
        ["rect", 136, 156, 100, 38, "amber", "amber-fill"],
        ["text", 186, 170, "知る権利", "amber", 11, "center"],
        ["text", 186, 186, "情報公開法", "text", 11, "center"],
        ["rect", 242, 156, 100, 38, "green", "green-fill"],
        ["text", 292, 170, "環境権", "green", 11, "center"],
        ["text", 292, 186, "環境基本法", "text", 11, "center"],
        ["rect", 348, 156, 102, 38, "rose", "rose-fill"],
        ["text", 399, 170, "自己決定権", "rose", 11, "center"],
        ["text", 399, 186, "医療同意・尊厳死", "text", 11, "center"]
      ]
    },

    // 7. 国民主権・議院内閣制と三権分立
    "civ-pub-democracy-separation": {
      caption: "国会・内閣・裁判所の三権が相互に抑制と均衡を図り、議院内閣制のもとで国民へ責任を負う。",
      shapes: [
        ["text", 240, 16, "日本の三権分立と抑制・均衡（議院内閣制）", "sky", 13, "center"],
        // 上：国会
        ["rect", 175, 30, 130, 44, "blue", "blue-fill"],
        ["text", 240, 46, "国 会（立法）", "blue", 13, "center"],
        ["text", 240, 62, "最高機関・衆院優越", "text", 11, "center"],
        // 左下：内閣
        ["rect", 24, 146, 136, 48, "amber", "amber-fill"],
        ["text", 92, 163, "内 閣（行政）", "amber", 13, "center"],
        ["text", 92, 181, "国会へ連帯責任", "text", 11, "center"],
        // 右下：裁判所
        ["rect", 320, 146, 136, 48, "purple", "purple-fill"],
        ["text", 388, 163, "裁判所（司法）", "purple", 13, "center"],
        ["text", 388, 181, "司法権の独立", "text", 11, "center"],
        // 国会⇔内閣
        ["arrow", 180, 74, 106, 142, "blue"],
        ["text", 92, 98, "首相指名・不信任", "blue", 11, "center"],
        ["arrow", 122, 144, 196, 78, "amber"],
        ["text", 184, 122, "衆院解散", "amber", 11, "center"],
        // 国会⇔裁判所
        ["arrow", 300, 74, 374, 142, "blue"],
        ["text", 386, 98, "弾劾裁判所", "blue", 11, "center"],
        ["arrow", 358, 144, 284, 78, "purple"],
        ["text", 294, 122, "違憲審査", "purple", 11, "center"],
        // 内閣⇔裁判所
        ["arrow", 162, 163, 316, 163, "amber"],
        ["text", 240, 154, "最高裁長官指名・裁判官任命", "amber", 11, "center"],
        ["arrow", 316, 179, 162, 179, "purple"],
        ["text", 240, 192, "行政処分の違憲・違法審査", "purple", 11, "center"],
        // 国民チェック注記
        ["text", 240, 208, "国民：国会議員選挙（18歳〜）・最高裁判官国民審査・世論", "green", 11, "center"]
      ]
    },

    // 8. 選挙制度・政党政治と世論
    "civ-pub-election-parties": {
      caption: "衆議院の小選挙区比例代表並立制と参議院の選挙制度の違い、および小選挙区制・比例代表制の特性比較。",
      shapes: [
        ["text", 240, 18, "日本の衆参選挙制度と小選挙区・比例代表の対比", "sky", 13, "center"],
        // 左：衆議院
        ["rect", 18, 36, 214, 90, "blue", "blue-fill"],
        ["text", 125, 52, "衆議院（定数465・任期4年）", "blue", 12, "center"],
        ["line", 30, 64, 220, 64, "blue"],
        ["text", 125, 78, "小選挙区 289 ＋ 比例 176", "text", 11, "center"],
        ["text", 125, 96, "比例：拘束名簿式（11ブロック）", "amber", 11, "center"],
        ["text", 125, 114, "重複立候補・惜敗率復活あり", "muted", 11, "center"],
        // 右：参議院
        ["rect", 248, 36, 214, 90, "teal", "teal-fill"],
        ["text", 355, 52, "参議院（定数248・任期6年）", "teal", 12, "center"],
        ["line", 260, 64, 450, 64, "teal"],
        ["text", 355, 78, "選挙区 148 ＋ 全国比例 100", "text", 11, "center"],
        ["text", 355, 96, "比例：非拘束名簿式＋特定枠", "amber", 11, "center"],
        ["text", 355, 114, "3年ごと半数改選・解散なし", "muted", 11, "center"],
        // 下段：特性比較
        ["rect", 18, 138, 214, 68, "orange", "orange-fill"],
        ["text", 125, 154, "小選挙区制（1区1人）", "orange", 12, "center"],
        ["text", 125, 172, "○ 政権安定・二大政党化しやすい", "green", 11, "center"],
        ["text", 125, 190, "× 死票が多い・少数意見反映難", "rose", 11, "center"],

        ["rect", 248, 138, 214, 68, "purple", "purple-fill"],
        ["text", 355, 154, "比例代表制（ドント式配分）", "purple", 12, "center"],
        ["text", 355, 172, "○ 死票が少ない・民意を忠実反映", "green", 11, "center"],
        ["text", 355, 190, "× 多党化・連立政権化しやすい", "rose", 11, "center"]
      ]
    },

    // 9. 司法制度改革・裁判員制度と地方自治の課題
    "civ-pub-justice-local-autonomy": {
      caption: "重大刑事事件の第一審に市民が参加する裁判員制度（裁判官3＋裁判員6）と、市民参加型の地方自治。",
      shapes: [
        ["text", 240, 18, "裁判員制度の評議構造と司法改革・地方自治", "sky", 13, "center"],
        // 左：裁判員制度
        ["rect", 18, 36, 226, 168, "purple", "purple-fill"],
        ["text", 131, 52, "裁判員制度（2009年〜）", "purple", 12, "center"],
        ["line", 30, 64, 232, 64, "purple"],
        // 裁判官3名
        ["circle", 75, 86, 10, "amber", "amber-fill"],
        ["circle", 131, 86, 10, "amber", "amber-fill"],
        ["circle", 187, 86, 10, "amber", "amber-fill"],
        ["text", 131, 106, "裁判官 3名（法律専門家）", "amber", 11, "center"],
        // 裁判員6名
        ["circle", 46, 128, 9, "teal", "teal-fill"],
        ["circle", 80, 128, 9, "teal", "teal-fill"],
        ["circle", 114, 128, 9, "teal", "teal-fill"],
        ["circle", 148, 128, 9, "teal", "teal-fill"],
        ["circle", 182, 128, 9, "teal", "teal-fill"],
        ["circle", 216, 128, 9, "teal", "teal-fill"],
        ["text", 131, 148, "裁判員 6名（18歳以上から抽選）", "teal", 11, "center"],
        ["text", 131, 168, "対象：重大刑事事件の第一審(地裁)", "text", 11, "center"],
        ["text", 131, 186, "評決：双方1名以上含む過半数", "green", 11, "center"],

        // 右上：その他の司法改革
        ["rect", 258, 36, 204, 76, "blue", "blue-fill"],
        ["text", 360, 52, "開かれた司法への改革", "blue", 12, "center"],
        ["text", 360, 72, "検察審査会（強制起訴制度）", "text", 11, "center"],
        ["text", 360, 90, "法テラス・ADR・法科大学院", "muted", 11, "center"],

        // 右下：地方自治
        ["rect", 258, 124, 204, 80, "green", "green-fill"],
        ["text", 360, 140, "地方自治（民主主義の学校）", "green", 12, "center"],
        ["text", 360, 160, "団体自治 ＋ 住民自治", "amber", 11, "center"],
        ["text", 360, 178, "二元代表制（首長と議会）", "text", 11, "center"],
        ["text", 360, 194, "パブリックコメント・住民投票", "muted", 11, "center"]
      ]
    },

    // 10. 市場機構（需要・供給と均衡価格）と市場の失敗
    "civ-pub-market-failure": {
      caption: "需要曲線Dと供給曲線Sの交点で均衡価格が決まるが、独占・外部不経済・公共財・情報格差では市場が失敗する。",
      shapes: [
        ["text", 240, 16, "需要・供給の均衡価格と市場の失敗（4要因）", "sky", 13, "center"],
        // 左：需給グラフ
        ["arrow", 44, 190, 44, 38, "muted"],
        ["arrow", 44, 190, 232, 190, "muted"],
        ["text", 34, 44, "価格", "muted", 11, "right"],
        ["text", 228, 204, "数量", "muted", 11, "right"],
        // 供給曲線S（右上がり）
        ["line", 62, 174, 204, 52, "blue"],
        ["text", 206, 48, "S(供給)", "blue", 11, "left"],
        // 需要曲線D（右下がり）
        ["line", 62, 54, 204, 174, "orange"],
        ["text", 206, 174, "D(需要)", "orange", 11, "left"],
        // 均衡点E
        ["dash", 44, 113, 133, 113, "green"],
        ["dash", 133, 113, 133, 190, "green"],
        ["circle", 133, 113, 5, "green", "green"],
        ["text", 148, 113, "均衡点E", "green", 11, "left"],
        ["text", 38, 113, "P*", "green", 11, "right"],
        ["text", 133, 203, "Q*", "green", 11, "center"],
        ["text", 133, 74, "超過供給→値下がり", "sky", 11, "center"],
        ["text", 133, 152, "超過需要→値上がり", "rose", 11, "center"],

        // 右：市場の失敗4ボックス
        ["rect", 252, 34, 210, 168, "red", "red-fill"],
        ["text", 357, 50, "市場の失敗の4要因と政府対策", "red", 12, "center"],
        ["line", 264, 62, 450, 62, "red"],
        ["text", 264, 80, "① 独占・寡占 → 独占禁止法", "text", 11, "left"],
        ["text", 264, 108, "② 外部不経済 → 環境税・規制", "text", 11, "left"],
        ["text", 264, 136, "③ 公共財 → 政府が税で供給", "text", 11, "left"],
        ["text", 274, 152, "（非排除性・非競合性）", "muted", 11, "left"],
        ["text", 264, 176, "④ 情報の非対称性 → 消費者法", "text", 11, "left"],
        ["text", 274, 192, "（逆選択・モラルハザード）", "muted", 11, "left"]
      ]
    },

    // 11. 金融の仕組みと財政の3機能
    "civ-pub-finance-fiscal": {
      caption: "日本銀行は公開市場操作で通貨量と金利を調整し、政府は財政の3機能で資源配分・再分配・景気安定を担う。",
      shapes: [
        ["text", 240, 18, "日本銀行の金融政策と政府財政の3機能", "sky", 13, "center"],
        // 上段：金融政策（買いオペ vs 売りオペ）
        ["rect", 18, 34, 216, 82, "teal", "teal-fill"],
        ["text", 126, 50, "不況・デフレ時：買いオペ", "teal", 12, "center"],
        ["text", 126, 68, "日銀が国債を買う → 市場へ資金供給", "text", 11, "center"],
        ["text", 126, 86, "通貨量 増↑ ／ 金利 低下↓", "green", 11, "center"],
        ["text", 126, 104, "投資・消費を刺激（金融緩和）", "muted", 11, "center"],

        ["rect", 246, 34, 216, 82, "rose", "rose-fill"],
        ["text", 354, 50, "好況・インフレ時：売りオペ", "rose", 12, "center"],
        ["text", 354, 68, "日銀が国債を売る → 市場から資金吸収", "text", 11, "center"],
        ["text", 354, 86, "通貨量 減↓ ／ 金利 上昇↑", "amber", 11, "center"],
        ["text", 354, 104, "過熱・物価高を抑制（引き締め）", "muted", 11, "center"],

        // 下段：財政の3機能
        ["rect", 18, 128, 444, 78, "blue", "blue-fill"],
        ["text", 240, 144, "政府財政の3つの機能（一般会計・税制）", "blue", 12, "center"],
        ["rect", 28, 156, 136, 40, "sky", "sky-fill"],
        ["text", 96, 170, "① 資源配分機能", "sky", 11, "center"],
        ["text", 96, 186, "公共財・インフラ供給", "text", 11, "center"],
        ["rect", 172, 156, 136, 40, "green", "green-fill"],
        ["text", 240, 170, "② 所得再分配機能", "green", 11, "center"],
        ["text", 240, 186, "累進課税・社会保障", "text", 11, "center"],
        ["rect", 316, 156, 136, 40, "amber", "amber-fill"],
        ["text", 384, 170, "③ 景気安定化機能", "amber", 11, "center"],
        ["text", 384, 186, "公共投資・減税/増税", "text", 11, "center"]
      ]
    },

    // 12. 雇用・労働法制と日本の社会保障制度・少子高齢化
    "civ-pub-labor-welfare": {
      caption: "労働三法で働く権利を保障しつつ、社会保障の4本柱（特に賦課方式の年金）を少子高齢化の中でどう維持するかが課題。",
      shapes: [
        ["text", 240, 18, "労働法制と日本の社会保障4本柱・少子高齢化", "sky", 13, "center"],
        // 左：労働法制
        ["rect", 18, 36, 200, 168, "blue", "blue-fill"],
        ["text", 118, 52, "労働三法と働き方改革", "blue", 12, "center"],
        ["line", 30, 64, 206, 64, "blue"],
        ["text", 118, 82, "労働基準法（8時間・週40h）", "text", 11, "center"],
        ["text", 118, 102, "労働組合法（労働三権保障）", "text", 11, "center"],
        ["text", 118, 122, "労働関係調整法（紛争解決）", "text", 11, "center"],
        ["line", 30, 136, 206, 136, "muted"],
        ["text", 118, 154, "非正規雇用増への対応", "amber", 11, "center"],
        ["text", 118, 172, "同一労働同一賃金", "green", 11, "center"],
        ["text", 118, 190, "残業上限規制・育休促進", "muted", 11, "center"],

        // 右上：社会保障4本柱
        ["rect", 232, 36, 230, 96, "teal", "teal-fill"],
        ["text", 347, 52, "社会保障の4本柱（憲法25条）", "teal", 12, "center"],
        ["rect", 242, 64, 102, 28, "green", "green-fill"],
        ["text", 293, 78, "① 社会保険(5種)", "green", 11, "center"],
        ["rect", 350, 64, 102, 28, "amber", "amber-fill"],
        ["text", 401, 78, "② 公的扶助(生保)", "amber", 11, "center"],
        ["rect", 242, 98, 102, 26, "sky", "sky-fill"],
        ["text", 293, 111, "③ 社会福祉", "sky", 11, "center"],
        ["rect", 350, 98, 102, 26, "purple", "purple-fill"],
        ["text", 401, 111, "④ 公衆衛生", "purple", 11, "center"],

        // 右下：賦課方式と少子高齢化
        ["rect", 232, 142, 230, 62, "rose", "rose-fill"],
        ["text", 347, 158, "賦課方式（現役世代 → 高齢者）", "rose", 11, "center"],
        ["text", 347, 176, "少子高齢化で支え手が減少", "text", 11, "center"],
        ["text", 347, 193, "給付と負担の持続可能性が課題", "amber", 11, "center"]
      ]
    },

    // =========================================================================
    // 科目2：政治・経済（civics-seikei：14図）
    // =========================================================================

    // 13. 世界の政治制度比較
    "civ-sk-world-regimes": {
      caption: "議院内閣制（英・日）、厳格な権力分立の大統領制（米）、両者を折衷した半大統領制（仏）の構造比較。",
      shapes: [
        ["text", 240, 18, "世界の政治制度比較（議院内閣制・大統領制・半大統領制）", "sky", 13, "center"],
        // 1列目：議院内閣制
        ["rect", 16, 36, 144, 170, "blue", "blue-fill"],
        ["text", 88, 52, "議院内閣制", "blue", 12, "center"],
        ["text", 88, 67, "イギリス・日本", "muted", 11, "center"],
        ["line", 26, 77, 150, 77, "blue"],
        ["text", 88, 94, "国民 → 議会のみ選出", "text", 11, "center"],
        ["text", 88, 114, "議会多数派が内閣組織", "text", 11, "center"],
        ["text", 88, 136, "不信任決議：あり", "green", 11, "center"],
        ["text", 88, 154, "議会解散権：あり", "green", 11, "center"],
        ["text", 88, 172, "内閣法案提出：あり", "green", 11, "center"],
        ["text", 88, 192, "立法・行政が協働", "amber", 11, "center"],

        // 2列目：大統領制
        ["rect", 168, 36, 144, 170, "rose", "rose-fill"],
        ["text", 240, 52, "大統領制", "rose", 12, "center"],
        ["text", 240, 67, "アメリカ", "muted", 11, "center"],
        ["line", 178, 77, 302, 77, "rose"],
        ["text", 240, 94, "大統領と議会を別選出", "text", 11, "center"],
        ["text", 240, 114, "閣僚の議員兼任：不可", "text", 11, "center"],
        ["text", 240, 136, "不信任・解散：なし", "rose", 11, "center"],
        ["text", 240, 154, "直接法案提出：なし", "rose", 11, "center"],
        ["text", 240, 172, "法案拒否権⇔2/3再可決", "amber", 11, "center"],
        ["text", 240, 192, "厳格な三権分立・弾劾", "amber", 11, "center"],

        // 3列目：半大統領制
        ["rect", 320, 36, 144, 170, "purple", "purple-fill"],
        ["text", 392, 52, "半大統領制", "purple", 12, "center"],
        ["text", 392, 67, "フランス第五共和政", "muted", 11, "center"],
        ["line", 330, 77, 454, 77, "purple"],
        ["text", 392, 94, "直接公選の大統領", "text", 11, "center"],
        ["text", 392, 114, "外交防衛・解散権あり", "text", 11, "center"],
        ["text", 392, 136, "＋ 議会信任の首相", "teal", 11, "center"],
        ["text", 392, 154, "（内政を担当）", "muted", 11, "center"],
        ["text", 392, 174, "ねじれ＝保革共存", "amber", 11, "center"],
        ["text", 392, 192, "(コアビタシオン)", "amber", 11, "center"]
      ]
    },

    // 14. 日本の統治機構と違憲法令審査権
    "civ-sk-japan-governance": {
      caption: "国会の4会期と行政国家化、および日本の付随的違憲審査制（具体的事件を前提とした憲法判断）の比較。",
      shapes: [
        ["text", 240, 18, "国会の会期・行政国家化と付随的違憲審査制", "sky", 13, "center"],
        // 左上：国会4会期
        ["rect", 18, 36, 214, 82, "blue", "blue-fill"],
        ["text", 125, 52, "国会の4つの会期", "blue", 12, "center"],
        ["text", 125, 70, "常会（1月・150日）／臨時会(1/4要求)", "text", 11, "center"],
        ["text", 125, 88, "特別会（衆院解散総選挙後30日内）", "text", 11, "center"],
        ["text", 125, 106, "参議院の緊急集会（解散中の緊急時）", "muted", 11, "center"],
        // 左下：内閣と行政国家化
        ["rect", 18, 128, 214, 76, "amber", "amber-fill"],
        ["text", 125, 144, "内閣運営と行政国家化", "amber", 12, "center"],
        ["text", 125, 162, "閣議＝全員一致（首相に大臣罷免権）", "text", 11, "center"],
        ["text", 125, 180, "閣法増・委任立法・行政指導の拡大", "text", 11, "center"],
        ["text", 125, 196, "→ 行政手続法・情報公開で統制", "green", 11, "center"],

        // 右：違憲審査制比較
        ["rect", 246, 36, 216, 168, "purple", "purple-fill"],
        ["text", 354, 52, "違憲法令審査権（憲法81条）", "purple", 12, "center"],
        ["line", 258, 64, 450, 64, "purple"],
        ["rect", 258, 72, 192, 54, "teal", "teal-fill"],
        ["text", 354, 88, "日本・米国：付随的違憲審査制", "teal", 11, "center"],
        ["text", 354, 104, "具体的訴訟事件に付随して審査", "text", 11, "center"],
        ["text", 354, 118, "終審＝最高裁大法廷（15名）", "muted", 11, "center"],
        ["rect", 258, 134, 192, 34, "sky", "sky-fill"],
        ["text", 354, 147, "独・仏：憲法裁判所（抽象的審査）", "sky", 11, "center"],
        ["text", 354, 161, "事件がなくても法令を直接審査", "muted", 11, "center"],
        ["text", 354, 184, "統治行為論（砂川・苫米地）vs", "amber", 11, "center"],
        ["text", 354, 197, "法令違憲（尊属殺・薬局・旧優生法等）", "rose", 11, "center"]
      ]
    },

    // 15. 選挙制度と一票の格差・政治資金と政党政治
    "civ-sk-election-politics": {
      caption: "55年体制から1994年政治改革への転換と、一票の格差是正（アダムズ方式・合区）および政治資金改革の課題。",
      shapes: [
        ["text", 240, 18, "1994年政治改革と一票の格差・政治資金の課題", "sky", 13, "center"],
        // 上段：55年体制→1994年改革フロー
        ["rect", 18, 36, 178, 66, "orange", "orange-fill"],
        ["text", 107, 52, "1955年体制（中選挙区制）", "orange", 12, "center"],
        ["text", 107, 70, "同士討ち・派閥・利益誘導", "text", 11, "center"],
        ["text", 107, 88, "金権腐敗（ロッキード等）", "muted", 11, "center"],
        ["arrow", 198, 69, 224, 69, "amber"],
        ["rect", 226, 36, 236, 66, "teal", "teal-fill"],
        ["text", 344, 52, "1994年政治改革（政党本位へ）", "teal", 12, "center"],
        ["text", 344, 70, "①小選挙区比例代表並立制の導入", "text", 11, "center"],
        ["text", 344, 88, "②政治資金規正法強化 ③政党助成法", "green", 11, "center"],

        // 下左：一票の格差
        ["rect", 18, 116, 214, 90, "blue", "blue-fill"],
        ["text", 125, 132, "一票の格差（憲法14条）", "blue", 12, "center"],
        ["line", 30, 144, 220, 144, "blue"],
        ["text", 125, 160, "最高裁：違憲状態・事情判決", "amber", 11, "center"],
        ["text", 125, 178, "衆院：アダムズ方式で人口比例", "text", 11, "center"],
        ["text", 125, 196, "参院：合区導入＋特定枠創設", "text", 11, "center"],

        // 下右：現代政治の課題
        ["rect", 248, 116, 214, 90, "rose", "rose-fill"],
        ["text", 355, 132, "現代政党政治の課題", "rose", 12, "center"],
        ["line", 260, 144, 450, 144, "rose"],
        ["text", 355, 160, "政治資金の透明化（連座制・献金）", "text", 11, "center"],
        ["text", 355, 178, "若年層投票率低下・シルバー民主制", "text", 11, "center"],
        ["text", 355, 196, "ポピュリズム・SNS世論の分断", "muted", 11, "center"]
      ]
    },

    // 16. 地方自治の二元代表制・地方財政と住民直接請求権
    "civ-sk-local-autonomy": {
      caption: "住民が首長と議会をともに選ぶ二元代表制、署名による直接請求権（1/50・1/3）、および地方財源の構成。",
      shapes: [
        ["text", 240, 18, "地方自治の二元代表制・直接請求権と地方財政", "sky", 13, "center"],
        // 左：直接請求権まとめ
        ["rect", 16, 36, 228, 168, "green", "green-fill"],
        ["text", 130, 52, "住民の直接請求権（地方自治法）", "green", 12, "center"],
        ["line", 28, 64, 232, 64, "green"],
        ["rect", 26, 72, 208, 52, "teal", "teal-fill"],
        ["text", 130, 86, "有権者の 1/50 以上の署名", "teal", 11, "center"],
        ["text", 130, 102, "・条例の制定改廃 → 首長（税は除外）", "text", 11, "center"],
        ["text", 130, 116, "・事務監査請求 → 監査委員", "text", 11, "center"],
        ["rect", 26, 132, 208, 62, "amber", "amber-fill"],
        ["text", 130, 146, "有権者の 1/3 以上の署名（原則）", "amber", 11, "center"],
        ["text", 130, 162, "・議会解散／首長・議員解職 → 選管", "text", 11, "center"],
        ["text", 130, 176, "  （住民投票で過半数）", "muted", 11, "center"],
        ["text", 130, 190, "・主要公務員解職 → 首長（議会同意）", "text", 11, "center"],

        // 右上：二元代表制
        ["rect", 258, 36, 206, 72, "blue", "blue-fill"],
        ["text", 361, 52, "二元代表制（住民が双方を直接選出）", "blue", 11, "center"],
        ["text", 361, 72, "首長（再議権・専決処分・解散）", "amber", 11, "center"],
        ["text", 361, 90, "⇔ 議会（条例・予算・不信任3/4）", "sky", 11, "center"],

        // 右下：地方財政と分権
        ["rect", 258, 118, 206, 86, "purple", "purple-fill"],
        ["text", 361, 134, "地方財政と1999年地方分権一括法", "purple", 11, "center"],
        ["text", 361, 152, "自主財源：地方税（三割自治の課題）", "text", 11, "center"],
        ["text", 361, 170, "交付税＝使途自由 ／ 国庫支出金＝指定", "amber", 11, "center"],
        ["text", 361, 188, "機関委任事務廃止→自治・法定受託事務", "green", 11, "center"]
      ]
    },

    // 17. 国際法・国際連合と集団安全保障
    "civ-sk-un-collective-security": {
      caption: "国連総会・安保理（拒否権）・ICJの組織構造と、集団安全保障・集団的自衛権・PKOの違い。",
      shapes: [
        ["text", 240, 18, "国際連合の構造（安保理拒否権）と安全保障の類型", "sky", 13, "center"],
        // 上段：国連主要機関
        ["rect", 18, 36, 138, 72, "blue", "blue-fill"],
        ["text", 87, 52, "国連総会", "blue", 12, "center"],
        ["text", 87, 70, "全加盟国・1国1票", "text", 11, "center"],
        ["text", 87, 88, "重要事項2/3・勧告のみ", "muted", 11, "center"],

        ["rect", 168, 36, 148, 72, "red", "red-fill"],
        ["text", 242, 52, "安全保障理事会", "red", 12, "center"],
        ["text", 242, 70, "常任5(米英仏露中)・非10", "text", 11, "center"],
        ["text", 242, 88, "拒否権（棄権は可決可）", "amber", 11, "center"],

        ["rect", 328, 36, 134, 72, "purple", "purple-fill"],
        ["text", 395, 52, "国際司法(ICJ / ICC)", "purple", 12, "center"],
        ["text", 395, 70, "ICJ:国家間(ハーグ)", "text", 11, "center"],
        ["text", 395, 88, "ICC：個人の重大犯罪", "teal", 11, "center"],

        // 下段：安全保障の3方式
        ["rect", 18, 122, 140, 82, "teal", "teal-fill"],
        ["text", 88, 138, "集団安全保障", "teal", 12, "center"],
        ["text", 88, 156, "仮想敵なし（国連）", "text", 11, "center"],
        ["text", 88, 174, "枠内の侵略国を", "muted", 11, "center"],
        ["text", 88, 190, "全加盟国で制裁", "muted", 11, "center"],

        ["rect", 170, 122, 140, 82, "orange", "orange-fill"],
        ["text", 240, 138, "集団的自衛権", "orange", 12, "center"],
        ["text", 240, 156, "外部の共通敵（同盟）", "text", 11, "center"],
        ["text", 240, 174, "NATO・日米安保等", "muted", 11, "center"],
        ["text", 240, 190, "国連憲章51条", "muted", 11, "center"],

        ["rect", 322, 122, 140, 82, "green", "green-fill"],
        ["text", 392, 138, "国連PKO", "green", 12, "center"],
        ["text", 392, 156, "停戦監視・復興支援", "text", 11, "center"],
        ["text", 392, 174, "中立・同意が原則", "muted", 11, "center"],
        ["text", 392, 190, "日本はPKO5原則", "muted", 11, "center"]
      ]
    },

    // 18. 冷戦構造の変遷・核軍縮と現代の安全保障
    "civ-sk-coldwar-disarmament": {
      caption: "冷戦の緊張・デタント・終結の流れと、PTBTからNPT・CTBT・TPNWへ至る核軍縮条約の展開。",
      shapes: [
        ["text", 240, 18, "冷戦の変遷と核軍縮条約・日本の安全保障", "sky", 13, "center"],
        // タイムライン軸
        ["line", 24, 62, 456, 62, "muted"],
        ["circle", 70, 62, 5, "blue", "blue"],
        ["circle", 180, 62, 5, "amber", "amber"],
        ["circle", 295, 62, 5, "teal", "teal"],
        ["circle", 410, 62, 5, "rose", "rose"],
        ["text", 70, 46, "1962〜63", "blue", 11, "center"],
        ["text", 180, 46, "1968〜70s", "amber", 11, "center"],
        ["text", 295, 46, "1989〜96", "teal", 11, "center"],
        ["text", 410, 46, "2015〜21", "rose", 11, "center"],

        // 4カード
        ["rect", 18, 76, 104, 68, "blue", "blue-fill"],
        ["text", 70, 92, "キューバ危機", "blue", 11, "center"],
        ["text", 70, 110, "PTBT (1963)", "text", 11, "center"],
        ["text", 70, 128, "地下実験は除外", "muted", 11, "center"],

        ["rect", 128, 76, 104, 68, "amber", "amber-fill"],
        ["text", 180, 92, "デタント期", "amber", 11, "center"],
        ["text", 180, 110, "NPT (1968)", "text", 11, "center"],
        ["text", 180, 128, "5大国のみ保有認", "muted", 11, "center"],

        ["rect", 242, 76, 106, 68, "teal", "teal-fill"],
        ["text", 295, 92, "冷戦終結(89)", "teal", 11, "center"],
        ["text", 295, 110, "CTBT (1996)", "text", 11, "center"],
        ["text", 295, 128, "地下含む(未発効)", "muted", 11, "center"],

        ["rect", 356, 76, 106, 68, "rose", "rose-fill"],
        ["text", 409, 92, "核禁止と新課題", "rose", 11, "center"],
        ["text", 409, 110, "TPNW (2021発効)", "text", 11, "center"],
        ["text", 409, 128, "核保有国・日不参加", "muted", 11, "center"],

        // 下段：日本の安全保障・人間の安全保障
        ["rect", 18, 156, 444, 48, "green", "green-fill"],
        ["text", 240, 172, "日本の安全保障：専守防衛・非核三原則・日米安保・平和安全法制(2015)", "green", 11, "center"],
        ["text", 240, 190, "現代の視点：国家防衛に加え貧困・感染症・気候危機から個人を守る『人間の安全保障』", "text", 11, "center"]
      ]
    },

    // 19. 経済学説と資本主義の変遷
    "civ-sk-capitalism-theories": {
      caption: "資本主義は『小さな政府（スミス）→大きな政府（ケインズ）→再び小さな政府（新自由主義）』と振り子のように変化した。",
      shapes: [
        ["text", 240, 18, "経済学説と資本主義の変遷（政府の役割の振り子）", "sky", 13, "center"],
        // 4ステージカード
        ["rect", 16, 40, 104, 118, "blue", "blue-fill"],
        ["text", 68, 56, "① 古典派", "blue", 12, "center"],
        ["text", 68, 72, "アダム・スミス", "amber", 11, "center"],
        ["text", 68, 90, "『国富論』", "text", 11, "center"],
        ["text", 68, 108, "見えざる手", "text", 11, "center"],
        ["text", 68, 126, "自由放任", "muted", 11, "center"],
        ["text", 68, 144, "小さな政府", "sky", 11, "center"],

        ["arrow", 122, 99, 132, 99, "muted"],
        ["rect", 134, 40, 100, 118, "rose", "rose-fill"],
        ["text", 184, 56, "② 批判・独占", "rose", 12, "center"],
        ["text", 184, 72, "マルクス", "amber", 11, "center"],
        ["text", 184, 90, "『資本論』", "text", 11, "center"],
        ["text", 184, 108, "剰余価値説", "text", 11, "center"],
        ["text", 184, 126, "恐慌・貧富差", "muted", 11, "center"],
        ["text", 184, 144, "1929世界恐慌", "rose", 11, "center"],

        ["arrow", 236, 99, 246, 99, "muted"],
        ["rect", 248, 40, 104, 118, "green", "green-fill"],
        ["text", 300, 56, "③ 修正資本主義", "green", 12, "center"],
        ["text", 300, 72, "ケインズ", "amber", 11, "center"],
        ["text", 300, 90, "『一般理論』", "text", 11, "center"],
        ["text", 300, 108, "有効需要の原理", "text", 11, "center"],
        ["text", 300, 126, "公共投資・福祉", "muted", 11, "center"],
        ["text", 300, 144, "大きな政府", "green", 11, "center"],

        ["arrow", 354, 99, 364, 99, "muted"],
        ["rect", 366, 40, 100, 118, "purple", "purple-fill"],
        ["text", 416, 56, "④ 新自由主義", "purple", 12, "center"],
        ["text", 416, 72, "フリードマン等", "amber", 11, "center"],
        ["text", 416, 90, "マネタリズム", "text", 11, "center"],
        ["text", 416, 108, "規制緩和・民営", "text", 11, "center"],
        ["text", 416, 126, "70sスタグフレ後", "muted", 11, "center"],
        ["text", 416, 144, "小さな政府へ", "purple", 11, "center"],

        // 下段：現代の課題
        ["rect", 20, 170, 440, 34, "amber", "amber-fill"],
        ["text", 240, 187, "現代の課題：新自由主義後の格差拡大(ピケティ r>g)と福祉・成長の両立", "amber", 11, "center"]
      ]
    },

    // 20. GDP・国民所得の三面等価と景気循環・物価指数
    "civ-sk-gdp-business-cycle": {
      caption: "生産・分配・支出が必ず一致するGDP三面等価の原則と、物価変動を除く実質GDP・景気循環の4つの波。",
      shapes: [
        ["text", 240, 18, "国民所得の三面等価と実質GDP・景気循環", "sky", 13, "center"],
        // 上段：三面等価の3ボックス
        ["rect", 18, 36, 134, 62, "blue", "blue-fill"],
        ["text", 85, 52, "生産面（GDP）", "blue", 12, "center"],
        ["text", 85, 70, "国内の付加価値合計", "text", 11, "center"],
        ["text", 85, 86, "産出額 − 中間投入", "muted", 11, "center"],
        ["text", 162, 67, "＝", "green", 14, "center"],
        ["rect", 172, 36, 136, 62, "teal", "teal-fill"],
        ["text", 240, 52, "分配面（GDI）", "teal", 12, "center"],
        ["text", 240, 70, "人々の所得の合計", "text", 11, "center"],
        ["text", 240, 86, "賃金・利潤・利子・地代", "muted", 11, "center"],
        ["text", 318, 67, "＝", "green", 14, "center"],
        ["rect", 328, 36, 134, 62, "amber", "amber-fill"],
        ["text", 395, 52, "支出面（GDE）", "amber", 12, "center"],
        ["text", 395, 70, "最終需要の合計", "text", 11, "center"],
        ["text", 395, 86, "C+I+G+(X−M)", "green", 11, "center"],

        // 下左：実質GDP公式
        ["rect", 18, 114, 224, 90, "purple", "purple-fill"],
        ["text", 130, 130, "実質GDPとGNI（重要公式）", "purple", 12, "center"],
        ["line", 30, 142, 230, 142, "purple"],
        ["text", 130, 158, "実質GDP＝名目GDP÷デフレーター×100", "text", 11, "center"],
        ["text", 130, 176, "GNI＝GDP＋海外からの所得純受取", "sky", 11, "center"],
        ["text", 130, 194, "※中古品・株・家事労働はGDP除外", "rose", 11, "center"],

        // 下右：景気循環の4つの波
        ["rect", 254, 114, 208, 90, "orange", "orange-fill"],
        ["text", 358, 130, "景気循環の4つの波", "orange", 12, "center"],
        ["line", 266, 142, 450, 142, "orange"],
        ["text", 264, 156, "・キチン(約40か月:在庫投資)", "text", 11, "left"],
        ["text", 264, 170, "・ジュグラー(約10年:設備投資)", "text", 11, "left"],
        ["text", 264, 184, "・クズネッツ(約20年:建設投資)", "text", 11, "left"],
        ["text", 264, 198, "・コンドラチェフ(約50年:技術革新)", "text", 11, "left"]
      ]
    },

    // 21. 日本銀行の金融政策と信用創造
    "civ-sk-monetary-policy": {
      caption: "本源的預金から準備金以外を貸し出し再預金を繰り返す信用創造の仕組みと、伝統的・非伝統的金融政策の体系。",
      shapes: [
        ["text", 240, 18, "銀行の信用創造（乗数 1/r）と日本銀行の金融政策", "sky", 13, "center"],
        // 上段：信用創造フロー
        ["rect", 18, 36, 108, 56, "amber", "amber-fill"],
        ["text", 72, 54, "本源的預金 A", "amber", 12, "center"],
        ["text", 72, 74, "例：1000万円", "text", 11, "center"],
        ["arrow", 128, 64, 152, 64, "green"],
        ["rect", 154, 36, 146, 56, "blue", "blue-fill"],
        ["text", 227, 52, "準備率 r を残し貸出", "blue", 11, "center"],
        ["text", 227, 68, "r=10% → 900万貸出", "text", 11, "center"],
        ["text", 227, 83, "→ 再預金・再貸出を反復", "muted", 11, "center"],
        ["arrow", 302, 64, 326, 64, "green"],
        ["rect", 328, 36, 134, 56, "green", "green-fill"],
        ["text", 395, 52, "総預金増加 A / r", "green", 12, "center"],
        ["text", 395, 68, "例：1億円（10倍）", "text", 11, "center"],
        ["text", 395, 83, "派生預金＝9000万円", "teal", 11, "center"],

        // 下左：伝統的3手段
        ["rect", 18, 108, 214, 96, "teal", "teal-fill"],
        ["text", 125, 124, "伝統的金融政策（3手段）", "teal", 12, "center"],
        ["line", 30, 136, 220, 136, "teal"],
        ["text", 125, 152, "① 公開市場操作（買い／売りオペ）", "text", 11, "center"],
        ["text", 125, 170, "② 預金準備率操作（引下げ／引上げ）", "text", 11, "center"],
        ["text", 125, 188, "③ 基準割引率操作（旧・公定歩合）", "muted", 11, "center"],

        // 下右：非伝統的政策→正常化
        ["rect", 246, 108, 216, 96, "purple", "purple-fill"],
        ["text", 354, 124, "非伝統的政策と2024年正常化", "purple", 12, "center"],
        ["line", 258, 136, 450, 136, "purple"],
        ["text", 354, 152, "ゼロ金利→量的・質的緩和（2%目標）", "text", 11, "center"],
        ["text", 354, 170, "マイナス金利・YCC（2016〜）", "text", 11, "center"],
        ["text", 354, 188, "2024年3月：マイナス金利解除・利上げ", "amber", 11, "center"]
      ]
    },

    // 22. 財政政策・租税と国債
    "civ-sk-fiscal-policy-tax": {
      caption: "裁量的財政政策と自動安定装置の対比、および財政法による国債規制（建設国債・市中消化）とクラウディングアウト。",
      shapes: [
        ["text", 240, 18, "財政政策の2機構と国債・財政法の原則", "sky", 13, "center"],
        // 左上：フィスカルポリシー
        ["rect", 18, 36, 214, 72, "blue", "blue-fill"],
        ["text", 125, 52, "フィスカルポリシー（裁量政策）", "blue", 11, "center"],
        ["text", 125, 70, "不況：公共投資増・減税", "green", 11, "center"],
        ["text", 125, 88, "好況：歳出削減・増税（タイムラグあり）", "rose", 11, "center"],
        // 右上：ビルトインスタビライザー
        ["rect", 246, 36, 216, 72, "teal", "teal-fill"],
        ["text", 354, 52, "ビルトイン・スタビライザー（自動）", "teal", 11, "center"],
        ["text", 354, 70, "累進所得税・法人税の自動増減", "text", 11, "center"],
        ["text", 354, 88, "失業給付による景気自動下支え", "muted", 11, "center"],

        // 下段：国債と財政法・課題
        ["rect", 18, 120, 214, 84, "amber", "amber-fill"],
        ["text", 125, 136, "国債と財政法4条・5条", "amber", 12, "center"],
        ["line", 30, 148, 220, 148, "amber"],
        ["text", 125, 164, "4条:建設国債例外/赤字国債は特例法", "text", 11, "center"],
        ["text", 125, 182, "5条:日銀直接引受禁止(市中消化)", "rose", 11, "center"],
        ["text", 125, 196, "→ ハイパーインフレ防止の歯止め", "muted", 11, "center"],

        ["rect", 246, 120, 216, 84, "rose", "rose-fill"],
        ["text", 354, 136, "国債累積が招く構造課題", "rose", 12, "center"],
        ["line", 258, 148, 450, 148, "rose"],
        ["text", 354, 164, "クラウディングアウト(金利高→投資減)", "text", 11, "center"],
        ["text", 354, 182, "財政の硬直化（国債費・社会保障費増）", "text", 11, "center"],
        ["text", 354, 196, "目標：プライマリーバランス黒字化", "amber", 11, "center"]
      ]
    },

    // 23. 労働問題・働き方改革
    "civ-sk-labor-rights-reform": {
      caption: "憲法28条と労働三法による労働者保護、労使紛争解決の3手続き、および働き方改革関連法の柱。",
      shapes: [
        ["text", 240, 18, "労働三権・労働三法と働き方改革の構造", "sky", 13, "center"],
        // 上段：労働三法
        ["rect", 16, 36, 144, 78, "blue", "blue-fill"],
        ["text", 88, 52, "労働基準法(1947)", "blue", 11, "center"],
        ["text", 88, 70, "1日8h・週40h原則", "text", 11, "center"],
        ["text", 88, 86, "残業は36協定必要", "text", 11, "center"],
        ["text", 88, 102, "最低労働条件を保障", "muted", 11, "center"],

        ["rect", 168, 36, 144, 78, "teal", "teal-fill"],
        ["text", 240, 52, "労働組合法(1945)", "teal", 11, "center"],
        ["text", 240, 70, "労働三権を具体化", "text", 11, "center"],
        ["text", 240, 86, "不当労働行為を禁止", "rose", 11, "center"],
        ["text", 240, 102, "（黄犬契約・団交拒否）", "muted", 11, "center"],

        ["rect", 320, 36, 144, 78, "purple", "purple-fill"],
        ["text", 392, 52, "労働関係調整法(1946)", "purple", 11, "center"],
        ["text", 392, 70, "労働委員会の3手続き", "text", 11, "center"],
        ["text", 392, 86, "あっせん・調停(任意)", "muted", 11, "center"],
        ["text", 392, 102, "仲裁（法的拘束力あり）", "amber", 11, "center"],

        // 下段：働き方改革関連法（2018）
        ["rect", 16, 128, 448, 76, "green", "green-fill"],
        ["text", 240, 144, "働き方改革関連法（2018）と現代雇用の重要法制", "green", 12, "center"],
        ["rect", 26, 156, 138, 38, "amber", "amber-fill"],
        ["text", 95, 170, "時間外労働上限規制", "amber", 11, "center"],
        ["text", 95, 186, "月45h・年360h原則", "text", 11, "center"],
        ["rect", 172, 156, 138, 38, "sky", "sky-fill"],
        ["text", 241, 170, "同一労働同一賃金", "sky", 11, "center"],
        ["text", 241, 186, "非正規の不合理格差禁止", "text", 11, "center"],
        ["rect", 318, 156, 136, 38, "rose", "rose-fill"],
        ["text", 386, 170, "関連雇用保護法", "rose", 11, "center"],
        ["text", 386, 186, "均等法・派遣法・育休法", "text", 11, "center"]
      ]
    },

    // 24. 社会保障と消費者保護（PL法・消費者契約法・クーリングオフ）
    "civ-sk-welfare-consumer": {
      caption: "2階建て年金と介護保険を含む社会保障制度、および民法原則を修正して消費者を守る3大法律。",
      shapes: [
        ["text", 240, 18, "日本の年金・社会保障構造と消費者保護3大法", "sky", 13, "center"],
        // 左：2階建て年金と社会保障
        ["rect", 18, 36, 206, 168, "teal", "teal-fill"],
        ["text", 121, 52, "日本の2階建て公的年金", "teal", 12, "center"],
        ["rect", 32, 66, 178, 34, "blue", "blue-fill"],
        ["text", 121, 79, "2階：厚生年金（会社員・公務員）", "blue", 11, "center"],
        ["text", 121, 93, "報酬比例給付", "muted", 11, "center"],
        ["rect", 32, 106, 178, 36, "green", "green-fill"],
        ["text", 121, 120, "1階：国民年金（基礎年金）", "green", 11, "center"],
        ["text", 121, 134, "20歳以上の全国民共通", "text", 11, "center"],
        ["text", 121, 158, "介護保険(2000年・40歳〜負担)", "amber", 11, "center"],
        ["text", 121, 176, "後期高齢者医療(75歳〜)", "text", 11, "center"],
        ["text", 121, 193, "マクロ経済スライドで給付調整", "muted", 11, "center"],

        // 右：消費者保護3大法
        ["rect", 236, 36, 226, 168, "orange", "orange-fill"],
        ["text", 349, 52, "消費者保護の3大重要法律", "orange", 12, "center"],
        ["line", 248, 64, 450, 64, "orange"],
        ["rect", 246, 70, 206, 38, "rose", "rose-fill"],
        ["text", 349, 84, "① 製造物責任法（PL法）", "rose", 11, "center"],
        ["text", 349, 99, "過失不要！製品の『欠陥』証明で賠償", "text", 11, "center"],
        ["rect", 246, 114, 206, 38, "purple", "purple-fill"],
        ["text", 349, 128, "② 消費者契約法", "purple", 11, "center"],
        ["text", 349, 143, "不実告知・困惑による契約取消し", "text", 11, "center"],
        ["rect", 246, 158, 206, 38, "sky", "sky-fill"],
        ["text", 349, 172, "③ 特定商取引法（クーリングオフ）", "sky", 11, "center"],
        ["text", 349, 187, "訪問販売等8日解約（※通販は対象外）", "amber", 11, "center"]
      ]
    },

    // 25. 国際収支・変動為替相場制とブレトンウッズ体制
    "civ-sk-exchange-bop": {
      caption: "円高と円安が輸出入・国内物価へ与える対照的な影響と、ブレトンウッズ体制から変動相場制・国際収支の構造。",
      shapes: [
        ["text", 240, 18, "変動為替相場制（円高・円安）と日本の国際収支", "sky", 13, "center"],
        // 左上：円高
        ["rect", 18, 36, 214, 88, "blue", "blue-fill"],
        ["text", 125, 52, "円高ドル安（例：150円 → 100円）", "blue", 11, "center"],
        ["line", 30, 64, 220, 64, "blue"],
        ["text", 125, 80, "輸出企業：不利（外貨建て価格上昇）", "rose", 11, "center"],
        ["text", 125, 98, "輸入企業・消費者：有利（物価低下）", "green", 11, "center"],
        ["text", 125, 114, "海外旅行・海外投資が割安に", "muted", 11, "center"],

        // 右上：円安
        ["rect", 248, 36, 214, 88, "orange", "orange-fill"],
        ["text", 355, 52, "円安ドル高（例：100円 → 150円）", "orange", 11, "center"],
        ["line", 260, 64, 450, 64, "orange"],
        ["text", 355, 80, "輸出企業・訪日観光：有利（利益増）", "green", 11, "center"],
        ["text", 355, 98, "輸入企業・消費者：不利（輸入物価高）", "rose", 11, "center"],
        ["text", 355, 114, "エネルギー・食料コスト上昇", "muted", 11, "center"],

        // 下段：通貨体制の変遷と国際収支
        ["rect", 18, 136, 214, 68, "purple", "purple-fill"],
        ["text", 125, 152, "通貨体制の歴史", "purple", 11, "center"],
        ["text", 125, 170, "44ブレトンウッズ(360)→71ニクソン", "text", 11, "center"],
        ["text", 125, 188, "→73変動相場制→85プラザ合意(円高)", "amber", 11, "center"],

        ["rect", 248, 136, 214, 68, "teal", "teal-fill"],
        ["text", 355, 152, "国際収支（日本の経常収支黒字）", "teal", 11, "center"],
        ["text", 355, 170, "貿易・サービス収支 ＋ 第一次所得収支", "text", 11, "center"],
        ["text", 355, 188, "★第一次所得(海外配当)が最大黒字源", "green", 11, "center"]
      ]
    },

    // 26. 自由貿易と南北問題・環境経済
    "civ-sk-free-trade-global": {
      caption: "GATT/WTOの多角貿易とEPA/FTAの地域連携、および南北問題・パリ協定（環境経済）の全体像。",
      shapes: [
        ["text", 240, 18, "自由貿易体制（WTO・EPA）と南北問題・地球環境", "sky", 13, "center"],
        // 左：貿易の枠組み
        ["rect", 18, 36, 214, 168, "blue", "blue-fill"],
        ["text", 125, 52, "自由貿易と地域経済連携", "blue", 12, "center"],
        ["line", 30, 64, 220, 64, "blue"],
        ["text", 125, 80, "理論：リカード『比較生産費説』", "amber", 11, "center"],
        ["text", 125, 98, "GATT(1947)→WTO(1995)", "text", 11, "center"],
        ["text", 125, 114, "自由・無差別(最恵国/内国民)・多角", "muted", 11, "center"],
        ["line", 30, 128, 220, 128, "muted"],
        ["text", 125, 144, "FTA：関税・数量制限の撤廃", "sky", 11, "center"],
        ["text", 125, 162, "EPA：FTA＋投資・知財・人の移動", "green", 11, "center"],
        ["text", 125, 180, "例：EU・USMCA・ASEAN", "text", 11, "center"],
        ["text", 125, 195, "CPTPP(TPP11)・RCEP", "amber", 11, "center"],

        // 右上：南北・南南問題
        ["rect", 246, 36, 216, 74, "orange", "orange-fill"],
        ["text", 354, 52, "南北問題・南南問題とODA", "orange", 12, "center"],
        ["text", 354, 72, "先進国(北)と途上国(南)の格差", "text", 11, "center"],
        ["text", 354, 90, "ODA・フェアトレード・SDGs(17目標)", "amber", 11, "center"],

        // 右下：気候変動対策
        ["rect", 246, 120, 216, 84, "green", "green-fill"],
        ["text", 354, 136, "温暖化対策の転換と環境経済", "green", 12, "center"],
        ["text", 354, 154, "京都議定書(97)：先進国のみ削減義務", "muted", 11, "center"],
        ["text", 354, 172, "パリ協定(15)：全締約国が削減目標", "teal", 11, "center"],
        ["text", 354, 190, "炭素税・排出量取引(炭素価格付け)", "text", 11, "center"]
      ]
    },

    // =========================================================================
    // 科目3：倫理（civics-ethics：10図）
    // =========================================================================

    // 27. エリクソンの発達課題・アイデンティティとモラトリアム
    "civ-eth-erikson-identity": {
      caption: "エリクソンのライフサイクル発達段階において、青年期はアイデンティティ確立という最重要の転機となる。",
      shapes: [
        ["text", 240, 18, "エリクソンの心理社会的発達段階（ライフサイクル）", "sky", 13, "center"],
        // 左→右の発達ステップ（主要5段階を強調）
        ["rect", 16, 42, 82, 86, "blue", "blue-fill"],
        ["text", 57, 58, "乳児期", "blue", 11, "center"],
        ["text", 57, 78, "基本的信頼", "green", 11, "center"],
        ["text", 57, 94, "vs", "muted", 11, "center"],
        ["text", 57, 110, "不信", "rose", 11, "center"],

        ["arrow", 100, 85, 110, 85, "muted"],
        ["rect", 112, 42, 82, 86, "sky", "sky-fill"],
        ["text", 153, 58, "児童期", "sky", 11, "center"],
        ["text", 153, 78, "勤勉性", "green", 11, "center"],
        ["text", 153, 94, "vs", "muted", 11, "center"],
        ["text", 153, 110, "劣等感", "rose", 11, "center"],

        ["arrow", 196, 85, 206, 85, "amber"],
        ["rect", 208, 34, 102, 102, "amber", "amber-fill"],
        ["text", 259, 50, "★青年期", "amber", 12, "center"],
        ["text", 259, 72, "アイデンティティ", "green", 11, "center"],
        ["text", 259, 88, "の確立 vs 拡散", "rose", 11, "center"],
        ["text", 259, 108, "モラトリアム", "teal", 11, "center"],
        ["text", 259, 124, "(猶予期間)", "muted", 11, "center"],

        ["arrow", 312, 85, 322, 85, "muted"],
        ["rect", 324, 42, 66, 86, "teal", "teal-fill"],
        ["text", 357, 58, "成人期", "teal", 11, "center"],
        ["text", 357, 78, "親密・生殖", "green", 11, "center"],
        ["text", 357, 94, "vs", "muted", 11, "center"],
        ["text", 357, 110, "孤立・停滞", "rose", 11, "center"],

        ["arrow", 392, 85, 400, 85, "muted"],
        ["rect", 402, 42, 64, 86, "purple", "purple-fill"],
        ["text", 434, 58, "老年期", "purple", 11, "center"],
        ["text", 434, 78, "統合性", "green", 11, "center"],
        ["text", 434, 94, "vs", "muted", 11, "center"],
        ["text", 434, 110, "絶望", "rose", 11, "center"],

        // 下段：関連用語
        ["rect", 20, 152, 440, 52, "teal", "teal-fill"],
        ["text", 240, 168, "関連概念：ルソー『第二の誕生』・ホリングワース『心理的離乳』", "text", 11, "center"],
        ["text", 240, 188, "レヴィン(境界人)・ハヴィガースト(発達課題)・小此木(モラトリアム人間)", "amber", 11, "center"]
      ]
    },

    // 28. フロイトの精神分析・防衛機制とユング・マズロー
    "civ-eth-freud-maslow": {
      caption: "フロイトの心の3層構造（エス・自我・超自我）と防衛機制、およびマズローの欲求5段階ピラミッド。",
      shapes: [
        ["text", 240, 18, "フロイトの心構造・防衛機制とマズロー欲求5段階説", "sky", 13, "center"],
        // 左：フロイト＆防衛機制
        ["rect", 18, 36, 224, 78, "purple", "purple-fill"],
        ["text", 130, 52, "フロイトの人格3層とユング", "purple", 12, "center"],
        ["text", 130, 70, "超自我(道徳)⇔自我(現実)⇔エス(快楽)", "text", 11, "center"],
        ["text", 130, 88, "無意識の発見（ユング：集合的無意識）", "sky", 11, "center"],
        ["text", 130, 104, "ペルソナ（仮面）とシャドウ（影）", "muted", 11, "center"],

        ["rect", 18, 122, 224, 82, "rose", "rose-fill"],
        ["text", 130, 138, "代表的な防衛機制（適応機制）", "rose", 12, "center"],
        ["text", 130, 156, "合理化（すっぱいブドウ）・昇華（芸術へ）", "text", 11, "center"],
        ["text", 130, 174, "投影（他人のせい）・反動形成（逆態度）", "text", 11, "center"],
        ["text", 130, 192, "抑圧・退行・代償（補償）", "muted", 11, "center"],

        // 右：マズロー5段階ピラミッド
        ["text", 358, 44, "マズローの欲求5段階説", "amber", 12, "center"],
        ["rect", 306, 56, 104, 24, "amber", "amber-fill"],
        ["text", 358, 68, "⑤ 自己実現(成長)", "amber", 11, "center"],
        ["rect", 292, 84, 132, 24, "green", "green-fill"],
        ["text", 358, 96, "④ 承認（尊厳）の欲求", "green", 11, "center"],
        ["rect", 278, 112, 160, 24, "teal", "teal-fill"],
        ["text", 358, 124, "③ 所属と愛の欲求", "teal", 11, "center"],
        ["rect", 264, 140, 188, 24, "sky", "sky-fill"],
        ["text", 358, 152, "② 安全の欲求", "sky", 11, "center"],
        ["rect", 250, 168, 216, 24, "blue", "blue-fill"],
        ["text", 358, 180, "① 生理的欲求（①〜④欠乏欲求）", "text", 11, "center"]
      ]
    },

    // 29. 古代ギリシア哲学
    "civ-eth-greek-philosophy": {
      caption: "ソクラテスの無知の知から、プラトンのイデア論、アリストテレスの中庸、そしてヘレニズムの2学派へ展開した。",
      shapes: [
        ["text", 240, 18, "古代ギリシア哲学の展開（ソクラテス〜ヘレニズム）", "sky", 13, "center"],
        // 上段：3大哲学者
        ["rect", 16, 36, 136, 90, "amber", "amber-fill"],
        ["text", 84, 52, "ソクラテス", "amber", 12, "center"],
        ["line", 28, 64, 140, 64, "amber"],
        ["text", 84, 78, "無知の知・問答法", "text", 11, "center"],
        ["text", 84, 96, "知徳合一・魂の配慮", "text", 11, "center"],
        ["text", 84, 114, "(ソフィスト批判)", "muted", 11, "center"],

        ["arrow", 154, 81, 168, 81, "muted"],
        ["rect", 170, 36, 138, 90, "blue", "blue-fill"],
        ["text", 239, 52, "プラトン（理想）", "blue", 12, "center"],
        ["line", 182, 64, 296, 64, "blue"],
        ["text", 239, 78, "イデア論・エロース", "text", 11, "center"],
        ["text", 239, 96, "四元徳・哲人政治", "text", 11, "center"],
        ["text", 239, 114, "洞窟の比喩", "muted", 11, "center"],

        ["arrow", 310, 81, 324, 81, "muted"],
        ["rect", 326, 36, 138, 90, "green", "green-fill"],
        ["text", 395, 52, "アリストテレス(現実)", "green", 12, "center"],
        ["line", 338, 64, 452, 64, "green"],
        ["text", 395, 78, "形相と質料・観想", "text", 11, "center"],
        ["text", 395, 96, "中庸（習性的徳）", "text", 11, "center"],
        ["text", 395, 114, "ポリス的動物・友愛", "muted", 11, "center"],

        // 下段：ヘレニズム2学派
        ["rect", 16, 140, 216, 64, "teal", "teal-fill"],
        ["text", 124, 156, "ストア派（ゼノン）", "teal", 12, "center"],
        ["text", 124, 174, "禁欲・不動心『アパテイア』", "text", 11, "center"],
        ["text", 124, 192, "世界市民主義（コスモポリタニズム）", "amber", 11, "center"],

        ["rect", 248, 140, 216, 64, "purple", "purple-fill"],
        ["text", 356, 156, "エピクロス派（エピクロス）", "purple", 12, "center"],
        ["text", 356, 174, "心の平安『アタラクシア』", "text", 11, "center"],
        ["text", 356, 192, "政治を避ける『隠れて生きよ』", "amber", 11, "center"]
      ]
    },

    // 30. 仏教・キリスト教・イスラームの根本思想と人間観
    "civ-eth-world-religions": {
      caption: "仏教（縁起・慈悲）、キリスト教（アガペー）、イスラーム（アッラーへの帰依・六信五行）の根本構造比較。",
      shapes: [
        ["text", 240, 18, "三大世界宗教の根本思想と救済観の比較", "sky", 13, "center"],
        // 仏教
        ["rect", 16, 36, 144, 168, "amber", "amber-fill"],
        ["text", 88, 52, "仏教（釈迦）", "amber", 12, "center"],
        ["line", 26, 64, 150, 64, "amber"],
        ["text", 88, 82, "縁起・中道", "text", 11, "center"],
        ["text", 88, 100, "三法印(無常・無我)", "text", 11, "center"],
        ["text", 88, 118, "四諦・八正道", "text", 11, "center"],
        ["text", 88, 138, "上座部（自利）vs", "muted", 11, "center"],
        ["text", 88, 154, "大乗（菩薩・空）", "green", 11, "center"],
        ["text", 88, 174, "龍樹・慈悲の精神", "text", 11, "center"],
        ["text", 88, 192, "執着からの解脱", "amber", 11, "center"],

        // キリスト教
        ["rect", 168, 36, 144, 168, "blue", "blue-fill"],
        ["text", 240, 52, "キリスト教（イエス）", "blue", 12, "center"],
        ["line", 178, 64, 302, 64, "blue"],
        ["text", 240, 82, "唯一神ヤハウェ", "text", 11, "center"],
        ["text", 240, 100, "原罪と悔い改め", "text", 11, "center"],
        ["text", 240, 118, "アガペー(無償の愛)", "rose", 11, "center"],
        ["text", 240, 138, "隣人愛・敵を愛せ", "text", 11, "center"],
        ["text", 240, 156, "律法主義の批判", "muted", 11, "center"],
        ["text", 240, 174, "パウロ：信仰義認", "sky", 11, "center"],
        ["text", 240, 192, "神の愛による救済", "blue", 11, "center"],

        // イスラーム
        ["rect", 320, 36, 144, 168, "teal", "teal-fill"],
        ["text", 392, 52, "イスラーム(ムハンマド)", "teal", 12, "center"],
        ["line", 330, 64, 454, 64, "teal"],
        ["text", 392, 82, "唯一神アッラー", "text", 11, "center"],
        ["text", 392, 100, "聖典『クルアーン』", "text", 11, "center"],
        ["text", 392, 118, "偶像崇拝の禁止", "rose", 11, "center"],
        ["text", 392, 138, "六信・五行", "green", 11, "center"],
        ["text", 392, 156, "(喜捨・断食・巡礼)", "muted", 11, "center"],
        ["text", 392, 174, "ウンマ・シャリーア", "text", 11, "center"],
        ["text", 392, 192, "神の前の絶対平等", "teal", 11, "center"]
      ]
    },

    // 31. 中国の諸子百家と朱子学・陽明学
    "civ-eth-chinese-thought": {
      caption: "儒家（仁・礼・性善/性悪）・道家（無為自然）・墨家・法家の対比と、宋明の朱子学 vs 陽明学。",
      shapes: [
        ["text", 240, 18, "中国の諸子百家と朱子学・陽明学の対比", "sky", 13, "center"],
        // 上段：諸子百家4派
        ["rect", 16, 36, 112, 84, "amber", "amber-fill"],
        ["text", 72, 52, "儒家（孔子）", "amber", 11, "center"],
        ["text", 72, 68, "仁・礼・徳治", "text", 11, "center"],
        ["text", 72, 84, "孟子：性善説", "green", 11, "center"],
        ["text", 72, 100, "荀子：性悪説", "rose", 11, "center"],

        ["rect", 134, 36, 108, 84, "teal", "teal-fill"],
        ["text", 188, 52, "道家（老荘）", "teal", 11, "center"],
        ["text", 188, 68, "老子：道(タオ)", "text", 11, "center"],
        ["text", 188, 84, "無為自然・柔弱", "text", 11, "center"],
        ["text", 188, 100, "荘子：万物斉同", "muted", 11, "center"],

        ["rect", 248, 36, 104, 84, "blue", "blue-fill"],
        ["text", 300, 52, "墨家（墨子）", "blue", 11, "center"],
        ["text", 300, 72, "兼愛・交利", "text", 11, "center"],
        ["text", 300, 90, "(無差別の愛)", "muted", 11, "center"],
        ["text", 300, 106, "非攻（反戦）", "green", 11, "center"],

        ["rect", 358, 36, 106, 84, "rose", "rose-fill"],
        ["text", 411, 52, "法家（韓非子）", "rose", 11, "center"],
        ["text", 411, 72, "法治主義", "text", 11, "center"],
        ["text", 411, 90, "信賞必罰", "text", 11, "center"],
        ["text", 411, 106, "秦の統一思想", "muted", 11, "center"],

        // 下段：朱子学 vs 陽明学
        ["rect", 16, 134, 216, 70, "purple", "purple-fill"],
        ["text", 124, 150, "朱子学（朱熹・南宋）", "purple", 12, "center"],
        ["text", 124, 168, "理気二元論・『性即理』", "text", 11, "center"],
        ["text", 124, 186, "格物致知・先知後行・大義名分", "amber", 11, "center"],

        ["text", 240, 170, "vs", "muted", 12, "center"],

        ["rect", 248, 134, 216, 70, "green", "green-fill"],
        ["text", 356, 150, "陽明学（王陽明・明）", "green", 12, "center"],
        ["text", 356, 168, "『心即理』・致良知", "text", 11, "center"],
        ["text", 356, 186, "『知行合一』（実践・行動重視）", "amber", 11, "center"]
      ]
    },

    // 32. 近代認識論と社会契約説
    "civ-eth-modern-contract": {
      caption: "経験論（帰納法）と合理論（演繹法）の対比、およびホッブズ・ロック・ルソーの社会契約説3類型。",
      shapes: [
        ["text", 240, 18, "近代認識論（経験論 vs 合理論）と社会契約説", "sky", 13, "center"],
        // 上段：経験論 vs 合理論
        ["rect", 18, 34, 214, 58, "green", "green-fill"],
        ["text", 125, 49, "イギリス経験論（帰納法）", "green", 11, "center"],
        ["text", 125, 65, "ベーコン(4つのイドラ)・ロック(白紙)", "text", 11, "center"],
        ["text", 125, 81, "ヒューム（懐疑論）", "muted", 11, "center"],

        ["rect", 248, 34, 214, 58, "blue", "blue-fill"],
        ["text", 355, 49, "大陸合理論（演繹法）", "blue", 11, "center"],
        ["text", 355, 65, "デカルト(方法的懐疑・我思うゆえに)", "text", 11, "center"],
        ["text", 355, 81, "スピノザ(汎神論)・パスカル(考える葦)", "muted", 11, "center"],

        // 下段：社会契約説3人比較
        ["rect", 18, 104, 142, 100, "rose", "rose-fill"],
        ["text", 89, 120, "ホッブズ", "rose", 12, "center"],
        ["text", 89, 136, "『リヴァイアサン』", "muted", 11, "center"],
        ["text", 89, 154, "万人の万人への闘争", "text", 11, "center"],
        ["text", 89, 172, "自然権を全部譲渡", "text", 11, "center"],
        ["text", 89, 190, "絶対主権・抵抗権×", "amber", 11, "center"],

        ["rect", 169, 104, 142, 100, "teal", "teal-fill"],
        ["text", 240, 120, "ロック", "teal", 12, "center"],
        ["text", 240, 136, "『統治二論』", "muted", 11, "center"],
        ["text", 240, 154, "概ね平和・労働所有", "text", 11, "center"],
        ["text", 240, 172, "政府へ信託・二権分立", "text", 11, "center"],
        ["text", 240, 190, "間接民主・抵抗権○", "green", 11, "center"],

        ["rect", 320, 104, 142, 100, "purple", "purple-fill"],
        ["text", 391, 120, "ルソー", "purple", 12, "center"],
        ["text", 391, 136, "『社会契約論』", "muted", 11, "center"],
        ["text", 391, 154, "私有財産で不平等", "text", 11, "center"],
        ["text", 391, 172, "共同体へ譲渡・一般意思", "text", 11, "center"],
        ["text", 391, 190, "人民主権・直接民主", "amber", 11, "center"]
      ]
    },

    // 33. カントの義務論・ヘーゲルの弁証法と功利主義
    "civ-eth-kant-hegel-util": {
      caption: "カントの自律的義務論、ヘーゲルの弁証法（アウフヘーベン）と人倫、およびベンサム・ミルの功利主義の対比。",
      shapes: [
        ["text", 240, 18, "カント義務論・ヘーゲル弁証法と功利主義", "sky", 13, "center"],
        // 左：カント
        ["rect", 16, 36, 144, 168, "blue", "blue-fill"],
        ["text", 88, 52, "カント（義務論）", "blue", 12, "center"],
        ["line", 26, 64, 150, 64, "blue"],
        ["text", 88, 82, "コペルニクス的転回", "text", 11, "center"],
        ["text", 88, 100, "善意志・自律", "green", 11, "center"],
        ["text", 88, 118, "定言命法（無条件）", "amber", 11, "center"],
        ["text", 88, 136, "vs 仮言命法(条件付)", "muted", 11, "center"],
        ["text", 88, 156, "人格の尊厳", "text", 11, "center"],
        ["text", 88, 174, "（手段でなく目的）", "muted", 11, "center"],
        ["text", 88, 192, "『永遠平和のために』", "sky", 11, "center"],

        // 中央：ヘーゲル弁証法
        ["rect", 168, 36, 144, 168, "purple", "purple-fill"],
        ["text", 240, 52, "ヘーゲル（弁証法）", "purple", 12, "center"],
        ["line", 178, 64, 302, 64, "purple"],
        ["rect", 182, 72, 46, 24, "sky", "sky-fill"],
        ["text", 205, 84, "正", "sky", 11, "center"],
        ["text", 240, 84, "⇔", "rose", 12, "center"],
        ["rect", 252, 72, 46, 24, "rose", "rose-fill"],
        ["text", 275, 84, "反", "rose", 11, "center"],
        ["arrow", 240, 98, 240, 116, "amber"],
        ["rect", 180, 118, 120, 26, "amber", "amber-fill"],
        ["text", 240, 131, "合(アウフヘーベン)", "amber", 11, "center"],
        ["text", 240, 160, "人倫の3段階", "teal", 11, "center"],
        ["text", 240, 176, "家族 → 市民社会", "text", 11, "center"],
        ["text", 240, 192, "→ 国家（最高人倫）", "green", 11, "center"],

        // 右：功利主義
        ["rect", 320, 36, 144, 168, "orange", "orange-fill"],
        ["text", 392, 52, "功利主義（結果重視）", "orange", 12, "center"],
        ["line", 330, 64, 454, 64, "orange"],
        ["text", 392, 82, "ベンサム（量的）", "amber", 11, "center"],
        ["text", 392, 100, "最大多数の最大幸福", "text", 11, "center"],
        ["text", 392, 118, "快楽の量的計算", "muted", 11, "center"],
        ["line", 332, 132, 452, 132, "muted"],
        ["text", 392, 148, "J.S.ミル（質的）", "green", 11, "center"],
        ["text", 392, 166, "不満足なソクラテス", "text", 11, "center"],
        ["text", 392, 186, "『自由論』他者危害原則", "teal", 11, "center"]
      ]
    },

    // 34. 実存主義・プラグマティズムと現代正義論
    "civ-eth-existential-justice": {
      caption: "主体的な生を問う実存主義、実践重視のプラグマティズム、およびロールズを起点とする現代正義論の対立構図。",
      shapes: [
        ["text", 240, 18, "実存主義・プラグマティズムと現代正義論の論争", "sky", 13, "center"],
        // 左：実存主義＋プラグマティズム
        ["rect", 16, 36, 218, 114, "purple", "purple-fill"],
        ["text", 125, 52, "実存主義（かけがえのない『私』）", "purple", 11, "center"],
        ["line", 28, 63, 222, 63, "purple"],
        ["text", 24, 78, "・キルケゴール:単独者・絶望・3段階", "text", 11, "left"],
        ["text", 24, 95, "・ニーチェ:神は死んだ・永劫回帰", "text", 11, "left"],
        ["text", 24, 112, "・ヤスパース(限界)・ハイデガー(死)", "text", 11, "left"],
        ["text", 24, 129, "・サルトル:実存は本質に先立つ", "amber", 11, "left"],

        ["rect", 16, 158, 218, 46, "teal", "teal-fill"],
        ["text", 125, 173, "プラグマティズム（パース・ジェームズ）", "teal", 11, "center"],
        ["text", 125, 191, "デューイ：道具主義・創造的知性", "text", 11, "center"],

        // 右：現代正義論4者
        ["rect", 246, 36, 218, 168, "blue", "blue-fill"],
        ["text", 355, 52, "現代正義論の4つの立場", "blue", 12, "center"],
        ["line", 258, 63, 452, 63, "blue"],
        ["rect", 254, 70, 202, 34, "green", "green-fill"],
        ["text", 355, 83, "ロールズ（リベラリズム）", "green", 11, "center"],
        ["text", 355, 97, "無知のヴェール・格差原理(福祉)", "text", 11, "center"],
        ["rect", 254, 108, 202, 28, "rose", "rose-fill"],
        ["text", 355, 122, "ノージック:最小国家(自由至上)", "rose", 11, "center"],
        ["rect", 254, 140, 202, 28, "amber", "amber-fill"],
        ["text", 355, 154, "サンデル:共同体主義(共通善)", "amber", 11, "center"],
        ["rect", 254, 172, 202, 26, "sky", "sky-fill"],
        ["text", 355, 185, "セン：潜在能力（ケイパビリティ）", "sky", 11, "center"]
      ]
    },

    // 35. 日本の思想史
    "civ-eth-japanese-thought": {
      caption: "古神道・鎌倉仏教・江戸の儒学と国学・近代思想家へと重層的に展開した日本思想史の見取り図。",
      shapes: [
        ["text", 240, 18, "日本の思想史（古代〜鎌倉〜江戸〜近代の重層構造）", "sky", 13, "center"],
        // 4時代カード
        ["rect", 16, 38, 104, 164, "teal", "teal-fill"],
        ["text", 68, 54, "古代・基層", "teal", 12, "center"],
        ["line", 26, 66, 110, 66, "teal"],
        ["text", 68, 84, "古神道", "text", 11, "center"],
        ["text", 68, 102, "清明心", "amber", 11, "center"],
        ["text", 68, 120, "ハレとケ", "muted", 11, "center"],
        ["text", 68, 142, "聖徳太子(和)", "text", 11, "center"],
        ["text", 68, 162, "最澄・空海", "text", 11, "center"],
        ["text", 68, 184, "自然との共生", "green", 11, "center"],

        ["arrow", 122, 120, 130, 120, "muted"],
        ["rect", 132, 38, 104, 164, "amber", "amber-fill"],
        ["text", 184, 54, "鎌倉新仏教", "amber", 12, "center"],
        ["line", 142, 66, 226, 66, "amber"],
        ["text", 184, 84, "法然(専修念仏)", "text", 11, "center"],
        ["text", 184, 104, "親鸞(悪人正機)", "rose", 11, "center"],
        ["text", 184, 122, "絶対他力・歎異抄", "muted", 11, "center"],
        ["text", 184, 144, "道元(只管打坐)", "green", 11, "center"],
        ["text", 184, 164, "栄西・日蓮", "text", 11, "center"],
        ["text", 184, 184, "民衆救済へ", "amber", 11, "center"],

        ["arrow", 238, 120, 246, 120, "muted"],
        ["rect", 248, 38, 104, 164, "purple", "purple-fill"],
        ["text", 300, 54, "江戸の思想", "purple", 12, "center"],
        ["line", 258, 66, 342, 66, "purple"],
        ["text", 300, 84, "朱子学(林羅山)", "text", 11, "center"],
        ["text", 300, 102, "陽明学(中江藤樹)", "text", 11, "center"],
        ["text", 300, 120, "古学(仁斎・徂徠)", "sky", 11, "center"],
        ["text", 300, 142, "国学(本居宣長)", "rose", 11, "center"],
        ["text", 300, 160, "もののあはれ", "amber", 11, "center"],
        ["text", 300, 182, "石田梅岩・昌益", "muted", 11, "center"],

        ["arrow", 354, 120, 362, 120, "muted"],
        ["rect", 364, 38, 102, 164, "blue", "blue-fill"],
        ["text", 415, 54, "近代思想家", "blue", 12, "center"],
        ["line", 374, 66, 456, 66, "blue"],
        ["text", 415, 84, "福沢(独立自尊)", "text", 11, "center"],
        ["text", 415, 102, "中江兆民(民権)", "text", 11, "center"],
        ["text", 415, 120, "内村(二つのJ)", "text", 11, "center"],
        ["text", 415, 140, "漱石(自己本位)", "amber", 11, "center"],
        ["text", 415, 160, "西田(純粋経験)", "green", 11, "center"],
        ["text", 415, 180, "和辻(風土・間柄)", "sky", 11, "center"]
      ]
    },

    // 36. 生命倫理・環境倫理・情報倫理と多文化共生
    "civ-eth-bio-env-info-ethics": {
      caption: "生命・環境・情報・多文化共生という現代の4大応用倫理フロンティアと中心キーワード。",
      shapes: [
        ["text", 240, 18, "現代の倫理課題（生命・環境・情報・多文化共生）", "sky", 13, "center"],
        // 左上：生命倫理
        ["rect", 18, 36, 214, 78, "rose", "rose-fill"],
        ["text", 125, 52, "① 生命倫理（バイオエシックス）", "rose", 12, "center"],
        ["line", 30, 64, 220, 64, "rose"],
        ["text", 125, 80, "父権主義→インフォームドコンセント", "text", 11, "center"],
        ["text", 125, 98, "QOL・尊厳死・脳死移植・ゲノム編集", "amber", 11, "center"],

        // 右上：環境倫理
        ["rect", 248, 36, 214, 78, "green", "green-fill"],
        ["text", 355, 52, "② 環境倫理（自然・未来への責任）", "green", 12, "center"],
        ["line", 260, 64, 450, 64, "green"],
        ["text", 355, 80, "ヨナス『世代間倫理』・宇宙船地球号", "text", 11, "center"],
        ["text", 355, 98, "ネス『ディープエコロジー』・持続可能", "teal", 11, "center"],

        // 左下：情報倫理
        ["rect", 18, 126, 214, 78, "blue", "blue-fill"],
        ["text", 125, 142, "③ 情報倫理・AI社会", "blue", 12, "center"],
        ["line", 30, 154, 220, 154, "blue"],
        ["text", 125, 170, "プライバシー・著作権・フェイク対策", "text", 11, "center"],
        ["text", 125, 188, "デジタルデバイド・AI説明責任と自律", "sky", 11, "center"],

        // 右下：多文化共生
        ["rect", 248, 126, 214, 78, "purple", "purple-fill"],
        ["text", 355, 142, "④ 多文化共生・異文化理解", "purple", 12, "center"],
        ["line", 260, 154, 450, 154, "purple"],
        ["text", 355, 170, "自文化中心主義・オリエンタリズム批判", "text", 11, "center"],
        ["text", 355, 188, "文化相対主義 × 普遍的人権(多文化)", "amber", 11, "center"]
      ]
    }
  });
}
