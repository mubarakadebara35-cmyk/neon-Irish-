import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./BookTickets.css";

const BookTickets = () => {
  const [movie, setMovie] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tickets, setTickets] = useState(1);

  const handleBooking = (e) => {
    e.preventDefault();

    if (!movie || !location || !date || !time) {
      alert("Please complete all booking details.");
      return;
    }

    alert("Your booking details have been selected successfully!");
  };

  return (
    <div className="booking-page">
      <PageBanner
        title="Book Tickets"
        subtitle="Your movie experience begins here"
      />

      <section className="booking-section">
        <div className="booking-heading">
          <span className="booking-tag">NEON IRIS CINEMA EXPERIENCE</span>
          <h2>
            Make It A <span>Movie Night.</span>
          </h2>
          <p>
            Great movies deserve a great experience. Choose your movie, select
            your preferred cinema and reserve your tickets.
          </p>
        </div>

        <div className="booking-layout">
          <div className="booking-main">
            <div className="booking-card">
              <div className="booking-card-top">
                <div>
                  <span className="form-tag">RESERVATION</span>
                  <h3>Book Your Tickets</h3>
                  <p>Complete the information below to continue.</p>
                </div>

                <div className="booking-icon">
                  <i className="bi bi-ticket-perforated"></i>
                </div>
              </div>

              <form onSubmit={handleBooking}>
                <div className="booking-fields">
                  <div className="booking-field">
                    <label>Movie Selection</label>
                    <select
                      value={movie}
                      onChange={(e) => setMovie(e.target.value)}
                      required
                    >
                      <option value="">Select a movie</option>
                      <option value="Avengers">Avengers</option>
                      <option value="Spider-Man">Spider-Man</option>
                      <option value="Black Panther">Black Panther</option>
                      <option value="Fast and Furious">Fast and Furious</option>
                      <option value="The Batman">The Batman</option>
                    </select>
                  </div>

                  <div className="booking-field">
                    <label>Cinema Location</label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    >
                      <option value="">Select a cinema</option>
                      <option value="Main Cinema">Main Cinema</option>
                      <option value="IMAX Hall">IMAX Hall</option>
                      <option value="VIP Hall">VIP Hall</option>
                    </select>
                  </div>

                  <div className="booking-field">
                    <label>Choose Date</label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="booking-field">
                    <label>Preferred Showtime</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    >
                      <option value="">Select showtime</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="7:00 PM">7:00 PM</option>
                      <option value="9:00 PM">9:00 PM</option>
                    </select>
                  </div>

                  <div className="booking-field">
                    <label>Number of Tickets</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={tickets}
                      onChange={(e) => setTickets(Number(e.target.value))}
                      required
                    />
                  </div>
                </div>

                <div className="booking-form-bottom">
                  <p>
                    <i className="bi bi-shield-check"></i>
                    Review your booking details before continuing.
                  </p>

                  <button type="submit">
                    Continue Booking
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>

          <aside className="booking-sidebar">
            <div className="sidebar-image">
              <div className="sidebar-image-content">
                <span>THE BIG SCREEN EXPERIENCE</span>
                <h3>More Than Just A Movie.</h3>
                <p>
                  Experience incredible stories, amazing sound and unforgettable
                  moments.
                </p>
              </div>
            </div>

            <div className="sidebar-info">
              <h4>YOUR EXPERIENCE</h4>

              <div className="info-item">
                <i className="bi bi-camera-reels"></i>
                <div>
                  <h5>Latest Movies</h5>
                  <p>Discover exciting movies.</p>
                </div>
              </div>

              <div className="info-item">
                <i className="bi bi-display"></i>
                <div>
                  <h5>Premium Screens</h5>
                  <p>Enjoy movies on the big screen.</p>
                </div>
              </div>

              <div className="info-item">
                <i className="bi bi-ticket-perforated"></i>
                <div>
                  <h5>Easy Reservations</h5>
                  <p>Choose your preferred showtime.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="booking-bottom">
          <p>NEON IRIS CINEMA</p>
          <h3>Where Every Story Comes Alive.</h3>
        </div>
      </section>
    </div>
  );
};

export default BookTickets;
