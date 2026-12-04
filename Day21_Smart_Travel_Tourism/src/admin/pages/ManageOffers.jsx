
import { useState, useEffect } from "react";
import offersData from "../../data/offers.json";

function ManageOffers() {
  const [offers, setOffers] = useState(() => {
    const savedOffers = localStorage.getItem("adminOffers");

    return savedOffers
      ? JSON.parse(savedOffers)
      : offersData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialFormData = {
    title: "",
    discount: "",
    validityDate: "",
    status: "Active"
  };

  const [formData, setFormData] = useState(initialFormData);

  // Save offers to LocalStorage
  useEffect(() => {
    localStorage.setItem("adminOffers", JSON.stringify(offers));
  }, [offers]);

  // Search Offers
  const filteredOffers = offers.filter((offer) =>
    offer.title.toLowerCase().includes(search.toLowerCase())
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

  // Add or Update Offer
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedData = {
      ...formData,
      discount: Number(formData.discount)
    };

    if (editId !== null) {
      setOffers((prev) =>
        prev.map((offer) =>
          offer.id === editId
            ? { ...offer, ...updatedData }
            : offer
        )
      );

      alert("Offer Updated Successfully!");
    } else {
      const newOffer = {
        ...updatedData,
        id: Date.now()
      };

      setOffers((prev) => [...prev, newOffer]);

      alert("Offer Added Successfully!");
    }

    setFormData(initialFormData);
    setEditId(null);
    setShowForm(false);
  };

  // Edit Offer
  const handleEdit = (offer) => {
    setEditId(offer.id);

    setFormData({
      title: offer.title,
      discount: offer.discount,
      validityDate: offer.validityDate,
      status: offer.status
    });

    setShowForm(true);
  };

  // Delete Offer
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this offer?"
    );

    if (confirmDelete) {
      setOffers((prev) =>
        prev.filter((offer) => offer.id !== id)
      );

      alert("Offer Deleted Successfully!");
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Offers & Promotions</h2>
      <p>Manage all travel offers and promotions from here.</p>

      <div className="manage-header">
        <input
          type="text"
          placeholder="Search offer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="admin-add-btn" onClick={handleOpenAdd}>
          + Add Offer
        </button>
      </div>

      {showForm && (
        <form className="destination-form" onSubmit={handleSubmit}>
          <h3>
            {editId !== null ? "Edit Offer" : "Add New Offer"}
          </h3>

          <input
            type="text"
            name="title"
            placeholder="Offer Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="discount"
            placeholder="Discount Percentage"
            value={formData.discount}
            onChange={handleChange}
            min="1"
            max="100"
            required
          />

          <label>Offer Validity Date</label>
          <input
            type="date"
            name="validityDate"
            value={formData.validityDate}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Expired">Expired</option>
          </select>

          <button type="submit" className="admin-add-btn">
            {editId !== null ? "Update Offer" : "Save Offer"}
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
              <th>Sr. No.</th>
              <th>Offer Title</th>
              <th>Discount</th>
              <th>Validity Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOffers.length > 0 ? (
              filteredOffers.map((offer, index) => (
                <tr key={offer.id}>
                  <td>{index + 1}</td>
                  <td>{offer.title}</td>
                  <td>{offer.discount}%</td>
                  <td>{offer.validityDate}</td>
                  <td>{offer.status}</td>

                  <td>
                    <div className="destination-action-buttons">
                      <button
                        className="admin-edit-btn"
                        onClick={() => handleEdit(offer)}
                      >
                        Edit
                      </button>

                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDelete(offer.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No offers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageOffers;
