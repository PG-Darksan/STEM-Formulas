"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // 1. CO₂ の状態図（三重点・臨界点・1 atm の昇華ライン）
    "term-chemistry-phase-pressure": {
      caption: "二酸化炭素（CO₂）の状態図。三重点が 5.1 atm（> 1 atm）にあるため、1 atm のドライアイスは液体を経ず −78.5 ℃ で直接昇華する。",
      shapes: [
        // 座標軸
        ["arrow", 58, 188, 448, 188, "muted"],
        ["arrow", 58, 188, 58, 18, "muted"],
        ["text", 456, 188, "T", "text", 13, "left"],
        ["text", 58, 12, "P", "text", 13, "center"],
        // 領域の色塗り（淡く領域感を出す）
        ["path", "M 58 188 L 76 178 Q 146 164 206 126 Q 220 78 238 28 L 58 28 Z", "transparent", "blue-fill"],
        ["path", "M 206 126 Q 220 78 238 28 L 364 28 L 364 54 Q 290 104 206 126 Z", "transparent", "purple-fill"],
        // 3つの相境界（すべて三重点 (206, 126) に正確に収束）
        // 昇華曲線（固-気）
        ["path", "M 76 178 Q 146 164 206 126", "amber", "transparent"],
        // 融解曲線（固-液：CO₂は右上がり）
        ["path", "M 206 126 Q 220 78 238 28", "blue", "transparent"],
        // 蒸気圧曲線（液-気：三重点→臨界点）
        ["path", "M 206 126 Q 290 104 364 54", "purple", "transparent"],
        // 1 atm の水平破線（三重点より下！）
        ["dash", 58, 153, 434, 153, "green"],
        ["text", 52, 153, "1 atm", "green", 11, "right"],
        // 昇華点 (−78.5 ℃, 1 atm) の交点マーカー (156, 153)
        ["dash", 156, 153, 156, 188, "green"],
        ["circle", 156, 153, 4, "green", "green"],
        ["text", 156, 200, "−78.5℃ (昇華)", "green", 11, "center"],
        // 三重点の補助破線とマーカー
        ["dash", 58, 126, 206, 126, "dim"],
        ["text", 52, 126, "5.1", "muted", 11, "right"],
        ["circle", 206, 126, 5, "red", "red"],
        ["text", 216, 136, "三重点 (−56.6℃, 5.1 atm)", "red", 11, "left"],
        // 臨界点マーカー
        ["circle", 364, 54, 5, "amber", "amber"],
        ["text", 364, 34, "臨界点 (31.1℃, 73 atm)", "amber", 11, "center"],
        // 三態ラベル
        ["text", 124, 78, "固体", "blue", 15, "center"],
        ["text", 282, 66, "液体", "purple", 15, "center"],
        ["text", 358, 168, "気体", "amber", 15, "center"],
        ["text", 422, 80, "超臨界流体", "muted", 11, "center"]
      ]
    },

    // 2. 単位格子中の粒子数（体心立方 bcc vs 面心立方 fcc）
    "chemistry-unit-cell-count": {
      caption: "体心立方格子（Z = 2）と面心立方格子（Z = 4）の単位格子。頂点は 1/8、面心は 1/2、体心は 1 個として数える。",
      shapes: [
        // 左：体心立方格子（bcc）
        ["text", 120, 22, "体心立方格子 (bcc)  Z = 2", "blue", 13, "center"],
        // 奥面
        ["dash", 96, 54, 174, 54, "dim"],
        ["dash", 96, 54, 96, 132, "dim"],
        ["dash", 96, 132, 174, 132, "dim"],
        ["line", 174, 54, 174, 132, "dim"],
        // 奥と手前の接続
        ["line", 68, 82, 96, 54, "muted"],
        ["line", 146, 82, 174, 54, "muted"],
        ["dash", 68, 160, 96, 132, "dim"],
        ["line", 146, 160, 174, 132, "muted"],
        // 手前面
        ["rect", 68, 82, 78, 78, "blue", "transparent"],
        // 頂点 8 個（1/8）
        ["circle", 96, 54, 5, "blue", "blue-fill"],
        ["circle", 174, 54, 5, "blue", "blue-fill"],
        ["circle", 96, 132, 5, "blue", "blue-fill"],
        ["circle", 174, 132, 5, "blue", "blue-fill"],
        ["circle", 68, 82, 5, "blue", "blue"],
        ["circle", 146, 82, 5, "blue", "blue"],
        ["circle", 68, 160, 5, "blue", "blue"],
        ["circle", 146, 160, 5, "blue", "blue"],
        // 体心 1 個
        ["circle", 121, 107, 7, "amber", "amber"],
        ["text", 120, 184, "頂点 8×1/8 + 体心 1 = 2個", "text", 11, "center"],

        // 右：面心立方格子（fcc）
        ["text", 356, 22, "面心立方格子 (fcc)  Z = 4", "purple", 13, "center"],
        ["dash", 332, 54, 410, 54, "dim"],
        ["dash", 332, 54, 332, 132, "dim"],
        ["dash", 332, 132, 410, 132, "dim"],
        ["line", 410, 54, 410, 132, "dim"],
        ["line", 304, 82, 332, 54, "muted"],
        ["line", 382, 82, 410, 54, "muted"],
        ["dash", 304, 160, 332, 132, "dim"],
        ["line", 382, 160, 410, 132, "muted"],
        ["rect", 304, 82, 78, 78, "purple", "transparent"],
        // 頂点 8 個
        ["circle", 332, 54, 4.5, "purple", "purple-fill"],
        ["circle", 410, 54, 4.5, "purple", "purple-fill"],
        ["circle", 332, 132, 4.5, "purple", "purple-fill"],
        ["circle", 410, 132, 4.5, "purple", "purple-fill"],
        ["circle", 304, 82, 4.5, "purple", "purple"],
        ["circle", 382, 82, 4.5, "purple", "purple"],
        ["circle", 304, 160, 4.5, "purple", "purple"],
        ["circle", 382, 160, 4.5, "purple", "purple"],
        // 面心 6 個（上・下・左・右・奥・手前）
        ["circle", 357, 68, 5.5, "green", "green"],
        ["circle", 357, 146, 5.5, "green", "green"],
        ["circle", 318, 107, 5.5, "green", "green"],
        ["circle", 396, 107, 5.5, "green", "green"],
        ["circle", 371, 93, 5.5, "green", "green-fill"],
        ["circle", 343, 121, 5.5, "green", "green"],
        ["text", 356, 184, "頂点 8×1/8 + 面心 6×1/2 = 4個", "text", 11, "center"]
      ]
    },

    // 3. 結晶の接触条件と充填率（bcc 切断面 vs fcc 正方形面）
    "chemistry-crystal-contact-packing": {
      caption: "体心立方格子は体対角線 √3 a = 4r、面心立方格子は面対角線 √2 a = 4r で原子どうしが接する。",
      shapes: [
        // 左：bcc の対角切断面（横 √2 a, 縦 a）
        ["text", 122, 22, "体心立方 (bcc) 断面", "blue", 13, "center"],
        ["rect", 48, 52, 148, 104, "blue", "blue-fill"],
        ["line", 48, 156, 196, 52, "amber"],
        ["circle", 48, 156, 22, "blue", "transparent"],
        ["circle", 122, 104, 22, "amber", "amber-fill"],
        ["circle", 196, 52, 22, "blue", "transparent"],
        ["text", 34, 104, "a", "muted", 12, "center"],
        ["text", 122, 170, "√2 a", "muted", 12, "center"],
        ["text", 122, 194, "√3 a = 4r  (充填率 68%)", "amber", 12, "center"],

        // 右：fcc の正方形面（横 a, 縦 a）
        ["text", 358, 22, "面心立方 (fcc) 側面", "purple", 13, "center"],
        ["rect", 306, 52, 104, 104, "purple", "purple-fill"],
        ["line", 306, 156, 410, 52, "green"],
        ["circle", 306, 156, 22, "purple", "transparent"],
        ["circle", 358, 104, 22, "green", "green-fill"],
        ["circle", 410, 52, 22, "purple", "transparent"],
        ["text", 292, 104, "a", "muted", 12, "center"],
        ["text", 358, 170, "a", "muted", 12, "center"],
        ["text", 358, 194, "√2 a = 4r  (充填率 74%)", "green", 12, "center"]
      ]
    },

    // 4. 理想気体の状態方程式（P-V 等温線とピストン）
    "chemistry-ideal-gas": {
      caption: "理想気体の P–V 等温曲線（PV = nRT）。同じ物質量では高温 T₂ > T₁ ほど曲線は右上へ移動する。",
      shapes: [
        // 左：P-V グラフ
        ["arrow", 50, 184, 268, 184, "muted"],
        ["arrow", 50, 184, 50, 24, "muted"],
        ["text", 276, 184, "V", "text", 13, "left"],
        ["text", 50, 14, "P", "text", 13, "center"],
        // T1 等温線
        ["path", "M 76 58 Q 108 148 248 168", "blue", "transparent"],
        ["text", 222, 154, "T₁ (低温)", "blue", 11, "center"],
        // T2 等温線
        ["path", "M 104 36 Q 146 124 252 140", "purple", "transparent"],
        ["text", 218, 104, "T₂ (高温)", "purple", 11, "center"],
        // 面積 PV の強調
        ["rect", 50, 118, 92, 66, "dim", "blue-fill"],
        ["circle", 142, 118, 4, "green", "green"],
        ["text", 96, 152, "PV = nRT", "green", 12, "center"],

        // 右：ピストン容器模式図
        ["rect", 322, 54, 118, 116, "muted", "transparent"],
        ["rect", 324, 96, 114, 72, "transparent", "purple-fill"],
        ["rect", 324, 84, 114, 12, "amber", "amber-fill"],
        ["line", 381, 84, 381, 38, "amber"],
        ["arrow", 381, 40, 381, 76, "amber"],
        ["text", 412, 48, "圧力 P", "amber", 11, "center"],
        ["circle", 346, 122, 3, "purple", "purple"],
        ["circle", 374, 144, 3, "purple", "purple"],
        ["circle", 408, 118, 3, "purple", "purple"],
        ["circle", 398, 152, 3, "purple", "purple"],
        ["circle", 354, 154, 3, "purple", "purple"],
        ["text", 381, 192, "体積 V・温度 T・物質量 n", "text", 11, "center"]
      ]
    },

    // 5. 水上置換と飽和蒸気圧補正
    "chemistry-water-vapor-correction": {
      caption: "水上置換で捕集した気体には飽和水蒸気が混ざる。内外の水面をそろえると P_大気 = P_気体 + P_H₂O が成り立つ。",
      shapes: [
        // 水槽
        ["line", 34, 118, 34, 192, "muted"],
        ["line", 34, 192, 232, 192, "muted"],
        ["line", 232, 118, 232, 192, "muted"],
        ["rect", 36, 146, 194, 44, "transparent", "blue-fill"],
        ["line", 36, 146, 230, 146, "blue"],
        // 逆さ捕集びん
        ["path", "M 86 168 L 86 38 L 180 38 L 180 168", "text", "transparent"],
        ["rect", 88, 40, 90, 104, "transparent", "purple-fill"],
        // 内外水面一致の破線
        ["dash", 36, 146, 232, 146, "green"],
        ["text", 133, 76, "目的気体", "purple", 12, "center"],
        ["text", 133, 98, "+ 水蒸気 H₂O", "amber", 12, "center"],
        ["text", 133, 124, "P_全 = P_大気", "green", 11, "center"],
        ["arrow", 206, 98, 206, 142, "muted"],
        ["text", 206, 86, "P_大気", "muted", 11, "center"],
        ["text", 133, 204, "水面一致のとき", "muted", 11, "center"],

        // 右：分圧の内訳バー
        ["text", 364, 30, "びん内の圧力の内訳", "text", 13, "center"],
        ["rect", 282, 54, 164, 34, "green", "green-fill"],
        ["text", 364, 71, "全圧 P_全 (= P_大気)", "green", 12, "center"],
        ["rect", 282, 106, 116, 36, "purple", "purple-fill"],
        ["text", 340, 124, "P_気体", "purple", 12, "center"],
        ["rect", 398, 106, 48, 36, "amber", "amber-fill"],
        ["text", 422, 124, "P_H₂O", "amber", 11, "center"],
        ["text", 364, 174, "P_気体 = P_全 − P_H₂O(飽)", "text", 13, "center"]
      ]
    },

    // 6. 蒸気圧降下・沸点上昇・凝固点降下の蒸気圧曲線
    "chemistry-boiling-point-elevation": {
      caption: "不揮発性溶質を加えると蒸気圧曲線が下がり（ΔP）、凝固点は ΔT_f 低下し、沸点は ΔT_b 上昇する。",
      shapes: [
        ["arrow", 52, 186, 446, 186, "muted"],
        ["arrow", 52, 186, 52, 20, "muted"],
        ["text", 454, 186, "T", "text", 13, "left"],
        ["text", 52, 12, "P", "text", 13, "center"],
        // 大気圧ライン
        ["dash", 52, 56, 434, 56, "dim"],
        ["text", 112, 46, "1.013×10⁵ Pa", "muted", 11, "center"],
        // 固体の蒸気圧曲線（昇華曲線）
        ["path", "M 74 176 Q 112 162 150 132", "blue", "transparent"],
        // 純溶媒の蒸気圧曲線
        ["path", "M 150 132 Q 252 114 342 36", "green", "transparent"],
        ["text", 272, 76, "純溶媒", "green", 12, "center"],
        // 溶液の蒸気圧曲線（下にシフト）
        ["path", "M 124 152 Q 248 136 392 40", "purple", "transparent"],
        ["text", 336, 118, "希薄溶液", "purple", 12, "center"],
        // 凝固点・沸点の縦破線
        ["dash", 124, 152, 124, 186, "purple"],
        ["dash", 150, 132, 150, 186, "green"],
        ["dash", 322, 56, 322, 186, "green"],
        ["dash", 372, 56, 372, 186, "purple"],
        // 凝固点降下 ΔTf
        ["arrow", 150, 174, 126, 174, "amber"],
        ["text", 136, 200, "ΔT_f", "amber", 12, "center"],
        // 沸点上昇 ΔTb
        ["arrow", 322, 174, 370, 174, "red"],
        ["text", 347, 200, "ΔT_b", "red", 12, "center"],
        // 蒸気圧降下 ΔP
        ["arrow", 268, 92, 268, 122, "amber"],
        ["text", 252, 108, "ΔP", "amber", 11, "right"]
      ]
    },

    // 7. 浸透圧（U字管と半透膜）
    "chemistry-osmotic-pressure": {
      caption: "半透膜を隔てて純溶媒と溶液を置くと溶媒が溶液側へ浸透し、液面差 h の水圧が浸透圧 Π = cRT とつり合う。",
      shapes: [
        // U字管外枠
        ["path", "M 106 32 L 106 168 Q 106 196 140 196 L 244 196 Q 278 196 278 168 L 278 32", "muted", "transparent"],
        ["path", "M 150 32 L 150 156 L 234 156 L 234 32", "muted", "transparent"],
        // 純溶媒（左：低液面 y=118）
        ["rect", 108, 118, 40, 76, "transparent", "blue-fill"],
        ["rect", 148, 158, 44, 36, "transparent", "blue-fill"],
        ["line", 108, 118, 148, 118, "blue"],
        // 溶液（右：高液面 y=56）
        ["rect", 236, 56, 40, 138, "transparent", "purple-fill"],
        ["rect", 192, 158, 44, 36, "transparent", "purple-fill"],
        ["line", 236, 56, 276, 56, "purple"],
        // 半透膜
        ["dash", 192, 156, 192, 196, "amber"],
        ["text", 192, 208, "半透膜", "amber", 11, "center"],
        // 溶媒移動の矢印
        ["arrow", 164, 176, 218, 176, "green"],
        ["text", 192, 142, "溶媒の浸透", "green", 11, "center"],
        // 液面差 h の表示
        ["dash", 148, 118, 304, 118, "dim"],
        ["dash", 276, 56, 304, 56, "dim"],
        ["arrow", 296, 118, 296, 58, "red"],
        ["arrow", 296, 58, 296, 116, "red"],
        ["text", 312, 87, "液面差 h", "red", 12, "left"],
        // ラベルと公式
        ["text", 64, 100, "純溶媒", "blue", 12, "center"],
        ["text", 386, 62, "溶液 (濃度 c)", "purple", 12, "center"],
        ["rect", 322, 118, 140, 56, "purple", "purple-fill"],
        ["text", 392, 138, "Π = c R T", "text", 14, "center"],
        ["text", 392, 160, "Π = ρ g h (つり合い)", "muted", 11, "center"]
      ]
    },

    // 8. ヘスの法則（エンタルピー準位図）
    "chemistry-hess": {
      caption: "ヘスの法則：始状態と終状態が同じなら反応経路によらず反応エンタルピーの総和は等しい（ΔH₁ = ΔH₂ + ΔH₃）。",
      shapes: [
        // 縦軸（エンタルピー H）
        ["arrow", 44, 196, 44, 22, "muted"],
        ["text", 28, 34, "H", "text", 13, "center"],
        ["text", 28, 110, "高", "dim", 11, "center"],
        // 上段準位：C(s) + O₂(g)
        ["line", 82, 42, 412, 42, "blue"],
        ["text", 248, 30, "C(黒鉛) + O₂(g)", "blue", 13, "center"],
        // 中段準位：CO(g) + 1/2 O₂(g)
        ["line", 248, 102, 412, 102, "amber"],
        ["text", 336, 90, "CO(g) + 1/2 O₂(g)", "amber", 12, "center"],
        // 下段準位：CO₂(g)
        ["line", 82, 180, 412, 180, "green"],
        ["text", 248, 196, "CO₂(g)", "green", 13, "center"],
        // 直接経路 ΔH1
        ["arrow", 136, 44, 136, 178, "purple"],
        ["text", 126, 106, "ΔH₁", "purple", 13, "right"],
        ["text", 126, 124, "= −394 kJ", "purple", 11, "right"],
        // 2段階経路 ΔH2, ΔH3
        ["arrow", 290, 44, 290, 100, "amber"],
        ["text", 280, 72, "ΔH₂ = −111 kJ", "amber", 11, "right"],
        ["arrow", 290, 104, 290, 178, "green"],
        ["text", 280, 142, "ΔH₃ = −283 kJ", "green", 11, "right"],
        // 等式ボックス
        ["rect", 328, 124, 134, 40, "purple", "purple-fill"],
        ["text", 395, 144, "ΔH₁ = ΔH₂ + ΔH₃", "text", 12, "center"]
      ]
    },

    // 9. 活性化エネルギーと触媒の働き
    "term-chemistry-activation-energy": {
      caption: "触媒は反応経路を変えて活性化エネルギーを E_a → E_a' へ下げるが、反応エンタルピー ΔH は変えない。",
      shapes: [
        ["arrow", 48, 190, 446, 190, "muted"],
        ["arrow", 48, 190, 48, 18, "muted"],
        ["text", 32, 32, "E", "text", 13, "center"],
        ["text", 412, 203, "反応の進行", "muted", 11, "center"],
        // 反応物・生成物レベル破線
        ["dash", 48, 114, 342, 114, "dim"],
        ["dash", 316, 158, 434, 158, "dim"],
        // 触媒なし（高い山）
        ["path", "M 64 114 L 122 114 C 176 114 196 34 238 34 C 280 34 300 158 352 158 L 424 158", "red", "transparent"],
        ["text", 238, 22, "触媒なし (活性化状態)", "red", 11, "center"],
        // 触媒あり（低い山）
        ["path", "M 122 114 C 172 114 198 76 238 76 C 278 76 302 158 352 158", "green", "transparent"],
        ["text", 296, 66, "触媒あり", "green", 11, "left"],
        // Ea 矢印
        ["arrow", 198, 114, 198, 36, "red"],
        ["text", 190, 68, "E_a", "red", 12, "right"],
        // Ea' 矢印
        ["arrow", 238, 114, 238, 78, "green"],
        ["text", 246, 98, "E_a'", "green", 12, "left"],
        // ΔH 矢印（不変）
        ["arrow", 364, 114, 364, 156, "purple"],
        ["text", 374, 136, "ΔH (不変)", "purple", 12, "left"],
        // 反応物・生成物ラベル
        ["text", 92, 102, "反応物", "blue", 12, "center"],
        ["text", 396, 172, "生成物", "blue", 12, "center"]
      ]
    },

    // 10. ダニエル電池と起電力
    "chemistry-cell-voltage": {
      caption: "ダニエル電池（Zn | ZnSO₄ || CuSO₄ | Cu）。イオン化傾向の大きい Zn が負極で酸化され、電子が導線を通って正極 Cu へ流れる。",
      shapes: [
        // 導線と電圧計
        ["line", 104, 66, 104, 28, "amber"],
        ["line", 104, 28, 218, 28, "amber"],
        ["circle", 240, 28, 16, "green", "green-fill"],
        ["text", 240, 28, "1.1V", "green", 11, "center"],
        ["line", 262, 28, 376, 28, "amber"],
        ["line", 376, 28, 376, 66, "amber"],
        ["arrow", 142, 20, 196, 20, "amber"],
        ["text", 169, 12, "e⁻ の流れ", "amber", 11, "center"],
        // 左ビーカー（ZnSO₄）
        ["rect", 56, 86, 148, 98, "muted", "blue-fill"],
        ["rect", 94, 66, 20, 96, "blue", "blue-fill"],
        ["text", 104, 114, "Zn", "text", 12, "center"],
        ["text", 72, 74, "負極", "amber", 11, "center"],
        ["text", 156, 148, "Zn²⁺ 増加", "blue", 11, "center"],
        ["text", 130, 200, "Zn → Zn²⁺ + 2e⁻", "blue", 11, "center"],
        // 右ビーカー（CuSO₄）
        ["rect", 276, 86, 148, 98, "muted", "purple-fill"],
        ["rect", 366, 66, 20, 96, "red", "red-fill"],
        ["text", 376, 114, "Cu", "text", 12, "center"],
        ["text", 408, 74, "正極", "red", 11, "center"],
        ["text", 322, 148, "Cu²⁺ 析出", "purple", 11, "center"],
        ["text", 350, 200, "Cu²⁺ + 2e⁻ → Cu", "purple", 11, "center"],
        // 塩橋
        ["path", "M 176 122 L 176 66 L 304 66 L 304 122", "green", "transparent"],
        ["text", 240, 56, "塩橋 (イオン移動)", "green", 11, "center"]
      ]
    },

    // 11. ファラデーの法則（電気分解の量的流れ）
    "chemistry-faraday": {
      caption: "電気分解の計算フロー。電気量 Q = It をファラデー定数 F で割って電子の物質量 n(e⁻) を求め、各極の反応量へつなぐ。",
      shapes: [
        // 直流電源と電解槽（左側）
        ["line", 64, 72, 64, 28, "amber"],
        ["line", 64, 28, 102, 28, "amber"],
        ["line", 102, 18, 102, 38, "red"],
        ["line", 112, 23, 112, 33, "blue"],
        ["line", 112, 28, 152, 28, "amber"],
        ["line", 152, 28, 152, 72, "amber"],
        ["text", 107, 12, "+  電源  −", "muted", 10, "center"],
        ["rect", 34, 86, 148, 96, "muted", "blue-fill"],
        ["rect", 56, 72, 16, 82, "red", "red-fill"],
        ["rect", 144, 72, 16, 82, "blue", "blue-fill"],
        ["text", 64, 168, "陽極(酸化)", "red", 11, "center"],
        ["text", 152, 168, "陰極(還元)", "blue", 11, "center"],
        ["text", 108, 198, "e⁻ は陽極→電源→陰極", "amber", 11, "center"],

        // 右側：3ステップ計算フロー
        ["rect", 216, 30, 238, 38, "amber", "amber-fill"],
        ["text", 335, 49, "① 電気量  Q = I · t  [C]", "text", 12, "center"],
        ["arrow", 335, 70, 335, 88, "muted"],
        ["rect", 216, 90, 238, 38, "green", "green-fill"],
        ["text", 335, 109, "② 電子の mol  n(e⁻) = Q / F", "text", 12, "center"],
        ["arrow", 335, 130, 335, 148, "muted"],
        ["rect", 216, 150, 238, 42, "purple", "purple-fill"],
        ["text", 335, 165, "③ 析出・発生量  n = n(e⁻) / z", "text", 12, "center"],
        ["text", 335, 182, "(F = 9.65×10⁴ C/mol)", "muted", 11, "center"]
      ]
    },

    // 12. 強酸×強塩基の pH 滴定曲線
    "chemistry-titration-strong-curve": {
      caption: "強酸を強塩基で滴定すると、中和点付近で pH が急激にジャンプ（pH 3〜11）するため、フェノールフタレイン・メチルオレンジの両方が使える。",
      shapes: [
        ["arrow", 56, 186, 366, 186, "muted"],
        ["arrow", 56, 186, 56, 20, "muted"],
        ["text", 42, 28, "pH", "text", 12, "center"],
        ["text", 374, 186, "滴下量", "muted", 11, "left"],
        // 目盛り pH 14, 7, 0
        ["dash", 56, 34, 344, 34, "dim"],
        ["text", 46, 34, "14", "muted", 11, "right"],
        ["dash", 56, 110, 344, 110, "dim"],
        ["text", 46, 110, "7", "muted", 11, "right"],
        ["text", 46, 184, "0", "muted", 11, "right"],
        // 指示薬の変色域バンド
        ["rect", 58, 78, 284, 18, "transparent", "purple-fill"],
        ["text", 348, 87, "PP (8.0–9.8)", "purple", 11, "left"],
        ["rect", 58, 136, 284, 16, "transparent", "amber-fill"],
        ["text", 348, 144, "MO (3.1–4.4)", "amber", 11, "left"],
        // 滴定曲線（急激なジャンプ）
        ["path", "M 64 174 C 148 172 192 164 202 150 L 204 70 C 214 52 256 44 340 42", "green", "transparent"],
        // 中和点
        ["dash", 203, 42, 203, 186, "red"],
        ["circle", 203, 110, 5, "red", "red"],
        ["text", 216, 116, "中和点 (pH = 7)", "red", 12, "left"],
        ["text", 203, 200, "当量点 V_eq", "red", 11, "center"]
      ]
    },

    // 13. 弱酸×強塩基の滴定曲線と緩衝領域
    "chemistry-buffer-ph": {
      caption: "弱酸に強塩基を滴下すると、半中和点（pH = pK_a）周辺で pH 変化が緩やかな緩衝領域が現れ、中和点は塩基性側（pH > 7）になる。",
      shapes: [
        ["arrow", 56, 186, 366, 186, "muted"],
        ["arrow", 56, 186, 56, 20, "muted"],
        ["text", 42, 28, "pH", "text", 12, "center"],
        ["text", 374, 186, "NaOH滴下量", "muted", 11, "left"],
        ["dash", 56, 110, 350, 110, "dim"],
        ["text", 46, 110, "7", "muted", 11, "right"],
        // 緩衝領域ハイライト
        ["rect", 96, 120, 108, 36, "purple", "purple-fill"],
        ["text", 150, 138, "緩衝領域", "purple", 12, "center"],
        // 弱酸×強塩基滴定曲線
        ["path", "M 64 156 Q 94 142 150 136 Q 214 130 236 116 L 242 74 C 254 52 288 44 348 42", "blue", "transparent"],
        // 半中和点 (150, 136)
        ["dash", 150, 136, 150, 186, "amber"],
        ["circle", 150, 136, 4.5, "amber", "amber"],
        ["text", 150, 200, "1/2 V_eq", "amber", 11, "center"],
        ["text", 152, 102, "pH = pK_a", "amber", 11, "center"],
        ["arrow", 150, 110, 150, 128, "amber"],
        // 中和点 (240, 92) > pH 7
        ["dash", 240, 42, 240, 186, "red"],
        ["circle", 240, 92, 5, "red", "red"],
        ["text", 252, 86, "中和点 (pH > 7)", "red", 11, "left"],
        ["text", 240, 200, "V_eq", "red", 11, "center"],
        ["text", 360, 62, "PP のみ適する", "green", 11, "left"]
      ]
    },

    // 14. 溶解度積の飽和曲線（未飽和 vs 沈殿生成）
    "chemistry-ksp-saturation": {
      caption: "溶解度積曲線 [Ag⁺][Cl⁻] = K_sp を境界に、左下が未飽和（Q < K_sp）、右上が沈殿生成領域（Q > K_sp）となる。",
      shapes: [
        ["arrow", 64, 184, 434, 184, "muted"],
        ["arrow", 64, 184, 64, 20, "muted"],
        ["text", 442, 184, "[Cl⁻]", "text", 12, "left"],
        ["text", 64, 12, "[Ag⁺]", "text", 12, "center"],
        // 沈殿領域の色塗り
        ["path", "M 104 28 Q 142 138 416 164 L 416 28 Z", "transparent", "red-fill"],
        // Ksp 双曲線
        ["path", "M 104 28 Q 142 138 416 164", "purple", "transparent"],
        ["text", 336, 146, "[Ag⁺][Cl⁻] = K_sp", "purple", 12, "center"],
        // 領域ラベル
        ["text", 292, 72, "沈殿生成領域 (Q > K_sp)", "red", 13, "center"],
        ["text", 148, 162, "未飽和 (Q < K_sp)", "blue", 12, "center"],
        // 共通イオン効果の移動矢印
        ["circle", 174, 108, 4.5, "green", "green"],
        ["arrow", 180, 114, 296, 148, "amber"],
        ["circle", 304, 150, 4.5, "amber", "amber"],
        ["text", 268, 114, "Cl⁻ 添加で [Ag⁺] 減少", "amber", 11, "center"]
      ]
    },

    // 15. 電子式・共有電子対と非共有電子対（CH₄, NH₃, H₂O）
    "chemistry-lewis-sharing-pairs": {
      caption: "第2周期水素化物の共有電子対（緑）と非共有電子対（橙）。電子対の総数はすべて 4 組（オクテット則）となる。",
      shapes: [
        // CH4
        ["text", 84, 26, "メタン CH₄", "blue", 13, "center"],
        ["circle", 84, 104, 16, "blue", "blue-fill"],
        ["text", 84, 104, "C", "text", 14, "center"],
        ["line", 84, 88, 84, 62, "green"],
        ["line", 84, 120, 84, 146, "green"],
        ["line", 68, 104, 42, 104, "green"],
        ["line", 100, 104, 126, 104, "green"],
        ["text", 84, 52, "H", "text", 12, "center"],
        ["text", 84, 156, "H", "text", 12, "center"],
        ["text", 32, 104, "H", "text", 12, "center"],
        ["text", 136, 104, "H", "text", 12, "center"],
        ["text", 84, 184, "共有 4・非共有 0", "muted", 11, "center"],
        ["text", 84, 200, "正四面体形", "blue", 11, "center"],

        // NH3
        ["text", 240, 26, "アンモニア NH₃", "purple", 13, "center"],
        ["circle", 240, 104, 16, "purple", "purple-fill"],
        ["text", 240, 104, "N", "text", 14, "center"],
        // 非共有電子対（上）
        ["circle", 235, 76, 3.5, "amber", "amber"],
        ["circle", 245, 76, 3.5, "amber", "amber"],
        ["line", 240, 120, 240, 146, "green"],
        ["line", 224, 108, 198, 126, "green"],
        ["line", 256, 108, 282, 126, "green"],
        ["text", 240, 156, "H", "text", 12, "center"],
        ["text", 190, 132, "H", "text", 12, "center"],
        ["text", 290, 132, "H", "text", 12, "center"],
        ["text", 240, 184, "共有 3・非共有 1", "muted", 11, "center"],
        ["text", 240, 200, "三角錐形", "purple", 11, "center"],

        // H2O
        ["text", 396, 26, "水 H₂O", "green", 13, "center"],
        ["circle", 396, 104, 16, "red", "red-fill"],
        ["text", 396, 104, "O", "text", 14, "center"],
        // 非共有電子対 2 組
        ["circle", 380, 78, 3.5, "amber", "amber"],
        ["circle", 388, 72, 3.5, "amber", "amber"],
        ["circle", 404, 72, 3.5, "amber", "amber"],
        ["circle", 412, 78, 3.5, "amber", "amber"],
        ["line", 382, 114, 356, 138, "green"],
        ["line", 410, 114, 436, 138, "green"],
        ["text", 348, 146, "H", "text", 12, "center"],
        ["text", 444, 146, "H", "text", 12, "center"],
        ["text", 396, 184, "共有 2・非共有 2", "muted", 11, "center"],
        ["text", 396, 200, "折れ線形 (104.5°)", "green", 11, "center"]
      ]
    },

    // 16. 分子の極性（CO₂ 無極性 vs H₂O 極性）
    "chemistry-molecular-dipole": {
      caption: "CO₂ は直線形で結合の極性が打ち消し合う無極性分子。H₂O は折れ線形で双極子が合成されて残る極性分子。",
      shapes: [
        // 左：CO2
        ["text", 120, 24, "CO₂（直線形・無極性）", "blue", 13, "center"],
        ["circle", 46, 104, 15, "red", "red-fill"],
        ["text", 46, 104, "O", "text", 13, "center"],
        ["circle", 120, 104, 15, "blue", "blue-fill"],
        ["text", 120, 104, "C", "text", 13, "center"],
        ["circle", 194, 104, 15, "red", "red-fill"],
        ["text", 194, 104, "O", "text", 13, "center"],
        ["line", 62, 100, 104, 100, "muted"],
        ["line", 62, 108, 104, 108, "muted"],
        ["line", 136, 100, 178, 100, "muted"],
        ["line", 136, 108, 178, 108, "muted"],
        ["text", 46, 80, "δ−", "red", 11, "center"],
        ["text", 120, 80, "δ+", "blue", 11, "center"],
        ["text", 194, 80, "δ−", "red", 11, "center"],
        ["arrow", 104, 134, 52, 134, "amber"],
        ["arrow", 136, 134, 188, 134, "amber"],
        ["text", 120, 162, "極性が反対向きで相殺", "muted", 11, "center"],
        ["text", 120, 184, "合ベクトル = 0（無極性）", "blue", 12, "center"],

        // 区切り線
        ["dash", 240, 24, 240, 198, "dim"],

        // 右：H2O
        ["text", 360, 24, "H₂O（折れ線形・極性）", "purple", 13, "center"],
        ["circle", 360, 82, 15, "red", "red-fill"],
        ["text", 360, 82, "O", "text", 13, "center"],
        ["circle", 312, 132, 12, "blue", "blue-fill"],
        ["text", 312, 132, "H", "text", 12, "center"],
        ["circle", 408, 132, 12, "blue", "blue-fill"],
        ["text", 408, 132, "H", "text", 12, "center"],
        ["line", 348, 94, 322, 122, "muted"],
        ["line", 372, 94, 398, 122, "muted"],
        ["text", 360, 56, "δ−", "red", 11, "center"],
        ["text", 292, 140, "δ+", "blue", 11, "center"],
        ["text", 428, 140, "δ+", "blue", 11, "center"],
        // 結合双極子 + 合双極子
        ["arrow", 322, 114, 344, 92, "amber"],
        ["arrow", 398, 114, 376, 92, "amber"],
        ["arrow", 360, 148, 360, 102, "green"],
        ["text", 360, 166, "上向きに極性が残る", "green", 11, "center"],
        ["text", 360, 186, "合ベクトル ≠ 0（極性分子）", "purple", 12, "center"]
      ]
    },

    // 17. 電子殻の最大収容電子数（2n²）
    "chemistry-shell-capacity": {
      caption: "原子核のまわりの電子殻（K, L, M, N 殻）と最大収容電子数 2n²（2, 8, 18, 32 個）。",
      shapes: [
        // 同心円（中心 (138, 114)）
        ["circle", 138, 114, 86, "purple", "transparent"],
        ["circle", 138, 114, 64, "blue", "transparent"],
        ["circle", 138, 114, 42, "green", "transparent"],
        ["circle", 138, 114, 22, "amber", "transparent"],
        ["circle", 138, 114, 10, "red", "red-fill"],
        ["text", 138, 114, "+", "red", 13, "center"],
        // 殻ラベル
        ["text", 138, 92, "K", "amber", 11, "center"],
        ["text", 138, 72, "L", "green", 11, "center"],
        ["text", 138, 50, "M", "blue", 11, "center"],
        ["text", 138, 28, "N", "purple", 11, "center"],
        // K殻の2電子ドット
        ["circle", 116, 114, 3.5, "amber", "amber"],
        ["circle", 160, 114, 3.5, "amber", "amber"],

        // 右側：対応表
        ["text", 346, 26, "最大収容電子数 = 2n²", "text", 14, "center"],
        ["rect", 248, 46, 198, 32, "amber", "amber-fill"],
        ["text", 347, 62, "K 殻 (n = 1) ： 2×1² = 2 個", "text", 12, "center"],
        ["rect", 248, 84, 198, 32, "green", "green-fill"],
        ["text", 347, 100, "L 殻 (n = 2) ： 2×2² = 8 個", "text", 12, "center"],
        ["rect", 248, 122, 198, 32, "blue", "blue-fill"],
        ["text", 347, 138, "M 殻 (n = 3) ： 2×3² = 18 個", "text", 12, "center"],
        ["rect", 248, 160, 198, 32, "purple", "purple-fill"],
        ["text", 347, 176, "N 殻 (n = 4) ： 2×4² = 32 個", "text", 12, "center"]
      ]
    },

    // 18. ペーパークロマトグラフィーと Rf 値
    "chemistry-chromatography-rf": {
      caption: "ペーパークロマトグラフィーの展開模式図。原線からスポット中心までの距離 a を展開液先端までの距離 b で割った比が Rf = a / b。",
      shapes: [
        // ろ紙
        ["rect", 72, 24, 148, 174, "muted", "transparent"],
        // 展開液先端（溶媒前線）
        ["dash", 72, 46, 220, 46, "blue"],
        ["text", 146, 36, "展開液の先端", "blue", 11, "center"],
        // 原線
        ["line", 72, 168, 220, 168, "muted"],
        ["text", 146, 182, "原線（試料点）", "muted", 11, "center"],
        // 展開液の液面（原線より下）
        ["rect", 74, 186, 144, 10, "transparent", "blue-fill"],
        // 分離スポット A, B
        ["circle", 118, 92, 9, "purple", "purple-fill"],
        ["text", 118, 92, "A", "text", 11, "center"],
        ["circle", 174, 128, 9, "amber", "amber-fill"],
        ["text", 174, 128, "B", "text", 11, "center"],
        // 距離 a の寸法矢印
        ["dash", 118, 92, 244, 92, "purple"],
        ["arrow", 244, 168, 244, 94, "purple"],
        ["arrow", 244, 94, 244, 166, "purple"],
        ["text", 254, 130, "a", "purple", 13, "left"],
        // 距離 b の寸法矢印
        ["dash", 220, 46, 282, 46, "blue"],
        ["dash", 220, 168, 282, 168, "muted"],
        ["arrow", 282, 168, 282, 48, "blue"],
        ["arrow", 282, 48, 282, 166, "blue"],
        ["text", 292, 107, "b", "blue", 13, "left"],
        // 公式カード
        ["rect", 322, 64, 138, 88, "green", "green-fill"],
        ["text", 391, 88, "Rf = a / b", "green", 15, "center"],
        ["text", 391, 114, "0 < Rf ≤ 1", "text", 12, "center"],
        ["text", 391, 136, "移動しやすいほど大", "muted", 11, "center"]
      ]
    },

    // 19. 不飽和度 U の構造要素対応
    "chemistry-degree-of-unsaturation": {
      caption: "不飽和度 U は分子内の「二重結合・環・三重結合・ベンゼン環」の個数を合計して数える構造決定の強力な手がかり。",
      shapes: [
        ["text", 240, 22, "U = (2n_C + 2 − n_H + n_N − n_X) / 2", "text", 13, "center"],
        // カード1：二重結合 U=1
        ["rect", 22, 46, 102, 146, "blue", "blue-fill"],
        ["text", 73, 66, "二重結合", "blue", 12, "center"],
        ["line", 44, 104, 102, 104, "text"],
        ["line", 44, 112, 102, 112, "text"],
        ["text", 36, 108, "C", "text", 12, "center"],
        ["text", 110, 108, "C", "text", 12, "center"],
        ["text", 73, 144, "C=C / C=O", "muted", 11, "center"],
        ["text", 73, 174, "U = +1", "blue", 14, "center"],

        // カード2：環構造 U=1
        ["rect", 134, 46, 102, 146, "green", "green-fill"],
        ["text", 185, 66, "環構造 (1環)", "green", 12, "center"],
        ["path", "M 185 84 L 208 97 L 208 123 L 185 136 L 162 123 L 162 97 Z", "text", "transparent"],
        ["text", 185, 152, "シクロアルカン", "muted", 10, "center"],
        ["text", 185, 174, "U = +1", "green", 14, "center"],

        // カード3：三重結合 U=2
        ["rect", 246, 46, 102, 146, "amber", "amber-fill"],
        ["text", 297, 66, "三重結合", "amber", 12, "center"],
        ["line", 268, 102, 326, 102, "text"],
        ["line", 268, 108, 326, 108, "text"],
        ["line", 268, 114, 326, 114, "text"],
        ["text", 260, 108, "C", "text", 12, "center"],
        ["text", 334, 108, "C", "text", 12, "center"],
        ["text", 297, 144, "C≡C / C≡N", "muted", 11, "center"],
        ["text", 297, 174, "U = +2", "amber", 14, "center"],

        // カード4：ベンゼン環 U=4
        ["rect", 358, 46, 102, 146, "purple", "purple-fill"],
        ["text", 409, 66, "ベンゼン環", "purple", 12, "center"],
        ["path", "M 409 84 L 432 97 L 432 123 L 409 136 L 386 123 L 386 97 Z", "text", "transparent"],
        ["circle", 409, 110, 13, "purple", "transparent"],
        ["text", 409, 152, "環1 + 二重3", "muted", 10, "center"],
        ["text", 409, 174, "U = +4", "purple", 14, "center"]
      ]
    },

    // 20. ベンゼン二置換体の位置異性体（o, m, p）
    "chemistry-benzene-position-isomers": {
      caption: "ベンゼン環の基準置換基 X（1位）に対する 2 番目の置換基の位置は、o（オルト：2,6位）・m（メタ：3,5位）・p（パラ：4位）の 3 種類。",
      shapes: [
        // ベンゼン環（中心 (160, 118)、半径 54）
        ["path", "M 160 64 L 207 91 L 207 145 L 160 172 L 113 145 L 113 91 Z", "purple", "purple-fill"],
        ["circle", 160, 118, 30, "purple", "transparent"],
        // 1位の置換基 X
        ["line", 160, 64, 160, 36, "text"],
        ["circle", 160, 28, 12, "text", "blue-fill"],
        ["text", 160, 28, "X", "text", 12, "center"],
        ["text", 184, 34, "1位", "muted", 11, "left"],
        // o位 (2, 6)
        ["circle", 207, 91, 7, "green", "green"],
        ["circle", 113, 91, 7, "green", "green"],
        ["text", 224, 88, "o (2位)", "green", 12, "left"],
        ["text", 96, 88, "o (6位)", "green", 12, "right"],
        // m位 (3, 5)
        ["circle", 207, 145, 7, "amber", "amber"],
        ["circle", 113, 145, 7, "amber", "amber"],
        ["text", 224, 148, "m (3位)", "amber", 12, "left"],
        ["text", 96, 148, "m (5位)", "amber", 12, "right"],
        // p位 (4)
        ["circle", 160, 172, 7, "red", "red"],
        ["text", 160, 194, "p (4位)", "red", 12, "center"],

        // 右側凡例
        ["text", 374, 36, "二置換体の異性体 3 種", "text", 13, "center"],
        ["rect", 290, 56, 168, 34, "green", "green-fill"],
        ["text", 374, 73, "オルト (o-) ：隣り合う", "green", 12, "center"],
        ["rect", 290, 102, 168, 34, "amber", "amber-fill"],
        ["text", 374, 119, "メタ (m-) ：1つおき", "amber", 12, "center"],
        ["rect", 290, 148, 168, 34, "red", "red-fill"],
        ["text", 374, 165, "パラ (p-) ：向かい合う", "red", 12, "center"]
      ]
    },

    // 21. アミノ酸の等電点とイオン平衡
    "chemistry-amino-acid-isoelectric-point": {
      caption: "グリシンのイオン平衡。酸性では陽イオン、等電点 pI では双性イオン、塩基性では陰イオンが主成分となる。",
      shapes: [
        // 3つのイオン状態ボックス
        ["rect", 18, 52, 128, 72, "blue", "blue-fill"],
        ["text", 82, 72, "陽イオン (+1)", "blue", 12, "center"],
        ["text", 82, 94, "H₃N⁺-CH₂-COOH", "text", 11, "center"],
        ["text", 82, 112, "陰極へ移動", "muted", 10, "center"],

        ["rect", 176, 52, 128, 72, "green", "green-fill"],
        ["text", 240, 72, "双性イオン (0)", "green", 12, "center"],
        ["text", 240, 94, "H₃N⁺-CH₂-COO⁻", "text", 11, "center"],
        ["text", 240, 112, "移動しない (pH=pI)", "green", 10, "center"],

        ["rect", 334, 52, 128, 72, "red", "red-fill"],
        ["text", 398, 72, "陰イオン (−1)", "red", 12, "center"],
        ["text", 398, 94, "H₂N-CH₂-COO⁻", "text", 11, "center"],
        ["text", 398, 112, "陽極へ移動", "muted", 10, "center"],

        // 平衡矢印
        ["arrow", 148, 82, 174, 82, "amber"],
        ["arrow", 174, 94, 148, 94, "blue"],
        ["text", 161, 68, "−H⁺", "amber", 10, "center"],
        ["text", 161, 108, "+H⁺", "blue", 10, "center"],

        ["arrow", 306, 82, 332, 82, "amber"],
        ["arrow", 332, 94, 306, 94, "blue"],
        ["text", 319, 68, "−H⁺", "amber", 10, "center"],
        ["text", 319, 108, "+H⁺", "blue", 10, "center"],

        // 下部 pH スケール
        ["arrow", 34, 166, 446, 166, "muted"],
        ["text", 82, 152, "pH < pI (酸性)", "blue", 11, "center"],
        ["circle", 240, 166, 5, "green", "green"],
        ["text", 240, 188, "等電点 pI = (pK_a1 + pK_a2)/2", "green", 12, "center"],
        ["text", 398, 152, "pH > pI (塩基性)", "red", 11, "center"]
      ]
    },

    // 22. コロイドの性質（透析とチンダル現象）
    "term-chemistry-colloid": {
      caption: "左：透析（半透膜を小さなイオン・分子は通過するがコロイド粒子は通れない）。右：チンダル現象（光の散乱）。",
      shapes: [
        // 左：透析
        ["text", 120, 22, "透析（精製法）", "blue", 13, "center"],
        ["rect", 34, 48, 172, 134, "muted", "blue-fill"],
        // 半透膜袋
        ["circle", 120, 112, 44, "amber", "purple-fill"],
        ["text", 120, 168, "半透膜（セロハン）", "amber", 11, "center"],
        // 袋内に残るコロイド粒子（大きい）
        ["circle", 104, 102, 7, "purple", "purple"],
        ["circle", 134, 104, 7, "purple", "purple"],
        ["circle", 118, 126, 7, "purple", "purple"],
        // 外へ抜けるイオン（小さい）
        ["circle", 62, 86, 3, "green", "green"],
        ["circle", 178, 128, 3, "green", "green"],
        ["arrow", 148, 86, 178, 74, "green"],
        ["text", 120, 198, "大粒子は残留・小イオンは透過", "muted", 11, "center"],

        // 区切り
        ["dash", 240, 24, 240, 198, "dim"],

        // 右：チンダル現象
        ["text", 360, 22, "チンダル現象", "amber", 13, "center"],
        ["rect", 296, 62, 148, 98, "muted", "purple-fill"],
        // 入射光ビーム
        ["rect", 252, 98, 44, 24, "amber", "amber-fill"],
        ["arrow", 256, 110, 294, 110, "amber"],
        ["rect", 298, 96, 144, 28, "transparent", "amber-fill"],
        ["line", 298, 96, 442, 96, "amber"],
        ["line", 298, 124, 442, 124, "amber"],
        // 散乱点
        ["circle", 330, 108, 4, "amber", "amber"],
        ["circle", 368, 114, 4, "amber", "amber"],
        ["circle", 406, 106, 4, "amber", "amber"],
        ["text", 370, 178, "コロイド粒子が光を散乱", "amber", 11, "center"],
        ["text", 370, 196, "光の通路が輝いて見える", "muted", 11, "center"]
      ]
    },

    // 23. 固体の溶解度曲線と再結晶
    "term-chemistry-solid-solubility-curve": {
      caption: "温度変化で溶解度が急変する KNO₃ は冷却による再結晶が有効。飽和曲線の差 (S₂ − S₁) が析出量に対応する。",
      shapes: [
        ["arrow", 58, 186, 434, 186, "muted"],
        ["arrow", 58, 186, 58, 22, "muted"],
        ["text", 442, 186, "温度 [℃]", "muted", 11, "left"],
        ["text", 58, 12, "溶解度 S [g/100g水]", "muted", 11, "center"],
        // KNO3 曲線（急上昇）
        ["path", "M 74 170 Q 210 156 346 34", "purple", "transparent"],
        ["text", 360, 44, "KNO₃", "purple", 12, "left"],
        // NaCl 曲線（ほぼ水平）
        ["path", "M 74 134 L 404 128", "blue", "transparent"],
        ["text", 408, 128, "NaCl", "blue", 12, "left"],
        // 冷却プロセス T2 -> T1
        ["dash", 314, 62, 314, 186, "dim"],
        ["dash", 168, 150, 168, 186, "dim"],
        ["text", 314, 198, "T₂ (高温)", "muted", 11, "center"],
        ["text", 168, 198, "T₁ (低温)", "muted", 11, "center"],
        // 冷却矢印（水平左向き）
        ["circle", 314, 62, 4.5, "purple", "purple"],
        ["arrow", 310, 62, 174, 62, "amber"],
        ["text", 242, 50, "冷却", "amber", 11, "center"],
        // 析出量（縦下向き）
        ["circle", 168, 150, 4.5, "green", "green"],
        ["arrow", 168, 66, 168, 144, "red"],
        ["text", 160, 105, "析出量", "red", 12, "right"],
        ["text", 160, 121, "(S₂ − S₁)", "red", 11, "right"]
      ]
    },

    // 24. 溶解度と飽和溶液の質量関係
    "chemistry-solubility": {
      caption: "水 100 g に溶質が最大 S g 溶けて (100 + S) g の飽和溶液となる。この質量比は溶液全体の量が変わっても一定。",
      shapes: [
        // 左：水 100 g + 溶質 S g
        ["rect", 30, 56, 118, 92, "blue", "blue-fill"],
        ["text", 89, 92, "溶媒 (水)", "blue", 13, "center"],
        ["text", 89, 116, "100 g", "text", 14, "center"],
        ["text", 164, 102, "+", "text", 18, "center"],
        ["rect", 180, 74, 86, 74, "amber", "amber-fill"],
        ["text", 223, 100, "溶質", "amber", 13, "center"],
        ["text", 223, 122, "S g", "text", 14, "center"],
        ["arrow", 274, 104, 304, 104, "green"],
        // 右：飽和溶液 (100+S) g
        ["rect", 312, 44, 142, 104, "purple", "purple-fill"],
        ["text", 383, 76, "飽和水溶液", "purple", 13, "center"],
        ["text", 383, 102, "(100 + S) g", "text", 15, "center"],
        ["text", 383, 128, "濃度 = 100S/(100+S)%", "muted", 10, "center"],
        // 下部比例式
        ["rect", 56, 168, 368, 30, "green", "green-fill"],
        ["text", 240, 183, "溶質質量 : 飽和水溶液質量 = S : (100 + S)", "green", 12, "center"]
      ]
    },

    // 25. 溶液の希釈（溶質の物質量保存 c₁V₁ = c₂V₂）
    "chemistry-dilution": {
      caption: "溶媒を加えて薄めても、中に含まれる溶質の粒子数（物質量 n = cV）は変わらない（c₁V₁ = c₂V₂）。",
      shapes: [
        // 希釈前ビーカー
        ["rect", 44, 88, 120, 86, "muted", "transparent"],
        ["rect", 46, 118, 116, 54, "transparent", "purple-fill"],
        ["line", 46, 118, 162, 118, "purple"],
        // 溶質粒子 6 個（密）
        ["circle", 68, 134, 4, "amber", "amber"],
        ["circle", 92, 152, 4, "amber", "amber"],
        ["circle", 104, 132, 4, "amber", "amber"],
        ["circle", 126, 156, 4, "amber", "amber"],
        ["circle", 142, 134, 4, "amber", "amber"],
        ["circle", 74, 158, 4, "amber", "amber"],
        ["text", 104, 72, "希釈前：c₁, V₁", "purple", 12, "center"],
        ["text", 104, 192, "n = c₁ V₁", "text", 12, "center"],

        // 中央：溶媒添加矢印
        ["arrow", 178, 126, 286, 126, "blue"],
        ["text", 232, 108, "+ 溶媒（水）", "blue", 12, "center"],
        ["text", 232, 144, "溶質の mol 不変", "green", 11, "center"],

        // 希釈後ビーカー（体積2倍）
        ["rect", 300, 44, 136, 130, "muted", "transparent"],
        ["rect", 302, 74, 132, 98, "transparent", "blue-fill"],
        ["line", 302, 74, 434, 74, "blue"],
        // 同じ溶質粒子 6 個（疎）
        ["circle", 326, 94, 4, "amber", "amber"],
        ["circle", 366, 122, 4, "amber", "amber"],
        ["circle", 408, 92, 4, "amber", "amber"],
        ["circle", 336, 154, 4, "amber", "amber"],
        ["circle", 392, 156, 4, "amber", "amber"],
        ["circle", 362, 96, 4, "amber", "amber"],
        ["text", 368, 28, "希釈後：c₂, V₂", "blue", 12, "center"],
        ["text", 368, 192, "n = c₂ V₂ (= c₁ V₁)", "green", 12, "center"]
      ]
    },

    // 26. 中和の量的関係（a c_a V_a = b c_b V_b）
    "chemistry-neutralization-equivalence": {
      caption: "中和点では、酸が供給する H⁺ の物質量（a c_a V_a）と塩基が供給する OH⁻ の物質量（b c_b V_b）がちょうど等しくなる。",
      shapes: [
        // 酸側ボックス
        ["rect", 24, 46, 162, 94, "red", "red-fill"],
        ["text", 105, 68, "酸の出す H⁺", "red", 13, "center"],
        ["text", 105, 96, "n(H⁺) = a c_a V_a", "text", 13, "center"],
        ["text", 105, 122, "例：H₂SO₄ なら a = 2", "muted", 11, "center"],

        // 中央 = と反応
        ["circle", 240, 93, 22, "green", "green-fill"],
        ["text", 240, 93, "=", "green", 20, "center"],

        // 塩基側ボックス
        ["rect", 294, 46, 162, 94, "blue", "blue-fill"],
        ["text", 375, 68, "塩基の出す OH⁻", "blue", 13, "center"],
        ["text", 375, 96, "n(OH⁻) = b c_b V_b", "text", 13, "center"],
        ["text", 375, 122, "例：Ba(OH)₂ なら b = 2", "muted", 11, "center"],

        // 下部：H⁺ + OH⁻ → H₂O
        ["arrow", 150, 142, 206, 168, "red"],
        ["arrow", 330, 142, 274, 168, "blue"],
        ["rect", 142, 166, 196, 36, "green", "green-fill"],
        ["text", 240, 184, "H⁺ + OH⁻ → H₂O（1 : 1）", "text", 13, "center"]
      ]
    },

    // 27. 化学平衡の成立（正反応速度と逆反応速度の一致）
    "chemistry-equilibrium-constant": {
      caption: "反応が進むと正反応速度 v_正 は減少し逆反応速度 v_逆 は増加する。v_正 = v_逆 になった時点で動的平衡に達し、各濃度が一定となる。",
      shapes: [
        ["arrow", 56, 184, 434, 184, "muted"],
        ["arrow", 56, 184, 56, 22, "muted"],
        ["text", 442, 184, "時間 t", "muted", 11, "left"],
        ["text", 44, 30, "速度 v", "text", 12, "center"],
        // 平衡領域の淡い塗り
        ["rect", 268, 28, 158, 154, "transparent", "green-fill"],
        ["dash", 268, 28, 268, 184, "green"],
        // v正（減少して一定値へ）
        ["path", "M 64 42 Q 134 94 268 106 L 424 106", "blue", "transparent"],
        ["text", 128, 56, "正反応速度 v_正", "blue", 12, "left"],
        // v逆（0から増加して一定値へ）
        ["path", "M 64 182 Q 144 118 268 106 L 424 106", "purple", "transparent"],
        ["text", 128, 154, "逆反応速度 v_逆", "purple", 12, "left"],
        // 平衡点マーカー
        ["circle", 268, 106, 5, "green", "green"],
        ["text", 348, 86, "平衡状態", "green", 13, "center"],
        ["text", 348, 128, "v_正 = v_逆 (> 0)", "text", 12, "center"],
        ["text", 348, 148, "K = 一定", "amber", 12, "center"],
        ["text", 268, 198, "平衡到達時刻", "green", 11, "center"]
      ]
    },

    // 28. アレニウスプロット（ln k vs 1/T）
    "chemistry-arrhenius-plot": {
      caption: "アレニウスの式 k = A exp(−E_a / RT) の両辺の自然対数をとると、縦軸 ln k・横軸 1/T の傾き −E_a / R の直線になる。",
      shapes: [
        ["arrow", 64, 184, 434, 184, "muted"],
        ["arrow", 64, 184, 64, 20, "muted"],
        ["text", 442, 184, "1 / T", "text", 12, "left"],
        ["text", 44, 28, "ln k", "text", 12, "center"],
        // 直線プロット
        ["line", 64, 46, 392, 168, "purple"],
        // y切片 ln A
        ["circle", 64, 46, 4.5, "amber", "amber"],
        ["text", 76, 40, "切片 = ln A", "amber", 12, "left"],
        // 傾き三角形
        ["dash", 168, 85, 304, 85, "green"],
        ["dash", 304, 85, 304, 135, "green"],
        ["text", 236, 74, "Δ(1/T)", "green", 11, "center"],
        ["text", 314, 110, "Δ(ln k)", "green", 11, "left"],
        ["text", 224, 152, "傾き = −E_a / R", "purple", 13, "center"],
        // 高温・低温の向きガイド
        ["text", 118, 198, "← 高温 (T 大)", "blue", 11, "center"],
        ["text", 364, 198, "低温 (T 小) →", "red", 11, "center"]
      ]
    },

    // 29. 一次反応の濃度減衰と半減期 t_{1/2}
    "chemistry-first-order-kinetics": {
      caption: "一次反応では半減期 t_{1/2} = (ln 2)/k が初期濃度によらず一定で、t_{1/2} ごとに濃度が 1/2 → 1/4 → 1/8 と半減する。",
      shapes: [
        ["arrow", 64, 184, 444, 184, "muted"],
        ["arrow", 64, 184, 64, 20, "muted"],
        ["text", 450, 184, "t", "text", 12, "left"],
        ["text", 46, 26, "[A]", "text", 12, "center"],
        // 指数減衰曲線 (64,36)->(174,110)->(284,147)->(394,165)
        ["path", "M 64 36 C 110 78 140 96 174 110 C 216 128 248 139 284 147 C 324 156 360 162 426 169", "blue", "transparent"],
        // 縦横破線とマーカー
        ["text", 56, 36, "[A]₀", "text", 11, "right"],
        ["dash", 64, 110, 174, 110, "dim"],
        ["dash", 174, 110, 174, 184, "green"],
        ["circle", 174, 110, 4.5, "green", "green"],
        ["text", 56, 110, "1/2", "green", 11, "right"],
        ["text", 174, 198, "t₁/₂", "green", 11, "center"],

        ["dash", 64, 147, 284, 147, "dim"],
        ["dash", 284, 147, 284, 184, "amber"],
        ["circle", 284, 147, 4.5, "amber", "amber"],
        ["text", 56, 147, "1/4", "amber", 11, "right"],
        ["text", 284, 198, "2 t₁/₂", "amber", 11, "center"],

        ["dash", 64, 166, 394, 166, "dim"],
        ["dash", 394, 166, 394, 184, "purple"],
        ["circle", 394, 166, 4.5, "purple", "purple"],
        ["text", 56, 166, "1/8", "purple", 11, "right"],
        ["text", 394, 198, "3 t₁/₂", "purple", 11, "center"],

        ["rect", 244, 34, 184, 52, "blue", "blue-fill"],
        ["text", 336, 52, "[A] = [A]₀ e⁻ᵏᵗ", "text", 12, "center"],
        ["text", 336, 72, "t₁/₂ = (ln 2) / k (一定)", "green", 11, "center"]
      ]
    },

    // 30. 銅(Ⅱ)イオンとアンモニア水の段階的反応・錯イオン形成
    "chemistry-copper-complex": {
      caption: "Cu²⁺ 水溶液に NH₃ 水を加えると、まず青白色沈殿 Cu(OH)₂ を生じ、過剰に加えると深青色のテトラアンミン銅(Ⅱ)イオンへ再溶解する。",
      shapes: [
        // ステップ1：淡青色溶液
        ["rect", 18, 56, 120, 96, "blue", "blue-fill"],
        ["text", 78, 82, "[Cu(H₂O)₆]²⁺", "blue", 12, "center"],
        ["text", 78, 108, "淡青色 溶液", "text", 12, "center"],
        ["text", 78, 132, "Cu²⁺ (aq)", "muted", 11, "center"],

        // 矢印1
        ["arrow", 140, 104, 176, 104, "amber"],
        ["text", 158, 86, "少量", "amber", 10, "center"],
        ["text", 158, 122, "NH₃水", "amber", 10, "center"],

        // ステップ2：青白色沈殿
        ["rect", 178, 56, 122, 96, "green", "green-fill"],
        ["text", 239, 82, "Cu(OH)₂ ↓", "green", 13, "center"],
        ["text", 239, 108, "青白色 沈殿", "text", 12, "center"],
        ["text", 239, 132, "(塩基性沈殿)", "muted", 10, "center"],

        // 矢印2
        ["arrow", 302, 104, 338, 104, "purple"],
        ["text", 320, 86, "過剰", "purple", 10, "center"],
        ["text", 320, 122, "NH₃水", "purple", 10, "center"],

        // ステップ3：深青色錯イオン
        ["rect", 340, 56, 124, 96, "purple", "purple-fill"],
        ["text", 402, 82, "[Cu(NH₃)₄]²⁺", "purple", 12, "center"],
        ["text", 402, 108, "深青色 溶液", "text", 12, "center"],
        ["text", 402, 132, "正方形・配位数4", "muted", 10, "center"],

        ["text", 240, 184, "NaOH 水溶液を過剰に加えても Cu(OH)₂ は再溶解しない（両性ではない）", "muted", 11, "center"]
      ]
    },

    // 31. 両性水酸化物 Al(OH)₃ の酸・強塩基への溶解
    "chemistry-amphoteric-hydroxide": {
      caption: "両性水酸化物 Al(OH)₃ は酸にも強塩基にも溶ける。Al³⁺ に NaOH を加えると白色沈殿を生じ、過剰で [Al(OH)₄]⁻ として再溶解する。",
      shapes: [
        // 左：酸性側 Al3+
        ["rect", 18, 62, 118, 88, "red", "red-fill"],
        ["text", 77, 88, "Al³⁺ (aq)", "red", 13, "center"],
        ["text", 77, 112, "無色透明 溶液", "text", 11, "center"],
        ["text", 77, 132, "(強酸性側)", "muted", 10, "center"],

        // 中央：白色沈殿 Al(OH)3
        ["rect", 178, 52, 124, 104, "amber", "amber-fill"],
        ["text", 240, 82, "Al(OH)₃ ↓", "amber", 14, "center"],
        ["text", 240, 108, "白色ゲル状沈殿", "text", 12, "center"],
        ["text", 240, 134, "両性水酸化物", "muted", 11, "center"],

        // 右：強塩基性側 [Al(OH)4]-
        ["rect", 344, 62, 118, 88, "blue", "blue-fill"],
        ["text", 403, 88, "[Al(OH)₄]⁻", "blue", 13, "center"],
        ["text", 403, 112, "無色透明 溶液", "text", 11, "center"],
        ["text", 403, 132, "(強塩基性側)", "muted", 10, "center"],

        // 双方向矢印（左↔中）
        ["arrow", 138, 92, 176, 92, "blue"],
        ["text", 157, 78, "+少量OH⁻", "blue", 10, "center"],
        ["arrow", 176, 118, 138, 118, "red"],
        ["text", 157, 134, "+H⁺(酸)", "red", 10, "center"],

        // 双方向矢印（中↔右）
        ["arrow", 304, 92, 342, 92, "blue"],
        ["text", 323, 78, "+過剰OH⁻", "blue", 10, "center"],
        ["arrow", 342, 118, 304, 118, "red"],
        ["text", 323, 134, "+CO₂/H⁺", "red", 10, "center"],

        // 下部補足
        ["text", 240, 188, "注意：過剰の NH₃ 水（弱塩基）には Al(OH)₃ は溶けない（Zn(OH)₂ は錯イオン形成で溶ける）", "muted", 10, "center"]
      ]
    },

    // 32. ギブズ自由エネルギー変化 ΔG = ΔH − TΔS の 4 象限マップ
    "chemistry-gibbs-free-energy": {
      caption: "ΔH と ΔS の符号による反応の自発性マップ（ΔG = ΔH − TΔS）。同符号のときのみ温度によって自発性が逆転する。",
      shapes: [
        // 座標軸（中心 (240, 112)）
        ["arrow", 44, 112, 436, 112, "muted"],
        ["arrow", 240, 198, 240, 20, "muted"],
        ["text", 442, 112, "ΔS", "text", 12, "left"],
        ["text", 240, 12, "ΔH", "text", 12, "center"],
        // 4象限カード
        // 第2象限 (ΔS<0, ΔH>0)：常に非自発
        ["rect", 56, 32, 174, 72, "red", "red-fill"],
        ["text", 143, 56, "ΔH > 0, ΔS < 0", "red", 11, "center"],
        ["text", 143, 80, "常に非自発 (ΔG > 0)", "text", 12, "center"],
        // 第1象限 (ΔS>0, ΔH>0)：高温で自発
        ["rect", 250, 32, 174, 72, "amber", "amber-fill"],
        ["text", 337, 56, "ΔH > 0, ΔS > 0", "amber", 11, "center"],
        ["text", 337, 80, "高温で自発 (T > ΔH/ΔS)", "text", 11, "center"],
        // 第3象限 (ΔS<0, ΔH<0)：低温で自発
        ["rect", 56, 120, 174, 72, "blue", "blue-fill"],
        ["text", 143, 144, "ΔH < 0, ΔS < 0", "blue", 11, "center"],
        ["text", 143, 168, "低温で自発 (T < ΔH/ΔS)", "text", 11, "center"],
        // 第4象限 (ΔS>0, ΔH<0)：常に自発
        ["rect", 250, 120, 174, 72, "green", "green-fill"],
        ["text", 337, 144, "ΔH < 0, ΔS > 0", "green", 11, "center"],
        ["text", 337, 168, "常に自発 (ΔG < 0)", "text", 12, "center"]
      ]
    },

    // 33. オストワルトの希釈律（濃度 c と電離度 α の関係）
    "chemistry-ostwald-dilution": {
      caption: "オストワルトの希釈律：弱酸を水で薄めて濃度 c を小さくするほど電離度 α は 1 に近づく（α ≪ 1 では α ≈ √(K_a / c)）。",
      shapes: [
        ["arrow", 60, 184, 434, 184, "muted"],
        ["arrow", 60, 184, 60, 20, "muted"],
        ["text", 440, 184, "c", "text", 12, "left"],
        ["text", 46, 28, "α", "text", 12, "center"],
        // α = 1 上限破線
        ["dash", 60, 38, 424, 38, "dim"],
        ["text", 52, 38, "1.0", "muted", 11, "right"],
        ["text", 52, 184, "0", "muted", 11, "right"],
        // α(c) 曲線（c→0で1に漸近、c増大で0へ漸近）
        ["path", "M 64 40 C 78 106 128 144 210 158 C 280 168 354 172 422 175", "purple", "transparent"],
        // 希釈方向の矢印
        ["arrow", 248, 134, 128, 102, "green"],
        ["text", 206, 102, "希釈 (c 減少) → α 増大", "green", 12, "left"],
        // 近似有効範囲
        ["rect", 232, 46, 192, 54, "purple", "purple-fill"],
        ["text", 328, 64, "K_a = cα² / (1 − α)", "text", 12, "center"],
        ["text", 328, 84, "α ≤ 0.05 で α ≈ √(K_a / c)", "amber", 11, "center"]
      ]
    }
  });
}
