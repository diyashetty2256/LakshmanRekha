import {
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";

const routes = {
  safest: [
    [51.5152, -0.1266],
    [51.5142, -0.1212],
    [51.5128, -0.1185],
    [51.511, -0.1164],
    [51.5093, -0.121],
    [51.5082, -0.1258],
  ],
  balanced: [
    [51.5152, -0.1266],
    [51.5134, -0.124],
    [51.5114, -0.1224],
    [51.5097, -0.1218],
    [51.5082, -0.1258],
  ],
  fastest: [
    [51.5152, -0.1266],
    [51.5139, -0.1208],
    [51.5112, -0.1192],
    [51.5082, -0.1258],
  ],
};

const routeColors = {
  safest: "#2dd4bf",
  balanced: "#fbbf24",
  fastest: "#f87171",
};

export default function MapView({ selectedRoute = "safest", className = "" }) {
  const positions = routes[selectedRoute] || routes.safest;

  return (
    <div className={`map-view ${className}`.trim()} aria-label="Sample route map">
      <MapContainer
        center={[51.5115, -0.122]}
        zoom={15}
        zoomControl={false}
        scrollWheelZoom={false}
        dragging
        className="map-view__canvas"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline
          positions={positions}
          pathOptions={{ color: routeColors[selectedRoute] || routeColors.safest, weight: 5, opacity: 0.94 }}
        />
        <CircleMarker center={positions[0]} radius={8} pathOptions={{ color: "#0d0f12", weight: 3, fillColor: "#f4f4ed", fillOpacity: 1 }}>
          <Popup>Start · sample location</Popup>
        </CircleMarker>
        <CircleMarker center={positions[positions.length - 1]} radius={8} pathOptions={{ color: "#0d0f12", weight: 3, fillColor: "#2dd4bf", fillOpacity: 1 }}>
          <Popup>Destination · sample location</Popup>
        </CircleMarker>
        <CircleMarker center={[51.5127, -0.1194]} radius={7} pathOptions={{ color: "#0d0f12", weight: 3, fillColor: "#2dd4bf", fillOpacity: 1 }}>
          <Popup>Nearby help · sample police station</Popup>
        </CircleMarker>
        <CircleMarker center={[51.5098, -0.1192]} radius={7} pathOptions={{ color: "#0d0f12", weight: 3, fillColor: "#fbbf24", fillOpacity: 1 }}>
          <Popup>Well-lit street · sample point</Popup>
        </CircleMarker>
      </MapContainer>
      <div className="map-view__sample-label"><span aria-hidden="true" /> Sample map · Central London</div>
    </div>
  );
}
