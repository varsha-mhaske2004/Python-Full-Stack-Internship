
import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/admin" },
    { name: "Manage Destinations", path: "/admin/destinations" },
    { name: "Manage Travel Packages", path: "/admin/packages" },
    { name: "Manage Categories", path: "/admin/categories" },
    { name: "Manage Users", path: "/admin/users" },
    { name: "Manage Offers & Promotions", path: "/admin/offers" },
    { name: "Settings", path: "/admin/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  return (
    <div className="admin-sidebar">
      <h2 className="admin-logo">TravelGo</h2>

      <p className="admin-label">ADMIN PANEL</p>

      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              isActive ? "admin-menu active" : "admin-menu"
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default AdminSidebar;
