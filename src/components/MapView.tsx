"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, {
  type ExpressionSpecification,
  type GeoJSONSource,
  type MapLayerMouseEvent,
  type Map as MapLibreMap,
} from "maplibre-gl";
import { motion } from "framer-motion";
import { heatmapLayer, HEATMAP_SOURCE_ID } from "@/components/HeatmapLayer";
import {
  createRelationGeoJson,
  relationLayer,
  relationSource,
  RELATION_SOURCE_ID,
} from "@/components/RelationLayer";
import { PlaceCard } from "@/components/PlaceCard";
import { placeRelations, places } from "@/lib/sampleData";

const PLACE_SOURCE_ID = "archive-places";
const PLACE_LAYER_ID = "archive-place-pins";
const INITIAL_SELECTED_PLACE_ID = places[0]?.id ?? null;
const MARKER_CLASS_NAME = "archive-place-marker";

const createCircleRadiusExpression = (selectedPlaceId: string | null): ExpressionSpecification => [
  "interpolate",
  ["linear"],
  ["zoom"],
  10,
  ["case", ["==", ["get", "id"], selectedPlaceId ?? ""], 8, 5],
  15,
  ["case", ["==", ["get", "id"], selectedPlaceId ?? ""], 12, 8],
];

const placeFeatureCollection: GeoJSON.FeatureCollection<GeoJSON.Point> = {
  type: "FeatureCollection",
  features: places.map((place) => ({
    type: "Feature",
    properties: {
      id: place.id,
      title: place.title,
      category: place.category,
      weight: place.weight,
    },
    geometry: {
      type: "Point",
      coordinates: [place.longitude, place.latitude],
    },
  })),
};

