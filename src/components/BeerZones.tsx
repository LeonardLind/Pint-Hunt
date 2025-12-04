import React, { useState } from "react";
import { GeoJSON } from "react-leaflet";
import { Bar } from "../types"; 
import melbourneSuburbs from "../data/melbourneSuburbs.json";
import * as turf from "@turf/turf";

interface BeerZonesProps {
  bars: Bar[];
}

export default function BeerZones({ bars }: BeerZonesProps) {
  const [showZones, setShowZones] = useState(true); // toggle state

  const getColor = (price: number) => {
    if (price === 0) return "transparent";
    if (price <= 8) return "rgba(0,128,0,0.4)";
    if (price <= 12) return "rgba(255,165,0,0.4)";
    return "rgba(255,0,0,0.4)";
  };

  const getStatsForFeature = (feature: GeoJSON.Feature) => {
    const geometry = feature.geometry;
    if (geometry.type !== "Polygon" && geometry.type !== "MultiPolygon") {
      return { barsInPolygon: [], avgPrice: 0 };
    }
    const polygon = turf.polygon(geometry.coordinates as any);

    const barsInPolygon = bars.filter((bar) => {
      const point = turf.point([bar.lng, bar.lat]);
      return turf.booleanPointInPolygon(point, polygon);
    });

    const avgPrice =
      barsInPolygon.length > 0
        ? barsInPolygon.reduce((sum, b) => sum + b.beerPrice, 0) /
          barsInPolygon.length
        : 0;

    return { barsInPolygon, avgPrice };
  };

  const style = (feature: any) => {
    const { avgPrice } = getStatsForFeature(feature);
    return {
      color: "#555",
      weight: 1,
      fillColor: getColor(avgPrice),
      fillOpacity: 0.5,
    };
  };

return (
  <div>
    {/* Conditionally render GeoJSON */}
    {showZones && (
      <GeoJSON
        data={melbourneSuburbs as any}
        style={style}
        onEachFeature={(feature, layer) => {
          const { barsInPolygon, avgPrice } = getStatsForFeature(feature);

          // Only bind popup if there are bars inside
          if (barsInPolygon.length > 0) {
            const suburbName = feature.properties?.name ?? "Unknown";
            layer.bindPopup(`
              <b>${suburbName}</b><br/>
              Bars: ${barsInPolygon.length}<br/>
              Avg Beer Price: $${avgPrice.toFixed(2)}
            `);
          } else {
            // Disable click for empty polygons
            layer.off("click");
          }
        }}
      />
    )}
  </div>
);
}