import type { GeoJSONSourceSpecification, LineLayerSpecification } from "maplibre-gl";
import type { Place, PlaceRelation } from "@/types/place";

export const RELATION_SOURCE_ID = "archive-relations";
export const RELATION_LAYER_ID = "archive-relation-lines";

export function createRelationGeoJson(
  selectedPlaceId: string | null,
  places: Place[],
  relations: PlaceRelation[],
): GeoJSON.FeatureCollection<GeoJSON.LineString> {
  if (!selectedPlaceId) {
    return {
      type: "FeatureCollection",
      features: [],
    };
  }

  const placeById = new Map(places.map((place) => [place.id, place]));
  const selectedRelations = relations.filter(
    (relation) =>
      relation.fromPlaceId === selectedPlaceId || relation.toPlaceId === selectedPlaceId,
  );

  return {
    type: "FeatureCollection",
    features: selectedRelations.flatMap((relation) => {
      const from = placeById.get(relation.fromPlaceId);
      const to = placeById.get(relation.toPlaceId);

      if (!from || !to) {
        return [];
      }

      return [
        {
          type: "Feature",
          properties: {
            id: relation.id,
            relationType: relation.relationType,
            description: relation.description,
          },
          geometry: {
            type: "LineString",
            coordinates: [
              [from.longitude, from.latitude],
              [to.longitude, to.latitude],
            ],
          },
        },
      ];
    }),
  };
}

export const relationSource = (
  data: GeoJSON.FeatureCollection<GeoJSON.LineString>,
): GeoJSONSourceSpecification => ({
  type: "geojson",
  data,
});

export const relationLayer: LineLayerSpecification = {
  id: RELATION_LAYER_ID,
  type: "line",
  source: RELATION_SOURCE_ID,
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "#92f5d5",
    "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2.8, 14, 5.6],
    "line-opacity": 0.72,
    "line-blur": 1.2,
  },
};
