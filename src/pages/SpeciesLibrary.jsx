
import "./SpeciesLibrary.css";
import speciesData from "../data/speciesData";

const species = speciesData;

function SpeciesLibrary() {
  return (
    <div className="species-page">
      <div className="page-heading">
        <div>
          <h2>Species Library</h2>
          <p>Explore wildlife species and their biological information.</p>
        </div>
        <span className="map-demo-label">DEMO DATABASE</span>
      </div>

      <div className="species-grid">
        {species.map((animal) => (
          <div className="species-card" key={animal.id}>
            <div className="species-icon">{animal.icon}</div>
            <h3>{animal.name}</h3>
            <p className="scientific-name">{animal.scientificName}</p>

            <div className="species-info">
              <p><strong>Category:</strong> {animal.category}</p>
              <p><strong>Habitat:</strong> {animal.habitat}</p>
              <p><strong>Diet:</strong> {animal.diet}</p>
              <p><strong>Acoustic profile:</strong> {animal.sound}</p>
              <p><strong>IUCN status:</strong> {animal.status}</p>
            </div>

            <div className="spectrogram-placeholder">
              <span>〰️</span>
              <small>Acoustic analysis placeholder</small>
              <small>Actual spectrogram requires audio data.</small>
            </div>
          </div>
        ))}
      </div>

      <p className="demo-note">
        These are example species records, not confirmed detections
        from connected wildlife cameras.
      </p>
    </div>
  );
}

export default SpeciesLibrary;
