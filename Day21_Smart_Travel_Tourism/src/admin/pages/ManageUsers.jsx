
import { useState, useEffect } from "react";

function ManageUsers() {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const [search, setSearch] = useState("");

  // Save users to LocalStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Format Registration Date
  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Search Users
  const filteredUsers = users.filter((user) =>
    (user.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (user.email || "").toLowerCase().includes(search.toLowerCase())
  );

  // Activate / Deactivate User
  const handleStatusChange = (email) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.email === email
          ? {
              ...user,
              status: user.status === "Inactive" ? "Active" : "Inactive",
            }
          : user
      )
    );
  };

  // Delete User
  const handleDelete = (email) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers((prev) =>
        prev.filter((user) => user.email !== email)
      );

      alert("User Deleted Successfully!");
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Users</h2>
      <p>View and manage all registered TravelGo users.</p>

      <div className="manage-header">
        <input
          type="text"
          placeholder="Search user by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="admin-info-card package-overview">
        <h3>Registered Users ({users.length})</h3>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>User Name</th>
                <th>Email Address</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <tr key={user.email || index}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{formatDate(user.registrationDate)}</td>

                    <td>
                      <span className="package-status">
                        {user.status || "Not Available"}
                      </span>
                    </td>

                    <td>
                      <div className="destination-action-buttons">
                        <button
                          className="admin-edit-btn"
                          onClick={() => handleStatusChange(user.email)}
                        >
                          {user.status === "Inactive"
                            ? "Activate"
                            : "Deactivate"}
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => handleDelete(user.email)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No registered users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageUsers;
