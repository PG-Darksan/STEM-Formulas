"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 中学定番の小説・随筆（7図） ====================

    // 1. 少年の日の思い出
    "jp-work-shounen": {
      caption: "額縁構造の中で、情熱的な「僕」と冷徹な「エーミール」の対比が罪悪感と少年の日の終わりを際立たせる。",
      shapes: [
        ["rect", 16, 16, 448, 188, "dim", "transparent"],
        ["text", 240, 30, "額縁構造（現在の「私」と客の対話 → 過去の回想）", "muted", 12, "center"],
        ["rect", 28, 46, 152, 82, "rose", "rose-fill"],
        ["text", 104, 66, "僕（少年時代）", "rose", 14, "center"],
        ["text", 104, 88, "熱中・衝動的", "text", 12, "center"],
        ["text", 104, 108, "劣等感と罪悪感", "muted", 12, "center"],

        ["rect", 300, 46, 152, 82, "blue", "blue-fill"],
        ["text", 376, 66, "エーミール", "blue", 14, "center"],
        ["text", 376, 88, "几帳面・完璧", "text", 12, "center"],
        ["text", 376, 108, "冷ややかな軽蔑", "muted", 12, "center"],

        ["arrow", 184, 72, 294, 72, "amber"],
        ["text", 240, 60, "クジャクヤママユ盗難", "amber", 12, "center"],
        ["arrow", 294, 102, 184, 102, "purple"],
        ["text", 240, 116, "「つまり君はそんなやつ」", "purple", 12, "center"],

        ["rect", 48, 144, 384, 46, "teal", "teal-fill"],
        ["text", 240, 160, "結末：自分の標本をすべて押しつぶす", "teal", 13, "center"],
        ["text", 240, 178, "→ 取り返しのつかぬ罪への罰と「少年の日の終わり」", "text", 12, "center"]
      ]
    },

    // 2. 字のない葉書
    "jp-work-hagaki": {
      caption: "妹の葉書の「マル」の変化と、厳格だった父の涙が、戦時下の親子の深い愛情を映し出す。",
      shapes: [
        ["text", 240, 22, "疎開先の妹から届く「字のない葉書」の推移", "amber", 13, "center"],

        ["rect", 24, 42, 110, 74, "rose", "rose-fill"],
        ["circle", 79, 74, 24, "rose", "transparent"],
        ["text", 79, 108, "初期：大きなマル", "text", 12, "center"],

        ["arrow", 138, 79, 166, 79, "muted"],
        ["rect", 170, 42, 110, 74, "amber", "amber-fill"],
        ["circle", 225, 76, 11, "amber", "transparent"],
        ["text", 225, 108, "中期：小さく細い", "text", 12, "center"],

        ["arrow", 284, 79, 312, 79, "muted"],
        ["rect", 316, 42, 140, 74, "purple", "purple-fill"],
        ["text", 386, 72, "葉書が途絶える", "purple", 13, "center"],
        ["text", 386, 94, "衰弱・心細さの限界", "muted", 12, "center"],

        ["rect", 24, 134, 194, 62, "blue", "blue-fill"],
        ["text", 121, 155, "前半の父", "blue", 13, "center"],
        ["text", 121, 178, "厳格・威張る・口下手", "text", 12, "center"],

        ["arrow", 222, 165, 258, 165, "rose"],
        ["rect", 262, 134, 194, 62, "teal", "teal-fill"],
        ["text", 359, 155, "再会時の父", "teal", 13, "center"],
        ["text", 359, 178, "妹を洗いながら号泣（深い愛）", "text", 12, "center"]
      ]
    },

    // 3. 走れメロス
    "jp-work-melos": {
      caption: "3つの試練（濁流・山賊・心の弱さ）を乗り越えた帰還が、ディオニス王の人間不信を打ち破る。",
      shapes: [
        ["text", 240, 20, "メロスの帰路：3つの試練と信頼の回復", "rose", 13, "center"],

        ["rect", 20, 40, 102, 54, "amber", "amber-fill"],
        ["text", 71, 59, "① 濁流", "amber", 13, "center"],
        ["text", 71, 79, "自然の障害", "text", 12, "center"],

        ["arrow", 126, 67, 148, 67, "muted"],
        ["rect", 152, 40, 102, 54, "blue", "blue-fill"],
        ["text", 203, 59, "② 山賊", "blue", 13, "center"],
        ["text", 203, 79, "人為の障害", "text", 12, "center"],

        ["arrow", 258, 67, 280, 67, "muted"],
        ["rect", 284, 40, 176, 54, "purple", "purple-fill"],
        ["text", 372, 59, "③ 疲労と悪魔のささやき", "purple", 13, "center"],
        ["text", 372, 79, "最大の敵＝自分の弱さ", "text", 12, "center"],

        ["arrow", 372, 98, 372, 122, "teal"],
        ["text", 240, 114, "湧き水とフィロストラトスの叫びで再起 → 日没寸前に帰還", "teal", 12, "center"],

        ["rect", 20, 132, 206, 68, "rose", "rose-fill"],
        ["text", 123, 152, "メロス ⇄ セリヌンティウス", "rose", 13, "center"],
        ["text", 123, 172, "弱さを告白し殴り合って和解", "text", 12, "center"],
        ["text", 123, 189, "→ 対等な信実の完成", "muted", 12, "center"],

        ["arrow", 230, 166, 260, 166, "amber"],
        ["rect", 264, 132, 196, 68, "teal", "teal-fill"],
        ["text", 362, 152, "ディオニス王の改心", "teal", 13, "center"],
        ["text", 362, 172, "「わしも仲間に入れてくれ」", "text", 12, "center"],
        ["text", 362, 189, "赤面するメロス（人間らしさ）", "muted", 12, "center"]
      ]
    },

    // 4. 盆土産
    "jp-work-bonmiyage": {
      caption: "都会の土産「えんびフライ」を中心に、出稼ぎの父と東北の家族の温かな絆と別れの切なさを描く。",
      shapes: [
        ["circle", 240, 102, 54, "amber", "amber-fill"],
        ["text", 240, 92, "えんびフライ", "amber", 14, "center"],
        ["text", 240, 112, "父の愛と苦労の象徴", "text", 12, "center"],

        ["rect", 20, 32, 146, 64, "blue", "blue-fill"],
        ["text", 93, 54, "東京へ出稼ぎの父", "blue", 13, "center"],
        ["text", 93, 76, "お盆だけの帰省", "text", 12, "center"],

        ["rect", 314, 32, 146, 64, "rose", "rose-fill"],
        ["text", 387, 54, "少年・姉・祖母", "rose", 13, "center"],
        ["text", 387, 76, "母亡き留守を守る", "text", 12, "center"],

        ["arrow", 168, 74, 192, 86, "amber"],
        ["arrow", 312, 74, 288, 86, "rose"],

        ["rect", 20, 142, 200, 58, "teal", "teal-fill"],
        ["text", 120, 162, "方言とさりげない描写", "teal", 13, "center"],
        ["text", 120, 182, "尻尾まで味わう束の間の団らん", "text", 12, "center"],

        ["arrow", 224, 171, 254, 171, "purple"],
        ["rect", 258, 142, 202, 58, "purple", "purple-fill"],
        ["text", 359, 162, "再び出稼ぎへ（別れ）", "purple", 13, "center"],
        ["text", 359, 182, "寂しさをこらえる少年の成長", "text", 12, "center"]
      ]
    },

    // 5. 故郷
    "jp-work-kokyo": {
      caption: "記憶の美しい故郷と荒廃した現実の対比。「厚い壁」を超えて次世代に託す希望を「道」にたとえる。",
      shapes: [
        ["rect", 20, 20, 196, 112, "amber", "amber-fill"],
        ["text", 118, 40, "20年前（記憶の故郷）", "amber", 13, "center"],
        ["text", 118, 64, "紺碧の空・黄金色の月", "text", 12, "center"],
        ["text", 118, 86, "勇敢な少年ルントウ", "text", 12, "center"],
        ["text", 118, 108, "兄弟のように対等な友情", "teal", 12, "center"],

        ["line", 240, 24, 240, 130, "rose"],
        ["text", 240, 74, "厚い壁", "rose", 14, "center"],

        ["rect", 264, 20, 196, 112, "purple", "purple-fill"],
        ["text", 362, 40, "現在（20年後の現実）", "purple", 13, "center"],
        ["text", 362, 64, "灰色の空・荒れ果てた村", "text", 12, "center"],
        ["text", 362, 86, "貧困で老いたルントウ", "text", 12, "center"],
        ["text", 362, 108, "「旦那様」・香炉と燭台", "muted", 12, "center"],

        ["rect", 24, 146, 432, 58, "teal", "teal-fill"],
        ["text", 240, 166, "次世代（ホンル ⇄ シュイション）と「道」の比喩", "teal", 13, "center"],
        ["text", 240, 188, "「もともと地上には道はない。歩く人が多くなれば、それが道になる。」", "text", 12, "center"]
      ]
    },

    // 6. 握手
    "jp-work-akushu": {
      caption: "再会時の違和感（痩せた体・指言葉・強い握手）が、結末の訃報で「最期の別れと励まし」へ反転する。",
      shapes: [
        ["rect", 20, 24, 136, 90, "blue", "blue-fill"],
        ["text", 88, 46, "戦後の天使園", "blue", 13, "center"],
        ["text", 88, 70, "ルロイ修道士の愛", "text", 12, "center"],
        ["text", 88, 92, "握手と5つの指言葉", "muted", 12, "center"],

        ["arrow", 160, 69, 184, 69, "amber"],
        ["rect", 188, 24, 142, 90, "amber", "amber-fill"],
        ["text", 259, 46, "上野での再会", "amber", 13, "center"],
        ["text", 259, 70, "明るい笑顔（配慮）", "text", 12, "center"],
        ["text", 259, 92, "伏線：衰え・強い握手", "rose", 12, "center"],

        ["arrow", 334, 69, 356, 69, "rose"],
        ["rect", 360, 24, 102, 90, "purple", "purple-fill"],
        ["text", 411, 46, "結末：訃報", "purple", 13, "center"],
        ["text", 411, 70, "死期を悟った", "text", 12, "center"],
        ["text", 411, 92, "最期の挨拶", "rose", 12, "center"],

        ["rect", 28, 136, 424, 64, "teal", "teal-fill"],
        ["text", 240, 158, "別れ際の強い握手と人差し指の意味", "teal", 13, "center"],
        ["text", 240, 180, "「心配をかけず、元気な記憶と『強く生きろ』の励ましを残す愛」", "text", 12, "center"]
      ]
    },

    // 7. 夏の葬列
    "jp-work-natsu": {
      caption: "戦時中の罪悪感（殺してしまった）が、夏の葬列と老婆の一言で衝撃的な真実（救っていた）へ反転する。",
      shapes: [
        ["rect", 20, 22, 200, 84, "rose", "rose-fill"],
        ["text", 120, 44, "彼の記憶・思い込み", "rose", 13, "center"],
        ["text", 120, 66, "白いワンピースのヒロ子を", "text", 12, "center"],
        ["text", 120, 86, "突き飛ばして殺してしまった", "amber", 12, "center"],

        ["arrow", 226, 64, 256, 64, "purple"],
        ["text", 241, 48, "反転", "purple", 12, "center"],

        ["rect", 260, 22, 200, 84, "teal", "teal-fill"],
        ["text", 360, 44, "老婆が語る真実", "teal", 13, "center"],
        ["text", 360, 66, "芋畑に突き飛ばされたおかげで", "text", 12, "center"],
        ["text", 360, 86, "ヒロ子は爆撃から助かった", "text", 12, "center"],

        ["rect", 20, 126, 440, 76, "blue", "blue-fill"],
        ["text", 240, 148, "色彩と感覚の重なり：まぶしい夏の光 ⇔ 黒い葬列", "blue", 13, "center"],
        ["text", 240, 170, "亡くなったのはヒロ子の母。安堵だけで終わらぬ", "text", 12, "center"],
        ["text", 240, 190, "「人間の弱さ」と「戦争の消えない傷跡」の深い余韻", "amber", 12, "center"]
      ]
    },

    // ==================== 高校現代文の定番小説（5図） ====================

    // 8. 羅生門
    "jp-work-rashomon": {
      caption: "下人の心理は「迷い→老婆への正義の義憤→老婆の論理の逆用→盗人への転落」へと鮮やかに反転する。",
      shapes: [
        ["text", 240, 20, "『羅生門』下人の心理推移と老婆の論理", "rose", 13, "center"],

        ["rect", 16, 42, 100, 74, "blue", "blue-fill"],
        ["text", 66, 64, "① 迷い", "blue", 13, "center"],
        ["text", 66, 86, "飢死か盗人か", "text", 12, "center"],
        ["text", 66, 104, "決断できず", "muted", 12, "center"],

        ["arrow", 120, 79, 134, 79, "muted"],
        ["rect", 138, 42, 100, 74, "amber", "amber-fill"],
        ["text", 188, 64, "② 義憤", "amber", 13, "center"],
        ["text", 188, 86, "髪を抜く老婆に", "text", 12, "center"],
        ["text", 188, 104, "悪への反感", "muted", 12, "center"],

        ["arrow", 242, 79, 256, 79, "muted"],
        ["rect", 260, 42, 96, 74, "purple", "purple-fill"],
        ["text", 308, 64, "③ 論理転用", "purple", 13, "center"],
        ["text", 308, 86, "生きるためなら", "text", 12, "center"],
        ["text", 308, 104, "悪も許される", "muted", 12, "center"],

        ["arrow", 360, 79, 374, 79, "rose"],
        ["rect", 378, 42, 86, 74, "rose", "rose-fill"],
        ["text", 421, 64, "④ 転落", "rose", 13, "center"],
        ["text", 421, 86, "ある勇気", "text", 12, "center"],
        ["text", 421, 104, "引剥を実行", "rose", 12, "center"],

        ["rect", 24, 138, 432, 62, "teal", "teal-fill"],
        ["text", 240, 159, "語り手の突き放した結末：「下人の行方は、誰も知らない。」", "teal", 13, "center"],
        ["text", 240, 182, "極限状態における人間の利己主義（エゴイズム）を普遍化して提示", "text", 12, "center"]
      ]
    },

    // 9. こころ
    "jp-work-kokoro": {
      caption: "叔父の裏切りから始まった人間不信が、Kへの裏切りと自己不信・近代的自我の孤独へと深まる三角関係。",
      shapes: [
        ["circle", 134, 62, 34, "blue", "blue-fill"],
        ["text", 134, 58, "先生", "blue", 14, "center"],
        ["text", 134, 76, "嫉妬と裏切り", "muted", 12, "center"],

        ["circle", 346, 62, 34, "purple", "purple-fill"],
        ["text", 346, 58, "K", "purple", 14, "center"],
        ["text", 346, 76, "理想と自殺", "muted", 12, "center"],

        ["circle", 240, 148, 34, "rose", "rose-fill"],
        ["text", 240, 144, "お嬢さん", "rose", 13, "center"],
        ["text", 240, 162, "（のちの妻）", "muted", 12, "center"],

        ["arrow", 172, 54, 308, 54, "amber"],
        ["text", 240, 40, "「向上心のない者は馬鹿だ」で牽制", "amber", 12, "center"],
        ["arrow", 308, 72, 172, 72, "purple"],
        ["text", 240, 86, "恋の告白 → 絶望と自死", "purple", 12, "center"],

        ["arrow", 160, 88, 212, 128, "blue"],
        ["text", 150, 122, "先回り結婚", "blue", 12, "center"],
        ["arrow", 320, 88, 268, 128, "rose"],
        ["text", 332, 122, "密かな恋心", "rose", 12, "center"],

        ["rect", 16, 188, 448, 24, "teal", "teal-fill"],
        ["text", 240, 200, "「私」へ託された遺書 → 近代的自我の孤独と「明治の精神」への殉死", "teal", 12, "center"]
      ]
    },

    // 10. 山月記
    "jp-work-sangetsuki": {
      caption: "李徴の内面を食い尽くした「臆病な自尊心」と「尊大な羞恥心」の二重構造と、旧友・袁傪との対比。",
      shapes: [
        ["rect", 20, 20, 204, 86, "rose", "rose-fill"],
        ["text", 122, 42, "臆病な自尊心", "rose", 14, "center"],
        ["text", 122, 66, "凡才と露呈するのを恐れ", "text", 12, "center"],
        ["text", 122, 86, "師友と切磋琢磨できない", "muted", 12, "center"],

        ["rect", 256, 20, 204, 86, "purple", "purple-fill"],
        ["text", 358, 42, "尊大な羞恥心", "purple", 14, "center"],
        ["text", 358, 66, "半ば己の才能を信じ", "text", 12, "center"],
        ["text", 358, 86, "俗物を見下して孤立する", "muted", 12, "center"],

        ["arrow", 160, 108, 214, 134, "rose"],
        ["arrow", 320, 108, 266, 134, "purple"],

        ["rect", 130, 132, 220, 72, "amber", "amber-fill"],
        ["text", 240, 152, "内なる猛獣 ＝ 虎への変身", "amber", 14, "center"],
        ["text", 240, 174, "草むらの陰から袁傪へ独白", "text", 12, "center"],
        ["text", 240, 192, "詩には「どこか欠けるところ」", "muted", 12, "center"],

        ["circle", 62, 166, 28, "teal", "teal-fill"],
        ["text", 62, 166, "残月", "teal", 13, "center"],
        ["text", 62, 202, "丘上の咆哮", "muted", 12, "center"],

        ["rect", 368, 136, 94, 64, "blue", "blue-fill"],
        ["text", 415, 158, "袁傪", "blue", 13, "center"],
        ["text", 415, 178, "冷静な旧友", "text", 12, "center"]
      ]
    },

    // 11. 舞姫
    "jp-work-maihime": {
      caption: "ベルリンで「まことの我」に目覚めた太田豊太郎が、エリスへの愛と明治国家の立身出世の間で挫折する構造。",
      shapes: [
        ["rect", 16, 24, 132, 68, "muted", "transparent"],
        ["text", 82, 46, "留学前の豊太郎", "text", 13, "center"],
        ["text", 82, 68, "所動的・器械的", "muted", 12, "center"],

        ["arrow", 152, 58, 180, 58, "amber"],
        ["rect", 184, 20, 136, 76, "amber", "amber-fill"],
        ["text", 252, 42, "ベルリンでの覚醒", "amber", 13, "center"],
        ["text", 252, 64, "「まことの我」", "text", 12, "center"],
        ["text", 252, 82, "近代的自我の芽生え", "muted", 12, "center"],

        ["arrow", 216, 100, 132, 128, "rose"],
        ["arrow", 288, 100, 360, 128, "blue"],

        ["rect", 20, 130, 192, 74, "rose", "rose-fill"],
        ["text", 116, 150, "エリス（愛・個人の自由）", "rose", 13, "center"],
        ["text", 116, 172, "貧しい踊り子との純愛", "text", 12, "center"],
        ["text", 116, 190, "→ 捨てられ発狂（悲劇）", "rose", 12, "center"],

        ["rect", 268, 130, 192, 74, "blue", "blue-fill"],
        ["text", 364, 150, "相沢・天方伯（出世・家）", "blue", 13, "center"],
        ["text", 364, 172, "明治国家の功名と栄達", "text", 12, "center"],
        ["text", 364, 190, "→ 帰国選択と「一点の憎しみ」", "amber", 12, "center"],

        ["text", 240, 166, "葛藤", "purple", 13, "center"]
      ]
    },

    // 12. 檸檬
    "jp-work-lemon": {
      caption: "「えたいの知れない不吉な塊」に沈む心が、一個の檸檬の五感的鮮烈さと丸善爆破の空想で解放される。",
      shapes: [
        ["rect", 18, 28, 138, 102, "purple", "purple-fill"],
        ["text", 87, 50, "前半：鬱屈", "purple", 14, "center"],
        ["text", 87, 74, "えたいの知れない", "text", 12, "center"],
        ["text", 87, 94, "不吉な塊", "text", 12, "center"],
        ["text", 87, 114, "重苦しい丸善", "muted", 12, "center"],

        ["arrow", 160, 79, 186, 79, "amber"],
        ["circle", 240, 79, 50, "amber", "amber-fill"],
        ["text", 240, 62, "一個の檸檬", "amber", 14, "center"],
        ["text", 240, 82, "色彩・冷たさ", "text", 12, "center"],
        ["text", 240, 100, "香り・重み", "text", 12, "center"],

        ["arrow", 294, 79, 320, 79, "teal"],
        ["rect", 324, 28, 138, 102, "teal", "teal-fill"],
        ["text", 393, 50, "後半：解放", "teal", 14, "center"],
        ["text", 393, 74, "画集の城の頂上に", "text", 12, "center"],
        ["text", 393, 94, "「黄金色の爆弾」", "amber", 12, "center"],
        ["text", 393, 114, "痛快なカタルシス", "text", 12, "center"],

        ["rect", 36, 150, 408, 52, "rose", "rose-fill"],
        ["text", 240, 168, "五感の覚醒と想像力による現実の逆転", "rose", 13, "center"],
        ["text", 240, 188, "京都の裏通り・びいどろ → 檸檬の鮮烈な美 → 「変にくすぐったい気持」", "text", 12, "center"]
      ]
    },

    // ==================== 現代文評論の読解と定番論考（4図） ====================

    // 13. 水の東西
    "jp-work-mizu": {
      caption: "西洋の「噴水」と日本の「鹿おどし」の対比から、空間・意志と時間・自然調和という東西の美意識を読み解く。",
      shapes: [
        ["text", 240, 20, "『水の東西』（山崎正和）東西文化の対比構造", "amber", 13, "center"],

        ["rect", 20, 36, 204, 166, "blue", "blue-fill"],
        ["text", 122, 56, "西洋：噴水", "blue", 15, "center"],
        ["path", "M 122 114 L 122 72 M 122 72 Q 92 78 86 112 M 122 72 Q 152 78 158 112", "blue", "transparent"],
        ["text", 122, 132, "重力に逆らい吹き上げる", "text", 12, "center"],
        ["text", 122, 152, "人工的意志・自然の制御", "text", 12, "center"],
        ["text", 122, 172, "視覚的・空間的（彫刻）", "amber", 12, "center"],
        ["text", 122, 190, "静止した形を鑑賞", "muted", 12, "center"],

        ["text", 240, 118, "VS", "rose", 16, "center"],

        ["rect", 256, 36, 204, 166, "teal", "teal-fill"],
        ["text", 358, 56, "日本：鹿おどし", "teal", 15, "center"],
        ["line", 320, 96, 396, 82, "teal"],
        ["circle", 358, 90, 4, "amber", "amber"],
        ["path", "M 320 74 Q 324 84 326 94", "blue", "transparent"],
        ["text", 358, 132, "重力に従い流れ落ちる", "text", 12, "center"],
        ["text", 358, 152, "自然との調和・身を委ねる", "text", 12, "center"],
        ["text", 358, 172, "聴覚的・時間的（間と音）", "amber", 12, "center"],
        ["text", 358, 190, "移ろいのリズムを鑑賞", "muted", 12, "center"]
      ]
    },

    // 14. 評論の二項対立と対比構造
    "jp-mod-binary": {
      caption: "評論文はA側（通念・近代など）とB側（筆者の主張）を言い換えで縦に揃え、時に第三の視点Cへ統合する。",
      shapes: [
        ["rect", 20, 20, 184, 112, "blue", "blue-fill"],
        ["text", 112, 40, "A側（通念・批判対象）", "blue", 13, "center"],
        ["text", 112, 64, "近代・西洋・理性", "text", 12, "center"],
        ["text", 112, 84, "視覚・分析・効率", "text", 12, "center"],
        ["text", 112, 104, "主客分離・個人", "muted", 12, "center"],

        ["text", 240, 62, "しかし", "rose", 13, "center"],
        ["text", 240, 82, "一方・むしろ", "rose", 12, "center"],
        ["arrow", 208, 96, 272, 96, "rose"],

        ["rect", 276, 20, 184, 112, "teal", "teal-fill"],
        ["text", 368, 40, "B側（筆者の重視点）", "teal", 13, "center"],
        ["text", 368, 64, "前近代・東洋・感性", "text", 12, "center"],
        ["text", 368, 84, "身体・共鳴・贈与", "text", 12, "center"],
        ["text", 368, 104, "関係性・共同体", "muted", 12, "center"],

        ["arrow", 140, 134, 210, 156, "amber"],
        ["arrow", 340, 134, 270, 156, "amber"],
        ["rect", 72, 154, 336, 50, "amber", "amber-fill"],
        ["text", 240, 171, "発展型：二項対立を超える「第三の立場 C（止揚）」", "amber", 13, "center"],
        ["text", 240, 191, "AとBの単純優劣ではなく、両者の往復・対話を結ぶ論考に注意", "text", 12, "center"]
      ]
    },

    // 15. 評論の抽象と具体・接続語・指示語
    "jp-mod-logic": {
      caption: "抽象（主張）⇄ 具体（例）の往復を接続語で追跡し、指示語は直前のまとまりを代入して検証する。",
      shapes: [
        ["rect", 24, 22, 128, 68, "rose", "rose-fill"],
        ["text", 88, 46, "抽象（主張）", "rose", 14, "center"],
        ["text", 88, 70, "筆者の一般論", "text", 12, "center"],

        ["arrow", 156, 56, 186, 56, "blue"],
        ["text", 171, 38, "例えば", "blue", 12, "center"],

        ["rect", 190, 22, 118, 68, "blue", "blue-fill"],
        ["text", 249, 46, "具体（例示）", "blue", 14, "center"],
        ["text", 249, 70, "体験・データ", "text", 12, "center"],

        ["arrow", 312, 56, 342, 56, "amber"],
        ["text", 327, 38, "つまり", "amber", 12, "center"],

        ["rect", 346, 22, 114, 68, "teal", "teal-fill"],
        ["text", 403, 46, "再抽象化", "teal", 14, "center"],
        ["text", 403, 70, "結論・要約", "text", 12, "center"],

        ["rect", 24, 114, 212, 88, "purple", "purple-fill"],
        ["text", 130, 134, "接続語の論理記号", "purple", 13, "center"],
        ["text", 130, 156, "しかし・だが → 主張の転換", "rose", 12, "center"],
        ["text", 130, 174, "つまり・すなわち → 前後イコール", "text", 12, "center"],
        ["text", 130, 192, "だから・ゆえに → 原因→結論", "text", 12, "center"],

        ["rect", 252, 114, 208, 88, "amber", "amber-fill"],
        ["text", 356, 134, "指示語の代入テスト", "amber", 13, "center"],
        ["text", 356, 156, "「これ・それ・こうした〜」", "text", 12, "center"],
        ["text", 356, 174, "直前の内容をそのまま代入し", "text", 12, "center"],
        ["text", 356, 192, "文意が通るか必ず検証", "teal", 12, "center"]
      ]
    },

    // 16. 大学入試現代文の頻出テーマ
    "jp-mod-themes": {
      caption: "大学入試現代文の4大定番テーマ（近代批判・言語論・科学技術・他者論）の核心キーワード。",
      shapes: [
        ["text", 240, 18, "入試現代文 4大頻出テーマの見取り図", "amber", 13, "center"],

        ["rect", 18, 34, 216, 78, "rose", "rose-fill"],
        ["text", 126, 54, "① 近代批判・身体論", "rose", 13, "center"],
        ["text", 126, 76, "主客二元論・合理主義の限界", "text", 12, "center"],
        ["text", 126, 96, "→ 身体性・自然との共生へ", "muted", 12, "center"],

        ["rect", 246, 34, 216, 78, "blue", "blue-fill"],
        ["text", 354, 54, "② 言語論・記号論", "blue", 13, "center"],
        ["text", 354, 76, "ソシュール・差異と分節", "text", 12, "center"],
        ["text", 354, 96, "→ 言葉が世界の区切りを作る", "muted", 12, "center"],

        ["rect", 18, 124, 216, 78, "purple", "purple-fill"],
        ["text", 126, 144, "③ 科学技術・情報社会", "purple", 13, "center"],
        ["text", 126, 166, "AI・アルゴリズム・効率偏重", "text", 12, "center"],
        ["text", 126, 186, "→ 偶然性・ノイズの再評価", "muted", 12, "center"],

        ["rect", 246, 124, 216, 78, "teal", "teal-fill"],
        ["text", 354, 144, "④ 他者・アイデンティティ", "teal", 13, "center"],
        ["text", 354, 166, "理解不能な他者との出会い", "text", 12, "center"],
        ["text", 354, 186, "→ 対話の中で開かれる自己", "muted", 12, "center"]
      ]
    },

    // ==================== 口語文法・品詞と文の成分（4図） ====================

    // 17. 文節・単語と文の成分
    "jp-gram-bunsetsu": {
      caption: "「ネ」で文節に区切り、文節を自立語＋付属語へ分解。さらに主語・述語・修飾語・接続語・独立語を見分ける。",
      shapes: [
        ["text", 240, 20, "例：「ああ、白い雲がゆっくり流れている。」の分解", "amber", 13, "center"],

        ["rect", 16, 38, 64, 42, "purple", "purple-fill"],
        ["text", 48, 54, "ああ、", "text", 13, "center"],
        ["text", 48, 71, "独立語", "purple", 12, "center"],

        ["rect", 86, 38, 66, 42, "teal", "teal-fill"],
        ["text", 119, 54, "白い", "text", 13, "center"],
        ["text", 119, 71, "連体修飾", "teal", 12, "center"],

        ["rect", 158, 38, 72, 42, "rose", "rose-fill"],
        ["text", 194, 54, "雲｜が", "text", 13, "center"],
        ["text", 194, 71, "主語", "rose", 12, "center"],

        ["rect", 236, 38, 80, 42, "amber", "amber-fill"],
        ["text", 276, 54, "ゆっくり", "text", 13, "center"],
        ["text", 276, 71, "連用修飾", "amber", 12, "center"],

        ["rect", 322, 38, 142, 42, "blue", "blue-fill"],
        ["text", 393, 54, "流れ｜て／いる。", "text", 13, "center"],
        ["text", 393, 71, "述語（補助の関係）", "blue", 12, "center"],

        ["path", "M 119 84 Q 156 106 186 84", "teal", "transparent"],
        ["path", "M 276 84 Q 332 106 382 84", "amber", "transparent"],
        ["path", "M 194 84 Q 290 124 396 84", "rose", "transparent"],
        ["text", 290, 122, "主語 → 述語の呼応", "rose", 12, "center"],

        ["rect", 24, 142, 432, 60, "dim", "transparent"],
        ["text", 240, 162, "1文節 ＝ 自立語（先頭に1つ） ＋ 付属語（0個以上）", "text", 13, "center"],
        ["text", 240, 184, "文の5成分：主語・述語・修飾語（連体/連用）・接続語・独立語", "muted", 12, "center"]
      ]
    },

    // 18. 現代語10品詞の分類
    "jp-gram-hinshi": {
      caption: "「自立語か付属語か」「活用があるか」「文での働き」の3段階で現代語の全10品詞がきれいに分かれる。",
      shapes: [
        ["rect", 16, 78, 66, 44, "amber", "amber-fill"],
        ["text", 49, 100, "単語", "amber", 14, "center"],

        ["line", 82, 92, 108, 62, "teal"],
        ["line", 82, 108, 108, 168, "purple"],

        ["rect", 108, 40, 68, 44, "teal", "teal-fill"],
        ["text", 142, 62, "自立語", "teal", 13, "center"],

        ["rect", 108, 148, 68, 44, "purple", "purple-fill"],
        ["text", 142, 170, "付属語", "purple", 13, "center"],

        ["line", 176, 52, 204, 34, "rose"],
        ["line", 176, 72, 204, 96, "blue"],
        ["line", 176, 160, 204, 152, "purple"],
        ["line", 176, 180, 204, 190, "purple"],

        ["rect", 204, 16, 258, 40, "rose", "rose-fill"],
        ["text", 248, 36, "活用あり", "rose", 12, "center"],
        ["text", 366, 36, "動詞・形容詞・形容動詞（用言）", "text", 12, "center"],

        ["rect", 204, 66, 258, 62, "blue", "blue-fill"],
        ["text", 248, 97, "活用なし", "blue", 12, "center"],
        ["text", 368, 84, "名詞（体言・主語になる）", "text", 12, "center"],
        ["text", 368, 108, "連体詞・副詞・接続詞・感動詞", "text", 12, "center"],

        ["rect", 204, 138, 258, 30, "purple", "purple-fill"],
        ["text", 333, 153, "活用あり → 助動詞（れる・ない・た等）", "text", 12, "center"],

        ["rect", 204, 174, 258, 30, "amber", "amber-fill"],
        ["text", 333, 189, "活用なし → 助詞（が・を・に・は等）", "text", 12, "center"]
      ]
    },

    // 19. 口語動詞の活用5種類と6活用形
    "jp-gram-verb": {
      caption: "「〜ない」をつけて直前の音の段を見るだけで5種類の活用を判別し、後ろに続く語で6活用形を見抜く。",
      shapes: [
        ["text", 240, 20, "口語動詞5種の見分け方（「〜ない」の直前の音）", "amber", 13, "center"],

        ["rect", 16, 34, 84, 68, "rose", "rose-fill"],
        ["text", 58, 54, "五段", "rose", 14, "center"],
        ["text", 58, 74, "ア段＋ない", "text", 12, "center"],
        ["text", 58, 92, "書か-ない", "muted", 12, "center"],

        ["rect", 106, 34, 86, 68, "blue", "blue-fill"],
        ["text", 149, 54, "上一段", "blue", 14, "center"],
        ["text", 149, 74, "イ段＋ない", "text", 12, "center"],
        ["text", 149, 92, "起き-ない", "muted", 12, "center"],

        ["rect", 198, 34, 86, 68, "teal", "teal-fill"],
        ["text", 241, 54, "下一段", "teal", 14, "center"],
        ["text", 241, 74, "エ段＋ない", "text", 12, "center"],
        ["text", 241, 92, "食べ-ない", "muted", 12, "center"],

        ["rect", 290, 34, 82, 68, "purple", "purple-fill"],
        ["text", 331, 54, "カ変", "purple", 14, "center"],
        ["text", 331, 74, "「来る」のみ", "text", 12, "center"],
        ["text", 331, 92, "こ・き・くる", "muted", 12, "center"],

        ["rect", 378, 34, 86, 68, "amber", "amber-fill"],
        ["text", 421, 54, "サ変", "amber", 14, "center"],
        ["text", 421, 74, "「する」系", "text", 12, "center"],
        ["text", 421, 92, "勉強する等", "muted", 12, "center"],

        ["rect", 16, 118, 448, 84, "dim", "transparent"],
        ["text", 240, 136, "6つの活用形と後ろに続く目印の語", "teal", 13, "center"],
        ["text", 58, 162, "未然形", "rose", 12, "center"],
        ["text", 58, 184, "ない・う", "text", 12, "center"],
        ["text", 132, 162, "連用形", "blue", 12, "center"],
        ["text", 132, 184, "ます・た", "text", 12, "center"],
        ["text", 204, 162, "終止形", "teal", 12, "center"],
        ["text", 204, 184, "言い切り。", "text", 12, "center"],
        ["text", 278, 162, "連体形", "amber", 12, "center"],
        ["text", 278, 184, "とき・こと", "text", 12, "center"],
        ["text", 352, 162, "仮定形", "purple", 12, "center"],
        ["text", 352, 184, "〜ば", "text", 12, "center"],
        ["text", 422, 162, "命令形", "rose", 12, "center"],
        ["text", 422, 184, "命令！", "text", 12, "center"]
      ]
    },

    // 20. 識別が狙われる語（ない・れる/られる・そうだ）
    "jp-gram-jodoushi": {
      caption: "口語文法の頻出識別は「直前の接続」と「言い換えテスト（ぬ／は・も）」で確実に判定できる。",
      shapes: [
        ["rect", 16, 16, 218, 92, "rose", "rose-fill"],
        ["text", 125, 34, "「ない」の3大識別", "rose", 13, "center"],
        ["text", 125, 56, "「ぬ」に置換OK → 助動詞", "text", 12, "center"],
        ["text", 125, 76, "前に「は・も」OK → 形容詞", "text", 12, "center"],
        ["text", 125, 96, "切り離せない → 形容詞の一部", "muted", 12, "center"],

        ["rect", 246, 16, 218, 92, "blue", "blue-fill"],
        ["text", 355, 34, "「そうだ」の2識別", "blue", 13, "center"],
        ["text", 355, 58, "終止形＋そうだ → 伝聞", "amber", 12, "center"],
        ["text", 355, 76, "（例：雨が降るそうだ）", "muted", 12, "center"],
        ["text", 355, 96, "連用形/語幹＋そうだ → 様態", "teal", 12, "center"],

        ["rect", 16, 120, 448, 84, "purple", "purple-fill"],
        ["text", 240, 138, "「れる・られる」4つの意味の判別ポイント", "purple", 13, "center"],
        ["text", 76, 164, "受身", "rose", 13, "center"],
        ["text", 76, 186, "〜に〜される", "text", 12, "center"],
        ["text", 184, 164, "尊敬", "amber", 13, "center"],
        ["text", 184, 186, "目上の動作", "text", 12, "center"],
        ["text", 292, 164, "可能", "teal", 13, "center"],
        ["text", 292, 186, "〜できる", "text", 12, "center"],
        ["text", 402, 164, "自発", "blue", 13, "center"],
        ["text", 402, 186, "自然と〜思う", "text", 12, "center"]
      ]
    },

    // ==================== 詩・短歌・俳句と表現技法（4図） ====================

    // 21. 表現技法まとめ
    "jp-expr-rhetoric": {
      caption: "比喩3種（直喩・隠喩・擬人法）と語順・リズムの5技法（体言止め・倒置・反復・対句・省略）の全体像。",
      shapes: [
        ["text", 240, 18, "表現技法 8大パターンと効果の整理", "amber", 13, "center"],

        ["rect", 16, 34, 144, 74, "rose", "rose-fill"],
        ["text", 88, 52, "直喩（明喩）", "rose", 13, "center"],
        ["text", 88, 74, "ようだ・みたいだ", "text", 12, "center"],
        ["text", 88, 94, "明示してたとえる", "muted", 12, "center"],

        ["rect", 168, 34, 144, 74, "purple", "purple-fill"],
        ["text", 240, 52, "隠喩（暗喩）", "purple", 13, "center"],
        ["text", 240, 74, "たとえの語なし", "text", 12, "center"],
        ["text", 240, 94, "例：人生は旅だ", "muted", 12, "center"],

        ["rect", 320, 34, 144, 74, "teal", "teal-fill"],
        ["text", 392, 52, "擬人法", "teal", 13, "center"],
        ["text", 392, 74, "人以外の人間化", "text", 12, "center"],
        ["text", 392, 94, "例：風が歌う", "muted", 12, "center"],

        ["rect", 16, 122, 108, 80, "blue", "blue-fill"],
        ["text", 70, 144, "体言止め", "blue", 13, "center"],
        ["text", 70, 166, "名詞で終わる", "text", 12, "center"],
        ["text", 70, 186, "引き締め・余韻", "muted", 12, "center"],

        ["rect", 130, 122, 108, 80, "amber", "amber-fill"],
        ["text", 184, 144, "倒置法", "amber", 13, "center"],
        ["text", 184, 166, "語順を逆に", "text", 12, "center"],
        ["text", 184, 186, "強い強調", "muted", 12, "center"],

        ["rect", 244, 122, 108, 80, "rose", "rose-fill"],
        ["text", 298, 144, "反復法", "rose", 13, "center"],
        ["text", 298, 166, "同語を繰返す", "text", 12, "center"],
        ["text", 298, 186, "リズム・強調", "muted", 12, "center"],

        ["rect", 358, 122, 106, 80, "teal", "teal-fill"],
        ["text", 411, 144, "対句・省略", "teal", 13, "center"],
        ["text", 411, 166, "対応句の並列", "text", 12, "center"],
        ["text", 411, 186, "語を省く余韻", "muted", 12, "center"]
      ]
    },

    // 22. 現代詩の分類と鑑賞
    "jp-expr-poetry": {
      caption: "詩は「言葉（口語／文語）× 形式（自由詩／定型詩／散文詩）」で分類し、象徴や連の対比を読み解く。",
      shapes: [
        ["text", 240, 20, "現代詩の分類（言葉 × 形式）", "blue", 13, "center"],

        ["rect", 16, 40, 104, 48, "dim", "transparent"],
        ["text", 68, 64, "言葉 ＼ 形式", "muted", 12, "center"],
        ["rect", 122, 40, 112, 48, "rose", "rose-fill"],
        ["text", 178, 56, "自由詩", "rose", 13, "center"],
        ["text", 178, 76, "音数自由・行分け", "muted", 12, "center"],
        ["rect", 236, 40, 112, 48, "amber", "amber-fill"],
        ["text", 292, 56, "定型詩", "amber", 13, "center"],
        ["text", 292, 76, "五七/七五調", "muted", 12, "center"],
        ["rect", 350, 40, 114, 48, "purple", "purple-fill"],
        ["text", 407, 56, "散文詩", "purple", 13, "center"],
        ["text", 407, 76, "行分けなし", "muted", 12, "center"],

        ["rect", 16, 90, 104, 44, "teal", "teal-fill"],
        ["text", 68, 112, "口語（現代語）", "teal", 12, "center"],
        ["rect", 122, 90, 112, 44, "dim", "transparent"],
        ["text", 178, 112, "口語自由詩(最多)", "text", 12, "center"],
        ["rect", 236, 90, 112, 44, "dim", "transparent"],
        ["text", 292, 112, "口語定型詩", "muted", 12, "center"],
        ["rect", 350, 90, 114, 44, "dim", "transparent"],
        ["text", 407, 112, "口語散文詩", "text", 12, "center"],

        ["rect", 16, 136, 104, 44, "blue", "blue-fill"],
        ["text", 68, 158, "文語（古語）", "blue", 12, "center"],
        ["rect", 122, 136, 112, 44, "dim", "transparent"],
        ["text", 178, 158, "文語自由詩", "muted", 12, "center"],
        ["rect", 236, 136, 112, 44, "dim", "transparent"],
        ["text", 292, 158, "文語定型詩(初恋)", "text", 12, "center"],
        ["rect", 350, 136, 114, 44, "dim", "transparent"],
        ["text", 407, 158, "文語散文詩", "muted", 12, "center"],

        ["text", 240, 198, "鑑賞の鍵：連の構成・象徴（具象→心情）・ひらがな表記・内在律", "amber", 12, "center"]
      ]
    },

    // 23. 短歌の形式と近代歌人
    "jp-expr-tanka": {
      caption: "五・七・五（上の句）と七・七（下の句）の31音。意味の切れ目で句切れを判定し、近代歌人の潮流を整理する。",
      shapes: [
        ["text", 164, 22, "上の句（17音）", "rose", 13, "center"],
        ["text", 374, 22, "下の句（14音）", "blue", 13, "center"],

        ["rect", 20, 36, 74, 48, "rose", "rose-fill"],
        ["text", 57, 54, "初句", "rose", 13, "center"],
        ["text", 57, 72, "5音", "text", 12, "center"],

        ["rect", 100, 36, 96, 48, "rose", "rose-fill"],
        ["text", 148, 54, "二句", "rose", 13, "center"],
        ["text", 148, 72, "7音", "text", 12, "center"],

        ["rect", 202, 36, 74, 48, "rose", "rose-fill"],
        ["text", 239, 54, "三句", "rose", 13, "center"],
        ["text", 239, 72, "5音", "text", 12, "center"],

        ["dash", 284, 30, 284, 90, "amber"],

        ["rect", 292, 36, 80, 48, "blue", "blue-fill"],
        ["text", 332, 54, "四句", "blue", 13, "center"],
        ["text", 332, 72, "7音", "text", 12, "center"],

        ["rect", 378, 36, 82, 48, "blue", "blue-fill"],
        ["text", 419, 54, "結句", "blue", 13, "center"],
        ["text", 419, 72, "7音", "text", 12, "center"],

        ["text", 240, 106, "句切れ：文の切れ目（終止形・命令形など）で初句〜四句切れ・句切れなしを判定", "amber", 12, "center"],

        ["rect", 20, 124, 140, 76, "purple", "purple-fill"],
        ["text", 90, 144, "明星派（浪漫）", "purple", 13, "center"],
        ["text", 90, 166, "与謝野晶子", "text", 12, "center"],
        ["text", 90, 186, "『みだれ髪』", "muted", 12, "center"],

        ["rect", 170, 124, 140, 76, "teal", "teal-fill"],
        ["text", 240, 144, "アララギ（写生）", "teal", 13, "center"],
        ["text", 240, 166, "正岡子規・斎藤茂吉", "text", 12, "center"],
        ["text", 240, 186, "『赤光』", "muted", 12, "center"],

        ["rect", 320, 124, 140, 76, "amber", "amber-fill"],
        ["text", 390, 144, "生活・口語短歌", "amber", 13, "center"],
        ["text", 390, 166, "石川啄木・俵万智", "text", 12, "center"],
        ["text", 390, 186, "三行書き・現代口語", "muted", 12, "center"]
      ]
    },

    // 24. 俳句の形式・季語・切れ字
    "jp-expr-haiku": {
      caption: "五・七・五の17音に季語と切れ字（や・かな・けり）を凝縮。有季定型から自由律俳句までを対比。",
      shapes: [
        ["rect", 24, 24, 122, 54, "teal", "teal-fill"],
        ["text", 85, 44, "上五（5音）", "teal", 14, "center"],
        ["text", 85, 64, "＋切れ字「や」", "amber", 12, "center"],

        ["rect", 162, 24, 156, 54, "blue", "blue-fill"],
        ["text", 240, 44, "中七（7音）", "blue", 14, "center"],
        ["text", 240, 64, "季語（春夏秋冬・新年）", "text", 12, "center"],

        ["rect", 334, 24, 122, 54, "rose", "rose-fill"],
        ["text", 395, 44, "下五（5音）", "rose", 14, "center"],
        ["text", 395, 64, "切れ字「かな・けり」", "amber", 12, "center"],

        ["rect", 24, 94, 432, 34, "amber", "amber-fill"],
        ["text", 240, 111, "切れ字の働き：深い詠嘆・余韻を生み、2つの映像を響かせる（取り合わせ）", "text", 12, "center"],

        ["rect", 24, 142, 210, 62, "teal", "teal-fill"],
        ["text", 129, 162, "有季定型（写生・花鳥諷詠）", "teal", 13, "center"],
        ["text", 129, 184, "正岡子規・高浜虚子・中村草田男", "text", 12, "center"],

        ["rect", 246, 142, 210, 62, "purple", "purple-fill"],
        ["text", 351, 162, "自由律俳句（定型・季語自由）", "purple", 13, "center"],
        ["text", 351, 184, "尾崎放哉・種田山頭火", "text", 12, "center"]
      ]
    },

    // ==================== 古典文学史（1〜12：時系列） ====================

    // 25. 古事記・日本書紀・風土記
    "jp-cls-01-kojiki": {
      caption: "奈良時代（上代）に律令国家の成立とともに生まれた『古事記』『日本書紀』『風土記』の3本柱。",
      shapes: [
        ["text", 240, 20, "奈良時代（上代・712〜720年頃）神話・歴史・地誌", "amber", 13, "center"],

        ["rect", 18, 38, 144, 152, "rose", "rose-fill"],
        ["text", 90, 58, "『古事記』", "rose", 15, "center"],
        ["text", 90, 80, "712年・上中下3巻", "amber", 12, "center"],
        ["text", 90, 102, "稗田阿礼→太安万侶", "text", 12, "center"],
        ["text", 90, 124, "文体：変体漢文", "text", 12, "center"],
        ["text", 90, 146, "（歌謡は万葉仮名）", "muted", 12, "center"],
        ["text", 90, 170, "国内向け・神話性豊か", "rose", 12, "center"],

        ["rect", 170, 38, 144, 152, "blue", "blue-fill"],
        ["text", 242, 58, "『日本書紀』", "blue", 15, "center"],
        ["text", 242, 80, "720年・全30巻", "amber", 12, "center"],
        ["text", 242, 102, "舎人親王ら編纂", "text", 12, "center"],
        ["text", 242, 124, "文体：正格漢文", "text", 12, "center"],
        ["text", 242, 146, "編年体・六国史筆頭", "muted", 12, "center"],
        ["text", 242, 170, "対外意識の公式正史", "blue", 12, "center"],

        ["rect", 322, 38, 140, 152, "teal", "teal-fill"],
        ["text", 392, 58, "『風土記』", "teal", 15, "center"],
        ["text", 392, 80, "713年〜 諸国地誌", "amber", 12, "center"],
        ["text", 392, 102, "元明天皇の詔", "text", 12, "center"],
        ["text", 392, 124, "産物・地名由来", "text", 12, "center"],
        ["text", 392, 146, "五風土記が現存", "muted", 12, "center"],
        ["text", 392, 170, "完本は出雲国のみ", "teal", 12, "center"]
      ]
    },

    // 26. 万葉集
    "jp-cls-02-manyoshu": {
      caption: "現存最古の私撰和歌集『万葉集』の4期区分・三大部立・万葉仮名・ますらをぶりの全体像。",
      shapes: [
        ["text", 240, 18, "『万葉集』（8世紀後半・全20巻・約4500首・私撰）", "amber", 13, "center"],

        ["rect", 16, 36, 106, 74, "rose", "rose-fill"],
        ["text", 69, 54, "第1期", "rose", 13, "center"],
        ["text", 69, 76, "額田王", "text", 12, "center"],
        ["text", 69, 96, "飛鳥・近江", "muted", 12, "center"],

        ["arrow", 124, 73, 134, 73, "muted"],
        ["rect", 136, 36, 106, 74, "amber", "amber-fill"],
        ["text", 189, 54, "第2期", "amber", 13, "center"],
        ["text", 189, 76, "柿本人麻呂", "text", 12, "center"],
        ["text", 189, 96, "長歌・歌聖", "muted", 12, "center"],

        ["arrow", 244, 73, 254, 73, "muted"],
        ["rect", 256, 36, 106, 74, "teal", "teal-fill"],
        ["text", 309, 54, "第3期", "teal", 13, "center"],
        ["text", 309, 76, "赤人・憶良", "text", 12, "center"],
        ["text", 309, 96, "旅人（多彩）", "muted", 12, "center"],

        ["arrow", 364, 73, 374, 73, "muted"],
        ["rect", 376, 36, 88, 74, "purple", "purple-fill"],
        ["text", 420, 54, "第4期", "purple", 13, "center"],
        ["text", 420, 76, "大伴家持", "text", 12, "center"],
        ["text", 420, 96, "繊細・編纂", "muted", 12, "center"],

        ["rect", 16, 126, 214, 76, "blue", "blue-fill"],
        ["text", 123, 146, "三大部立", "blue", 13, "center"],
        ["text", 123, 168, "雑歌（旅・宴）＋ 相聞（恋）", "text", 12, "center"],
        ["text", 123, 188, "＋ 挽歌（人の死を悼む歌）", "text", 12, "center"],

        ["rect", 244, 126, 220, 76, "rose", "rose-fill"],
        ["text", 354, 146, "歌風と表記・歌人層", "rose", 13, "center"],
        ["text", 354, 168, "ますらをぶり・万葉仮名", "amber", 12, "center"],
        ["text", 354, 188, "天皇〜防人歌・東歌まで収録", "text", 12, "center"]
      ]
    },

    // 27. 竹取物語・伊勢物語
    "jp-cls-03-taketori-ise": {
      caption: "平安前期の物語文学の二大源流：伝奇物語『竹取物語』と歌物語『伊勢物語』の比較。",
      shapes: [
        ["text", 240, 18, "平安前期（9世紀末〜10世紀前半）仮名物語の誕生", "amber", 13, "center"],

        ["rect", 18, 36, 214, 134, "rose", "rose-fill"],
        ["text", 125, 58, "『竹取物語』", "rose", 15, "center"],
        ["text", 125, 80, "伝奇物語（作り物語）", "amber", 12, "center"],
        ["text", 125, 102, "「物語の出で来はじめの祖」", "text", 12, "center"],
        ["text", 125, 124, "かぐや姫・5貴公子の難題", "text", 12, "center"],
        ["text", 125, 146, "貴族風刺と月への別れ", "muted", 12, "center"],

        ["rect", 248, 36, 214, 134, "purple", "purple-fill"],
        ["text", 355, 58, "『伊勢物語』", "purple", 15, "center"],
        ["text", 355, 80, "歌物語（全125段）", "amber", 12, "center"],
        ["text", 355, 102, "「昔、男ありけり」", "text", 12, "center"],
        ["text", 355, 124, "モデル：在原業平（みやび）", "text", 12, "center"],
        ["text", 355, 146, "名段：東下り・筒井筒・芥川", "muted", 12, "center"],

        ["arrow", 125, 174, 210, 194, "rose"],
        ["arrow", 355, 174, 270, 194, "purple"],
        ["text", 240, 198, "のちに『源氏物語』へ結実", "teal", 13, "center"]
      ]
    },

    // 28. 古今和歌集・土佐日記
    "jp-cls-04-kokin-tosa": {
      caption: "紀貫之が切り開いた国風文化の双璧：初の勅撰和歌集『古今和歌集』と初の仮名日記『土佐日記』。",
      shapes: [
        ["circle", 240, 44, 28, "amber", "amber-fill"],
        ["text", 240, 44, "紀貫之", "amber", 13, "center"],

        ["arrow", 212, 54, 144, 72, "rose"],
        ["arrow", 268, 54, 336, 72, "teal"],

        ["rect", 16, 74, 216, 128, "rose", "rose-fill"],
        ["text", 124, 94, "『古今和歌集』（905年）", "rose", 14, "center"],
        ["text", 124, 116, "醍醐天皇の命・初の勅撰集", "text", 12, "center"],
        ["text", 124, 136, "歌風：たをやめぶり（優美）", "amber", 12, "center"],
        ["text", 124, 156, "掛詞・縁語・見立ての技巧", "text", 12, "center"],
        ["text", 124, 176, "仮名序（六歌仙を批評）", "muted", 12, "center"],

        ["rect", 248, 74, 216, 128, "teal", "teal-fill"],
        ["text", 356, 94, "『土佐日記』（935年頃）", "teal", 14, "center"],
        ["text", 356, 116, "日本初の仮名日記文学", "text", 12, "center"],
        ["text", 356, 136, "「男もすなる日記といふものを」", "amber", 12, "center"],
        ["text", 356, 156, "女性に仮託し平仮名で執筆", "text", 12, "center"],
        ["text", 356, 176, "土佐→京の55日間・亡児哀惜", "muted", 12, "center"]
      ]
    },

    // 29. 平安女流日記文学
    "jp-cls-05-kagero-sarashina": {
      caption: "『土佐日記』から発展した平安女流日記文学の系譜。一夫多妻の苦悩・恋・物語への憧れを内面から描く。",
      shapes: [
        ["text", 240, 18, "平安女流日記文学（自照文学）の4大代表作", "purple", 13, "center"],

        ["rect", 16, 36, 216, 76, "rose", "rose-fill"],
        ["text", 124, 56, "『蜻蛉日記』藤原道綱母", "rose", 13, "center"],
        ["text", 124, 78, "兼家との結婚生活21年の苦悩", "text", 12, "center"],
        ["text", 124, 98, "古物語の虚構批判・女流日記の祖", "muted", 12, "center"],

        ["rect", 248, 36, 216, 76, "purple", "purple-fill"],
        ["text", 356, 56, "『和泉式部日記』和泉式部", "purple", 13, "center"],
        ["text", 356, 78, "敦道親王との10か月の恋", "text", 12, "center"],
        ["text", 356, 98, "和歌贈答と三人称「女」", "muted", 12, "center"],

        ["rect", 16, 124, 216, 76, "blue", "blue-fill"],
        ["text", 124, 144, "『紫式部日記』紫式部", "blue", 13, "center"],
        ["text", 124, 166, "中宮彰子への宮仕え記録", "text", 12, "center"],
        ["text", 124, 186, "清少納言ら女房の鋭い人物評", "muted", 12, "center"],

        ["rect", 248, 124, 216, 76, "teal", "teal-fill"],
        ["text", 356, 144, "『更級日記』菅原孝標女", "teal", 13, "center"],
        ["text", 356, 166, "少女期の『源氏物語』への憧れ", "text", 12, "center"],
        ["text", 356, 186, "現実の厳しさと晩年の回想", "muted", 12, "center"]
      ]
    },

    // 30. 枕草子
    "jp-cls-06-makura": {
      caption: "清少納言の『枕草子』は「をかし」の美意識に貫かれ、類聚的・日記的・随想的の3章段で構成される。",
      shapes: [
        ["rect", 104, 16, 272, 46, "amber", "amber-fill"],
        ["text", 240, 32, "『枕草子』（清少納言・1000年頃）", "amber", 14, "center"],
        ["text", 240, 50, "日本最古の随筆 ／ 美意識「をかし」", "text", 12, "center"],

        ["line", 150, 62, 88, 86, "rose"],
        ["line", 240, 62, 240, 86, "blue"],
        ["line", 330, 62, 392, 86, "teal"],

        ["rect", 16, 86, 142, 114, "rose", "rose-fill"],
        ["text", 87, 106, "① 類聚的章段", "rose", 13, "center"],
        ["text", 87, 128, "同類を列挙", "text", 12, "center"],
        ["text", 87, 150, "「うつくしきもの」", "amber", 12, "center"],
        ["text", 87, 170, "「すさまじきもの」", "text", 12, "center"],
        ["text", 87, 188, "「山は」「川は」", "muted", 12, "center"],

        ["rect", 168, 86, 144, 114, "blue", "blue-fill"],
        ["text", 240, 106, "② 日記的章段", "blue", 13, "center"],
        ["text", 240, 128, "宮廷生活の記録", "text", 12, "center"],
        ["text", 240, 150, "中宮定子との機知", "amber", 12, "center"],
        ["text", 240, 170, "「香炉峰の雪」", "text", 12, "center"],
        ["text", 240, 188, "明るいサロン文化", "muted", 12, "center"],

        ["rect", 322, 86, 142, 114, "teal", "teal-fill"],
        ["text", 393, 106, "③ 随想的章段", "teal", 13, "center"],
        ["text", 393, 128, "自然・日常の感想", "text", 12, "center"],
        ["text", 393, 150, "「春はあけぼの」", "amber", 12, "center"],
        ["text", 393, 170, "夏＝夜・秋＝夕暮", "text", 12, "center"],
        ["text", 393, 188, "冬＝つとめて", "muted", 12, "center"]
      ]
    },

    // 31. 源氏物語
    "jp-cls-07-genji": {
      caption: "『源氏物語』全54帖は、光源氏の栄華（第一部）・罪と苦悩（第二部）・宇治十帖（第三部）へと深まる。",
      shapes: [
        ["text", 240, 18, "『源氏物語』（紫式部・全54帖）三部構成と「もののあはれ」", "purple", 13, "center"],

        ["rect", 16, 38, 138, 118, "rose", "rose-fill"],
        ["text", 85, 58, "第一部（33帖）", "rose", 13, "center"],
        ["text", 85, 78, "桐壺 〜 藤裏葉", "amber", 12, "center"],
        ["text", 85, 100, "光源氏の誕生と恋", "text", 12, "center"],
        ["text", 85, 120, "藤壺・若紫・須磨", "text", 12, "center"],
        ["text", 85, 140, "六条院の栄華頂点", "muted", 12, "center"],

        ["arrow", 158, 97, 170, 97, "amber"],
        ["rect", 174, 38, 134, 118, "blue", "blue-fill"],
        ["text", 241, 58, "第二部（8帖）", "blue", 13, "center"],
        ["text", 241, 78, "若菜上 〜 幻", "amber", 12, "center"],
        ["text", 241, 100, "女三の宮と柏木", "text", 12, "center"],
        ["text", 241, 120, "因果応報と老い", "text", 12, "center"],
        ["text", 241, 140, "紫の上の死・喪失", "muted", 12, "center"],

        ["arrow", 312, 97, 324, 97, "purple"],
        ["rect", 328, 38, 136, 118, "purple", "purple-fill"],
        ["text", 396, 58, "第三部（13帖）", "purple", 13, "center"],
        ["text", 396, 78, "匂宮 〜 夢浮橋", "amber", 12, "center"],
        ["text", 396, 100, "中心：宇治十帖", "rose", 12, "center"],
        ["text", 396, 120, "薫・匂宮と浮舟", "text", 12, "center"],
        ["text", 396, 140, "愛執と出家の心理", "muted", 12, "center"],

        ["rect", 36, 168, 408, 36, "teal", "teal-fill"],
        ["text", 240, 186, "本居宣長が提唱：勧善懲悪を超えた人間心理の真実＝「もののあはれ」", "teal", 12, "center"]
      ]
    },

    // 32. 大鏡・今昔物語集
    "jp-cls-08-okagami-konjaku": {
      caption: "平安後期の歴史物語『大鏡』（紀伝体・批判精神）と説話集『今昔物語集』（天竺・震旦・本朝）の対比。",
      shapes: [
        ["rect", 16, 18, 218, 184, "blue", "blue-fill"],
        ["text", 125, 38, "『大鏡』（歴史物語）", "blue", 14, "center"],
        ["text", 125, 60, "形式：紀伝体（帝紀＋列伝）", "amber", 12, "center"],
        ["text", 125, 82, "語り手：大宅世継(190歳)", "text", 12, "center"],
        ["text", 125, 100, "＆ 夏山繁樹(180歳)＋若侍", "text", 12, "center"],
        ["line", 30, 118, 220, 118, "dim"],
        ["text", 125, 136, "vs『栄花物語』（編年体・賛美）", "muted", 12, "center"],
        ["text", 125, 158, "道長の栄華を批判的に活写", "teal", 12, "center"],
        ["text", 125, 182, "四鏡：大鏡→今鏡→水鏡→増鏡", "rose", 12, "center"],

        ["rect", 246, 18, 218, 184, "amber", "amber-fill"],
        ["text", 355, 38, "『今昔物語集』（説話集）", "amber", 14, "center"],
        ["text", 355, 60, "全31巻・千余話の和漢混交文", "text", 12, "center"],

        ["rect", 262, 76, 56, 42, "rose", "rose-fill"],
        ["text", 290, 91, "天竺", "rose", 12, "center"],
        ["text", 290, 108, "インド", "muted", 12, "center"],
        ["arrow", 320, 97, 326, 97, "muted"],
        ["rect", 328, 76, 56, 42, "purple", "purple-fill"],
        ["text", 356, 91, "震旦", "purple", 12, "center"],
        ["text", 356, 108, "中国", "muted", 12, "center"],
        ["arrow", 386, 97, 392, 97, "muted"],
        ["rect", 394, 76, 56, 42, "teal", "teal-fill"],
        ["text", 422, 91, "本朝", "teal", 12, "center"],
        ["text", 422, 108, "日本", "muted", 12, "center"],

        ["text", 355, 140, "冒頭：「今は昔、…」", "text", 12, "center"],
        ["text", 355, 160, "結び：「〜となむ語り伝へたるとや」", "muted", 12, "center"],
        ["text", 355, 182, "芥川『羅生門』『鼻』の典拠", "rose", 12, "center"]
      ]
    },

    // 33. 新古今和歌集・方丈記
    "jp-cls-09-shinkokin-hojoki": {
      caption: "鎌倉前期の中世文学：『新古今和歌集』の幽玄美・本歌取りと、鴨長明『方丈記』の無常観・草庵生活。",
      shapes: [
        ["text", 240, 18, "鎌倉前期（1205〜1212年）幽玄と無常観の確立", "purple", 13, "center"],

        ["rect", 16, 36, 218, 166, "purple", "purple-fill"],
        ["text", 125, 56, "『新古今和歌集』（1205年）", "purple", 14, "center"],
        ["text", 125, 78, "後鳥羽上皇の命・藤原定家ら撰", "text", 12, "center"],
        ["text", 125, 100, "美意識：幽玄・有心（余情）", "amber", 12, "center"],
        ["text", 125, 122, "技巧：本歌取り・体言止め", "text", 12, "center"],
        ["text", 125, 142, "三句切れ・初句切れの多用", "text", 12, "center"],
        ["text", 125, 164, "歌人：西行(最多)・定家・俊成", "rose", 12, "center"],
        ["text", 125, 186, "三大和歌集：万葉→古今→新古今", "muted", 12, "center"],

        ["rect", 246, 36, 218, 166, "teal", "teal-fill"],
        ["text", 355, 56, "『方丈記』（鴨長明・1212年）", "teal", 14, "center"],
        ["text", 355, 78, "三大随筆・対句の和漢混交文", "text", 12, "center"],
        ["text", 355, 100, "「ゆく河の流れは絶えずして…」", "amber", 12, "center"],
        ["text", 355, 122, "前半：五大災厄（大火・飢饉等）", "text", 12, "center"],
        ["text", 355, 142, "後半：日野山の方丈の草庵", "text", 12, "center"],
        ["text", 355, 164, "結び：草庵への執着を自問", "rose", 12, "center"],
        ["text", 355, 186, "中世隠者文学・無常観の傑作", "muted", 12, "center"]
      ]
    },

    // 34. 平家物語・徒然草
    "jp-cls-10-heike-tsurezure": {
      caption: "軍記物語『平家物語』の盛者必衰の軌跡と、無常を受け入れ不完全の美を愛でた『徒然草』の対比。",
      shapes: [
        ["rect", 16, 18, 218, 184, "rose", "rose-fill"],
        ["text", 125, 38, "『平家物語』（軍記物語）", "rose", 14, "center"],
        ["text", 125, 58, "琵琶法師の語り・和漢混交文", "muted", 12, "center"],
        ["path", "M 36 122 Q 125 66 214 126", "amber", "transparent"],
        ["text", 64, 118, "清盛栄華", "text", 12, "center"],
        ["text", 125, 84, "盛者必衰", "amber", 12, "center"],
        ["text", 184, 118, "壇ノ浦滅亡", "rose", 12, "center"],
        ["text", 125, 146, "「祇園精舎の鐘の声、諸行無常」", "text", 12, "center"],
        ["text", 125, 168, "名段：敦盛最期・扇の的・大原御幸", "text", 12, "center"],
        ["text", 125, 188, "敵味方双方の哀愁を叙事詩化", "muted", 12, "center"],

        ["rect", 246, 18, 218, 184, "teal", "teal-fill"],
        ["text", 355, 38, "『徒然草』（兼好法師）", "teal", 14, "center"],
        ["text", 355, 58, "序段＋243段・日本三大随筆", "muted", 12, "center"],
        ["text", 355, 84, "無常の積極的肯定", "amber", 13, "center"],
        ["text", 355, 106, "「定めなきこそいみじけれ」", "text", 12, "center"],
        ["text", 355, 128, "不完全・移ろいの美", "teal", 13, "center"],
        ["text", 355, 148, "「花は盛りに、月は隈なきを…」", "text", 12, "center"],
        ["text", 355, 170, "人間洞察・教訓の名段：", "text", 12, "center"],
        ["text", 355, 188, "仁和寺にある法師・高名の木登り", "rose", 12, "center"]
      ]
    },

    // 35. 能・狂言・御伽草子・連歌
    "jp-cls-11-noh-otogi": {
      caption: "室町時代の芸能と庶民文学：能（幽玄・風姿花伝）と狂言（口語喜劇）の対比、御伽草子と連歌の広がり。",
      shapes: [
        ["text", 240, 18, "室町時代（中世後期）芸能と庶民文学の開花", "amber", 13, "center"],

        ["rect", 16, 36, 216, 94, "purple", "purple-fill"],
        ["text", 124, 56, "能（観阿弥・世阿弥）", "purple", 14, "center"],
        ["text", 124, 78, "仮面・謡と舞の歌舞劇（夢幻能）", "text", 12, "center"],
        ["text", 124, 98, "『風姿花伝』：「秘すれば花」", "amber", 12, "center"],
        ["text", 124, 118, "美意識：幽玄・シテとワキ", "muted", 12, "center"],

        ["rect", 248, 36, 216, 94, "rose", "rose-fill"],
        ["text", 356, 56, "狂言（庶民の対話喜劇）", "rose", 14, "center"],
        ["text", 356, 78, "原則素面・室町口語の科白劇", "text", 12, "center"],
        ["text", 356, 98, "権威を笑い飛ばす風刺と機知", "amber", 12, "center"],
        ["text", 356, 118, "名作：『附子』『柿山伏』『棒縛』", "muted", 12, "center"],

        ["rect", 16, 144, 216, 58, "teal", "teal-fill"],
        ["text", 124, 164, "御伽草子（絵入り短編）", "teal", 13, "center"],
        ["text", 124, 186, "一寸法師・浦島太郎・物くさ太郎", "text", 12, "center"],

        ["rect", 248, 144, 216, 58, "blue", "blue-fill"],
        ["text", 356, 164, "連歌（宗祇）→ 俳諧の連歌", "blue", 13, "center"],
        ["text", 356, 186, "共同創作 → 江戸の芭蕉俳諧へ", "text", 12, "center"]
      ]
    },

    // 36. 江戸の古典文学
    "jp-cls-12-edo-classics": {
      caption: "江戸文学は前期（元禄・上方：芭蕉・西鶴・近松）と後期（化政・江戸：蕪村・一茶・秋成・宣長）で一望する。",
      shapes: [
        ["text", 240, 18, "江戸時代（近世）出版文化と町人文学の二大展開", "amber", 13, "center"],

        ["rect", 16, 36, 216, 166, "rose", "rose-fill"],
        ["text", 124, 56, "前期：元禄文化（上方中心）", "rose", 13, "center"],
        ["text", 124, 80, "① 松尾芭蕉（蕉風俳諧）", "amber", 12, "center"],
        ["text", 124, 98, "『おくのほそ道』わびさび・不易流行", "text", 12, "center"],
        ["text", 124, 122, "② 井原西鶴（浮世草子）", "amber", 12, "center"],
        ["text", 124, 140, "『日本永代蔵』『好色一代男』", "text", 12, "center"],
        ["text", 124, 164, "③ 近松門左衛門（浄瑠璃）", "amber", 12, "center"],
        ["text", 124, 182, "『曽根崎心中』義理と人情", "text", 12, "center"],

        ["arrow", 234, 118, 244, 118, "muted"],

        ["rect", 248, 36, 216, 166, "teal", "teal-fill"],
        ["text", 356, 56, "後期：化政期（江戸中心）", "teal", 13, "center"],
        ["text", 356, 80, "俳諧：与謝蕪村・小林一茶", "amber", 12, "center"],
        ["text", 356, 98, "絵画美（蕪村）／ 庶民愛（一茶）", "text", 12, "center"],
        ["text", 356, 122, "近世小説：読本・滑稽本", "amber", 12, "center"],
        ["text", 356, 140, "上田秋成『雨月物語』・馬琴・一九", "text", 12, "center"],
        ["text", 356, 164, "国学：賀茂真淵・本居宣長", "amber", 12, "center"],
        ["text", 356, 182, "『古事記伝』『玉勝間』もののあはれ", "text", 12, "center"]
      ]
    },

    // ==================== 古文文法（8図） ====================

    // 37. 歴史的仮名遣い
    "jp-cgram-kana": {
      caption: "歴史的仮名遣いの4大変換ルール（ハ行転呼・ゐゑを・拗音濁音・母音＋う/ふ長音）を一覧化。",
      shapes: [
        ["text", 240, 18, "歴史的仮名遣い → 現代仮名遣い 4大ルール", "teal", 13, "center"],

        ["rect", 16, 34, 218, 76, "rose", "rose-fill"],
        ["text", 125, 52, "① ハ行転呼（語中・語尾）", "rose", 13, "center"],
        ["text", 125, 74, "はひふへほ → わいうえお", "text", 12, "center"],
        ["text", 125, 94, "例：かは→かわ ／ おもふ→おもう", "muted", 12, "center"],

        ["rect", 246, 34, 218, 76, "blue", "blue-fill"],
        ["text", 355, 52, "② ゐ・ゑ・を と ぢ・づ・くわ", "blue", 13, "center"],
        ["text", 355, 74, "ゐ→い・ゑ→え・を→お(助詞除く)", "text", 12, "center"],
        ["text", 355, 94, "ぢ→じ・づ→ず・くわ→か", "muted", 12, "center"],

        ["rect", 16, 122, 448, 82, "amber", "amber-fill"],
        ["text", 240, 140, "③ 長音（母音＋う・ふ）の変換法則", "amber", 13, "center"],
        ["text", 94, 164, "ア段＋う・ふ → オー", "rose", 12, "center"],
        ["text", 94, 186, "やうやう → ようよう", "text", 12, "center"],
        ["text", 240, 164, "イ段＋う・ふ → ユー", "teal", 12, "center"],
        ["text", 240, 186, "いふ → ゆう", "text", 12, "center"],
        ["text", 384, 164, "エ段＋う・ふ → ヨー", "purple", 12, "center"],
        ["text", 384, 186, "けふ→きょう・てふ→ちょう", "text", 12, "center"]
      ]
    },

    // 38. 古文用言の活用
    "jp-cgram-yogen": {
      caption: "古文動詞9種は「変格4種＋上・下一段の限定語」を先に覚え、残りを「ず」の直前で3択判定する。",
      shapes: [
        ["text", 240, 18, "古文用言の全体マップ（動詞9種・形容詞・形容動詞）", "amber", 13, "center"],

        ["rect", 16, 34, 224, 96, "rose", "rose-fill"],
        ["text", 128, 52, "① 先に暗記する限定動詞（6種）", "rose", 13, "center"],
        ["text", 128, 72, "カ変：来 ／ サ変：す・おはす", "text", 12, "center"],
        ["text", 128, 90, "ナ変：死ぬ・往ぬ ／ 下一段：蹴る", "text", 12, "center"],
        ["text", 128, 108, "ラ変：あり・をり・はべり・いまそかり", "amber", 12, "center"],
        ["text", 128, 122, "上一段：ひ・い・き・に・み・ゐる", "muted", 12, "center"],

        ["rect", 250, 34, 214, 96, "blue", "blue-fill"],
        ["text", 357, 52, "② 残りは「〜ず」で3択！", "blue", 13, "center"],
        ["text", 357, 74, "ア段＋ず→四段(a-i-u-u-e-e)", "text", 12, "center"],
        ["text", 357, 94, "イ段＋ず→上二段(i-i-u-uru…)", "text", 12, "center"],
        ["text", 357, 114, "エ段＋ず→下二段(e-e-u-uru…)", "text", 12, "center"],

        ["rect", 16, 142, 224, 62, "teal", "teal-fill"],
        ["text", 128, 160, "形容詞（ク活用・シク活用）", "teal", 13, "center"],
        ["text", 128, 180, "本活用(く・し・き・けれ)＋カリ活用", "text", 12, "center"],
        ["text", 128, 196, "※助動詞に続くときはカリ活用", "muted", 12, "center"],

        ["rect", 250, 142, 214, 62, "purple", "purple-fill"],
        ["text", 357, 160, "形容動詞（ナリ・タリ活用）", "purple", 13, "center"],
        ["text", 357, 180, "ナリ：なら・なり/に・なり・なる…", "text", 12, "center"],
        ["text", 357, 196, "タリ(漢語)：たら・たり/と・たり…", "muted", 12, "center"]
      ]
    },

    // 39. 重要古文助動詞①
    "jp-cgram-aux1": {
      caption: "過去（き・けり）・完了（つ・ぬ・たり・り）・推量（む・べし・らむ・けむ等）の接続と意味の整理。",
      shapes: [
        ["text", 240, 18, "古文助動詞①：過去・完了・推量の接続と核心", "rose", 13, "center"],

        ["rect", 16, 36, 144, 164, "blue", "blue-fill"],
        ["text", 88, 56, "過去（連用形）", "blue", 13, "center"],
        ["text", 88, 82, "き（直接体験）", "amber", 13, "center"],
        ["text", 88, 102, "せ○きししか○", "text", 12, "center"],
        ["line", 28, 118, 148, 118, "dim"],
        ["text", 88, 136, "けり（伝聞・物語）", "amber", 13, "center"],
        ["text", 88, 156, "○けりけりけるけれ", "text", 12, "center"],
        ["text", 88, 178, "和歌・会話は「詠嘆」", "rose", 12, "center"],

        ["rect", 168, 36, 144, 164, "teal", "teal-fill"],
        ["text", 240, 56, "完了・存続", "teal", 13, "center"],
        ["text", 240, 82, "つ・ぬ（連用形）", "amber", 13, "center"],
        ["text", 240, 102, "完了／強意(てむ・なむ)", "text", 12, "center"],
        ["line", 180, 118, 300, 118, "dim"],
        ["text", 240, 136, "たり(連用)・り", "amber", 12, "center"],
        ["text", 240, 156, "り＝サ変未然・四段已然", "text", 12, "center"],
        ["text", 240, 178, "完了 ＋ 存続(〜ている)", "teal", 12, "center"],

        ["rect", 320, 36, 144, 164, "purple", "purple-fill"],
        ["text", 392, 56, "推量グループ", "purple", 13, "center"],
        ["text", 392, 82, "む（未然形）", "amber", 13, "center"],
        ["text", 392, 102, "推・意・勧・仮・婉曲", "text", 12, "center"],
        ["line", 332, 118, 452, 118, "dim"],
        ["text", 392, 136, "べし（終止形※）", "amber", 13, "center"],
        ["text", 392, 156, "スイカトメヨウ(6意味)", "text", 12, "center"],
        ["text", 392, 178, "らむ・けむ・らし・めり", "muted", 12, "center"]
      ]
    },

    // 40. 重要古文助動詞②
    "jp-cgram-aux2": {
      caption: "打消（ず・じ・まじ）・る/らる・す/さす/しむ・断定と伝聞の「なり」を接続ルールで整理。",
      shapes: [
        ["rect", 16, 18, 218, 86, "rose", "rose-fill"],
        ["text", 125, 36, "打消（ず・じ・まじ）", "rose", 13, "center"],
        ["text", 125, 58, "ず(未然)：単純打消（ず・ぬ・ね）", "text", 12, "center"],
        ["text", 125, 76, "じ(未然)：むの打消（推量/意志）", "text", 12, "center"],
        ["text", 125, 94, "まじ(終止)：べしの打消（不可能等）", "muted", 12, "center"],

        ["rect", 246, 18, 218, 86, "blue", "blue-fill"],
        ["text", 355, 36, "る・らる（未然形接続）", "blue", 13, "center"],
        ["text", 355, 58, "下に打消あり → 可能", "amber", 12, "center"],
        ["text", 355, 76, "心情動詞(思ふ等) → 自発", "teal", 12, "center"],
        ["text", 355, 94, "貴人主語→尊敬 ／ 被害→受身", "text", 12, "center"],

        ["rect", 16, 116, 218, 86, "purple", "purple-fill"],
        ["text", 125, 134, "す・さす・しむ（未然形）", "purple", 13, "center"],
        ["text", 125, 158, "下に尊敬語(たまふ等)あり", "amber", 12, "center"],
        ["text", 125, 176, "→ 尊敬（最高敬語）", "rose", 12, "center"],
        ["text", 125, 194, "下に尊敬語なし → 使役", "teal", 12, "center"],

        ["rect", 246, 116, 218, 86, "teal", "teal-fill"],
        ["text", 355, 134, "「なり」の2大識別（接続で決定）", "teal", 13, "center"],
        ["text", 355, 158, "体言・連体形＋なり → 断定・存在", "amber", 12, "center"],
        ["text", 355, 178, "終止形(ラ変連体)＋なり→伝聞推定", "rose", 12, "center"],
        ["text", 355, 196, "※音・声の気配があれば推定！", "muted", 12, "center"]
      ]
    },

    // 41. 頻出の識別（ぬ・ね・に・なり・る・なむ）
    "jp-cgram-shikibetsu": {
      caption: "古文入試の最頻出識別「ぬ・ね」「に」「なむ」は、直前の活用形を見るだけで一瞬で仕分けられる。",
      shapes: [
        ["text", 240, 18, "最頻出識別フロー：まず直前の活用形をチェック！", "amber", 13, "center"],

        ["rect", 16, 34, 218, 76, "rose", "rose-fill"],
        ["text", 125, 52, "「ぬ・ね」の識別", "rose", 13, "center"],
        ["text", 125, 74, "未然形 ＋ ぬ・ね → 打消「ず」", "text", 12, "center"],
        ["text", 125, 94, "連用形 ＋ ぬ・ね → 完了「ぬ」", "teal", 12, "center"],

        ["rect", 246, 34, 218, 76, "blue", "blue-fill"],
        ["text", 355, 52, "「に」の識別", "blue", 13, "center"],
        ["text", 355, 74, "連用形＋に＋き/けり/たり/て→完了", "teal", 12, "center"],
        ["text", 355, 94, "体言＋に＋あり/て → 断定「なり」", "amber", 12, "center"],

        ["rect", 16, 122, 448, 82, "purple", "purple-fill"],
        ["text", 240, 140, "「なむ」の3大識別（直前の形と文中の位置）", "purple", 13, "center"],
        ["text", 92, 164, "未然形 ＋ なむ(文末)", "rose", 12, "center"],
        ["text", 92, 186, "他への願望（終助詞）", "text", 12, "center"],
        ["text", 240, 164, "連用形 ＋ なむ(文末)", "teal", 12, "center"],
        ["text", 240, 186, "強意「ぬ」＋推量「む」", "text", 12, "center"],
        ["text", 388, 164, "体言・助詞等＋なむ(文中)", "amber", 12, "center"],
        ["text", 388, 186, "強調の係助詞(→連体形)", "text", 12, "center"]
      ]
    },

    // 42. 係り結びの法則
    "jp-cgram-kakarimusubi": {
      caption: "係助詞「ぞ・なむ・や・か」は連体形、「こそ」は已然形で結ぶ。結びの省略・流れと逆接用法に注意。",
      shapes: [
        ["text", 240, 18, "係り結びの法則と2つの例外", "amber", 13, "center"],

        ["rect", 20, 36, 184, 52, "blue", "blue-fill"],
        ["text", 112, 54, "ぞ・なむ（強意）", "blue", 13, "center"],
        ["text", 112, 74, "や・か（疑問・反語）", "text", 12, "center"],

        ["arrow", 208, 62, 294, 62, "blue"],
        ["text", 251, 48, "係り結び", "blue", 12, "center"],

        ["rect", 298, 36, 162, 52, "teal", "teal-fill"],
        ["text", 379, 54, "結び：連体形", "teal", 14, "center"],
        ["text", 379, 74, "例：花ぞ咲きける。", "muted", 12, "center"],

        ["rect", 20, 98, 184, 44, "rose", "rose-fill"],
        ["text", 112, 120, "こそ（強い強調）", "rose", 14, "center"],

        ["arrow", 208, 120, 294, 120, "rose"],
        ["rect", 298, 98, 162, 44, "amber", "amber-fill"],
        ["text", 379, 113, "結び：已然形", "amber", 14, "center"],
        ["text", 379, 132, "こそ〜已然形、＝逆接！", "rose", 12, "center"],

        ["rect", 20, 154, 214, 50, "purple", "purple-fill"],
        ["text", 127, 171, "例外① 結びの省略", "purple", 12, "center"],
        ["text", 127, 191, "「〜にこそ(あれ)」「〜とぞ(言ふ)」", "text", 12, "center"],

        ["rect", 246, 154, 214, 50, "dim", "transparent"],
        ["text", 353, 171, "例外② 結びの流れ", "teal", 12, "center"],
        ["text", 353, 191, "接続助詞（ば・ど・を等）で文が続く", "text", 12, "center"]
      ]
    },

    // 43. 古文の敬語と二方面敬語
    "jp-cgram-keigo": {
      caption: "尊敬語（動作主へ）・謙譲語（受け手へ）・丁寧語（聞き手へ）の敬意の矢印と、二方面敬語の仕組み。",
      shapes: [
        ["text", 240, 18, "古文敬語の「敬意の方向」と二方面敬語", "amber", 13, "center"],

        ["rect", 16, 36, 142, 74, "rose", "rose-fill"],
        ["text", 87, 54, "尊敬語", "rose", 14, "center"],
        ["text", 87, 74, "動作主（主語）↑", "amber", 12, "center"],
        ["text", 87, 94, "たまふ(四段)・おはす", "text", 12, "center"],

        ["rect", 169, 36, 142, 74, "blue", "blue-fill"],
        ["text", 240, 54, "謙譲語", "blue", 14, "center"],
        ["text", 240, 74, "受け手（目的語）↑", "amber", 12, "center"],
        ["text", 240, 94, "奉る・申す・たまふ下二", "text", 12, "center"],

        ["rect", 322, 36, 142, 74, "teal", "teal-fill"],
        ["text", 393, 54, "丁寧語", "teal", 14, "center"],
        ["text", 393, 74, "聞き手・読者 ↑", "amber", 12, "center"],
        ["text", 393, 94, "はべり・さぶらふ", "text", 12, "center"],

        ["rect", 16, 124, 448, 80, "purple", "purple-fill"],
        ["text", 240, 142, "二方面敬語の例：「源氏の君、帝に文を奉りたまふ。」", "purple", 13, "center"],

        ["text", 104, 168, "奉り（謙譲語）", "blue", 12, "center"],
        ["text", 104, 188, "作者 → 帝（受け手）へ", "text", 12, "center"],
        ["text", 240, 178, "＋", "amber", 15, "center"],
        ["text", 374, 168, "たまふ（四段・尊敬語）", "rose", 12, "center"],
        ["text", 374, 188, "作者 → 源氏の君（動作主）へ", "text", 12, "center"]
      ]
    },

    // 44. 和歌の修辞法
    "jp-cgram-waka": {
      caption: "枕詞・序詞の導き方と、1語に2義を重ねる掛詞、関連語を響かせる縁語・本歌取りの仕組み。",
      shapes: [
        ["rect", 16, 16, 218, 84, "blue", "blue-fill"],
        ["text", 125, 34, "枕詞 vs 序詞", "blue", 13, "center"],
        ["text", 125, 56, "枕詞：原則5音・固定の語へ", "amber", 12, "center"],
        ["text", 125, 74, "（あしひきの→山／ちはやぶる→神）", "muted", 12, "center"],
        ["text", 125, 92, "序詞：7音以上・自由な導き", "teal", 12, "center"],

        ["rect", 246, 16, 218, 84, "purple", "purple-fill"],
        ["text", 355, 34, "縁語・本歌取り・体言止め", "purple", 13, "center"],
        ["text", 355, 56, "縁語：関連語（衣・裁つ・着る）", "text", 12, "center"],
        ["text", 355, 74, "本歌取り：古歌を重ねて余情創出", "amber", 12, "center"],
        ["text", 355, 92, "折句：各句頭に語を織り込む", "muted", 12, "center"],

        ["rect", 16, 114, 448, 90, "rose", "rose-fill"],
        ["text", 240, 132, "掛詞（1語に2つの意味を掛ける二重視覚）", "rose", 13, "center"],

        ["rect", 34, 146, 126, 46, "amber", "amber-fill"],
        ["text", 97, 162, "表の意味①", "amber", 12, "center"],
        ["text", 97, 180, "長雨（ながめ）", "text", 12, "center"],

        ["circle", 240, 169, 26, "rose", "rose-fill"],
        ["text", 240, 169, "ながめ", "text", 13, "center"],
        ["arrow", 164, 169, 210, 169, "amber"],
        ["arrow", 316, 169, 270, 169, "teal"],

        ["rect", 320, 146, 126, 46, "teal", "teal-fill"],
        ["text", 383, 162, "裏の意味②", "teal", 12, "center"],
        ["text", 383, 180, "物思いの眺め", "text", 12, "center"]
      ]
    },

    // ==================== 漢文（6図） ====================

    // 45. 返り点と書き下し文
    "jp-kan-kaeriten": {
      caption: "返り点（レ点 ＜ 一二点 ＜ 上下点 ＜ 甲乙点）の階層と、一レ点を含む実際の訓読パス。",
      shapes: [
        ["text", 240, 18, "漢文の返り点：読む順番のパス（左から右へ展開図）", "amber", 13, "center"],

        ["rect", 18, 36, 198, 96, "rose", "rose-fill"],
        ["text", 117, 54, "レ点（直下から1字返る）", "rose", 12, "center"],
        ["rect", 36, 70, 42, 34, "dim", "transparent"],
        ["text", 53, 87, "不", "text", 15, "center"],
        ["text", 68, 96, "レ", "rose", 12, "center"],
        ["rect", 96, 70, 42, 34, "dim", "transparent"],
        ["text", 113, 87, "知", "text", 15, "center"],
        ["text", 128, 96, "レ", "rose", 12, "center"],
        ["rect", 156, 70, 42, 34, "dim", "transparent"],
        ["text", 177, 87, "之", "text", 15, "center"],
        ["text", 117, 118, "①之→②知→③不（知らず）", "amber", 12, "center"],

        ["rect", 228, 36, 236, 96, "teal", "teal-fill"],
        ["text", 346, 54, "一二点・上下点（大きく返る）", "teal", 12, "center"],
        ["text", 254, 86, "能", "text", 15, "center"],
        ["text", 268, 98, "下", "purple", 12, "center"],
        ["text", 300, 86, "読", "text", 15, "center"],
        ["text", 314, 98, "二", "teal", 12, "center"],
        ["text", 350, 86, "其", "text", 15, "center"],
        ["text", 398, 86, "書", "text", 15, "center"],
        ["text", 414, 98, "一上", "amber", 12, "center"],
        ["text", 346, 118, "①其→②書→③読→④能（読む能ふ）", "text", 12, "center"],

        ["rect", 18, 146, 446, 58, "blue", "blue-fill"],
        ["text", 240, 165, "階層：レ点 ＜ 一二点 ＜ 上下点 ＜ 甲乙点（一レ点＝直下→一レ→二）", "blue", 12, "center"],
        ["text", 240, 187, "書き下し：助詞・助動詞はひらがな(歴史的仮名遣い)、置字は省く", "text", 12, "center"]
      ]
    },

    // 46. 再読文字
    "jp-kan-saidoku": {
      caption: "再読文字は「①上から副詞として読む → ②下から返って助動詞として読む」の2回読みが鉄則。",
      shapes: [
        ["rect", 16, 16, 448, 44, "amber", "amber-fill"],
        ["text", 240, 31, "再読文字：①1回目(上から副詞) → 下を読む → ②2回目(返って助動詞)", "amber", 12, "center"],
        ["text", 240, 49, "書き下し文：1回目は漢字＋送り仮名、2回目はすべてひらがな！", "text", 12, "center"],

        ["rect", 16, 72, 142, 60, "rose", "rose-fill"],
        ["text", 87, 92, "未(いまダ〜ず)", "rose", 12, "center"],
        ["text", 87, 114, "まだ〜ない", "text", 12, "center"],

        ["rect", 169, 72, 142, 60, "purple", "purple-fill"],
        ["text", 240, 92, "将・且(まさニ〜んとす)", "purple", 12, "center"],
        ["text", 240, 114, "まさに〜しようとする", "text", 12, "center"],

        ["rect", 322, 72, 142, 60, "teal", "teal-fill"],
        ["text", 393, 92, "猶・由(なホ〜のごとし)", "teal", 12, "center"],
        ["text", 393, 114, "ちょうど〜のようだ", "text", 12, "center"],

        ["rect", 16, 144, 448, 60, "blue", "blue-fill"],
        ["text", 240, 162, "2回目が「〜べし」で返る重要4字", "blue", 13, "center"],
        ["text", 104, 186, "当・応：まさニ〜べし", "amber", 12, "center"],
        ["text", 252, 186, "宜：よろシク〜べし", "teal", 12, "center"],
        ["text", 392, 186, "須：すべカラク〜べし", "rose", 12, "center"]
      ]
    },

    // 47. 漢文の否定と疑問・反語
    "jp-kan-neg-q": {
      caption: "「不＋副詞（部分否定）」と「副詞＋不（全部否定）」の語順対比、二重否定と反語マーカーの整理。",
      shapes: [
        ["rect", 16, 16, 218, 92, "rose", "rose-fill"],
        ["text", 125, 34, "部分否定【不 ＋ 副詞】", "rose", 13, "center"],
        ["text", 125, 58, "不レ必（必ずしも〜ず）", "amber", 13, "center"],
        ["text", 125, 78, "不レ常（常には〜ず）", "text", 12, "center"],
        ["text", 125, 96, "「〜とは限らない」", "muted", 12, "center"],

        ["rect", 246, 16, 218, 92, "blue", "blue-fill"],
        ["text", 355, 34, "全部否定【副詞 ＋ 不】", "blue", 13, "center"],
        ["text", 355, 58, "必不（必ず〜ず）", "amber", 13, "center"],
        ["text", 355, 78, "常不（常に〜ず）", "text", 12, "center"],
        ["text", 355, 96, "「決して〜ない」", "muted", 12, "center"],

        ["rect", 16, 120, 218, 84, "teal", "teal-fill"],
        ["text", 125, 138, "二重否定 ＝ 強い肯定", "teal", 13, "center"],
        ["text", 125, 160, "無レ不〜（〜ざるはなし）", "text", 12, "center"],
        ["text", 125, 180, "不レ得レ不〜（〜ざるを得ず）", "text", 12, "center"],
        ["text", 125, 196, "否定×否定で「必ず〜・すべて〜」", "muted", 12, "center"],

        ["rect", 246, 120, 218, 84, "purple", "purple-fill"],
        ["text", 355, 138, "疑問 vs 反語（鉄板目印）", "purple", 13, "center"],
        ["text", 355, 160, "豈〜哉（あに〜んや）", "amber", 13, "center"],
        ["text", 355, 180, "安・焉・何ぞ〜んや（反語多し）", "text", 12, "center"],
        ["text", 355, 196, "「どうして〜か、いや〜ない」", "rose", 12, "center"]
      ]
    },

    // 48. 漢文の重要句法6種
    "jp-kan-syntax": {
      caption: "入試漢文の6大重要句法（使役・受身・比較・抑揚・限定・仮定）の型と書き下しパターン。",
      shapes: [
        ["text", 240, 18, "漢文6大重要句法の型と書き下し", "amber", 13, "center"],

        ["rect", 16, 34, 144, 78, "rose", "rose-fill"],
        ["text", 88, 52, "① 使役", "rose", 13, "center"],
        ["text", 88, 74, "使・令・教 A V", "amber", 12, "center"],
        ["text", 88, 94, "AをしてVしむ", "text", 12, "center"],

        ["rect", 168, 34, 144, 78, "blue", "blue-fill"],
        ["text", 240, 52, "② 受身", "blue", 13, "center"],
        ["text", 240, 74, "見・被 V ／ 為A所V", "amber", 12, "center"],
        ["text", 240, 94, "Vらる／AのV所となる", "text", 12, "center"],

        ["rect", 320, 34, 144, 78, "teal", "teal-fill"],
        ["text", 392, 52, "③ 比較・選択", "teal", 13, "center"],
        ["text", 392, 74, "A 不レ如 B（A＜B）", "amber", 12, "center"],
        ["text", 392, 94, "寧A無B（むしろA）", "text", 12, "center"],

        ["rect", 16, 124, 144, 78, "purple", "purple-fill"],
        ["text", 88, 142, "④ 抑揚", "purple", 13, "center"],
        ["text", 88, 164, "A且〜、況B乎", "amber", 12, "center"],
        ["text", 88, 184, "いはんやBをや", "text", 12, "center"],

        ["rect", 168, 124, 144, 78, "amber", "amber-fill"],
        ["text", 240, 142, "⑤ 限定・累加", "amber", 13, "center"],
        ["text", 240, 164, "唯〜耳・而已", "text", 12, "center"],
        ["text", 240, 184, "ただ〜のみ（不唯亦）", "text", 12, "center"],

        ["rect", 320, 124, 144, 78, "rose", "rose-fill"],
        ["text", 392, 142, "⑥ 仮定", "rose", 13, "center"],
        ["text", 392, 164, "若・如（もし〜ば）", "amber", 12, "center"],
        ["text", 392, 184, "縦・雖（たとひ〜とも）", "text", 12, "center"]
      ]
    },

    // 49. 漢詩の形式
    "jp-kan-kanshi-form": {
      caption: "近体詩（絶句4句・律詩8句）の起承転結、押韻位置（五言 vs 七言）、律詩の対句位置を図解。",
      shapes: [
        ["rect", 16, 18, 206, 184, "rose", "rose-fill"],
        ["text", 119, 38, "絶句（全4句：起承転結）", "rose", 13, "center"],
        ["text", 68, 66, "1 起句", "text", 12, "center"],
        ["text", 156, 66, "七言は押韻○", "amber", 12, "center"],
        ["text", 68, 94, "2 承句", "text", 12, "center"],
        ["text", 156, 94, "五・七言 押韻◎", "teal", 12, "center"],
        ["text", 68, 122, "3 転句", "amber", 12, "center"],
        ["text", 156, 122, "場面・視点の転換", "muted", 12, "center"],
        ["text", 68, 150, "4 結句", "text", 12, "center"],
        ["text", 156, 150, "五・七言 押韻◎", "teal", 12, "center"],
        ["text", 119, 182, "五言＝20字 ／ 七言＝28字", "text", 12, "center"],

        ["rect", 236, 18, 228, 184, "blue", "blue-fill"],
        ["text", 350, 38, "律詩（全8句・4聯と対句）", "blue", 13, "center"],

        ["rect", 252, 54, 196, 26, "dim", "transparent"],
        ["text", 350, 67, "1・2句 首聯（2句末押韻）", "text", 12, "center"],

        ["rect", 252, 86, 196, 28, "amber", "amber-fill"],
        ["text", 350, 100, "3・4句 頷聯【対句】（4句末押韻）", "amber", 12, "center"],

        ["rect", 252, 120, 196, 28, "teal", "teal-fill"],
        ["text", 350, 134, "5・6句 頸聯【対句】（6句末押韻）", "teal", 12, "center"],

        ["rect", 252, 154, 196, 26, "dim", "transparent"],
        ["text", 350, 167, "7・8句 尾聯（8句末押韻）", "text", 12, "center"],

        ["text", 350, 192, "五言＝40字 ／ 七言＝56字", "muted", 12, "center"]
      ]
    },

    // 50. 教科書の定番漢詩
    "jp-kan-kanshi-works": {
      caption: "盛唐を代表する4大定番漢詩（杜甫・李白・孟浩然・王維）の称号・詩型・押韻・主題の対比。",
      shapes: [
        ["text", 240, 18, "盛唐 4大定番漢詩の比較マップ", "amber", 13, "center"],

        ["rect", 16, 34, 218, 78, "rose", "rose-fill"],
        ["text", 125, 52, "杜甫（詩聖）『春望』五言律詩", "rose", 12, "center"],
        ["text", 125, 74, "国破れて山河在り（対比＋対句）", "text", 12, "center"],
        ["text", 125, 94, "押韻：深・心・金・簪 ／ 憂国と老い", "muted", 12, "center"],

        ["rect", 246, 34, 218, 78, "blue", "blue-fill"],
        ["text", 355, 52, "李白（詩仙）『静夜思』五言絶句", "blue", 12, "center"],
        ["text", 355, 74, "月光を霜と見誤り故郷を思う", "text", 12, "center"],
        ["text", 355, 94, "押韻：光・霜・郷 ／ 望郷の情", "muted", 12, "center"],

        ["rect", 16, 124, 218, 78, "teal", "teal-fill"],
        ["text", 125, 142, "孟浩然『春暁』五言絶句", "teal", 12, "center"],
        ["text", 125, 164, "春眠暁を覚えず・花落つる多少", "text", 12, "center"],
        ["text", 125, 184, "押韻：暁・鳥・少 ／ 惜春の情", "muted", 12, "center"],

        ["rect", 246, 124, 218, 78, "purple", "purple-fill"],
        ["text", 355, 142, "王維（詩仏）『送元二使安西』七言絶句", "purple", 12, "center"],
        ["text", 355, 164, "朝雨の青柳と「更に尽くせ一杯の酒」", "text", 12, "center"],
        ["text", 355, 184, "押韻：塵・新・人 ／ 切ない送別", "muted", 12, "center"]
      ]
    }
  });
}
