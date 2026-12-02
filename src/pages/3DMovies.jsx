import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./3DMovies.css";
const movies3D = [
  {
    id: 1,
    title: "DOOMSDAY",
    genre: "Action | Sci-Fi",
    time: "2h 32m",
    rating: "13+",
    about: "Explosions fly at you. Heroes jump off the screen. This is the movie made for 3D.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbnsovPMBF6o1X-nXBpyFxsyaphIL_KVyYwYNg4pKAaw&s=10",
    tag: "In 3D Now",
    depth: "High Depth",
    price: "₦9,000",
  },
  {
    id: 2,
    title: "DUNE",
    genre: "Sci-Fi | Epic",
    time: "2h 55m",
    rating: "13+",
    about: "Sandstorms swirl around you. The desert comes alive in 3D.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq8iYP8a5RZKpDZ1j2z57hoytbN8fSzBwe_tbRZFRwnw&s",
    tag: "In 3D Now",
    depth: "High Depth",
    price: "₦9,000",
  },
  {
    id: 3,
    title: "CAT IN THE HAT",
    genre: "Family | Comedy",
    time: "1h 45m",
    rating: "PG",
    about: "Kids love it. The Cat jumps out of the screen. Balls, toys and chaos in 3D.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC_Ei92v9s7iUtUaDhOPCZ8xAWh9S6eKexhuUzj01uGQ&s=10",
    tag: "Best For Kids",
    depth: "Medium Depth",
    price: "₦6,500",
  },
  {
    id: 4,
    title: "RAMAYANA",
    genre: "Action | Mythology",
    time: "2h 40m",
    rating: "13+",
    about: "Arrows fly past you. Gods battle in front of you. Epic in 3D.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsz26qxOeEqUpc1WazDZfyyMORCsxGZFn8WUjgE-niCg&s=10",
    tag: "In 3D Now",
    depth: "High Depth",
    price: "₦9,000",
  },
  {
    id: 5,
    title: "STREET FIGHTER",
    genre: "Action",
    time: "2h 05m",
    rating: "13+",
    about: "Every punch lands in front of you. Feel the fight like you are in the ring.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgfUU1KsXAeTntz-pxhREpPaFQB6XxKhfj3rpLHOgDVw&s=10",
    tag: "Coming To 3D",
    depth: "Medium Depth",
    price: "₦9,000",
  },
  {
    id: 6,
    title: "GHOST SOLDIER",
    genre: "Action | War",
    time: "2h 10m",
    rating: "16+",
    about: "War feels real in 3D. You duck when bullets fly.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpL_senrsRXC7sIfuNieolVd3RdMuHOTMmMSivANZNHg&s=10",
    tag: "Coming To 3D",
    depth: "High Depth",
    price: "₦9,000",
  },
];

const showtimes = ["11:00 AM", "1:30 PM", "4:30 PM", "7:30 PM", "9:45 PM"];

