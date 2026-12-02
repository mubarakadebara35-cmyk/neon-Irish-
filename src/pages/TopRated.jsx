import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Top Rated.css";

const movies = [
  {
    id: 1,
    title: "FIVE FIGURINES",
    rating: 9.2,
    votes: "12,400 votes",
    time: "2h 15m",
    genre: "Drama | Thriller",
    director: "Kunle Afolayan",
    cast: "Ramsey Nouah, Genevieve Nnaji, Funke Akindele",
    about: "Five strangers. One secret. A story that will stay with you long after the credits.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ92MYKQD2y_RajBgptu_h13kmTb6mThJwUE9rDRk38Uw&s=10",
    rank: 1,
    tag: "No.1 This Week",
  },
  {
    id: 2,
    title: "DUNE",
    rating: 9.0,
    votes: "18,900 votes",
    time: "2h 55m",
    genre: "Sci-Fi | Epic",
    director: "Denis Villeneuve",
    cast: "Timothee Chalamet, Zendaya, Florence Pugh",
    about: "Paul Atreides returns to Arrakis for the final war. The desert will decide who rules.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsDqE20IdhCtNpqD_Go46mhKfyKAoIBrKe5xF0HEChNA&s=10",
    rank: 2,
    tag: "Epic",
  },
  {
    id: 3,
    title: "RAMAYANA",
    rating: 8.9,
    votes: "9,800 votes",
    time: "2h 40m",
    genre: "Action | Mythology",
    director: "Nitesh Tiwari",
    cast: "Ranbir Kapoor, Sai Pallavi, Yash",
    about: "The greatest epic ever told. A hero, a war, and a love that changed history.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWjicyzVbWOf64Q2KUegEN6m4qPfojyBrbZXIE9YZjWg&s=10",
    rank: 3,
    tag: "Must Watch",
  },
  {
    id: 4,
    title: "DOOMSDAY",
    rating: 8.8,
    votes: "15,200 votes",
    time: "2h 32m",
    genre: "Action | Sci-Fi",
    director: "Anthony Russo",
    cast: "Robert Downey Jr., Chris Evans, Pedro Pascal",
    about: "The Avengers face their darkest threat yet as a new villain rises.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaT6IHyHfx89hyFLymUyZRrgbvUOur2LlhsPLN7IxjA&s=10",
    rank: 4,
    tag: "Marvel",
  },
  {
    id: 5,
    title: "GHOST SOLDIER",
    rating: 8.7,
    votes: "7,400 votes",
    time: "2h 10m",
    genre: "Action | War",
    director: "Jade Osiberu",
    cast: "Richard Mofe-Damijo, Kate Henshaw",
    about: "A soldier returns home to find his family in danger. He fights one last war.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSopNdSJPIO8mqyKb_S0cWbO8VsykDcnopxFNqVMxgB_w&s",
    rank: 5,
    tag: "Nollywood",
  },
  {
    id: 6,
    title: "HOW TO ROB A BANK",
    rating: 8.5,
    votes: "6,100 votes",
    time: "1h 58m",
    genre: "Crime | Comedy",
    director: "Kemi Adesoye",
    cast: "Timini Egbuson, Bimbo Ademoye",
    about: "A plan that was supposed to be perfect. A crew that is anything but perfect.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s",
    rank: 6,
    tag: "Funny",
  },
  {
    id: 7,
    title: "STREET FIGHTER",
    rating: 8.4,
    votes: "8,300 votes",
    time: "2h 05m",
    genre: "Action",
    director: "Kitao Sakurai",
    cast: "Andrew Koji, Noah Centineo, Callina Liang",
    about: "The world tournament is back. Only one fighter will stand at the end.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s",
    rank: 7,
    tag: "Action",
  },
  {
    id: 8,
    title: "NO FURY",
    rating: 8.2,
    votes: "4,900 votes",
    time: "2h 00m",
    genre: "Action | Thriller",
    director: "Femi Oyeniran",
    cast: "Sola Sobowale, Tobi Bakre",
    about: "She lost everything. Now she wants it all back - one fight at a time.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTHq-0tBUWqalU3sez5zynwrq-7oTUXzdgtYqLfW2lA&s=10",
    rank: 8,
    tag: "Nollywood",
  },
];

