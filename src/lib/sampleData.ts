import type { Place, PlaceRelation } from "@/types/place";

export const places: Place[] = [
  {
    id: "kamo-delta",
    title: "鴨川デルタ",
    category: "nature",
    latitude: 35.0307,
    longitude: 135.7726,
    wikipediaSummary:
      "鴨川と高野川が合流する地点として知られ、京都市民の散策や待ち合わせの場として親しまれている河川空間です。",
    description:
      "水辺の地形、学生文化、近隣商店街の記憶が重なり、日常の風景そのものが地域の資料になっている場所です。",
    imageUrl:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    recorderName: "左京区まち歩き会",
    weight: 0.95,
  },
  {
    id: "shimogamo-shrine",
    title: "下鴨神社",
    category: "history",
    latitude: 35.0391,
    longitude: 135.7722,
    wikipediaSummary:
      "賀茂御祖神社としても知られる京都の古社で、世界文化遺産「古都京都の文化財」の一つです。",
    description:
      "糺の森と祭礼の記憶を含む、都市の中に残る信仰・自然・共同体の長い時間を伝える地点です。",
    imageUrl:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    recorderName: "京都地域資料メモ",
    weight: 0.9,
  },
  {
    id: "demachi-masugata",
    title: "出町桝形商店街",
    category: "culture",
    latitude: 35.0292,
    longitude: 135.7691,
    wikipediaSummary:
      "出町柳周辺に位置する地域密着型の商店街で、日々の買い物や食文化を支える生活の場です。",
    description:
      "古くからの店舗、映画館、学生の生活動線が交わり、地域の声が蓄積されてきた小さなアーカイブです。",
    imageUrl:
      "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    recorderName: "商店街聞き書き班",
    weight: 0.78,
  },
  {
    id: "kyoto-imperial-garden",
    title: "京都御苑",
    category: "history",
    latitude: 35.0254,
    longitude: 135.7621,
    wikipediaSummary:
      "京都御所を囲む国民公園で、近世から近代にかけての宮廷文化と都市緑地の歴史を伝えています。",
    description:
      "広い砂利道と樹木の配置は、政治の中心であった時間と市民の散策地としての現在を同時に感じさせます。",
    imageUrl:
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    recorderName: "御所東記録室",
    weight: 0.82,
  },
  {
    id: "philosophers-path",
    title: "哲学の道",
    category: "memory",
    latitude: 35.0266,
    longitude: 135.7963,
    wikipediaSummary:
      "琵琶湖疏水分線に沿う散策路で、哲学者の西田幾多郎が歩いた道として広く知られています。",
    description:
      "桜、疏水、石畳の風景が、観光名所である以前に近隣の生活と通学路の記憶を抱えています。",
    imageUrl:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    recorderName: "白川疏水ノート",
    weight: 0.7,
  },
  {
    id: "gion-shirakawa",
    title: "祇園白川",
    category: "testimony",
    latitude: 35.0067,
    longitude: 135.7765,
    wikipediaSummary:
      "祇園の町並みと白川沿いの景観が残る地域で、茶屋文化や京都らしい都市景観と結びついています。",
    description:
      "観光の表情の奥に、職人、芸事、川沿いの暮らしに関する証言が折り重なる場所です。",
    imageUrl:
      "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&w=1200&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    recorderName: "東山聞き取り帳",
    weight: 0.66,
  },
];

export const placeRelations: PlaceRelation[] = [
  {
    id: "rel-kamo-shimogamo",
    fromPlaceId: "kamo-delta",
    toPlaceId: "shimogamo-shrine",
    relationType: "landscape",
    description: "鴨川水系と糺の森の水辺環境を通じたつながり。",
  },
  {
    id: "rel-kamo-masugata",
    fromPlaceId: "kamo-delta",
    toPlaceId: "demachi-masugata",
    relationType: "memory",
    description: "散策、買い物、通学の動線が重なる生活記憶の関係。",
  },
  {
    id: "rel-garden-shimogamo",
    fromPlaceId: "kyoto-imperial-garden",
    toPlaceId: "shimogamo-shrine",
    relationType: "festival",
    description: "葵祭をはじめとする宮廷文化と社寺文化の関係。",
  },
  {
    id: "rel-philosophy-kamo",
    fromPlaceId: "philosophers-path",
    toPlaceId: "kamo-delta",
    relationType: "waterway",
    description: "疏水と鴨川周辺の水辺文化を介した関係。",
  },
  {
    id: "rel-gion-garden",
    fromPlaceId: "gion-shirakawa",
    toPlaceId: "kyoto-imperial-garden",
    relationType: "trade",
    description: "都市中心部の移動、商い、文化圏としてのつながり。",
  },
];