function ThreeDMovies() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(1);
  const [selectedTime, setSelectedTime] = useState("7:30 PM");
  const [selectedDay, setSelectedDay] = useState("Weekend");
  const [seats, setSeats] = useState(2);
  const [booked, setBooked] = useState(false);

  const filtered = movies3D.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
    const matchFilter = filter === "All" || (filter === "Now" && m.tag === "In 3D Now") || (filter === "Kids" && m.title === "CAT IN THE HAT") || (filter === "Coming" && m.tag === "Coming To 3D");
    return matchSearch && matchFilter;
  });

  const selected = movies3D.find((m) => m.id === selectedMovie) || movies3D[0];
  const pricePer = selectedDay === "Weekend" ? 9000 : 7500;
  const total = pricePer * seats;

  return (
    <div className="three-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="3D Movies"
        subtitle="Movies that pop out of the screen. Free 3D glasses included."
        backgroundImage="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=1400&q=80"
      />

      {/* HERO */}
      <div className="three-hero">
        <div>
          <span className="three-badge">THE NEON IRIS - 3D</span>
          <h1>Movies That <span>Pop Out</span><br />Of The Screen.</h1>
          <p>Put on your 3D glasses. The movie comes to you. Action, magic and monsters - right in front of your face.</p>
          <div className="three-hero-stats">
            <div><b>Free</b><span>3D Glasses Included</span></div>
            <div><b>All Ages</b><span>Kids Love 3D</span></div>
            <div><b>6 Halls</b><span>3D Screens</span></div>
          </div>
          <div className="three-hero-btns">
            <button className="three-book-main" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>Book 3D Tickets</button>
            <button className="three-price-main" onClick={() => document.getElementById("movies").scrollIntoView({ behavior: "smooth" })}>See 3D Movies</button>
          </div>
        </div>
        <div className="three-hero-right">
          <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80" alt="3D Cinema" />
          <div className="three-float">
            <p>3D GLASSES INCLUDED</p>
            <span>You keep them or return them - your choice. Kids glasses available.</span>
          </div>
        </div>
      </div>

      {/* WHY 3D */}
      <div className="three-why">
        <h2>Why Watch In 3D</h2>
        <div className="three-perks">
          <div><span>01</span><h3>Action Comes Alive</h3><p>Explosions, fights and chases feel like they are happening in front of you.</p></div>
          <div><span>02</span><h3>Perfect For Kids</h3><p>Animation and family movies are 10x more fun in 3D. Kids will love it.</p></div>
          <div><span>03</span><h3>Free Glasses</h3><p>Every ticket includes 3D glasses. No extra cost. No wahala.</p></div>
          <div><span>04</span><h3>Clear Picture</h3><p>Our 3D is bright and clear. No headache. No blurry picture.</p></div>
        </div>
      </div>

      {/* MOVIES */}
      <div className="three-movies" id="movies">
        <div className="three-movies-top">
          <h2>Movies In 3D</h2>
          <input type="text" placeholder="Search Doomsday, Dune, Cat In The Hat..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="three-pills">
          <button className={filter === "All" ? "three-pill-active" : ""} onClick={() => setFilter("All")}>All 3D</button>
          <button className={filter === "Now" ? "three-pill-active" : ""} onClick={() => setFilter("Now")}>In 3D Now</button>
          <button className={filter === "Kids" ? "three-pill-active" : ""} onClick={() => setFilter("Kids")}>For Kids</button>
          <button className={filter === "Coming" ? "three-pill-active" : ""} onClick={() => setFilter("Coming")}>Coming To 3D</button>
        </div>

        <div className="three-grid">
          {filtered.map((m) => (
            <div className={`three-card ${selectedMovie === m.id ? "three-selected" : ""}`} key={m.id} onClick={() => setSelectedMovie(m.id)}>
              <div className="three-img-wrap">
                <img src={m.poster} alt={m.title} />
                <span className="three-tag">{m.tag}</span>
                <span className="three-depth">{m.depth}</span>
              </div>
              <div className="three-info">
                <h3>{m.title} - 3D</h3>
                <p className="three-genre">{m.genre} - {m.time} - {m.rating}</p>
                <p>{m.about}</p>
                <div className="three-bottom">
                  <span className="three-price">{m.price}</span>
                  <button>{selectedMovie === m.id ? "Selected" : "Select"}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="three-no">No movie found. Try Doomsday or Cat In The Hat.</p>}
      </div>

      {/* BOOKING */}
      <div className="three-booking" id="book">
        <h2>Book 3D - {selected.title}</h2>
        <p>{selected.genre} - {selected.time} - 3D glasses included</p>
        <div className="three-form">
          <div>
            <label>Movie</label>
            <select value={selectedMovie} onChange={(e) => setSelectedMovie(Number(e.target.value))}>
              {movies3D.map((m) => <option key={m.id} value={m.id}>{m.title} - 3D</option>)}
            </select>
          </div>
          <div>
            <label>Location</label>
            <select>
              <option>Lekki - 3D Hall</option>
              <option>Ikeja - 3D Hall</option>
              <option>Surulere - 3D Hall</option>
              <option>Abuja - 3D Hall</option>
            </select>
          </div>
          <div>
            <label>Day</label>
            <div className="three-day-toggle">
              <button className={selectedDay === "Weekday" ? "three-day-active" : ""} onClick={() => setSelectedDay("Weekday")}>Weekday - ₦7,500</button>
              <button className={selectedDay === "Weekend" ? "three-day-active" : ""} onClick={() => setSelectedDay("Weekend")}>Weekend - ₦9,000</button>
            </div>
          </div>
          <div>
            <label>Showtime</label>
            <div className="three-times">
              {showtimes.map((t) => (
                <button key={t} className={selectedTime === t ? "three-time-active" : ""} onClick={() => setSelectedTime(t)}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label>Seats</label>
            <div className="three-qty">
              <button onClick={() => setSeats(Math.max(1, seats - 1))}>-</button>
              <span>{seats}</span>
              <button onClick={() => setSeats(Math.min(10, seats + 1))}>+</button>
            </div>
          </div>
        </div>

        <div className="three-total">
          <div>
            <p>{selected.title} - 3D - {selectedTime} - {selectedDay}</p>
            <p className="three-total-big">Total: ₦{total.toLocaleString()} for {seats} seat{seats > 1 ? "s" : ""} + Free Glasses</p>
          </div>
          <button onClick={() => setBooked(true)}>Confirm 3D Booking</button>
        </div>

        {booked && (
          <div className="three-success">
            <h3>Done. 3D booking confirmed for {selected.title}.</h3>
            <p>{seats} seats - {selectedTime} - {selectedDay} - Total ₦{total.toLocaleString()}</p>
            <p>Pick up your 3D glasses at the door. Enjoy the show.</p>
            <button onClick={() => setBooked(false)}>Book Another</button>
          </div>
        )}
      </div>

      {/* PRICE NOTE */}
      <div className="three-note">
        <h3>3D Prices</h3>
        <p><b>Weekday:</b> Adult ₦7,500 - Child ₦5,500 &nbsp; | &nbsp; <b>Weekend:</b> Adult ₦9,000 - Child ₦6,500</p>
        <p>Glasses are included in the price. If you lose them, replacement is ₦1,000. Kids under 5 should not wear 3D glasses for long - ask our staff.</p>
      </div>
    </div>
  );
}

export default ThreeDMovies;