
import { Link } from "react-router-dom";

function Header({ onInquiryClick }) {
  const loggedInUser = localStorage.getItem("loggedInUser");

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  return (
    <header className="header">
      <h2 className="logo">TravelGo</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favourites">Favourites</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {loggedInUser ? (
          <>
            <button
              className="inquiry-nav-btn"
              onClick={onInquiryClick}
            >
              Inquiry
            </button>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
