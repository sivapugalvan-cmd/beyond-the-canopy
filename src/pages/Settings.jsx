
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [name, setName] = useState("Forest Monitor");
  const [email, setEmail] = useState("monitor@example.com");
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  function saveSettings() {
    alert("Settings saved for this demo session!");
  }

  return (
    <div className="settings-page">
      <div className="page-heading">
        <div>
          <h2>Settings</h2>
          <p>Manage your account and application preferences.</p>
        </div>
        <span className="map-demo-label">ACCOUNT SETTINGS</span>
      </div>

      <section className="settings-section">
        <h3>Profile Information</h3>

        <div className="settings-form">
          <label>
            Display Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <button className="save-settings-button" onClick={saveSettings}>
            Save Changes
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h3>Notification Preferences</h3>

        <div className="setting-toggle">
          <div>
            <strong>Wildlife Alerts</strong>
            <p>Receive wildlife detection notifications.</p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) => setNotifications(event.target.checked)}
          />
        </div>

        <div className="setting-toggle">
          <div>
            <strong>Notification Sound</strong>
            <p>Enable sound for incoming alerts.</p>
          </div>
          <input
            type="checkbox"
            checked={sound}
            onChange={(event) => setSound(event.target.checked)}
          />
        </div>
      </section>

      <section className="settings-section">
        <h3>Security</h3>

        <div className="security-option">
          <div>
            <strong>Password</strong>
            <p>Password management will be available after authentication setup.</p>
          </div>
          <span>Not configured</span>
        </div>
      </section>

      <p className="demo-note">
        Settings currently work within the prototype interface.
        Account authentication and permanent saving require backend integration.
      </p>
    </div>
  );
}

export default Settings;
