
import { useNavigate } from "react-router-dom";

import destinationsData from "../../data/destinations.json";
import packagesData from "../../data/packages.json";
import offersData from "../../data/offers.json";

import DashboardCharts from "../components/DashboardCharts";
import RecentActivities from "../components/RecentActivities";

function AdminDashboard() {
  const navigate = useNavigate();

  // Get data from LocalStorage
  const destinations = JSON.parse(
    localStorage.getItem("adminDestinations")
  ) || destinationsData;

  const packages = JSON.parse(
    localStorage.getItem("adminPackages")
  ) || packagesData;

  const offers = JSON.parse(
    localStorage.getItem("adminOffers")
  ) || offersData;

  const categories = JSON.parse(
    localStorage.getItem("adminCategories")
  ) || [
    ...new Set(
      destinationsData.map((destination) => destination.category)
    )
  ].map((name, index) => ({ id: index + 1, name }));

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const admin = JSON.parse(
    localStorage.getItem("adminSettings")
  ) || {
    name: "Admin",
    email: "admin@travelgo.com"
  };

  const today = new Date().toISOString().split("T")[0];

  // Calculate Active Packages
  const activePackages = packages.filter(
    (pkg) =>
      pkg.status === "Active" || pkg.status === "Available"
  ).length;

  // Calculate Active Offers
  const activeOffers = offers.filter(
    (offer) =>
      offer.status === "Active" &&
      offer.validityDate >= today
  ).length;

  // Get Offer Status
  const getOfferStatus = (offer) => {
    if (offer.status === "Inactive") return "Inactive";
    if (offer.validityDate < today) return "Expired";
    if (offer.status === "Active") return "Active";
    return "Inactive";
  };

  // Dashboard Summary Cards
  const summaryCards = [
    {
      title: "Total Destinations",
      count: destinations.length,
      icon: "🌍"
    },
    {
      title: "Total Travel Packages",
      count: packages.length,
      icon: "✈️"
    },
    {
      title: "Total Categories",
      count: categories.length,
      icon: "🗂️"
    },
    {
      title: "Total Registered Users",
      count: users.length,
      icon: "👥"
    },
    {
      title: "Active Packages",
      count: activePackages,
      icon: "🏖️"
    },
    {
      title: "Active Promotional Offers",
      count: activeOffers,
      icon: "🎁"
    }
  ];

  const recentPackages = [...packages].slice(-5).reverse();
  const recentUsers = [...users].slice(-5).reverse();
  const recentOffers = [...offers].reverse();

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(
      date.includes("T") ? date : date + "T00:00:00"
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="admin-dashboard">
      <h2>Welcome to TravelGo Admin Panel!</h2>
      <p>Manage your travel website from one place.</p>

      {/* Dashboard Summary Cards */}
      <div className="admin-summary-grid">
        {summaryCards.map((card, index) => (
          <div className="admin-summary-card" key={index}>
            <div className="summary-icon">{card.icon}</div>
            <h3>{card.count}</h3>
            <p>{card.title}</p>
          </div>
        ))}
      </div>

      {/* Admin Profile */}
      <div className="admin-info-card">
        <h3>Admin Profile Information</h3>
        <p><strong>Name:</strong> {admin.name}</p>
        <p><strong>Email:</strong> {admin.email}</p>
        <p><strong>Role:</strong> Administrator</p>
        <p><strong>Website:</strong> TravelGo</p>
        <p><strong>Status:</strong> Active</p>
      </div>

      {/* Recent Travel Packages */}
      <div className="admin-info-card package-overview">
        <div className="overview-heading">
          <h3>Recent Travel Packages</h3>
          <button
            className="overview-view-btn"
            onClick={() => navigate("/admin/packages")}
          >
            View All
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Package Name</th>
                <th>Destination</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Availability</th>
              </tr>
            </thead>

            <tbody>
              {recentPackages.length > 0 ? (
                recentPackages.map((pkg) => (
                  <tr key={pkg.id}>
                    <td>{pkg.name}</td>
                    <td>{pkg.destination}</td>
                    <td>{pkg.duration} Days</td>
                    <td>{pkg.price}</td>
                    <td>
                      <span className="package-status">
                        {pkg.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No packages found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Registered Users */}
      <div className="admin-info-card package-overview">
        <div className="overview-heading">
          <h3>Recent Registered Users</h3>
          <button
            className="overview-view-btn"
            onClick={() => navigate("/admin/users")}
          >
            View All
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email Address</th>
                <th>Registration Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentUsers.length > 0 ? (
                recentUsers.map((user, index) => (
                  <tr key={user.email || index}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{formatDate(user.registrationDate)}</td>
                    <td>
                      <span className="package-status">
                        {user.status || "Not Available"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No registered users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dashboard Charts */}
      <DashboardCharts />

      {/* Offers and Promotions Overview */}
      <div className="admin-info-card package-overview">
        <div className="overview-heading">
          <h3>Offers & Promotions</h3>
          <button
            className="overview-view-btn"
            onClick={() => navigate("/admin/offers")}
          >
            View All
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Offer Title</th>
                <th>Discount</th>
                <th>Validity Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOffers.length > 0 ? (
                recentOffers.map((offer) => {
                  const status = getOfferStatus(offer);

                  return (
                    <tr key={offer.id}>
                      <td>{offer.title}</td>
                      <td>{offer.discount}%</td>
                      <td>{formatDate(offer.validityDate)}</td>
                      <td>
                        <span className={`offer-status ${status.toLowerCase()}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4">No offers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activities */}
      <RecentActivities />
    </div>
  );
}

export default AdminDashboard;
