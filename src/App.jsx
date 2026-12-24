import { useState, useEffect, useRef } from "react";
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

// DEMO DATA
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

// ONBOARDING CONTENT
const tutorialSteps = [
  {
    icon: "🌿",
    title: "Welcome to Beyond the Canopy",
    description:
      "Your wildlife intelligence platform. Explore how technology can support wildlife monitoring and community safety.",
  },
  {
    icon: "📊",
    title: "Your Dashboard",
    description:
      "Get an overview of connected cameras, identified species, wildlife alerts and forest activity.",
  },
  {
    icon: "📷",
    title: "Live Cameras",
    description:
      "Explore camera monitoring locations and view camera feed demonstrations.",
  },
  {
    icon: "🚨",
    title: "Wildlife Alerts",
    description:
      "Discover wildlife detection notifications, risk information and important activity updates.",
  },
  {
    icon: "🌍",
    title: "Wildlife Activity Map",
    description:
      "Explore monitored forest locations and understand where wildlife activity is reported.",
  },
  {
    icon: "🐾",
    title: "Species Library and Community",
    description:
      "Explore wildlife information and see how location-based community warnings can improve awareness.",
  },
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

              <Marker position={[11.4102, 76.695]}>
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

      <div className="lower-grid">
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

      <footer className="dashboard-footer">
        <span>Beyond the Canopy © 2026</span>
        <span>Wildlife Monitoring Prototype · Demo Data</span>
      </footer>
    </section>
  );
}

// DEMO POPUP STYLE
const overlayStyle = {
  position: "fixed",
  inset: 0,
  zIndex: 9999,
  background: "rgba(0, 0, 0, 0.82)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  overflowY: "auto",
};

const modalStyle = {
  background: "#14231a",
  color: "#f1f5f1",
  width: "100%",
  maxWidth: "560px",
  maxHeight: "calc(100vh - 40px)",
  overflowY: "auto",
  boxSizing: "border-box",
  padding: "30px",
  borderRadius: "18px",
  border: "1px solid #365440",
  boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
};

const primaryButtonStyle = {
  background: "#79bd75",
  color: "#102014",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginTop: "18px",
};

const secondaryButtonStyle = {
  background: "transparent",
  color: "#c5d5c7",
  border: "1px solid #55715a",
  padding: "11px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "18px",
  marginRight: "10px",
};

const footageOverlayStyle = {
  position: "fixed",
  inset: 0,
  zIndex: 10000,
  width: "100vw",
  height: "100vh",
  background: "#000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  overflow: "hidden",
};

const footageModalStyle = {
  width: "100vw",
  height: "100vh",
  maxWidth: "none",
  padding: 0,
  margin: 0,
  border: "none",
  borderRadius: 0,
  background: "#000",
  boxShadow: "none",
  overflow: "hidden",
};

