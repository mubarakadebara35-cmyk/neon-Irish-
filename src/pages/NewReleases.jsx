import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./New Releases.css";

const movies = [
  {
    id: 1,
    title: "FIVE FIGURINES",
    release: "Nov 28, 2026",
    daysAgo: "2 days ago",
    time: "2h 15m",
    rating: "13+",
    genre: "Drama | Thriller",
    director: "Kunle Afolayan",
    cast: "Ramsey Nouah, Genevieve Nnaji, Funke Akindele",
    about: "Five strangers. One secret. The most talked about Nollywood movie this year.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfktrfdSP78XML6VNc1oR-0nrCwJ0hLvGtl3OxGdTH0A&s=10",
    tag: "Just Released",
    isNew: true,
  },
  {
    id: 2,
    title: "HOW TO ROB A BANK",
    release: "Nov 27, 2026",
    daysAgo: "3 days ago",
    time: "1h 58m",
    rating: "13+",
    genre: "Crime | Comedy",
    director: "Kemi Adesoye",
    cast: "Timini Egbuson, Bimbo Ademoye",
    about: "A plan that was supposed to be perfect. A crew that is anything but perfect.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s",
    tag: "New",
    isNew: true,
  },
  {
    id: 3,
    title: "CAT IN THE HAT",
    release: "Nov 26, 2026",
    daysAgo: "4 days ago",
    time: "1h 45m",
    rating: "PG",
    genre: "Family | Comedy",
    director: "Erica Rivinoja",
    cast: "Bill Hader, Xochitl Gomez",
    about: "The Cat is back. Chaos, fun and a house full of trouble. Perfect for kids.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68bWGw-32A9CvgZYBMXLHzk6dyb3HHxNQumlAL9Ac3Q&s=10",
    tag: "For Kids",
    isNew: true,
  },
  {
    id: 4,
    title: "GHOST SOLDIER",
    release: "Nov 25, 2026",
    daysAgo: "5 days ago",
    time: "2h 10m",
    rating: "16+",
    genre: "Action | War",
    director: "Jade Osiberu",
    cast: "Richard Mofe-Damijo, Kate Henshaw",
    about: "A soldier returns home to find his family in danger. He fights one last war.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUbeh85aeVO397NK0kjppjLMPQUELeMlMB4nnGk5csnQ&s=10",
    tag: "New",
    isNew: true,
  },
  {
    id: 5,
    title: "STREET FIGHTER",
    release: "Nov 21, 2026",
    daysAgo: "1 week ago",
    time: "2h 05m",
    rating: "13+",
    genre: "Action",
    director: "Kitao Sakurai",
    cast: "Andrew Koji, Noah Centineo, Callina Liang",
    about: "The world tournament is back. Only one fighter will stand at the end.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s",
    tag: "Action",
    isNew: false,
  },
  {
    id: 6,
    title: "NO FURY",
    release: "Nov 20, 2026",
    daysAgo: "1 week ago",
    time: "2h 00m",
    rating: "16+",
    genre: "Action | Thriller",
    director: "Femi Oyeniran",
    cast: "Sola Sobowale, Tobi Bakre",
    about: "She lost everything. Now she wants it all back - one fight at a time.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTHq-0tBUWqalU3sez5zynwrq-7oTUXzdgtYqLfW2lA&s=10",
    tag: "Nollywood",
    isNew: false,
  },
  {
    id: 7,
    title: "RAMAYANA",
    release: "Nov 19, 2026",
    daysAgo: "1 week ago",
    time: "2h 40m",
    rating: "13+",
    genre: "Action | Mythology",
    director: "Nitesh Tiwari",
    cast: "Ranbir Kapoor, Sai Pallavi, Yash",
    about: "The greatest epic ever told. A hero, a war, and a love that changed history.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOfKopX35dj_bYL4ZhlbCYS6v91sU20_VUoG5-JM678w&s=10",
    tag: "Epic",
    isNew: false,
  },
  {
    id: 8,
    title: "DOOMSDAY",
    release: "Nov 18, 2026",
    daysAgo: "1 week ago",
    time: "2h 32m",
    rating: "13+",
    genre: "Action | Sci-Fi",
    director: "Anthony Russo",
    cast: "Robert Downey Jr., Chris Evans, Pedro Pascal",
    about: "The Avengers face their darkest threat yet as a new villain rises.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbn_bCvwTeGztdvVFWBFy7q45FnzJd3b4z6qFfI7ku9A&s=10",
    tag: "Marvel",
    isNew: false,
  },
];

