
import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting Neon Iris Cinema!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      <PageBanner
        title="Contact Us"
        subtitle="We're here to make your cinema experience unforgettable"
        backgroundImage="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=85"
      />

      <section className="contact-intro">
        <span className="contact-label">GET IN TOUCH</span>
        <h2>We'd Love to Hear From You</h2>
        <p>
          Have a question about movie schedules, ticket bookings, events or
          your cinema experience? Send us a message and our team will be
          happy to assist you.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-information">
          <span className="contact-label">CONTACT INFORMATION</span>
          <h2>Let's Start a Conversation</h2>

          <p className="contact-info-text">
            Reach out to us through any of the channels below.
            We're always happy to help.
          </p>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="bi bi-geo-alt"></i>
            </div>
            <div>
              <h4>Our Location</h4>
              <p>123 Cinema Boulevard, Lagos, Nigeria</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="bi bi-telephone"></i>
            </div>
            <div>
              <h4>Phone Number</h4>
              <p>+234 800 000 0000</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="bi bi-envelope"></i>
            </div>
            <div>
              <h4>Email Address</h4>
              <p>info@neoniriscinema.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="bi bi-clock"></i>
            </div>
            <div>
              <h4>Opening Hours</h4>
              <p>Monday - Sunday: 9:00 AM - 11:00 PM</p>
            </div>
          </div>

          <div className="contact-socials">
            <h4>Follow Our Journey</h4>
            <div>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <span className="contact-label">SEND US A MESSAGE</span>
          <h2>How Can We Help?</h2>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select a subject</option>
                <option value="Ticket Booking">Ticket Booking</option>
                <option value="Movie Information">Movie Information</option>
                <option value="Complaints">Complaints</option>
                <option value="Events">Events and Private Screening</option>
                <option value="Other">Other Enquiries</option>
              </select>
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <i className="bi bi-arrow-right"></i>
            </button>

          </form>
        </div>

      </section>

      <section className="contact-faq">
        <span className="contact-label">NEED HELP?</span>
        <h2>Frequently Asked Questions</h2>

        <div className="faq-grid">
          <div className="faq-item">
            <h4>How can I book movie tickets?</h4>
            <p>
              Visit our Book Tickets page, select your movie, choose a
              showtime and follow the booking steps.
            </p>
          </div>

          <div className="faq-item">
            <h4>Can I change my booking?</h4>
            <p>
              Contact our support team with your booking details for
              assistance with available changes.
            </p>
          </div>

          <div className="faq-item">
            <h4>Do you offer private screenings?</h4>
            <p>
              Yes, you can contact our team to enquire about private
              screenings and special cinema events.
            </p>
          </div>

          <div className="faq-item">
            <h4>How can I find movie schedules?</h4>
            <p>
              Visit our Now Showing and Coming Soon pages to explore
              movie information and available schedules.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
