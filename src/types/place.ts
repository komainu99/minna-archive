export type PlaceCategory =
  | "history"
  | "nature"
  | "culture"
  | "memory"
  | "testimony";

export type Place = {
  id: string;
  title: string;
  category: PlaceCategory;
  latitude: number;
  longitude: number;
  wikipediaSummary: string;
  description: string;
  imageUrl: string;
  audioUrl: string;
  recorderName: string;
  weight: number;
};

export type PlaceRelation = {
  id: string;
  fromPlaceId: string;
  toPlaceId: string;
  relationType: "waterway" | "festival" | "memory" | "trade" | "landscape";
  description: string;
};