function NewReleases() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [booked, setBooked] = useState([]);

  const toggleBook = (id) => {
    if (booked.includes(id)) {
      setBooked(booked.filter((b) => b !== id));
    } else {
      setBooked([...booked, id]);
    }
  };

  const filtered = movies.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q) || m.cast.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
    const matchFilter = filter === "All" || (filter === "This Week" && m.isNew) || (filter === "Last Week" && !m.isNew);
    return matchSearch && matchFilter;
  });

  const latest = movies[0];

  return (
    <div className="new-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="New Releases"
        subtitle="Just out at The Neon Iris. Fresh from this week."
        backgroundImage="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1400&q=80"
      />

      <div className="new-top">
        <div>
          <h1>New Releases</h1>
          <p>Just out at The Neon Iris. Fresh from this week.</p>
        </div>
        <span className="new-badge">8 NEW THIS MONTH</span>
      </div>

      {/* FEATURED LATEST */}
      <div className="new-featured">
        <img src={latest.poster} alt={latest.title} />
        <div className="new-featured-info">
          <span className="new-featured-tag">LATEST RELEASE - {latest.release}</span>
          <h2>{latest.title}</h2>
          <p className="new-featured-meta">{latest.genre} - {latest.time} - {latest.rating}</p>
          <p className="new-featured-about">{latest.about}</p>
          <p className="new-featured-cast">Directed by {latest.director} - Starring {latest.cast}</p>
          <div className="new-featured-btns">
            <button className="new-book-main" onClick={() => toggleBook(latest.id)}>
              {booked.includes(latest.id) ? "Booked" : "Book Tickets"}
            </button>
            <button className="new-trailer-main">Watch Trailer</button>
          </div>
        </div>
        <div className="new-date-box">
          <span>RELEASED</span>
          <b>{latest.release}</b>
          <p>{latest.daysAgo}</p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="new-search-row">
        <input
          type="text"
          placeholder="Search Five Figurines, Cat In The Hat, Doomsday..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="new-pills">
          <button className={filter === "All" ? "new-pill-active" : ""} onClick={() => setFilter("All")}>All New</button>
          <button className={filter === "This Week" ? "new-pill-active" : ""} onClick={() => setFilter("This Week")}>This Week</button>
          <button className={filter === "Last Week" ? "new-pill-active" : ""} onClick={() => setFilter("Last Week")}>Last Week</button>
        </div>
      </div>

      <p className="new-count">{filtered.length} movies - {booked.length} booked</p>

      {/* GRID */}
      <div className="new-grid">
        {filtered.map((m) => (
          <div className="new-card" key={m.id}>
            <div className="new-img-wrap">
              <img src={m.poster} alt={m.title} />
              {m.isNew && <span className="new-label">NEW</span>}
              <span className="new-date">{m.release}</span>
            </div>
            <div className="new-info">
              <div className="new-title-row">
                <h3>{m.title}</h3>
                <span className="new-rating">{m.rating}</span>
              </div>
              <p className="new-genre">{m.genre} - {m.time}</p>
              <p className="new-ago">{m.daysAgo} - {m.tag}</p>
              <p className="new-about">{m.about}</p>
              <p className="new-director">Directed by {m.director}</p>
              <div className="new-actions">
                <button className={booked.includes(m.id) ? "new-booked" : "new-book"} onClick={() => toggleBook(m.id)}>
                  {booked.includes(m.id) ? "Booked" : "Book Tickets"}
                </button>
                <button className="new-trailer">Watch Trailer</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="new-no">No movie found. Try Five Figurines or Doomsday.</p>}

      <div className="new-note">
        <h3>New Every Week</h3>
        <p>We add new movies every Friday. Follow us or check Coming Soon to see what is next.</p>
      </div>
    </div>
  );
}

export default NewReleases;