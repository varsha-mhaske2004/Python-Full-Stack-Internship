
import { useState, useEffect } from "react";

function AdminSettings() {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("adminSettings");

    return savedAdmin
      ? JSON.parse(savedAdmin)
      : {
          name: "Admin",
          email: "admin@travelgo.com",
          password: "admin123"
        };
  });

  const [message, setMessage] = useState("");

  // Save Admin Settings
  useEffect(() => {
    localStorage.setItem("adminSettings", JSON.stringify(admin));
  }, [admin]);

  // Handle Input Changes
  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value
    });
  };

  // Save Settings
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("adminSettings", JSON.stringify(admin));

    setMessage("Settings Updated Successfully!");
  };

  return (
    <div className="admin-page">
      <h2>Admin Settings</h2>
      <p>Manage your admin profile and account settings here.</p>

      <div className="admin-info-card">
        <h3>Admin Profile Settings</h3>

        <form className="destination-form" onSubmit={handleSubmit}>
          <label>Admin Name</label>
          <input
            type="text"
            name="name"
            value={admin.name}
            onChange={handleChange}
            required
          />

          <label>Admin Email</label>
          <input
            type="email"
            name="email"
            value={admin.email}
            onChange={handleChange}
            required
          />

          <label>Admin Password</label>
          <input
            type="password"
            name="password"
            value={admin.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="admin-add-btn">
            Save Settings
          </button>

          {message && <p>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default AdminSettings;