function TopRated() {
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("All");
  const [sort, setSort] = useState("rating");
  const [watchlist, setWatchlist] = useState([]);

  const toggleWatchlist = (id) => {
    if (watchlist.includes(id)) {
      setWatchlist(watchlist.filter((w) => w !== id));
    } else {
      setWatchlist([...watchlist, id]);
    }
  };

  const filtered = movies
    .filter((m) => {
      const q = search.toLowerCase();
      const matchSearch = m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q) || m.cast.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
      const matchRating = minRating === "All" || m.rating >= Number(minRating);
      return matchSearch && matchRating;
    })
    .sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "votes") return b.votes.localeCompare(a.votes);
      if (sort === "title") return a.title.localeCompare(b.title);
      return a.rank - b.rank;
    });

  const top = movies[0];

  return (
    <div className="top-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Top Rated"
        subtitle="The highest rated movies by real viewers at The Neon Iris"
        backgroundImage="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1400&q=80"
      />

      <div className="top-head">
        <div>
          <h1>Top Rated</h1>
          <p>The highest rated movies by real viewers at The Neon Iris.</p>
        </div>
        <span className="top-badge">BASED ON 78,000+ VOTES</span>
      </div>

      {/* FEATURED NO.1 */}
      <div className="top-featured">
        <div className="top-rank-big">#1</div>
        <img src={top.poster} alt={top.title} />
        <div className="top-featured-info">
          <span className="top-featured-tag">{top.tag} - {top.rating} / 10</span>
          <h2>{top.title}</h2>
          <p className="top-featured-meta">{top.genre} - {top.time} - {top.votes}</p>
          <p className="top-featured-about">{top.about}</p>
          <p className="top-featured-cast">Directed by {top.director} - Starring {top.cast}</p>
          <div className="top-featured-btns">
            <button className="top-book-btn">Book Tickets</button>
            <button className="top-watch-btn" onClick={() => toggleWatchlist(top.id)}>
              {watchlist.includes(top.id) ? "Saved to Watchlist" : "Add to Watchlist"}
            </button>
          </div>
        </div>
        <div className="top-rating-box">
          <span>RATING</span>
          <b>{top.rating}</b>
          <p>/ 10</p>
          <small>{top.votes}</small>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="top-search-row">
        <input
          type="text"
          placeholder="Search Five Figurines, Dune, Ramayana..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="top-filters">
          <div className="top-pills">
            <button className={minRating === "All" ? "top-pill-active" : ""} onClick={() => setMinRating("All")}>All Ratings</button>
            <button className={minRating === "8.5" ? "top-pill-active" : ""} onClick={() => setMinRating("8.5")}>8.5+</button>
            <button className={minRating === "8.8" ? "top-pill-active" : ""} onClick={() => setMinRating("8.8")}>8.8+</button>
            <button className={minRating === "9" ? "top-pill-active" : ""} onClick={() => setMinRating("9")}>9.0+</button>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="rating">Sort: Highest Rating</option>
            <option value="votes">Sort: Most Votes</option>
            <option value="title">Sort: A - Z</option>
          </select>
        </div>
      </div>

      <p className="top-count">{filtered.length} movies - {watchlist.length} in your watchlist</p>

      {/* LIST */}
      <div className="top-list">
        {filtered.map((m) => (
          <div className="top-row" key={m.id}>
            <div className="top-rank">#{m.rank}</div>
            <img src={m.poster} alt={m.title} />
            <div className="top-info">
              <div className="top-title-row">
                <h2>{m.title}</h2>
                <span className="top-tag">{m.tag}</span>
              </div>
              <p className="top-genre">{m.genre} - {m.time}</p>
              <p>Directed By {m.director}</p>
              <p>Starring {m.cast}</p>
              <p className="top-about">{m.about}</p>
              <div className="top-actions">
                <button className="top-book-small">Book Tickets</button>
                <button className={watchlist.includes(m.id) ? "top-watch-active" : "top-watch-small"} onClick={() => toggleWatchlist(m.id)}>
                  {watchlist.includes(m.id) ? "Saved" : "Add to Watchlist"}
                </button>
              </div>
            </div>
            <div className="top-score">
              <span>RATING</span>
              <b>{m.rating}</b>
              <p>/ 10</p>
              <small>{m.votes}</small>
              <div className="top-bar"><div style={{ width: `${m.rating * 10}%` }}></div></div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="top-no">No movie found. Try Dune or Five Figurines.</p>}
    </div>
  );
}

export default TopRated;