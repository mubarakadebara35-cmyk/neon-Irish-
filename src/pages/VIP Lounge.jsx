import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./VIP Lounge.css";

const packages = [
  {
    id: 1,
    name: "Single Recliner",
    price: "₦15,000",
    per: "per person",
    desc: "Perfect for a solo movie night.",
    features: ["Luxury recliner seat", "Free popcorn + drink", "Blanket & pillow", "Priority entry"],
    popular: false,
  },
  {
    id: 2,
    name: "Couple's Lounge",
    price: "₦28,000",
    per: "for 2 people",
    desc: "Best for date night. Two seats together.",
    features: ["2 recliner seats together", "2 meals + 2 drinks", "Dessert on us", "Private waiter", "Blanket & pillow"],
    popular: true,
  },
  {
    id: 3,
    name: "VIP Booth - Group of 4",
    price: "₦50,000",
    per: "for 4 people",
    desc: "Your own private booth for friends & family.",
    features: ["Private booth for 4", "Full food menu", "Unlimited drinks", "Dedicated waiter", "Free parking"],
    popular: false,
  },
];

const perks = [
  { num: "01", title: "Recliner Seats", text: "Full recline, leg rest, and your own side table." },
  { num: "02", title: "Food Brought To You", text: "Order from your seat. No queue, no stress." },
  { num: "03", title: "Private Lounge", text: "Relax before the movie with drinks and music." },
  { num: "04", title: "No Crowd", text: "Only 24 seats. Quiet, clean, and personal." },
];

function VIPLounge() {
  const [selected, setSelected] = useState(2);
  const [movie, setMovie] = useState("FIVE FIGURINES");
  const [date, setDate] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    if (!date) {
      alert("Please pick a date first");
      return;
    }
    setBooked(true);
  };

  return (
    <div className="vip-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="VIP Lounge"
        subtitle="Watch movies like a boss. Recliner seats, food to your seat."
        backgroundImage="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1400&q=80"
      />

      {/* HERO */}
      <div className="vip-hero">
        <div className="vip-hero-left">
          <span className="vip-badge">THE NEON IRIS - VIP LOUNGE</span>
          <h1>Watch Movies<br />Like A <span>Boss.</span></h1>
          <p>Recliner seats. Food to your seat. No crowd. No queue. Just you and the big screen.</p>
          <div className="vip-hero-btns">
            <button className="vip-book-btn" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>
              Book VIP Seat
            </button>
            <button className="vip-tour-btn">Take A Tour</button>
          </div>
          <div className="vip-stats">
            <div><b>24</b><span>VIP Seats Only</span></div>
            <div><b>4.9 / 5</b><span>2,100+ Reviews</span></div>
            <div><b>₦15k</b><span>Starting Price</span></div>
          </div>
        </div>
        <div className="vip-hero-right">
          <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80" alt="VIP Cinema" />
          <div className="vip-float-card">
            <p className="vip-float-title">TONIGHT IN VIP</p>
            <p className="vip-float-movie">FIVE FIGURINES - 7:30PM</p>
            <p className="vip-float-left">Only 6 seats left</p>
          </div>
        </div>
      </div>

      {/* PERKS */}
      <div className="vip-section">
        <h2>Why Everyone Loves VIP</h2>
        <p className="vip-section-sub">It is not just a movie. It is the full experience.</p>
        <div className="vip-perks">
          {perks.map((p) => (
            <div className="vip-perk" key={p.title}>
              <div className="vip-perk-num">{p.num}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT YOU GET */}
      <div className="vip-experience">
        <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80" alt="Cinema" />
        <div>
          <span className="vip-small-label">INSIDE THE LOUNGE</span>
          <h2>What You Get When You Book VIP</h2>
          <ul>
            <li>Free welcome drink on arrival</li>
            <li>Recliner seat with blanket</li>
            <li>Popcorn, shawarma, burgers and more to your seat</li>
            <li>Private toilet - no queue</li>
            <li>Free parking for VIP guests</li>
            <li>You can arrive 30 mins early and relax in the lounge</li>
          </ul>
          <p className="vip-note">Most people book Couple's Lounge for date night. It sells out fastest on Fridays.</p>
        </div>
      </div>

      {/* PRICING */}
      <div className="vip-section" id="book">
        <h2>Pick Your VIP Package</h2>
        <p className="vip-section-sub">No hidden charges. Food is included.</p>

        <div className="vip-prices">
          {packages.map((pkg) => (
            <div className={`vip-card ${pkg.popular ? "vip-popular" : ""} ${selected === pkg.id ? "vip-selected" : ""}`} key={pkg.id} onClick={() => setSelected(pkg.id)}>
              {pkg.popular && <span className="vip-popular-tag">MOST POPULAR</span>}
              <h3>{pkg.name}</h3>
              <p className="vip-price">{pkg.price}</p>
              <p className="vip-per">{pkg.per}</p>
              <p className="vip-desc">{pkg.desc}</p>
              <ul>
                {pkg.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button className={selected === pkg.id ? "vip-select-active" : "vip-select"}>
                {selected === pkg.id ? "Selected" : "Select Package"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING BOX */}
      <div className="vip-booking">
        <h2>Book Your VIP Seat</h2>
        <p>You selected: <b>{packages.find(p => p.id === selected).name} - {packages.find(p => p.id === selected).price}</b></p>

        <div className="vip-form">
          <div>
            <label>Movie</label>
            <select value={movie} onChange={(e) => setMovie(e.target.value)}>
              <option>FIVE FIGURINES</option>
              <option>DOOMSDAY</option>
              <option>RAMAYANA</option>
              <option>HOW TO ROB A BANK</option>
              <option>CAT IN THE HAT</option>
              <option>GHOST SOLDIER</option>
              <option>STREET FIGHTER</option>
              <option>NO FURY</option>
            </select>
          </div>
          <div>
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label>Time</label>
            <select>
              <option>4:45PM</option>
              <option>7:30PM</option>
              <option>9:00PM</option>
            </select>
          </div>
          <button className="vip-confirm" onClick={handleBook}>Confirm Booking</button>
        </div>

        {booked && (
          <div className="vip-success">
            <h3>Done. Your VIP seat is reserved.</h3>
            <p>{packages.find(p => p.id === selected).name} - {movie} - {date || "Today"} - Show this page at the VIP entrance.</p>
            <button onClick={() => setBooked(false)}>Book Another</button>
          </div>
        )}
      </div>

      {/* FAQ */}
      <div className="vip-faq">
        <h3>Quick Questions</h3>
        <p><b>Can I bring kids?</b> - Yes, kids love VIP. Under 5 enter free with a parent.</p>
        <p><b>Can I cancel?</b> - Yes, free cancellation up to 2 hours before the movie.</p>
        <p><b>Is food really included?</b> - Yes, popcorn + drink is included in all packages. Full menu in Couple and Booth.</p>
      </div>
    </div>
  );
}

export default VIPLounge;