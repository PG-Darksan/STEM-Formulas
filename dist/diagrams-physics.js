"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 1. 中学理科（光・電気・浮力） ====================
    "physics-reflection": {
      caption: "反射の法則：入射光・反射光が法線となす角は常に等しく（i = r）、鏡の奥に対称な虚像ができる。",
      shapes: [
        ["line", 40, 146, 440, 146, "blue"],
        ["rect", 40, 146, 400, 14, "transparent", "blue-fill"],
        ["dash", 240, 22, 240, 200, "dim"],
        ["text", 252, 30, "法線", "muted", 13, "left"],
        ["arrow", 110, 42, 236, 142, "amber"],
        ["arrow", 240, 146, 370, 42, "green"],
        ["dash", 240, 146, 152, 208, "dim"],
        ["path", "M 206 119 A 44 44 0 0 1 240 102", "amber", "transparent"],
        ["path", "M 240 102 A 44 44 0 0 1 274 119", "green", "transparent"],
        ["text", 220, 90, "i", "amber", 15, "center"],
        ["text", 260, 90, "r", "green", 15, "center"],
        ["text", 92, 56, "入射光", "amber", 13, "center"],
        ["text", 388, 56, "反射光", "green", 13, "center"],
        ["text", 384, 174, "平面鏡（反射面）", "blue", 12, "center"],
        ["text", 122, 186, "i = r", "text", 15, "center"]
      ]
    },

    "physics-middle-convex-lens-rays": {
      caption: "凸レンズの 3 本の基本光線：物体が焦点の外側（a > f）にあると反対側に倒立実像を結ぶ。",
      shapes: [
        ["line", 24, 114, 456, 114, "dim"],
        ["path", "M 232 24 Q 250 114 232 204 Q 214 114 232 24 Z", "blue", "blue-fill"],
        ["circle", 160, 114, 4, "amber", "amber"],
        ["circle", 304, 114, 4, "amber", "amber"],
        ["text", 160, 130, "F", "amber", 13, "center"],
        ["text", 304, 130, "F'", "amber", 13, "center"],
        ["arrow", 80, 114, 80, 56, "green"],
        ["text", 64, 84, "物体", "green", 13, "right"],
        ["line", 80, 56, 232, 56, "amber"],
        ["arrow", 232, 56, 412, 185, "amber"],
        ["arrow", 80, 56, 412, 185, "purple"],
        ["line", 80, 56, 232, 178, "blue"],
        ["arrow", 232, 178, 412, 178, "blue"],
        ["arrow", 398, 114, 398, 178, "red"],
        ["text", 412, 152, "倒立実像", "red", 13, "left"],
        ["text", 156, 44, "①平行→焦点", "amber", 12, "center"],
        ["text", 322, 198, "③焦点→平行", "blue", 12, "center"]
      ]
    },

    "physics-ohm": {
      caption: "オームの法則：抵抗 R の両端に電圧 V をかけると、電流 I = V/R が流れる。",
      shapes: [
        ["line", 84, 54, 194, 54, "muted"],
        ["rect", 194, 40, 96, 28, "blue", "blue-fill"],
        ["text", 242, 54, "抵抗 R", "text", 14, "center"],
        ["line", 290, 54, 396, 54, "muted"],
        ["line", 396, 54, 396, 166, "muted"],
        ["line", 396, 166, 254, 166, "muted"],
        ["line", 226, 166, 84, 166, "muted"],
        ["line", 84, 166, 84, 54, "muted"],
        ["line", 254, 144, 254, 188, "amber"],
        ["line", 226, 154, 226, 178, "amber"],
        ["text", 268, 150, "+", "amber", 14, "left"],
        ["text", 214, 150, "−", "amber", 14, "right"],
        ["text", 240, 202, "電源電圧 V", "amber", 13, "center"],
        ["arrow", 122, 42, 172, 42, "green"],
        ["text", 147, 26, "電流 I", "green", 14, "center"],
        ["dash", 194, 68, 194, 108, "dim"],
        ["dash", 290, 68, 290, 108, "dim"],
        ["circle", 242, 108, 16, "purple", "purple-fill"],
        ["text", 242, 108, "V", "purple", 14, "center"],
        ["line", 194, 108, 226, 108, "purple"],
        ["line", 258, 108, 290, 108, "purple"],
        ["text", 342, 110, "V = R I", "text", 16, "center"]
      ]
    },

    "physics-buoyancy": {
      caption: "浮力 F = ρVg：下面の大きな水圧 p₂ と上面の水圧 p₁ の差が上向きの合力を生む。",
      shapes: [
        ["rect", 48, 52, 240, 148, "blue", "blue-fill"],
        ["line", 48, 52, 288, 52, "blue"],
        ["text", 88, 38, "水面（密度 ρ）", "blue", 13, "center"],
        ["rect", 130, 88, 76, 68, "amber", "amber-fill"],
        ["text", 168, 122, "体積 V", "text", 13, "center"],
        ["arrow", 168, 62, 168, 86, "muted"],
        ["text", 218, 72, "p₁S", "muted", 13, "left"],
        ["arrow", 168, 194, 168, 158, "green"],
        ["text", 218, 182, "p₂S (> p₁S)", "green", 13, "left"],
        ["arrow", 108, 122, 128, 122, "dim"],
        ["arrow", 228, 122, 208, 122, "dim"],
        ["arrow", 362, 118, 362, 54, "green"],
        ["arrow", 362, 124, 362, 178, "red"],
        ["circle", 362, 121, 5, "amber", "amber"],
        ["text", 376, 68, "浮力 F = ρVg", "green", 13, "left"],
        ["text", 376, 166, "重力 mg", "red", 13, "left"]
      ]
    },

    // ==================== 2. 物理基礎（運動・力・ばね・波） ====================
    "physics-uniform-acceleration": {
      caption: "等加速度直線運動の v-t グラフ：傾きが加速度 a、時間軸との間の台形面積が変位 x を表す。",
      shapes: [
        ["arrow", 60, 184, 434, 184, "muted"],
        ["arrow", 60, 184, 60, 22, "muted"],
        ["text", 444, 184, "t", "text", 15, "left"],
        ["text", 60, 12, "v", "text", 15, "center"],
        ["path", "M 60 124 L 356 46 L 356 184 L 60 184 Z", "transparent", "blue-fill"],
        ["path", "M 60 124 L 356 46 L 356 124 Z", "transparent", "green-fill"],
        ["line", 60, 124, 356, 46, "blue"],
        ["dash", 60, 124, 356, 124, "dim"],
        ["dash", 356, 46, 356, 184, "dim"],
        ["text", 48, 124, "v₀", "text", 14, "right"],
        ["text", 48, 46, "v", "blue", 14, "right"],
        ["text", 356, 200, "t", "text", 14, "center"],
        ["text", 208, 156, "長方形：v₀t", "blue", 13, "center"],
        ["text", 268, 102, "三角形：½at²", "green", 13, "center"],
        ["text", 370, 84, "at", "green", 14, "left"],
        ["text", 184, 66, "傾き = a", "amber", 13, "center"]
      ]
    },

    "physics-newton-second-law": {
      caption: "運動方程式 ma = F：質量 m の物体にはたらく水平合力 F により、同じ向きに加速度 a が生じる。",
      shapes: [
        ["line", 36, 166, 444, 166, "muted"],
        ["rect", 168, 106, 92, 60, "blue", "blue-fill"],
        ["text", 214, 136, "質量 m", "text", 14, "center"],
        ["circle", 214, 136, 3, "amber", "amber"],
        ["arrow", 260, 136, 368, 136, "green"],
        ["text", 322, 120, "外力 F", "green", 14, "center"],
        ["arrow", 214, 136, 214, 202, "red"],
        ["text", 226, 192, "重力 mg", "red", 13, "left"],
        ["arrow", 214, 166, 214, 64, "purple"],
        ["text", 226, 76, "垂直抗力 N", "purple", 13, "left"],
        ["arrow", 168, 42, 280, 42, "amber"],
        ["text", 224, 26, "加速度 a = F / m", "amber", 14, "center"]
      ]
    },

    "physics-friction-threshold": {
      caption: "静止摩擦力と動摩擦力：静止中は外力と等しく増え、最大摩擦力 μN を超えると動摩擦力 μ'N で滑る。",
      shapes: [
        ["arrow", 56, 182, 274, 182, "muted"],
        ["arrow", 56, 182, 56, 26, "muted"],
        ["text", 274, 198, "外力 F", "muted", 12, "center"],
        ["text", 56, 14, "摩擦力 f", "muted", 12, "center"],
        ["line", 56, 182, 148, 62, "green"],
        ["circle", 148, 62, 4, "amber", "amber"],
        ["line", 148, 102, 264, 102, "blue"],
        ["dash", 148, 62, 148, 182, "dim"],
        ["dash", 56, 62, 148, 62, "dim"],
        ["dash", 56, 102, 148, 102, "dim"],
        ["text", 48, 62, "μN", "amber", 13, "right"],
        ["text", 48, 102, "μ'N", "blue", 13, "right"],
        ["text", 104, 152, "静止", "green", 12, "center"],
        ["text", 210, 88, "動摩擦", "blue", 12, "center"],
        ["line", 306, 162, 456, 162, "muted"],
        ["rect", 350, 118, 64, 44, "blue", "blue-fill"],
        ["arrow", 414, 140, 460, 140, "amber"],
        ["arrow", 368, 162, 316, 162, "red"],
        ["text", 438, 126, "F", "amber", 13, "center"],
        ["text", 336, 178, "f", "red", 13, "center"],
        ["text", 382, 140, "m", "text", 13, "center"]
      ]
    },

    "physics-hooke-spring-energy": {
      caption: "フックの法則と弾性エネルギー：自然長からの伸び x に比例する復元力 F = kx と、面積で表される U = ½kx²。",
      shapes: [
        ["line", 36, 36, 36, 100, "muted"],
        ["path", "M 36 68 L 56 68 L 64 54 L 76 82 L 88 54 L 100 82 L 112 54 L 124 82 L 136 54 L 144 68 L 164 68", "blue", "transparent"],
        ["rect", 164, 48, 48, 40, "blue", "blue-fill"],
        ["text", 188, 68, "m", "text", 14, "center"],
        ["dash", 130, 32, 130, 118, "dim"],
        ["dash", 164, 88, 164, 118, "dim"],
        ["arrow", 130, 110, 164, 110, "amber"],
        ["text", 147, 126, "伸び x", "amber", 12, "center"],
        ["arrow", 164, 68, 116, 68, "red"],
        ["text", 136, 40, "復元力 kx", "red", 12, "center"],
        ["text", 104, 152, "自然長", "muted", 12, "center"],
        ["arrow", 268, 182, 448, 182, "muted"],
        ["arrow", 268, 182, 268, 30, "muted"],
        ["path", "M 268 182 L 416 62 L 416 182 Z", "transparent", "green-fill"],
        ["line", 268, 182, 416, 62, "green"],
        ["text", 452, 182, "x", "text", 14, "left"],
        ["text", 268, 18, "F", "text", 14, "center"],
        ["text", 364, 146, "U = ½kx²", "green", 14, "center"],
        ["text", 424, 58, "kx", "green", 13, "left"]
      ]
    },

    "physics-standing-string": {
      caption: "弦の定常波（n = 3 の 3 倍振動）：両端が節になり、長さ l に半波長 λ/2 が 3 個並ぶ。",
      shapes: [
        ["line", 56, 36, 56, 164, "muted"],
        ["line", 424, 36, 424, 164, "muted"],
        ["dash", 56, 100, 424, 100, "dim"],
        ["path", "M 56 100 Q 117 24 179 100 Q 240 176 301 100 Q 363 24 424 100", "blue", "transparent"],
        ["path", "M 56 100 Q 117 176 179 100 Q 240 24 301 100 Q 363 176 424 100", "purple", "transparent"],
        ["circle", 56, 100, 5, "red", "red"],
        ["circle", 179, 100, 5, "red", "red"],
        ["circle", 301, 100, 5, "red", "red"],
        ["circle", 424, 100, 5, "red", "red"],
        ["text", 179, 118, "節", "red", 13, "center"],
        ["text", 301, 118, "節", "red", 13, "center"],
        ["text", 117, 46, "腹", "amber", 13, "center"],
        ["text", 240, 46, "腹", "amber", 13, "center"],
        ["text", 363, 46, "腹", "amber", 13, "center"],
        ["arrow", 179, 178, 56, 178, "green"],
        ["arrow", 56, 178, 179, 178, "green"],
        ["text", 117, 196, "λ/2", "green", 14, "center"],
        ["text", 304, 196, "全長 l = 3 × (λ/2)", "text", 13, "center"]
      ]
    },

    "physics-air-column-resonance": {
      caption: "気柱の共鳴：閉管は「節–腹」（基本振動 l = λ/4）、開管は「腹–腹」（基本振動 l = λ/2）となる。",
      shapes: [
        ["line", 44, 44, 216, 44, "muted"],
        ["line", 44, 96, 216, 96, "muted"],
        ["line", 44, 44, 44, 96, "muted"],
        ["path", "M 44 70 Q 130 58 216 48", "blue", "transparent"],
        ["path", "M 44 70 Q 130 82 216 92", "purple", "transparent"],
        ["circle", 44, 70, 4, "red", "red"],
        ["text", 130, 26, "閉管（基本振動：l = λ/4）", "blue", 13, "center"],
        ["text", 56, 112, "節（閉端）", "red", 12, "left"],
        ["text", 216, 112, "腹（開端）", "amber", 12, "center"],
        ["line", 264, 44, 436, 44, "muted"],
        ["line", 264, 96, 436, 96, "muted"],
        ["path", "M 264 48 Q 350 70 436 92", "green", "transparent"],
        ["path", "M 264 92 Q 350 70 436 48", "amber", "transparent"],
        ["circle", 350, 70, 4, "red", "red"],
        ["text", 350, 26, "開管（基本振動：l = λ/2）", "green", 13, "center"],
        ["text", 264, 112, "腹", "amber", 12, "center"],
        ["text", 350, 112, "節", "red", 12, "center"],
        ["text", 436, 112, "腹", "amber", 12, "center"],
        ["text", 130, 162, "閉管：奇数倍（f₁, 3f₁, 5f₁…）", "muted", 13, "center"],
        ["text", 350, 162, "開管：全整数倍（f₁, 2f₁, 3f₁…）", "muted", 13, "center"]
      ]
    },

    // ==================== 3. 高校物理：力学 ====================
    "physics-uniform-gravity-projectile": {
      caption: "斜方投射の放物軌道：水平速度 v₀cosθ は一定、鉛直速度は重力で変化し最高点で v_y = 0 になる。",
      shapes: [
        ["arrow", 44, 184, 448, 184, "muted"],
        ["arrow", 44, 184, 44, 24, "muted"],
        ["text", 456, 184, "x", "text", 14, "left"],
        ["text", 44, 14, "y", "text", 14, "center"],
        ["path", "M 44 184 Q 139 71 234 71 Q 329 71 424 184", "blue", "transparent"],
        ["arrow", 44, 184, 108, 108, "amber"],
        ["arrow", 44, 184, 108, 184, "green"],
        ["arrow", 44, 184, 44, 108, "purple"],
        ["text", 98, 102, "v₀", "amber", 14, "left"],
        ["text", 84, 198, "v₀cosθ", "green", 12, "center"],
        ["text", 38, 138, "v₀sinθ", "purple", 11, "right"],
        ["circle", 234, 71, 4.5, "amber", "amber"],
        ["arrow", 234, 71, 298, 71, "green"],
        ["text", 268, 56, "v_y = 0, v_x = v₀cosθ", "green", 12, "center"],
        ["dash", 234, 71, 234, 184, "dim"],
        ["text", 246, 134, "H", "muted", 13, "left"],
        ["arrow", 360, 76, 360, 114, "red"],
        ["text", 374, 96, "g", "red", 14, "left"],
        ["text", 424, 200, "R", "blue", 14, "center"]
      ]
    },

    "physics-torque-equilibrium": {
      caption: "剛体の力のモーメント：回転軸 O から作用線までの垂直距離（腕の長さ r sin θ）と力 F の積 M = Fr sin θ。",
      shapes: [
        ["line", 90, 148, 376, 76, "blue"],
        ["circle", 90, 148, 6, "amber", "amber-fill"],
        ["text", 74, 152, "軸 O", "amber", 13, "right"],
        ["circle", 316, 91, 4, "green", "green"],
        ["arrow", 316, 91, 354, 26, "green"],
        ["dash", 316, 91, 240, 212, "dim"],
        ["line", 90, 148, 258, 184, "purple"],
        ["text", 374, 34, "力 F", "green", 14, "left"],
        ["text", 214, 100, "距離 r", "blue", 13, "center"],
        ["text", 182, 184, "腕の長さ l = r sin θ", "purple", 13, "center"],
        ["text", 322, 118, "θ", "amber", 14, "center"],
        ["text", 380, 174, "M = F r sin θ", "text", 15, "center"]
      ]
    },

    "physics-elastic-collision": {
      caption: "1 次元弾性衝突：衝突前後で運動量の和と運動エネルギーの和がともに保存される（相対速さが等しい）。",
      shapes: [
        ["text", 56, 56, "衝突前", "muted", 13, "center"],
        ["line", 104, 80, 448, 80, "dim"],
        ["circle", 174, 62, 18, "blue", "blue-fill"],
        ["text", 174, 62, "m₁", "text", 13, "center"],
        ["arrow", 192, 62, 252, 62, "blue"],
        ["text", 224, 46, "v₁", "blue", 14, "center"],
        ["circle", 318, 62, 18, "green", "green-fill"],
        ["text", 318, 62, "m₂", "text", 13, "center"],
        ["arrow", 336, 62, 372, 62, "green"],
        ["text", 356, 46, "v₂", "green", 14, "center"],
        ["text", 56, 152, "衝突後", "muted", 13, "center"],
        ["line", 104, 176, 448, 176, "dim"],
        ["circle", 196, 158, 18, "blue", "blue-fill"],
        ["text", 196, 158, "m₁", "text", 13, "center"],
        ["arrow", 214, 158, 250, 158, "amber"],
        ["text", 232, 142, "v₁'", "amber", 14, "center"],
        ["circle", 332, 158, 18, "green", "green-fill"],
        ["text", 332, 158, "m₂", "text", 13, "center"],
        ["arrow", 350, 158, 422, 158, "amber"],
        ["text", 386, 142, "v₂'", "amber", 14, "center"],
        ["text", 276, 202, "m₁v₁+m₂v₂ = m₁v₁'+m₂v₂' ／ v₂'-v₁' = v₁-v₂", "muted", 12, "center"]
      ]
    },

    "physics-circular-motion": {
      caption: "等速円運動：速度 v は円の接線向き、向心加速度 a と向心力 F = mv²/r は常に円の中心を向く。",
      shapes: [
        ["circle", 174, 112, 74, "blue", "transparent"],
        ["circle", 174, 112, 4, "muted", "muted"],
        ["text", 162, 124, "O", "muted", 13, "center"],
        ["dash", 174, 112, 226, 60, "dim"],
        ["text", 190, 78, "r", "muted", 13, "center"],
        ["circle", 226, 60, 7, "amber", "amber"],
        ["arrow", 226, 60, 186, 20, "green"],
        ["text", 174, 24, "速度 v（接線）", "green", 13, "right"],
        ["arrow", 226, 60, 186, 100, "red"],
        ["text", 222, 102, "向心力 F", "red", 13, "left"],
        ["text", 364, 62, "v = r ω", "green", 15, "center"],
        ["text", 364, 96, "a = v²/r = r ω²", "amber", 15, "center"],
        ["text", 364, 130, "F = m v²/r", "red", 15, "center"],
        ["text", 364, 166, "T = 2πr / v = 2π / ω", "blue", 14, "center"]
      ]
    },

    "physics-shm-kinematics": {
      caption: "単振動の変位 x = A sin ωt と復元力 F = -Kx：端で速さ 0・加速度最大、振動中心で速さ最大・加速度 0。",
      shapes: [
        ["arrow", 44, 110, 444, 110, "muted"],
        ["arrow", 60, 194, 60, 22, "muted"],
        ["text", 452, 110, "t", "text", 14, "left"],
        ["text", 60, 12, "x", "text", 14, "center"],
        ["dash", 60, 44, 424, 44, "dim"],
        ["dash", 60, 176, 424, 176, "dim"],
        ["text", 46, 44, "+A", "amber", 13, "right"],
        ["text", 46, 176, "−A", "amber", 13, "right"],
        ["path", "M 60 110 Q 100 18 140 110 Q 180 202 220 110 Q 260 18 300 110 Q 340 202 380 110", "blue", "transparent"],
        ["circle", 100, 64, 4, "red", "red"],
        ["arrow", 100, 64, 100, 96, "red"],
        ["text", 108, 30, "端：v=0, |a|最大", "red", 12, "left"],
        ["circle", 220, 110, 4, "green", "green"],
        ["text", 220, 198, "周期 T = 2π/ω", "amber", 13, "center"],
        ["arrow", 60, 194, 220, 194, "amber"],
        ["text", 316, 134, "中心：|v|=Aω 最大", "green", 12, "center"]
      ]
    },

    "physics-gravitation": {
      caption: "万有引力 F = GMm/r²：2 物体は結ぶ直線上で互いに同じ大きさの引力を及ぼし合う（作用・反作用）。",
      shapes: [
        ["dash", 106, 108, 368, 108, "dim"],
        ["circle", 106, 108, 32, "blue", "blue-fill"],
        ["text", 106, 108, "質量 M", "text", 13, "center"],
        ["circle", 368, 108, 16, "green", "green-fill"],
        ["text", 368, 108, "m", "text", 13, "center"],
        ["arrow", 138, 108, 206, 108, "amber"],
        ["arrow", 352, 108, 284, 108, "amber"],
        ["text", 174, 90, "F", "amber", 15, "center"],
        ["text", 316, 90, "F", "amber", 15, "center"],
        ["arrow", 106, 162, 368, 162, "muted"],
        ["arrow", 368, 162, 106, 162, "muted"],
        ["text", 237, 178, "中心間距離 r", "muted", 13, "center"],
        ["text", 237, 36, "F = G M m / r²", "text", 16, "center"],
        ["text", 237, 60, "位置エネルギー U = −GMm / r", "purple", 13, "center"]
      ]
    },

    // ==================== 4. 高校物理：熱力学 ====================
    "physics-kinetic-pressure": {
      caption: "気体分子運動論：1 辺 L の箱の壁に分子が弾性衝突して力積 2mv_x を与え続け、圧力 P = Nm v̄²/(3V) を生む。",
      shapes: [
        ["rect", 70, 42, 144, 144, "blue", "blue-fill"],
        ["line", 214, 42, 214, 186, "amber"],
        ["text", 142, 200, "1 辺 L（体積 V = L³）", "muted", 12, "center"],
        ["circle", 164, 108, 6, "green", "green"],
        ["arrow", 170, 108, 212, 108, "green"],
        ["arrow", 210, 126, 168, 126, "red"],
        ["text", 156, 94, "+v_x", "green", 12, "center"],
        ["text", 156, 142, "−v_x", "red", 12, "center"],
        ["text", 224, 114, "壁(面積 L²)", "amber", 12, "left"],
        ["text", 364, 52, "1 回の力積：2 m |v_x|", "amber", 13, "center"],
        ["text", 364, 82, "1 秒の衝突：|v_x| / (2L)", "muted", 13, "center"],
        ["text", 364, 118, "P = N m v̄² / (3V)", "blue", 15, "center"],
        ["text", 364, 152, "½ m v̄² = (3/2) k_B T", "green", 14, "center"]
      ]
    },

    "physics-polyatomic-internal-energy": {
      caption: "単原子分子（並進のみ f=3）と二原子分子（並進+回転 f=5）の運動自由度と定積モル比熱 C_V。",
      shapes: [
        ["rect", 24, 24, 204, 174, "blue", "blue-fill"],
        ["text", 126, 44, "単原子分子（He, Ar）", "blue", 13, "center"],
        ["circle", 126, 98, 12, "amber", "amber"],
        ["arrow", 138, 98, 174, 98, "green"],
        ["arrow", 126, 86, 126, 56, "green"],
        ["arrow", 116, 106, 92, 124, "green"],
        ["text", 126, 146, "並進 3 自由度のみ", "text", 13, "center"],
        ["text", 126, 172, "U = (3/2)nRT, C_V = (3/2)R", "amber", 12, "center"],
        ["rect", 252, 24, 204, 174, "purple", "purple-fill"],
        ["text", 354, 44, "二原子分子（O₂, N₂）", "purple", 13, "center"],
        ["line", 330, 98, 378, 98, "text"],
        ["circle", 330, 98, 10, "purple", "purple"],
        ["circle", 378, 98, 10, "purple", "purple"],
        ["path", "M 342 74 A 18 18 0 0 1 366 74", "amber", "transparent"],
        ["arrow", 364, 72, 370, 78, "amber"],
        ["text", 354, 146, "並進 3 + 回転 2 = 5 自由度", "text", 12, "center"],
        ["text", 354, 172, "U = (5/2)nRT, C_V = (5/2)R", "green", 12, "center"]
      ]
    },

    "physics-first-law": {
      caption: "熱力学第一法則 Q = ΔU + W：気体が吸収した熱 Q は、内部エネルギー増加 ΔU と外部への仕事 W に分配される。",
      shapes: [
        ["rect", 136, 54, 176, 114, "blue", "blue-fill"],
        ["rect", 312, 54, 20, 114, "amber", "amber-fill"],
        ["text", 224, 104, "気体（系）", "text", 15, "center"],
        ["text", 224, 128, "内部エネルギー ΔU", "blue", 13, "center"],
        ["arrow", 44, 110, 130, 110, "red"],
        ["text", 84, 92, "吸熱 Q", "red", 14, "center"],
        ["arrow", 336, 110, 434, 110, "green"],
        ["text", 386, 92, "外部への仕事 W", "green", 13, "center"],
        ["text", 240, 26, "Q = ΔU + W（エネルギー保存則）", "amber", 15, "center"],
        ["text", 322, 186, "ピストン", "muted", 12, "center"]
      ]
    },

    "physics-pv-cycle-work": {
      caption: "P-V 熱サイクル（時計回り）：閉曲線で囲まれた面積が 1 サイクルの正味の仕事 W_net = Q_in − Q_out になる。",
      shapes: [
        ["arrow", 64, 186, 424, 186, "muted"],
        ["arrow", 64, 186, 64, 22, "muted"],
        ["text", 434, 186, "V", "text", 14, "left"],
        ["text", 64, 12, "P", "text", 14, "center"],
        ["rect", 130, 56, 204, 90, "blue", "green-fill"],
        ["arrow", 190, 56, 260, 56, "red"],
        ["arrow", 334, 82, 334, 124, "muted"],
        ["arrow", 260, 146, 190, 146, "blue"],
        ["arrow", 130, 124, 130, 82, "red"],
        ["circle", 130, 56, 4, "amber", "amber"],
        ["circle", 334, 56, 4, "amber", "amber"],
        ["circle", 334, 146, 4, "amber", "amber"],
        ["circle", 130, 146, 4, "amber", "amber"],
        ["text", 118, 48, "B", "amber", 13, "right"],
        ["text", 346, 48, "C", "amber", 13, "left"],
        ["text", 346, 156, "D", "amber", 13, "left"],
        ["text", 118, 156, "A", "amber", 13, "right"],
        ["text", 232, 94, "正味の仕事", "green", 13, "center"],
        ["text", 232, 114, "W_net = 囲む面積", "green", 13, "center"],
        ["text", 232, 40, "吸熱 Q_in", "red", 12, "center"],
        ["text", 232, 166, "放熱 Q_out", "blue", 12, "center"]
      ]
    },

    "physics-carnot-efficiency": {
      caption: "カルノーサイクル：2 本の等温曲線（T_H, T_L）と 2 本の急な断熱曲線で構成され、最大効率 e = 1 − T_L/T_H を与える。",
      shapes: [
        ["arrow", 52, 188, 304, 188, "muted"],
        ["arrow", 52, 188, 52, 22, "muted"],
        ["text", 312, 188, "V", "text", 14, "left"],
        ["text", 52, 12, "P", "text", 14, "center"],
        ["path", "M 98 44 Q 150 74 206 90 Q 238 134 268 158 Q 198 144 148 122 Q 118 86 98 44 Z", "transparent", "amber-fill"],
        ["path", "M 98 44 Q 150 74 206 90", "red", "transparent"],
        ["path", "M 206 90 Q 238 134 268 158", "blue", "transparent"],
        ["path", "M 268 158 Q 198 144 148 122", "green", "transparent"],
        ["path", "M 148 122 Q 118 86 98 44", "blue", "transparent"],
        ["text", 162, 52, "等温 T_H (Q_H)", "red", 12, "center"],
        ["text", 204, 168, "等温 T_L (Q_L)", "green", 12, "center"],
        ["text", 266, 112, "断熱", "blue", 12, "left"],
        ["rect", 342, 32, 112, 34, "red", "red-fill"],
        ["text", 398, 49, "高温熱源 T_H", "red", 12, "center"],
        ["circle", 398, 110, 20, "amber", "amber-fill"],
        ["text", 398, 110, "機関", "text", 12, "center"],
        ["rect", 342, 156, 112, 34, "blue", "blue-fill"],
        ["text", 398, 173, "低温熱源 T_L", "blue", 12, "center"],
        ["arrow", 398, 66, 398, 90, "red"],
        ["arrow", 398, 130, 398, 156, "blue"],
        ["arrow", 418, 110, 462, 110, "green"],
        ["text", 446, 94, "W", "green", 13, "center"]
      ]
    },

    "term-physics-quasi-static-process": {
      caption: "準静的過程：変化の各瞬間が熱平衡状態(●)として定まるため、P-V グラフ上に滑らかな曲線と仕事面積 W = ∫P dV が描ける。",
      shapes: [
        ["arrow", 56, 186, 444, 186, "muted"],
        ["arrow", 56, 186, 56, 20, "muted"],
        ["text", 452, 186, "V", "text", 15, "left"],
        ["text", 56, 12, "P", "text", 15, "center"],
        ["path", "M 116 58 Q 204 136 376 154 L 376 186 L 116 186 Z", "transparent", "blue-fill"],
        ["path", "M 116 58 Q 204 136 376 154", "blue", "transparent"],
        ["arrow", 206, 118, 224, 126, "blue"],
        ["circle", 116, 58, 5, "blue", "blue"],
        ["circle", 164, 94, 3.5, "green", "green"],
        ["circle", 220, 124, 3.5, "green", "green"],
        ["circle", 292, 144, 3.5, "green", "green"],
        ["circle", 376, 154, 5, "blue", "blue"],
        ["dash", 116, 58, 116, 186, "dim"],
        ["dash", 376, 154, 376, 186, "dim"],
        ["text", 116, 202, "V₁", "muted", 13, "center"],
        ["text", 376, 202, "V₂", "muted", 13, "center"],
        ["text", 104, 46, "状態 A", "blue", 13, "center"],
        ["text", 392, 142, "状態 B", "blue", 13, "center"],
        ["text", 248, 168, "仕事 W = ∫P dV", "amber", 13, "center"],
        ["text", 300, 62, "各瞬間が熱平衡点(●)", "green", 13, "center"],
        ["text", 300, 82, "→ P-V 曲線が一意に定まる", "muted", 12, "center"]
      ]
    },

    // ==================== 5. 高校物理：波動・光 ====================
    "physics-sound-doppler": {
      caption: "ドップラー効果：右へ移動する音源の前方では波面が詰まって波長が短く（高音）、後方では広がって長く（低音）なる。",
      shapes: [
        ["circle", 214, 112, 84, "dim", "transparent"],
        ["circle", 232, 112, 62, "blue", "transparent"],
        ["circle", 250, 112, 40, "blue", "transparent"],
        ["circle", 268, 112, 18, "green", "transparent"],
        ["circle", 278, 112, 6, "amber", "amber"],
        ["arrow", 284, 112, 326, 112, "amber"],
        ["text", 312, 96, "v_s", "amber", 13, "center"],
        ["circle", 418, 112, 8, "green", "green-fill"],
        ["text", 418, 134, "前方観測者", "green", 12, "center"],
        ["text", 418, 152, "λ' 小・f 大", "green", 12, "center"],
        ["circle", 62, 112, 8, "purple", "purple-fill"],
        ["text", 62, 134, "後方観測者", "purple", 12, "center"],
        ["text", 62, 152, "λ'' 大・f 小", "purple", 12, "center"],
        ["text", 240, 18, "f = ((V − v_o) / (V − v_s)) f₀", "text", 14, "center"]
      ]
    },

    "physics-refraction": {
      caption: "屈折の法則 n₁ sin θ₁ = n₂ sin θ₂：屈折率の大きい媒質に入ると光速・波長が縮み、光線は法線に近づく。",
      shapes: [
        ["line", 36, 112, 444, 112, "muted"],
        ["rect", 36, 112, 408, 92, "transparent", "blue-fill"],
        ["dash", 240, 18, 240, 204, "dim"],
        ["text", 252, 26, "法線", "muted", 12, "left"],
        ["arrow", 122, 28, 236, 109, "amber"],
        ["arrow", 240, 112, 304, 198, "blue"],
        ["path", "M 206 88 A 42 42 0 0 1 240 70", "amber", "transparent"],
        ["path", "M 240 156 A 44 44 0 0 0 266 147", "blue", "transparent"],
        ["text", 218, 60, "θ₁", "amber", 14, "center"],
        ["text", 258, 168, "θ₂", "blue", 14, "center"],
        ["text", 62, 96, "媒質 1（屈折率 n₁）", "muted", 13, "left"],
        ["text", 62, 130, "媒質 2（屈折率 n₂ > n₁）", "blue", 13, "left"],
        ["text", 374, 56, "n₁ sin θ₁ = n₂ sin θ₂", "text", 14, "center"]
      ]
    },

    "physics-thin-lens": {
      caption: "薄肉レンズの写像公式 1/a + 1/b = 1/f：物体距離 a、像距離 b、焦点距離 f の幾何学的対応。",
      shapes: [
        ["line", 24, 112, 456, 112, "dim"],
        ["path", "M 230 22 Q 246 112 230 202 Q 214 112 230 22 Z", "blue", "blue-fill"],
        ["circle", 162, 112, 4, "amber", "amber"],
        ["circle", 298, 112, 4, "amber", "amber"],
        ["text", 162, 128, "F", "amber", 13, "center"],
        ["text", 298, 128, "F'", "amber", 13, "center"],
        ["arrow", 94, 112, 94, 56, "green"],
        ["line", 94, 56, 230, 56, "amber"],
        ["arrow", 230, 56, 366, 168, "amber"],
        ["arrow", 94, 56, 366, 168, "purple"],
        ["arrow", 366, 112, 366, 168, "red"],
        ["arrow", 94, 190, 230, 190, "green"],
        ["arrow", 230, 190, 94, 190, "green"],
        ["text", 162, 204, "a", "green", 14, "center"],
        ["arrow", 230, 190, 366, 190, "red"],
        ["arrow", 366, 190, 230, 190, "red"],
        ["text", 298, 204, "b", "red", 14, "center"],
        ["arrow", 230, 146, 298, 146, "amber"],
        ["text", 264, 158, "f", "amber", 13, "center"],
        ["text", 374, 42, "1/a + 1/b = 1/f", "text", 14, "center"]
      ]
    },

    "physics-double-slit": {
      caption: "ヤングの複スリット干渉：2 スリット S₁, S₂（間隔 d）からの経路差 d sin θ ≈ dx/L でスクリーン上に明暗の縞ができる。",
      shapes: [
        ["line", 104, 24, 104, 84, "muted"],
        ["line", 104, 96, 104, 124, "muted"],
        ["line", 104, 136, 104, 196, "muted"],
        ["text", 88, 90, "S₁", "amber", 13, "right"],
        ["text", 88, 130, "S₂", "amber", 13, "right"],
        ["line", 386, 24, 386, 196, "blue"],
        ["dash", 104, 110, 386, 110, "dim"],
        ["line", 104, 90, 386, 54, "green"],
        ["line", 104, 130, 386, 54, "amber"],
        ["circle", 386, 54, 4.5, "amber", "amber"],
        ["text", 400, 54, "P (位置 x)", "amber", 12, "left"],
        ["text", 400, 110, "O (x=0)", "muted", 12, "left"],
        ["arrow", 104, 184, 386, 184, "dim"],
        ["arrow", 386, 184, 104, 184, "dim"],
        ["text", 245, 198, "距離 L (≫ d)", "muted", 12, "center"],
        ["text", 64, 110, "d", "amber", 13, "right"],
        ["text", 242, 32, "経路差 ΔL ≈ d x / L = m λ（明線）", "green", 13, "center"]
      ]
    },

    "physics-thin-film-normal": {
      caption: "薄膜干渉：上面反射光①（位相 π ずれ）と裏面反射光②（光学経路差 2nd）の重ね合わせで強め合い・弱め合いが決まる。",
      shapes: [
        ["rect", 48, 84, 384, 60, "blue", "blue-fill"],
        ["text", 72, 66, "空気 (n₀=1)", "muted", 12, "left"],
        ["text", 72, 114, "薄膜 (屈折率 n, 厚さ d)", "blue", 12, "left"],
        ["text", 72, 164, "空気 (または基板)", "muted", 12, "left"],
        ["arrow", 174, 24, 224, 82, "amber"],
        ["arrow", 226, 84, 276, 24, "green"],
        ["line", 226, 84, 250, 144, "purple"],
        ["line", 250, 144, 274, 84, "purple"],
        ["arrow", 274, 84, 324, 24, "purple"],
        ["text", 268, 16, "①上面反射(πずれ)", "green", 12, "center"],
        ["text", 358, 38, "②裏面反射", "purple", 12, "left"],
        ["arrow", 404, 84, 404, 144, "amber"],
        ["arrow", 404, 144, 404, 84, "amber"],
        ["text", 418, 114, "d", "amber", 14, "left"],
        ["text", 290, 186, "光学距離差 = 2 n d cos r", "text", 14, "center"]
      ]
    },

    // ==================== 6. 高校物理：電磁気 ====================
    "physics-coulomb": {
      caption: "クーロンの法則 F = k|q₁q₂|/r²：同符号は互いに退け合う斥力、異符号は互いに引き合う引力がはたらく。",
      shapes: [
        ["text", 70, 56, "同符号（斥力）", "red", 12, "center"],
        ["dash", 174, 56, 336, 56, "dim"],
        ["circle", 174, 56, 16, "red", "red-fill"],
        ["text", 174, 56, "+q₁", "text", 12, "center"],
        ["circle", 336, 56, 16, "red", "red-fill"],
        ["text", 336, 56, "+q₂", "text", 12, "center"],
        ["arrow", 158, 56, 116, 56, "amber"],
        ["arrow", 352, 56, 394, 56, "amber"],
        ["text", 136, 40, "F", "amber", 13, "center"],
        ["text", 374, 40, "F", "amber", 13, "center"],
        ["text", 255, 44, "r", "muted", 13, "center"],
        ["text", 70, 142, "異符号（引力）", "blue", 12, "center"],
        ["dash", 174, 142, 336, 142, "dim"],
        ["circle", 174, 142, 16, "red", "red-fill"],
        ["text", 174, 142, "+q₁", "text", 12, "center"],
        ["circle", 336, 142, 16, "blue", "blue-fill"],
        ["text", 336, 142, "−q₂", "text", 12, "center"],
        ["arrow", 190, 142, 234, 142, "green"],
        ["arrow", 320, 142, 276, 142, "green"],
        ["text", 212, 126, "F", "green", 13, "center"],
        ["text", 298, 126, "F", "green", 13, "center"],
        ["text", 255, 192, "F = k |q₁q₂| / r²", "text", 15, "center"]
      ]
    },

    "physics-capacitor": {
      caption: "平行板コンデンサー：面積 S・間隔 d の極板間に一様な電場 E = V/d が生じ、容量は C = εS/d となる。",
      shapes: [
        ["rect", 116, 36, 14, 142, "red", "red-fill"],
        ["rect", 244, 36, 14, 142, "blue", "blue-fill"],
        ["text", 123, 22, "+Q", "red", 14, "center"],
        ["text", 251, 22, "−Q", "blue", 14, "center"],
        ["arrow", 134, 62, 240, 62, "amber"],
        ["arrow", 134, 94, 240, 94, "amber"],
        ["arrow", 134, 126, 240, 126, "amber"],
        ["arrow", 134, 158, 240, 158, "amber"],
        ["text", 187, 78, "一様電場 E", "amber", 13, "center"],
        ["arrow", 130, 194, 244, 194, "muted"],
        ["arrow", 244, 194, 130, 194, "muted"],
        ["text", 187, 206, "極板間隔 d", "muted", 12, "center"],
        ["text", 92, 108, "面積 S", "muted", 12, "right"],
        ["text", 368, 66, "C = ε S / d", "blue", 15, "center"],
        ["text", 368, 104, "Q = C V", "green", 15, "center"],
        ["text", 368, 142, "U = ½ Q V = ½ C V²", "purple", 14, "center"]
      ]
    },

    "physics-kirchhoff-laws": {
      caption: "キルヒホッフの法則：分岐点での電流保存（第一法則）と、閉回路 1 周の電位差の和 0（第二法則）。",
      shapes: [
        ["circle", 118, 106, 6, "amber", "amber"],
        ["arrow", 36, 106, 110, 106, "green"],
        ["arrow", 122, 102, 184, 54, "blue"],
        ["arrow", 122, 110, 184, 158, "purple"],
        ["text", 68, 90, "I₁", "green", 14, "center"],
        ["text", 164, 54, "I₂", "blue", 14, "left"],
        ["text", 164, 160, "I₃", "purple", 14, "left"],
        ["text", 112, 26, "第一法則：I₁ = I₂ + I₃", "amber", 13, "center"],
        ["rect", 268, 48, 164, 114, "muted", "transparent"],
        ["rect", 320, 38, 56, 20, "blue", "blue-fill"],
        ["text", 348, 48, "R₁", "text", 12, "center"],
        ["rect", 320, 152, 56, 20, "purple", "purple-fill"],
        ["text", 348, 162, "R₂", "text", 12, "center"],
        ["line", 256, 98, 280, 98, "amber"],
        ["line", 262, 112, 274, 112, "amber"],
        ["text", 248, 106, "E", "amber", 14, "right"],
        ["path", "M 326 86 A 26 26 0 1 1 324 124", "green", "transparent"],
        ["arrow", 332, 128, 320, 122, "green"],
        ["text", 352, 106, "閉回路", "green", 12, "center"],
        ["text", 350, 194, "第二法則：E = R₁I₁ + R₂I₂", "green", 13, "center"]
      ]
    },

    "physics-lorentz-force": {
      caption: "ローレンツ力 F = qvB：紙面奥向き磁場 B(⊗) に垂直に入射した正電荷 +q は中心向き力を受け等速円運動する。",
      shapes: [
        ["rect", 34, 24, 272, 174, "blue", "blue-fill"],
        ["text", 66, 46, "⊗", "blue", 15, "center"],
        ["text", 126, 46, "⊗", "blue", 15, "center"],
        ["text", 186, 46, "⊗", "blue", 15, "center"],
        ["text", 246, 46, "⊗", "blue", 15, "center"],
        ["text", 66, 174, "⊗", "blue", 15, "center"],
        ["text", 246, 174, "⊗", "blue", 15, "center"],
        ["text", 276, 42, "磁場 B(奥向き)", "blue", 12, "right"],
        ["circle", 170, 114, 56, "dim", "transparent"],
        ["circle", 170, 170, 9, "red", "red-fill"],
        ["text", 170, 170, "+q", "text", 11, "center"],
        ["arrow", 179, 170, 232, 170, "green"],
        ["text", 214, 156, "速度 v", "green", 12, "center"],
        ["arrow", 170, 161, 170, 120, "amber"],
        ["text", 182, 134, "F = qvB", "amber", 12, "left"],
        ["text", 392, 66, "F = q v B sin θ", "amber", 14, "center"],
        ["text", 392, 104, "半径 r = m v / (q B)", "green", 13, "center"],
        ["text", 392, 142, "周期 T = 2πm / (q B)", "purple", 13, "center"],
        ["text", 392, 174, "磁場は仕事をしない", "muted", 12, "center"]
      ]
    },

    "physics-faraday": {
      caption: "ファラデーの電磁誘導とレンツの法則：磁石の接近で磁束が増えると、それを打ち消す磁場をつくる向きに誘導電流が流れる。",
      shapes: [
        ["rect", 42, 84, 54, 48, "blue", "blue-fill"],
        ["rect", 96, 84, 54, 48, "red", "red-fill"],
        ["text", 69, 108, "S", "text", 15, "center"],
        ["text", 123, 108, "N", "text", 15, "center"],
        ["arrow", 156, 108, 210, 108, "amber"],
        ["text", 184, 90, "接近 v", "amber", 13, "center"],
        ["rect", 232, 64, 146, 88, "purple", "purple-fill"],
        ["line", 256, 64, 256, 152, "purple"],
        ["line", 282, 64, 282, 152, "purple"],
        ["line", 308, 64, 308, 152, "purple"],
        ["line", 334, 64, 334, 152, "purple"],
        ["line", 360, 64, 360, 152, "purple"],
        ["arrow", 346, 108, 242, 108, "green"],
        ["text", 304, 44, "誘導磁場（反発 N 極）", "green", 13, "center"],
        ["text", 304, 180, "V = −N ΔΦ / Δt", "text", 15, "center"],
        ["text", 418, 108, "コイル", "purple", 13, "center"]
      ]
    },

    "physics-motional-emf": {
      caption: "導体棒の誘導起電力 V = vBl：一様磁場 B(⊗) 中を速さ v で動く長さ l の棒の両端に起電力が生じ、誘導電流 I が流れる。",
      shapes: [
        ["rect", 54, 38, 344, 144, "transparent", "blue-fill"],
        ["line", 74, 56, 382, 56, "muted"],
        ["line", 74, 164, 382, 164, "muted"],
        ["line", 74, 56, 74, 88, "muted"],
        ["rect", 62, 88, 24, 44, "purple", "purple-fill"],
        ["text", 74, 110, "R", "text", 13, "center"],
        ["line", 74, 132, 74, 164, "muted"],
        ["rect", 244, 48, 14, 124, "amber", "amber-fill"],
        ["arrow", 262, 110, 326, 110, "green"],
        ["text", 300, 94, "速さ v", "green", 13, "center"],
        ["arrow", 251, 150, 251, 68, "red"],
        ["text", 232, 110, "I", "red", 14, "right"],
        ["text", 148, 86, "⊗", "blue", 15, "center"],
        ["text", 196, 134, "⊗", "blue", 15, "center"],
        ["text", 346, 86, "⊗ B", "blue", 14, "center"],
        ["text", 251, 26, "正極(+)", "red", 12, "center"],
        ["text", 251, 194, "V = v B l（長さ l）", "amber", 14, "center"]
      ]
    },

    "physics-series-rlc-impedance": {
      caption: "RLC 直列回路のベクトル図：V_R と直交する V_L − V_C を合成して電源電圧 V = IZ と位相差 φ が定まる。",
      shapes: [
        ["arrow", 124, 128, 316, 128, "green"],
        ["text", 230, 144, "V_R = R I", "green", 13, "center"],
        ["arrow", 124, 128, 124, 30, "blue"],
        ["text", 112, 54, "V_L = ωLI", "blue", 12, "right"],
        ["arrow", 124, 128, 124, 194, "purple"],
        ["text", 112, 174, "V_C = I/(ωC)", "purple", 12, "right"],
        ["arrow", 124, 128, 286, 56, "amber"],
        ["dash", 286, 56, 286, 128, "dim"],
        ["dash", 124, 56, 286, 56, "dim"],
        ["text", 300, 92, "V_L − V_C", "blue", 12, "left"],
        ["text", 216, 76, "V = I Z", "amber", 14, "center"],
        ["path", "M 164 128 A 40 40 0 0 0 160 112", "amber", "transparent"],
        ["text", 174, 116, "φ", "amber", 13, "left"],
        ["text", 392, 176, "Z = √(R² + (ωL − 1/ωC)²)", "text", 12, "center"]
      ]
    },

    // ==================== 7. 高校物理：原子・追加 4 図 ====================
    "physics-photoelectric": {
      caption: "光電効果：エネルギー hν の光子 1 個を吸収した電子が仕事関数 W を超えて K_max = hν − W で飛び出す。",
      shapes: [
        ["rect", 48, 146, 384, 48, "blue", "blue-fill"],
        ["text", 240, 170, "金属板（仕事関数 W = hν₀）", "blue", 13, "center"],
        ["path", "M 84 36 Q 96 54 114 48 Q 126 66 144 60 Q 156 78 174 72 Q 186 90 204 84", "amber", "transparent"],
        ["arrow", 184, 78, 232, 142, "amber"],
        ["text", 124, 34, "入射光子 E = hν", "amber", 13, "center"],
        ["circle", 240, 144, 7, "green", "green"],
        ["arrow", 246, 138, 336, 46, "green"],
        ["circle", 342, 40, 7, "green", "green-fill"],
        ["text", 342, 40, "e⁻", "text", 11, "center"],
        ["text", 362, 74, "光電子", "green", 13, "left"],
        ["text", 362, 96, "K_max = hν − W", "text", 13, "left"],
        ["text", 362, 118, "= e V₀", "purple", 13, "left"]
      ]
    },

    "physics-bohr-hydrogen": {
      caption: "水素原子のエネルギー準位（ボーア模型）：電子が上の準位から下の準位へ遷移すると差分の光子 hν を放出する。",
      shapes: [
        ["line", 66, 30, 340, 30, "dim"],
        ["line", 66, 54, 340, 54, "muted"],
        ["line", 66, 78, 340, 78, "purple"],
        ["line", 66, 120, 340, 120, "blue"],
        ["line", 66, 188, 340, 188, "green"],
        ["text", 56, 30, "n=∞", "dim", 12, "right"],
        ["text", 56, 54, "n=4", "muted", 12, "right"],
        ["text", 56, 78, "n=3", "purple", 12, "right"],
        ["text", 56, 120, "n=2", "blue", 12, "right"],
        ["text", 56, 188, "n=1", "green", 12, "right"],
        ["text", 352, 30, "0 eV", "dim", 12, "left"],
        ["text", 352, 54, "−0.85 eV", "muted", 12, "left"],
        ["text", 352, 78, "−1.51 eV", "purple", 12, "left"],
        ["text", 352, 120, "−3.40 eV", "blue", 12, "left"],
        ["text", 352, 188, "−13.6 eV", "green", 12, "left"],
        ["arrow", 136, 120, 136, 184, "amber"],
        ["text", 136, 154, "ライマン", "amber", 11, "center"],
        ["arrow", 224, 78, 224, 116, "red"],
        ["text", 224, 98, "バルマー(可視)", "red", 11, "center"],
        ["arrow", 304, 54, 304, 74, "purple"],
        ["text", 304, 152, "hν = E_m − E_n", "text", 13, "center"]
      ]
    },

    "physics-adiabatic-poisson": {
      caption: "等温曲線（PV = 一定）と断熱曲線（PV^γ = 一定）：断熱膨張は温度が下がるため等温線より急勾配になる。",
      shapes: [
        ["arrow", 56, 188, 436, 188, "muted"],
        ["arrow", 56, 188, 56, 20, "muted"],
        ["text", 446, 188, "V", "text", 14, "left"],
        ["text", 56, 12, "P", "text", 14, "center"],
        ["path", "M 118 46 Q 214 96 392 120", "amber", "transparent"],
        ["path", "M 118 46 Q 194 128 364 166", "blue", "transparent"],
        ["circle", 118, 46, 5, "green", "green"],
        ["text", 118, 32, "始状態 (P₁, V₁, T₁)", "green", 12, "left"],
        ["text", 364, 104, "等温：PV = 一定 (T 一定)", "amber", 12, "right"],
        ["text", 374, 154, "断熱：PV^γ = 一定 (T 低下)", "blue", 12, "right"],
        ["text", 242, 62, "傾きの比 = γ > 1", "muted", 12, "center"]
      ]
    },

    "physics-compton-shift": {
      caption: "コンプトン散乱：波長 λ の X 線光子が静止電子と弾性衝突し、散乱角 θ でより長い波長 λ' = λ + (h/mc)(1−cosθ) となる。",
      shapes: [
        ["dash", 64, 114, 412, 114, "dim"],
        ["arrow", 68, 114, 212, 114, "amber"],
        ["text", 134, 96, "入射光子 (λ, h/λ)", "amber", 12, "center"],
        ["circle", 224, 114, 9, "blue", "blue-fill"],
        ["text", 224, 114, "e⁻", "text", 11, "center"],
        ["arrow", 232, 108, 368, 42, "green"],
        ["text", 364, 28, "散乱光子 (λ' > λ)", "green", 12, "center"],
        ["arrow", 232, 120, 344, 178, "purple"],
        ["text", 368, 188, "反跳電子 (p)", "purple", 12, "center"],
        ["path", "M 268 114 A 44 44 0 0 0 262 94", "amber", "transparent"],
        ["text", 282, 100, "θ", "amber", 14, "left"],
        ["text", 144, 184, "Δλ = (h / mc)(1 − cos θ)", "text", 13, "center"]
      ]
    },

    "physics-mechanical-energy": {
      caption: "力学的エネルギー保存：滑らかな斜面を滑り降りるとき、位置エネルギー U が運動エネルギー K に変わり和 E = K+U は一定。",
      shapes: [
        ["path", "M 48 54 Q 146 172 288 172", "blue", "transparent"],
        ["line", 48, 172, 300, 172, "dim"],
        ["circle", 62, 64, 7, "amber", "amber"],
        ["text", 76, 48, "最高点：K=0, U=mgh", "amber", 12, "left"],
        ["circle", 160, 152, 7, "green", "green"],
        ["circle", 268, 165, 7, "purple", "purple"],
        ["arrow", 275, 165, 316, 165, "purple"],
        ["text", 242, 192, "最下点：U=0, K=½mv²", "purple", 12, "center"],
        ["rect", 344, 52, 26, 120, "amber", "amber-fill"],
        ["rect", 386, 52, 26, 62, "amber", "amber-fill"],
        ["rect", 386, 114, 26, 58, "green", "green-fill"],
        ["rect", 428, 52, 26, 120, "purple", "purple-fill"],
        ["dash", 336, 52, 462, 52, "red"],
        ["text", 400, 36, "全エネルギー E 一定", "red", 12, "center"],
        ["text", 357, 188, "上", "muted", 11, "center"],
        ["text", 399, 188, "途中", "muted", 11, "center"],
        ["text", 441, 188, "下", "muted", 11, "center"]
      ]
    },

    "physics-escape-speed": {
      caption: "脱出速度 v₂ = √(2GM/R)：重力ポテンシャルの井戸 U(r) = −GMm/r から無限遠（U = 0）へ抜け出すのに必要な最小速度。",
      shapes: [
        ["arrow", 60, 48, 444, 48, "muted"],
        ["arrow", 60, 196, 60, 20, "muted"],
        ["text", 452, 48, "r", "text", 14, "left"],
        ["text", 60, 12, "U", "text", 14, "center"],
        ["text", 48, 48, "0", "muted", 13, "right"],
        ["path", "M 116 176 Q 152 84 420 56", "blue", "transparent"],
        ["dash", 116, 48, 116, 176, "dim"],
        ["text", 116, 194, "地表 r = R", "muted", 12, "center"],
        ["circle", 116, 176, 5, "amber", "amber"],
        ["arrow", 142, 176, 142, 50, "green"],
        ["text", 154, 126, "必要な K = GMm/R", "green", 12, "left"],
        ["text", 316, 116, "U(r) = −GMm / r", "blue", 13, "center"],
        ["text", 316, 152, "脱出条件：½mv₂² − GMm/R = 0", "amber", 12, "center"],
        ["text", 316, 174, "⇒ v₂ = √(2GM/R) = √(2gR)", "text", 13, "center"]
      ]
    }
  });
}
