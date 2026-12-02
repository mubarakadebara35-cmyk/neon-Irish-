import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Special Events.css";

const events = [
  {
    id: 1,
    title: "Movie Premiere Night",
    cat: "Premiere",
    price: "From ₦500,000",
    desc: "Red carpet, photographers, VIP guests. Launch your movie in style.",
    detail: "Includes red carpet, 2 screens for 4 hours, VIP lounge, press area, 50 VIP tickets, and full staff.",
    capacity: "Up to 300 guests",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    tag: "Most Booked",
  },
  {
    id: 2,
    title: "School Trip / Excursion",
    cat: "School",
    price: "From ₦3,500 per student",
    desc: "Bring your whole school. Educational movies, guided tour, lunch included.",
    detail: "Includes movie ticket, popcorn + drink, lunch pack, tour of projection room, and 1 free teacher ticket for every 10 students.",
    capacity: "20 - 300 students",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80",
    tag: "For Schools",
  },
  {
    id: 3,
    title: "Corporate Event / Team Night",
    cat: "Corporate",
    price: "From ₦250,000",
    desc: "End of year party, product launch, or team bonding. Private hall for your company.",
    detail: "Includes private hall, projector for presentations, food and drinks, DJ, and dedicated event manager.",
    capacity: "Up to 200 guests",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    tag: "For Companies",
  },
  {
    id: 4,
    title: "Private Screening",
    cat: "Private",
    price: "From ₦120,000",
    desc: "Rent a whole hall just for you and your people. Pick any movie.",
    detail: "Includes full hall for 3 hours, popcorn + drinks for all guests, private waiter, and your name on the screen.",
    capacity: "Up to 100 guests",
    img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    tag: "Private Hall",
  },
  {
    id: 5,
    title: "Proposal / Date Night Screening",
    cat: "Private",
    price: "From ₦80,000",
    desc: "Propose in a cinema. Private screening, flowers, and your love story on screen.",
    detail: "Includes 2 VIP seats, flowers, champagne or juice, private waiter, custom video on screen, and photographer.",
    capacity: "2 - 20 guests",
    img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    tag: "Romantic",
  },
  {
    id: 6,
    title: "Church / Community Screening",
    cat: "Community",
    price: "From ₦150,000",
    desc: "Faith movies, community films, charity screenings. Big hall, big impact.",
    detail: "Includes hall for 3 hours, discounted tickets for members, sound system for speeches, and stage for announcements.",
    capacity: "Up to 250 guests",
    img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    tag: "Community",
  },
];

function SpecialEvents() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("50");
  const [openId, setOpenId] = useState(null);
  const [booked, setBooked] = useState(false);

  const filtered = events.filter((e) => {
    const matchCat = cat === "All" || e.cat === cat;
    const q = search.toLowerCase();
    const matchSearch = e.title.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const handleBook = () => {
    if (!name || !phone || !date) {
      alert("Please fill your name, phone and date");
      return;
    }
    setBooked(true);
  };

  const selectedEvent = events.find((e) => e.id === selected);

  return (
    <div className="event-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Special Events"
        subtitle="More than movies. Host your big day at The Neon Iris."
        backgroundImage="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1400&q=80"
      />

      <div className="event-top">
        <div>
          <h1>Special Events</h1>
          <p>More than movies. Host your big day at The Neon Iris.</p>
        </div>
        <span className="event-badge">6 EVENT TYPES</span>
      </div>

      {/* SEARCH */}
      <div className="event-search-row">
        <input
          type="text"
          placeholder="Search premiere, school, corporate, proposal..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="event-pills">
          {["All", "Premiere", "School", "Corporate", "Private", "Community"].map((c) => (
            <button key={c} className={cat === c ? "event-pill-active" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      <p className="event-count">{filtered.length} events found</p>

      {/* GRID */}
      <div className="event-grid">
        {filtered.map((e) => (
          <div className={`event-card ${selected === e.id ? "event-selected" : ""}`} key={e.id} onClick={() => setSelected(e.id)}>
            <div className="event-img-wrap">
              <img src={e.img} alt={e.title} />
              {e.tag && <span className="event-tag">{e.tag}</span>}
              <span className="event-cat">{e.cat}</span>
            </div>
            <div className="event-info">
              <h3>{e.title}</h3>
              <p className="event-capacity">{e.capacity}</p>
              <p>{e.desc}</p>
              <div className="event-bottom">
                <span className="event-price">{e.price}</span>
                <button className={selected === e.id ? "event-select-active" : "event-select"}>
                  {selected === e.id ? "Selected" : "Select"}
                </button>
              </div>
              <button className="event-details" onClick={(ev) => { ev.stopPropagation(); setOpenId(openId === e.id ? null : e.id); }}>
                {openId === e.id ? "Hide Details" : "See What Is Included"}
              </button>
              {openId === e.id && <p className="event-detail-text">{e.detail}</p>}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="event-no">No event found. Try school or premiere.</p>}

      {/* BOOKING */}
      <div className="event-booking">
        <h2>Book Your Event</h2>
        <p>You selected: <b>{selectedEvent.title} - {selectedEvent.price}</b></p>

        <div className="event-form">
          <div><label>Your Name / Organisation</label><input type="text" placeholder="e.g. XYZ School" value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div><label>Phone / WhatsApp</label><input type="text" placeholder="0900 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div><label>Event Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label>Number of Guests</label><input type="number" value={guests} onChange={(e) => setGuests(e.target.value)} /></div>
          <div><label>Location</label>
            <select>
              <option>Lekki - Flagship</option>
              <option>Ikeja</option>
              <option>Surulere</option>
              <option>Abuja</option>
            </select>
          </div>
          <div><label>Event Type</label>
            <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>
              {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
            </select>
          </div>
        </div>

        <div className="event-note">
          <p><b>What happens next?</b> We will call you within 24 hours to confirm price, hall and decorations. No payment now - just reserve your date.</p>
        </div>

        <button className="event-confirm" onClick={handleBook}>Request Booking</button>

        {booked && (
          <div className="event-success">
            <h3>Done. Request received for {name}.</h3>
            <p>{selectedEvent.title} - {guests} guests - Date: {date} - We will call {phone} within 24 hours.</p>
            <button onClick={() => setBooked(false)}>Book Another Event</button>
          </div>
        )}
      </div>

      {/* WHY US */}
      <div className="event-why">
        <h3>Why Host With Us</h3>
        <p><b>1.</b> Dedicated event manager - <b>2.</b> Free parking - <b>3.</b> Food, drinks and DJ available - <b>4.</b> Big screen for your videos and presentations.</p>
        <p>For urgent bookings, call <b>0900 123 4567</b>.</p>
      </div>
    </div>
  );
}

export default SpecialEvents;