import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Offers & Deals.css";

const offers = [
  {
    id: 1,
    title: "Student Discount",
    code: "STUDENT20",
    discount: "20% OFF",
    desc: "For students with a valid student ID. Valid Monday to Thursday, any movie.",
    detail: "Show your student ID at the counter or enter the code online. One ticket per ID.",
    tag: "Most Used",
    ends: "Ends Dec 31, 2026",
    cat: "Tickets",
  },
  {
    id: 2,
    title: "Buy 1 Get 1 Free - Tuesdays",
    code: "TUESDAYBOGO",
    discount: "BOGO",
    desc: "Buy one ticket on Tuesday, get the second one free. Same movie, same time.",
    detail: "Only on Tuesdays. Both tickets must be for the same show. Cannot combine with other offers.",
    tag: "Tuesday Only",
    ends: "Every Tuesday",
    cat: "Tickets",
  },
  {
    id: 3,
    title: "Family Combo Deal",
    code: "FAMILY25",
    discount: "25% OFF",
    desc: "4 tickets + 2 large popcorn + 4 drinks. Perfect for family movie day.",
    detail: "Valid for any family movie. Kids under 12 must be with an adult.",
    tag: "Family",
    ends: "Ends Jan 15, 2027",
    cat: "Combo",
  },
  {
    id: 4,
    title: "Date Night - Couple's VIP",
    code: "LOVE28",
    discount: "₦5,000 OFF",
    desc: "Couple's VIP Lounge for 2. Includes 2 meals, 2 drinks and dessert.",
    detail: "Valid Friday to Sunday. Book at least 1 day before. VIP Lounge only.",
    tag: "VIP",
    ends: "Ends Feb 14, 2027",
    cat: "VIP",
  },
  {
    id: 5,
    title: "Birthday Free Ticket",
    code: "BIRTHDAYFREE",
    discount: "FREE",
    desc: "It is your birthday month? Your ticket is on us. Bring a friend, they pay half.",
    detail: "Show your ID with your birthday. Valid for 1 free ticket in your birthday month.",
    tag: "Birthday",
    ends: "All Year",
    cat: "Tickets",
  },
  {
    id: 6,
    title: "Early Bird - Before 12PM",
    code: "EARLY15",
    discount: "15% OFF",
    desc: "All shows before 12PM are 15% off. Beat the crowd, pay less.",
    detail: "Valid for shows starting before 12PM, Monday to Friday.",
    tag: "Morning",
    ends: "All Year",
    cat: "Tickets",
  },
  {
    id: 7,
    title: "Food Combo - Popcorn + Drink",
    code: "SNACK5000",
    discount: "₦5,000 ONLY",
    desc: "Large popcorn + any drink for just ₦5,000. Normally ₦8,500.",
    detail: "Available at the food counter. Show the code at the counter.",
    tag: "Food",
    ends: "Ends Dec 25, 2026",
    cat: "Food",
  },
  {
    id: 8,
    title: "Loyalty - 5th Movie Free",
    code: "LOYAL5",
    discount: "FREE",
    desc: "Watch 4 movies with us, your 5th movie is free. We track it for you.",
    detail: "Sign up with your phone number. After 4 paid tickets, your 5th is free.",
    tag: "Loyalty",
    ends: "All Year",
    cat: "Tickets",
  },
];

function OffersAndDeals() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [claimed, setClaimed] = useState([]);
  const [copied, setCopied] = useState("");
  const [openId, setOpenId] = useState(null);

  const filtered = offers.filter((o) => {
    const matchCat = cat === "All" || o.cat === cat;
    const q = search.toLowerCase();
    const matchSearch = o.title.toLowerCase().includes(q) || o.desc.toLowerCase().includes(q) || o.code.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const claim = (id) => {
    if (claimed.includes(id)) {
      setClaimed(claimed.filter((c) => c !== id));
    } else {
      setClaimed([...claimed, id]);
    }
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div className="offers-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Offers & Deals"
        subtitle="Save money on tickets, food and VIP. No wahala."
        backgroundImage="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80"
      />

      <div className="offers-top">
        <div>
          <h1>Offers and Deals</h1>
          <p>Save money on tickets, food and VIP. No wahala.</p>
        </div>
        <span className="offers-badge">8 ACTIVE OFFERS</span>
      </div>

      {/* HERO OFFER */}
      <div className="offers-hero">
        <div>
          <span className="offers-hero-tag">OFFER OF THE WEEK</span>
          <h2>Buy 1 Get 1 Free - Every Tuesday</h2>
          <p>Bring a friend for free. Same movie, same time. Just use the code at checkout.</p>
          <div className="offers-hero-code">
            <span>TUESDAYBOGO</span>
            <button onClick={() => copyCode("TUESDAYBOGO")}>{copied === "TUESDAYBOGO" ? "Copied" : "Copy Code"}</button>
          </div>
          <p className="offers-hero-small">Valid every Tuesday. Ends soon - claim it now.</p>
        </div>
        <div className="offers-hero-right">
          <p className="offers-hero-big">BOGO</p>
          <p className="offers-hero-sub">Buy One Get One Free</p>
          <button className="offers-hero-btn" onClick={() => claim(2)}>{claimed.includes(2) ? "Claimed" : "Claim Offer"}</button>
        </div>
      </div>

      {/* SEARCH */}
      <div className="offers-search-row">
        <input
          type="text"
          placeholder="Search student, birthday, family, VIP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="offers-pills">
          {["All", "Tickets", "Combo", "VIP", "Food"].map((c) => (
            <button key={c} className={cat === c ? "offers-pill-active" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      <p className="offers-count">{filtered.length} offers found - {claimed.length} claimed</p>

      {/* OFFERS GRID */}
      <div className="offers-grid">
        {filtered.map((o) => (
          <div className="offer-card" key={o.id}>
            <div className="offer-head">
              <span className="offer-tag">{o.tag}</span>
              <span className="offer-ends">{o.ends}</span>
            </div>
            <h3>{o.title}</h3>
            <p className="offer-desc">{o.desc}</p>

            <div className="offer-code-box">
              <div>
                <span className="offer-code-label">PROMO CODE</span>
                <span className="offer-code">{o.code}</span>
              </div>
              <button onClick={() => copyCode(o.code)}>{copied === o.code ? "Copied" : "Copy"}</button>
            </div>

            <div className="offer-bottom">
              <span className="offer-discount">{o.discount}</span>
              <button className={claimed.includes(o.id) ? "offer-claimed" : "offer-claim"} onClick={() => claim(o.id)}>
                {claimed.includes(o.id) ? "Claimed" : "Claim Offer"}
              </button>
            </div>

            <button className="offer-details" onClick={() => setOpenId(openId === o.id ? null : o.id)}>
              {openId === o.id ? "Hide Details" : "See Details"}
            </button>
            {openId === o.id && <p className="offer-detail-text">{o.detail}</p>}
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="offers-no">No offer found. Try student or birthday.</p>}

      {/* HOW TO USE */}
      <div className="offers-how">
        <h3>How To Use An Offer</h3>
        <p><b>1.</b> Click Claim Offer - <b>2.</b> Copy the promo code - <b>3.</b> Paste it when you book tickets or show it at the counter. That is all.</p>
      </div>
    </div>
  );
}

export default OffersAndDeals;