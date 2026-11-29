"use strict";
{
  const topics = [
    // ==================== 地理：中1（3章・6小単元） ====================
    ["middle-1", "世界の姿と大地のつくり", [
      ["緯度・経度と時差の計算・日付変更線", ["geo-mid-latlon-timezone", "term-geo-prime-meridian-idl"]],
      ["川がつくる小地形（扇状地・氾濫原・三角州）", ["geo-mid-fluvial-landforms", "term-geo-alluvial-delta"]]
    ], "geography"],
    ["middle-1", "世界の気候と人々の生活・宗教", [
      ["熱帯・乾燥帯の雨温図と人々の暮らし", ["geo-mid-tropical-arid-climate", "term-geo-climograph"]],
      ["世界の宗教（4大宗教）と言語・民族", ["geo-mid-religions-languages"]]
    ], "geography"],
    ["middle-1", "世界の諸地域（アジア・アフリカ）", [
      ["東アジア（中国・韓国）と東南アジア（ASEAN）の自然・経済", ["geo-mid-east-se-asia"]],
      ["アフリカの自然・モノカルチャー経済と人口成長", ["geo-mid-africa-regional", "term-geo-monoculture"]]
    ], "geography"],

    // ==================== 地理：中2（2章・6小単元） ====================
    ["middle-2", "日本の自然環境と身近な地域の調査（地形図）", [
      ["地形図の読み方（等高線・縮尺・地図記号）とGIS", ["geo-mid-topomap-gis", "term-geo-contour-scale"]],
      ["日本の地形と6つの気候区分", ["geo-mid-japan-nature-climate"]]
    ], "geography"],
    ["middle-2", "日本の産業・エネルギー・食料と世界", [
      ["日本の農林水産業（促成・抑制・近郊農業）", ["geo-mid-japan-agriculture", "term-geo-forcing-retarding"]],
      ["食料問題・フードマイレージと食料自給率", ["geo-mid-food-problem", "term-geo-food-self-sufficiency"]],
      ["発電構成と再生可能エネルギー", ["geo-mid-power-renewables"]],
      ["日本の三大工業地帯と太平洋ベルト", ["geo-mid-japan-industry-belts", "term-geo-pacific-belt"]]
    ], "geography"],

    // ==================== 地理：地理総合（4章・15小単元） ====================
    ["geo-basic", "地図とGIS・自然災害と防災", [
      ["世界の地図図法（メルカトル・モルワイデ・正距方位）", ["geo-map-projections"]],
      ["GIS（地理情報システム）とリモートセンシング", ["term-geo-gis-remote-sensing"]],
      ["自然災害とハザードマップ・自助/共助/公助", ["geo-hazard-disaster", "term-geo-hazard-map"]]
    ], "geography"],
    ["geo-basic", "世界の自然環境（大地形・小地形・ケッペン気候）", [
      ["プレート境界と大地形（安定陸塊・古期/新期造山帯）", ["geo-plate-macro-landforms", "term-geo-shield-orogeny"]],
      ["海岸地形（リアス海岸・フィヨルド・砂嘴・サンゴ礁）", ["geo-coastal-landforms", "term-geo-rias-fjord"]],
      ["乾燥地形・氷河地形・カルスト地形", ["geo-arid-glacial-karst"]],
      ["気候因子・大気大循環とモンスーン・海流", ["geo-climate-factors-circulation", "term-geo-monsoon-foehn"]],
      ["温帯（Cfa・Cfb・Cs・Cw）の雨温図・農業・衣食住", ["geo-temperate-climate"]],
      ["亜寒帯（Df・Dw）・寒帯（ET・EF）・高山気候（H）", ["geo-subarctic-polar-highland"]]
    ], "geography"],
    ["geo-basic", "人口問題・都市構造と生活文化", [
      ["人口転換モデルと人口ピラミッド3型・人口ボーナス", ["geo-demographic-transition", "term-geo-demographic-dividend"]],
      ["人口移動・少子高齢化と発展途上国の人口爆発", ["geo-migration-aging-explosion"]],
      ["都市の内部構造・メガシティ・プライメイトシティと村落形態", ["geo-urban-rural-structure", "term-geo-primate-megacity"]]
    ], "geography"],
    ["geo-basic", "国際貿易・地球環境問題と持続可能な社会", [
      ["国際貿易・地域経済統合（EU・USMCA・ASEAN・RCEP）と交通", ["geo-trade-blocs-transport", "term-geo-fta-epa"]],
      ["5大地球環境問題（温暖化・砂漠化・熱帯林・酸性雨・オゾン層）", ["geo-global-environment"]],
      ["南北問題・SDGs・フェアトレードとカーボンニュートラル", ["geo-north-south-sdgs", "term-geo-fairtrade-sdgs"]]
    ], "geography"],

    // ==================== 地理：地理探究（3章・12小単元） ====================
    ["geo-inquiry", "世界の農林水産業・資源エネルギーと工業立地", [
      ["ホイットルセー農業区分（稲作・混合・酪農・地中海式）", ["geo-whittlesey-agriculture", "term-geo-mixed-dairy-med"]],
      ["企業的穀物農業・プランテーション・焼畑/遊牧と三大穀物", ["geo-commercial-plantation"]],
      ["世界の林業と水産業（潮目・大陸棚・EEZ・養殖）", ["geo-forestry-fishery", "term-geo-continental-shelf-eez"]],
      ["化石燃料・鉱産資源・レアメタルの分布とOPEC", ["geo-mineral-fossil-resources", "term-geo-rare-metal-shale"]],
      ["工業立地論（ウェーバー）と世界の主要工業地域", ["geo-weber-industrial-regions", "term-geo-weber-agglomeration"]],
      ["自動車・ICT・半導体産業のグローバル立地変化", ["geo-auto-ict-semiconductor"]]
    ], "geography"],
    ["geo-inquiry", "世界地誌（アジア・ヨーロッパ・アメリカ・オセアニア）", [
      ["南アジア（インドのIT・モンスーン）と西アジア（石油・乾燥）", ["geo-south-west-asia"]],
      ["ヨーロッパの自然・EU統合と農業/工業の地域差", ["geo-europe-eu"]],
      ["北アメリカ（適地適作・サンベルト）と南アメリカ", ["geo-americas-regional", "term-geo-sunbelt-silicon"]],
      ["オセアニア（オーストラリア・NZ）の資源輸出と多文化主義", ["geo-oceania-regional", "term-geo-white-australia-multicultural"]]
    ], "geography"],
    ["geo-inquiry", "現代日本の地域構造と国土の課題", [
      ["日本の地方別特色①（九州・中国四国・近畿・中部）", ["geo-japan-regions-west"]],
      ["日本の地方別特色②（関東・東北・北海道）と過疎・過密・コンパクトシティ", ["geo-japan-regions-east", "term-geo-depopulation-compact"]]
    ], "geography"]
  ];

  (globalThis.TextbookTopics ??= []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources.geography = [
    { title: "帝国書院『社会科 中学生の地理』教科書案内", url: "https://www.teikokushoin.co.jp/textbook/junior_high/" },
    { title: "東京書籍『新編 新しい社会 地理』年間指導計画", url: "https://ten.tokyo-shoseki.co.jp/text/chu/shakai/" },
    { title: "帝国書院『新詳地理総合』『新詳地理探究』", url: "https://www.teikokushoin.co.jp/textbook/high_school/" },
    { title: "二宮書店『新編 地理総合』『新編 地理探究』『詳解現代地図』", url: "https://www.ninomiyashoten.co.jp/textbook/" },
    { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}
