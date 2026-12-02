import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Showtimes .css";

const movies = [
  {
    id: 1,
    title: "FIVE FIGURINES",
    genre: "Drama | Thriller",
    time: "2h 15m",
    rating: "13+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn5FVTlxocICTHYX98tllyRhh-FQ6jnVxBOvdN-b-olg&s=10",
    formats: ["2D", "VIP"],
    times: ["10:00 AM", "12:30 PM", "3:00 PM", "5:45 PM", "8:30 PM"],
  },
  {
    id: 2,
    title: "DOOMSDAY",
    genre: "Action | Sci-Fi",
    time: "2h 32m",
    rating: "13+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaT6IHyHfx89hyFLymUyZRrgbvUOur2LlhsPLN7IxjA&s=10",
    formats: ["2D", "3D", "IMAX", "VIP"],
    times: ["10:30 AM", "1:00 PM", "4:00 PM", "7:00 PM", "9:30 PM"],
  },
  {
    id: 3,
    title: "CAT IN THE HAT",
    genre: "Family | Comedy",
    time: "1h 45m",
    rating: "PG",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68bWGw-32A9CvgZYBMXLHzk6dyb3HHxNQumlAL9Ac3Q&s=10",
    formats: ["2D", "3D"],
    times: ["10:15 AM", "12:15 PM", "2:15 PM", "4:15 PM", "6:15 PM"],
  },
  {
    id: 4,
    title: "HOW TO ROB A BANK",
    genre: "Crime | Comedy",
    time: "1h 58m",
    rating: "13+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s",
    formats: ["2D", "VIP"],
    times: ["11:00 AM", "1:30 PM", "4:00 PM", "6:30 PM", "9:00 PM"],
  },
  {
    id: 5,
    title: "RAMAYANA",
    genre: "Action | Mythology",
    time: "2h 40m",
    rating: "13+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQgg8z3RRRxlijY3WbFkFxFwn2YUyOSut3QWwUMsEcw&s=10",
    formats: ["2D", "3D", "IMAX"],
    times: ["10:00 AM", "1:15 PM", "4:30 PM", "8:00 PM"],
  },
  {
    id: 6,
    title: "GHOST SOLDIER",
    genre: "Action | War",
    time: "2h 10m",
    rating: "16+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUbeh85aeVO397NK0kjppjLMPQUELeMlMB4nnGk5csnQ&s=10",
    formats: ["2D", "3D"],
    times: ["11:30 AM", "2:00 PM", "5:00 PM", "8:15 PM"],
  },
  {
    id: 7,
    title: "STREET FIGHTER",
    genre: "Action",
    time: "2h 05m",
    rating: "13+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s",
    formats: ["2D", "3D"],
    times: ["12:00 PM", "2:30 PM", "5:30 PM", "8:45 PM"],
  },
  {
    id: 8,
    title: "NO FURY",
    genre: "Action | Thriller",
    time: "2h 00m",
    rating: "16+",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTHq-0tBUWqalU3sez5zynwrq-7oTUXzdgtYqLfW2lA&s=10",
    formats: ["2D"],
    times: ["11:15 AM", "1:45 PM", "4:15 PM", "7:15 PM", "9:45 PM"],
  },
];

const dates = [
  { day: "Today", date: "Mon, Nov 30", label: "TODAY" },
  { day: "Tue", date: "Dec 1", label: "" },
  { day: "Wed", date: "Dec 2", label: "" },
  { day: "Thu", date: "Dec 3", label: "" },
  { day: "Fri", date: "Dec 4", label: "WEEKEND" },
  { day: "Sat", date: "Dec 5", label: "WEEKEND" },
  { day: "Sun", date: "Dec 6", label: "WEEKEND" },
];

