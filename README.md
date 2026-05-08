# みんなで地域資料館（仮） MVP v0.1

地域の記憶・歴史・自然・文化・人の証言を、地図上に静かに可視化するオンライン地域資料館のMVPです。現段階ではSupabaseには接続せず、`src/lib/sampleData.ts` のローカルデータだけで動きます。

## 実装内容

- Next.js App Router + TypeScript + Tailwind CSS
- MapLibre GL JSによる全画面の2D地図
- ローカルデータのピン表示
- ピン選択時の詳細カード表示
- Wikipedia由来を想定した短い説明、写真、音声、記録者の表示
- 選択中ピンに関連する関係線の表示
- 記録の密度を静かに示すヒートマップ表示
- Framer Motionによる控えめなカードアニメーション

## 起動方法

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

## 主なファイル

- `src/app/page.tsx`: トップページ
- `src/components/MapView.tsx`: MapLibreの初期化、ピン選択、地図UI
- `src/components/PlaceCard.tsx`: 選択中ピンの詳細カード
- `src/components/RelationLayer.tsx`: 関係線のGeoJSON生成とレイヤー定義
- `src/components/HeatmapLayer.tsx`: ヒートマップレイヤー定義
- `src/lib/sampleData.ts`: MVP用の仮データ
- `src/types/place.ts`: `Place` / `PlaceRelation` 型定義

## 今後の拡張ポイント

- Supabase接続を追加し、`places` と `place_relations` テーブルからデータを取得する
- PostgreSQL / PostGISで位置検索、範囲検索、クラスタリングを行う
- Wikipedia APIや自治体オープンデータから説明文・出典を管理する
- 音声・画像をSupabase Storageに移行する
- カテゴリフィルタ、年代フィルタ、出典表示を追加する
- 記録投稿や承認フローは、資料館としての編集方針が固まってから追加する
