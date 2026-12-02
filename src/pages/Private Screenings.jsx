import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Private Screenings .css";

const halls = [
  {
    id: 1,
    name: "Lekki - Private Hall 1",
    seats: 40,
    price: 250000,
    desc: "Our most popular private hall. Perfect for birthdays and proposals.",
    features: "Recliner seats, private entrance, own waiter, cake table",
    tag: "Most Popular",
  },
  {
    id: 2,
    name: "Ikeja - Private Hall 2",
    seats: 30,
    price: 180000,
    desc: "Small and cozy. Great for family and close friends.",
    features: "Sofa seats, private entrance, popcorn bar",
    tag: "Cozy",
  },
  {
    id: 3,
    name: "Abuja - Private Hall 3",
    seats: 60,
    price: 350000,
    desc: "Biggest private hall. For weddings, launches, large parties.",
    features: "Stage, mic, projector for speeches, DJ booth, red carpet",
    tag: "Biggest Hall",
  },
  {
    id: 4,
    name: "Surulere - Private Hall 4",
    seats: 20,
    price: 120000,
    desc: "Smallest hall. Just you and your closest people.",
    features: "Sofa seats, private entrance, snacks bar",
    tag: "Small & Private",
  },
];

const extras = [
  { id: 1, name: "Popcorn + Drink for all", price: 3000, desc: "Per person" },
  { id: 2, name: "Birthday Cake + Decor", price: 50000, desc: "One-time" },
  { id: 3, name: "Propose Package", price: 75000, desc: "Flowers, ring slide on screen" },
  { id: 4, name: "Photo + Video", price: 60000, desc: "One photographer" },
];

