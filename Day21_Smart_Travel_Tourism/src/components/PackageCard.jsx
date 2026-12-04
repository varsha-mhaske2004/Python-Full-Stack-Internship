
import { useState } from "react";

function PackageCard({ packageData }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="package-card">
      <img
        src={packageData.image}
        alt={packageData.name}
      />

      <div className="package-info">
        <h3>{packageData.name}</h3>

        <p>{packageData.description}</p>

        <p>
          <strong>Destination:</strong> {packageData.destination}
        </p>

        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide Details" : "View Package"}
        </button>

        {showDetails && (
          <div className="package-extra-details">
            <p>
              <strong>Duration:</strong> {packageData.duration} Days
            </p>

            <h4>Price: {packageData.price}</h4>

            <h4>Package Highlights:</h4>

            <ul>
              {packageData.highlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default PackageCard;
