"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 単元1：現代社会と文化・日本国憲法と人権（4図） ====================

    // 1. 現代社会の特色（少子高齢化・情報化・グローバル化）と伝統文化
    "ms-civ-modern-society": {
      caption: "現代社会は『少子高齢化』『情報化』『グローバル化』の3つの変化が進み、伝統文化の継承と持続可能な社会づくりが求められている。",
      shapes: [
        ["text", 240, 18, "現代社会の3大変化と伝統文化の継承", "teal", 14, "center"],
        // 3つの変化カード
        ["rect", 14, 34, 142, 112, "blue", "blue-fill"],
        ["text", 85, 50, "① 少子高齢化", "blue", 13, "center"],
        ["line", 24, 62, 146, 62, "blue"],
        ["text", 85, 79, "出生率低下・長寿化", "text", 11, "center"],
        ["text", 85, 98, "生産年齢人口の減少", "amber", 11, "center"],
        ["text", 85, 117, "核家族化・単独世帯増", "text", 11, "center"],
        ["text", 85, 134, "社会保障負担の増大", "muted", 11, "center"],

        ["rect", 169, 34, 142, 112, "teal", "teal-fill"],
        ["text", 240, 50, "② 情報化（ICT）", "teal", 13, "center"],
        ["line", 179, 62, 301, 62, "teal"],
        ["text", 240, 79, "スマホ・SNS・AI普及", "text", 11, "center"],
        ["text", 240, 98, "情報リテラシーが必須", "amber", 11, "center"],
        ["text", 240, 117, "著作権・個人情報保護", "text", 11, "center"],
        ["text", 240, 134, "情報モラル・偽情報対策", "muted", 11, "center"],

        ["rect", 324, 34, 142, 112, "orange", "orange-fill"],
        ["text", 395, 50, "③ グローバル化", "orange", 13, "center"],
        ["line", 334, 62, 456, 62, "orange"],
        ["text", 395, 79, "ヒト・モノ・カネ移動", "text", 11, "center"],
        ["text", 395, 98, "多文化共生の推進", "amber", 11, "center"],
        ["text", 395, 117, "国際協調と異文化理解", "text", 11, "center"],
        ["text", 395, 134, "自国文化の再発見", "muted", 11, "center"],

        // 下向き矢印
        ["arrow", 85, 147, 85, 162, "amber"],
        ["arrow", 240, 147, 240, 162, "amber"],
        ["arrow", 395, 147, 395, 162, "amber"],

        // 下部統合ボックス
        ["rect", 18, 164, 444, 42, "amber", "amber-fill"],
        ["text", 240, 178, "伝統文化の継承 × 新しい文化の創造", "amber", 13, "center"],
        ["text", 240, 196, "『対立と合意』『効率と公正』の視点で持続可能な社会を築く", "text", 11, "center"]
      ]
    },

    // 2. 人間の尊重と日本国憲法の三大原則
    "ms-civ-constitution-principles": {
      caption: "日本国憲法は『国民主権・基本的人権の尊重・平和主義』の三大原則を掲げる最高法規であり、改正には厳格な手続き（第96条）が必要。",
      shapes: [
        ["text", 240, 16, "日本国憲法の三大原則と憲法改正（第96条）", "blue", 14, "center"],
        // 最高法規バー
        ["rect", 72, 29, 336, 24, "amber", "amber-fill"],
        ["text", 240, 41, "国の最高法規（1946年11月3日公布・1947年5月3日施行）", "amber", 11, "center"],
        // 三大原則
        ["rect", 14, 61, 142, 78, "blue", "blue-fill"],
        ["text", 85, 76, "① 国民主権", "blue", 13, "center"],
        ["text", 85, 96, "政治の決定権は国民", "text", 11, "center"],
        ["text", 85, 113, "天皇は国民統合の象徴", "text", 11, "center"],
        ["text", 85, 129, "国事行為は内閣の助言承認", "muted", 11, "center"],

        ["rect", 169, 61, 142, 78, "green", "green-fill"],
        ["text", 240, 76, "② 基本的人権の尊重", "green", 12, "center"],
        ["text", 240, 96, "個人の尊重（第13条）", "text", 11, "center"],
        ["text", 240, 113, "侵すことのできない", "text", 11, "center"],
        ["text", 240, 129, "永久の権利（第11条）", "muted", 11, "center"],

        ["rect", 324, 61, 142, 78, "teal", "teal-fill"],
        ["text", 395, 76, "③ 平和主義（第9条）", "teal", 12, "center"],
        ["text", 395, 96, "戦争の放棄・戦力不保持", "text", 11, "center"],
        ["text", 395, 113, "交戦権の否認", "text", 11, "center"],
        ["text", 395, 129, "非核三原則を国是", "muted", 11, "center"],

        // 下段：憲法改正手続き
        ["text", 240, 151, "【憲法改正の手続き（第96条）】", "purple", 12, "center"],
        ["rect", 14, 162, 180, 44, "purple", "purple-fill"],
        ["text", 104, 177, "① 国会の発議", "purple", 12, "center"],
        ["text", 104, 195, "各議院『総議員』の3分の2以上", "text", 11, "center"],

        ["arrow", 196, 184, 214, 184, "amber"],

        ["rect", 216, 162, 142, 44, "orange", "orange-fill"],
        ["text", 287, 177, "② 国民投票", "orange", 12, "center"],
        ["text", 287, 195, "有効投票の過半数賛成", "text", 11, "center"],

        ["arrow", 360, 184, 376, 184, "amber"],

        ["rect", 378, 162, 88, 44, "green", "green-fill"],
        ["text", 422, 177, "③ 成立", "green", 12, "center"],
        ["text", 422, 195, "天皇が公布", "text", 11, "center"]
      ]
    },

    // 3. 基本的人権（平等権・自由権・社会権）と公共の福祉
    "ms-civ-human-rights": {
      caption: "基本的人権は平等権・自由権（3分類）・社会権（4項目）から成り、人権どうしの衝突は『公共の福祉』によって調整される。",
      shapes: [
        ["text", 240, 18, "基本的人権の体系と『公共の福祉』", "green", 14, "center"],
        // 平等権
        ["rect", 14, 34, 122, 122, "sky", "sky-fill"],
        ["text", 75, 50, "平等権", "sky", 13, "center"],
        ["line", 24, 62, 126, 62, "sky"],
        ["text", 75, 79, "法の下の平等", "amber", 11, "center"],
        ["text", 75, 97, "（憲法第14条）", "muted", 11, "center"],
        ["text", 75, 118, "人種・性別・身分", "text", 11, "center"],
        ["text", 75, 136, "による差別禁止", "text", 11, "center"],

        // 自由権
        ["rect", 146, 34, 162, 122, "blue", "blue-fill"],
        ["text", 227, 50, "自由権（国家からの自由）", "blue", 12, "center"],
        ["line", 156, 62, 298, 62, "blue"],
        ["text", 227, 79, "① 精神の自由", "amber", 11, "center"],
        ["text", 227, 94, "思想・信教・表現・学問", "text", 11, "center"],
        ["text", 227, 112, "② 身体の自由", "amber", 11, "center"],
        ["text", 227, 127, "令状主義・黙秘権など", "text", 11, "center"],
        ["text", 227, 145, "③ 経済活動(職業選択・財産)", "text", 11, "center"],

        // 社会権
        ["rect", 318, 34, 148, 122, "green", "green-fill"],
        ["text", 392, 50, "社会権（国家による自由）", "green", 11, "center"],
        ["line", 328, 62, 456, 62, "green"],
        ["text", 392, 80, "① 生存権（第25条）", "amber", 11, "center"],
        ["text", 392, 97, "健康で文化的な最低生活", "muted", 11, "center"],
        ["text", 392, 116, "② 教育を受ける権利", "text", 11, "center"],
        ["text", 392, 132, "③ 勤労の権利", "text", 11, "center"],
        ["text", 392, 147, "④ 労働基本権（第28条）", "text", 11, "center"],

        // 下部：公共の福祉と三大義務
        ["rect", 14, 164, 452, 42, "amber", "amber-fill"],
        ["text", 240, 178, "調整原理：『公共の福祉』（人権どうしの衝突を調整・第12/13条）", "amber", 11, "center"],
        ["text", 240, 196, "国民の三大義務：勤労の義務 ／ 納税の義務 ／ 教育を受けさせる義務", "text", 11, "center"]
      ]
    },

    // 4. 新しい人権と参政権・請求権
    "ms-civ-new-rights": {
      caption: "社会変化から生まれた『新しい人権』は関連法と対応づけて整理し、人権を守るための『参政権』『請求権』とあわせて理解する。",
      shapes: [
        ["text", 240, 18, "新しい人権（第13条）と参政権・請求権", "purple", 14, "center"],
        // 左：新しい人権
        ["rect", 14, 34, 232, 172, "purple", "purple-fill"],
        ["text", 130, 50, "新しい人権（幸福追求権など）", "purple", 12, "center"],
        ["line", 24, 62, 236, 62, "purple"],

        ["rect", 22, 70, 216, 28, "blue", "blue-fill"],
        ["text", 130, 84, "プライバシー権 ↔ 個人情報保護法", "text", 11, "center"],

        ["rect", 22, 104, 216, 28, "teal", "teal-fill"],
        ["text", 130, 118, "知る権利 ↔ 情報公開法", "text", 11, "center"],

        ["rect", 22, 138, 216, 28, "green", "green-fill"],
        ["text", 130, 152, "環境権 ↔ 環境アセスメント", "text", 11, "center"],

        ["rect", 22, 172, 216, 28, "orange", "orange-fill"],
        ["text", 130, 186, "自己決定権 ↔ 医療の同意(IC)", "text", 11, "center"],

        // 右上：参政権
        ["rect", 258, 34, 208, 82, "blue", "blue-fill"],
        ["text", 362, 50, "参政権（政治に参加する権利）", "blue", 12, "center"],
        ["line", 268, 61, 456, 61, "blue"],
        ["text", 362, 76, "・選挙権（満18歳以上）", "amber", 11, "center"],
        ["text", 362, 92, "・被選挙権（衆25歳／参30歳〜）", "text", 11, "center"],
        ["text", 362, 107, "・国民審査・国民投票・請願権", "muted", 11, "center"],

        // 右下：請求権
        ["rect", 258, 124, 208, 82, "teal", "teal-fill"],
        ["text", 362, 140, "請求権（救済を求める権利）", "teal", 12, "center"],
        ["line", 268, 151, 456, 151, "teal"],
        ["text", 362, 166, "・裁判を受ける権利（第32条）", "text", 11, "center"],
        ["text", 362, 182, "・国家賠償請求権（第17条）", "amber", 11, "center"],
        ["text", 362, 197, "・刑事補償請求権（第40条・無罪）", "amber", 11, "center"]
      ]
    },

    // ==================== 単元2：民主政治と三権分立・選挙・地方自治（4図） ====================

    // 5. 国会のしくみ（二院制・衆議院の優越）と法律ができるまで
    "ms-civ-diet-lawmaking": {
      caption: "法律は法案提出→委員会→本会議を両院で経て成立する。任期が短く解散のある衆議院には4項目で『衆議院の優越』がある。",
      shapes: [
        ["text", 240, 17, "法律ができるまでと『衆議院の優越』4項目", "blue", 14, "center"],
        // 上段：立法フロー
        ["rect", 14, 32, 76, 42, "sky", "sky-fill"],
        ["text", 52, 47, "法案提出", "sky", 11, "center"],
        ["text", 52, 63, "内閣/議員", "muted", 11, "center"],
        ["arrow", 91, 53, 104, 53, "amber"],

        ["rect", 106, 32, 84, 42, "blue", "blue-fill"],
        ["text", 148, 47, "委員会審査", "blue", 11, "center"],
        ["text", 148, 63, "公聴会など", "muted", 11, "center"],
        ["arrow", 191, 53, 204, 53, "amber"],

        ["rect", 206, 32, 78, 42, "blue", "blue-fill"],
        ["text", 245, 47, "本会議", "blue", 11, "center"],
        ["text", 245, 63, "討論・採決", "muted", 11, "center"],
        ["arrow", 285, 53, 298, 53, "amber"],

        ["rect", 300, 32, 78, 42, "teal", "teal-fill"],
        ["text", 339, 47, "他院で審議", "teal", 11, "center"],
        ["text", 339, 63, "委員会→本会", "muted", 11, "center"],
        ["arrow", 379, 53, 392, 53, "amber"],

        ["rect", 394, 32, 72, 42, "green", "green-fill"],
        ["text", 430, 47, "成立・公布", "green", 11, "center"],
        ["text", 430, 63, "天皇が公布", "muted", 11, "center"],

        // 下段：衆議院の優越4項目
        ["rect", 14, 84, 452, 22, "amber", "amber-fill"],
        ["text", 240, 95, "衆議院の優越（衆465・4年・解散あり vs 参248・6年・解散なし）", "amber", 11, "center"],

        ["rect", 14, 112, 108, 94, "rose", "rose-fill"],
        ["text", 68, 128, "① 法律案", "rose", 12, "center"],
        ["text", 68, 148, "参議院が否決", "text", 11, "center"],
        ["text", 68, 165, "(または60日未議決)", "muted", 11, "center"],
        ["text", 68, 184, "衆・出席の2/3", "amber", 11, "center"],
        ["text", 68, 198, "以上で再可決", "amber", 11, "center"],

        ["rect", 129, 112, 108, 94, "green", "green-fill"],
        ["text", 183, 128, "② 予算の議決", "green", 12, "center"],
        ["text", 183, 148, "予算先議権あり", "amber", 11, "center"],
        ["text", 183, 166, "両院協議会で", "text", 11, "center"],
        ["text", 183, 182, "不一致／30日", "text", 11, "center"],
        ["text", 183, 197, "→衆議院が優先", "green", 11, "center"],

        ["rect", 244, 112, 108, 94, "teal", "teal-fill"],
        ["text", 298, 128, "③ 条約の承認", "teal", 12, "center"],
        ["text", 298, 148, "先議権はなし", "muted", 11, "center"],
        ["text", 298, 166, "両院協議会で", "text", 11, "center"],
        ["text", 298, 182, "不一致／30日", "text", 11, "center"],
        ["text", 298, 197, "→衆議院が優先", "teal", 11, "center"],

        ["rect", 359, 112, 107, 94, "sky", "sky-fill"],
        ["text", 412, 128, "④ 総理の指名", "sky", 12, "center"],
        ["text", 412, 148, "衆参で異なる時", "muted", 11, "center"],
        ["text", 412, 166, "両院協議会で", "text", 11, "center"],
        ["text", 412, 182, "不一致／10日", "text", 11, "center"],
        ["text", 412, 197, "→衆議院が優先", "sky", 11, "center"]
      ]
    },

    // 6. 内閣のしくみ（議院内閣制）と行政の役割・行政改革
    "ms-civ-cabinet-parliamentary": {
      caption: "議院内閣制では内閣が国会の信任で成立し連帯責任を負う。衆議院で不信任決議が可決されると10日以内に総辞職か解散を選ぶ。",
      shapes: [
        ["text", 240, 17, "議院内閣制のしくみと内閣不信任決議", "sky", 14, "center"],
        // 左：国会
        ["rect", 16, 34, 134, 86, "blue", "blue-fill"],
        ["text", 83, 50, "国会（衆議院）", "blue", 13, "center"],
        ["line", 26, 61, 140, 61, "blue"],
        ["text", 83, 77, "総理大臣を指名", "text", 11, "center"],
        ["text", 83, 94, "大臣過半数は議員", "text", 11, "center"],
        ["text", 83, 110, "不信任決議権(衆)", "amber", 11, "center"],

        // 右：内閣
        ["rect", 330, 34, 134, 86, "green", "green-fill"],
        ["text", 397, 50, "内閣（行政権）", "green", 13, "center"],
        ["line", 340, 61, 454, 61, "green"],
        ["text", 397, 77, "閣議（全会一致）", "text", 11, "center"],
        ["text", 397, 94, "予算案作成・条約締結", "text", 11, "center"],
        ["text", 397, 110, "政令制定・行政改革", "muted", 11, "center"],

        // 双方向矢印
        ["arrow", 152, 60, 326, 60, "blue"],
        ["text", 240, 48, "総理指名・信任 ／ 不信任決議", "blue", 11, "center"],
        ["arrow", 328, 96, 154, 96, "orange"],
        ["text", 240, 84, "連帯責任を負う", "green", 11, "center"],
        ["text", 240, 110, "衆議院の解散（対抗手段）", "orange", 11, "center"],

        // 下段：不信任決議後の分岐
        ["rect", 16, 142, 134, 54, "red", "red-fill"],
        ["text", 83, 160, "不信任決議が可決", "red", 12, "center"],
        ["text", 83, 180, "10日以内に選択", "amber", 11, "center"],

        ["arrow", 152, 160, 174, 148, "amber"],
        ["arrow", 152, 178, 174, 190, "orange"],

        ["rect", 176, 132, 288, 32, "amber", "amber-fill"],
        ["text", 320, 148, "A：内閣総辞職 → 新たな総理大臣を指名", "text", 11, "center"],

        ["rect", 176, 172, 288, 34, "orange", "orange-fill"],
        ["text", 320, 189, "B：衆議院解散→40日以内総選挙→30日以内特別国会", "text", 11, "center"]
      ]
    },

    // 7. 裁判所のしくみ（三審制・裁判員制度・違憲審査権）と三権分立
    "ms-civ-courts-separation": {
      caption: "立法（国会）・行政（内閣）・司法（裁判所）の三権が互いに抑制と均衡を保ち、最高裁判所は『憲法の番人』として違憲審査権をもつ。",
      shapes: [
        ["text", 240, 15, "三権分立（抑制と均衡）の相互チェック", "amber", 14, "center"],
        // 上：国会
        ["rect", 176, 28, 128, 36, "blue", "blue-fill"],
        ["text", 240, 46, "国会（立法権）", "blue", 13, "center"],
        ["text", 386, 40, "← 国民が選挙で選出", "amber", 11, "center"],

        // 左下：内閣
        ["rect", 16, 126, 118, 40, "green", "green-fill"],
        ["text", 75, 140, "内閣（行政権）", "green", 12, "center"],
        ["text", 75, 156, "法律の執行・行政", "muted", 11, "center"],

        // 右下：裁判所
        ["rect", 346, 126, 118, 40, "purple", "purple-fill"],
        ["text", 405, 140, "裁判所（司法権）", "purple", 12, "center"],
        ["text", 405, 156, "三審制・裁判員制度", "muted", 11, "center"],

        // 国会 ⇄ 内閣
        ["arrow", 174, 52, 84, 123, "blue"],
        ["text", 76, 78, "総理指名・不信任", "blue", 11, "center"],
        ["arrow", 114, 124, 198, 66, "green"],
        ["text", 174, 102, "衆議院解散", "green", 11, "center"],

        // 国会 ⇄ 裁判所
        ["arrow", 306, 52, 396, 123, "blue"],
        ["text", 406, 78, "弾劾裁判所", "blue", 11, "center"],
        ["arrow", 366, 124, 282, 66, "purple"],
        ["text", 308, 102, "違憲審査権", "purple", 11, "center"],

        // 内閣 ⇄ 裁判所
        ["arrow", 136, 138, 344, 138, "green"],
        ["text", 240, 128, "最高裁長官指名・裁判官任命", "green", 11, "center"],
        ["arrow", 344, 154, 136, 154, "purple"],
        ["text", 240, 165, "行政処分の違憲審査", "purple", 11, "center"],

        // 最下段：国民
        ["rect", 176, 178, 128, 30, "amber", "amber-fill"],
        ["text", 240, 193, "国 民（主権者）", "amber", 13, "center"],
        ["arrow", 174, 193, 86, 169, "amber"],
        ["text", 104, 194, "世論で監視", "amber", 11, "center"],
        ["arrow", 306, 193, 394, 169, "amber"],
        ["text", 386, 194, "最高裁国民審査", "amber", 11, "center"]
      ]
    },

    // 8. 選挙の4原則・小選挙区比例代表並立制と地方自治（直接請求権）
    "ms-civ-election-local": {
      caption: "地方自治は首長と地方議会を住民が別々に選ぶ二元代表制をとり、一定数の署名で政治に直接働きかける『直接請求権』が認められている。",
      shapes: [
        ["text", 240, 17, "地方自治の二元代表制と『直接請求権』", "teal", 14, "center"],
        // 左側：二元代表制と選挙
        ["rect", 14, 34, 168, 38, "amber", "amber-fill"],
        ["text", 98, 47, "住民（有権者）", "amber", 12, "center"],
        ["text", 98, 63, "選挙の4原則で直接選出", "text", 11, "center"],

        ["arrow", 56, 73, 56, 98, "green"],
        ["arrow", 140, 73, 140, 98, "blue"],

        ["rect", 14, 100, 80, 48, "green", "green-fill"],
        ["text", 54, 116, "首長", "green", 12, "center"],
        ["text", 54, 134, "知事・市町村長", "text", 11, "center"],

        ["rect", 102, 100, 80, 48, "blue", "blue-fill"],
        ["text", 142, 116, "地方議会", "blue", 12, "center"],
        ["text", 142, 134, "条例・予算議決", "text", 11, "center"],

        ["line", 94, 124, 102, 124, "amber"],

        ["rect", 14, 158, 168, 48, "sky", "sky-fill"],
        ["text", 98, 173, "国政選挙（衆議院）", "sky", 11, "center"],
        ["text", 98, 191, "小選挙区比例代表並立制", "text", 11, "center"],

        // 右側：直接請求権（1/50 と 1/3）
        ["rect", 194, 34, 272, 74, "blue", "blue-fill"],
        ["text", 330, 50, "直接請求権①：有権者の『50分の1』以上", "blue", 12, "center"],
        ["line", 204, 61, 456, 61, "blue"],
        ["text", 330, 77, "・条例の制定・改廃 → 請求先：首長", "text", 11, "center"],
        ["text", 330, 95, "・事務の監査請求 → 請求先：監査委員", "text", 11, "center"],

        ["rect", 194, 116, 272, 90, "rose", "rose-fill"],
        ["text", 330, 132, "直接請求権②：有権者の『3分の1』以上", "rose", 12, "center"],
        ["line", 204, 143, 456, 143, "rose"],
        ["text", 330, 159, "・議会解散 ／ 議員・首長の解職(リコール)", "text", 11, "center"],
        ["text", 330, 175, "　→ 請求先：選挙管理委員会（住民投票）", "amber", 11, "center"],
        ["text", 330, 194, "・主要公務員の解職 → 請求先：首長(議会)", "text", 11, "center"]
      ]
    },

    // ==================== 単元3：消費生活・市場経済・金融と財政（3図） ====================

    // 9. 消費生活と契約・消費者保護・流通と企業（株式会社）
    "ms-civ-consumer-enterprise": {
      caption: "消費者を守るクーリング・オフやPL法などの制度と、株主総会を最高意思決定機関とする株式会社のしくみを対比して理解する。",
      shapes: [
        ["text", 240, 17, "消費者保護のしくみと『株式会社』の構造", "orange", 14, "center"],
        // 左：消費者保護
        ["rect", 14, 34, 218, 24, "orange", "orange-fill"],
        ["text", 123, 46, "消費者を守る法律・制度", "orange", 12, "center"],

        ["rect", 14, 64, 218, 48, "amber", "amber-fill"],
        ["text", 123, 78, "クーリング・オフ制度", "amber", 12, "center"],
        ["text", 123, 94, "訪問8日・マルチ20日で無条件解除", "text", 11, "center"],
        ["text", 123, 106, "※通信販売は原則対象外", "rose", 11, "center"],

        ["rect", 14, 118, 218, 40, "teal", "teal-fill"],
        ["text", 123, 131, "製造物責任法（PL法）", "teal", 12, "center"],
        ["text", 123, 147, "過失証明なしで欠陥被害を賠償請求", "text", 11, "center"],

        ["rect", 14, 164, 218, 42, "rose", "rose-fill"],
        ["text", 123, 178, "成年年齢18歳・消費者契約法", "rose", 11, "center"],
        ["text", 123, 194, "18歳から親の同意なしで契約可", "text", 11, "center"],

        // 右：株式会社
        ["rect", 248, 34, 218, 24, "blue", "blue-fill"],
        ["text", 357, 46, "株式会社のしくみ（有限責任）", "blue", 12, "center"],

        ["rect", 274, 66, 166, 38, "green", "green-fill"],
        ["text", 357, 79, "株主総会（最高意思決定）", "green", 12, "center"],
        ["text", 357, 95, "株式発行で資金調達・1株1票", "text", 11, "center"],

        ["arrow", 316, 105, 300, 124, "sky"],
        ["arrow", 398, 105, 414, 124, "purple"],
        ["text", 357, 116, "選任", "muted", 11, "center"],

        ["rect", 248, 126, 102, 42, "sky", "sky-fill"],
        ["text", 299, 141, "取締役会", "sky", 12, "center"],
        ["text", 299, 157, "経営方針を決定", "text", 11, "center"],

        ["rect", 364, 126, 102, 42, "purple", "purple-fill"],
        ["text", 415, 141, "監査役", "purple", 12, "center"],
        ["text", 415, 157, "経営を監視", "text", 11, "center"],

        ["arrow", 362, 147, 352, 147, "purple"],

        ["rect", 248, 176, 218, 30, "amber", "amber-fill"],
        ["text", 357, 191, "利潤追求 ＋ 企業の社会的責任(CSR)", "amber", 11, "center"]
      ]
    },

    // 10. 市場経済のしくみ（需要と供給・均衡価格）と独占禁止法
    "ms-civ-market-price": {
      caption: "市場価格は需要曲線（右下がり）と供給曲線（右上がり）の交点『均衡価格』で決まり、独占・寡占による不公正取引は独占禁止法が規制する。",
      shapes: [
        ["text", 240, 17, "需要曲線・供給曲線と均衡価格・独占禁止法", "green", 14, "center"],
        // 左：需要・供給グラフ
        ["arrow", 64, 184, 64, 38, "muted"],
        ["arrow", 64, 184, 240, 184, "muted"],
        ["text", 44, 44, "価格", "text", 11, "center"],
        ["text", 232, 198, "数量", "text", 11, "center"],

        // 需要曲線 D（右下がり）
        ["line", 82, 60, 222, 168, "blue"],
        ["text", 220, 156, "需要(D)", "blue", 11, "center"],
        // 供給曲線 S（右上がり）
        ["line", 82, 168, 222, 60, "orange"],
        ["text", 220, 52, "供給(S)", "orange", 11, "center"],

        // 均衡点の補助線とマーカー
        ["dash", 64, 114, 152, 114, "amber"],
        ["dash", 152, 114, 152, 184, "amber"],
        ["circle", 152, 114, 5, "amber", "amber"],
        ["text", 36, 114, "均衡価格", "amber", 11, "center"],
        ["text", 152, 198, "均衡取引量", "amber", 11, "center"],
        ["text", 152, 74, "超過供給→値下がり", "muted", 11, "center"],
        ["text", 152, 156, "超過需要→値上がり", "muted", 11, "center"],

        // 右：曲線シフトと独占禁止法
        ["rect", 254, 36, 212, 48, "blue", "blue-fill"],
        ["text", 360, 51, "需要増（ブーム等）→ Dが右移動", "blue", 11, "center"],
        ["text", 360, 70, "均衡価格：上昇 ／ 取引量：増加", "amber", 11, "center"],

        ["rect", 254, 92, 212, 48, "orange", "orange-fill"],
        ["text", 360, 107, "供給減（不作等）→ Sが左移動", "orange", 11, "center"],
        ["text", 360, 126, "均衡価格：上昇 ／ 取引量：減少", "amber", 11, "center"],

        ["rect", 254, 148, 212, 56, "rose", "rose-fill"],
        ["text", 360, 163, "独占・寡占と独占禁止法", "rose", 12, "center"],
        ["text", 360, 180, "カルテル(価格協定)・管理価格を禁止", "text", 11, "center"],
        ["text", 360, 195, "監視機関：公正取引委員会", "amber", 11, "center"]
      ]
    },

    // 11. 金融と日本銀行の役割・財政と租税（直接税・間接税・累進課税）
    "ms-civ-finance-fiscal": {
      caption: "日本銀行の公開市場操作と政府の財政政策で景気を安定させ、直接税の累進課税と間接税を組み合わせて国の財源を支えている。",
      shapes: [
        ["text", 240, 17, "金融政策・財政政策と租税のしくみ", "amber", 14, "center"],
        // 上段：不景気 vs 好景気
        ["rect", 14, 32, 220, 88, "blue", "blue-fill"],
        ["text", 124, 48, "不景気（市場にお金を流す）", "blue", 12, "center"],
        ["line", 24, 59, 224, 59, "blue"],
        ["text", 124, 75, "日銀：国債を買う（買いオペ）", "amber", 11, "center"],
        ["text", 124, 92, "政府：減税 ＋ 公共事業の拡大", "text", 11, "center"],
        ["text", 124, 109, "→ 金利低下・投資や消費を刺激", "muted", 11, "center"],

        ["rect", 246, 32, 220, 88, "red", "red-fill"],
        ["text", 356, 48, "好景気・過熱（お金を吸い上げる）", "red", 12, "center"],
        ["line", 256, 59, 456, 59, "red"],
        ["text", 356, 75, "日銀：国債を売る（売りオペ）", "amber", 11, "center"],
        ["text", 356, 92, "政府：増税 ＋ 公共事業の縮小", "text", 11, "center"],
        ["text", 356, 109, "→ 通貨量減・物価上昇を抑制", "muted", 11, "center"],

        // 下段：日銀3役割・直接税・間接税
        ["rect", 14, 128, 138, 78, "teal", "teal-fill"],
        ["text", 83, 144, "日本銀行の3役割", "teal", 12, "center"],
        ["text", 83, 163, "① 発券銀行", "text", 11, "center"],
        ["text", 83, 179, "② 銀行の銀行", "text", 11, "center"],
        ["text", 83, 195, "③ 政府の銀行", "text", 11, "center"],

        ["rect", 162, 128, 152, 78, "green", "green-fill"],
        ["text", 238, 144, "直接税（納税＝負担）", "green", 11, "center"],
        ["text", 238, 163, "所得税・法人税・住民税", "text", 11, "center"],
        ["text", 238, 180, "累進課税（高所得ほど", "amber", 11, "center"],
        ["text", 238, 195, "高税率）で格差是正", "amber", 11, "center"],

        ["rect", 324, 128, 142, 78, "orange", "orange-fill"],
        ["text", 395, 144, "間接税（納税≠負担）", "orange", 11, "center"],
        ["text", 395, 163, "消費税・酒税など", "text", 11, "center"],
        ["text", 395, 180, "税収が安定する一方", "muted", 11, "center"],
        ["text", 395, 195, "『逆進性』が課題", "rose", 11, "center"]
      ]
    },

    // ==================== 単元4：労働・社会保障と国際社会・SDGs（3図） ====================

    // 12. 労働者の権利（労働三権・労働基準法）と社会保障の4本柱
    "ms-civ-labor-welfare": {
      caption: "憲法第28条の労働三権は労働三法で具体化され、憲法第25条の生存権は社会保障の4本柱（社会保険・公的扶助・社会福祉・公衆衛生）で支えられる。",
      shapes: [
        ["text", 240, 17, "労働三権・労働三法と社会保障の4本柱", "green", 14, "center"],
        // 左：労働三権 → 労働三法
        ["rect", 14, 34, 206, 78, "blue", "blue-fill"],
        ["text", 117, 49, "労働三権（憲法第28条）", "blue", 12, "center"],
        ["line", 24, 60, 210, 60, "blue"],
        ["text", 117, 74, "① 団結権（労働組合をつくる）", "text", 11, "center"],
        ["text", 117, 90, "② 団体交渉権（対等に交渉）", "text", 11, "center"],
        ["text", 117, 104, "③ 団体行動権（争議権）", "text", 11, "center"],

        ["arrow", 117, 113, 117, 127, "amber"],

        ["rect", 14, 129, 206, 77, "sky", "sky-fill"],
        ["text", 117, 144, "労働三法（法律で保障）", "sky", 12, "center"],
        ["line", 24, 155, 210, 155, "sky"],
        ["text", 117, 169, "・労働基準法(1日8h/週40h)", "amber", 11, "center"],
        ["text", 117, 184, "・労働組合法(不当労働行為禁)", "text", 11, "center"],
        ["text", 117, 198, "・労働関係調整法(紛争解決)", "text", 11, "center"],

        // 右：社会保障の4本柱
        ["rect", 232, 34, 234, 24, "green", "green-fill"],
        ["text", 349, 46, "社会保障の4本柱（第25条・生存権）", "green", 12, "center"],

        ["rect", 232, 64, 113, 68, "teal", "teal-fill"],
        ["text", 288, 79, "① 社会保険", "teal", 12, "center"],
        ["text", 288, 97, "医療・年金・介護", "text", 11, "center"],
        ["text", 288, 113, "雇用・労災(保険料)", "muted", 11, "center"],

        ["rect", 353, 64, 113, 68, "orange", "orange-fill"],
        ["text", 409, 79, "② 公的扶助", "orange", 12, "center"],
        ["text", 409, 97, "生活保護制度", "amber", 11, "center"],
        ["text", 409, 113, "税金で最低生活", "muted", 11, "center"],

        ["rect", 232, 138, 113, 68, "purple", "purple-fill"],
        ["text", 288, 153, "③ 社会福祉", "purple", 12, "center"],
        ["text", 288, 171, "保育所・老人ホーム", "text", 11, "center"],
        ["text", 288, 187, "障害者支援など", "muted", 11, "center"],

        ["rect", 353, 138, 113, 68, "lime", "lime-fill"],
        ["text", 409, 153, "④ 公衆衛生", "lime", 12, "center"],
        ["text", 409, 171, "予防接種・感染症", "text", 11, "center"],
        ["text", 409, 187, "上下水道・ごみ処理", "muted", 11, "center"]
      ]
    },

    // 13. 国際社会と主権国家・国際連合（総会・安全保障理事会・拒否権）
    "ms-civ-intl-un": {
      caption: "主権国家の領域は領土・領海（12海里）・領空から成り、外側に200海里のEEZがある。国連は総会と常任理事国が拒否権をもつ安保理が中核。",
      shapes: [
        ["text", 240, 16, "海洋の区分（領海・EEZ）と国際連合のしくみ", "sky", 14, "center"],
        // 上段：海洋区分断面図
        ["text", 104, 37, "領空（領土・領海の上空）", "muted", 11, "center"],
        ["dash", 184, 32, 184, 62, "blue"],
        ["rect", 16, 48, 72, 50, "green", "green-fill"],
        ["text", 52, 73, "領土", "green", 13, "center"],

        ["rect", 88, 62, 96, 36, "blue", "blue-fill"],
        ["text", 136, 74, "領海(12海里)", "blue", 11, "center"],
        ["text", 136, 89, "主権が及ぶ", "text", 11, "center"],

        ["rect", 184, 62, 176, 36, "teal", "teal-fill"],
        ["text", 272, 74, "排他的経済水域 EEZ(200海里)", "teal", 11, "center"],
        ["text", 272, 89, "水産・海底資源を優先管理", "text", 11, "center"],

        ["rect", 360, 62, 104, 36, "dim", "transparent"],
        ["text", 412, 74, "公海", "muted", 12, "center"],
        ["text", 412, 89, "航行・漁業自由", "muted", 11, "center"],

        // 下段：国際連合（総会 vs 安全保障理事会）
        ["rect", 16, 110, 198, 96, "blue", "blue-fill"],
        ["text", 115, 126, "国連総会（全加盟国）", "blue", 12, "center"],
        ["line", 26, 138, 204, 138, "blue"],
        ["text", 115, 155, "・1国1票で平等に議論", "text", 11, "center"],
        ["text", 115, 173, "・重要事項は3分の2以上", "text", 11, "center"],
        ["text", 115, 191, "・決議は原則として勧告", "muted", 11, "center"],

        ["rect", 226, 110, 238, 96, "rose", "rose-fill"],
        ["text", 345, 126, "安全保障理事会（計15か国）", "rose", 12, "center"],
        ["line", 236, 138, 454, 138, "rose"],
        ["text", 345, 154, "常任5（米・英・仏・露・中）＋非常任10", "amber", 11, "center"],
        ["text", 345, 172, "経済制裁・軍事措置の決定権（PKO）", "text", 11, "center"],
        ["text", 345, 191, "常任1か国の反対で否決＝『拒否権』", "rose", 11, "center"]
      ]
    },

    // 14. 地球規模の課題（地球環境・南北問題・核兵器・SDGs）と国際協力
    "ms-civ-global-sdgs": {
      caption: "地球環境・南北問題・核兵器など国境を越える課題に対し、国際社会はSDGs（17の目標）を掲げ、政府のODAと市民のNGOが連携している。",
      shapes: [
        ["text", 240, 17, "地球規模の課題とSDGs・国際協力", "teal", 14, "center"],
        // 上段：3つの地球規模課題
        ["rect", 14, 34, 142, 86, "green", "green-fill"],
        ["text", 85, 49, "地球環境問題", "green", 12, "center"],
        ["line", 24, 60, 146, 60, "green"],
        ["text", 85, 75, "温暖化：パリ協定", "amber", 11, "center"],
        ["text", 85, 92, "絶滅種：ワシントン条約", "text", 11, "center"],
        ["text", 85, 108, "湿地：ラムサール条約", "text", 11, "center"],

        ["rect", 169, 34, 142, 86, "orange", "orange-fill"],
        ["text", 240, 49, "貧困と経済格差", "orange", 12, "center"],
        ["line", 179, 60, 301, 60, "orange"],
        ["text", 240, 75, "南北問題・南南問題", "amber", 11, "center"],
        ["text", 240, 92, "人口爆発・食料・難民", "text", 11, "center"],
        ["text", 240, 108, "フェアトレードで支援", "text", 11, "center"],

        ["rect", 324, 34, 142, 86, "red", "red-fill"],
        ["text", 395, 49, "平和と核軍縮", "red", 12, "center"],
        ["line", 334, 60, 456, 60, "red"],
        ["text", 395, 75, "地域紛争・テロ対策", "text", 11, "center"],
        ["text", 395, 92, "NPT（核兵器不拡散）", "text", 11, "center"],
        ["text", 395, 108, "核兵器禁止条約", "amber", 11, "center"],

        // 下向き矢印
        ["arrow", 85, 121, 85, 134, "amber"],
        ["arrow", 240, 121, 240, 134, "amber"],
        ["arrow", 395, 121, 395, 134, "amber"],

        // 下段：SDGs と ODA / NGO
        ["rect", 14, 136, 452, 70, "teal", "teal-fill"],
        ["text", 240, 151, "SDGs（持続可能な開発目標）：2030年まで17の目標『誰一人取り残さない』", "amber", 11, "center"],

        ["rect", 24, 164, 208, 34, "blue", "blue-fill"],
        ["text", 128, 175, "ODA（政府開発援助）", "blue", 11, "center"],
        ["text", 128, 190, "政府の資金・技術協力（JICA）", "text", 11, "center"],

        ["rect", 248, 164, 208, 34, "purple", "purple-fill"],
        ["text", 352, 175, "NGO（非政府組織）", "purple", 11, "center"],
        ["text", 352, 190, "市民による現地密着・迅速支援", "text", 11, "center"]
      ]
    }
  });
}
