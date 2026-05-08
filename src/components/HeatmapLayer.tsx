import type { HeatmapLayerSpecification } from "maplibre-gl";

export const HEATMAP_SOURCE_ID = "archive-heatmap";
export const HEATMAP_LAYER_ID = "archive-heatmap-layer";

export const heatmapLayer: HeatmapLayerSpecification = {
  id: HEATMAP_LAYER_ID,
  type: "heatmap",
  source: HEATMAP_SOURCE_ID,
  maxzoom: 15,
  paint: {
    "heatmap-weight": ["interpolate", ["linear"], ["get", "weight"], 0, 0, 1, 1],
    "heatmap-intensity": ["interpolate", ["linear"], ["zoom"], 10, 0.65, 14, 1.45],
    "heatmap-radius": ["interpolate", ["linear"], ["zoom"], 10, 24, 14, 46],
    "heatmap-opacity": ["interpolate", ["linear"], ["zoom"], 10, 0.58, 15, 0.22],
    "heatmap-color": [
      "interpolate",
      ["linear"],
      ["heatmap-density"],
      0,
      "rgba(21, 28, 37, 0)",
      0.24,
      "rgba(76, 201, 240, 0.18)",
      0.48,
      "rgba(123, 241, 168, 0.32)",
      0.72,
      "rgba(255, 214, 102, 0.42)",
      1,
      "rgba(255, 123, 84, 0.5)"
    ],
  },
};
