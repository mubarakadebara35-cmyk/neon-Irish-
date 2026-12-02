import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./ComingSoonPage.css";

const movies = [
  {
    id: 1,
    title: "DOOMSDAY",
    date: "Dec 18, 2026",
    daysLeft: "18 Days To Go",
    time: "2h 32m",
    rating: "13+",
    genre: "Action | Sci-Fi",
    director: "Anthony Russo",
    cast: "Robert Downey Jr., Chris Evans, Pedro Pascal",
    about:
      "The Avengers face their darkest threat yet as a new villain rises and the multiverse begins to collapse.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaT6IHyHfx89hyFLymUyZRrgbvUOur2LlhsPLN7IxjA&s=10",
    tag: "Most Anticipated",
  },
  {
    id: 2,
    title: "THE FOUR",
    date: "Jan 15, 2027",
    daysLeft: "46 Days To Go",
    time: "2h 10m",
    rating: "13+",
    genre: "Action | Adventure",
    director: "Matt Shakman",
    cast: "Pedro Pascal, Vanessa Kirby, Joseph Quinn, Ebon Moss-Bachrach",
    about:
      "Four strangers gain powers after a failed experiment and must learn to work as a family to save the world.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuQlw0algfUwDAchxGT-OXPtHKuwq8P8CSdy6vg411ow&s",
    tag: "Marvel",
  },
  {
    id: 3,
    title: "JUMANJI: OPEN WORLD",
    date: "Dec 25, 2026",
    daysLeft: "25 Days To Go",
    time: "2h 05m",
    rating: "PG",
    genre: "Adventure | Comedy",
    director: "Jake Kasdan",
    cast: "Dwayne Johnson, Kevin Hart, Jack Black, Karen Gillan",
    about:
      "This time the game escapes into the real world. The jungle is now in the city, and there is no pause button.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlo-vYPW0cdt22KMsNenBVc_sQ-mHYHMdNdGUsVG4PMA&s=10",
    tag: "Christmas Release",
  },
  {
    id: 4,
    title: "DUNE",
    date: "Dec 18, 2026",
    daysLeft: "18 Days To Go",
    time: "2h 55m",
    rating: "13+",
    genre: "Sci-Fi | Epic",
    director: "Denis Villeneuve",
    cast: "Timothee Chalamet, Zendaya, Florence Pugh",
    about:
      "Paul Atreides returns to Arrakis for the final war. The desert will decide who rules the universe.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLuoI22vytuaCgCDbshm1I-VDjdQA-1BL8xT-1fWjyww&s",
    tag: "Epic Finale",
  },
];

function ComingSoonPage() {
  const [search, setSearch] = useState("");
  const [notified, setNotified] = useState([]);

  const filtered = movies.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.cast.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q)
    );
  });

  const toggleNotify = (id) => {
    if (notified.includes(id)) {
      setNotified(notified.filter((n) => n !== id));
    } else {
      setNotified([...notified, id]);
    }
  };

  const featured = movies[0];

  return (
    <div className="soon-page">
      {/* ===== BANNER ADDED HERE - TOP OF PAGE ===== */}
      <PageBanner
        title="Coming Soon"
        subtitle="Be the first to see them at The Neon Iris"
        backgroundImage="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1400&q=80"
      />

      <div className="soon-top">
        <div>
          <h1>Coming Soon</h1>
          <p>Movies coming to The Neon Iris</p>
        </div>
        <span className="soon-badge">COMING SOON</span>
      </div>

      {/* Featured */}
      <div className="soon-featured">
        <img src={featured.poster} alt={featured.title} />
        <div className="soon-featured-info">
          <span className="soon-featured-tag">{featured.tag} • {featured.date}</span>
          <h2>{featured.title}</h2>
          <p className="soon-featured-meta">{featured.genre} • {featured.time} • {featured.rating}</p>
          <p className="soon-featured-about">{featured.about}</p>
          <div className="soon-featured-btns">
            <button className="notify-main" onClick={() => toggleNotify(featured.id)}>
              {notified.includes(featured.id) ? "✓ You Will Be Notified" : "🔔 Notify Me"}
            </button>
            <button className="trailer-main">▶ Watch Trailer</button>
          </div>
          <p className="soon-featured-cast">Starring {featured.cast}</p>
        </div>
      </div>

      {/* Search */}
      <div className="soon-search-row">
        <input
          type="text"
          placeholder="Search Doomsday, Dune, Jumanji, The Four..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="soon-pills">
          <button onClick={() => setSearch("")}>All</button>
          <button onClick={() => setSearch("Action")}>Action</button>
          <button onClick={() => setSearch("Sci-Fi")}>Sci-Fi</button>
          <button onClick={() => setSearch("Adventure")}>Adventure</button>
        </div>
      </div>

      <p className="soon-count">{filtered.length} movies coming soon</p>

      {filtered.length === 0 && <p className="soon-no">No movie found. Try Dune or Jumanji.</p>}

      <div className="soon-list">
        {filtered.map((m) => (
          <div className="soon-row" key={m.id}>
            <div className="soon-poster-wrap">
              <img src={m.poster} alt={m.title} />
              <span className="soon-date">{m.date}</span>
            </div>

            <div className="soon-info">
              <div className="soon-title-row">
                <h2>{m.title}</h2>
                <span className="soon-rating">{m.rating}</span>
              </div>
              <p className="soon-genre">{m.genre} • {m.time}</p>
              <p className="soon-days">{m.daysLeft} • Releases {m.date}</p>
              <p>Directed By {m.director}</p>
              <p>Starring {m.cast}</p>
              <p className="soon-about">{m.about}</p>

              <div className="soon-actions">
                <button
                  className={notified.includes(m.id) ? "notify-active" : "notify"}
                  onClick={() => toggleNotify(m.id)}
                >
                  {notified.includes(m.id) ? "✓ Notified" : "🔔 Notify Me"}
                </button>
                <button className="soon-trailer">▶ Play Trailer</button>
              </div>
            </div>

            <div className="soon-right">
              <span className="soon-tag">{m.tag}</span>
              <p className="soon-release-label">RELEASES</p>
              <p className="soon-release-date">{m.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComingSoonPage;