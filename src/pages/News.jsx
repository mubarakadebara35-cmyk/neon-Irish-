import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./News .css";

const news = [
  {
    id: 1,
    title: "FIVE FIGURINES Breaks Record - 1 Million Tickets Sold",
    cat: "Box Office",
    date: "Nov 29, 2026",
    author: "By Neon Iris Team",
    excerpt: "Five Figurines is now the biggest Nollywood movie of the year. 1 million tickets sold in just 2 weeks. Thank you Lagos for showing up.",
    content: "Five Figurines has officially crossed 1 million tickets sold. It is the fastest Nollywood movie to reach this number. Director Kunle Afolayan thanked fans on Instagram. The movie is still showing at all locations. Book early - weekend shows sell out fast.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    tag: "Breaking",
  },
  {
    id: 2,
    title: "New IMAX Hall Opens In Abuja Next Month",
    cat: "Cinema News",
    date: "Nov 28, 2026",
    author: "By Neon Iris Team",
    excerpt: "Abuja is getting its second IMAX screen. Bigger screen, better sound, 400 new seats. Opening December 15.",
    content: "We are opening a second IMAX hall in Abuja on December 15. It will be the biggest screen in Northern Nigeria. Opening week tickets are already on sale. First 100 buyers get free popcorn.",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80",
    tag: "New",
  },
  {
    id: 3,
    title: "DOOMSDAY Is Coming - Avengers Return To The Big Screen",
    cat: "Coming Soon",
    date: "Nov 27, 2026",
    author: "By Chiamaka O.",
    excerpt: "The wait is over. DOOMSDAY hits cinemas this week. Robert Downey Jr. returns as the villain everyone is talking about.",
    content: "DOOMSDAY is the most anticipated movie of the year. Early reviews say it is the best Marvel movie in 5 years. It will be available in 2D, 3D, IMAX and VIP. Book IMAX early - those seats go first.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    tag: "Hot",
  },
  {
    id: 4,
    title: "Student Discount Now 20% Off On Weekdays",
    cat: "Offers",
    date: "Nov 26, 2026",
    author: "By Neon Iris Team",
    excerpt: "Students, this one is for you. Show your student ID and get 20% off any weekday movie. Yes, even 3D.",
    content: "From now on, students get 20% off Monday to Thursday with a valid student ID. Show it at the counter. Offer does not apply on weekends or IMAX. Bring your friends - group of 10+ gets extra discount.",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80",
    tag: "Offer",
  },
  {
    id: 5,
    title: "CAT IN THE HAT - Best Family Movie This Year?",
    cat: "Review",
    date: "Nov 25, 2026",
    author: "By Tobi A.",
    excerpt: "We took 20 kids to see Cat In The Hat in 3D. They laughed from start to finish. Here is our honest review.",
    content: "Cat In The Hat is funny, colorful and perfect for kids aged 4-12. The 3D version is worth it - kids kept reaching out to touch the screen. Parents will enjoy it too. 4.5 out of 5 stars from us.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    tag: "Review",
  },
  {
    id: 6,
    title: "RAMAYANA Trailer Gets 50 Million Views In 24 Hours",
    cat: "Box Office",
    date: "Nov 24, 2026",
    author: "By Neon Iris Team",
    excerpt: "Ramayana is breaking the internet. The trailer got 50 million views in one day. It is coming to our cinemas in IMAX.",
    content: "Ramayana is the biggest Indian epic ever made. The trailer broke records on YouTube. It will show in 2D, 3D and IMAX at The Neon Iris. Book early for opening weekend.",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    tag: "Trending",
  },
];

function News() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = news.filter((n) => {
    const q = search.toLowerCase();
    const matchSearch = n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q) || n.cat.toLowerCase().includes(q);
    const matchFilter = filter === "All" || n.cat === filter;
    return matchSearch && matchFilter;
  });

  const featured = news[0];

  return (
    <div className="news-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="News & Updates"
        subtitle="Box office, new cinemas, offers and reviews - all from The Neon Iris."
        backgroundImage="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=80"
      />

      <div className="news-top">
        <div>
          <h1>News & Updates</h1>
          <p>Box office, new cinemas, offers and reviews - all from The Neon Iris.</p>
        </div>
        <span className="news-badge">UPDATED DAILY</span>
      </div>

      {/* FEATURED */}
      {!search && filter === "All" && (
        <div className="news-featured" onClick={() => setSelected(featured)}>
          <img src={featured.image} alt={featured.title} />
          <div className="news-featured-info">
            <span className="news-featured-tag">{featured.tag} - {featured.cat}</span>
            <h2>{featured.title}</h2>
            <p className="news-featured-meta">{featured.date} - {featured.author}</p>
            <p className="news-featured-excerpt">{featured.excerpt}</p>
            <button>Read Full Story</button>
          </div>
        </div>
      )}

      {/* SEARCH + FILTER */}
      <div className="news-search">
        <input type="text" placeholder="Search Five Figurines, IMAX, Student Discount..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="news-pills">
          {["All", "Box Office", "Cinema News", "Coming Soon", "Offers", "Review"].map((c) => (
            <button key={c} className={filter === c ? "news-pill-active" : ""} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
      </div>

      <p className="news-count">{filtered.length} stories</p>

      {/* GRID */}
      <div className="news-grid">
        {filtered.map((n) => (
          <div className="news-card" key={n.id} onClick={() => setSelected(n)}>
            <img src={n.image} alt={n.title} />
            <div className="news-card-info">
              <div className="news-card-top">
                <span className="news-cat">{n.cat}</span>
                <span className="news-date">{n.date}</span>
              </div>
              <h3>{n.title}</h3>
              <p>{n.excerpt}</p>
              <span className="news-read">Read Story - {n.author}</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="news-no">No news found. Try Five Figurines or IMAX.</p>}

      {/* MODAL */}
      {selected && (
        <div className="news-modal-bg" onClick={() => setSelected(null)}>
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.title} />
            <div className="news-modal-info">
              <span className="news-modal-tag">{selected.tag} - {selected.cat}</span>
              <h2>{selected.title}</h2>
              <p className="news-modal-meta">{selected.date} - {selected.author}</p>
              <p>{selected.excerpt}</p>
              <p>{selected.content}</p>
              <div className="news-modal-btns">
                <button onClick={() => setSelected(null)}>Close</button>
                <button className="news-modal-book">Book Tickets</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="news-note">
        <h3>Want News First?</h3>
        <p>Follow us on Instagram @neoniris.ng or join our WhatsApp channel. We post new movies, offers and behind-the-scenes every week.</p>
      </div>
    </div>
  );
}

export default News;