import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Locations.css";

const locations = [
  {
    id: 1,
    name: "The Neon Iris - Lekki",
    area: "Lekki",
    address: "Admiralty Way, Lekki Phase 1, Lagos",
    phone: "0900 123 4567",
    hours: "Open Daily: 10AM - 11PM",
    screens: 6,
    seats: "800 Seats",
    features: ["VIP Lounge", "IMAX", "Food Court", "Free Parking"],
    status: "Open Now",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    tag: "Flagship",
  },
  {
    id: 2,
    name: "The Neon Iris - Ikeja",
    area: "Ikeja",
    address: "Allen Avenue, Ikeja, Lagos",
    phone: "0900 123 4568",
    hours: "Open Daily: 10AM - 10PM",
    screens: 5,
    seats: "650 Seats",
    features: ["VIP Lounge", "3D", "Food Court", "Free Parking"],
    status: "Open Now",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80",
    tag: "Most Popular",
  },
  {
    id: 3,
    name: "The Neon Iris - Surulere",
    area: "Surulere",
    address: "Bode Thomas Street, Surulere, Lagos",
    phone: "0900 123 4569",
    hours: "Open Daily: 11AM - 10PM",
    screens: 4,
    seats: "500 Seats",
    features: ["VIP Lounge", "Food Court", "Free Parking"],
    status: "Open Now",
    img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    tag: "",
  },
  {
    id: 4,
    name: "The Neon Iris - Abuja",
    area: "Abuja",
    address: "Wuse 2, Aminu Kano Crescent, Abuja",
    phone: "0900 123 4570",
    hours: "Open Daily: 10AM - 11PM",
    screens: 5,
    seats: "600 Seats",
    features: ["VIP Lounge", "IMAX", "Food Court", "Free Parking"],
    status: "Open Now",
    img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    tag: "New",
  },
  {
    id: 5,
    name: "The Neon Iris - Port Harcourt",
    area: "Port Harcourt",
    address: "GRA Phase 2, Port Harcourt, Rivers",
    phone: "0900 123 4571",
    hours: "Open Daily: 11AM - 10PM",
    screens: 4,
    seats: "450 Seats",
    features: ["3D", "Food Court", "Free Parking"],
    status: "Coming Soon",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    tag: "Opening Dec 2026",
  },
  {
    id: 6,
    name: "The Neon Iris - Enugu",
    area: "Enugu",
    address: "Independence Layout, Enugu",
    phone: "0900 123 4572",
    hours: "Open Daily: 11AM - 10PM",
    screens: 3,
    seats: "350 Seats",
    features: ["Food Court", "Free Parking"],
    status: "Coming Soon",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80",
    tag: "Opening Jan 2027",
  },
];

function Locations() {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All");
  const [selected, setSelected] = useState(locations[0]);

  const filtered = locations.filter((l) => {
    const matchArea = area === "All" || l.area === area;
    const q = search.toLowerCase();
    const matchSearch = l.name.toLowerCase().includes(q) || l.area.toLowerCase().includes(q) || l.address.toLowerCase().includes(q);
    return matchArea && matchSearch;
  });

  return (
    <div className="loc-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Our Locations"
        subtitle="Find a Neon Iris cinema near you. 6 locations across Nigeria."
        backgroundImage="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1400&q=80"
      />

      <div className="loc-top">
        <div>
          <h1>Our Locations</h1>
          <p>Find a Neon Iris cinema near you. 6 locations across Nigeria.</p>
        </div>
        <span className="loc-badge">6 LOCATIONS</span>
      </div>

      {/* SEARCH */}
      <div className="loc-search-row">
        <input
          type="text"
          placeholder="Search Lekki, Ikeja, Abuja, Surulere..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="loc-pills">
          {["All", "Lekki", "Ikeja", "Surulere", "Abuja", "Port Harcourt", "Enugu"].map((a) => (
            <button key={a} className={area === a ? "loc-pill-active" : ""} onClick={() => setArea(a)}>{a}</button>
          ))}
        </div>
      </div>

      {/* FEATURED / SELECTED */}
      <div className="loc-featured">
        <img src={selected.img} alt={selected.name} />
        <div className="loc-featured-info">
          <div className="loc-featured-head">
            <span className="loc-featured-tag">{selected.tag || selected.area}</span>
            <span className={selected.status === "Open Now" ? "loc-open" : "loc-soon"}>{selected.status}</span>
          </div>
          <h2>{selected.name}</h2>
          <p className="loc-address">{selected.address}</p>
          <p className="loc-meta">{selected.screens} Screens - {selected.seats} - {selected.hours}</p>
          <p className="loc-phone">Call: {selected.phone}</p>
          <div className="loc-features">
            {selected.features.map((f) => <span key={f}>{f}</span>)}
          </div>
          <div className="loc-featured-btns">
            <button className="loc-book-btn">View Movies Here</button>
            <button className="loc-dir-btn">Get Directions</button>
          </div>
        </div>
      </div>

      <p className="loc-count">{filtered.length} locations found</p>

      {/* LIST */}
      <div className="loc-grid">
        {filtered.map((l) => (
          <div className={`loc-card ${selected.id === l.id ? "loc-selected" : ""}`} key={l.id} onClick={() => setSelected(l)}>
            <div className="loc-img-wrap">
              <img src={l.img} alt={l.name} />
              {l.tag && <span className="loc-tag">{l.tag}</span>}
              <span className={l.status === "Open Now" ? "loc-status-open" : "loc-status-soon"}>{l.status}</span>
            </div>
            <div className="loc-info">
              <h3>{l.name}</h3>
              <p className="loc-card-address">{l.address}</p>
              <p className="loc-card-hours">{l.hours}</p>
              <p className="loc-card-screens">{l.screens} Screens - {l.seats}</p>
              <div className="loc-card-features">
                {l.features.slice(0, 3).map((f) => <span key={f}>{f}</span>)}
              </div>
              <div className="loc-card-bottom">
                <span>{l.phone}</span>
                <button>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="loc-no">No location found. Try Lekki or Abuja.</p>}

      {/* HELP BOX */}
      <div className="loc-help">
        <h3>Not Sure Which One Is Closest?</h3>
        <p>Call us on <b>0900 123 4567</b> or send us a message on WhatsApp. We will tell you the closest cinema and what is showing there today.</p>
        <button>Contact Us</button>
      </div>
    </div>
  );
}

export default Locations;