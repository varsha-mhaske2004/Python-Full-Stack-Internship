
import { useState, useEffect } from "react";
import packagesData from "../../data/packages.json";

function ManagePackages() {
  // Load packages from LocalStorage
  const [packages, setPackages] = useState(() => {
    const savedPackages = localStorage.getItem("adminPackages");

    return savedPackages
      ? JSON.parse(savedPackages)
      : packagesData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialFormData = {
    name: "",
    destination: "",
    price: "",
    duration: "",
    image: "",
    description: "",
    status: "Available"
  };

  const [formData, setFormData] = useState(initialFormData);

  // Save packages to LocalStorage
  useEffect(() => {
    localStorage.setItem("adminPackages", JSON.stringify(packages));
  }, [packages]);

  // Search packages
  const filteredPackages = packages.filter((pkg) =>
    pkg.name.toLowerCase().includes(search.toLowerCase()) ||
    pkg.destination.toLowerCase().includes(search.toLowerCase())
  );

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Open Add Form
  const handleOpenAdd = () => {
    setEditId(null);
    setFormData(initialFormData);
    setShowForm(true);
  };

  // Add or Update Package
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setPackages((prev) =>
        prev.map((pkg) =>
          pkg.id === editId
            ? {
                ...pkg,
                ...formData,
                duration: Number(formData.duration)
              }
            : pkg
        )
      );

      alert("Package Updated Successfully!");
    } else {
      const newPackage = {
        ...formData,
        id: Date.now(),
        duration: Number(formData.duration),
        highlights: []
      };

      setPackages((prev) => [...prev, newPackage]);

      alert("Package Added Successfully!");
    }

    setFormData(initialFormData);
    setEditId(null);
    setShowForm(false);
  };

  // Edit Package
  const handleEdit = (pkg) => {
    setEditId(pkg.id);

    setFormData({
      name: pkg.name,
      destination: pkg.destination,
      price: pkg.price,
      duration: pkg.duration,
      image: pkg.image || "",
      description: pkg.description || "",
      status: pkg.status || "Available"
    });

    setShowForm(true);
  };

  // Delete Package
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (confirmDelete) {
      setPackages((prev) =>
        prev.filter((pkg) => pkg.id !== id)
      );

      alert("Package Deleted Successfully!");
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Travel Packages</h2>
      <p>Manage all travel packages from here.</p>

      <div className="manage-header">
        <input
          type="text"
          placeholder="Search package..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="admin-add-btn" onClick={handleOpenAdd}>
          + Add Package
        </button>
      </div>

      {showForm && (
        <form className="destination-form" onSubmit={handleSubmit}>
          <h3>
            {editId !== null ? "Edit Package" : "Add New Package"}
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Package Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="destination"
            placeholder="Destination"
            value={formData.destination}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="price"
            placeholder="Package Price (e.g. ₹15000)"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="duration"
            placeholder="Duration in Days"
            value={formData.duration}
            onChange={handleChange}
            min="1"
            required
          />

          <input
            type="url"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Package Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <button type="submit" className="admin-add-btn">
            {editId !== null ? "Update Package" : "Save Package"}
          </button>

          <button
            type="button"
            className="admin-delete-btn"
            onClick={() => {
              setShowForm(false);
              setEditId(null);
              setFormData(initialFormData);
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Package Name</th>
              <th>Destination</th>
              <th>Price</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPackages.map((pkg) => (
              <tr key={pkg.id}>
                <td>
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="destination-admin-image"
                  />
                </td>

                <td>{pkg.name}</td>
                <td>{pkg.destination}</td>
                <td>{pkg.price}</td>
                <td>{pkg.duration} Days</td>
                <td>{pkg.status}</td>
                <td>{pkg.description || "Not Available"}</td>

                <td>
                  <div className="destination-action-buttons">
                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(pkg)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(pkg.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredPackages.length === 0 && (
              <tr>
                <td colSpan="8">No packages found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManagePackages;
