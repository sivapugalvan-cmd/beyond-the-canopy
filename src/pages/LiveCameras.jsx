import "./LiveCameras.css";
import cameraData from "../data/cameraData";

const cameraFeeds = cameraData;

function LiveCameras() {
  return (
    <div className="live-cameras-page">
      <div className="page-heading">
        <div>
          <h2>Live Wildlife Cameras</h2>
          <p>Explore publicly available wildlife camera streams.</p>
        </div>
        <span className="map-demo-label">5 CAMERA SLOTS</span>
      </div>

      <div className="camera-grid">
        {cameraFeeds.map((camera) => (
          <div className="camera-card" key={camera.id}>
            <div className="camera-video">
              {camera.videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${camera.videoId}`}
                  title={camera.name}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="camera-placeholder">
                  <span>📹</span>
                  <strong>Stream not connected</strong>
                  <small>Public video source required</small>
                </div>
              )}
            </div>

            <div className="camera-details">
              <div>
                <h3>{camera.name}</h3>
                <p>📍 {camera.location}</p>
              </div>
              <span className="camera-status">{camera.status}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="demo-note">
        These are camera slots, not verified active feeds. Public streams
        must be connected individually. Wildlife AI detection is not
        active on these feeds yet.
      </p>
    </div>
  );
}

export default LiveCameras;
