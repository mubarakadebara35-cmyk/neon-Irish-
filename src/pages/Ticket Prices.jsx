import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Ticket Prices.css";

const prices = [
  { type: "Regular 2D - Adult", weekday: 5000, weekend: 6500, desc: "Standard seat, any regular movie", tag: "" },
  { type: "Regular 2D - Child (Under 12)", weekday: 3500, weekend: 4000, desc: "Must be with an adult", tag: "" },
  { type: "Regular 2D - Student", weekday: 4000, weekend: 5000, desc: "With valid student ID. Use code STUDENT20 for extra off", tag: "With ID" },
  { type: "3D Movie - Adult", weekday: 7500, weekend: 9000, desc: "Includes 3D glasses", tag: "Popular" },
  { type: "3D Movie - Child", weekday: 5500, weekend: 6500, desc: "Includes 3D glasses", tag: "" },
  { type: "IMAX - Adult", weekday: 12000, weekend: 14000, desc: "Biggest screen, best sound", tag: "Premium" },
  { type: "IMAX - Child", weekday: 9000, weekend: 10000, desc: "Biggest screen, best sound", tag: "" },
  { type: "VIP Lounge - Single", weekday: 15000, weekend: 15000, desc: "Recliner, popcorn + drink included", tag: "VIP" },
  { type: "VIP Lounge - Couple", weekday: 28000, weekend: 28000, desc: "2 seats, 2 meals + 2 drinks", tag: "VIP" },
];

const movies = [
  "FIVE FIGURINES",
  "DOOMSDAY",
  "RAMAYANA",
  "HOW TO ROB A BANK",
  "CAT IN THE HAT",
  "GHOST SOLDIER",
  "STREET FIGHTER",
  "NO FURY",
];

function TicketPrices() {
  const [movie, setMovie] = useState("FIVE FIGURINES");
  const [seat, setSeat] = useState(0);
  const [qty, setQty] = useState(2);
  const [day, setDay] = useState("weekday");
  const [showCalc, setShowCalc] = useState(false);

  const selectedPrice = day === "weekday" ? prices[seat].weekday : prices[seat].weekend;
  const total = selectedPrice * qty;
  const serviceFee = 500 * qty;
  const grandTotal = total + serviceFee;

  return (
    <div className="price-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Ticket Prices"
        subtitle="No hidden charges. What you see is what you pay."
        backgroundImage="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1400&q=80"
      />

      <div className="price-top">
        <div>
          <h1>Ticket Prices</h1>
          <p>No hidden charges. What you see is what you pay, plus ₦500 booking fee per ticket.</p>
        </div>
        <span className="price-badge">UPDATED FOR 2026</span>
      </div>

      {/* QUICK NOTE */}
      <div className="price-note">
        <div><b>Weekday</b><span>Mon - Thu</span></div>
        <div><b>Weekend</b><span>Fri - Sun + Holidays</span></div>
        <div><b>Morning Shows</b><span>Before 12PM - 15% OFF with EARLY15</span></div>
        <div><b>Tuesdays</b><span>Buy 1 Get 1 Free</span></div>
      </div>

      {/* PRICE TABLE */}
      <div className="price-section">
        <h2>All Ticket Prices</h2>
        <div className="price-table">
          <div className="price-head">
            <span>Ticket Type</span>
            <span>Weekday</span>
            <span>Weekend</span>
            <span></span>
          </div>
          {prices.map((p, i) => (
            <div className="price-row" key={p.type}>
              <div className="price-type">
                <b>{p.type} {p.tag && <span className="price-tag">{p.tag}</span>}</b>
                <p>{p.desc}</p>
              </div>
              <span className="price-amount">₦{p.weekday.toLocaleString()}</span>
              <span className="price-amount">₦{p.weekend.toLocaleString()}</span>
              <button onClick={() => { setSeat(i); setShowCalc(true); document.getElementById("calc").scrollIntoView({ behavior: "smooth" }); }}>
                Select
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CALCULATOR */}
      <div className="calc-box" id="calc">
        <h2>Calculate Your Total</h2>
        <p>Pick your movie, seat type and how many people.</p>

        <div className="calc-form">
          <div>
            <label>Movie</label>
            <select value={movie} onChange={(e) => setMovie(e.target.value)}>
              {movies.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label>Seat Type</label>
            <select value={seat} onChange={(e) => setSeat(Number(e.target.value))}>
              {prices.map((p, i) => <option key={p.type} value={i}>{p.type}</option>)}
            </select>
          </div>
          <div>
            <label>Day</label>
            <div className="day-toggle">
              <button className={day === "weekday" ? "day-active" : ""} onClick={() => setDay("weekday")}>Weekday</button>
              <button className={day === "weekend" ? "day-active" : ""} onClick={() => setDay("weekend")}>Weekend</button>
            </div>
          </div>
          <div>
            <label>How Many Tickets</label>
            <div className="qty-box">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
          </div>
        </div>

        <div className="calc-result">
          <div className="calc-left">
            <p className="calc-movie">{movie}</p>
            <p className="calc-detail">{prices[seat].type} - {qty} ticket{qty > 1 ? "s" : ""} - {day === "weekday" ? "Weekday" : "Weekend"}</p>
            <p className="calc-break">Tickets: ₦{selectedPrice.toLocaleString()} x {qty} = ₦{total.toLocaleString()}</p>
            <p className="calc-break">Booking fee: ₦500 x {qty} = ₦{serviceFee.toLocaleString()}</p>
          </div>
          <div className="calc-right">
            <span>TOTAL TO PAY</span>
            <b>₦{grandTotal.toLocaleString()}</b>
            <button onClick={() => { setShowCalc(true); alert(`Booking confirmed for ${movie} - ${qty} ticket(s) - Total ₦${grandTotal.toLocaleString()}. Show this at the counter.`); }}>
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="price-faq">
        <h3>Good To Know</h3>
        <p><b>Do kids pay?</b> - Kids under 3 enter free, no seat. Kids 3-12 pay child price.</p>
        <p><b>Can I get a refund?</b> - Yes, up to 2 hours before the show. After that, you can change the time.</p>
        <p><b>Do prices change for Coming Soon movies?</b> - No, same prices. Opening weekend is weekend price.</p>
        <p><b>Student discount?</b> - Yes, show your student ID and use code STUDENT20.</p>
      </div>
    </div>
  );
}

export default TicketPrices;