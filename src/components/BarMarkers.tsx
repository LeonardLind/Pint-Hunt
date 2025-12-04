import { useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import { Bar } from "../types";
import "leaflet.markercluster";

interface BarMarkersProps {
  bars: Bar[];
}

const getCircleMarkerIcon = (price: number) => {
  const color = price <= 8 ? "green" : price <= 12 ? "orange" : "red";

  return L.divIcon({
    className: "custom-circle-marker",
    html: `<div style="
      background-color: ${color};
      color: white;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 2px solid white;
      font-weight: bold;
      box-shadow: 0 0 6px rgba(255,255,255,0.6);
    ">${price}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -15],
  });
};

const getClusterIcon = (cluster: any, color: string) => {
  const count = cluster.getChildCount();
  const size = Math.min(50 + count * 2, 80);

  return L.divIcon({
    html: `<div style="
      background-color: ${color};
      color: white;
      border-radius: 50%;
      width: ${size}px;
      height: ${size}px;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 2px solid white;
      font-weight: bold;
      box-shadow: 0 0 10px rgba(255,255,255,0.5);
      font-size: ${Math.min(12 + count, 20)}px;
    ">${count}</div>`,
    className: "custom-cluster-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

export default function BarMarkers({ bars }: BarMarkersProps) {
  const map = useMap();

  useEffect(() => {
    const categories = [
      { color: "green", bars: bars.filter((b) => b.beerPrice <= 8) },
      { color: "orange", bars: bars.filter((b) => b.beerPrice > 8 && b.beerPrice <= 12) },
      { color: "red", bars: bars.filter((b) => b.beerPrice > 12) },
    ];

    const clusterGroups: L.MarkerClusterGroup[] = [];

    categories.forEach((cat) => {
      const markers = L.markerClusterGroup({
        iconCreateFunction: (cluster) => getClusterIcon(cluster, cat.color),
      });

      cat.bars.forEach((bar) => {
        const marker = L.marker([bar.lat, bar.lng], { icon: getCircleMarkerIcon(bar.beerPrice) })
          .bindPopup(`<strong>${bar.name}</strong><br/>Beer price: $${bar.beerPrice}`);
        markers.addLayer(marker);
      });

      markers.addTo(map);
      clusterGroups.push(markers);
    });

    return () => {
      clusterGroups.forEach((cg) => map.removeLayer(cg));
    };
  }, [bars, map]);

  return null;
}
