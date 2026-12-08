
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess("Thank you! Your message has been submitted successfully.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <main className="page-content contact-page">

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We would love to hear from you!</p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Have questions about destinations or travel packages?
            Feel free to contact us. We are happy to help you.
          </p>

          <div className="contact-info-item">
            <h3>📧 Email Address</h3>
            <p>support@travelgo.com</p>
          </div>

          <div className="contact-info-item">
            <h3>📞 Phone Number</h3>
            <p>+91 9876543210</p>
          </div>

          <div className="contact-info-item">
            <h3>📍 Office Address</h3>
            <p>TravelGo, Maharashtra, India</p>
          </div>

        </div>

        <div className="contact-form-section">
          <h2>Send Us a Message</h2>

          {success && (
            <p className="contact-success">{success}</p>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>
        </div>

      </section>

    </main>
  );
}

export default Contact;
