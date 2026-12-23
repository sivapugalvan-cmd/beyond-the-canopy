
import "./Community.css";

const communityMembers = [
  {
    id: 1,
    name: "Forest Monitor 01",
    location: "Vandalur",
    role: "Camera Operator",
    status: "Online",
    icon: "👨‍💻",
  },
  {
    id: 2,
    name: "Wildlife Researcher",
    location: "Mudumalai",
    role: "Researcher",
    status: "Online",
    icon: "👩‍🔬",
  },
  {
    id: 3,
    name: "Forest Volunteer",
    location: "Nilgiri",
    role: "Volunteer",
    status: "Offline",
    icon: "🧑‍🌾",
  },
];

const connectedCameras = [
  {
    id: 1,
    name: "Camera 01",
    location: "Vandalur Forest",
    status: "Demo",
  },
  {
    id: 2,
    name: "Camera 02",
    location: "Mudumalai Forest",
    status: "Demo",
  },
  {
    id: 3,
    name: "Camera 03",
    location: "Nilgiri Forest",
    status: "Demo",
  },
  {
    id: 4,
    name: "Camera 04",
    location: "Kaziranga",
    status: "Demo",
  },
  {
    id: 5,
    name: "Camera 05",
    location: "Periyar",
    status: "Demo",
  },
];

function Community() {
  return (
    <div className="community-page">
      <div className="page-heading">
        <div>
          <h2>Wildlife Community</h2>
          <p>Explore community members and monitored camera locations.</p>
        </div>
        <span className="map-demo-label">DEMO COMMUNITY</span>
      </div>

      <div className="community-stats">
        <div className="community-stat-card">
          <span>👥</span>
          <div>
            <strong>{communityMembers.length}</strong>
            <small>Example Members</small>
          </div>
        </div>

        <div className="community-stat-card">
          <span>📹</span>
          <div>
            <strong>{connectedCameras.length}</strong>
            <small>Camera Slots</small>
          </div>
        </div>
      </div>

      <section className="community-section">
        <h3>Community Members</h3>

        <div className="member-list">
          {communityMembers.map((member) => (
            <div className="member-card" key={member.id}>
              <div className="member-avatar">{member.icon}</div>

              <div className="member-details">
                <h4>{member.name}</h4>
                <p>📍 {member.location}</p>
                <small>{member.role}</small>
              </div>

              <span
                className={`member-status ${
                  member.status === "Online" ? "online" : "offline"
                }`}
              >
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="community-section">
        <h3>Camera Availability</h3>

        <div className="community-camera-grid">
          {connectedCameras.map((camera) => (
            <div className="community-camera-card" key={camera.id}>
              <span>📷</span>
              <div>
                <h4>{camera.name}</h4>
                <p>{camera.location}</p>
                <small>{camera.status} location</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="demo-note">
        Community members and camera entries are sample data.
        Real users, permissions and camera connectivity require
        backend integration.
      </p>
    </div>
  );
}

export default Community;
