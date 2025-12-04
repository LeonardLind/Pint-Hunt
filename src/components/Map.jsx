import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import BarMarkers from "./BarMarkers";
import BeerZones from "./BeerZones";

const melbourneCenter = [-37.8136, 144.9631];

export default function Map({ bars, showZones }) {
  return (
    <MapContainer center={melbourneCenter} zoom={12} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <BarMarkers bars={bars} />
      {showZones && <BeerZones bars={bars} />}
    </MapContainer>
  );
}
