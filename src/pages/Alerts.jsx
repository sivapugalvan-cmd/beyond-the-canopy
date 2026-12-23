
import { useState } from "react";
import "./Alerts.css";
import alertsData from "../data/alertsData";



function Alerts() {
  const [notifications, setNotifications] = useState(alertsData);
  const [soundEnabled, setSoundEnabled] = useState(false);

  function playNotificationSound() {
    if (!soundEnabled) return;

    const audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    gain.gain.value = 0.08;

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.25);
  }

  function toggleSound() {
    setSoundEnabled((previous) => !previous);
  }

  return (
    <div className="page-content">

      <div className="page-heading">
        <div>
          <h2>Wildlife Alerts</h2>
          <p>Monitor wildlife detections and community notifications.</p>
        </div>

        <button
          className="sound-button"
          onClick={toggleSound}
        >
          {soundEnabled ? "🔔 Sound On" : "🔕 Enable Sound"}
        </button>
      </div>

      <div className="alert-summary">
        <div className="alert-summary-card">
          <span>🚨</span>
          <div>
            <strong>{notifications.length}</strong>
            <small>Total Notifications</small>
          </div>
        </div>

        <div className="alert-summary-card">
          <span>🐾</span>
          <div>
            <strong>4</strong>
            <small>Species Examples</small>
          </div>
        </div>
      </div>

      <div className="notifications-list">
        <h3>Recent Notifications</h3>

        {notifications.map((alert) => (
          <div className="notification-card" key={alert.id}>
            <div className="notification-animal">
              {alert.icon}
            </div>

            <div className="notification-info">
              <h3>{alert.animal} Detected</h3>
              <p>{alert.description}</p>
              <small>📍 {alert.location}</small>
              <small>🕒 {alert.time}</small>
            </div>

            <span
              className={`risk-badge ${
                alert.risk.toLowerCase().replace(" ", "-")
              }`}
            >
              {alert.risk}
            </span>
          </div>
        ))}
      </div>

      <p className="demo-note">
        These are illustrative demo notifications, not verified live detections.
        Live alerts will be connected to the backend detection system.
      </p>

    </div>
  );
}

export default Alerts;