function PrivateScreenings() {
  const [selectedHall, setSelectedHall] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [movie, setMovie] = useState("DOOMSDAY");
  const [guests, setGuests] = useState(20);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [booked, setBooked] = useState(false);

  const hall = halls.find((h) => h.id === selectedHall);

  const toggleExtra = (id) => {
    if (selectedExtras.includes(id)) {
      setSelectedExtras(selectedExtras.filter((e) => e !== id));
    } else {
      setSelectedExtras([...selectedExtras, id]);
    }
  };

  const extrasTotal = selectedExtras.reduce((sum, id) => {
    const ex = extras.find((e) => e.id === id);
    if (ex.id === 1) return sum + ex.price * guests;
    return sum + ex.price;
  }, 0);

  const total = hall.price + extrasTotal;

  const handleBook = () => {
    if (!name || !phone || !date) {
      alert("Please fill name, phone and date");
      return;
    }
    if (guests > hall.seats) {
      alert(`This hall fits only ${hall.seats} people. Pick a bigger hall or reduce guests.`);
      return;
    }
    setBooked(true);
  };

  return (
    <div className="private-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Private Screenings"
        subtitle="Your own private cinema. Just for you. No strangers."
        backgroundImage="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1400&q=80"
      />

      {/* HERO */}
      <div className="private-hero">
        <div>
          <span className="private-badge">THE NEON IRIS - PRIVATE SCREENINGS</span>
          <h1>Your Own <span>Private Cinema.</span><br />Just For You.</h1>
          <p>Rent a whole hall. No strangers. Just you and your people. Pick the movie, pick the food, we do the rest.</p>
          <div className="private-hero-btns">
            <button className="private-book-btn" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>Book Private Hall</button>
            <button className="private-price-btn" onClick={() => document.getElementById("halls").scrollIntoView({ behavior: "smooth" })}>See Halls</button>
          </div>
          <div className="private-stats">
            <div><b>20 - 60</b><span>Seats Per Hall</span></div>
            <div><b>Private</b><span>Entrance & Waiter</span></div>
            <div><b>Any Movie</b><span>New or Old</span></div>
          </div>
        </div>
        <div className="private-hero-right">
          <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80" alt="Private Cinema" />
          <div className="private-float">
            <p>PERFECT FOR BIRTHDAYS & PROPOSALS</p>
            <span>Propose on the big screen. We help you plan it.</span>
          </div>
        </div>
      </div>

      {/* HALLS */}
      <div className="private-section" id="halls">
        <h2>Pick Your Private Hall</h2>
        <div className="private-halls">
          {halls.map((h) => (
            <div className={`private-card ${selectedHall === h.id ? "private-selected" : ""}`} key={h.id} onClick={() => setSelectedHall(h.id)}>
              <span className="private-tag">{h.tag}</span>
              <h3>{h.name}</h3>
              <p className="private-price">₦{h.price.toLocaleString()} - Flat Rate</p>
              <p className="private-seats">Up to {h.seats} seats</p>
              <p className="private-desc">{h.desc}</p>
              <p className="private-features">{h.features}</p>
              <button className={selectedHall === h.id ? "private-select-active" : "private-select"}>
                {selectedHall === h.id ? "Selected" : "Select Hall"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* EXTRAS */}
      <div className="private-section">
        <h2>Add Extras (Optional)</h2>
        <div className="private-extras">
          {extras.map((ex) => (
            <div className={`private-extra ${selectedExtras.includes(ex.id) ? "private-extra-active" : ""}`} key={ex.id} onClick={() => toggleExtra(ex.id)}>
              <div>
                <h3>{ex.name}</h3>
                <p>{ex.desc}</p>
              </div>
              <div className="private-extra-right">
                <b>₦{ex.price.toLocaleString()}</b>
                <span>{selectedExtras.includes(ex.id) ? "Added" : "+ Add"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING */}
      <div className="private-booking" id="book">
        <h2>Book Private - {hall.name}</h2>
        <p>Flat rate ₦{hall.price.toLocaleString()} - Up to {hall.seats} seats</p>

        <div className="private-form">
          <div><label>Your Name</label><input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div><label>Phone / WhatsApp</label><input type="text" placeholder="0900 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div><label>Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label>Time</label>
            <select>
              <option>12:00 PM</option>
              <option>3:00 PM</option>
              <option>6:00 PM</option>
              <option>9:00 PM</option>
            </select>
          </div>
          <div><label>Movie</label>
            <select value={movie} onChange={(e) => setMovie(e.target.value)}>
              <option>DOOMSDAY</option>
              <option>FIVE FIGURINES</option>
              <option>CAT IN THE HAT</option>
              <option>RAMAYANA</option>
              <option>GHOST SOLDIER</option>
              <option>HOW TO ROB A BANK</option>
              <option>STREET FIGHTER</option>
              <option>Your Own Movie / Video</option>
            </select>
          </div>
          <div><label>Occasion</label>
            <select>
              <option>Birthday</option>
              <option>Proposal</option>
              <option>Anniversary</option>
              <option>Company Event</option>
              <option>Just For Fun</option>
            </select>
          </div>
        </div>

        <div className="private-guests">
          <label>How Many Guests? (Max {hall.seats})</label>
          <div className="private-guests-row">
            <div className="private-qty">
              <button onClick={() => setGuests(Math.max(1, guests - 1))}>-</button>
              <span>{guests} guests</span>
              <button onClick={() => setGuests(Math.min(60, guests + 1))}>+</button>
            </div>
            <span className={guests > hall.seats ? "private-warning" : "private-ok"}>
              {guests > hall.seats ? `Too many for this hall - pick bigger hall` : `Fits in ${hall.name}`}
            </span>
          </div>
        </div>

        <div className="private-total">
          <div>
            <p>{hall.name} - {movie} - {guests} guests</p>
            <p>Hall: ₦{hall.price.toLocaleString()} + Extras: ₦{extrasTotal.toLocaleString()}</p>
            <p className="private-total-big">Total: ₦{total.toLocaleString()}</p>
            <p className="private-total-small">Pay 50% to hold your date - balance on the day.</p>
          </div>
          <button onClick={handleBook}>Request Private Hall</button>
        </div>

        {booked && (
          <div className="private-success">
            <h3>Done. Private hall requested for {name}.</h3>
            <p>{hall.name} - {movie} - {guests} guests - Date: {date} - Total: ₦{total.toLocaleString()}</p>
            <p>We will call {phone} within 24 hours to confirm and plan your event.</p>
            <button onClick={() => setBooked(false)}>Book Another Hall</button>
          </div>
        )}
      </div>

      <div className="private-faq">
        <h3>Good To Know</h3>
        <p><b>Can I play my own video?</b> - Yes, proposal video, birthday video, wedding video - we play it before the movie.</p>
        <p><b>Can I bring cake?</b> - Yes, free. We even give you a cake table.</p>
        <p><b>How early to book?</b> - At least 3 days before. For weekends, book 1 week before.</p>
        <p><b>Urgent?</b> - Call 0900 123 4567. We can arrange in 24 hours if hall is free.</p>
      </div>
    </div>
  );
}

export default PrivateScreenings;