function Showtimes() {
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("Lekki");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedFormatBook, setSelectedFormatBook] = useState("2D");
  const [seats, setSeats] = useState(2);
  const [booked, setBooked] = useState(false);

  const filtered = movies.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
    const matchFormat = selectedFormat === "All" || m.formats.includes(selectedFormat);
    return matchSearch && matchFormat;
  });

  const handleSelectTime = (movie, time, format) => {
    setSelectedMovie(movie);
    setSelectedTime(time);
    setSelectedFormatBook(format);
    setBooked(false);
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  };

  const priceMap = { "2D": 5000, "3D": 7500, IMAX: 12000, VIP: 15000 };
  const price = priceMap[selectedFormatBook] || 5000;
  const total = price * seats;

  return (
    <div className="show-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Showtimes"
        subtitle="Pick a date, pick a movie, pick your time."
        backgroundImage="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&q=80"
      />

      <div className="show-top">
        <div>
          <h1>Showtimes</h1>
          <p>Pick a date, pick a movie, pick your time.</p>
        </div>
        <span className="show-badge">8 MOVIES TODAY</span>
      </div>

      {/* DATE PICKER */}
      <div className="show-dates">
        {dates.map((d, i) => (
          <button key={d.date} className={selectedDate === i ? "show-date-active" : ""} onClick={() => setSelectedDate(i)}>
            <span className="show-date-day">{d.day}</span>
            <span className="show-date-date">{d.date}</span>
            {d.label && <span className="show-date-label">{d.label}</span>}
          </button>
        ))}
      </div>

      {/* FILTERS */}
      <div className="show-filters">
        <input type="text" placeholder="Search Five Figurines, Doomsday, Cat In The Hat..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
          <option>Lekki</option>
          <option>Ikeja</option>
          <option>Surulere</option>
          <option>Abuja</option>
        </select>
        <div className="show-format-pills">
          {["All", "2D", "3D", "IMAX", "VIP"].map((f) => (
            <button key={f} className={selectedFormat === f ? "show-format-active" : ""} onClick={() => setSelectedFormat(f)}>{f}</button>
          ))}
        </div>
      </div>

      <p className="show-count">{filtered.length} movies at {selectedLocation} - {dates[selectedDate].day}, {dates[selectedDate].date}</p>

      {/* LIST */}
      <div className="show-list">
        {filtered.map((m) => (
          <div className="show-row" key={m.id}>
            <img src={m.poster} alt={m.title} />
            <div className="show-info">
              <div className="show-title-row">
                <h2>{m.title}</h2>
                <span className="show-rating">{m.rating}</span>
              </div>
              <p className="show-genre">{m.genre} - {m.time}</p>
              <p className="show-location">{selectedLocation} - {dates[selectedDate].date}</p>
              <div className="show-formats">
                {m.formats.map((f) => <span key={f} className={f === "IMAX" ? "show-format-imax" : f === "VIP" ? "show-format-vip" : ""}>{f}</span>)}
              </div>
              <div className="show-times">
                {m.times.map((t) => (
                  <button key={t} onClick={() => handleSelectTime(m, t, m.formats[0])}>{t}</button>
                ))}
              </div>
              <p className="show-hint">Tap a time to book - First show 10:00 AM, Last show 9:45 PM</p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="show-no">No movie found. Try Doomsday or Five Figurines.</p>}

      {/* BOOKING */}
      <div className="show-booking" id="book">
        {selectedMovie ? (
          <>
            <h2>Book - {selectedMovie.title}</h2>
            <p>{selectedLocation} - {dates[selectedDate].day}, {dates[selectedDate].date} - {selectedTime} - {selectedFormatBook}</p>
            <div className="show-book-form">
              <div>
                <label>Format</label>
                <div className="show-book-formats">
                  {selectedMovie.formats.map((f) => (
                    <button key={f} className={selectedFormatBook === f ? "show-book-format-active" : ""} onClick={() => setSelectedFormatBook(f)}>{f} - ₦{priceMap[f].toLocaleString()}</button>
                  ))}
                </div>
              </div>
              <div>
                <label>Seats</label>
                <div className="show-qty">
                  <button onClick={() => setSeats(Math.max(1, seats - 1))}>-</button>
                  <span>{seats}</span>
                  <button onClick={() => setSeats(Math.min(10, seats + 1))}>+</button>
                </div>
              </div>
            </div>
            <div className="show-total">
              <div>
                <p>{selectedMovie.title} - {selectedTime} - {selectedFormatBook}</p>
                <p className="show-total-big">Total: ₦{total.toLocaleString()} for {seats} seat{seats > 1 ? "s" : ""}</p>
              </div>
              <button onClick={() => setBooked(true)}>Confirm Booking</button>
            </div>
            {booked && (
              <div className="show-success">
                <h3>Done. Booking confirmed for {selectedMovie.title}.</h3>
                <p>{seats} seats - {selectedTime} - {selectedFormatBook} - {selectedLocation} - {dates[selectedDate].date} - Total ₦{total.toLocaleString()}</p>
                <button onClick={() => setBooked(false)}>Book Another</button>
              </div>
            )}
          </>
        ) : (
          <>
            <h2>Pick A Showtime To Book</h2>
            <p>Tap any time above - like 7:00 PM for DOOMSDAY - and it will appear here to book.</p>
          </>
        )}
      </div>

      <div className="show-note">
        <h3>Good To Know</h3>
        <p><b>Arrive early:</b> Come 20 minutes before your show. Doors close 10 minutes after start.</p>
        <p><b>IMAX:</b> Only at Lekki & Abuja. 3D glasses included with 3D tickets.</p>
      </div>
    </div>
  );
}

export default Showtimes;