
import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";

import Alerts from "./pages/Alerts";
import MapView from "./pages/MapView";
import LiveCameras from "./pages/LiveCameras";
import SpeciesLibrary from "./pages/SpeciesLibrary";
import Community from "./pages/Community";
import Settings from "./pages/Settings";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

const alerts = [
  {
    animal: "Tiger Detected",
    location: "Vandalur Forest Area",
    time: "Demo detection",
    level: "High",
  },
  {
    animal: "Elephant Detected",
    location: "Ooty Forest Area",
    time: "Demo detection",
    level: "Moderate",
  },
  {
    animal: "Unknown Species",
    location: "Nilgiri Forest Area",
    time: "Demo detection",
    level: "Under Review",
  },
];

const species = [
  { name: "Tiger", count: 8, emoji: "🐅" },
  { name: "Elephant", count: 6, emoji: "🐘" },
  { name: "Leopard", count: 4, emoji: "🐆" },
  { name: "Other Species", count: 6, emoji: "🦌" },
];

function StatCard({ icon, title, value, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <small>{subtitle}</small>
      </div>
    </div>
  );
}

function PanelHeading({ title, subtitle }) {
  return (
    <div className="panel-heading">
      <div>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

function Dashboard({ setActivePage }) {
  return (
    <section className="dashboard-content">

      {/* STATISTICS */}
      <div className="stats-grid">
        <StatCard
          icon="📷"
          title="Connected Cameras"
          value="24"
          subtitle="Demo camera count"
        />

        <StatCard
          icon="🐾"
          title="Species Identified"
          value="12"
          subtitle="Demo species count"
        />

        <StatCard
          icon="🚨"
          title="Active Alerts"
          value="03"
          subtitle="Demo alert count"
        />

        <StatCard
          icon="🌳"
          title="Forest Health"
          value="98.7%"
          subtitle="Illustrative demo score"
        />
      </div>

      {/* MAP AND ALERTS */}
      <div className="main-grid">

        <section className="panel map-panel">
          <PanelHeading
            title="Wildlife Activity Map"
            subtitle="Explore camera locations and wildlife activity"
          />

          <div className="map-area">
            <MapContainer
              center={[11.5, 78.5]}
              zoom={7}
              scrollWheelZoom={true}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={[12.9165, 80.1961]}>
                <Popup>
                  <strong>Vandalur</strong>
                  <br />
                  Demo camera location
                </Popup>
              </Marker>

              <Marker position={[11.4102, 76.6950]}>
                <Popup>
                  <strong>Ooty</strong>
                  <br />
                  Demo camera location
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          <div className="map-legend">
            <span>📷 Camera location</span>
            <span>📍 Demo locations</span>
          </div>

          <small className="demo-note">
            Map: OpenStreetMap | Markers: Demo data, not live detections
          </small>
        </section>

        {/* RECENT ALERTS */}
        <section className="panel alerts-panel">
          <PanelHeading
            title="Recent Alerts"
            subtitle="Wildlife activity notifications"
          />

          <div className="alerts-list">
            {alerts.map((alert, index) => (
              <div className="alert-item" key={index}>
                <div className="alert-icon">🐾</div>

                <div className="alert-details">
                  <strong>{alert.animal}</strong>
                  <p>📍 {alert.location}</p>
                  <small>{alert.time}</small>
                </div>

                <span
                  className={`risk-badge ${alert.level
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {alert.level}
                </span>
              </div>
            ))}
          </div>

          <button
            className="view-all-button"
            onClick={() => setActivePage("Alerts")}
          >
            View All Alerts →
          </button>
        </section>
      </div>

      {/* LOWER GRID */}
      <div className="lower-grid">

        {/* SPECIES OVERVIEW */}
        <section className="panel species-panel">
          <PanelHeading
            title="Species Overview"
            subtitle="Illustrative species distribution"
          />

          <div className="species-list">
            {species.map((item) => (
              <div className="species-item" key={item.name}>
                <span className="species-emoji">{item.emoji}</span>
                <span className="species-name">{item.name}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>

          <small className="demo-note">
            All species counts shown are sample data.
          </small>
        </section>

        {/* LIVE CAMERA FEED */}
        <section className="panel camera-panel">
          <PanelHeading
            title="Live Camera Feed"
            subtitle="Camera monitoring preview"
          />

          <div className="camera-preview">
            <div className="camera-overlay">
              <span className="camera-live-dot"></span>
              DEMO PREVIEW
            </div>

            <div className="camera-placeholder">
              <span>📷</span>
              <h3>Camera Feed</h3>
              <p>Actual camera connection pending</p>
            </div>
          </div>

          <div className="camera-footer">
            <span>Camera 01</span>
            <span className="offline-label">Not Connected</span>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="panel quick-actions-panel">
          <PanelHeading
            title="Quick Actions"
            subtitle="Access important features"
          />

          <button
            className="quick-action"
            onClick={() => setActivePage("Map View")}
          >
            <span>🌍</span>
            Open Wildlife Map
            <span>→</span>
          </button>

          <button
            className="quick-action"
            onClick={() => setActivePage("Alerts")}
          >
            <span>🚨</span>
            View Community Alerts
            <span>→</span>
          </button>

          <button
            className="quick-action"
            onClick={() => setActivePage("Species Library")}
          >
            <span>🐾</span>
            Explore Species
            <span>→</span>
          </button>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="dashboard-footer">
        <span>Beyond the Canopy © 2026</span>
        <span>Wildlife Monitoring Prototype · Demo Data</span>
      </footer>

    </section>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  function renderPage() {
    switch (activePage) {
      case "Live Cameras":
        return <LiveCameras />;

      case "Alerts":
        return <Alerts />;

      case "Map View":
        return <MapView />;

      case "Species Library":
        return <SpeciesLibrary />;

      case "Community":
        return <Community />;

      case "Settings":
        return <Settings />;

      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  }

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">
              BEYOND THE CANOPY / OVERVIEW
            </p>

            <h1>{activePage}</h1>

            <p className="page-subtitle">
              Wildlife intelligence and forest monitoring dashboard
            </p>
          </div>

          <div className="topbar-right">
            <span className="demo-badge">DEMO MODE</span>
            <button className="notification-button">♧</button>
          </div>
        </header>

        {/* SELECTED PAGE */}
        {renderPage()}

      </main>
    </div>
  );
}

export default App;
