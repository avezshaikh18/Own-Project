import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function MapView() {
  return (
    <MapContainer
      center={[28.6139, 77.2090]}
      zoom={13}
      style={{ height: "300px", borderRadius: "15px" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[28.6139, 77.2090]}>
        <Popup>Driver Location</Popup>
      </Marker>
    </MapContainer>
  );
}
