import { useEffect } from "react";
import { CircleMarker, MapContainer, Polyline, Popup, TileLayer, useMap } from "react-leaflet";
import { LatLngBounds } from "leaflet";

function FitRoute({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions?.length > 1) map.fitBounds(new LatLngBounds(positions), { padding: [28, 28], maxZoom: 15 });
  }, [map, positions]);
  return null;
}

export default function MapView({ selectedRoute = "safest", className = "", routeCoordinates, originLabel = "Start", destinationLabel = "Destination" }) {
  const hasRoute = Array.isArray(routeCoordinates) && routeCoordinates.length > 1;
  const positions = hasRoute ? routeCoordinates : [];
  const center = hasRoute ? positions[Math.floor(positions.length / 2)] : [13.0, 74.8];
  return (
    <div className={`map-view ${className}`.trim()} aria-label={hasRoute ? "Real road route map" : "Map waiting for a route search"}>
      <MapContainer center={center} zoom={hasRoute ? 13 : 6} zoomControl={false} scrollWheelZoom={false} dragging className="map-view__canvas">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {hasRoute && <><FitRoute positions={positions} />        <Polyline positions={positions} pathOptions={{ color: "#f97316", weight: 5, opacity: 0.96 }} />
        <CircleMarker center={positions[0]} radius={8} pathOptions={{ color: "#0b132b", weight: 3, fillColor: "#fbbf24", fillOpacity: 1 }}><Popup>{originLabel}</Popup></CircleMarker>
        <CircleMarker center={positions[positions.length - 1]} radius={8} pathOptions={{ color: "#0b132b", weight: 3, fillColor: "#f97316", fillOpacity: 1 }}><Popup>{destinationLabel}</Popup></CircleMarker></>}
      </MapContainer>
      <div className="map-view__sample-label"><span aria-hidden="true" /> {hasRoute ? "OpenStreetMap road route · estimate" : "Search a route to display its real map"}</div>
    </div>
  );
}
