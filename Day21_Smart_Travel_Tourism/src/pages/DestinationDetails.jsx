
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="page-content destination-not-found">
        <h1>Destination Not Found!</h1>
        <p>
          Sorry, the destination you are looking for does not exist.
        </p>
        <Link to="/destinations" className="back-btn">
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <main className="destination-details">

      {/* Hero Section */}
      <div className="destination-hero">
        <img
          src={destination.image}
          alt={destination.name}
        />

        <div className="destination-hero-content">
          <span className="hero-label">Explore Destination</span>
          <h1>{destination.name}</h1>
          <p>📍 {destination.location}</p>
          <h2>Starting From {destination.price}</h2>
        </div>
      </div>

      {/* About Section */}
      <div className="destination-description">
        <span className="section-label">DISCOVER MORE</span>
        <h2>About This Destination</h2>
        <p>{destination.description}</p>
      </div>

      {/* Information Cards */}
      <div className="destination-info-grid">

        <div className="destination-info-card duration-card">
          <span>⏳</span>
          <h3>Duration</h3>
          <p>{destination.duration}</p>
        </div>

        <div className="destination-info-card time-card">
          <span>📅</span>
          <h3>Best Time to Visit</h3>
          <p>{destination.bestTime}</p>
        </div>

      </div>

{/* Popular Attractions */}
<section className="destination-attractions">

  <span className="section-label">EXPLORE MANALI</span>
  <h2>Popular Attractions</h2>

  <div className="attraction-list">

    {destination.attractions.map((place, index) => {

      const attractionImages = [
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
      ];

      return (
        <div className="attraction-item" key={index}>

          <img
            src={attractionImages[index % attractionImages.length]}
            alt={place}
          />

          <div className="attraction-info">
            <h3>{place}</h3>
            <p>Explore the beauty of Manali</p>
          </div>

        </div>
      );
    })}

  </div>
</section>


      {/* Travel Information */}
      <section className="destination-travel">
        <h2>✈️ Travel Information</h2>
        <p>{destination.travelInfo}</p>
      </section>

      {/* Things To Do */}
      <section className="destination-extra-section things-section">
        <h2>🎯 Things To Do</h2>

        <div className="destination-extra-list">
          {destination.thingsToDo?.map((item, index) => (
            <div className="destination-extra-item" key={index}>
              <span>✨</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Food Specialities */}
      <section className="destination-extra-section food-section">
        <h2>🍽️ Food & Specialities</h2>

        <div className="destination-extra-list">
          {destination.foodSpecialities?.map((item, index) => (
            <div className="destination-extra-item" key={index}>
              <span>😋</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Travel Tips */}
      <section className="destination-extra-section tips-section">
        <h2>💡 Travel Tips</h2>

        <div className="destination-extra-list">
          {destination.travelTips?.map((item, index) => (
            <div className="destination-extra-item" key={index}>
              <span>✔️</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Back Button */}
      <div className="destination-back">
        <Link to="/destinations" className="back-btn">
          ← Back to Destinations
        </Link>
      </div>

    </main>
  );
}

export default DestinationDetails;
