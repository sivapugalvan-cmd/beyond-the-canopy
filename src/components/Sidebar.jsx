
const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Live Cameras", icon: "📹" },
  { name: "Alerts", icon: "🔔" },
  { name: "Map View", icon: "🌍" },
  { name: "Species Library", icon: "🐾" },
  { name: "Community", icon: "👥" },
  { name: "Settings", icon: "⚙️" },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">🌿</div>
        <div>
          <h2>Beyond the</h2>
          <h2>Canopy</h2>
          <small>WILDLIFE INTELLIGENCE</small>
        </div>
      </div>

      <p className="nav-label">MENU</p>

      <nav className="nav-menu">
        {navigation.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => setActivePage(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="system-status">
          <span className="status-dot"></span>
          <div>
            <strong>System Status</strong>
            <small>Prototype environment</small>
          </div>
        </div>

        <div className="profile">
          <div className="profile-avatar">🌳</div>
          <div>
            <strong>Forest Monitor</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