const mapStyle = {
  version: 8,
  sources: {
    "gsi-pale": {
      type: "raster",
      tiles: ["https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "地図: 国土地理院 淡色地図",
    },
  },
  layers: [
    {
      id: "background",
      type: "background",
      paint: {
        "background-color": "#182027",
      },
    },
    {
      id: "gsi-pale-base",
      type: "raster",
      source: "gsi-pale",
      paint: {
        "raster-opacity": 0.82,
        "raster-saturation": -0.92,
        "raster-brightness-min": 0.02,
        "raster-brightness-max": 0.64,
        "raster-contrast": 0.28,
      },
    },
  ],
} satisfies maplibregl.StyleSpecification;

const categoryColor: Record<string, string> = {
  history: "#ffd166",
  nature: "#7bf1a8",
  culture: "#8ec5ff",
  memory: "#caa8ff",
  testimony: "#ff8fab",
};

export function MapView() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Array<maplibregl.Marker>>([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(INITIAL_SELECTED_PLACE_ID);
  const [isReady, setIsReady] = useState(false);

  const selectedPlace = useMemo(
    () => places.find((place) => place.id === selectedPlaceId) ?? null,
    [selectedPlaceId],
  );

  const selectedRelations = useMemo(
    () =>
      selectedPlaceId
        ? placeRelations.filter(
            (relation) =>
              relation.fromPlaceId === selectedPlaceId || relation.toPlaceId === selectedPlaceId,
          )
        : [],
    [selectedPlaceId],
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: mapStyle,
      center: [135.775, 35.025],
      zoom: 12.15,
      minZoom: 10,
      maxZoom: 16,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      "bottom-left",
    );
    map.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: false,
        showCompass: false,
      }),
      "top-left",
    );

    markersRef.current = places.map((place) => {
      const markerElement = document.createElement("button");
      markerElement.type = "button";
      markerElement.className = MARKER_CLASS_NAME;
      markerElement.setAttribute("aria-label", `${place.title}を表示`);
      markerElement.dataset.placeId = place.id;
      markerElement.style.setProperty("--marker-color", categoryColor[place.category]);
      markerElement.addEventListener("click", () => setSelectedPlaceId(place.id));

      return new maplibregl.Marker({
        element: markerElement,
        anchor: "center",
      })
        .setLngLat([place.longitude, place.latitude])
        .addTo(map);
    });

    map.on("load", () => {
      map.addSource(HEATMAP_SOURCE_ID, {
        type: "geojson",
        data: placeFeatureCollection,
      });
      map.addLayer(heatmapLayer);

      map.addSource(
        RELATION_SOURCE_ID,
        relationSource(createRelationGeoJson(INITIAL_SELECTED_PLACE_ID, places, placeRelations)),
      );
      map.addLayer(relationLayer);

      map.addSource(PLACE_SOURCE_ID, {
        type: "geojson",
        data: placeFeatureCollection,
      });
      map.addLayer({
        id: PLACE_LAYER_ID,
        type: "circle",
        source: PLACE_SOURCE_ID,
        paint: {
          "circle-radius": createCircleRadiusExpression(INITIAL_SELECTED_PLACE_ID),
          "circle-color": [
            "match",
            ["get", "category"],
            "history",
            "#ffd166",
            "nature",
            "#7bf1a8",
            "culture",
            "#8ec5ff",
            "memory",
            "#caa8ff",
            "testimony",
            "#ff8fab",
            "#f8fafc",
          ],
          "circle-stroke-color": "#f8fafc",
          "circle-stroke-width": [
            "case",
            ["==", ["get", "id"], INITIAL_SELECTED_PLACE_ID ?? ""],
            2.2,
            1.2,
          ],
          "circle-stroke-opacity": 0,
          "circle-opacity": 0,
          "circle-blur": 0.08,
        },
      });

      map.on("mouseenter", PLACE_LAYER_ID, () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", PLACE_LAYER_ID, () => {
        map.getCanvas().style.cursor = "";
      });
      map.on("click", PLACE_LAYER_ID, (event: MapLayerMouseEvent) => {
        const placeId = event.features?.[0]?.properties?.id as string | undefined;
        if (placeId) {
          setSelectedPlaceId(placeId);
        }
      });

      setIsReady(true);
    });

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isReady) {
      return;
    }

    const relationGeoJson = createRelationGeoJson(selectedPlaceId, places, placeRelations);
    const source = map.getSource(RELATION_SOURCE_ID) as GeoJSONSource | undefined;
    source?.setData(relationGeoJson);

    if (map.getLayer(PLACE_LAYER_ID)) {
      map.setPaintProperty(
        PLACE_LAYER_ID,
        "circle-radius",
        createCircleRadiusExpression(selectedPlaceId),
      );
      map.setPaintProperty(PLACE_LAYER_ID, "circle-stroke-width", [
        "case",
        ["==", ["get", "id"], selectedPlaceId ?? ""],
        2.2,
        1.2,
      ]);
    }

    const nextPlace = places.find((place) => place.id === selectedPlaceId);
    markersRef.current.forEach((marker) => {
      const element = marker.getElement();
      element.classList.toggle("is-selected", element.dataset.placeId === selectedPlaceId);
    });

    if (nextPlace) {
      map.easeTo({
        center: [nextPlace.longitude, nextPlace.latitude],
        zoom: Math.max(map.getZoom(), 12.8),
        duration: 900,
        essential: true,
      });
    }
  }, [isReady, selectedPlaceId]);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#080d11] text-slate-100">
      <div ref={mapContainerRef} className="map-shell absolute inset-0 h-full w-full bg-[#101820]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_35%,rgba(122,241,168,0.06),transparent_28%),linear-gradient(90deg,rgba(8,13,17,0.12),transparent_34%,rgba(8,13,17,0.12))]" />

      <motion.header
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none fixed left-4 right-4 top-4 z-10 md:left-6 md:right-auto md:w-[430px]"
      >
        <div className="space-y-2 rounded-lg border border-white/10 bg-[#0d1318]/72 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          <p className="text-xs text-emerald-100/70">みんなで地域資料館 v0.1</p>
          <h1 className="text-lg font-semibold text-slate-50 md:text-xl">
            地域の記憶とつながりが、地図上に静かに浮かび上がる。
          </h1>
          <div className="flex flex-wrap gap-2 pt-1">
            {["歴史", "自然", "文化", "記憶", "証言"].map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/10 bg-white/[0.045] px-2.5 py-1 text-xs text-slate-200/72"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </motion.header>

      <PlaceCard
        place={selectedPlace}
        relations={selectedRelations}
        onClose={() => setSelectedPlaceId(null)}
      />
    </main>
  );
}
