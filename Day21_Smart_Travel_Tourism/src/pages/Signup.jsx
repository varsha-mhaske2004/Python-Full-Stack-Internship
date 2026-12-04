
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      setMessage("Email already registered!");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      registrationDate: new Date().toISOString(),
      status: "Active",
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful! Please Login.");

    navigate("/login");
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">

        <div className="login-left">
          <span className="travel-tag">✈ START YOUR JOURNEY</span>

          <h1>
            Your Adventure
            <span> Begins Here</span>
          </h1>

          <p>
            Create your TravelGo account and explore amazing
            destinations, exciting travel packages and
            unforgettable experiences.
          </p>

          <div className="login-features">
            <div>🌍 Discover New Destinations</div>
            <div>🏔 Explore Beautiful Places</div>
            <div>✈ Create Amazing Memories</div>
          </div>
        </div>

        <div className="login-card signup-card">
          <div className="login-icon">🌍</div>

          <h2>Create Account</h2>

          <p className="login-subtitle">
            Join TravelGo and start exploring!
          </p>

          <form onSubmit={handleSignup}>
            <div className="signup-field">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <div className="signup-field">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-submit">
              Create My Account →
            </button>
          </form>

          {message && (
            <div className="alert alert-danger mt-3">
              {message}
            </div>
          )}

          <div className="login-footer">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;
