
import { Link } from "react-router-dom";

function DestinationCard({
  destination,
  isFavourite,
  onToggleFavourite
}) {
  return (
    <div className="destination-card">

      <div className="destination-image-wrapper">
        <Link to={`/destinations/${destination.id}`}>
          <img
            src={destination.image}
            alt={destination.name}
          />
        </Link>
      </div>

      <div className="favourite-row">
        <button
          type="button"
          className="favourite-icon"
          onClick={() => onToggleFavourite(destination)}
        >
          {isFavourite ? "❤️" : "♡"}
        </button>
      </div>

      <div className="destination-info">

        <h3>{destination.name}</h3>

        <p className="location">
          📍 {destination.location}
        </p>

        <p>{destination.description}</p>

        <h4>Starting From {destination.price}</h4>

        <Link
          to={`/destinations/${destination.id}`}
          className="view-details-btn"
        >
          View Details →
        </Link>

      </div>

    </div>
  );
}

export default DestinationCard;
