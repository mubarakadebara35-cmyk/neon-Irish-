import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./IMAX .css";

const imaxMovies = [
  {
    id: 1,
    title: "DOOMSDAY",
    genre: "Action | Sci-Fi",
    time: "2h 32m",
    rating: "13+",
    about: "The Avengers face their darkest threat yet. In IMAX, every explosion shakes your seat.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQagh8ZKaT6Suge289ynK-TqF8XMr6SvlX3cJidJbiTGA&s=10",
    tag: "In IMAX Now",
    price: "₦14,000",
  },
  {
    id: 2,
    title: "DUNE",
    genre: "Sci-Fi | Epic",
    time: "2h 55m",
    rating: "13+",
    about: "Arrakis on the biggest screen in Nigeria. You will feel the desert wind.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-tB6mKBUAIIeFzp6lYOK6h1LOytH4qXGWWnXKCAjaSA&s=10",
    tag: "In IMAX Now",
    price: "₦14,000",
  },
  {
    id: 3,
    title: "RAMAYANA",
    genre: "Action | Mythology",
    time: "2h 40m",
    rating: "13+",
    about: "A war of gods and demons. Made for the IMAX screen.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWsL1aO0uv77pcm0tQUBBbFi9ykPIuKopTVjQPWSawng&s=10",
    tag: "In IMAX Now",
    price: "₦14,000",
  },
  {
    id: 4,
    title: "STREET FIGHTER",
    genre: "Action",
    time: "2h 05m",
    rating: "13+",
    about: "Every punch hits harder in IMAX. The tournament feels real.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9pcC3hRcoSEzxqcD5xqXLtt6GrAkPhqznDO_0Wh0wBQ&s=10",
    tag: "Coming To IMAX",
    price: "₦14,000",
  },
  {
    id: 5,
    title: "GHOST SOLDIER",
    genre: "Action | War",
    time: "2h 10m",
    rating: "16+",
    about: "War like you have never seen it. IMAX sound makes you feel inside the battle.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpL_senrsRXC7sIfuNieolVd3RdMuHOTMmMSivANZNHg&s=10",
    tag: "Coming To IMAX",
    price: "₦12,000",
  },
  {
    id: 6,
    title: "FIVE FIGURINES",
    genre: "Drama | Thriller",
    time: "2h 15m",
    rating: "13+",
    about: "The No.1 movie in Nigeria, now in IMAX. Every secret feels bigger.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREK-v_LBcZDdVwek0kNCs2M9Uhpw6CPa-1BfG7crnCxg&s=10",
    tag: "In IMAX Now",
    price: "₦14,000",
  },
];

const showtimes = ["10:30 AM", "1:00 PM", "4:00 PM", "7:00 PM", "9:30 PM"];

