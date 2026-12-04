
import { useState } from "react";

function InquiryForm({ onClose }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: ""
  });
const [errors, setErrors] = useState({});
const [success, setSuccess] = useState("");

const validateForm = () => {

  const newErrors = {};

  if (!formData.name.trim()) {
    newErrors.name = "Name is required";
  }

  if (!formData.email.trim()) {
  newErrors.email = "Email is required";

  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
) {
  newErrors.email = "Enter a valid email";
 }
  
 if (!formData.destination.trim()) {
    newErrors.destination = "Destination is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {

  e.preventDefault();

  if (validateForm()) {
    setSuccess("Your travel inquiry submitted successfully!");

    console.log("Form Data:", formData);

    onClose();
    
  } else {
    setSuccess("");
  }

};


return (
  <div className="inquiry-container">

    <div className="inquiry-heading">
      <h2>Plan Your Dream Trip</h2>
      <p>Fill out the form and let us help you plan your perfect journey.</p>
    </div>

    {success && (
      <p className="success">{success}</p>
    )}

    <form onSubmit={handleSubmit} noValidate>

      <div className="inquiry-grid">

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Destination</label>
          <input
            type="text"
            placeholder="Where do you want to go?"
            value={formData.destination}
            onChange={(e) =>
              setFormData({ ...formData, destination: e.target.value })
            }
          />
          {errors.destination && <p className="error">{errors.destination}</p>}
        </div>

        <div className="form-group">
          <label>Travel Date</label>
          <input
            type="date"
            value={formData.travelDate}
            onChange={(e) =>
              setFormData({ ...formData, travelDate: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Number of Travelers</label>
          <input
            type="number"
            min="1"
            placeholder="Enter number of travelers"
            value={formData.travelers}
            onChange={(e) =>
              setFormData({ ...formData, travelers: e.target.value })
            }
          />
        </div>

        <div className="form-group full-width">
          <label>Message</label>
          <textarea
            placeholder="Tell us about your travel plans..."
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

      </div>

      <button type="submit" className="inquiry-btn">
        Submit Inquiry
      </button>

    </form>
  </div>
);

}
export default InquiryForm;