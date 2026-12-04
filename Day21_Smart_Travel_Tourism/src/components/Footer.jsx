
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-section">
          <h3>TravelGo 🌍</h3>
          <p>Explore the world with us.</p>
          <p>Discover beautiful destinations and enjoy
            unforgettable travel experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@travelgo.com</p>
          <p>Phone: +91 9876543210</p>
          <p>India</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>🌐 Facebook</p>
          <p>📸 Instagram</p>
          <p>🐦 Twitter</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 TravelGo. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
