
import { useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  return (
    <div className="admin-navbar">
      <h3>Admin Dashboard</h3>

      <div className="admin-profile">
        <div className="admin-avatar">A</div>

        <div>
          <h4>Admin</h4>
          <p>Administrator</p>
        </div>

        <button
          className="navbar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminNavbar;
