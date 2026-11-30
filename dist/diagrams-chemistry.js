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
      caption: "ΔH と ΔS がほぼ一定の温度範囲で ΔG = ΔH − TΔS を用いる。ΔH, ΔS が同符号で、境界温度がその範囲に入るときに温度による符号の逆転が現れる。",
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
    },

    // 34. 密度の定義（電子てんびん + メスシリンダーの水面変化 ΔV）
    "chemistry-density": {
      caption: "物質 1 cm³ あたりの質量が密度 d = m / V。不定形の固体はメスシリンダーの水面の上昇分 ΔV = V₂ − V₁ から体積を求める。",
      shapes: [
        // 左：電子てんびんで質量 m を測定
        ["text", 81, 22, "① 質量 m を測る", "amber", 13, "center"],
        ["rect", 59, 82, 44, 42, "amber", "amber-fill"],
        ["text", 81, 103, "m", "text", 14, "center"],
        ["line", 36, 124, 126, 124, "muted"],
        ["line", 81, 124, 81, 134, "muted"],
        ["rect", 24, 134, 114, 46, "muted", "transparent"],
        ["rect", 38, 145, 86, 24, "green", "green-fill"],
        ["text", 81, 157, "27.0 g", "green", 12, "center"],
        ["text", 81, 196, "電子てんびん", "muted", 12, "center"],

        // 中央：メスシリンダーによる体積測定（水置換）
        ["text", 248, 22, "② 水面の上昇で体積 V", "blue", 13, "center"],
        // 沈める前
        ["path", "M 164 48 L 164 176 L 210 176 L 210 48", "muted", "transparent"],
        ["rect", 166, 124, 42, 50, "transparent", "blue-fill"],
        ["line", 166, 124, 208, 124, "blue"],
        ["line", 164, 90, 174, 90, "dim"],
        ["line", 164, 124, 174, 124, "dim"],
        ["line", 164, 152, 174, 152, "dim"],
        ["text", 187, 196, "V₁=20 cm³", "blue", 12, "center"],

        ["arrow", 216, 114, 246, 114, "amber"],
        ["text", 231, 96, "沈める", "amber", 12, "center"],

        // 沈めた後
        ["path", "M 252 48 L 252 176 L 298 176 L 298 48", "muted", "transparent"],
        ["rect", 254, 90, 42, 84, "transparent", "blue-fill"],
        ["line", 254, 90, 296, 90, "blue"],
        ["rect", 262, 144, 26, 28, "amber", "amber-fill"],
        ["dash", 254, 124, 326, 124, "dim"],
        ["dash", 298, 90, 326, 90, "green"],
        ["arrow", 316, 124, 316, 92, "green"],
        ["text", 324, 108, "ΔV", "green", 12, "left"],
        ["text", 275, 196, "V₂=30 cm³", "blue", 12, "center"],

        // 右：密度公式カード
        ["rect", 356, 48, 108, 130, "purple", "purple-fill"],
        ["text", 410, 72, "密度の計算", "purple", 13, "center"],
        ["text", 410, 104, "d = m / V", "text", 15, "center"],
        ["text", 410, 132, "V = V₂ − V₁", "green", 12, "center"],
        ["text", 410, 158, "2.7 g/cm³", "amber", 12, "center"]
      ]
    },

    // 35. 質量パーセント濃度（溶媒＋溶質＝水溶液の質量）
    "chemistry-mass-percent": {
      caption: "質量パーセント濃度は「溶質の質量 ÷ 水溶液全体の質量 × 100」。分母は水（溶媒）だけでなく溶質を足した全体になる。",
      shapes: [
        // 溶媒（水）ビーカー
        ["text", 70, 28, "溶媒 (水)", "blue", 13, "center"],
        ["path", "M 24 46 L 24 142 L 116 142 L 116 46", "muted", "transparent"],
        ["rect", 26, 78, 88, 62, "transparent", "blue-fill"],
        ["line", 26, 78, 114, 78, "blue"],
        ["text", 70, 110, "80 g", "text", 14, "center"],

        ["text", 132, 100, "+", "text", 16, "center"],

        // 溶質
        ["text", 184, 28, "溶質", "amber", 13, "center"],
        ["rect", 148, 82, 72, 60, "amber", "amber-fill"],
        ["text", 184, 112, "20 g", "text", 14, "center"],

        ["arrow", 228, 104, 258, 104, "green"],

        // 水溶液（全体）ビーカー
        ["text", 318, 28, "水溶液 (全体)", "purple", 13, "center"],
        ["path", "M 266 42 L 266 142 L 370 142 L 370 42", "muted", "transparent"],
        ["rect", 268, 66, 100, 74, "transparent", "purple-fill"],
        ["line", 268, 66, 368, 66, "purple"],
        ["circle", 286, 86, 4, "amber", "amber"],
        ["circle", 352, 88, 4, "amber", "amber"],
        ["circle", 294, 126, 4, "amber", "amber"],
        ["circle", 344, 124, 4, "amber", "amber"],
        ["text", 318, 106, "100 g", "text", 14, "center"],

        // 右：濃度計算ボックス
        ["rect", 382, 48, 82, 94, "green", "green-fill"],
        ["text", 423, 72, "濃度 w", "green", 12, "center"],
        ["text", 423, 98, "20 / 100", "text", 12, "center"],
        ["text", 423, 124, "= 20 %", "green", 14, "center"],

        // 下部公式バー
        ["rect", 24, 160, 440, 42, "purple", "purple-fill"],
        ["text", 244, 181, "濃度(%) = 溶質 ÷ (溶媒 + 溶質) × 100", "text", 13, "center"]
      ]
    },

    // 36. 化学反応式の係数合わせ（2 H₂ + O₂ → 2 H₂O の粒子モデル）
    "chemistry-balancing-equation": {
      caption: "化学反応では原子の組み合わせが変わるだけで、種類と個数は保存される。2H₂ + O₂ → 2H₂O では両辺とも H=4, O=2。",
      shapes: [
        ["text", 240, 22, "2 H₂  +  O₂  →  2 H₂O", "text", 15, "center"],

        // 左辺：反応前
        ["rect", 18, 40, 200, 114, "blue", "blue-fill"],
        ["text", 118, 56, "反応前（左辺）", "blue", 12, "center"],
        // H2 分子 2 個
        ["circle", 46, 88, 11, "blue", "blue-fill"],
        ["text", 46, 88, "H", "text", 12, "center"],
        ["circle", 68, 88, 11, "blue", "blue-fill"],
        ["text", 68, 88, "H", "text", 12, "center"],
        ["circle", 46, 124, 11, "blue", "blue-fill"],
        ["text", 46, 124, "H", "text", 12, "center"],
        ["circle", 68, 124, 11, "blue", "blue-fill"],
        ["text", 68, 124, "H", "text", 12, "center"],
        ["text", 104, 106, "+", "muted", 14, "center"],
        // O2 分子 1 個
        ["circle", 144, 106, 14, "red", "red-fill"],
        ["text", 144, 106, "O", "text", 13, "center"],
        ["circle", 172, 106, 14, "red", "red-fill"],
        ["text", 172, 106, "O", "text", 13, "center"],

        // 中央矢印
        ["arrow", 224, 97, 256, 97, "green"],

        // 右辺：反応後
        ["rect", 262, 40, 200, 114, "purple", "purple-fill"],
        ["text", 362, 56, "反応後（右辺）", "purple", 12, "center"],
        // H2O 分子 #1
        ["circle", 316, 94, 14, "red", "red-fill"],
        ["text", 316, 94, "O", "text", 13, "center"],
        ["circle", 294, 120, 11, "blue", "blue-fill"],
        ["text", 294, 120, "H", "text", 12, "center"],
        ["circle", 338, 120, 11, "blue", "blue-fill"],
        ["text", 338, 120, "H", "text", 12, "center"],
        // H2O 分子 #2
        ["circle", 408, 94, 14, "red", "red-fill"],
        ["text", 408, 94, "O", "text", 13, "center"],
        ["circle", 386, 120, 11, "blue", "blue-fill"],
        ["text", 386, 120, "H", "text", 12, "center"],
        ["circle", 430, 120, 11, "blue", "blue-fill"],
        ["text", 430, 120, "H", "text", 12, "center"],

        // 下部：原子数の保存確認
        ["rect", 18, 166, 200, 34, "green", "green-fill"],
        ["text", 118, 183, "H：4 個    O：2 個", "green", 13, "center"],
        ["text", 240, 183, "=", "green", 16, "center"],
        ["rect", 262, 166, 200, 34, "green", "green-fill"],
        ["text", 362, 183, "H：4 個    O：2 個", "green", 13, "center"]
      ]
    },

    // 37. 質量保存の法則（密閉容器 vs 開放容器での気体発生）
    "chemistry-mass-conservation": {
      caption: "密閉容器では気体 CO₂ も内部に残るため質量は不変。開放容器では逃げた CO₂ の分だけ軽くなるが、総質量は常に保存される。",
      shapes: [
        ["dash", 240, 18, 240, 202, "dim"],

        // 左：密閉容器
        ["text", 120, 22, "密閉容器（ふたあり）", "green", 13, "center"],
        ["path", "M 100 48 L 100 72 L 66 132 L 174 132 L 140 72 L 140 48 Z", "muted", "transparent"],
        ["rect", 96, 40, 48, 12, "amber", "amber-fill"],
        ["text", 152, 46, "ふた", "amber", 12, "left"],
        ["path", "M 80 108 L 160 108 L 172 130 L 68 130 Z", "transparent", "blue-fill"],
        ["circle", 110, 92, 4, "green", "green"],
        ["circle", 128, 82, 4, "green", "green"],
        ["circle", 118, 66, 4, "green", "green"],
        ["text", 120, 120, "CO₂ 閉じ込め", "green", 12, "center"],
        ["rect", 46, 138, 148, 34, "green", "green-fill"],
        ["text", 120, 155, "100.0 g → 100.0 g", "text", 12, "center"],
        ["text", 120, 192, "反応前後で総質量は一定", "green", 12, "center"],

        // 右：開放容器
        ["text", 360, 22, "開放容器（ふたなし）", "red", 13, "center"],
        ["path", "M 340 52 L 340 72 L 306 132 L 414 132 L 380 72 L 380 52", "muted", "transparent"],
        ["path", "M 320 108 L 400 108 L 412 130 L 308 130 Z", "transparent", "blue-fill"],
        ["arrow", 352, 92, 342, 40, "red"],
        ["arrow", 368, 92, 378, 40, "red"],
        ["text", 390, 52, "CO₂ 放出", "red", 12, "left"],
        ["text", 360, 120, "残液のみ測定", "muted", 12, "center"],
        ["rect", 286, 138, 148, 34, "red", "red-fill"],
        ["text", 360, 155, "100.0 g → 98.5 g", "text", 12, "center"],
        ["text", 360, 192, "98.5 + CO₂(1.5) = 100.0 g", "amber", 12, "center"]
      ]
    },

    // 38. 定比例の法則（Cu : O : CuO = 4 : 1 : 5 の比例グラフ）
    "chemistry-definite-proportions": {
      caption: "銅 Cu と酸素 O は常に 4 : 1 の質量比で化合して酸化銅 CuO（比 5）をつくるため、質量関係は原点を通る直線になる。",
      shapes: [
        // 座標軸
        ["arrow", 60, 180, 330, 180, "muted"],
        ["arrow", 60, 180, 60, 20, "muted"],
        ["text", 336, 180, "Cu[g]", "text", 12, "left"],
        ["text", 48, 28, "質量", "text", 12, "center"],

        // CuO 直線 (0,0)->(0.4,0.5)->(0.8,1.0)->(1.2,1.5)
        ["line", 60, 180, 300, 45, "purple"],
        ["circle", 140, 135, 4, "purple", "purple"],
        ["circle", 220, 90, 4, "purple", "purple"],
        ["circle", 300, 45, 4, "purple", "purple"],
        ["text", 214, 56, "酸化銅 CuO", "purple", 12, "center"],

        // O 直線 (0,0)->(0.4,0.1)->(0.8,0.2)->(1.2,0.3)
        ["line", 60, 180, 300, 144, "amber"],
        ["circle", 140, 168, 4, "amber", "amber"],
        ["circle", 220, 156, 4, "amber", "amber"],
        ["circle", 300, 144, 4, "amber", "amber"],
        ["text", 268, 128, "化合した O", "amber", 12, "center"],

        // Cu = 0.8 g の補助破線
        ["dash", 220, 90, 220, 180, "dim"],
        ["dash", 60, 90, 220, 90, "dim"],
        ["dash", 60, 156, 220, 156, "dim"],
        ["text", 54, 90, "1.0", "purple", 12, "right"],
        ["text", 54, 156, "0.2", "amber", 12, "right"],
        ["text", 140, 196, "0.4", "muted", 12, "center"],
        ["text", 220, 196, "0.8", "text", 12, "center"],
        ["text", 300, 196, "1.2", "muted", 12, "center"],

        // 右：定比例ボックス
        ["rect", 342, 32, 122, 126, "green", "green-fill"],
        ["text", 403, 54, "質量比は一定", "green", 13, "center"],
        ["text", 403, 82, "Cu : O : CuO", "text", 12, "center"],
        ["text", 403, 108, "= 4 : 1 : 5", "amber", 15, "center"],
        ["text", 403, 138, "Mg : O = 3 : 2", "muted", 12, "center"]
      ]
    },

    // 39. 電離式とイオンの電荷のつり合い（CuCl₂ → Cu²⁺ + 2Cl⁻）
    "chemistry-ionic-compound": {
      caption: "塩化銅(Ⅱ) CuCl₂ は水中で Cu²⁺ 1個と Cl⁻ 2個に電離する。陽イオンの総電荷 (+2) と陰イオンの総電荷 (−2) は常につり合う。",
      shapes: [
        ["text", 240, 22, "CuCl₂  →  Cu²⁺  +  2 Cl⁻", "text", 15, "center"],

        // 左：電離前（電気的中性）
        ["rect", 20, 44, 140, 102, "purple", "purple-fill"],
        ["text", 90, 62, "電離前（中性）", "purple", 12, "center"],
        ["circle", 52, 106, 15, "green", "green-fill"],
        ["text", 52, 106, "Cl", "text", 12, "center"],
        ["circle", 90, 106, 18, "red", "red-fill"],
        ["text", 90, 106, "Cu", "text", 12, "center"],
        ["circle", 128, 106, 15, "green", "green-fill"],
        ["text", 128, 106, "Cl", "text", 12, "center"],

        // 中央：電離矢印
        ["arrow", 168, 96, 226, 96, "amber"],
        ["text", 197, 78, "水に溶かす", "amber", 12, "center"],
        ["text", 197, 114, "電離", "amber", 12, "center"],

        // 右：電離後（水中）
        ["rect", 232, 44, 230, 102, "blue", "blue-fill"],
        ["text", 347, 62, "水中（イオンに分離）", "blue", 12, "center"],
        ["circle", 278, 106, 20, "red", "red-fill"],
        ["text", 278, 106, "Cu²⁺", "text", 12, "center"],
        ["text", 316, 106, "+", "muted", 14, "center"],
        ["circle", 360, 106, 18, "green", "green-fill"],
        ["text", 360, 106, "Cl⁻", "text", 12, "center"],
        ["circle", 418, 106, 18, "green", "green-fill"],
        ["text", 418, 106, "Cl⁻", "text", 12, "center"],

        // 下部：電荷保存
        ["rect", 20, 162, 442, 38, "amber", "amber-fill"],
        ["text", 241, 181, "電荷のつり合い：(+2) + 2×(−1) = 0   (xm = yn)", "text", 13, "center"]
      ]
    },

    // 40. 中和のイオン反応式と塩の生成（H⁺ + OH⁻ → H₂O と残る Na⁺, Cl⁻）
    "chemistry-ionic-neutralization": {
      caption: "塩酸（H⁺, Cl⁻）と水酸化ナトリウム水溶液（Na⁺, OH⁻）を混ぜると H⁺ + OH⁻ → H₂O が進み、残った Na⁺ と Cl⁻ が塩 NaCl になる。",
      shapes: [
        // 塩酸ビーカー
        ["text", 70, 26, "塩酸 (酸)", "red", 13, "center"],
        ["rect", 18, 42, 104, 110, "red", "red-fill"],
        ["circle", 50, 78, 16, "red", "red-fill"],
        ["text", 50, 78, "H⁺", "text", 12, "center"],
        ["circle", 90, 120, 16, "green", "green-fill"],
        ["text", 90, 120, "Cl⁻", "text", 12, "center"],

        ["text", 134, 96, "+", "text", 16, "center"],

        // NaOH ビーカー
        ["text", 198, 26, "NaOH (アルカリ)", "blue", 13, "center"],
        ["rect", 146, 42, 104, 110, "blue", "blue-fill"],
        ["circle", 178, 78, 18, "blue", "blue-fill"],
        ["text", 178, 78, "OH⁻", "text", 12, "center"],
        ["circle", 218, 120, 16, "amber", "amber-fill"],
        ["text", 218, 120, "Na⁺", "text", 12, "center"],

        ["arrow", 256, 96, 288, 96, "green"],

        // 中和後ビーカー
        ["text", 378, 26, "中和後の水溶液", "purple", 13, "center"],
        ["rect", 294, 42, 168, 110, "purple", "purple-fill"],
        ["rect", 306, 52, 144, 34, "green", "green-fill"],
        ["text", 378, 69, "H⁺ + OH⁻ → H₂O", "green", 12, "center"],
        ["text", 378, 100, "残るイオン（塩 NaCl）", "muted", 12, "center"],
        ["circle", 344, 128, 16, "amber", "amber-fill"],
        ["text", 344, 128, "Na⁺", "text", 12, "center"],
        ["circle", 412, 128, 16, "green", "green-fill"],
        ["text", 412, 128, "Cl⁻", "text", 12, "center"],

        // 下部まとめ
        ["rect", 18, 166, 444, 34, "green", "green-fill"],
        ["text", 240, 183, "中和の本質は H⁺ + OH⁻ → H₂O（残ったイオンから塩が生じる）", "text", 12, "center"]
      ]
    },

    // 41. 原子番号・質量数・粒子数とイオンの電子数
    "chemistry-nucleus-and-electrons": {
      caption: "原子核は陽子 Z 個と中性子 N 個からなり質量数 A = Z + N。イオンの電子数は価数 q を用いて n(e⁻) = Z − q で求まる。",
      shapes: [
        // 左：記号 23_11 Na+ の読み方
        ["rect", 18, 24, 198, 174, "blue", "blue-fill"],
        ["text", 117, 44, "質量数 A = Z + N", "amber", 12, "center"],
        ["text", 98, 80, "23", "amber", 14, "right"],
        ["text", 126, 98, "Na", "text", 16, "center"],
        ["text", 150, 78, "+", "purple", 14, "left"],
        ["text", 98, 116, "11", "red", 14, "right"],
        ["text", 117, 146, "原子番号 Z = 陽子数", "red", 12, "center"],
        ["text", 117, 176, "中性子数 N = 23 − 11 = 12", "blue", 12, "center"],

        // 中央：原子核＋電子殻模式図
        ["circle", 286, 94, 52, "blue", "transparent"],
        ["circle", 286, 94, 22, "red", "red-fill"],
        ["text", 286, 94, "核", "text", 13, "center"],
        ["circle", 234, 94, 4, "blue", "blue"],
        ["circle", 338, 94, 4, "blue", "blue"],
        ["circle", 286, 42, 4, "blue", "blue"],
        ["circle", 286, 146, 4, "blue", "blue"],

        // 右：内訳カード
        ["rect", 352, 28, 112, 60, "red", "red-fill"],
        ["text", 408, 48, "原子核 (A=23)", "red", 12, "center"],
        ["text", 408, 70, "p⁺:11  n⁰:12", "text", 12, "center"],

        ["rect", 352, 98, 112, 60, "purple", "purple-fill"],
        ["text", 408, 118, "電子数 n(e⁻)", "purple", 12, "center"],
        ["text", 408, 140, "Z − q = 10", "text", 12, "center"],

        // 右下：イオン公式
        ["rect", 230, 168, 234, 30, "green", "green-fill"],
        ["text", 347, 183, "陽イオン: Z−q  /  陰イオン: Z+|q|", "green", 12, "center"]
      ]
    },

    // 42. 電子配置と周期表の周期・族・価電子
    "chemistry-period-and-group": {
      caption: "使用している電子殻の数が周期、最外殻電子数 v が典型元素の族を決める（v=1,2はそのまま、v=3〜8は v+10 族）。",
      shapes: [
        // 左：17Cl の電子配置 (K2, L8, M7)
        ["circle", 96, 98, 66, "purple", "transparent"],
        ["circle", 96, 98, 46, "green", "transparent"],
        ["circle", 96, 98, 26, "amber", "transparent"],
        ["circle", 96, 98, 12, "red", "red-fill"],
        ["text", 96, 98, "Cl", "text", 12, "center"],
        ["text", 96, 72, "K:2", "amber", 12, "center"],
        ["text", 96, 52, "L:8", "green", 12, "center"],
        ["text", 96, 32, "M:7", "purple", 12, "center"],
        ["text", 96, 180, "電子殻 3 層 → 第3周期", "blue", 12, "center"],
        ["text", 96, 198, "最外殻 7 個 → 17族", "purple", 12, "center"],

        // 右：周期表抜粋グリッド
        ["text", 328, 20, "電子配置と周期表の対応", "text", 13, "center"],
        ["text", 216, 40, "1族", "muted", 12, "center"],
        ["text", 264, 40, "2族", "muted", 12, "center"],
        ["text", 324, 40, "13〜16", "muted", 12, "center"],
        ["text", 386, 40, "17族", "purple", 12, "center"],
        ["text", 438, 40, "18族", "amber", 12, "center"],

        // 第1周期
        ["rect", 194, 52, 44, 28, "blue", "blue-fill"],
        ["text", 216, 66, "H", "text", 12, "center"],
        ["rect", 416, 52, 44, 28, "amber", "amber-fill"],
        ["text", 438, 66, "He", "text", 12, "center"],

        // 第2周期
        ["rect", 194, 86, 44, 28, "blue", "blue-fill"],
        ["text", 216, 100, "Li", "text", 12, "center"],
        ["rect", 242, 86, 44, 28, "blue", "blue-fill"],
        ["text", 264, 100, "Be", "text", 12, "center"],
        ["rect", 290, 86, 68, 28, "dim", "transparent"],
        ["text", 324, 100, "B〜O", "muted", 12, "center"],
        ["rect", 362, 86, 48, 28, "purple", "purple-fill"],
        ["text", 386, 100, "F", "text", 12, "center"],
        ["rect", 416, 86, 44, 28, "amber", "amber-fill"],
        ["text", 438, 100, "Ne", "text", 12, "center"],

        // 第3周期（Cl 強調）
        ["rect", 194, 120, 44, 28, "green", "green-fill"],
        ["text", 216, 134, "Na", "green", 12, "center"],
        ["rect", 242, 120, 44, 28, "blue", "blue-fill"],
        ["text", 264, 134, "Mg", "text", 12, "center"],
        ["rect", 290, 120, 68, 28, "dim", "transparent"],
        ["text", 324, 134, "Al〜S", "muted", 12, "center"],
        ["rect", 362, 120, 48, 28, "purple", "purple-fill"],
        ["text", 386, 134, "Cl", "purple", 13, "center"],
        ["rect", 416, 120, 44, 28, "amber", "amber-fill"],
        ["text", 438, 134, "Ar", "text", 12, "center"],

        // ルールまとめ
        ["rect", 194, 158, 266, 44, "green", "green-fill"],
        ["text", 327, 172, "v=1,2 → v族  /  v=3〜8 → (v+10)族", "text", 12, "center"],
        ["text", 327, 192, "18族（希ガス）の価電子数は 0", "amber", 12, "center"]
      ]
    },

    // 43. 物質量（mol）と粒子数・アボガドロ定数（mol ハブ図）
    "chemistry-avogadro": {
      caption: "物質量 n [mol] を中心ハブに、粒子数 N（×N_A）・質量 w（×M）・0 ℃・1 atmでの理想気体の体積 V（×約22.4 L/mol）を相互換算する。",
      shapes: [
        // 上：粒子数 N
        ["rect", 156, 16, 168, 40, "blue", "blue-fill"],
        ["text", 240, 36, "粒子数 N [個]", "blue", 13, "center"],
        ["rect", 336, 16, 128, 40, "dim", "transparent"],
        ["text", 400, 29, "アボガドロ定数", "muted", 12, "center"],
        ["text", 400, 47, "6.02×10²³ /mol", "blue", 12, "center"],

        // 中央ハブ：物質量 n
        ["rect", 168, 88, 144, 44, "green", "green-fill"],
        ["text", 240, 110, "物質量 n [mol]", "green", 14, "center"],

        // 上↔中央 矢印
        ["arrow", 224, 86, 224, 58, "blue"],
        ["text", 214, 72, "× N_A", "blue", 12, "right"],
        ["arrow", 256, 58, 256, 86, "blue"],
        ["text", 266, 72, "÷ N_A", "blue", 12, "left"],

        // 左下：質量 w
        ["rect", 18, 158, 194, 44, "amber", "amber-fill"],
        ["text", 115, 172, "質量 w [g]", "amber", 13, "center"],
        ["text", 115, 190, "w = n M   (n = w / M)", "text", 12, "center"],
        ["arrow", 196, 134, 154, 156, "amber"],
        ["arrow", 166, 156, 208, 134, "amber"],
        ["text", 148, 140, "×M / ÷M", "amber", 12, "right"],

        // 右下：気体体積 V
        ["rect", 268, 158, 194, 44, "purple", "purple-fill"],
        ["text", 365, 172, "気体体積 V [L]", "purple", 13, "center"],
        ["text", 365, 190, "V = 22.4 n  (標準状態)", "text", 12, "center"],
        ["arrow", 284, 134, 326, 156, "purple"],
        ["arrow", 314, 156, 272, 134, "purple"],
        ["text", 332, 140, "×22.4 / ÷22.4", "purple", 12, "left"]
      ]
    },

    // 44. モル質量と質量・物質量の換算
    "chemistry-molar-mass": {
      caption: "1 mol あたりの質量がモル質量 M [g/mol]。粒子数は同じでも種類によって重さが異なり、n = w / M で相互換算する。",
      shapes: [
        // 左：1 mol あたりの質量比較バー
        ["text", 140, 22, "1 mol あたりの質量 M [g/mol]", "text", 13, "center"],
        ["line", 24, 148, 258, 148, "muted"],

        ["rect", 42, 120, 48, 28, "blue", "blue-fill"],
        ["text", 66, 106, "18 g", "blue", 12, "center"],
        ["text", 66, 164, "H₂O", "text", 12, "center"],

        ["rect", 116, 80, 48, 68, "amber", "amber-fill"],
        ["text", 140, 66, "44 g", "amber", 12, "center"],
        ["text", 140, 164, "CO₂", "text", 12, "center"],

        ["rect", 190, 56, 48, 92, "purple", "purple-fill"],
        ["text", 214, 42, "58.5 g", "purple", 12, "center"],
        ["text", 214, 164, "NaCl", "text", 12, "center"],

        ["text", 140, 190, "分子量・式量に g/mol を付与", "muted", 12, "center"],

        // 右：w ↔ n 換算ループ
        ["rect", 292, 34, 164, 38, "amber", "amber-fill"],
        ["text", 374, 53, "質量 w [g]", "amber", 13, "center"],

        ["arrow", 336, 74, 336, 124, "blue"],
        ["text", 326, 99, "÷ M", "blue", 13, "right"],
        ["arrow", 412, 124, 412, 74, "purple"],
        ["text", 422, 99, "× M", "purple", 13, "left"],

        ["rect", 292, 126, 164, 38, "green", "green-fill"],
        ["text", 374, 145, "物質量 n [mol]", "green", 13, "center"],

        ["text", 374, 190, "n = w / M  ,  w = n M", "text", 13, "center"]
      ]
    },

    // 45. 標準状態における気体のモル体積（22.4 L/mol）
    "chemistry-gas-molar-volume": {
      caption: "同じ温度と圧力では、理想気体のモル体積は気体の種類によらない。0 ℃・1 atm では約22.4 L/mol。",
      shapes: [
        ["text", 240, 22, "標準状態 (0℃, 1.013×10⁵ Pa) ：種類によらず 1 mol = 22.4 L", "green", 12, "center"],

        // 3つの等体積ボックス
        ["rect", 24, 46, 118, 98, "blue", "blue-fill"],
        ["text", 83, 66, "H₂  1 mol", "blue", 13, "center"],
        ["text", 83, 96, "22.4 L", "text", 15, "center"],
        ["text", 83, 126, "質量 2.0 g", "muted", 12, "center"],

        ["text", 160, 96, "=", "green", 16, "center"],

        ["rect", 178, 46, 122, 98, "amber", "amber-fill"],
        ["text", 239, 66, "O₂  1 mol", "amber", 13, "center"],
        ["text", 239, 96, "22.4 L", "text", 15, "center"],
        ["text", 239, 126, "質量 32.0 g", "muted", 12, "center"],

        ["text", 318, 96, "=", "green", 16, "center"],

        ["rect", 336, 46, 120, 98, "purple", "purple-fill"],
        ["text", 396, 66, "CO₂  1 mol", "purple", 13, "center"],
        ["text", 396, 96, "22.4 L", "text", 15, "center"],
        ["text", 396, 126, "質量 44.0 g", "muted", 12, "center"],

        // 下部公式
        ["rect", 42, 162, 396, 38, "green", "green-fill"],
        ["text", 240, 181, "n = V / 22.4    ⇔    V = 22.4 n  [L]", "text", 14, "center"]
      ]
    },

    // 46. モル濃度（メスフラスコと溶液全体の体積 V）
    "chemistry-molarity": {
      caption: "モル濃度 c = n / V は「溶液全体 1 L に含まれる溶質の物質量 [mol]」。メスフラスコの標線まで水を加えて溶液体積を V にする。",
      shapes: [
        // メスフラスコ外枠
        ["path", "M 102 26 L 102 78 L 54 156 Q 48 176 70 178 L 162 178 Q 184 176 178 156 L 130 78 L 130 26", "muted", "transparent"],
        // 内部溶液（標線 y=58 まで）
        ["rect", 104, 58, 24, 20, "transparent", "blue-fill"],
        ["path", "M 104 78 L 56 156 Q 51 174 70 176 L 162 176 Q 181 174 176 156 L 128 78 Z", "transparent", "blue-fill"],
        // 標線
        ["line", 92, 58, 140, 58, "red"],
        ["arrow", 174, 52, 144, 58, "red"],
        ["text", 180, 50, "標線 (溶液全体 V)", "red", 12, "left"],
        // 溶質粒子
        ["circle", 94, 134, 4, "amber", "amber"],
        ["circle", 142, 132, 4, "amber", "amber"],
        ["circle", 108, 158, 4, "amber", "amber"],
        ["circle", 132, 156, 4, "amber", "amber"],
        ["text", 116, 114, "溶質 n mol", "amber", 12, "center"],
        ["text", 116, 196, "メスフラスコ（体積 V [L]）", "blue", 12, "center"],

        // 右：公式＆注意カード
        ["rect", 268, 76, 194, 74, "purple", "purple-fill"],
        ["text", 365, 98, "c = n / V  [mol/L]", "text", 15, "center"],
        ["text", 365, 128, "n = c V   (mL→L 換算)", "purple", 12, "center"],

        ["rect", 268, 160, 194, 38, "amber", "amber-fill"],
        ["text", 365, 179, "※ 溶媒でなく溶液全体の体積", "amber", 12, "center"]
      ]
    },

    // 47. 化学反応式の係数比と量的関係（N₂ + 3H₂ → 2NH₃）
    "chemistry-stoichiometry": {
      caption: "プロパンの完全燃焼では C₃H₈、O₂、CO₂、H₂O の物質量比が 1 : 5 : 3 : 4 になる。同温・同圧で理想気体とみなせる物質どうしでは、物質量比が体積比に等しい。",
      shapes: [
        ["text", 240, 22, "1 N₂   +   3 H₂   →   2 NH₃", "text", 15, "center"],

        // 列1：N2
        ["rect", 24, 44, 110, 44, "blue", "blue-fill"],
        ["text", 79, 66, "係数 1 (N₂)", "blue", 13, "center"],
        ["arrow", 79, 90, 79, 110, "muted"],
        ["rect", 24, 112, 110, 46, "blue", "blue-fill"],
        ["text", 79, 128, "− 1 mol", "text", 13, "center"],
        ["text", 79, 146, "(22.4 L)", "muted", 12, "center"],

        ["text", 148, 66, "+", "muted", 15, "center"],
        ["text", 148, 135, ":", "muted", 15, "center"],

        // 列2：H2
        ["rect", 162, 44, 110, 44, "amber", "amber-fill"],
        ["text", 217, 66, "係数 3 (H₂)", "amber", 13, "center"],
        ["arrow", 217, 90, 217, 110, "muted"],
        ["rect", 162, 112, 110, 46, "amber", "amber-fill"],
        ["text", 217, 128, "− 3 mol", "text", 13, "center"],
        ["text", 217, 146, "(67.2 L)", "muted", 12, "center"],

        ["arrow", 280, 66, 316, 66, "green"],
        ["arrow", 280, 135, 316, 135, "green"],

        // 列3：NH3
        ["rect", 324, 44, 132, 44, "green", "green-fill"],
        ["text", 390, 66, "係数 2 (NH₃)", "green", 13, "center"],
        ["arrow", 390, 90, 390, 110, "muted"],
        ["rect", 324, 112, 132, 46, "green", "green-fill"],
        ["text", 390, 128, "+ 2 mol", "text", 13, "center"],
        ["text", 390, 146, "(44.8 L)", "muted", 12, "center"],

        // 下部まとめ
        ["rect", 24, 168, 432, 34, "purple", "purple-fill"],
        ["text", 240, 185, "係数比 = 変化する物質量(mol)比 = 気体体積比 (同温同圧)", "text", 12, "center"]
      ]
    },

    // 48. 過不足のある反応と制限反応物
    "chemistry-limiting-reactant": {
      caption: "2H₂ + O₂ → 2H₂O に H₂ 3.0 mol・O₂ 2.0 mol を混ぜると、n/係数が小さい H₂（1.5）が先に尽きる制限反応物となり O₂ が 0.5 mol 余る。",
      shapes: [
        ["text", 240, 20, "例：2 H₂ + O₂ → 2 H₂O  (前：H₂ 3.0 mol, O₂ 2.0 mol)", "text", 12, "center"],

        // 左：反応前後のバー比較
        ["text", 38, 60, "H₂", "blue", 12, "center"],
        ["rect", 60, 48, 108, 24, "blue", "blue-fill"],
        ["text", 174, 60, "3.0 (全消費)", "blue", 12, "left"],

        ["text", 38, 92, "O₂", "amber", 12, "center"],
        ["rect", 60, 80, 54, 24, "amber", "amber-fill"],
        ["rect", 114, 80, 18, 24, "red", "red-fill"],
        ["text", 138, 92, "2.0 (0.5 余り)", "amber", 12, "left"],

        ["arrow", 114, 110, 114, 132, "green"],
        ["text", 124, 121, "反応進行 ξ = 1.5 mol", "green", 12, "left"],

        ["text", 38, 148, "O₂", "red", 12, "center"],
        ["rect", 60, 136, 18, 24, "red", "red-fill"],
        ["text", 86, 148, "0.5 mol 残存", "red", 12, "left"],

        ["text", 38, 180, "H₂O", "green", 12, "center"],
        ["rect", 60, 168, 108, 24, "green", "green-fill"],
        ["text", 174, 180, "3.0 mol 生成", "green", 12, "left"],

        // 右：制限反応物の判定カード
        ["rect", 282, 44, 180, 148, "purple", "purple-fill"],
        ["text", 372, 66, "制限反応物の判定", "purple", 13, "center"],
        ["text", 372, 94, "H₂：3.0 / 2 = 1.5", "blue", 12, "center"],
        ["text", 372, 118, "O₂：2.0 / 1 = 2.0", "amber", 12, "center"],
        ["text", 372, 146, "最小値 ξ = 1.5", "green", 13, "center"],
        ["text", 372, 174, "→ H₂ が反応量を決定", "text", 12, "center"]
      ]
    },

    // 49. 水素イオン濃度と pH（pH 0–14 酸性・中性・塩基性カラースケール）
    "chemistry-ph": {
      caption: "25 ℃ の pH スケール（0〜14）。pH が 1 下がるごとに [H⁺] は 10 倍になり、pH = 7 が中性（[H⁺] = [OH⁻] = 10⁻⁷ mol/L）。",
      shapes: [
        ["text", 240, 22, "pH スケール（25 ℃）：pH = −log₁₀[H⁺]", "text", 14, "center"],

        // pH 目盛り数字
        ["text", 30, 50, "0", "red", 12, "center"],
        ["text", 120, 50, "3", "amber", 12, "center"],
        ["text", 240, 50, "7", "green", 13, "center"],
        ["text", 360, 50, "11", "blue", 12, "center"],
        ["text", 450, 50, "14", "purple", 12, "center"],

        // 5色スケール帯 (x = 30..450, 30px / 1 pH)
        ["rect", 30, 66, 90, 36, "red", "red-fill"],
        ["text", 75, 84, "強酸性", "red", 12, "center"],
        ["rect", 120, 66, 90, 36, "amber", "amber-fill"],
        ["text", 165, 84, "弱酸性", "amber", 12, "center"],
        ["rect", 210, 66, 60, 36, "green", "green-fill"],
        ["text", 240, 84, "中性", "green", 12, "center"],
        ["rect", 270, 66, 90, 36, "blue", "blue-fill"],
        ["text", 315, 84, "弱塩基性", "blue", 12, "center"],
        ["rect", 360, 66, 90, 36, "purple", "purple-fill"],
        ["text", 405, 84, "強塩基性", "purple", 12, "center"],
        ["line", 240, 60, 240, 108, "green"],

        // [H+] 濃度対応
        ["text", 42, 124, "10⁰", "red", 12, "center"],
        ["text", 120, 124, "10⁻³", "amber", 12, "center"],
        ["text", 240, 124, "10⁻⁷ mol/L", "green", 12, "center"],
        ["text", 360, 124, "10⁻¹¹", "blue", 12, "center"],
        ["text", 440, 124, "10⁻¹⁴", "purple", 12, "center"],

        // 酸性・塩基性の向き矢印
        ["arrow", 224, 156, 36, 156, "red"],
        ["text", 130, 144, "[H⁺] 大・酸性強い", "red", 12, "center"],
        ["arrow", 256, 156, 444, 156, "purple"],
        ["text", 350, 144, "[OH⁻] 大・塩基性強い", "purple", 12, "center"],

        // 身近な例
        ["text", 88, 190, "塩酸・レモン汁", "red", 12, "center"],
        ["text", 240, 190, "純水 (pH = 7)", "green", 12, "center"],
        ["text", 392, 190, "石けん水・NaOH", "purple", 12, "center"]
      ]
    },

    // 50. 酸化数の決定規則と酸化・還元の判定（酸化数数直線）
    "chemistry-oxidation-number": {
      caption: "酸化数の数直線（硫黄 S の例）。酸化数が増える（右向き）と酸化（電子を失う）、減る（左向き）と還元（電子を得る）。",
      shapes: [
        // 上：酸化方向矢印
        ["text", 240, 24, "酸化（ΔON > 0：電子 e⁻ を失う）", "red", 13, "center"],
        ["arrow", 72, 44, 408, 44, "red"],

        // 数直線 (-2 から +6 まで 50px 刻み: x = 40..440)
        ["arrow", 24, 114, 460, 114, "muted"],
        ["line", 40, 108, 40, 120, "muted"],
        ["line", 140, 108, 140, 120, "muted"],
        ["line", 240, 108, 240, 120, "muted"],
        ["line", 340, 108, 340, 120, "muted"],
        ["line", 440, 108, 440, 120, "muted"],

        ["text", 40, 134, "−2", "blue", 12, "center"],
        ["text", 140, 134, "0", "green", 12, "center"],
        ["text", 240, 134, "+2", "muted", 12, "center"],
        ["text", 340, 134, "+4", "amber", 12, "center"],
        ["text", 440, 134, "+6", "red", 12, "center"],

        // 硫黄化合物のプロット
        ["circle", 40, 114, 5, "blue", "blue"],
        ["text", 46, 86, "H₂S", "blue", 13, "center"],
        ["circle", 140, 114, 5, "green", "green"],
        ["text", 140, 86, "S (単体)", "green", 13, "center"],
        ["circle", 340, 114, 5, "amber", "amber"],
        ["text", 340, 86, "SO₂", "amber", 13, "center"],
        ["circle", 440, 114, 5, "red", "red"],
        ["text", 430, 86, "H₂SO₄", "red", 13, "center"],

        // 下：還元方向矢印
        ["arrow", 408, 158, 72, 158, "blue"],
        ["text", 240, 176, "還元（ΔON < 0：電子 e⁻ を受け取る）", "blue", 13, "center"],
        ["text", 240, 200, "規則：単体 0・H は +1・O は −2・総和 = 全体の電荷", "muted", 12, "center"]
      ]
    },

    // 51. 酸化還元反応の電子収支（還元剤 → 酸化剤への電子移動）
    "chemistry-redox-electron-accounting": {
      caption: "酸化還元反応では還元剤が放出する電子の物質量と酸化剤が受け取る電子の物質量が等しい（z_酸 c_酸 V_酸 = z_還 c_還 V_還）。",
      shapes: [
        ["text", 240, 22, "酸化還元滴定の電子収支（放出 e⁻ = 受取 e⁻）", "text", 13, "center"],

        // 左：還元剤（電子ドナー）
        ["rect", 18, 44, 154, 102, "blue", "blue-fill"],
        ["text", 95, 66, "還元剤 (電子ドナー)", "blue", 12, "center"],
        ["text", 95, 92, "自身は酸化される", "text", 12, "center"],
        ["text", 95, 120, "放出：n_還 · z_還", "amber", 12, "center"],

        // 中央：電子移動
        ["circle", 240, 62, 16, "amber", "amber-fill"],
        ["text", 240, 62, "e⁻", "amber", 13, "center"],
        ["arrow", 176, 92, 304, 92, "amber"],
        ["text", 240, 112, "電子の移動", "amber", 12, "center"],
        ["text", 240, 132, "mol 数が一致", "green", 12, "center"],

        // 右：酸化剤（電子アクセプター）
        ["rect", 308, 44, 154, 102, "red", "red-fill"],
        ["text", 385, 66, "酸化剤 (アクセプター)", "red", 12, "center"],
        ["text", 385, 92, "自身は還元される", "text", 12, "center"],
        ["text", 385, 120, "受取：n_酸 · z_酸", "amber", 12, "center"],

        // 下部：滴定等式
        ["rect", 24, 162, 432, 38, "green", "green-fill"],
        ["text", 240, 181, "n_酸 z_酸 = n_還 z_還   ⇔   z_酸 c_酸 V_酸 = z_還 c_還 V_還", "green", 12, "center"]
      ]
    },

    // 52. 結晶の密度とアボガドロ定数（単位格子の質量と体積）
    "chemistry-crystal-density": {
      caption: "結晶の密度 d は単位格子 1 個あたりの質量（nM / N_A）を体積 a³ で割った値に等しい（d = nM / (N_A a³)）。",
      shapes: [
        // 左：単位格子キューブ
        ["text", 104, 22, "単位格子 (体積 a³)", "blue", 13, "center"],
        ["dash", 82, 46, 158, 46, "dim"],
        ["dash", 82, 46, 82, 122, "dim"],
        ["dash", 82, 122, 158, 122, "dim"],
        ["line", 158, 46, 158, 122, "dim"],
        ["line", 52, 76, 82, 46, "muted"],
        ["line", 128, 76, 158, 46, "muted"],
        ["dash", 52, 152, 82, 122, "dim"],
        ["line", 128, 152, 158, 122, "muted"],
        ["rect", 52, 76, 76, 76, "blue", "blue-fill"],
        // 格子内の粒子表現
        ["circle", 52, 76, 5, "blue", "blue"],
        ["circle", 128, 76, 5, "blue", "blue"],
        ["circle", 52, 152, 5, "blue", "blue"],
        ["circle", 128, 152, 5, "blue", "blue"],
        ["circle", 105, 99, 7, "amber", "amber"],
        ["text", 38, 114, "a", "blue", 13, "center"],
        ["text", 90, 168, "a [cm]", "blue", 12, "center"],
        ["text", 104, 194, "格子内粒子数 n 個", "amber", 12, "center"],

        // 右：密度導出ステップ
        ["rect", 204, 24, 258, 48, "amber", "amber-fill"],
        ["text", 333, 40, "① 単位格子 1 個の質量 m", "amber", 12, "center"],
        ["text", 333, 60, "m = n × (M / N_A)  [g]", "text", 12, "center"],

        ["rect", 204, 82, 258, 38, "blue", "blue-fill"],
        ["text", 333, 101, "② 単位格子の体積 V = a³  [cm³]", "text", 12, "center"],

        ["arrow", 333, 122, 333, 140, "green"],

        ["rect", 204, 142, 258, 56, "green", "green-fill"],
        ["text", 333, 162, "d = m / V = n M / (N_A a³)", "green", 14, "center"],
        ["text", 333, 184, "※ 辺長 a は cm に換算して代入", "muted", 12, "center"]
      ]
    },

    // 53. ボイル・シャルルの法則（ボイル P-V 曲線 ＆ シャルル V-T 直線）
    "chemistry-gas-state-ratios": {
      caption: "一定量の気体は温度一定で PV = 一定（ボイル）、圧力一定で V/T = 一定（シャルル）を満たし、まとめて P₁V₁/T₁ = P₂V₂/T₂ となる。",
      shapes: [
        ["text", 240, 18, "ボイル・シャルルの法則：P₁V₁ / T₁ = P₂V₂ / T₂ = 一定", "green", 13, "center"],
        ["dash", 244, 36, 244, 204, "dim"],

        // 左：ボイルの法則 (P-V 反比例)
        ["text", 136, 40, "ボイルの法則 (T 一定)", "blue", 12, "center"],
        ["arrow", 46, 174, 218, 174, "muted"],
        ["arrow", 46, 174, 46, 48, "muted"],
        ["text", 224, 174, "V", "text", 12, "left"],
        ["text", 32, 56, "P", "text", 12, "center"],
        ["path", "M 64 58 Q 84 148 206 160", "blue", "transparent"],
        ["circle", 87, 109, 4, "amber", "amber"],
        ["circle", 146, 146, 4, "amber", "amber"],
        ["text", 148, 86, "P ∝ 1 / V", "blue", 12, "center"],
        ["text", 148, 108, "PV = 一定", "amber", 12, "center"],
        ["text", 134, 196, "反比例（双曲線）", "muted", 12, "center"],

        // 右：シャルルの法則 (V-T 比例)
        ["text", 364, 40, "シャルルの法則 (P 一定)", "purple", 12, "center"],
        ["arrow", 278, 174, 444, 174, "muted"],
        ["arrow", 278, 174, 278, 48, "muted"],
        ["text", 448, 174, "T", "text", 12, "left"],
        ["text", 264, 56, "V", "text", 12, "center"],
        ["dash", 278, 174, 314, 146, "purple"],
        ["line", 314, 146, 434, 52, "purple"],
        ["circle", 278, 174, 4, "red", "red"],
        ["text", 278, 192, "0 K", "red", 12, "center"],
        ["text", 352, 82, "V ∝ T", "purple", 12, "center"],
        ["text", 396, 134, "V / T = 一定", "green", 12, "center"],
        ["text", 378, 196, "絶対温度 T[K] に比例", "muted", 12, "center"]
      ]
    },

    // 54. ドルトンの分圧の法則とモル分率
    "chemistry-partial-pressure": {
      caption: "互いに反応しない気体 A・B を混合すると、全圧は各分圧の和（P = P_A + P_B）になり、各分圧はモル分率に比例する。",
      shapes: [
        // 左：コックで仕切られた 2 室
        ["text", 58, 30, "気体 A", "blue", 12, "center"],
        ["rect", 20, 44, 76, 86, "blue", "blue-fill"],
        ["circle", 42, 68, 4, "blue", "blue"],
        ["circle", 74, 86, 4, "blue", "blue"],
        ["circle", 48, 110, 4, "blue", "blue"],
        ["text", 58, 146, "n_A, P_A", "blue", 12, "center"],

        ["line", 96, 87, 126, 87, "muted"],
        ["circle", 111, 87, 8, "red", "red-fill"],
        ["text", 111, 68, "閉", "red", 12, "center"],

        ["text", 164, 30, "気体 B", "purple", 12, "center"],
        ["rect", 126, 44, 76, 86, "purple", "purple-fill"],
        ["circle", 148, 70, 4, "purple", "purple"],
        ["circle", 180, 82, 4, "purple", "purple"],
        ["circle", 156, 110, 4, "purple", "purple"],
        ["text", 164, 146, "n_B, P_B", "purple", 12, "center"],

        // 中央矢印
        ["arrow", 208, 87, 254, 87, "green"],
        ["text", 231, 68, "混合", "green", 12, "center"],

        // 右：混合後の容器
        ["text", 361, 30, "混合気体（全圧 P）", "green", 13, "center"],
        ["rect", 260, 44, 202, 86, "green", "green-fill"],
        ["circle", 282, 64, 4, "blue", "blue"],
        ["circle", 346, 114, 4, "blue", "blue"],
        ["circle", 420, 68, 4, "blue", "blue"],
        ["circle", 308, 112, 4, "purple", "purple"],
        ["circle", 386, 64, 4, "purple", "purple"],
        ["circle", 442, 112, 4, "purple", "purple"],
        ["text", 361, 88, "P = P_A + P_B", "text", 14, "center"],

        // 下部公式
        ["rect", 20, 164, 442, 38, "amber", "amber-fill"],
        ["text", 241, 183, "全圧 P = P_A + P_B   /   分圧 P_i = (n_i / n_全) P = x_i P", "text", 12, "center"]
      ]
    },

    // 55. ヘンリーの法則（加圧による気体の溶解量増加）
    "chemistry-henry-law": {
      caption: "溶解度の小さい気体は一定温度で圧力 P に比例して溶ける（n ∝ P）。圧力を 2 倍にすると溶解 mol は 2 倍だが、その圧力での体積は不変。",
      shapes: [
        // 左シリンダー：圧力 P
        ["arrow", 86, 18, 86, 44, "amber"],
        ["text", 118, 28, "圧力 P", "amber", 12, "center"],
        ["rect", 24, 46, 124, 124, "muted", "transparent"],
        ["rect", 26, 48, 120, 10, "amber", "amber-fill"],
        ["rect", 26, 112, 120, 56, "transparent", "blue-fill"],
        ["line", 26, 112, 146, 112, "blue"],
        // 気相 3 個・液相 2 個
        ["circle", 54, 78, 4, "purple", "purple"],
        ["circle", 86, 92, 4, "purple", "purple"],
        ["circle", 118, 76, 4, "purple", "purple"],
        ["circle", 64, 138, 4, "purple", "purple"],
        ["circle", 110, 144, 4, "purple", "purple"],
        ["text", 86, 188, "溶解量 n mol", "blue", 12, "center"],

        // 矢印
        ["arrow", 156, 108, 194, 108, "green"],
        ["text", 175, 90, "2倍加圧", "green", 12, "center"],

        // 中央シリンダー：圧力 2P
        ["arrow", 248, 18, 248, 58, "red"],
        ["arrow", 278, 18, 278, 58, "red"],
        ["text", 306, 28, "2 P", "red", 12, "center"],
        ["rect", 200, 46, 124, 124, "muted", "transparent"],
        ["rect", 202, 60, 120, 10, "red", "red-fill"],
        ["rect", 202, 112, 120, 56, "transparent", "blue-fill"],
        ["line", 202, 112, 322, 112, "blue"],
        // 気相 6 個・液相 4 個
        ["circle", 220, 84, 4, "purple", "purple"],
        ["circle", 242, 98, 4, "purple", "purple"],
        ["circle", 262, 82, 4, "purple", "purple"],
        ["circle", 282, 96, 4, "purple", "purple"],
        ["circle", 302, 84, 4, "purple", "purple"],
        ["circle", 264, 102, 4, "purple", "purple"],
        ["circle", 224, 132, 4, "purple", "purple"],
        ["circle", 252, 150, 4, "purple", "purple"],
        ["circle", 280, 132, 4, "purple", "purple"],
        ["circle", 304, 148, 4, "purple", "purple"],
        ["text", 262, 188, "溶解量 2n mol", "red", 12, "center"],

        // 右：まとめカード
        ["rect", 336, 44, 128, 132, "purple", "purple-fill"],
        ["text", 400, 68, "ヘンリーの法則", "purple", 12, "center"],
        ["text", 400, 96, "n ∝ P,  w ∝ P", "text", 13, "center"],
        ["text", 400, 128, "その圧力での体積", "muted", 12, "center"],
        ["text", 400, 152, "V_同圧 = 一定", "green", 13, "center"]
      ]
    },

    // 56. ラウールの法則（純溶媒 vs 溶液の蒸気圧曲線と表面妨害）
    "chemistry-raoult-vapor-lowering": {
      caption: "不揮発性溶質が液面の一部を占めて溶媒の蒸発を妨げるため、溶液の蒸気圧 P は純溶媒 P₀ より ΔP = P₀ x_溶質 だけ下がる。",
      shapes: [
        // 左上：純溶媒 vs 溶液の液面イメージ
        ["rect", 22, 44, 78, 56, "blue", "blue-fill"],
        ["arrow", 42, 44, 42, 22, "blue"],
        ["arrow", 61, 44, 61, 22, "blue"],
        ["arrow", 80, 44, 80, 22, "blue"],
        ["text", 61, 114, "純溶媒 P₀", "blue", 12, "center"],

        ["rect", 116, 44, 78, 56, "purple", "purple-fill"],
        ["circle", 132, 50, 5, "amber", "amber"],
        ["circle", 156, 50, 5, "amber", "amber"],
        ["circle", 180, 50, 5, "amber", "amber"],
        ["arrow", 144, 44, 144, 24, "purple"],
        ["text", 155, 114, "溶液 P", "purple", 12, "center"],

        ["rect", 22, 134, 174, 62, "amber", "amber-fill"],
        ["text", 109, 154, "溶質が蒸発を妨げる", "amber", 12, "center"],
        ["text", 109, 178, "P = P₀ x_溶媒", "text", 13, "center"],

        // 右：蒸気圧曲線 P vs T
        ["arrow", 248, 176, 452, 176, "muted"],
        ["arrow", 248, 176, 248, 22, "muted"],
        ["text", 458, 176, "T", "text", 12, "left"],
        ["text", 234, 30, "P", "text", 12, "center"],

        ["path", "M 264 156 Q 344 132 420 34", "blue", "transparent"],
        ["text", 350, 44, "純溶媒 P₀", "blue", 12, "center"],

        ["path", "M 264 166 Q 356 148 440 66", "purple", "transparent"],
        ["text", 418, 128, "溶液 P", "purple", 12, "center"],

        // 蒸気圧降下 ΔP
        ["dash", 380, 82, 380, 176, "dim"],
        ["arrow", 380, 82, 380, 116, "amber"],
        ["text", 370, 99, "ΔP", "amber", 12, "right"],
        ["text", 352, 198, "ΔP = P₀ − P = P₀ x_溶質", "green", 12, "center"]
      ]
    },

    // 57. 凝固点降下（過冷却と ΔT_f を示す冷却曲線）
    "chemistry-freezing-point-depression": {
      caption: "純溶媒は過冷却後に凝固点 T₀ で一定温度を保つが、溶液はより低い温度 T_f で凝固が始まり濃縮に伴って温度がさらに下がる。",
      shapes: [
        // 座標軸
        ["arrow", 56, 184, 442, 184, "muted"],
        ["arrow", 56, 184, 56, 20, "muted"],
        ["text", 448, 184, "t", "text", 12, "left"],
        ["text", 38, 28, "温度", "text", 12, "center"],

        // 純溶媒の冷却曲線（過冷却→水平凝固）
        ["path", "M 68 34 L 136 104 L 154 78 L 352 78 L 396 116", "blue", "transparent"],
        ["text", 252, 64, "純溶媒（温度一定で凝固）", "blue", 12, "center"],
        ["dash", 56, 78, 154, 78, "blue"],
        ["text", 50, 78, "T₀", "blue", 12, "right"],

        // 溶液の冷却曲線（過冷却→右下がり凝固）
        ["path", "M 68 44 L 184 156 L 204 122 L 418 150", "purple", "transparent"],
        ["text", 322, 166, "溶液（濃縮され温度低下）", "purple", 12, "center"],
        ["dash", 56, 122, 204, 122, "purple"],
        ["text", 50, 122, "T_f", "purple", 12, "right"],

        // 過冷却マーカー
        ["circle", 184, 156, 4, "amber", "amber"],
        ["text", 142, 168, "過冷却", "amber", 12, "center"],

        // 凝固点降下 ΔTf 矢印
        ["arrow", 92, 80, 92, 120, "red"],
        ["text", 100, 100, "ΔT_f", "red", 13, "left"],

        // 公式カード
        ["rect", 316, 22, 148, 34, "green", "green-fill"],
        ["text", 390, 39, "ΔT_f = i K_f m", "green", 13, "center"]
      ]
    },

    // 58. 熱量測定と反応エンタルピー（簡易熱量計と計算フロー）
    "chemistry-calorimetry": {
      caption: "断熱した簡易熱量計の温度変化 ΔT から放出熱量 Q = (mc + C)ΔT を求め、反応した物質量 n で割って ΔH = −Q / n を得る。",
      shapes: [
        // 左：簡易熱量計模式図
        ["rect", 30, 48, 156, 124, "muted", "transparent"],
        ["rect", 44, 74, 128, 86, "amber", "amber-fill"],
        ["line", 44, 86, 172, 86, "red"],
        // 温度計
        ["rect", 82, 24, 10, 104, "text", "transparent"],
        ["circle", 87, 132, 7, "red", "red"],
        ["line", 87, 126, 87, 56, "red"],
        ["arrow", 108, 66, 108, 32, "red"],
        ["text", 116, 46, "ΔT 上昇", "red", 12, "left"],
        // かくはん棒
        ["line", 142, 28, 142, 136, "blue"],
        ["line", 128, 136, 156, 136, "blue"],
        ["text", 108, 152, "溶液 m・比熱 c", "text", 12, "center"],
        ["text", 108, 192, "断熱容器（熱容量 C）", "muted", 12, "center"],

        // 右：計算ステップ
        ["rect", 210, 30, 252, 64, "amber", "amber-fill"],
        ["text", 336, 50, "① 放出熱量 Q の測定", "amber", 13, "center"],
        ["text", 336, 76, "Q = (m c + C) ΔT  [J]", "text", 13, "center"],

        ["arrow", 336, 96, 336, 114, "green"],

        ["rect", 210, 116, 252, 82, "purple", "purple-fill"],
        ["text", 336, 136, "② 1 mol あたりの反応エンタルピー", "purple", 12, "center"],
        ["text", 336, 160, "ΔH = − Q / n  [J/mol]", "text", 14, "center"],
        ["text", 336, 184, "発熱：ΔT > 0 → ΔH < 0", "red", 12, "center"]
      ]
    },

    // 59. 結合エネルギーと反応エンタルピー（切断で上昇・生成で下降）
    "chemistry-average-bond-enthalpy": {
      caption: "反応物の結合をすべて切って気体原子にするのに +ΣE(反応物) 吸収し、生成物の結合形成で −ΣE(生成物) 放出する差が ΔH。",
      shapes: [
        // 縦軸 H
        ["arrow", 34, 196, 34, 20, "muted"],
        ["text", 20, 32, "H", "text", 13, "center"],

        // 上段：ばらばらの気体原子
        ["line", 148, 40, 348, 40, "amber"],
        ["text", 248, 24, "気体原子 2H(g) + 2Cl(g)", "amber", 12, "center"],

        // 中段左：反応物
        ["line", 52, 122, 184, 122, "blue"],
        ["text", 118, 138, "反応物 H₂ + Cl₂", "blue", 12, "center"],

        // 下段右：生成物
        ["line", 296, 168, 440, 168, "green"],
        ["text", 368, 184, "生成物 2 HCl", "green", 12, "center"],

        // 上向き：結合切断 (+ΣE_反応物)
        ["arrow", 164, 120, 164, 44, "red"],
        ["text", 156, 72, "結合切断 (+)", "red", 12, "right"],
        ["text", 156, 92, "+ΣE(反応物)", "red", 12, "right"],

        // 下向き：結合生成 (−ΣE_生成物)
        ["arrow", 322, 44, 322, 166, "purple"],
        ["text", 332, 92, "結合生成 (−)", "purple", 12, "left"],
        ["text", 332, 112, "−ΣE(生成物)", "purple", 12, "left"],

        // 正味の ΔH
        ["dash", 184, 122, 294, 122, "dim"],
        ["arrow", 240, 124, 240, 166, "green"],
        ["text", 232, 146, "ΔH", "green", 13, "right"],

        // 下部公式
        ["text", 246, 202, "ΔH = ΣE_結合(反応物) − ΣE_結合(生成物)", "text", 12, "center"]
      ]
    },

    // 60. 電気量と電池の電気的仕事（Q = It = n(e⁻)F, W = QE）
    "chemistry-electrical-work-cell": {
      caption: "電池から外部回路に流した電気量が Q のとき、一定の端子電圧 V での電気的仕事は QV。一定の可逆起電力 E を用いた最大仕事は QE。",
      shapes: [
        // 左：電池と外部負荷の回路図
        ["line", 44, 86, 72, 86, "red"],
        ["line", 50, 98, 66, 98, "blue"],
        ["text", 30, 92, "E", "amber", 13, "center"],
        ["path", "M 58 86 L 58 44 L 192 44 L 192 72", "muted", "transparent"],
        ["path", "M 58 98 L 58 152 L 192 152 L 192 124", "muted", "transparent"],

        ["circle", 192, 98, 26, "green", "green-fill"],
        ["text", 192, 98, "仕事 W", "green", 12, "center"],

        ["arrow", 94, 34, 156, 34, "red"],
        ["text", 125, 20, "電流 I [A]", "red", 12, "center"],
        ["arrow", 100, 164, 152, 164, "blue"],
        ["text", 125, 182, "電子 n(e⁻) mol", "blue", 12, "center"],
        ["text", 122, 98, "Q = I t", "amber", 13, "center"],

        // 右：電気量→電気的仕事カード
        ["rect", 244, 28, 218, 66, "amber", "amber-fill"],
        ["text", 353, 48, "① 流れた電気量 Q [C]", "amber", 12, "center"],
        ["text", 353, 74, "Q = I t = n(e⁻) F", "text", 14, "center"],

        ["arrow", 353, 96, 353, 114, "green"],

        ["rect", 244, 116, 218, 82, "green", "green-fill"],
        ["text", 353, 136, "② 電池の電気的仕事 W [J]", "green", 12, "center"],
        ["text", 353, 160, "W = Q E = n(e⁻) F E", "text", 14, "center"],
        ["text", 353, 184, "F = 9.65×10⁴ C/mol", "muted", 12, "center"]
      ]
    },

    // 61. 平均の反応速度と化学量論係数（濃度–時間グラフの割線の傾き）
    "chemistry-average-rate": {
      caption: "時間区間 [t₁, t₂] の平均の反応速度は、濃度–時間曲線上の 2 点を結ぶ割線の傾き（−Δ[A]/Δt）を反応式の係数で割ってそろえる。",
      shapes: [
        // 座標軸
        ["arrow", 58, 184, 330, 184, "muted"],
        ["arrow", 58, 184, 58, 20, "muted"],
        ["text", 336, 184, "t", "text", 12, "left"],
        ["text", 42, 28, "濃度", "text", 12, "center"],

        // 反応物 [A] 曲線（減少）と生成物 [C] 曲線（増加）
        ["path", "M 68 38 Q 130 120 318 164", "blue", "transparent"],
        ["text", 92, 42, "[A] 減少", "blue", 12, "left"],
        ["path", "M 68 180 Q 138 98 318 58", "green", "transparent"],
        ["text", 276, 46, "[C] 増加", "green", 12, "center"],

        // [A] 曲線上の厳密な 2 点 (107, 77) と (202, 129) を結ぶ割線
        ["line", 107, 77, 202, 129, "amber"],
        ["circle", 107, 77, 4.5, "amber", "amber"],
        ["circle", 202, 129, 4.5, "amber", "amber"],
        ["dash", 107, 77, 107, 129, "red"],
        ["dash", 107, 129, 202, 129, "red"],
        ["text", 99, 104, "Δ[A]", "red", 12, "right"],
        ["text", 154, 144, "Δt", "red", 12, "center"],
        ["dash", 107, 129, 107, 184, "dim"],
        ["dash", 202, 129, 202, 184, "dim"],
        ["text", 107, 198, "t₁", "muted", 12, "center"],
        ["text", 202, 198, "t₂", "muted", 12, "center"],

        // 右：速度定義カード
        ["rect", 346, 34, 118, 150, "purple", "purple-fill"],
        ["text", 405, 56, "平均の反応速度", "purple", 12, "center"],
        ["text", 405, 84, "割線の傾き", "amber", 12, "center"],
        ["text", 405, 114, "−Δ[A] / aΔt", "blue", 12, "center"],
        ["text", 405, 138, "=", "text", 13, "center"],
        ["text", 405, 162, "+Δ[C] / cΔt", "green", 12, "center"]
      ]
    },

    // 62. 反応商 Q と反応の進行方向（Q < K 正反応・Q > K 逆反応）
    "chemistry-reaction-quotient": {
      caption: "現在の濃度比である反応商 Q と平衡定数 K を比べることで、Q < K なら正反応、Q > K なら逆反応が進むと判定できる。",
      shapes: [
        ["text", 240, 22, "Q = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)  と平衡定数 K の比較", "text", 13, "center"],

        // 左：Q < K（正反応）
        ["rect", 18, 44, 174, 100, "blue", "blue-fill"],
        ["text", 105, 64, "Q < K", "blue", 15, "center"],
        ["text", 105, 88, "生成物が不足", "muted", 12, "center"],
        ["arrow", 52, 110, 158, 110, "blue"],
        ["text", 105, 130, "正反応 (→) が進行", "text", 12, "center"],

        // 中央：Q = K（平衡）
        ["rect", 200, 44, 80, 100, "green", "green-fill"],
        ["text", 240, 72, "Q = K", "green", 14, "center"],
        ["text", 240, 100, "平衡", "text", 14, "center"],
        ["text", 240, 126, "変化停止", "muted", 12, "center"],

        // 右：Q > K（逆反応）
        ["rect", 288, 44, 174, 100, "red", "red-fill"],
        ["text", 375, 64, "Q > K", "red", 15, "center"],
        ["text", 375, 88, "生成物が過剰", "muted", 12, "center"],
        ["arrow", 428, 110, 322, 110, "red"],
        ["text", 375, 130, "逆反応 (←) が進行", "text", 12, "center"],

        // 下部：Q 軸上で K へ収束する様子
        ["arrow", 34, 176, 444, 176, "muted"],
        ["text", 452, 176, "Q", "text", 13, "left"],
        ["arrow", 80, 162, 220, 162, "blue"],
        ["arrow", 400, 162, 260, 162, "red"],
        ["circle", 240, 176, 6, "green", "green"],
        ["text", 240, 198, "平衡定数 K（収束先）", "green", 12, "center"]
      ]
    },

    // 63. 圧平衡定数と濃度平衡定数の関係（K_p = K_c (RT)^Δn）
    "chemistry-kp-kc": {
      caption: "理想気体の分圧 P_i = [i]RT を代入すると K_p = K_c (RT)^Δn が導かれる。気体の係数差 Δn = 0 のときは K_p = K_c。",
      shapes: [
        // 上部：Kc → Kp 変換ブリッジ
        ["rect", 18, 22, 152, 66, "blue", "blue-fill"],
        ["text", 94, 42, "濃度平衡定数 K_c", "blue", 12, "center"],
        ["text", 94, 68, "[C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ", "text", 12, "center"],

        ["arrow", 174, 55, 306, 55, "amber"],
        ["text", 240, 36, "P_i = [i] R T 代入", "amber", 12, "center"],
        ["text", 240, 72, "× (R T)^Δn", "green", 13, "center"],

        ["rect", 310, 22, 152, 66, "purple", "purple-fill"],
        ["text", 386, 42, "圧平衡定数 K_p", "purple", 12, "center"],
        ["text", 386, 68, "P_Cᶜ P_Dᵈ / P_Aᵃ P_Bᵇ", "text", 12, "center"],

        // 中央式
        ["text", 240, 106, "K_p = K_c (R T)^Δn     [ Δn = (c + d) − (a + b) ]", "green", 13, "center"],

        // 下部：Δn の 3 パターン例
        ["rect", 18, 124, 138, 76, "blue", "blue-fill"],
        ["text", 87, 144, "Δn = −2 (< 0)", "blue", 12, "center"],
        ["text", 87, 166, "N₂+3H₂ ⇌ 2NH₃", "text", 12, "center"],
        ["text", 87, 186, "K_p = K_c(RT)⁻²", "muted", 12, "center"],

        ["rect", 171, 124, 138, 76, "green", "green-fill"],
        ["text", 240, 144, "Δn = 0", "green", 12, "center"],
        ["text", 240, 166, "H₂+I₂ ⇌ 2HI", "text", 12, "center"],
        ["text", 240, 186, "K_p = K_c", "green", 12, "center"],

        ["rect", 324, 124, 138, 76, "amber", "amber-fill"],
        ["text", 393, 144, "Δn = +1 (> 0)", "amber", 12, "center"],
        ["text", 393, 166, "N₂O₄ ⇌ 2NO₂", "text", 12, "center"],
        ["text", 393, 186, "K_p = K_c(RT)", "muted", 12, "center"]
      ]
    },

    // 64. 水のイオン積と pH・pOH（[H⁺][OH⁻] = K_w ＆ pH + pOH = 14）
    "chemistry-water-ion-product": {
      caption: "25 ℃ では [H⁺][OH⁻] = K_w = 1.0×10⁻¹⁴ が常に成り立ち、対数表記では pH + pOH = 14。高温では吸熱電離が進み K_w は増大する。",
      shapes: [
        // 左：[H+] vs [OH-] 双曲線
        ["arrow", 52, 174, 224, 174, "muted"],
        ["arrow", 52, 174, 52, 24, "muted"],
        ["text", 230, 174, "[H⁺]", "text", 12, "left"],
        ["text", 36, 30, "[OH⁻]", "text", 12, "center"],

        ["path", "M 68 42 Q 92 138 210 158", "blue", "transparent"],
        ["path", "M 92 32 Q 118 118 216 138", "amber", "transparent"],
        ["circle", 114, 114, 4.5, "green", "green"],
        ["dash", 52, 114, 114, 114, "dim"],
        ["dash", 114, 114, 114, 174, "dim"],
        ["text", 46, 114, "10⁻⁷", "green", 12, "right"],
        ["text", 114, 192, "10⁻⁷", "green", 12, "center"],
        ["text", 168, 72, "高温で K_w 大", "amber", 12, "center"],
        ["text", 158, 128, "25℃ (10⁻¹⁴)", "blue", 12, "center"],

        // 右：pH + pOH = 14 の相補バー
        ["text", 360, 24, "25 ℃ で  pH + pOH = 14", "purple", 13, "center"],

        ["text", 262, 62, "酸", "red", 12, "right"],
        ["rect", 268, 48, 42, 28, "red", "red-fill"],
        ["text", 289, 62, "3", "red", 12, "center"],
        ["rect", 310, 48, 148, 28, "blue", "blue-fill"],
        ["text", 384, 62, "pOH = 11", "blue", 12, "center"],

        ["text", 262, 102, "中", "green", 12, "right"],
        ["rect", 268, 88, 95, 28, "green", "green-fill"],
        ["text", 315, 102, "pH = 7", "green", 12, "center"],
        ["rect", 363, 88, 95, 28, "green", "green-fill"],
        ["text", 410, 102, "pOH = 7", "green", 12, "center"],

        ["text", 262, 142, "塩", "purple", 12, "right"],
        ["rect", 268, 128, 148, 28, "purple", "purple-fill"],
        ["text", 342, 142, "pH = 11", "purple", 12, "center"],
        ["rect", 416, 128, 42, 28, "amber", "amber-fill"],
        ["text", 437, 142, "3", "amber", 12, "center"],

        ["rect", 252, 168, 210, 32, "green", "green-fill"],
        ["text", 357, 184, "K_w = [H⁺][OH⁻] = 1.0×10⁻¹⁴", "text", 12, "center"]
      ]
    },

    // 65. 弱酸の電離定数と電離度・水素イオン濃度
    "chemistry-weak-acid": {
      caption: "弱酸 HA は水中でごく一部しか電離しない（α ≪ 1）。K_a = cα²/(1−α) ≈ cα² より α ≈ √(K_a/c)、[H⁺] ≈ √(cK_a) が導かれる。",
      shapes: [
        // 左：弱酸水溶液のミクロ模式図
        ["text", 94, 22, "弱酸 HA 水溶液 (α ≪ 1)", "blue", 12, "center"],
        ["rect", 20, 38, 148, 134, "blue", "blue-fill"],
        ["rect", 34, 52, 52, 26, "blue", "blue-fill"],
        ["text", 60, 65, "HA", "text", 12, "center"],
        ["rect", 102, 52, 52, 26, "blue", "blue-fill"],
        ["text", 128, 65, "HA", "text", 12, "center"],
        ["rect", 34, 90, 52, 26, "blue", "blue-fill"],
        ["text", 60, 103, "HA", "text", 12, "center"],
        ["rect", 102, 90, 52, 26, "blue", "blue-fill"],
        ["text", 128, 103, "HA", "text", 12, "center"],
        ["circle", 62, 146, 14, "red", "red-fill"],
        ["text", 62, 146, "H⁺", "text", 12, "center"],
        ["circle", 126, 146, 14, "purple", "purple-fill"],
        ["text", 126, 146, "A⁻", "text", 12, "center"],
        ["text", 94, 190, "大半は未電離の分子 HA", "muted", 12, "center"],

        // 右：平衡濃度と近似式
        ["text", 326, 24, "HA   ⇌   H⁺   +   A⁻", "text", 14, "center"],
        ["rect", 190, 42, 86, 50, "blue", "blue-fill"],
        ["text", 233, 58, "[HA]", "blue", 12, "center"],
        ["text", 233, 78, "c(1 − α)", "text", 12, "center"],

        ["rect", 284, 42, 84, 50, "red", "red-fill"],
        ["text", 326, 58, "[H⁺]", "red", 12, "center"],
        ["text", 326, 78, "c α", "text", 12, "center"],

        ["rect", 376, 42, 86, 50, "purple", "purple-fill"],
        ["text", 419, 58, "[A⁻]", "purple", 12, "center"],
        ["text", 419, 78, "c α", "text", 12, "center"],

        ["arrow", 326, 94, 326, 112, "amber"],

        ["rect", 190, 114, 272, 86, "green", "green-fill"],
        ["text", 326, 134, "K_a = cα² / (1 − α) ≈ cα²", "green", 13, "center"],
        ["text", 326, 160, "α ≈ √(K_a / c)", "amber", 13, "center"],
        ["text", 326, 184, "[H⁺] = cα ≈ √(c K_a)", "text", 13, "center"]
      ]
    },

    // 66. 塩の加水分解定数と pH（弱酸の塩 A⁻ + H₂O ⇌ HA + OH⁻）
    "chemistry-salt-hydrolysis": {
      caption: "弱酸と強塩基の塩（例：CH₃COONa）は完全電離した陰イオン A⁻ が水と反応して OH⁻ を生じるため塩基性を示す（K_h = K_w / K_a）。",
      shapes: [
        // ステップ1：完全電離
        ["rect", 18, 28, 128, 86, "blue", "blue-fill"],
        ["text", 82, 48, "弱酸の塩", "blue", 12, "center"],
        ["text", 82, 72, "CH₃COONa", "text", 13, "center"],
        ["text", 82, 96, "完全電離 → A⁻", "muted", 12, "center"],

        ["arrow", 148, 71, 180, 71, "amber"],

        // ステップ2：加水分解平衡
        ["rect", 184, 22, 278, 98, "purple", "purple-fill"],
        ["text", 323, 42, "陰イオン A⁻ が水と反応（加水分解）", "purple", 12, "center"],
        ["text", 323, 72, "A⁻ + H₂O   ⇌   HA + OH⁻", "text", 14, "center"],
        ["text", 323, 100, "OH⁻ が生じる → 水溶液は弱塩基性", "green", 12, "center"],

        // 下部：Kh と [OH-] 公式
        ["rect", 18, 134, 444, 68, "green", "green-fill"],
        ["text", 240, 154, "加水分解定数  K_h = [HA][OH⁻] / [A⁻] = K_w / K_a", "green", 13, "center"],
        ["text", 240, 182, "h ≈ √(K_h / c)    ⇒    [OH⁻] = c h ≈ √(c K_w / K_a)", "text", 13, "center"]
      ]
    },

    // 67. 溶解度積からのモル溶解度と共通イオン効果
    "chemistry-ksp-solubility-common-ion": {
      caption: "難溶性塩 AgCl は純水中では s = √K_sp 溶けるが、共通イオン Cl⁻ を含む NaCl 水溶液中では平衡が左へ移り s' ≈ K_sp / c へ激減する。",
      shapes: [
        // 左：純水中
        ["text", 107, 24, "純水中 (共通イオンなし)", "blue", 12, "center"],
        ["rect", 20, 40, 174, 114, "blue", "blue-fill"],
        ["circle", 70, 76, 15, "red", "red-fill"],
        ["text", 70, 76, "Ag⁺", "text", 12, "center"],
        ["circle", 144, 76, 15, "green", "green-fill"],
        ["text", 144, 76, "Cl⁻", "text", 12, "center"],
        ["text", 107, 110, "[Ag⁺] = [Cl⁻] = s", "text", 12, "center"],
        ["rect", 50, 130, 114, 20, "amber", "amber-fill"],
        ["text", 107, 140, "AgCl (固体)", "text", 12, "center"],

        ["rect", 20, 164, 174, 36, "blue", "blue-fill"],
        ["text", 107, 182, "s = √K_sp", "blue", 14, "center"],

        // 中央矢印
        ["arrow", 200, 96, 250, 96, "red"],
        ["text", 225, 76, "NaCl 添加", "red", 12, "center"],
        ["text", 225, 116, "s が激減", "red", 12, "center"],

        // 右：NaCl 水溶液中（共通イオン Cl-）
        ["text", 359, 24, "c mol/L NaCl 中 (共通 Cl⁻)", "purple", 12, "center"],
        ["rect", 256, 40, 206, 114, "purple", "purple-fill"],
        ["circle", 284, 72, 14, "green", "green-fill"],
        ["text", 284, 72, "Cl⁻", "text", 12, "center"],
        ["circle", 334, 68, 14, "green", "green-fill"],
        ["text", 334, 68, "Cl⁻", "text", 12, "center"],
        ["circle", 384, 72, 14, "green", "green-fill"],
        ["text", 384, 72, "Cl⁻", "text", 12, "center"],
        ["circle", 434, 80, 14, "green", "green-fill"],
        ["text", 434, 80, "Cl⁻", "text", 12, "center"],
        ["text", 359, 110, "[Cl⁻] ≈ c,  [Ag⁺] = s'", "text", 12, "center"],
        ["rect", 296, 130, 126, 20, "amber", "amber-fill"],
        ["text", 359, 140, "AgCl (ほぼ不溶)", "text", 12, "center"],

        ["rect", 256, 164, 206, 36, "purple", "purple-fill"],
        ["text", 359, 182, "s' ≈ K_sp / c   (≪ s)", "purple", 14, "center"]
      ]
    },

    // 68. 炭素の同素体の配位数と共有結合数（ダイヤモンド vs 黒鉛）
    "chemistry-carbon-allotrope-coordination": {
      caption: "ダイヤモンドは正四面体（配位数 4・結合数 2N_C）で電気を通さない。黒鉛は正六角形層状（配位数 3・σ結合 3/2 N_C）で電気伝導性をもつ。",
      shapes: [
        ["dash", 240, 18, 240, 204, "dim"],

        // 左：ダイヤモンド（正四面体配位）
        ["text", 120, 22, "ダイヤモンド（正四面体）", "blue", 13, "center"],
        // 薄い正四面体ガイド
        ["dash", 120, 48, 70, 122, "dim"],
        ["dash", 120, 48, 170, 122, "dim"],
        ["dash", 70, 122, 170, 122, "dim"],
        ["dash", 70, 122, 126, 144, "dim"],
        ["dash", 170, 122, 126, 144, "dim"],
        // 4本の共有結合
        ["line", 120, 96, 120, 48, "blue"],
        ["line", 120, 96, 70, 122, "blue"],
        ["line", 120, 96, 170, 122, "blue"],
        ["line", 120, 96, 126, 144, "amber"],
        // 炭素原子
        ["circle", 120, 96, 9, "blue", "blue"],
        ["circle", 120, 48, 7, "blue", "blue-fill"],
        ["circle", 70, 122, 7, "blue", "blue-fill"],
        ["circle", 170, 122, 7, "blue", "blue-fill"],
        ["circle", 126, 144, 7, "amber", "amber-fill"],
        ["text", 120, 170, "配位数 4  →  結合数 = 2 N_C", "blue", 12, "center"],
        ["text", 120, 192, "不対電子なし（絶縁体）", "muted", 12, "center"],

        // 右：黒鉛（正六角形の層状構造）
        ["text", 360, 22, "黒鉛（正六角形の層状構造）", "purple", 13, "center"],
        // 上層（2つの六角形）
        ["path", "M 284 72 L 308 56 L 340 56 L 364 72 L 340 88 L 308 88 Z", "purple", "purple-fill"],
        ["path", "M 364 72 L 388 56 L 420 56 L 444 72 L 420 88 L 388 88 Z", "purple", "purple-fill"],
        // 層間の分子間力（破線）
        ["dash", 308, 88, 308, 116, "amber"],
        ["dash", 364, 72, 364, 132, "amber"],
        ["dash", 420, 88, 420, 116, "amber"],
        ["text", 364, 102, "弱い分子間力", "amber", 12, "center"],
        // 下層（2つの六角形）
        ["path", "M 284 132 L 308 116 L 340 116 L 364 132 L 340 148 L 308 148 Z", "purple", "purple-fill"],
        ["path", "M 364 132 L 388 116 L 420 116 L 444 132 L 420 148 L 388 148 Z", "purple", "purple-fill"],
        ["text", 360, 170, "配位数 3  →  σ結合 = 3/2 N_C", "purple", 12, "center"],
        ["text", 360, 192, "自由電子 1個/C（電気伝導）", "green", 12, "center"]
      ]
    },

    // 69. 二酸化炭素と石灰水の二段階反応
    "chemistry-carbon-dioxide-limewater": {
      caption: "石灰水に CO₂ を通じると白色沈殿 CaCO₃ が生じ、さらに過剰に通じると水溶性の Ca(HCO₃)₂ となって再び無色透明に溶ける。",
      shapes: [
        // 上部：加熱で元に戻る矢印
        ["path", "M 402 48 L 402 26 L 240 26 L 240 44", "red", "transparent"],
        ["arrow", 240, 34, 240, 48, "red"],
        ["text", 321, 18, "加熱 (−CO₂, −H₂O)", "red", 12, "center"],

        // 段階1：石灰水
        ["rect", 18, 50, 116, 94, "blue", "blue-fill"],
        ["text", 76, 74, "Ca(OH)₂", "blue", 13, "center"],
        ["text", 76, 100, "無色透明", "text", 12, "center"],
        ["text", 76, 124, "(石灰水)", "muted", 12, "center"],

        ["arrow", 138, 97, 176, 97, "amber"],
        ["text", 157, 76, "+CO₂", "amber", 12, "center"],
        ["text", 157, 118, "少量", "amber", 12, "center"],

        // 段階2：白濁（CaCO3 沈殿）
        ["rect", 180, 50, 120, 94, "amber", "amber-fill"],
        ["text", 240, 74, "CaCO₃ ↓", "amber", 14, "center"],
        ["text", 240, 100, "白く濁る", "text", 12, "center"],
        ["text", 240, 124, "(白色沈殿)", "muted", 12, "center"],

        ["arrow", 304, 97, 342, 97, "green"],
        ["text", 323, 76, "+CO₂", "green", 12, "center"],
        ["text", 323, 118, "過剰", "green", 12, "center"],

        // 段階3：再溶解 Ca(HCO3)2
        ["rect", 346, 50, 116, 94, "purple", "purple-fill"],
        ["text", 404, 74, "Ca(HCO₃)₂", "purple", 12, "center"],
        ["text", 404, 100, "無色透明", "text", 12, "center"],
        ["text", 404, 124, "(再溶解)", "muted", 12, "center"],

        // 下部：2つの反応式
        ["text", 240, 172, "① Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O", "amber", 12, "center"],
        ["text", 240, 194, "② CaCO₃ + H₂O + CO₂ ⇌ Ca(HCO₃)₂", "purple", 12, "center"]
      ]
    },

    // 70. 不飽和炭化水素への水素付加と不飽和結合数
    "chemistry-hydrocarbon-hydrogen-addition": {
      caption: "接触水素化では三重結合 t が 2 mol、二重結合 d が 1 mol の H₂ を吸収し、環構造 r は切れずに残るため n(H₂)/n = d + 2t。",
      shapes: [
        // 三重結合（アルキン）
        ["rect", 18, 24, 118, 92, "red", "red-fill"],
        ["text", 77, 42, "三重結合 (t 個)", "red", 12, "center"],
        ["text", 42, 72, "C", "text", 13, "center"],
        ["line", 54, 66, 100, 66, "text"],
        ["line", 54, 72, 100, 72, "text"],
        ["line", 54, 78, 100, 78, "text"],
        ["text", 112, 72, "C", "text", 13, "center"],
        ["text", 77, 100, "+2 H₂ / 結合", "amber", 12, "center"],

        ["arrow", 140, 70, 178, 70, "amber"],
        ["text", 159, 54, "+H₂", "amber", 12, "center"],

        // 二重結合（アルケン）
        ["rect", 182, 24, 118, 92, "purple", "purple-fill"],
        ["text", 241, 42, "二重結合 (d 個)", "purple", 12, "center"],
        ["text", 206, 72, "C", "text", 13, "center"],
        ["line", 218, 68, 264, 68, "text"],
        ["line", 218, 76, 264, 76, "text"],
        ["text", 276, 72, "C", "text", 13, "center"],
        ["text", 241, 100, "+1 H₂ / 結合", "amber", 12, "center"],

        ["arrow", 304, 70, 342, 70, "amber"],
        ["text", 323, 54, "+H₂", "amber", 12, "center"],

        // 単結合（飽和）
        ["rect", 346, 24, 116, 92, "green", "green-fill"],
        ["text", 404, 42, "飽和結合", "green", 12, "center"],
        ["text", 370, 72, "C", "text", 13, "center"],
        ["line", 382, 72, 426, 72, "text"],
        ["text", 438, 72, "C", "text", 13, "center"],
        ["text", 404, 100, "飽和 (0 H₂)", "green", 12, "center"],

        // 下部：環の保存と付加量公式
        ["rect", 18, 134, 174, 66, "blue", "blue-fill"],
        ["text", 105, 154, "環 r 個は切れない", "blue", 12, "center"],
        ["text", 105, 178, "生成物: CₙH₂ₙ₊₂₋₂ᵣ", "text", 12, "center"],

        ["rect", 204, 134, 258, 66, "green", "green-fill"],
        ["text", 333, 154, "付加した H₂ の物質量比", "green", 12, "center"],
        ["text", 333, 180, "n(H₂) / n(試料) = d + 2 t", "text", 14, "center"]
      ]
    },

    // 71. アルコールの級数と段階的酸化（第1級・第2級・第3級）
    "chemistry-alcohol-oxidation-accounting": {
      caption: "第1級アルコールはアルデヒドを経てカルボン酸へ 2 段階酸化され、第2級はケトンで止まり、第3級は酸化されにくい。",
      shapes: [
        // 1段目：第1級アルコール → アルデヒド → カルボン酸
        ["rect", 18, 20, 122, 50, "blue", "blue-fill"],
        ["text", 79, 36, "第1級アルコール", "blue", 12, "center"],
        ["text", 79, 56, "R-CH₂OH", "text", 12, "center"],

        ["arrow", 144, 45, 186, 45, "amber"],
        ["text", 165, 32, "[O]", "amber", 12, "center"],

        ["rect", 190, 20, 110, 50, "amber", "amber-fill"],
        ["text", 245, 36, "アルデヒド", "amber", 12, "center"],
        ["text", 245, 56, "R-CHO", "text", 12, "center"],

        ["arrow", 304, 45, 346, 45, "red"],
        ["text", 325, 32, "[O]", "red", 12, "center"],

        ["rect", 350, 20, 112, 50, "red", "red-fill"],
        ["text", 406, 36, "カルボン酸", "red", 12, "center"],
        ["text", 406, 56, "R-COOH", "text", 12, "center"],

        // 2段目：第2級アルコール → ケトン
        ["rect", 18, 86, 122, 50, "purple", "purple-fill"],
        ["text", 79, 102, "第2級アルコール", "purple", 12, "center"],
        ["text", 79, 122, "R₁CH(OH)R₂", "text", 12, "center"],

        ["arrow", 144, 111, 186, 111, "amber"],
        ["text", 165, 98, "[O]", "amber", 12, "center"],

        ["rect", 190, 86, 110, 50, "green", "green-fill"],
        ["text", 245, 102, "ケトン", "green", 12, "center"],
        ["text", 245, 122, "R₁-CO-R₂", "text", 12, "center"],

        ["dash", 308, 111, 346, 111, "dim"],
        ["text", 406, 111, "酸化ストップ", "muted", 12, "center"],

        // 3段目：第3級アルコール
        ["rect", 18, 152, 122, 50, "muted", "transparent"],
        ["text", 79, 168, "第3級アルコール", "muted", 12, "center"],
        ["text", 79, 188, "R₃C-OH", "text", 12, "center"],

        ["rect", 190, 152, 272, 50, "dim", "transparent"],
        ["text", 326, 168, "α炭素に H がなく酸化されにくい", "muted", 12, "center"],
        ["text", 326, 188, "※ 酸化 1 段 = 脱水素 (−2H)", "amber", 12, "center"]
      ]
    },

    // 72. エステル化平衡と平衡定数
    "chemistry-esterification-equilibrium": {
      caption: "エステル化平衡は左辺 2 mol ⇌ 右辺 2 mol のため、平衡定数の式で全体積 V が約分され物質量比のみで K を計算できる。",
      shapes: [
        // 反応物（左辺）
        ["rect", 18, 28, 94, 58, "red", "red-fill"],
        ["text", 65, 46, "カルボン酸", "red", 12, "center"],
        ["text", 65, 68, "R-COOH", "text", 12, "center"],

        ["text", 122, 57, "+", "muted", 14, "center"],

        ["rect", 132, 28, 94, 58, "blue", "blue-fill"],
        ["text", 179, 46, "アルコール", "blue", 12, "center"],
        ["text", 179, 68, "R'-OH", "text", 12, "center"],

        // 可逆矢印
        ["arrow", 232, 46, 284, 46, "green"],
        ["text", 258, 30, "エステル化", "green", 12, "center"],
        ["arrow", 284, 68, 232, 68, "amber"],
        ["text", 258, 84, "加水分解", "amber", 12, "center"],

        // 生成物（右辺）
        ["rect", 290, 28, 96, 58, "purple", "purple-fill"],
        ["text", 338, 46, "エステル", "purple", 12, "center"],
        ["text", 338, 68, "R-COOR'", "text", 12, "center"],

        ["text", 396, 57, "+", "muted", 14, "center"],

        ["rect", 406, 28, 56, 58, "green", "green-fill"],
        ["text", 434, 46, "水", "green", 12, "center"],
        ["text", 434, 68, "H₂O", "text", 12, "center"],

        // 体積キャンセルの説明
        ["rect", 18, 104, 444, 38, "amber", "amber-fill"],
        ["text", 240, 123, "左辺 2 mol ⇌ 右辺 2 mol  ⇒  体積 V が約分されて消える！", "amber", 12, "center"],

        // 平衡定数ボックス
        ["rect", 18, 152, 444, 50, "purple", "purple-fill"],
        ["text", 240, 170, "K = (n_エステル · n_水) / (n_酸 · n_アルコール)", "text", 13, "center"],
        ["text", 240, 190, "※ 濃硫酸は触媒（平衡移動の K 値は変えない）", "muted", 12, "center"]
      ]
    },

    // 73. 付加重合の重合度と平均分子量
    "chemistry-addition-polymer-degree": {
      caption: "付加重合では単量体の二重結合が開いてそのまま直列に結合するため、脱離分子がなく M_高分子 = n · M_単量体 が成り立つ。",
      shapes: [
        // 左：単量体 n 個
        ["rect", 18, 30, 128, 96, "blue", "blue-fill"],
        ["text", 82, 48, "単量体 (n 個)", "blue", 12, "center"],
        ["text", 46, 78, "CH₂", "text", 12, "center"],
        ["line", 66, 74, 98, 74, "amber"],
        ["line", 66, 82, 98, 82, "amber"],
        ["text", 118, 78, "CH₂", "text", 12, "center"],
        ["text", 82, 108, "分子量 M_単", "blue", 12, "center"],

        // 中央矢印
        ["arrow", 150, 78, 212, 78, "green"],
        ["text", 181, 58, "付加重合", "green", 12, "center"],
        ["text", 181, 98, "脱離なし", "amber", 12, "center"],

        // 右：高分子鎖（重合度 n）
        ["rect", 216, 30, 246, 96, "purple", "purple-fill"],
        ["text", 339, 48, "付加重合体（重合度 n）", "purple", 12, "center"],
        ["line", 224, 80, 240, 80, "text"],
        ["rect", 240, 66, 44, 28, "green", "green-fill"],
        ["text", 262, 80, "M", "text", 12, "center"],
        ["line", 284, 80, 296, 80, "text"],
        ["rect", 296, 66, 44, 28, "green", "green-fill"],
        ["text", 318, 80, "M", "text", 12, "center"],
        ["line", 340, 80, 352, 80, "text"],
        ["rect", 352, 66, 44, 28, "green", "green-fill"],
        ["text", 374, 80, "M", "text", 12, "center"],
        ["dash", 396, 80, 412, 80, "muted"],
        ["rect", 412, 66, 34, 28, "amber", "amber-fill"],
        ["text", 429, 80, "n", "amber", 12, "center"],
        ["line", 446, 80, 456, 80, "text"],
        ["text", 339, 110, "−(CH₂−CH₂)ₙ−   (質量はそのまま合計)", "muted", 12, "center"],

        // 下部公式
        ["rect", 18, 144, 444, 56, "green", "green-fill"],
        ["text", 240, 164, "M_高分子 = n · M_単量体   ⇔   n = M_高分子 / M_単量体", "text", 13, "center"],
        ["text", 240, 186, "※ 縮合重合と異なり H₂O などの脱離質量を引かない", "amber", 12, "center"]
      ]
    },

    // 74. ペプチド結合の数と鎖状ペプチドの分子量
    "chemistry-peptide-amide-count": {
      caption: "n 個のアミノ酸が鎖状に脱水縮合すると、ペプチド結合（−CO−NH−）は (n − 1) 個でき、水分子が (n − 1) 個脱離する。",
      shapes: [
        ["text", 240, 20, "鎖状ペプチド（n = 4 個のアミノ酸 → ペプチド結合 3 個）", "text", 12, "center"],

        // 4 つのアミノ酸残基ブロック
        ["rect", 22, 68, 76, 46, "blue", "blue-fill"],
        ["text", 60, 91, "AA₁", "blue", 13, "center"],

        ["rect", 140, 68, 76, 46, "purple", "purple-fill"],
        ["text", 178, 91, "AA₂", "purple", 13, "center"],

        ["rect", 258, 68, 76, 46, "blue", "blue-fill"],
        ["text", 296, 91, "AA₃", "blue", 13, "center"],

        ["rect", 376, 68, 76, 46, "purple", "purple-fill"],
        ["text", 414, 91, "AA₄", "purple", 13, "center"],

        // 3 つのペプチド結合と脱離 H2O
        ["line", 98, 91, 140, 91, "amber"],
        ["circle", 119, 91, 5, "amber", "amber"],
        ["arrow", 119, 82, 119, 52, "red"],
        ["text", 119, 40, "−H₂O", "red", 12, "center"],

        ["line", 216, 91, 258, 91, "amber"],
        ["circle", 237, 91, 5, "amber", "amber"],
        ["arrow", 237, 82, 237, 52, "red"],
        ["text", 237, 40, "−H₂O", "red", 12, "center"],

        ["line", 334, 91, 376, 91, "amber"],
        ["circle", 355, 91, 5, "amber", "amber"],
        ["arrow", 355, 82, 355, 52, "red"],
        ["text", 355, 40, "−H₂O", "red", 12, "center"],

        ["text", 237, 130, "−CO−NH−  (ペプチド結合：n − 1 個)", "amber", 12, "center"],

        // 下部公式カード
        ["rect", 22, 148, 430, 54, "green", "green-fill"],
        ["text", 237, 166, "結合数 = n − 1   /   脱離 H₂O = (n − 1) 分子", "green", 12, "center"],
        ["text", 237, 188, "M_ペプチド = ΣM_i − 18 (n − 1)", "text", 14, "center"]
      ]
    },

    // 75. 等電子イオンのイオン半径の大小関係
    "chemistry-isoelectronic-radius": {
      caption: "電子数（電子配置）が同じイオンでは、原子番号（核電荷 Z）が大きいほど原子核が電子殻を強く引き寄せるため、イオン半径は小さくなる。",
      shapes: [
        ["text", 240, 18, "等電子イオン（電子数 10：Ne型 K2 L8）の半径比較", "text", 13, "center"],

        // イオン記号と大小記号
        ["text", 68, 42, "O²⁻", "blue", 14, "center"],
        ["text", 114, 42, ">", "amber", 14, "center"],
        ["text", 158, 42, "F⁻", "blue", 14, "center"],
        ["text", 202, 42, ">", "amber", 14, "center"],
        ["text", 244, 42, "Na⁺", "purple", 14, "center"],
        ["text", 285, 42, ">", "amber", 14, "center"],
        ["text", 324, 42, "Mg²⁺", "amber", 14, "center"],
        ["text", 365, 42, ">", "amber", 14, "center"],
        ["text", 404, 42, "Al³⁺", "green", 14, "center"],

        // O²⁻ (Z=8)
        ["circle", 68, 96, 36, "blue", "blue-fill"],
        ["circle", 68, 96, 18, "dim", "transparent"],
        ["circle", 68, 96, 4, "red", "red"],
        ["text", 68, 146, "Z=8", "muted", 12, "center"],

        // F⁻ (Z=9)
        ["circle", 158, 96, 31, "blue", "blue-fill"],
        ["circle", 158, 96, 16, "dim", "transparent"],
        ["circle", 158, 96, 5, "red", "red"],
        ["text", 158, 146, "Z=9", "muted", 12, "center"],

        // Na⁺ (Z=11)
        ["circle", 244, 96, 26, "purple", "purple-fill"],
        ["circle", 244, 96, 14, "dim", "transparent"],
        ["circle", 244, 96, 6, "red", "red"],
        ["text", 244, 146, "Z=11", "muted", 12, "center"],

        // Mg²⁺ (Z=12)
        ["circle", 324, 96, 22, "amber", "amber-fill"],
        ["circle", 324, 96, 12, "dim", "transparent"],
        ["circle", 324, 96, 7, "red", "red"],
        ["text", 324, 146, "Z=12", "muted", 12, "center"],

        // Al³⁺ (Z=13)
        ["circle", 404, 96, 18, "green", "green-fill"],
        ["circle", 404, 96, 11, "dim", "transparent"],
        ["circle", 404, 96, 8, "red", "red"],
        ["text", 404, 146, "Z=13", "muted", 12, "center"],

        // Z 増加の矢印と結論カード
        ["arrow", 46, 162, 434, 162, "red"],
        ["rect", 20, 172, 440, 32, "amber", "amber-fill"],
        ["text", 240, 188, "核電荷 Z が大きいほど電子殻を強く引く ⇒ イオン半径 r は小", "text", 12, "center"]
      ]
    },

    // 76. 形式電荷の計算（配位結合・多原子イオンの電荷分布）
    "chemistry-formal-charge": {
      caption: "共有電子対を 2 原子に 1 個ずつ均等分配したときの見かけの電荷が形式電荷。H₃O⁺ の O や NH₄⁺ の N は形式電荷が +1 になる。",
      shapes: [
        ["text", 240, 19, "共有電子を均等分配した見かけの電荷 ＝ 形式電荷 q_FC", "text", 12, "center"],

        // 左：オキソニウムイオン H₃O⁺
        ["rect", 18, 34, 212, 124, "blue", "blue-fill"],
        ["text", 124, 48, "オキソニウムイオン H₃O⁺", "blue", 12, "center"],
        // 非共有電子対（O の上）
        ["circle", 119, 66, 3, "amber", "amber"],
        ["circle", 129, 66, 3, "amber", "amber"],
        // 結合線（右は配位結合矢印）
        ["line", 112, 92, 74, 107, "text"],
        ["line", 124, 99, 124, 115, "text"],
        ["arrow", 136, 92, 174, 107, "green"],
        // 共有電子の均等分割破線
        ["dash", 89, 92, 97, 106, "amber"],
        ["dash", 116, 107, 132, 107, "amber"],
        ["dash", 159, 92, 151, 106, "amber"],
        // 原子円
        ["circle", 124, 86, 13, "purple", "purple-fill"],
        ["text", 124, 86, "O", "text", 13, "center"],
        ["text", 152, 70, "+1", "red", 13, "center"],
        ["circle", 64, 112, 11, "blue", "blue-fill"],
        ["text", 64, 112, "H", "text", 12, "center"],
        ["circle", 124, 126, 11, "blue", "blue-fill"],
        ["text", 124, 126, "H", "text", 12, "center"],
        ["circle", 184, 112, 11, "blue", "blue-fill"],
        ["text", 184, 112, "H", "text", 12, "center"],
        ["text", 124, 148, "O: 6 − 2 − 3 = +1", "red", 12, "center"],

        // 右：アンモニウムイオン NH₄⁺
        ["rect", 250, 34, 212, 124, "purple", "purple-fill"],
        ["text", 356, 48, "アンモニウムイオン NH₄⁺", "purple", 12, "center"],
        // 4 本の結合（右上は配位結合）
        ["line", 345, 90, 318, 77, "text"],
        ["line", 345, 102, 318, 115, "text"],
        ["line", 367, 102, 394, 115, "text"],
        ["arrow", 367, 90, 394, 77, "green"],
        // 共有電子の均等分割破線
        ["dash", 327, 89, 335, 77, "amber"],
        ["dash", 327, 103, 335, 115, "amber"],
        ["dash", 385, 103, 377, 115, "amber"],
        ["dash", 385, 89, 377, 77, "amber"],
        // 原子円
        ["circle", 356, 96, 13, "purple", "purple-fill"],
        ["text", 356, 96, "N", "text", 13, "center"],
        ["text", 356, 72, "+1", "red", 13, "center"],
        ["circle", 308, 72, 11, "blue", "blue-fill"],
        ["text", 308, 72, "H", "text", 12, "center"],
        ["circle", 404, 72, 11, "blue", "blue-fill"],
        ["text", 404, 72, "H", "text", 12, "center"],
        ["circle", 308, 120, 11, "blue", "blue-fill"],
        ["text", 308, 120, "H", "text", 12, "center"],
        ["circle", 404, 120, 11, "blue", "blue-fill"],
        ["text", 404, 120, "H", "text", 12, "center"],
        ["text", 438, 72, "配位", "green", 12, "center"],
        ["text", 356, 148, "N: 5 − 0 − 4 = +1", "red", 12, "center"],

        // 下部公式
        ["rect", 18, 166, 444, 38, "amber", "amber-fill"],
        ["text", 240, 185, "q_FC = V (価電子) − N_非 (非共有電子) − B (結合本数)", "text", 13, "center"]
      ]
    },

    // 77. 同位体の存在比と原子量（平均相対質量）
    "chemistry-average-atomic-mass": {
      caption: "塩素（³⁵Cl: 75%, ³⁷Cl: 25%）の原子量は各同位体の相対質量に存在比を掛けた加重平均 35.5（存在比の逆比 1:3 の内分点）になる。",
      shapes: [
        ["text", 240, 19, "同位体の存在比と原子量（塩素 Cl の加重平均）", "text", 13, "center"],

        // 左：存在比グラフと重心支点
        ["arrow", 44, 156, 294, 156, "muted"],
        ["arrow", 54, 156, 54, 40, "muted"],
        ["text", 62, 34, "存在比(%)", "muted", 12, "left"],
        ["text", 272, 174, "相対質量", "muted", 12, "center"],

        // ³⁵Cl (75%) の棒
        ["rect", 96, 62, 42, 94, "blue", "blue-fill"],
        ["text", 117, 50, "75%", "blue", 13, "center"],
        ["text", 117, 108, "³⁵Cl", "text", 13, "center"],
        ["text", 117, 174, "35.0", "blue", 12, "center"],

        // ³⁷Cl (25%) の棒
        ["rect", 212, 125, 42, 31, "purple", "purple-fill"],
        ["text", 233, 112, "25%", "purple", 13, "center"],
        ["text", 233, 140, "³⁷Cl", "text", 12, "center"],
        ["text", 233, 174, "37.0", "purple", 12, "center"],

        // 重心（35.5：1:3 内分点 x=146）
        ["dash", 146, 56, 146, 156, "amber"],
        ["path", "M 146 156 L 136 172 L 156 172 Z", "amber", "amber-fill"],
        ["text", 158, 194, "平均 35.5（1 : 3 に内分）", "amber", 12, "center"],

        // 右：計算カード
        ["rect", 304, 42, 160, 154, "green", "green-fill"],
        ["text", 384, 62, "加重平均の計算", "green", 13, "center"],
        ["text", 384, 90, "35 × 75/100", "blue", 12, "center"],
        ["text", 384, 112, "+ 37 × 25/100", "purple", 12, "center"],
        ["line", 322, 126, 446, 126, "muted"],
        ["text", 384, 146, "= 35.5", "amber", 15, "center"],
        ["text", 384, 176, "A_r = Σ M_i·(p_i/100)", "text", 12, "center"]
      ]
    },

    // 78. 質量パーセント濃度とモル濃度の換算
    "chemistry-mass-percent-to-molarity": {
      caption: "溶液 1 L（1000 cm³）を基準にして「溶液の質量 → 溶質の質量 → 溶質の物質量」の 3 段階で辿れば c = 10 d w / M を確実に導ける。",
      shapes: [
        ["text", 240, 20, "溶液 1 L (= 1000 cm³) を基準にした 3 ステップ換算", "text", 13, "center"],

        // 左：1 L ビーカー
        ["rect", 22, 78, 64, 54, "transparent", "blue-fill"],
        ["path", "M 20 56 L 20 134 L 88 134 L 88 56", "blue", "transparent"],
        ["line", 22, 78, 86, 78, "blue"],
        ["text", 54, 96, "1 L", "text", 14, "center"],
        ["text", 54, 116, "1000 cm³", "blue", 12, "center"],
        ["text", 54, 150, "密度 d", "muted", 12, "center"],

        // Step 1
        ["arrow", 92, 95, 126, 95, "amber"],
        ["text", 109, 78, "× d", "amber", 12, "center"],
        ["rect", 130, 62, 90, 66, "amber", "amber-fill"],
        ["text", 175, 80, "溶液の質量", "amber", 12, "center"],
        ["text", 175, 106, "1000 d [g]", "text", 13, "center"],

        // Step 2
        ["arrow", 224, 95, 268, 95, "purple"],
        ["text", 246, 78, "× w/100", "purple", 12, "center"],
        ["rect", 272, 62, 86, 66, "purple", "purple-fill"],
        ["text", 315, 80, "溶質の質量", "purple", 12, "center"],
        ["text", 315, 106, "10 d w [g]", "text", 13, "center"],

        // Step 3
        ["arrow", 362, 95, 394, 95, "green"],
        ["text", 378, 78, "÷ M", "green", 12, "center"],
        ["rect", 398, 62, 66, 66, "green", "green-fill"],
        ["text", 431, 80, "1 L 中", "green", 12, "center"],
        ["text", 431, 106, "c [mol]", "text", 13, "center"],

        // 下部公式バナー
        ["rect", 20, 166, 444, 38, "green", "green-fill"],
        ["text", 242, 185, "c = (1000 d × w/100) / M = 10 d w / M  [mol/L]", "text", 13, "center"]
      ]
    },

    // 79. 組成式と分子式の決定
    "chemistry-empirical-formula": {
      caption: "各元素の質量を原子量で割って最も簡単な整数比（組成式）を求め、分子量との比 k = M / M_組成式 を掛けると分子式が決まる。",
      shapes: [
        ["text", 240, 20, "質量比 → 原子数比（組成式）→ k 倍（分子式）の決定手順", "text", 13, "center"],

        // Stage 1：元素の質量割合
        ["rect", 18, 42, 128, 110, "blue", "blue-fill"],
        ["text", 82, 58, "① 元素の質量%", "blue", 12, "center"],
        ["rect", 30, 74, 42, 18, "amber", "amber-fill"],
        ["text", 51, 83, "C", "amber", 12, "center"],
        ["rect", 72, 74, 12, 18, "green", "green-fill"],
        ["rect", 84, 74, 50, 18, "red", "red-fill"],
        ["text", 109, 83, "O", "red", 12, "center"],
        ["text", 82, 112, "w_C : w_H : w_O", "text", 12, "center"],
        ["text", 82, 134, "40 : 6.7 : 53.3", "muted", 12, "center"],

        // 矢印 1 → 2
        ["arrow", 150, 96, 188, 96, "amber"],
        ["text", 169, 78, "÷ 原子量", "amber", 12, "center"],
        ["text", 169, 114, "12, 1, 16", "muted", 12, "center"],

        // Stage 2：組成式
        ["rect", 192, 42, 116, 110, "purple", "purple-fill"],
        ["text", 250, 58, "② 組成式", "purple", 12, "center"],
        ["text", 250, 84, "x : y : z", "text", 12, "center"],
        ["text", 250, 108, "= 1 : 2 : 1", "amber", 13, "center"],
        ["text", 250, 134, "CH₂O (式量 30)", "text", 12, "center"],

        // 矢印 2 → 3
        ["arrow", 312, 96, 354, 96, "green"],
        ["text", 333, 78, "× k 倍", "green", 12, "center"],
        ["text", 333, 114, "k=M/30", "muted", 12, "center"],

        // Stage 3：分子式
        ["rect", 358, 42, 106, 110, "green", "green-fill"],
        ["text", 411, 58, "③ 分子式", "green", 12, "center"],
        ["text", 411, 84, "分子量 M=60", "muted", 12, "center"],
        ["text", 411, 108, "k = 60/30 = 2", "green", 12, "center"],
        ["text", 411, 134, "C₂H₄O₂", "amber", 15, "center"],

        // 下部まとめ
        ["rect", 18, 166, 446, 36, "amber", "amber-fill"],
        ["text", 241, 184, "x:y:z = w_C/A_C : w_H/A_H : w_O/A_O  ／  k = M / M_組成式", "text", 12, "center"]
      ]
    },

    // 80. 気体の密度と分子量の関係
    "chemistry-gas-density-molar-mass": {
      caption: "理想気体の状態方程式に密度 d = w / V を代入すると M = dRT / P が得られ、同温・同圧では気体の密度は分子量に比例する。",
      shapes: [
        // 左：気体容器モデル
        ["text", 104, 24, "気体容器（体積 V, 質量 w）", "blue", 12, "center"],
        ["rect", 24, 38, 160, 110, "blue", "blue-fill"],
        // 気体分子と速度矢印
        ["circle", 54, 68, 5, "amber", "amber"],
        ["arrow", 59, 65, 76, 56, "amber"],
        ["circle", 136, 64, 5, "green", "green"],
        ["arrow", 131, 68, 116, 80, "green"],
        ["circle", 76, 106, 5, "purple", "purple"],
        ["arrow", 82, 104, 102, 96, "purple"],
        ["circle", 152, 110, 5, "amber", "amber"],
        ["arrow", 146, 108, 128, 100, "amber"],
        ["circle", 46, 114, 5, "green", "green"],
        ["text", 104, 134, "密度 d = w / V [g/L]", "amber", 12, "center"],
        ["text", 104, 160, "圧力 P・絶対温度 T", "muted", 12, "center"],
        ["rect", 24, 174, 160, 28, "amber", "amber-fill"],
        ["text", 104, 188, "d が大きい＝重い気体", "amber", 12, "center"],

        // 右上：公式変形カード
        ["rect", 204, 24, 258, 76, "purple", "purple-fill"],
        ["text", 333, 44, "状態方程式 PV = (w/M)RT を変形", "purple", 12, "center"],
        ["text", 333, 74, "M = wRT / (PV) = dRT / P", "text", 14, "center"],

        // 右下：標準状態での密度比較棒グラフ（d ∝ M）
        ["rect", 204, 110, 258, 92, "green", "green-fill"],
        ["text", 333, 126, "同温・同圧なら密度 d ∝ 分子量 M", "green", 12, "center"],
        ["text", 260, 148, "N₂ (28)", "blue", 12, "right"],
        ["rect", 268, 141, 82, 14, "blue", "blue-fill"],
        ["text", 358, 148, "1.25 g/L", "muted", 12, "left"],
        ["text", 260, 168, "O₂ (32)", "amber", 12, "right"],
        ["rect", 268, 161, 94, 14, "amber", "amber-fill"],
        ["text", 370, 168, "1.43 g/L", "muted", 12, "left"],
        ["text", 260, 188, "CO₂ (44)", "purple", 12, "right"],
        ["rect", 268, 181, 130, 14, "purple", "purple-fill"],
        ["text", 406, 188, "1.96 g/L", "muted", 12, "left"]
      ]
    },

    // 81. 混合気体の平均分子量
    "chemistry-gas-mixture-molar-mass": {
      caption: "乾燥空気（N₂ 80%, O₂ 20%）のように複数気体が混ざった混合気体の 1 mol あたりの質量は、モル分率 x_i による加重平均 M̄ = Σ x_i M_i で求まる。",
      shapes: [
        // 左：混合気体タンク（N₂:O₂ = 4:1）
        ["text", 108, 24, "空気モデル（N₂ : O₂ = 4 : 1）", "text", 12, "center"],
        ["rect", 20, 40, 176, 114, "blue", "blue-fill"],
        // N₂ 分子 8 個（青）
        ["circle", 46, 62, 6, "blue", "blue"],
        ["circle", 92, 58, 6, "blue", "blue"],
        ["circle", 142, 66, 6, "blue", "blue"],
        ["circle", 66, 94, 6, "blue", "blue"],
        ["circle", 126, 96, 6, "blue", "blue"],
        ["circle", 172, 88, 6, "blue", "blue"],
        ["circle", 48, 130, 6, "blue", "blue"],
        ["circle", 144, 134, 6, "blue", "blue"],
        // O₂ 分子 2 個（赤）
        ["circle", 104, 128, 6, "red", "red"],
        ["circle", 168, 120, 6, "red", "red"],

        // 凡例
        ["circle", 34, 172, 5, "blue", "blue"],
        ["text", 46, 172, "N₂ (M=28, x=0.8)", "blue", 12, "left"],
        ["circle", 34, 194, 5, "red", "red"],
        ["text", 46, 194, "O₂ (M=32, x=0.2)", "red", 12, "left"],

        // 中央矢印
        ["arrow", 202, 98, 242, 98, "amber"],
        ["text", 222, 80, "1 mol", "amber", 12, "center"],
        ["text", 222, 116, "平均", "amber", 12, "center"],

        // 右：1 mol 積上げバー＋計算カード
        ["text", 356, 24, "見かけの平均分子量 M̄", "amber", 13, "center"],
        ["rect", 252, 42, 164, 32, "blue", "blue-fill"],
        ["text", 334, 58, "N₂ : 0.8 mol", "blue", 12, "center"],
        ["rect", 416, 42, 44, 32, "red", "red-fill"],
        ["text", 438, 58, "0.2", "red", 12, "center"],

        ["rect", 252, 88, 208, 114, "purple", "purple-fill"],
        ["text", 356, 108, "M̄ = x₁M₁ + x₂M₂", "text", 13, "center"],
        ["text", 356, 134, "= 0.8×28 + 0.2×32", "muted", 12, "center"],
        ["text", 356, 160, "= 22.4 + 6.4 = 28.8", "amber", 14, "center"],
        ["text", 356, 186, "※ 常に M₁ と M₂ の間の値", "green", 12, "center"]
      ]
    },

    // 82. 水和物の水和数と析出量の計算
    "chemistry-hydrate-water-number": {
      caption: "加熱脱水で失われた水と無水塩のモル比から水和数 n を求め、冷却析出時は結晶水として溶媒の水も減少する点を考慮して析出量 x を計算する。",
      shapes: [
        ["text", 240, 20, "① 加熱脱水：水和数 n = (w_水/18) ÷ (w_無水/M_無水)", "green", 12, "center"],

        // 上段：加熱脱水フロー
        ["rect", 18, 36, 130, 62, "blue", "blue-fill"],
        ["text", 83, 55, "水和物（青色）", "blue", 12, "center"],
        ["text", 83, 79, "CuSO₄·nH₂O", "text", 13, "center"],

        ["arrow", 152, 67, 210, 67, "red"],
        ["text", 181, 50, "加熱脱水", "red", 12, "center"],

        ["rect", 214, 36, 122, 62, "muted", "transparent"],
        ["text", 275, 55, "無水塩（白色）", "text", 12, "center"],
        ["text", 275, 79, "w_無水 / M_無水", "blue", 12, "center"],

        ["text", 348, 67, "+", "muted", 14, "center"],

        ["rect", 360, 36, 104, 62, "amber", "amber-fill"],
        ["text", 412, 55, "蒸発水 nH₂O", "amber", 12, "center"],
        ["text", 412, 79, "w_水 / 18", "text", 12, "center"],

        // 下段：水和物の冷却析出（溶媒水も減る！）
        ["rect", 18, 112, 446, 92, "purple", "purple-fill"],
        ["text", 241, 129, "② 冷却して水和物 x [g] が析出するときの成分分離", "purple", 12, "center"],

        ["rect", 30, 144, 146, 48, "blue", "blue-fill"],
        ["text", 103, 160, "析出する水和物 x [g]", "text", 12, "center"],
        ["text", 103, 180, "CuSO₄·5H₂O (250)", "muted", 12, "center"],

        ["arrow", 180, 164, 224, 152, "green"],
        ["arrow", 180, 172, 224, 184, "amber"],

        ["text", 230, 154, "無水塩が減少：x · (M_無水 / M_水和)", "green", 12, "left"],
        ["text", 230, 184, "溶媒水も減少：x · (18n / M_水和)", "amber", 12, "left"]
      ]
    },

    // 83. 質量モル濃度とモル分率
    "chemistry-molality-and-mole-fraction": {
      caption: "質量モル濃度 m とモル分率 x は体積 V を含まないため温度変化の影響を受けず、沸点上昇・凝固点降下・蒸気圧降下の計算に用いられる。",
      shapes: [
        ["text", 240, 20, "温度 T が変わっても変化しない 2 つの濃度表現", "text", 13, "center"],

        // 左：質量モル濃度 m
        ["rect", 18, 36, 214, 134, "blue", "blue-fill"],
        ["text", 125, 52, "質量モル濃度 m [mol/kg]", "blue", 13, "center"],
        ["rect", 32, 72, 82, 40, "muted", "transparent"],
        ["text", 73, 92, "溶媒 1 kg", "text", 12, "center"],
        ["circle", 146, 84, 6, "amber", "amber"],
        ["circle", 168, 96, 6, "amber", "amber"],
        ["circle", 192, 82, 6, "amber", "amber"],
        ["text", 170, 114, "溶質 n [mol]", "amber", 12, "center"],
        ["text", 125, 150, "m = n_溶質 / W_溶媒 [kg]", "text", 13, "center"],

        // 右：モル分率 x
        ["rect", 248, 36, 214, 134, "purple", "purple-fill"],
        ["text", 355, 52, "モル分率 x（単位なし）", "purple", 13, "center"],
        ["rect", 264, 74, 130, 32, "blue", "blue-fill"],
        ["text", 329, 90, "溶媒 n_溶媒", "blue", 12, "center"],
        ["rect", 394, 74, 52, 32, "amber", "amber-fill"],
        ["text", 420, 90, "溶質", "amber", 12, "center"],
        ["text", 355, 120, "全物質量 = n_溶媒 + n_溶質", "muted", 12, "center"],
        ["text", 355, 150, "x = n_溶質 / (n_溶媒 + n_溶質)", "text", 12, "center"],

        // 下部ポイント
        ["rect", 18, 178, 444, 28, "green", "green-fill"],
        ["text", 240, 192, "体積 V を使わない ⇒ 沸点上昇・凝固点降下・蒸気圧降下で活躍", "green", 12, "center"]
      ]
    },

    // 84. 反応速度式と反応次数
    "chemistry-rate-law": {
      caption: "反応速度 v = k [A]^m [B]^n の次数 m, n は反応式の係数ではなく実験から決まり、0次・1次・2次で濃度に対するグラフ形状が異なる。",
      shapes: [
        ["text", 154, 20, "反応次数 m と速度グラフ", "text", 12, "center"],

        // 左：v vs [A] グラフ
        ["arrow", 52, 178, 256, 178, "muted"],
        ["arrow", 52, 178, 52, 30, "muted"],
        ["text", 40, 34, "v", "text", 13, "right"],
        ["text", 262, 178, "[A]", "text", 12, "left"],
        ["text", 42, 186, "0", "muted", 12, "center"],

        // 0次反応（水平線）
        ["line", 52, 146, 240, 146, "green"],
        ["text", 236, 134, "0次 (m=0)", "green", 12, "right"],

        // 1次反応（原点を通る直線）
        ["line", 52, 178, 240, 74, "blue"],
        ["text", 224, 62, "1次 (m=1)", "blue", 12, "center"],

        // 2次反応（放物線）
        ["path", "M 52 178 Q 134 172 174 42", "purple", "transparent"],
        ["text", 126, 48, "2次 (m=2)", "purple", 12, "center"],

        ["text", 154, 198, "[A] を 2 倍 → v は 2^m 倍", "amber", 12, "center"],

        // 右：反応速度式まとめカード
        ["rect", 286, 24, 178, 178, "amber", "amber-fill"],
        ["text", 375, 44, "反応速度式", "amber", 13, "center"],
        ["text", 375, 72, "v = k [A]^m [B]^n", "text", 14, "center"],
        ["line", 300, 92, 450, 92, "dim"],
        ["text", 375, 114, "m, n：実験で決定", "green", 12, "center"],
        ["text", 375, 136, "（係数とは限らない）", "red", 12, "center"],
        ["text", 375, 162, "k：温度・触媒で変化", "blue", 12, "center"],
        ["text", 375, 184, "（濃度には無関係）", "muted", 12, "center"]
      ]
    },

    // 85. 弱塩基の電離定数と共役酸塩基の関係
    "chemistry-weak-base-conjugate": {
      caption: "弱塩基 NH₃ の電離定数 K_b と共役酸 NH₄⁺ の電離定数 K_a を掛け合わせると [NH₃] と [NH₄⁺] が約分され、水のイオン積 K_w に等しくなる。",
      shapes: [
        // 左上：弱塩基 NH₃
        ["rect", 18, 18, 210, 74, "blue", "blue-fill"],
        ["text", 123, 34, "弱塩基 NH₃ の電離", "blue", 12, "center"],
        ["text", 123, 56, "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", "text", 12, "center"],
        ["text", 123, 78, "K_b = [NH₄⁺][OH⁻] / [NH₃]", "amber", 12, "center"],

        ["text", 240, 55, "×", "green", 15, "center"],

        // 右上：共役酸 NH₄⁺
        ["rect", 252, 18, 210, 74, "purple", "purple-fill"],
        ["text", 357, 34, "共役酸 NH₄⁺ の電離", "purple", 12, "center"],
        ["text", 357, 56, "NH₄⁺ ⇌ NH₃ + H⁺", "text", 12, "center"],
        ["text", 357, 78, "K_a = [NH₃][H⁺] / [NH₄⁺]", "amber", 12, "center"],

        // 収束矢印
        ["arrow", 123, 94, 185, 124, "green"],
        ["arrow", 357, 94, 295, 124, "green"],
        ["text", 240, 108, "積をとる", "green", 12, "center"],

        // 下部：共役関係まとめ
        ["rect", 18, 128, 444, 76, "green", "green-fill"],
        ["text", 240, 148, "K_a · K_b = [H⁺][OH⁻] = K_w = 1.0×10⁻¹⁴ (25℃)", "text", 13, "center"],
        ["text", 240, 172, "pK_a + pK_b = 14", "amber", 14, "center"],
        ["text", 240, 193, "※ 共役酸が強い (K_a 大) ほど、共役塩基は弱い (K_b 小)", "muted", 12, "center"]
      ]
    },

    // 86. ハロゲン化物イオンの沈殿と銀塩の反応
    "chemistry-chloride-ion-precipitate": {
      caption: "AgNO₃ を加えると AgCl（白）・AgBr（淡黄）・AgI（黄）が沈殿する。NH₃ 水への溶けやすさは異なり、S₂O₃²⁻ には 3 種とも錯イオンを作って溶ける。",
      shapes: [
        ["text", 240, 19, "Ag⁺ + X⁻ → AgX↓  （ハロゲン化銀の沈殿と溶解性）", "text", 13, "center"],

        // 左：滴下案内
        ["text", 68, 76, "AgNO₃ 滴下", "blue", 12, "center"],
        ["arrow", 108, 86, 140, 86, "blue"],
        ["text", 68, 102, "X⁻ 水溶液", "muted", 12, "center"],

        // 試験管 1：AgCl（白）
        ["text", 176, 40, "AgCl", "text", 13, "center"],
        ["rect", 150, 68, 52, 28, "transparent", "blue-fill"],
        ["path", "M 150 96 L 202 96 L 202 104 Q 202 114 176 114 Q 150 114 150 104 Z", "text", "text"],
        ["path", "M 148 54 L 148 104 Q 148 116 176 116 Q 204 116 204 104 L 204 54", "muted", "transparent"],

        // 試験管 2：AgBr（淡黄）
        ["text", 292, 40, "AgBr", "amber", 13, "center"],
        ["rect", 266, 68, 52, 28, "transparent", "blue-fill"],
        ["path", "M 266 96 L 318 96 L 318 104 Q 318 114 292 114 Q 266 114 266 104 Z", "amber", "amber-fill"],
        ["path", "M 264 54 L 264 104 Q 264 116 292 116 Q 320 116 320 104 L 320 54", "muted", "transparent"],

        // 試験管 3：AgI（黄）
        ["text", 408, 40, "AgI", "amber", 13, "center"],
        ["rect", 382, 68, 52, 28, "transparent", "blue-fill"],
        ["path", "M 382 96 L 434 96 L 434 104 Q 434 114 408 114 Q 382 114 382 104 Z", "amber", "amber"],
        ["path", "M 380 54 L 380 104 Q 380 116 408 116 Q 436 116 436 104 L 436 54", "muted", "transparent"],

        // 溶解性比較テーブル
        ["rect", 18, 126, 448, 78, "dim", "transparent"],
        ["line", 18, 152, 466, 152, "dim"],
        ["line", 18, 178, 466, 178, "dim"],
        ["line", 118, 126, 118, 204, "dim"],
        ["line", 234, 126, 234, 204, "dim"],
        ["line", 350, 126, 350, 204, "dim"],

        ["text", 68, 139, "沈殿の色", "muted", 12, "center"],
        ["text", 176, 139, "白色", "text", 12, "center"],
        ["text", 292, 139, "淡黄色", "amber", 12, "center"],
        ["text", 408, 139, "黄色", "amber", 12, "center"],

        ["text", 68, 165, "NH₃水", "blue", 12, "center"],
        ["text", 176, 165, "○ 溶解", "green", 12, "center"],
        ["text", 292, 165, "△ 濃NH₃溶", "amber", 12, "center"],
        ["text", 408, 165, "× 不溶", "red", 12, "center"],

        ["text", 68, 191, "S₂O₃²⁻", "purple", 12, "center"],
        ["text", 176, 191, "○ 溶解", "green", 12, "center"],
        ["text", 292, 191, "○ 溶解", "green", 12, "center"],
        ["text", 408, 191, "○ 溶解", "green", 12, "center"]
      ]
    },

    // 87. 窒素肥料の窒素含有率とアンモニア・硝酸の工業製法
    "chemistry-nitrogen-content-fertilizer": {
      caption: "ハーバー・ボッシュ法で合成した NH₃ からオストワルト法で HNO₃ や各種窒素肥料が作られる。窒素含有率 w_N は 14.0 n_N / M × 100 で比較する。",
      shapes: [
        ["text", 240, 19, "アンモニア・硝酸の工業製法と窒素肥料の N 含有率", "text", 12, "center"],

        // 上段：ハーバー法 → オストワルト法
        ["rect", 18, 34, 98, 46, "blue", "blue-fill"],
        ["text", 67, 49, "N₂ + 3H₂", "text", 12, "center"],
        ["text", 67, 68, "高温・高圧", "muted", 12, "center"],

        ["arrow", 120, 57, 180, 57, "amber"],
        ["text", 150, 42, "ハーバー法", "amber", 12, "center"],
        ["text", 150, 74, "Fe₃O₄", "muted", 12, "center"],

        ["rect", 184, 34, 76, 46, "green", "green-fill"],
        ["text", 222, 49, "2 NH₃", "green", 13, "center"],
        ["text", 222, 68, "ΔH < 0", "muted", 12, "center"],

        ["arrow", 264, 57, 334, 57, "purple"],
        ["text", 299, 42, "オストワルト", "purple", 12, "center"],
        ["text", 299, 74, "Pt 触媒", "muted", 12, "center"],

        ["rect", 338, 34, 126, 46, "red", "red-fill"],
        ["text", 401, 49, "NO→NO₂→HNO₃", "text", 12, "center"],
        ["text", 401, 68, "N 原子 1 : 1", "red", 12, "center"],

        // 下段：窒素含有率の棒グラフ比較
        ["rect", 18, 94, 446, 110, "dim", "transparent"],
        ["text", 241, 111, "窒素含有率  w_N(%) = (14.0 × n_N / M) × 100", "amber", 12, "center"],

        ["text", 158, 137, "尿素 (NH₂)₂CO", "green", 12, "right"],
        ["rect", 166, 129, 210, 16, "green", "green-fill"],
        ["text", 384, 137, "46.7%", "green", 12, "left"],

        ["text", 158, 163, "硝安 NH₄NO₃", "blue", 12, "right"],
        ["rect", 166, 155, 158, 16, "blue", "blue-fill"],
        ["text", 332, 163, "35.0%", "blue", 12, "left"],

        ["text", 158, 189, "硫安 (NH₄)₂SO₄", "purple", 12, "right"],
        ["rect", 166, 181, 95, 16, "purple", "purple-fill"],
        ["text", 269, 189, "21.2%", "purple", 12, "left"]
      ]
    },

    // 88. 酸素・オゾンの反応と酸化物の性質
    "chemistry-oxygen-combustion-observation": {
      caption: "3O₂ ⇌ 2O₃ は吸熱反応で気体体積が 3→2 に減少する。オゾンは KI 水溶液から I₂ を遊離させ、ヨウ素デンプン紙を青紫色に変える。",
      shapes: [
        // 左パネル：3O₂ ⇌ 2O₃ 分子数と体積減少
        ["rect", 16, 18, 224, 130, "blue", "blue-fill"],
        ["text", 128, 33, "3 O₂ ⇌ 2 O₃（体積 3→2 減）", "blue", 12, "center"],
        // 3 つの O₂ 分子
        ["circle", 44, 64, 7, "blue", "blue"],
        ["circle", 58, 64, 7, "blue", "blue"],
        ["circle", 44, 92, 7, "blue", "blue"],
        ["circle", 58, 92, 7, "blue", "blue"],
        ["circle", 44, 120, 7, "blue", "blue"],
        ["circle", 58, 120, 7, "blue", "blue"],

        ["arrow", 76, 92, 132, 92, "amber"],
        ["text", 104, 76, "無声放電", "amber", 12, "center"],
        ["text", 104, 108, "ΔH > 0", "red", 12, "center"],

        // 2 つの折れ線形 O₃ 分子
        ["line", 186, 62, 172, 76, "purple"],
        ["line", 186, 62, 200, 76, "purple"],
        ["circle", 186, 62, 7, "purple", "purple"],
        ["circle", 172, 76, 7, "purple", "purple"],
        ["circle", 200, 76, 7, "purple", "purple"],

        ["line", 186, 106, 172, 120, "purple"],
        ["line", 186, 106, 200, 120, "purple"],
        ["circle", 186, 106, 7, "purple", "purple"],
        ["circle", 172, 120, 7, "purple", "purple"],
        ["circle", 200, 120, 7, "purple", "purple"],
        ["text", 186, 138, "2 mol (V 減)", "purple", 12, "center"],

        // 右パネル：オゾンによる KI の酸化
        ["rect", 250, 18, 214, 130, "purple", "purple-fill"],
        ["text", 357, 34, "オゾンの強い酸化作用", "purple", 12, "center"],
        ["text", 357, 58, "O₃ + 2KI + H₂O", "text", 12, "center"],
        ["arrow", 357, 70, 357, 92, "amber"],
        ["text", 357, 106, "→ O₂ + I₂ + 2KOH", "amber", 12, "center"],
        ["rect", 262, 118, 190, 22, "green", "green-fill"],
        ["text", 357, 129, "ヨウ素デンプン紙 → 青紫色", "green", 12, "center"],

        // 下部：酸化物の酸塩基性
        ["rect", 16, 158, 448, 46, "amber", "amber-fill"],
        ["text", 240, 173, "非金属酸化物 (CO₂, SO₂) → 酸性  ／  金属酸化物 (CaO) → 塩基性", "text", 12, "center"],
        ["text", 240, 193, "両性酸化物 (Al₂O₃, ZnO) → 酸にも強塩基にも溶解", "amber", 12, "center"]
      ]
    },

    // 89. 硫黄酸化物と接触法（硫酸の製造）
    "chemistry-sulfur-oxide-sulfate": {
      caption: "接触法では S または FeS₂ を燃焼して SO₂ とし、V₂O₅ 触媒で SO₃ へ酸化したのち濃硫酸に吸収・希釈して H₂SO₄ を製造する。",
      shapes: [
        ["text", 240, 20, "接触法による硫酸の製造（S 原子保存で量的計算）", "text", 13, "center"],

        // 4 段階反応経路
        ["rect", 16, 48, 72, 56, "amber", "amber-fill"],
        ["text", 52, 66, "S / FeS₂", "amber", 13, "center"],
        ["text", 52, 90, "酸化数 0", "muted", 12, "center"],

        ["arrow", 90, 76, 126, 76, "red"],
        ["text", 108, 60, "+O₂", "red", 12, "center"],
        ["text", 108, 94, "燃焼", "muted", 12, "center"],

        ["rect", 128, 48, 70, 56, "blue", "blue-fill"],
        ["text", 163, 66, "SO₂", "blue", 14, "center"],
        ["text", 163, 90, "+4", "muted", 12, "center"],

        ["arrow", 200, 76, 258, 76, "green"],
        ["text", 229, 58, "+½O₂", "green", 12, "center"],
        ["text", 229, 94, "V₂O₅触媒", "green", 12, "center"],

        ["rect", 260, 48, 70, 56, "purple", "purple-fill"],
        ["text", 295, 66, "SO₃", "purple", 14, "center"],
        ["text", 295, 90, "+6", "muted", 12, "center"],

        ["arrow", 332, 76, 384, 76, "purple"],
        ["text", 358, 58, "濃硫酸", "amber", 12, "center"],
        ["text", 358, 94, "吸収→希釈", "muted", 12, "center"],

        ["rect", 386, 48, 78, 56, "red", "red-fill"],
        ["text", 425, 66, "H₂SO₄", "red", 14, "center"],
        ["text", 425, 90, "+6", "muted", 12, "center"],

        // 下部 2 カード
        ["rect", 16, 124, 218, 78, "green", "green-fill"],
        ["text", 125, 142, "量的関係（S 原子保存）", "green", 12, "center"],
        ["text", 125, 166, "S 1 mol → H₂SO₄ 1 mol", "text", 13, "center"],
        ["text", 125, 188, "FeS₂ 1 mol → H₂SO₄ 2 mol", "amber", 12, "center"],

        ["rect", 246, 124, 218, 78, "amber", "amber-fill"],
        ["text", 355, 142, "工業上の重要ポイント", "amber", 12, "center"],
        ["text", 355, 166, "触媒：酸化バナジウム(Ⅴ) V₂O₅", "text", 12, "center"],
        ["text", 355, 188, "SO₃ → 発煙硫酸 → 濃硫酸", "purple", 12, "center"]
      ]
    },

    // 90. 2族金属の硫酸塩・炭酸塩の沈殿と酸による区別
    "chemistry-sulfate-carbonate-distinction": {
      caption: "Ca²⁺・Sr²⁺・Ba²⁺ の白色沈殿のうち、硫酸塩（BaSO₄ 等）は強酸に不溶だが、炭酸塩（CaCO₃ 等）は弱酸の遊離で CO₂ を発生して溶ける。",
      shapes: [
        ["text", 240, 19, "2族 (Ca, Sr, Ba) の白色沈殿：強酸 (H⁺) で区別", "text", 13, "center"],

        // 左パネル：硫酸塩 MSO₄（不溶）
        ["rect", 18, 34, 214, 168, "red", "red-fill"],
        ["text", 125, 48, "硫酸塩 MSO₄（例: BaSO₄）", "red", 12, "center"],
        ["arrow", 125, 58, 125, 84, "amber"],
        ["text", 156, 70, "+ H⁺", "amber", 12, "center"],
        ["rect", 88, 102, 74, 26, "transparent", "blue-fill"],
        ["path", "M 88 128 L 162 128 L 162 138 Q 162 150 125 150 Q 88 150 88 138 Z", "text", "text"],
        ["path", "M 86 82 L 86 138 Q 86 152 125 152 Q 164 152 164 138 L 164 82", "muted", "transparent"],
        ["text", 196, 128, "不溶", "red", 12, "center"],
        ["text", 125, 172, "強酸に不溶（白沈のまま）", "red", 12, "center"],
        ["text", 125, 191, "H₂SO₄ は強酸で遊離しない", "muted", 12, "center"],

        // 右パネル：炭酸塩 MCO₃（CO₂ 発生して溶解）
        ["rect", 248, 34, 214, 168, "green", "green-fill"],
        ["text", 355, 48, "炭酸塩 MCO₃（例: CaCO₃）", "green", 12, "center"],
        ["arrow", 332, 58, 332, 84, "amber"],
        ["text", 298, 70, "+ 2H⁺", "amber", 12, "center"],
        ["rect", 318, 102, 74, 38, "transparent", "blue-fill"],
        ["path", "M 316 82 L 316 138 Q 316 152 355 152 Q 394 152 394 138 L 394 82", "muted", "transparent"],
        // 発泡 CO₂ 気泡
        ["circle", 342, 134, 4, "green", "green-fill"],
        ["circle", 358, 120, 5, "green", "green-fill"],
        ["circle", 350, 102, 5, "green", "green-fill"],
        ["circle", 364, 86, 5, "green", "green-fill"],
        ["arrow", 378, 96, 378, 62, "green"],
        ["text", 418, 72, "CO₂↑", "green", 13, "center"],
        ["text", 355, 172, "発泡して溶解 (M²⁺ + CO₂↑)", "green", 12, "center"],
        ["text", 355, 191, "弱酸 H₂CO₃ の遊離による", "muted", 12, "center"]
      ]
    },

    // 91. 鉄(Ⅱ)・鉄(Ⅲ)イオンの水酸化物と検出反応
    "chemistry-iron-hydroxide-valence": {
      caption: "Fe²⁺ は緑白色の Fe(OH)₂ を生じ空気中で赤褐色の Fe(OH)₃ へ酸化される。ヘキサシアニド鉄錯塩や KSCN による呈色反応で確実に判別できる。",
      shapes: [
        // 左列：Fe²⁺
        ["rect", 16, 18, 190, 34, "green", "green-fill"],
        ["text", 111, 35, "Fe²⁺（淡緑色）", "green", 13, "center"],
        ["arrow", 111, 54, 111, 78, "muted"],
        ["text", 152, 66, "+ 2OH⁻", "text", 12, "center"],

        ["rect", 16, 80, 190, 44, "green", "green-fill"],
        ["text", 111, 95, "Fe(OH)₂↓（緑白色）", "text", 12, "center"],
        ["text", 111, 113, "空気中で容易に酸化", "muted", 12, "center"],

        ["rect", 16, 134, 190, 68, "blue", "blue-fill"],
        ["text", 111, 150, "Fe²⁺ の検出反応", "blue", 12, "center"],
        ["text", 111, 171, "K₃[Fe(CN)₆] → 濃青色", "text", 12, "center"],
        ["text", 111, 191, "KSCN → 変化なし", "muted", 12, "center"],

        // 中央：酸化反応矢印
        ["arrow", 210, 102, 270, 102, "amber"],
        ["text", 240, 84, "O₂+H₂O", "amber", 12, "center"],
        ["text", 240, 118, "酸化", "amber", 12, "center"],

        // 右列：Fe³⁺
        ["rect", 274, 18, 190, 34, "amber", "amber-fill"],
        ["text", 369, 35, "Fe³⁺（黄褐色）", "amber", 13, "center"],
        ["arrow", 369, 54, 369, 78, "muted"],
        ["text", 410, 66, "+ 3OH⁻", "text", 12, "center"],

        ["rect", 274, 80, 190, 44, "red", "red-fill"],
        ["text", 369, 95, "Fe(OH)₃↓（赤褐色）", "text", 12, "center"],
        ["text", 369, 113, "安定な水酸化物沈殿", "muted", 12, "center"],

        ["rect", 274, 134, 190, 68, "purple", "purple-fill"],
        ["text", 369, 150, "Fe³⁺ の検出反応", "purple", 12, "center"],
        ["text", 369, 171, "K₄[Fe(CN)₆] → 濃青色", "text", 12, "center"],
        ["text", 369, 191, "KSCN → 血赤色溶液", "red", 12, "center"]
      ]
    },

    // 92. 立体異性体の最大個数
    "chemistry-stereoisomer-upper-bound": {
      caption: "不斉炭素原子 k 個と幾何異性をもつ二重結合 m 個がそれぞれ 2 通りの立体配置をとるため、立体異性体の上限は 2^(k+m) 個になる。",
      shapes: [
        // 左パネル：鏡像異性体（不斉炭素 C*）
        ["rect", 16, 18, 218, 132, "blue", "blue-fill"],
        ["text", 125, 33, "不斉炭素 C* (k 個) → 2^k", "blue", 12, "center"],
        ["dash", 125, 48, 125, 130, "amber"],
        ["text", 125, 140, "鏡面", "amber", 12, "center"],

        // 左側四面体
        ["line", 72, 90, 72, 58, "muted"],
        ["line", 72, 90, 42, 100, "muted"],
        ["line", 72, 90, 100, 100, "muted"],
        ["line", 72, 90, 60, 122, "muted"],
        ["circle", 72, 56, 6, "red", "red"],
        ["circle", 40, 100, 6, "green", "green"],
        ["circle", 102, 100, 6, "purple", "purple"],
        ["circle", 58, 124, 6, "amber", "amber"],
        ["text", 72, 90, "C*", "text", 12, "center"],

        // 右側鏡像四面体
        ["line", 178, 90, 178, 58, "muted"],
        ["line", 178, 90, 208, 100, "muted"],
        ["line", 178, 90, 150, 100, "muted"],
        ["line", 178, 90, 190, 122, "muted"],
        ["circle", 178, 56, 6, "red", "red"],
        ["circle", 210, 100, 6, "green", "green"],
        ["circle", 148, 100, 6, "purple", "purple"],
        ["circle", 192, 124, 6, "amber", "amber"],
        ["text", 178, 90, "C*", "text", 12, "center"],

        // 右パネル：シス–トランス異性体
        ["rect", 246, 18, 218, 132, "purple", "purple-fill"],
        ["text", 355, 33, "C=C 幾何異性 (m 個) → 2^m", "purple", 12, "center"],

        // シス型
        ["line", 290, 71, 326, 71, "text"],
        ["line", 290, 77, 326, 77, "text"],
        ["line", 290, 74, 272, 56, "amber"],
        ["line", 326, 74, 344, 56, "amber"],
        ["line", 290, 74, 272, 90, "muted"],
        ["line", 326, 74, 344, 90, "muted"],
        ["circle", 270, 54, 5, "amber", "amber"],
        ["circle", 346, 54, 5, "amber", "amber"],
        ["text", 412, 74, "シス型", "amber", 12, "center"],

        // トランス型
        ["line", 290, 121, 326, 121, "text"],
        ["line", 290, 127, 326, 127, "text"],
        ["line", 290, 124, 272, 106, "amber"],
        ["line", 326, 124, 344, 140, "amber"],
        ["line", 290, 124, 272, 140, "muted"],
        ["line", 326, 124, 344, 106, "muted"],
        ["circle", 270, 104, 5, "amber", "amber"],
        ["circle", 346, 142, 5, "amber", "amber"],
        ["text", 412, 124, "トランス型", "green", 12, "center"],

        // 下部公式カード
        ["rect", 16, 158, 448, 46, "green", "green-fill"],
        ["text", 240, 174, "立体異性体の最大個数： N_max = 2^k × 2^m = 2^(k+m)", "text", 13, "center"],
        ["text", 240, 194, "※ 分子内に対称面をもつメソ体があると上限より少なくなる", "amber", 12, "center"]
      ]
    },

    // 93. 元素分析（燃焼法）による組成式・分子式の決定
    "chemistry-combustion-elemental-analysis": {
      caption: "有機化合物を完全燃焼させ、必ず先に CaCl₂ 管で H₂O、次にソーダ石灰管で CO₂ を吸収させて C・H の質量を求め、残差から O を決定する。",
      shapes: [
        ["text", 240, 19, "元素分析装置（燃焼法）：H₂O を先に、CO₂ を後に吸収", "text", 12, "center"],

        // O₂ 流入 → 燃焼管
        ["arrow", 16, 76, 50, 76, "blue"],
        ["text", 30, 60, "O₂", "blue", 12, "center"],

        ["rect", 52, 48, 112, 56, "red", "red-fill"],
        ["text", 108, 66, "燃焼管", "red", 12, "center"],
        ["text", 108, 86, "試料 + CuO", "text", 12, "center"],
        ["text", 108, 118, "加熱（完全燃焼）", "amber", 12, "center"],

        // 接続管 1 → CaCl₂ 管
        ["arrow", 166, 76, 200, 76, "muted"],
        ["rect", 202, 44, 110, 64, "blue", "blue-fill"],
        ["text", 257, 60, "① CaCl₂ 管", "blue", 12, "center"],
        ["text", 257, 78, "H₂O を吸収", "text", 12, "center"],
        ["text", 257, 96, "w_H = Δm₁×2/18", "amber", 12, "center"],

        // 接続管 2 → ソーダ石灰管
        ["arrow", 314, 76, 346, 76, "muted"],
        ["rect", 348, 44, 116, 64, "purple", "purple-fill"],
        ["text", 406, 60, "② ソーダ石灰管", "purple", 12, "center"],
        ["text", 406, 78, "CO₂ を吸収", "text", 12, "center"],
        ["text", 406, 96, "w_C = Δm₂×12/44", "amber", 12, "center"],

        // 下部計算・注意事項
        ["rect", 16, 134, 448, 70, "green", "green-fill"],
        ["text", 240, 152, "酸素の質量は差で求める： w_O = w_試料 − (w_C + w_H)", "text", 13, "center"],
        ["text", 240, 173, "原子数比  C : H : O = w_C/12 : w_H/1 : w_O/16", "green", 12, "center"],
        ["text", 240, 193, "※ 順番を逆にするとソーダ石灰が H₂O も同時に吸収してしまう", "red", 12, "center"]
      ]
    },

    // 94. 炭化水素の一般式と完全燃焼の化学反応式
    "chemistry-alkanes": {
      caption: "炭化水素 CₙHₘ の完全燃焼では C から n 個の CO₂、H から m/2 個の H₂O が生じ、必要な O₂ は合計 (n + m/4) mol になる。",
      shapes: [
        // 上部：一般燃焼式
        ["rect", 16, 16, 448, 38, "amber", "amber-fill"],
        ["text", 240, 35, "CₙHₘ  +  (n + m/4) O₂  →  n CO₂  +  (m/2) H₂O", "text", 14, "center"],

        // 中段：原子数保存の分解
        ["rect", 18, 70, 84, 62, "blue", "blue-fill"],
        ["text", 60, 88, "C が n 個", "amber", 12, "center"],
        ["text", 60, 114, "H が m 個", "green", 12, "center"],

        ["arrow", 106, 86, 192, 78, "amber"],
        ["rect", 196, 62, 114, 30, "amber", "amber-fill"],
        ["text", 253, 77, "n CO₂ 生成", "amber", 12, "center"],
        ["arrow", 314, 77, 350, 77, "amber"],
        ["text", 356, 77, "O₂ : n mol", "text", 12, "left"],

        ["arrow", 106, 116, 192, 124, "green"],
        ["rect", 196, 108, 114, 30, "green", "green-fill"],
        ["text", 253, 123, "(m/2) H₂O 生成", "green", 12, "center"],
        ["arrow", 314, 123, 350, 123, "green"],
        ["text", 356, 123, "O₂ : m/4 mol", "text", 12, "left"],

        ["text", 408, 100, "計 (n+m/4)", "red", 12, "center"],

        // 下段：アルカン・アルケン・アルキン比較
        ["rect", 16, 152, 142, 52, "blue", "blue-fill"],
        ["text", 87, 168, "アルカン CₙH₂ₙ₊₂", "blue", 12, "center"],
        ["text", 87, 190, "O₂: (3n+1)/2", "text", 12, "center"],

        ["rect", 168, 152, 144, 52, "purple", "purple-fill"],
        ["text", 240, 168, "アルケン CₙH₂ₙ", "purple", 12, "center"],
        ["text", 240, 190, "O₂: 3n/2", "text", 12, "center"],

        ["rect", 322, 152, 142, 52, "red", "red-fill"],
        ["text", 393, 168, "アルキン CₙH₂ₙ₋₂", "red", 12, "center"],
        ["text", 393, 190, "O₂: (3n−1)/2", "text", 12, "center"]
      ]
    },

    // 95. けん化価と油脂の平均分子量
    "chemistry-saponification-value": {
      caption: "油脂 1 分子はエステル結合を 3 か所もつため 3 mol の KOH と反応する。油脂 1 g のけん化に必要な KOH 質量 [mg] がけん化価である。",
      shapes: [
        ["text", 240, 19, "油脂 1 mol の完全けん化には KOH が 3 mol 必要", "text", 13, "center"],

        // 左：油脂（トリグリセリド）の構造模式図
        ["rect", 16, 34, 204, 118, "blue", "blue-fill"],
        ["rect", 26, 46, 40, 76, "green", "green-fill"],
        ["text", 46, 58, "CH₂", "green", 12, "center"],
        ["text", 46, 84, "CH", "green", 12, "center"],
        ["text", 46, 110, "CH₂", "green", 12, "center"],

        ["text", 72, 58, "−O−CO−R₁", "text", 12, "left"],
        ["text", 72, 84, "−O−CO−R₂", "text", 12, "left"],
        ["text", 72, 110, "−O−CO−R₃", "text", 12, "left"],
        // エステル結合切断ライン
        ["dash", 104, 46, 104, 122, "red"],
        ["text", 118, 138, "エステル結合 3 か所", "amber", 12, "center"],

        // 中央：3 KOH 付加矢印
        ["arrow", 224, 92, 282, 92, "red"],
        ["text", 253, 72, "+ 3 KOH", "red", 13, "center"],
        ["text", 253, 112, "モル比 1 : 3", "amber", 12, "center"],

        // 右：生成物
        ["rect", 286, 34, 178, 118, "purple", "purple-fill"],
        ["text", 375, 54, "グリセリン (1 mol)", "green", 12, "center"],
        ["text", 375, 76, "+", "muted", 13, "center"],
        ["text", 375, 100, "脂肪酸カリウム", "purple", 12, "center"],
        ["text", 375, 120, "RCOOK (3 mol)", "text", 12, "center"],
        ["text", 375, 140, "（カリ石けん）", "muted", 12, "center"],

        // 下部公式カード
        ["rect", 16, 160, 448, 44, "amber", "amber-fill"],
        ["text", 240, 175, "けん化価 [mg/g] = (1 / M_油脂) × 3 × 56.1 × 1000", "text", 13, "center"],
        ["text", 240, 195, "※ KOH 式量 56.1・mg 換算 ×10³（分子量 M が小さいほど大）", "amber", 12, "center"]
      ]
    },

    // 96. ヨウ素価と油脂中の C=C 二重結合数
    "chemistry-iodine-value": {
      caption: "油脂中の C=C 二重結合 1 個に I₂ 1 分子が付加する。油脂 100 g に付加する I₂ 質量 [g]（ヨウ素価）が大きいほど不飽和度が高く液体になりやすい。",
      shapes: [
        ["text", 240, 19, "油脂 100 g に付加する I₂ の質量 [g] ＝ ヨウ素価", "text", 13, "center"],

        // 上段：C=C への I₂ 付加反応模式図
        ["rect", 16, 36, 448, 86, "purple", "purple-fill"],
        // 左：不飽和脂肪酸鎖（C=C）
        ["path", "M 28 84 L 50 68 L 72 84", "muted", "transparent"],
        ["line", 72, 81, 112, 81, "amber"],
        ["line", 72, 87, 112, 87, "amber"],
        ["path", "M 112 84 L 134 68 L 156 84", "muted", "transparent"],
        ["text", 92, 56, "C=C (n 個)", "amber", 12, "center"],
        ["text", 92, 108, "不飽和脂肪酸鎖", "muted", 12, "center"],

        // 中央矢印
        ["arrow", 168, 80, 250, 80, "purple"],
        ["text", 209, 62, "+ n I₂ (254)", "purple", 12, "center"],
        ["text", 209, 100, "1 : 1 付加", "green", 12, "center"],

        // 右：ヨウ素付加体
        ["path", "M 264 84 L 286 68 L 308 84 L 348 84 L 370 68 L 392 84", "blue", "transparent"],
        ["line", 308, 84, 308, 98, "purple"],
        ["line", 348, 84, 348, 98, "purple"],
        ["circle", 308, 108, 10, "purple", "purple-fill"],
        ["text", 308, 108, "I", "text", 12, "center"],
        ["circle", 348, 108, 10, "purple", "purple-fill"],
        ["text", 348, 108, "I", "text", 12, "center"],
        ["text", 328, 56, "−CHI−CHI−", "text", 12, "center"],
        ["text", 428, 84, "付加完了", "green", 12, "center"],

        // 下段左：公式カード
        ["rect", 16, 130, 268, 74, "amber", "amber-fill"],
        ["text", 150, 148, "ヨウ素価 = (100 / M) × n_C=C × 254", "text", 13, "center"],
        ["text", 150, 172, "n_C=C = (ヨウ素価 × M) / (100 × 254)", "amber", 12, "center"],
        ["text", 150, 193, "※ I₂ 分子量 254・油脂 100 g 基準", "muted", 12, "center"],

        // 下段右：性質比較
        ["rect", 294, 130, 170, 74, "blue", "blue-fill"],
        ["text", 379, 147, "ヨウ素価と状態", "blue", 12, "center"],
        ["text", 379, 170, "大 → C=C 多 → 液体", "green", 12, "center"],
        ["text", 379, 192, "小 → 飽和多 → 固体", "red", 12, "center"]
      ]
    },

    // 97. 多糖の組成式と加水分解による質量増加
    "chemistry-polysaccharide-hydrolysis-mass": {
      caption: "デンプンやセルロースの構成単位（式量 162）に水（分子量 18）が付加してグルコース（分子量 180）になるため、完全加水分解で質量は 10/9 倍に増える。",
      shapes: [
        ["text", 240, 19, "多糖（デンプン・セルロース）の完全加水分解と質量増加", "text", 12, "center"],

        // 左：多糖鎖（構成単位 162 が結合）
        ["rect", 16, 36, 190, 90, "blue", "blue-fill"],
        ["path", "M 40 62 L 64 62 L 70 76 L 64 90 L 40 90 L 34 76 Z", "blue", "blue-fill"],
        ["text", 52, 76, "162", "text", 12, "center"],
        ["line", 70, 76, 92, 76, "amber"],
        ["path", "M 98 62 L 122 62 L 128 76 L 122 90 L 98 90 L 92 76 Z", "blue", "blue-fill"],
        ["text", 110, 76, "162", "text", 12, "center"],
        ["line", 128, 76, 150, 76, "amber"],
        ["path", "M 156 62 L 180 62 L 186 76 L 180 90 L 156 90 L 150 76 Z", "blue", "blue-fill"],
        ["text", 168, 76, "162", "text", 12, "center"],
        // 切断点への水付加矢印
        ["arrow", 81, 46, 81, 72, "red"],
        ["arrow", 139, 46, 139, 72, "red"],
        ["text", 110, 46, "+H₂O", "red", 12, "center"],
        ["text", 111, 112, "(C₆H₁₀O₅)ₙ (単位 162)", "blue", 12, "center"],

        // 中央矢印
        ["arrow", 210, 81, 264, 81, "green"],
        ["text", 237, 63, "+ nH₂O", "red", 12, "center"],
        ["text", 237, 100, "+18/単位", "amber", 12, "center"],

        // 右：生成グルコース（分子量 180）
        ["rect", 268, 36, 196, 90, "green", "green-fill"],
        ["path", "M 294 62 L 318 62 L 324 76 L 318 90 L 294 90 L 288 76 Z", "green", "green-fill"],
        ["text", 306, 76, "180", "text", 12, "center"],
        ["path", "M 354 62 L 378 62 L 384 76 L 378 90 L 354 90 L 348 76 Z", "green", "green-fill"],
        ["text", 366, 76, "180", "text", 12, "center"],
        ["path", "M 414 62 L 438 62 L 444 76 L 438 90 L 414 90 L 408 76 Z", "green", "green-fill"],
        ["text", 426, 76, "180", "text", 12, "center"],
        ["text", 366, 112, "n C₆H₁₂O₆ (分子量 180)", "green", 12, "center"],

        // 下段：9 : 10 質量比較バー
        ["rect", 16, 136, 448, 68, "amber", "amber-fill"],
        ["text", 126, 156, "多糖 (162)", "blue", 12, "right"],
        ["rect", 134, 148, 144, 16, "blue", "blue-fill"],
        ["text", 126, 184, "グルコース (180)", "green", 12, "right"],
        ["rect", 134, 176, 160, 16, "green", "green-fill"],
        ["text", 380, 156, "180 / 162 = 10 / 9", "amber", 13, "center"],
        ["text", 380, 184, "質量が 10/9 倍に増加", "text", 12, "center"]
      ]
    },

    // 98. アミノ酸の両性イオン平衡
    "chemistry-amino-acid-amphoterism": {
      caption: "α-アミノ酸は pH に応じて陽イオン A⁺・双性イオン A±・陰イオン A⁻ の平衡を保ち、等電点 pI = (pK₁+pK₂)/2 で双性イオンが最大となる。",
      shapes: [
        // 上段：3 形態の 2 段階電離平衡
        ["rect", 16, 18, 130, 56, "red", "red-fill"],
        ["text", 81, 34, "陽イオン A⁺", "red", 12, "center"],
        ["text", 81, 56, "H₃N⁺−R−COOH", "text", 12, "center"],

        ["arrow", 148, 40, 176, 40, "amber"],
        ["arrow", 176, 54, 148, 54, "blue"],
        ["text", 162, 26, "K₁", "amber", 12, "center"],

        ["rect", 178, 18, 128, 56, "green", "green-fill"],
        ["text", 242, 34, "双性イオン A±", "green", 12, "center"],
        ["text", 242, 56, "H₃N⁺−R−COO⁻", "text", 12, "center"],

        ["arrow", 308, 40, 336, 40, "amber"],
        ["arrow", 336, 54, 308, 54, "blue"],
        ["text", 322, 26, "K₂", "amber", 12, "center"],

        ["rect", 338, 18, 126, 56, "purple", "purple-fill"],
        ["text", 401, 34, "陰イオン A⁻", "purple", 12, "center"],
        ["text", 401, 56, "H₂N−R−COO⁻", "text", 12, "center"],

        // 下段：pH と各イオン存在比の分布グラフ
        ["arrow", 46, 178, 436, 178, "muted"],
        ["arrow", 46, 178, 46, 86, "muted"],
        ["text", 54, 92, "存在比", "muted", 12, "left"],
        ["text", 450, 178, "pH", "text", 12, "center"],

        // A⁺・A±・A⁻ の存在比曲線
        ["path", "M 48 106 L 106 108 Q 146 112 162 142 Q 178 174 220 176", "red", "transparent"],
        ["text", 82, 126, "A⁺", "red", 12, "center"],

        ["path", "M 110 176 Q 152 172 168 140 Q 186 106 242 106 Q 298 106 316 140 Q 332 172 374 176", "green", "green-fill"],
        ["text", 242, 136, "A± 最大", "green", 12, "center"],

        ["path", "M 264 176 Q 306 174 322 142 Q 338 112 378 108 L 430 106", "purple", "transparent"],
        ["text", 402, 126, "A⁻", "purple", 12, "center"],

        // pK₁・等電点 pI・pK₂ ライン
        ["dash", 162, 104, 162, 178, "dim"],
        ["text", 162, 194, "pK₁", "muted", 12, "center"],
        ["dash", 242, 102, 242, 178, "amber"],
        ["text", 242, 92, "等電点 pI = (pK₁+pK₂)/2", "amber", 12, "center"],
        ["text", 242, 194, "pI", "amber", 12, "center"],
        ["dash", 322, 104, 322, 178, "dim"],
        ["text", 322, 194, "pK₂", "muted", 12, "center"]
      ]
    },

    // 99. ナイロン6,6の縮合重合と繰り返し単位の式量
    "chemistry-nylon-repeat-unit": {
      caption: "ヘキサメチレンジアミン（116）とアジピン酸（146）から 1 繰り返し単位あたり H₂O が 2 分子脱離し、式量 226 のアミド鎖ができる。",
      shapes: [
        // 上段：2 種の単量体
        ["rect", 16, 18, 198, 52, "blue", "blue-fill"],
        ["text", 115, 34, "ヘキサメチレンジアミン (116)", "blue", 12, "center"],
        ["text", 115, 56, "H₂N−(CH₂)₆−NH₂ (C6)", "text", 12, "center"],

        ["text", 226, 44, "+", "muted", 14, "center"],

        ["rect", 238, 18, 226, 52, "purple", "purple-fill"],
        ["text", 351, 34, "アジピン酸 (146)", "purple", 12, "center"],
        ["text", 351, 56, "HOOC−(CH₂)₄−COOH (C6)", "text", 12, "center"],

        // 中段：縮合重合と H₂O 脱離
        ["arrow", 190, 74, 190, 110, "green"],
        ["text", 142, 92, "縮合重合", "green", 12, "center"],
        ["arrow", 204, 92, 276, 92, "red"],
        ["text", 282, 92, "− 2n H₂O（1単位あたり −36）", "red", 12, "left"],

        // 生成物：ナイロン6,6
        ["rect", 16, 114, 448, 48, "amber", "amber-fill"],
        ["text", 240, 129, "ナイロン6,6（ポリアミド）：アミド結合 −NH−CO−", "amber", 12, "center"],
        ["text", 240, 150, "−[ NH−(CH₂)₆−NH − CO−(CH₂)₄−CO ]ₙ−", "text", 13, "center"],

        // 下部：繰り返し単位の式量計算
        ["rect", 16, 170, 448, 34, "green", "green-fill"],
        ["text", 240, 187, "繰り返し単位の式量 = 116 + 146 − 2×18 = 226", "text", 13, "center"]
      ]
    },

    // 100. ポリエチレンテレフタラート（PET）の縮合重合と質量計算
    "chemistry-pet-condensation-mass": {
      caption: "テレフタル酸（166）とエチレングリコール（62）の縮合重合では 1 単位あたり 2 分子の H₂O が脱離し、繰り返し単位の式量は 192 になる。",
      shapes: [
        // 上段左：テレフタル酸（ベンゼン環付き）
        ["rect", 16, 18, 224, 54, "purple", "purple-fill"],
        ["text", 128, 32, "テレフタル酸 (166)", "purple", 12, "center"],
        ["text", 74, 54, "HOOC", "text", 12, "right"],
        ["line", 76, 54, 92, 54, "text"],
        ["path", "M 98 44 L 122 44 L 128 54 L 122 64 L 98 64 L 92 54 Z", "purple", "transparent"],
        ["circle", 110, 54, 6, "purple", "transparent"],
        ["line", 128, 54, 144, 54, "text"],
        ["text", 146, 54, "COOH", "text", 12, "left"],

        ["text", 252, 45, "+", "muted", 14, "center"],

        // 上段右：エチレングリコール
        ["rect", 264, 18, 200, 54, "blue", "blue-fill"],
        ["text", 364, 32, "エチレングリコール (62)", "blue", 12, "center"],
        ["text", 364, 54, "HO−(CH₂)₂−OH", "text", 12, "center"],

        // 中段：縮合重合と H₂O 脱離
        ["arrow", 190, 74, 190, 110, "green"],
        ["text", 142, 92, "縮合重合", "green", 12, "center"],
        ["arrow", 204, 92, 276, 92, "red"],
        ["text", 282, 92, "− 2n H₂O（1単位あたり −36）", "red", 12, "left"],

        // 生成物：PET 繰り返し単位（ベンゼン環＋エステル結合）
        ["rect", 16, 114, 448, 48, "amber", "amber-fill"],
        ["text", 240, 128, "PET（ポリエステル）：エステル結合 −COO−", "amber", 12, "center"],
        ["text", 160, 148, "−[ CO", "text", 13, "right"],
        ["line", 164, 148, 176, 148, "text"],
        ["path", "M 182 140 L 202 140 L 208 148 L 202 156 L 182 156 L 176 148 Z", "purple", "purple-fill"],
        ["circle", 192, 148, 4.5, "purple", "transparent"],
        ["line", 208, 148, 220, 148, "text"],
        ["text", 224, 148, "COO−(CH₂)₂−O ]ₙ−", "text", 13, "left"],

        // 下部：繰り返し単位の式量計算
        ["rect", 16, 170, 448, 34, "green", "green-fill"],
        ["text", 240, 187, "繰り返し単位の式量 = 166 + 62 − 2×18 = 192", "text", 13, "center"]
      ]
    },

    // 101. 石灰石–石こう法による排煙脱硫の量的関係
    "chemistry-limestone-desulfurization": {
      caption: "排ガス中の SO₂ を石灰石（CaCO₃）スラリーで吸収・酸化し、無害な石こう（CaSO₄·2H₂O）として回収する。SO₂ : CaCO₃ : 石こう = 1 : 1 : 1。",
      shapes: [
        ["text", 240, 18, "石灰石–石こう法による排煙脱硫（1 : 1 : 1 反応）", "text", 12, "center"],

        // 吸収塔（スクラバー）
        ["rect", 118, 56, 98, 98, "blue", "blue-fill"],
        ["line", 128, 72, 206, 72, "green"],
        ["dash", 142, 74, 142, 98, "green"],
        ["dash", 167, 74, 167, 98, "green"],
        ["dash", 192, 74, 192, 98, "green"],
        ["text", 167, 114, "吸収・酸化", "text", 12, "center"],
        ["text", 167, 138, "CaCO₃+2H₂O", "green", 12, "center"],

        // 入口・出口配管
        ["arrow", 54, 68, 116, 68, "green"],
        ["text", 62, 52, "CaCO₃ 供給", "green", 12, "center"],

        ["arrow", 22, 130, 116, 130, "red"],
        ["text", 66, 114, "排ガス SO₂", "red", 12, "center"],
        ["text", 66, 146, "+ ½O₂", "amber", 12, "center"],

        ["arrow", 167, 56, 167, 34, "green"],
        ["text", 216, 40, "CO₂ 排出", "muted", 12, "center"],

        ["arrow", 216, 134, 250, 134, "amber"],

        // 右：石こう回収と量的関係カード
        ["rect", 254, 52, 210, 102, "amber", "amber-fill"],
        ["text", 359, 70, "回収：石こう CaSO₄·2H₂O", "amber", 12, "center"],
        ["text", 359, 94, "モル比はすべて 1 : 1 : 1", "text", 13, "center"],
        ["text", 359, 118, "SO₂ (64) : CaCO₃ (100)", "blue", 12, "center"],
        ["text", 359, 140, ": CaSO₄·2H₂O (172)", "green", 12, "center"],

        // 下部：全反応式
        ["rect", 16, 166, 448, 36, "purple", "purple-fill"],
        ["text", 240, 184, "CaCO₃ + SO₂ + ½O₂ + 2H₂O → CaSO₄·2H₂O + CO₂", "text", 13, "center"]
      ]
    },

    // 102. 理論収量と収率（パーセント収率）
    "chemistry-reaction-yield": {
      caption: "限定反応物から化学量論的に求まる最大生成量（理論収量）に対する実測生成量（実収量）の割合をパーセントで表したものが収率である。",
      shapes: [
        ["text", 240, 19, "理論収量（計算上の最大値）と実収量・収率の関係", "text", 12, "center"],

        // 左：限定反応物入力
        ["rect", 18, 42, 124, 96, "blue", "blue-fill"],
        ["text", 80, 62, "反応物", "blue", 13, "center"],
        ["text", 80, 88, "限定反応物から", "text", 12, "center"],
        ["text", 80, 110, "最大量を計算", "muted", 12, "center"],

        ["arrow", 146, 90, 184, 90, "amber"],
        ["text", 165, 74, "反応", "amber", 12, "center"],

        // 右：理論収量 vs 実収量バー比較
        ["rect", 188, 36, 276, 110, "dim", "transparent"],
        ["text", 198, 54, "理論収量（100%）", "blue", 12, "left"],
        ["rect", 198, 66, 250, 22, "blue", "blue-fill"],
        ["text", 323, 77, "例: 20.0 g", "text", 12, "center"],

        ["text", 198, 104, "実収量（実測値）", "green", 12, "left"],
        ["rect", 198, 114, 188, 22, "green", "green-fill"],
        ["text", 292, 125, "例: 15.0 g (75%)", "text", 12, "center"],
        ["rect", 386, 114, 62, 22, "red", "red-fill"],
        ["text", 417, 125, "損失", "red", 12, "center"],
        ["dash", 448, 64, 448, 138, "dim"],

        // 下部：収率公式
        ["rect", 18, 156, 446, 48, "green", "green-fill"],
        ["text", 241, 173, "収率 (%) = (実収量 / 理論収量) × 100%", "text", 14, "center"],
        ["text", 241, 194, "※ 副反応・回収ロス・平衡のため通常は 100% 未満", "amber", 12, "center"]
      ]
    }
  });
}
