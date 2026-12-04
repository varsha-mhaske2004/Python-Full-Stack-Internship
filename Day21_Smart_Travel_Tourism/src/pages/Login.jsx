
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

const handleLogin = (e) => {
  e.preventDefault();

  // Admin Login
  if (
    email === "admin@travelgo.com" &&
    password === "admin123"
  ) {
    localStorage.setItem("isAdminLoggedIn", "true");
    localStorage.removeItem("loggedInUser");

    alert("Admin Login Successful!");
    window.location.href = "/admin";
    return;
  }

  // Normal User Login
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const loggedInUser = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (loggedInUser) {
    localStorage.removeItem("isAdminLoggedIn");

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(loggedInUser)
    );

    alert("Login Successful!");
    window.location.href = "/";
  } else {
    setMessage("Invalid email or password!");
  }
};
  return (
    <div className="login-page">
      <div className="login-wrapper">

        <div className="login-left">
          <span className="travel-tag">
            ✈ EXPLORE THE WORLD
          </span>

          <h1>
            Discover Your Next
            <span> Adventure</span>
          </h1>

          <p>
            Explore beautiful destinations, discover amazing
            places and make unforgettable memories with TravelGo.
          </p>

          <div className="login-features">
            <div>🌍 Explore Destinations</div>
            <div>🏔 Discover New Places</div>
            <div>✈ Plan Your Journey</div>
          </div>
        </div>

        <div className="login-card">
          <div className="login-icon">✈️</div>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Login to continue your journey
          </p>

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="form-label">
                Email Address
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-submit">
              Login to TravelGo →
            </button>
          </form>

          {message && (
            <div className="alert alert-danger mt-3">
              {message}
            </div>
          )}

          <div className="login-footer">
            Don't have an account?{" "}
            <Link to="/signup">Create Account</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