function IMAX() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(1);
  const [selectedTime, setSelectedTime] = useState("7:00 PM");
  const [selectedDay, setSelectedDay] = useState("Weekend");
  const [seats, setSeats] = useState(2);
  const [booked, setBooked] = useState(false);

  const filtered = imaxMovies.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
    const matchFilter = filter === "All" || (filter === "Now" && m.tag === "In IMAX Now") || (filter === "Coming" && m.tag === "Coming To IMAX");
    return matchSearch && matchFilter;
  });

  const selected = imaxMovies.find((m) => m.id === selectedMovie) || imaxMovies[0];
  const pricePer = selectedDay === "Weekend" ? 14000 : 12000;
  const total = pricePer * seats;

  return (
    <div className="imax-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="IMAX"
        subtitle="Feel it in IMAX. Not just watch it. Biggest screen in Nigeria."
        backgroundImage="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1400&q=80"
      />

      {/* HERO */}
      <div className="imax-hero">
        <div>
          <span className="imax-badge">THE NEON IRIS - IMAX</span>
          <h1>Feel It In <span>IMAX</span>.<br />Not Just Watch It.</h1>
          <p>Biggest screen in Nigeria. Sound you feel in your chest. Seats that make you forget you are in a cinema.</p>
          <div className="imax-hero-stats">
            <div><b>26m</b><span>Screen Width</span></div>
            <div><b>12.1</b><span>Surround Sound</span></div>
            <div><b>2x</b><span>Bigger Picture</span></div>
          </div>
          <div className="imax-hero-btns">
            <button className="imax-book-main" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>Book IMAX Tickets</button>
            <button className="imax-price-main" onClick={() => document.getElementById("movies").scrollIntoView({ behavior: "smooth" })}>See IMAX Movies</button>
          </div>
        </div>
        <div className="imax-hero-right">
          <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80" alt="IMAX Cinema" />
          <div className="imax-float">
            <p>ONLY AT LEKKI & ABUJA</p>
            <span>2 IMAX Screens - 400 Seats Each</span>
          </div>
        </div>
      </div>

      {/* WHY IMAX */}
      <div className="imax-why">
        <h2>Why IMAX Is Different</h2>
        <div className="imax-perks">
          <div><span>01</span><h3>Bigger Screen</h3><p>Screen fills your whole view. No black bars. No distraction.</p></div>
          <div><span>02</span><h3>Clearer Picture</h3><p>Crystal clear image. Even the smallest detail is sharp.</p></div>
          <div><span>03</span><h3>Louder Sound</h3><p>Sound from all sides. You hear footsteps behind you.</p></div>
          <div><span>04</span><h3>Better Seats</h3><p>Recliner seats with more legroom. Built for long movies.</p></div>
        </div>
      </div>

      {/* MOVIES */}
      <div className="imax-movies" id="movies">
        <div className="imax-movies-top">
          <h2>Movies In IMAX</h2>
          <input type="text" placeholder="Search Doomsday, Dune, Ramayana..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="imax-pills">
          <button className={filter === "All" ? "imax-pill-active" : ""} onClick={() => setFilter("All")}>All IMAX</button>
          <button className={filter === "Now" ? "imax-pill-active" : ""} onClick={() => setFilter("Now")}>In IMAX Now</button>
          <button className={filter === "Coming" ? "imax-pill-active" : ""} onClick={() => setFilter("Coming")}>Coming To IMAX</button>
        </div>

        <div className="imax-grid">
          {filtered.map((m) => (
            <div className={`imax-card ${selectedMovie === m.id ? "imax-selected" : ""}`} key={m.id} onClick={() => setSelectedMovie(m.id)}>
              <div className="imax-img-wrap">
                <img src={m.poster} alt={m.title} />
                <span className="imax-tag">{m.tag}</span>
              </div>
              <div className="imax-info">
                <h3>{m.title}</h3>
                <p className="imax-genre">{m.genre} - {m.time} - {m.rating}</p>
                <p>{m.about}</p>
                <div className="imax-bottom">
                  <span className="imax-price">{m.price}</span>
                  <button>{selectedMovie === m.id ? "Selected" : "Select"}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="imax-no">No movie found. Try Doomsday or Dune.</p>}
      </div>

      {/* BOOKING */}
      <div className="imax-booking" id="book">
        <h2>Book IMAX - {selected.title}</h2>
        <p>{selected.genre} - {selected.time} - Only at Lekki & Abuja</p>
        <div className="imax-form">
          <div>
            <label>Movie</label>
            <select value={selectedMovie} onChange={(e) => setSelectedMovie(Number(e.target.value))}>
              {imaxMovies.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
            </select>
          </div>
          <div>
            <label>Location</label>
            <select>
              <option>Lekki - IMAX Hall 1</option>
              <option>Abuja - IMAX Hall 2</option>
            </select>
          </div>
          <div>
            <label>Day</label>
            <div className="imax-day-toggle">
              <button className={selectedDay === "Weekday" ? "imax-day-active" : ""} onClick={() => setSelectedDay("Weekday")}>Weekday - ₦12,000</button>
              <button className={selectedDay === "Weekend" ? "imax-day-active" : ""} onClick={() => setSelectedDay("Weekend")}>Weekend - ₦14,000</button>
            </div>
          </div>
          <div>
            <label>Showtime</label>
            <div className="imax-times">
              {showtimes.map((t) => (
                <button key={t} className={selectedTime === t ? "imax-time-active" : ""} onClick={() => setSelectedTime(t)}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label>Seats</label>
            <div className="imax-qty">
              <button onClick={() => setSeats(Math.max(1, seats - 1))}>-</button>
              <span>{seats}</span>
              <button onClick={() => setSeats(Math.min(10, seats + 1))}>+</button>
            </div>
          </div>
        </div>

        <div className="imax-total">
          <div>
            <p>{selected.title} - {selectedTime} - {selectedDay}</p>
            <p className="imax-total-big">Total: ₦{total.toLocaleString()} for {seats} seat{seats > 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => setBooked(true)}>Confirm IMAX Booking</button>
        </div>

        {booked && (
          <div className="imax-success">
            <h3>Done. IMAX booking confirmed for {selected.title}.</h3>
            <p>{seats} seats - {selectedTime} - {selectedDay} - Total ₦{total.toLocaleString()}</p>
            <p>Show this at the Lekki / Abuja counter.</p>
            <button onClick={() => setBooked(false)}>Book Another</button>
          </div>
        )}
      </div>

      {/* PRICE NOTE */}
      <div className="imax-note">
        <h3>IMAX Prices</h3>
        <p><b>Weekday:</b> Adult ₦12,000 - Child ₦9,000 &nbsp; | &nbsp; <b>Weekend:</b> Adult ₦14,000 - Child ₦10,000</p>
        <p>IMAX is only at Lekki and Abuja. Regular movies at other locations are same price as normal tickets.</p>
      </div>
    </div>
  );
}

export default IMAX;