// MAIN APP
function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [locationStatus, setLocationStatus] = useState("Not requested");
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialIndex, setTutorialIndex] = useState(0);

  // Show the brand splash first, then the location/mobile prompt.
  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
      setShowOnboarding(true);
    }, 2000);
    return () => clearTimeout(splashTimer);
  }, []);

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("Location is not available in this browser");
      return;
    }

    setLocationStatus("Waiting for permission...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationStatus("Location permission granted");
      },
      (error) => {
        setLocationStatus(
          error.code === error.PERMISSION_DENIED
            ? "Location permission denied"
            : "Unable to get location right now"
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  function continueToTutorial() {
    setShowOnboarding(false);
    setShowTutorial(true);
  }

  const [showTigerDemo, setShowTigerDemo] = useState(false);
  const [demoStage, setDemoStage] = useState("alert");
  const [soundNeedsTap, setSoundNeedsTap] = useState(false);
  const [tigerImage, setTigerImage] = useState("");
  const alarmRef = useRef(null);
  const tigerVideoRef = useRef(null);

  // Start audio playback directly inside the tutorial click gesture.
  // Keep it silent for the 3-second delay, then raise the volume at alert time.
  function primeAlarm() {
    const audio = alarmRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 1;
    audio.muted = true;
    const attempt = audio.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => setSoundNeedsTap(true));
    }
  }

  function playAlarm() {
    const audio = alarmRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.volume = 1;
    audio.muted = false;
    Promise.resolve(audio.play())
      .then(() => setSoundNeedsTap(false))
      .catch(() => setSoundNeedsTap(true));
  }

  // Capture the final visible video frame automatically for the demo examination.
  function captureTigerFrame() {
    const video = tigerVideoRef.current;
    if (video) {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        const context = canvas.getContext("2d");
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        setTigerImage(canvas.toDataURL("image/jpeg", 0.88));
      } catch (error) {
        console.error("Could not capture the demo tiger frame:", error);
      }
    }
    setDemoStage("scanning");
  }

  function stopAlarm() {
    const audio = alarmRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 1;
    }
    setSoundNeedsTap(false);
  }

  function openTigerAlert() {
    setDemoStage("alert");
    setShowTigerDemo(true);
    playAlarm();
  }

  // AUTOMATIC TIGER ALERT AFTER TUTORIAL
  useEffect(() => {
    if (showSplash || showOnboarding || showTutorial) return;

    const timer = setTimeout(() => {
      setShowTigerDemo(true);
      setDemoStage("alert");
      playAlarm();
    }, 3000);

    return () => clearTimeout(timer);
  }, [showSplash, showOnboarding, showTutorial]);

  // A short visual analysis phase makes the prototype feel like it is examining the image.
  useEffect(() => {
    if (demoStage !== "scanning") return;
    const scanTimer = setTimeout(() => setDemoStage("analysis"), 2600);
    return () => clearTimeout(scanTimer);
  }, [demoStage]);

  // Automatically close the demo after the community warning is shown.
  useEffect(() => {
    if (!showTigerDemo || demoStage !== "community") return;

    const communityTimer = setTimeout(() => {
      stopAlarm();
      setShowTigerDemo(false);
      setActivePage("Dashboard");
    }, 6000);

    return () => clearTimeout(communityTimer);
  }, [demoStage, showTigerDemo]);

  function finishTutorial() {
    // This click is the user's gesture, so prime audio before the 3-second delay.
    primeAlarm();
    setShowTutorial(false);
    setActivePage("Dashboard");
  }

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
      <style>{`@keyframes canopyScan { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
      <audio
        ref={alarmRef}
        src="/tiger-alarm.mp3"
        preload="auto"
        loop
      />
      {/* BRAND SPLASH SCREEN */}
      {showSplash && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 20000,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            background: "radial-gradient(circle at center, #1c3826 0%, #07110b 72%)",
            color: "#f1f7ef",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "104px",
              height: "104px",
              display: "grid",
              placeItems: "center",
              borderRadius: "30px",
              border: "1px solid #79bd75",
              background: "rgba(121,189,117,0.12)",
              boxShadow: "0 0 55px rgba(121,189,117,0.2)",
              fontSize: "58px",
            }}
          >
            🌿
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(28px, 5vw, 42px)", letterSpacing: "1px" }}>
            BEYOND THE CANOPY
          </h1>
          <p style={{ margin: 0, color: "#a9c5aa", letterSpacing: "3px", fontSize: "11px" }}>
            WILDLIFE INTELLIGENCE PLATFORM
          </p>
        </div>
      )}

      {/* LOCATION AND MOBILE PROMPT BEFORE THE TUTORIAL */}
      {showOnboarding && (
        <div style={{ ...overlayStyle, zIndex: 19000, background: "rgba(3, 10, 6, 0.96)" }}>
          <div style={{ ...modalStyle, maxWidth: "480px", textAlign: "center" }}>
            <div style={{ fontSize: "42px", marginBottom: "8px" }}>🌍</div>
            <p style={{ color: "#8fca8a", fontSize: "12px", letterSpacing: "2px", fontWeight: "bold" }}>
              BEYOND THE CANOPY
            </p>
            <h2 style={{ fontSize: "25px", margin: "12px 0" }}>Let’s get you started</h2>
            <p style={{ color: "#c1cec3", lineHeight: "1.6", fontSize: "14px" }}>
              Allow location access to support nearby wildlife alerts. You can continue even if you choose not to share your location.
            </p>
            <button style={primaryButtonStyle} onClick={requestLocation}>
              Allow Location Access
            </button>
            <p style={{ color: "#9eafa0", fontSize: "12px", margin: "10px 0 20px" }}>
              {locationStatus}
            </p>
            <div style={{ borderTop: "1px solid #365440", paddingTop: "18px", marginTop: "8px" }}>
              <label style={{ display: "block", color: "#dce8dc", fontWeight: "bold", marginBottom: "10px" }}>
                Enter your mobile number
              </label>
              <div
                aria-label="Mobile number placeholder"
                style={{
                  padding: "14px",
                  borderRadius: "8px",
                  border: "1px solid #55715a",
                  background: "#0d1911",
                  color: "#a9b9aa",
                  letterSpacing: "6px",
                  fontSize: "18px",
                }}
              >
                XXXXX
              </div>
              <p style={{ color: "#8fa18f", fontSize: "11px", marginTop: "8px" }}>
                Demo placeholder only — no number is collected or verified.
              </p>
            </div>
            <button style={{ ...primaryButtonStyle, width: "100%", marginTop: "22px" }} onClick={continueToTutorial}>
              Continue to Tutorial →
            </button>
          </div>
        </div>
      )}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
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

            <button
              className="notification-button"
              onClick={openTigerAlert}
              title="Open demo tiger alert"
            >
              ♧
            </button>
          </div>
        </header>

        {renderPage()}
      </main>

      {/* FIRST-TIME INTERACTIVE TUTORIAL */}
      {showTutorial && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <div style={{ fontSize: "38px", marginBottom: "12px" }}>
              {tutorialSteps[tutorialIndex].icon}
            </div>

            <p
              style={{
                color: "#8fca8a",
                fontSize: "12px",
                letterSpacing: "2px",
                fontWeight: "bold",
              }}
            >
              BEYOND THE CANOPY · GETTING STARTED
            </p>

            <h2 style={{ fontSize: "25px", margin: "15px 0" }}>
              {tutorialSteps[tutorialIndex].title}
            </h2>

            <p
              style={{
                color: "#c1cec3",
                lineHeight: "1.7",
                fontSize: "15px",
              }}
            >
              {tutorialSteps[tutorialIndex].description}
            </p>

            <div
              style={{
                display: "flex",
                gap: "7px",
                marginTop: "25px",
              }}
            >
              {tutorialSteps.map((step, index) => (
                <div
                  key={step.title}
                  style={{
                    height: "5px",
                    flex: 1,
                    borderRadius: "5px",
                    background:
                      index <= tutorialIndex ? "#82c77b" : "#344438",
                  }}
                />
              ))}
            </div>

            <div
              style={{
                color: "#9eafa0",
                fontSize: "12px",
                marginTop: "12px",
              }}
            >
              Step {tutorialIndex + 1} of {tutorialSteps.length}
            </div>

            <div>
              {tutorialIndex > 0 && (
                <button
                  style={secondaryButtonStyle}
                  onClick={() =>
                    setTutorialIndex((current) => current - 1)
                  }
                >
                  Back
                </button>
              )}

              <button
                style={primaryButtonStyle}
                onClick={() => {
                  if (tutorialIndex < tutorialSteps.length - 1) {
                    setTutorialIndex((current) => current + 1);
                  } else {
                    finishTutorial();
                  }
                }}
              >
                {tutorialIndex === tutorialSteps.length - 1
                  ? "Explore Dashboard →"
                  : "Next →"}
              </button>
            </div>

            <button
              onClick={finishTutorial}
              style={{
                display: "block",
                background: "none",
                border: "none",
                color: "#a4b5a6",
                marginTop: "18px",
                cursor: "pointer",
              }}
            >
              Skip tutorial
            </button>
          </div>
        </div>
      )}

      {/* AUTOMATIC TIGER ALERT + DEMO STORY */}
      {showTigerDemo && (
        <div style={demoStage === "footage" ? footageOverlayStyle : overlayStyle}>
          <div style={demoStage === "footage" ? footageModalStyle : modalStyle}>
            {demoStage === "alert" && (
              <>
                <div style={{ fontSize: "42px" }}>🚨</div>

                <p
                  style={{
                    color: "#ffb26b",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                  }}
                >
                  SIMULATED WILDLIFE ALERT
                </p>

                <h2 style={{ fontSize: "27px" }}>
                  🐅 Tiger Detected!
                </h2>

                <p style={{ color: "#c5d2c6", lineHeight: "1.7" }}>
                  A Bengal tiger detection event has been prepared for
                  this demonstration.
                </p>

                <div
                  style={{
                    background: "#203327",
                    padding: "16px",
                    borderRadius: "10px",
                    marginTop: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  <div>📍 Location: Vandalur Forest Area</div>
                  <div>⚠️ Demo risk level: High</div>
                  <div>📷 Source: Demo Camera 01</div>
                  <div>🕒 Event: Simulated detection</div>
                </div>

                <button
                  style={secondaryButtonStyle}
                  onClick={playAlarm}
                >
                  🔊 {soundNeedsTap ? "Enable Alert Siren" : "Test / Enable Siren"}
                </button>

                <button
                  style={primaryButtonStyle}
                  onClick={() => {
                    stopAlarm();
                    setDemoStage("footage");
                  }}
                >
                  View Tiger Footage →
                </button>
              </>
            )}

            
{demoStage === "footage" && (
              <div
                style={{
                  position: "fixed",
                  inset: 0,
                  width: "100vw",
                  height: "100vh",
                  background: "#000",
                  overflow: "hidden",
                  zIndex: 10001,
                }}
              >
                <video
                  ref={tigerVideoRef}
                  autoPlay
                  muted
                  playsInline
                  controls={false}
                  disablePictureInPicture
                  disableRemotePlayback
                  onEnded={captureTigerFrame}
                  onError={captureTigerFrame}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                    background: "#000",
                    border: 0,
                    outline: 0,
                  }}
                >
                  <source src="/Tiger-Demo-converted.Mp4" type="video/mp4" />
                </video>
                <div
                  style={{
                    position: "absolute",
                    top: "22px",
                    left: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    color: "#fff",
                    background: "rgba(0,0,0,0.48)",
                    padding: "9px 13px",
                    borderRadius: "5px",
                    fontSize: "12px",
                    letterSpacing: "1.5px",
                    pointerEvents: "none",
                  }}
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff3b30", boxShadow: "0 0 10px #ff3b30" }} />
                  LIVE CAMERA · CAM 01
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "22px",
                    right: "24px",
                    color: "rgba(255,255,255,0.8)",
                    background: "rgba(0,0,0,0.42)",
                    padding: "8px 11px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    letterSpacing: "1px",
                    pointerEvents: "none",
                  }}
                >
                  VANDALUR FOREST · DEMO FEED
                </div>
              </div>
            )}

            {demoStage === "scanning" && (
              <div style={{ textAlign: "center", padding: "24px 8px" }}>
                <div style={{ fontSize: "42px" }}>🔍</div>
                <p style={{ color: "#8fca8a", fontWeight: "bold", letterSpacing: "1px" }}>
                  IMAGE EXAMINATION IN PROGRESS
                </p>
                <h2>Examining Tiger Screenshot...</h2>
                {tigerImage && (
                  <img
                    src={tigerImage}
                    alt="Captured tiger frame from demo camera"
                    style={{ width: "100%", maxHeight: "220px", objectFit: "contain", borderRadius: "10px", marginTop: "12px", background: "#000" }}
                  />
                )}
                <p style={{ color: "#c5d2c6", lineHeight: "1.7" }}>
                  Reviewing the captured frame, visible coat patterns, body posture and image details.
                </p>
                <div style={{ height: "6px", background: "#344438", borderRadius: "8px", overflow: "hidden", marginTop: "22px" }}>
                  <div style={{ height: "100%", width: "100%", background: "#82c77b", transformOrigin: "left", animation: "canopyScan 2.6s linear" }} />
                </div>
                <small style={{ color: "#9eafa0", display: "block", marginTop: "12px" }}>
                  Demo analysis simulation — no AI model is connected yet.
                </small>
              </div>
            )}

            {demoStage === "analysis" && (
              <>
                <div style={{ fontSize: "38px" }}>🔬</div>
                <p style={{ color: "#8fca8a", fontWeight: "bold", letterSpacing: "1px" }}>
                  SIMULATED VISUAL ANALYSIS REPORT
                </p>
                <h2>Tiger Observation Report</h2>
                {tigerImage && (
                  <img src={tigerImage} alt="Captured tiger observation" style={{ width: "100%", maxHeight: "190px", objectFit: "contain", borderRadius: "10px", margin: "10px 0", background: "#000" }} />
                )}
                <p style={{ color: "#c5d2c6", lineHeight: "1.7" }}>
                  This is a preconfigured example report for the prototype.
                  The uploaded image is not being analysed by an AI model.
                </p>

                {[
                  ["🐅", "Species", "Bengal tiger — demo label; not independently verified"],
                  ["⚧", "Sex", "Inconclusive from this sample; reliable identification may require clearer visual evidence"],
                  ["🩹", "Visible injuries", "No obvious external wound is specified in this demo report; hidden injuries cannot be ruled out"],
                  ["🟠", "Coat and stripes", "Orange coat with dark stripe pattern — illustrative observation"],
                  ["🐾", "Body and behaviour", "Body posture and movement should be assessed from multiple clear frames"],
                  ["💚", "Health / stress", "Cannot diagnose internal health or biological stress from a single screenshot"],
                ].map(([icon, title, detail]) => (
                  <div
                    key={title}
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                      padding: "11px",
                      marginTop: "8px",
                      background: "#203327",
                      borderRadius: "8px",
                    }}
                  >
                    <span style={{ fontSize: "22px" }}>{icon}</span>
                    <div>
                      <strong>{title}</strong>
                      <div style={{ color: "#b8c7ba", fontSize: "13px" }}>
                        {detail}
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  style={primaryButtonStyle}
                  onClick={() => setDemoStage("community")}
                >
                  View Community Warning →
                </button>
              </>
            )}

            {demoStage === "community" && (
              <>
                <div style={{ fontSize: "42px" }}>📢</div>

                <p
                  style={{
                    color: "#ffbd74",
                    fontWeight: "bold",
                    letterSpacing: "1px",
                  }}
                >
                  COMMUNITY SAFETY DEMONSTRATION
                </p>

                <h2>Wildlife Alert Near Your Area</h2>

                <div
                  style={{
                    background: "#293b2c",
                    border: "1px solid #718a50",
                    padding: "18px",
                    borderRadius: "12px",
                    marginTop: "15px",
                    lineHeight: "1.8",
                  }}
                >
                  <h3>🐅 Tiger Activity Reported</h3>

                  <p>
                    A simulated tiger detection event has been reported
                    near Vandalur Forest Area.
                  </p>

                  <p>📍 Location: Vandalur Forest Area</p>

                  <p>⚠️ Please remain alert and follow local forest
                    department guidance.
                  </p>
                </div>

                <p
                  style={{
                    color: "#aabaaa",
                    fontSize: "12px",
                    marginTop: "15px",
                  }}
                >
                  This is a simulated community notification. It is not
                  a real wildlife warning.
                </p>

                <button
                  style={primaryButtonStyle}
                  onClick={() => {
                    stopAlarm();
                    setShowTigerDemo(false);
                    setActivePage("Dashboard");
                  }}
                >
                  Return to Dashboard ✓
                </button>
              </>
            )}

            {demoStage !== "footage" && (
              <div
                style={{
                  marginTop: "20px",
                  borderTop: "1px solid #344b38",
                  paddingTop: "12px",
                  color: "#91a392",
                  fontSize: "11px",
                }}
              >
                BEYOND THE CANOPY · INTERACTIVE PROTOTYPE
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
