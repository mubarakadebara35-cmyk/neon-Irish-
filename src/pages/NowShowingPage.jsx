import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./NowShowingPage.css";

const movies = [
  {
    id: 1,
    title: "FIVE FIGURINES",
    time: "2h 15m",
    rating: "15+",
    genre: "Drama | Thriller",
    director: "Akay Mason",
    cast: "Odunlade Adekola, Bimbo Akintola, Uche Montanna, Wunmi Toriola",
    year: "2026",
    about:
      "In a world where power can silence the truth, a tragic cover-up sparks a haunting spiral of guilt, fear and consequences.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ92MYKQD2y_RajBgptu_h13kmTb6mThJwUE9rDRk38Uw&s=10",
    shows: ["4:45PM", "7:30PM", "9:00PM"],
    tag: "Nollywood Hit",
  },
  {
    id: 3,
    title: "RAMAYANA",
    time: "2h 48m",
    rating: "PG",
    genre: "Epic | Fantasy",
    director: "Nitesh Tiwari",
    cast: "Ranbir Kapoor, Sai Pallavi, Yash",
    year: "2026",
    about:
      "The timeless epic of Lord Rama, his exile, and his battle against Ravana to rescue Sita.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWjicyzVbWOf64Q2KUegEN6m4qPfojyBrbZXIE9YZjWg&s=10",
    shows: ["12:00PM", "3:45PM", "7:15PM"],
    tag: "Family Favourite",
  },
  {
    id: 4,
    title: "HOW TO ROB A BANK",
    time: "1h 56m",
    rating: "16+",
    genre: "Crime | Comedy",
    director: "Jide Kene",
    cast: "Timini Egbuson, Nancy Isime, Deyemi Okanlawon",
    year: "2026",
    about:
      "Three broke friends plan the perfect bank heist, but nothing goes as planned when the police show up early.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s",
    shows: ["1:15PM", "4:00PM", "7:45PM"],
    tag: "New Release",
  },
  {
    id: 5,
    title: "CAT IN THE HAT",
    time: "1h 42m",
    rating: "PG",
    genre: "Animation | Family",
    director: "Alessandro Carloni",
    cast: "Bill Hader, Xochitl Gomez, Matt Berry",
    year: "2026",
    about:
      "The Cat in the Hat turns a boring rainy day into the wildest adventure two kids have ever had.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68bWGw-32A9CvgZYBMXLHzk6dyb3HHxNQumlAL9Ac3Q&s=10",
    shows: ["10:30AM", "12:45PM", "3:00PM", "5:15PM"],
    tag: "For Kids",
  },
  {
    id: 6,
    title: "GHOST SOLDIER",
    time: "2h 08m",
    rating: "18+",
    genre: "Action | War",
    director: "Tope Oshin",
    cast: "Tobi Bakre, Femi Adebayo, Genoveva Umeh",
    year: "2026",
    about:
      "A soldier presumed dead returns home to find his family in danger, and no one believes he is alive.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSopNdSJPIO8mqyKb_S0cWbO8VsykDcnopxFNqVMxgB_w&s",
    shows: ["2:00PM", "5:30PM", "8:45PM"],
    tag: "Trending",
  },
  {
    id: 7,
    title: "STREET FIGHTER",
    time: "2h 01m",
    rating: "13+",
    genre: "Action | Martial Arts",
    director: "Kitao Sakurai",
    cast: "Andrew Koji, Noah Centineo, Jason Momoa",
    year: "2026",
    about:
      "Ryu, Ken and Chun-Li enter the world tournament, but a shadow organisation is pulling the strings.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s",
    shows: ["12:15PM", "3:30PM", "6:45PM", "9:15PM"],
    tag: "Must Watch",
  },
  {
    id: 8,
    title: "NO FURY",
    time: "1h 49m",
    rating: "16+",
    genre: "Action | Thriller",
    director: "Daniel Kaluuya",
    cast: "John Boyega, Wunmi Mosaku, Idris Elba",
    year: "2026",
    about:
      "A former boxer tries to leave his violent past behind, but the streets of London will not let him go.",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTHq-0tBUWqalU3sez5zynwrq-7oTUXzdgtYqLfW2lA&s=10",
    shows: ["1:45PM", "4:30PM", "8:00PM"],
    tag: "Critics Choice",
  },
];

function NowShowingPage() {
  const [search, setSearch] = useState("");
  const [showMore, setShowMore] = useState(null);

  const filtered = movies.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.cast.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q)
    );
  });

  const featured = movies[0];

  return (
    <div className="now-page">
      {/* FIXED: Use backgroundImage NOT image */}
      <PageBanner
        title="Now Showing"
        subtitle="Book your favourite movies at The Neon Iris"
        backgroundImage="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
      />

      {/* Top Bar */}
      <div className="top-bar">
        <div>
          <h1>Now Showing</h1>
          <p>At The Neon Iris • Today</p>
        </div>
        <span className="today-badge">TODAY</span>
      </div>

      {/* Featured - Five Figurines */}
      <div className="featured">
        <img src={featured.poster} alt={featured.title} />
        <div className="featured-info">
          <span className="featured-tag">{featured.tag}</span>
          <h2>{featured.title}</h2>
          <p className="featured-meta">{featured.genre} • {featured.time} • {featured.rating}</p>
          <p className="featured-about">{featured.about}</p>
          <div className="featured-btns">
            <button className="book-main">Book Tickets</button>
            <button className="trailer-main">▶ Watch Trailer</button>
          </div>
          <p className="featured-cast">Starring {featured.cast}</p>
        </div>
      </div>

      {/* Search */}
      <div className="search-row">
        <input
          type="text"
          placeholder="Search Five Figurines, Doomsday, Ramayana..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-pills">
          <button onClick={() => setSearch("")}>All</button>
          <button onClick={() => setSearch("Action")}>Action</button>
          <button onClick={() => setSearch("Family")}>Family</button>
          <button onClick={() => setSearch("Drama")}>Drama</button>
        </div>
      </div>

      <p className="count">{filtered.length} movies showing</p>

      {filtered.length === 0 && <p className="no-result">No movie found. Try Doomsday or Ramayana.</p>}

      <div className="movie-list">
        {filtered.map((m) => (
          <div className="movie-row" key={m.id}>
            <div className="poster-wrap">
              <img src={m.poster} alt={m.title} />
              <span className="poster-tag">{m.tag}</span>
            </div>

            <div className="movie-info">
              <div className="title-row">
                <h2>{m.title}</h2>
                <span className="rating">{m.rating}</span>
              </div>
              <p className="genre">{m.genre} • {m.time}</p>
              <p>Directed By {m.director}</p>
              <p>Starring {m.cast}</p>
              <p>({m.year})</p>
              <p className="about">{m.about}</p>

              <div className="actions">
                <button className="trailer">▶ Play Trailer</button>
                <button className="more" onClick={() => setShowMore(showMore === m.id ? null : m.id)}>
                  {showMore === m.id ? "Hide Times" : "More Performances"}
                </button>
              </div>
              {showMore === m.id && <p className="all-times">All showtimes: {m.shows.join("  •  ")}</p>}
            </div>

            <div className="showtimes">
              {m.shows.slice(0, 3).map((t) => (
                <div className="show" key={t}>
                  <span>2D</span>
                  <button>{t}</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NowShowingPage;