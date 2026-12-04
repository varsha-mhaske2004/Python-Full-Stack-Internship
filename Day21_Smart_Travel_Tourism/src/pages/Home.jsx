import { useState } from "react";
import packages from "../data/packages.json";
import destinations from "../data/destinations.json";
import { Link } from "react-router-dom";
import travelImage from "../assets/travel-bg.jpg";

function Home() {
  const featuredDestinations = destinations.slice(0, 3);
  const popularPackages = packages.slice(0, 3);
  const categories = [
  {
    name: "Mountains",
    icon: "🏔️",
    description: "Explore beautiful mountains."
  },
  {
    name: "Beaches",
    icon: "🏖️",
    description: "Enjoy peaceful beaches."
  },
  {
    name: "Adventure",
    icon: "🏕️",
    description: "Experience exciting adventures."
  },
  {
    name: "Nature",
    icon: "🌳",
    description: "Discover natural beauty."
  }
];
const totalDestinations = destinations.length;
const totalPackages = packages.length;
const totalCategories = categories.length;
const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    review: "Amazing travel experience! The destinations were beautiful.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 2,
    name: "Priya Patil",
    review: "TravelGo made my trip easy and memorable.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 3,
    name: "Amit Verma",
    review: "Excellent packages and wonderful travel experience.",
    rating: "⭐⭐⭐⭐"
  }
];
const [email, setEmail] = useState("");
const [subscribed, setSubscribed] = useState(false);
  return (
    <main>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.40), rgba(0,0,0,0.40)), url(${travelImage})`
        }}
      >
        <h1>Discover Your Next Adventure</h1>

        <p>
          Explore beautiful destinations and create
          unforgettable memories with TravelGo.
        </p>

      <Link to="/destinations" className="hero-btn">
  Explore Now
</Link>
      </section>

{/* Dashboard Summary Cards */}

<section className="dashboard-summary">

  <div className="summary-card">
    <h2>🌍 {totalDestinations}</h2>
    <p>Total Destinations</p>
  </div>

  <div className="summary-card">
    <h2>🎒 {totalPackages}</h2>
    <p>Available Packages</p>
  </div>

  <div className="summary-card">
    <h2>🗺️ {totalCategories}</h2>
    <p>Travel Categories</p>
  </div>

</section>

      <section className="featured">
  <h2>Featured Destinations</h2>

  <div className="destination-container">
    {featuredDestinations.map((destination) => (
      <div className="destination-card" key={destination.id}>

        <img src={destination.image} alt={destination.name} />

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <Link to={`/destinations/${destination.id}`}>
          View Details
        </Link>

      </div>
    ))}
  </div>
</section>
<section className="popular-packages">
  <h2>Popular Travel Packages</h2>

  <div className="package-container">

    {popularPackages.map((pkg) => (
      <div className="package-card" key={pkg.id}>

        <img src={pkg.image} alt={pkg.name} />

        <h3>{pkg.name}</h3>

        <p>{pkg.description}</p>

        <p><strong>Price:</strong> {pkg.price}</p>

        <p><strong>Duration:</strong> {pkg.duration} Days</p>

        <Link to="/packages">
          Explore Package
        </Link>

      </div>
    ))}

  </div>
</section>

<section className="categories">
  <h2>Explore By Category</h2>

  <div className="category-container">

    {categories.map((category) => (
      <div className="category-card" key={category.name}>

        <span>{category.icon}</span>

        <h3>{category.name}</h3>

        <p>{category.description}</p>

        <Link to="/destinations">
          Explore Now
        </Link>

      </div>
    ))}

  </div>
</section>

{/* Testimonials Section */}
<section className="testimonials">
  <h2>What Our Customers Say</h2>

  <div className="testimonial-container">
    {testimonials.map((item) => (
      <div className="testimonial-card" key={item.id}>
        <h3>{item.name}</h3>

        <p>{item.review}</p>

        <div className="rating">
          {item.rating}
        </div>
      </div>
    ))}
  </div>
</section>

{/* Newsletter Section */}
<section className="newsletter">
  <h2>Subscribe to Our Newsletter</h2>

  <p>Get the latest travel updates and exciting offers.</p>

  <form
    onSubmit={(e) => {
      e.preventDefault();
      if (email.trim() !== "") {
        setSubscribed(true);
        setEmail("");
      }
    }}
  >
    <input
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value);
        setSubscribed(false);
      }}
      required
    />

    <button type="submit">Subscribe</button>
  </form>

  {subscribed && (
    <p className="success-message">
      Thank you for subscribing!
    </p>
  )}
</section>

      <section className="welcome">
        <h2>Welcome to TravelGo</h2>

        <p>
          Find amazing destinations and exciting tour
          packages for your next journey.
        </p>
      </section>
    </main>
  );
}

export default Home;
