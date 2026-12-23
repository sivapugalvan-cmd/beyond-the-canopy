
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import "./MapView.css";
import cameraData from "../data/cameraData";
const cameraLocations = cameraData.map((camera) => ({
  ...camera,
  position: [camera.latitude, camera.longitude],
}));
function MapView() {
  return (
    <div className="map-view-page">

      <div className="map-view-heading">
        <div>
          <h2>Wildlife Activity Map</h2>
          <p>
            Explore monitored locations and wildlife camera positions.
          </p>
        </div>

        <span className="map-demo-label">
          DEMO LOCATIONS
        </span>
      </div>

      <div className="map-statistics">
        <div className="map-stat-card">
          <span>📷</span>
          <div>
            <strong>05</strong>
            <small>Camera Locations</small>
          </div>
        </div>

        <div className="map-stat-card">
          <span>🌍</span>
          <div>
            <strong>05</strong>
            <small>Monitored Areas (Demo)</small>
          </div>
        </div>
      </div>

      <div className="full-map-container">
        <MapContainer
          center={[18.5, 80.5]}
          zoom={5}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {cameraLocations.map((camera) => (
            <Marker
              key={camera.id}
              position={camera.position}
            >
              <Popup>
                <strong>{camera.name}</strong>
                <br />
                📷 {camera.status}
                <br />
                Location marker only.
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <p className="map-disclaimer">
        Map data © OpenStreetMap contributors. Camera markers are
        illustrative demo locations, not verified installed cameras.
      </p>

    </div>
  );
}

export default MapView;
