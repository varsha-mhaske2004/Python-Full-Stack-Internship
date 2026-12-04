
import { useState, useEffect } from "react";
import destinationsData from "../../data/destinations.json";

function ManageDestinations() {

  // Load destinations from LocalStorage
  const [destinations, setDestinations] = useState(() => {
    const savedDestinations = localStorage.getItem("adminDestinations");

    return savedDestinations
      ? JSON.parse(savedDestinations)
      : destinationsData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialFormData = {
    name: "",
    location: "",
    category: "",
    image: "",
    description: ""
  };

  const [formData, setFormData] = useState(initialFormData);

  // Save destinations to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "adminDestinations",
      JSON.stringify(destinations)
    );
  }, [destinations]);

  // Search Destinations
  const filteredDestinations = destinations.filter((destination) =>
    destination.name.toLowerCase().includes(search.toLowerCase()) ||
    destination.location.toLowerCase().includes(search.toLowerCase())
  );

  // Handle Form Changes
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

  // Add or Update Destination
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {

      setDestinations((prev) =>
        prev.map((destination) =>
          destination.id === editId
            ? { ...destination, ...formData }
            : destination
        )
      );

      alert("Destination Updated Successfully!");

    } else {

      const newDestination = {
        ...formData,
        id: Date.now()
      };

      setDestinations((prev) => [...prev, newDestination]);

      alert("Destination Added Successfully!");
    }

    setFormData(initialFormData);
    setEditId(null);
    setShowForm(false);
  };

  // Edit Destination
  const handleEdit = (destination) => {
    setEditId(destination.id);

    setFormData({
      name: destination.name,
      location: destination.location,
      category: destination.category,
      image: destination.image || "",
      description: destination.description || ""
    });

    setShowForm(true);
  };

  // Delete Destination
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (confirmDelete) {
      setDestinations((prev) =>
        prev.filter((destination) => destination.id !== id)
      );

      alert("Destination Deleted Successfully!");
    }
  };

  return (
    <div className="admin-page">

      <h2>Manage Destinations</h2>
      <p>Manage all travel destinations from here.</p>

      {/* Search and Add Button */}
      <div className="manage-header">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="admin-add-btn"
          onClick={handleOpenAdd}
        >
          + Add Destination
        </button>

      </div>

      {/* Add and Edit Form */}
      {showForm && (

        <form className="destination-form" onSubmit={handleSubmit}>

          <h3>
            {editId !== null
              ? "Edit Destination"
              : "Add New Destination"}
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Destination Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Hill Station">Hill Station</option>
            <option value="City">City</option>
            <option value="Beach">Beach</option>
            <option value="Heritage">Heritage</option>
            <option value="Backwater">Backwater</option>
            <option value="Adventure">Adventure</option>
            <option value="Wildlife">Wildlife</option>
          </select>

          <input
            type="url"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Destination Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="admin-add-btn">
            {editId !== null
              ? "Update Destination"
              : "Save Destination"}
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

      {/* Destinations Table */}
      <div className="admin-table-container">

        <table className="admin-table">

          <thead>
            <tr>
              <th>Image</th>
              <th>Destination Name</th>
              <th>Location</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredDestinations.map((destination) => (

              <tr key={destination.id}>

                <td>
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="destination-admin-image"
                  />
                </td>

                <td>{destination.name}</td>

                <td>{destination.location}</td>

                <td>{destination.category}</td>

                <td>{destination.description}</td>

                <td>
                  <div className="destination-action-buttons">

                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(destination)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(destination.id)}
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>

            ))}

            {filteredDestinations.length === 0 && (
              <tr>
                <td colSpan="6">
                  No destinations found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageDestinations;
