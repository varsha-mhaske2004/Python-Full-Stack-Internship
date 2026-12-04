
import { useState, useEffect } from "react";

const initialCategories = [
  { id: 1, name: "Hill Station", description: "Mountain and hill destinations" },
  { id: 2, name: "City", description: "Popular cities and urban destinations" },
  { id: 3, name: "Beach", description: "Beautiful beaches and coastal places" },
  { id: 4, name: "Heritage", description: "Historical places and monuments" },
  { id: 5, name: "Backwater", description: "Backwater and lake destinations" },
  { id: 6, name: "Adventure", description: "Adventure and outdoor activities" },
  { id: 7, name: "Wildlife", description: "Wildlife sanctuaries and national parks" }
];

function ManageCategories() {
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem("adminCategories");

    return savedCategories
      ? JSON.parse(savedCategories)
      : initialCategories;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialFormData = {
    name: "",
    description: ""
  };

  const [formData, setFormData] = useState(initialFormData);

  // Save categories to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "adminCategories",
      JSON.stringify(categories)
    );
  }, [categories]);

  // Search Categories
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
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

  // Add or Update Category
  const handleSubmit = (e) => {
    e.preventDefault();

    const categoryExists = categories.some(
      (category) =>
        category.name.toLowerCase() === formData.name.trim().toLowerCase() &&
        category.id !== editId
    );

    if (categoryExists) {
      alert("This category already exists!");
      return;
    }

    const updatedData = {
      ...formData,
      name: formData.name.trim()
    };

    if (editId !== null) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === editId
            ? { ...category, ...updatedData }
            : category
        )
      );

      alert("Category Updated Successfully!");
    } else {
      const newCategory = {
        ...updatedData,
        id: Date.now()
      };

      setCategories((prev) => [...prev, newCategory]);

      alert("Category Added Successfully!");
    }

    setFormData(initialFormData);
    setEditId(null);
    setShowForm(false);
  };

  // Edit Category
  const handleEdit = (category) => {
    setEditId(category.id);

    setFormData({
      name: category.name,
      description: category.description
    });

    setShowForm(true);
  };

  // Delete Category
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmDelete) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );

      alert("Category Deleted Successfully!");
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Categories</h2>
      <p>Manage all travel categories from here.</p>

      <div className="manage-header">
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="admin-add-btn" onClick={handleOpenAdd}>
          + Add Category
        </button>
      </div>

      {showForm && (
        <form className="destination-form" onSubmit={handleSubmit}>
          <h3>
            {editId !== null ? "Edit Category" : "Add New Category"}
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Category Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="admin-add-btn">
            {editId !== null ? "Update Category" : "Save Category"}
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
              <th>Category Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCategories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>
                <td>{category.description}</td>
                <td>
                  <div className="destination-action-buttons">
                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(category)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(category.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredCategories.length === 0 && (
              <tr>
                <td colSpan="3">No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageCategories;
