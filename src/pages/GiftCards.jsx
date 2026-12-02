import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./GiftCards .css";

const amounts = [5000, 10000, 15000, 20000, 30000, 50000];
const designs = [
  { id: 1, name: "Classic Purple", bg: "#7c3aed", text: "THE NEON IRIS" },
  { id: 2, name: "Movie Night", bg: "#111111", text: "MOVIE NIGHT" },
  { id: 3, name: "Birthday", bg: "#ffaa00", text: "HAPPY BIRTHDAY" },
  { id: 4, name: "Love", bg: "#e11d48", text: "DATE NIGHT" },
];

function GiftCard() {
  const [amount, setAmount] = useState(10000);
  const [custom, setCustom] = useState("");
  const [design, setDesign] = useState(1);
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Enjoy a movie on me!");
  const [qty, setQty] = useState(1);
  const [bought, setBought] = useState(false);

  const finalAmount = custom ? Number(custom) : amount;
  const total = finalAmount * qty;
  const selectedDesign = designs.find((d) => d.id === design);

  const handleBuy = () => {
    if (!recipient || !sender || !email) {
      alert("Please fill recipient name, your name and email");
      return;
    }
    if (!finalAmount || finalAmount < 1000) {
      alert("Amount must be at least ₦1,000");
      return;
    }
    setBought(true);
  };

  return (
    <div className="gift-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Gift Cards"
        subtitle="Give someone a movie night. They pick the movie, we handle the popcorn."
        backgroundImage="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1400&q=80"
      />

      <div className="gift-top">
        <div>
          <h1>Gift Cards</h1>
          <p>Give someone a movie night. They pick the movie, we handle the popcorn.</p>
        </div>
        <span className="gift-badge">NO EXPIRY DATE</span>
      </div>

      {/* PREVIEW */}
      <div className="gift-preview-wrap">
        <div className="gift-card-preview" style={{ background: selectedDesign.bg }}>
          <div className="gift-preview-top">
            <span>THE NEON IRIS</span>
            <span>GIFT CARD</span>
          </div>
          <h2>{selectedDesign.text}</h2>
          <p className="gift-preview-msg">{message || "Enjoy a movie on me!"}</p>
          <div className="gift-preview-bottom">
            <div>
              <span>FOR</span>
              <b>{recipient || "Your Friend"}</b>
            </div>
            <div>
              <span>AMOUNT</span>
              <b>₦{finalAmount.toLocaleString()}</b>
            </div>
            <div>
              <span>FROM</span>
              <b>{sender || "You"}</b>
            </div>
          </div>
          <p className="gift-preview-code">CARD NO: NEON-2026-{String(finalAmount).padStart(5, "0")}</p>
        </div>

        <div className="gift-info">
          <h3>How It Works</h3>
          <p><b>1.</b> Pick amount and design</p>
          <p><b>2.</b> We email the gift card to them</p>
          <p><b>3.</b> They show it at any Neon Iris cinema</p>
          <p><b>4.</b> Works for tickets, popcorn, drinks and food</p>
          <p className="gift-note">No expiry. Works at Lekki, Ikeja, Surulere, Abuja.</p>
        </div>
      </div>

      {/* AMOUNTS */}
      <div className="gift-section">
        <h2>Pick Amount</h2>
        <div className="gift-amounts">
          {amounts.map((a) => (
            <button key={a} className={amount === a && !custom ? "gift-amount-active" : ""} onClick={() => { setAmount(a); setCustom(""); }}>
              ₦{a.toLocaleString()}
            </button>
          ))}
          <div className="gift-custom">
            <span>Or Custom</span>
            <input type="number" placeholder="e.g. 25000" value={custom} onChange={(e) => setCustom(e.target.value)} />
          </div>
        </div>
      </div>

      {/* DESIGNS */}
      <div className="gift-section">
        <h2>Pick Design</h2>
        <div className="gift-designs">
          {designs.map((d) => (
            <button key={d.id} className={design === d.id ? "gift-design-active" : ""} style={{ background: d.bg }} onClick={() => setDesign(d.id)}>
              <span>{d.name}</span>
              <b>{d.text}</b>
            </button>
          ))}
        </div>
      </div>

      {/* FORM */}
      <div className="gift-form-wrap">
        <h2>Who Is It For?</h2>
        <div className="gift-form">
          <div><label>Recipient Name</label><input type="text" placeholder="e.g. Ada" value={recipient} onChange={(e) => setRecipient(e.target.value)} /></div>
          <div><label>Your Name</label><input type="text" placeholder="Your name" value={sender} onChange={(e) => setSender(e.target.value)} /></div>
          <div><label>Recipient Email</label><input type="email" placeholder="ada@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><label>Message (Optional)</label><input type="text" placeholder="Enjoy a movie on me!" value={message} onChange={(e) => setMessage(e.target.value)} /></div>
          <div>
            <label>How Many Cards</label>
            <div className="gift-qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
          </div>
        </div>

        <div className="gift-total">
          <div>
            <p>{qty} card{qty > 1 ? "s" : ""} - {selectedDesign.name} - ₦{finalAmount.toLocaleString()} each</p>
            <p className="gift-total-big">Total: ₦{total.toLocaleString()}</p>
            <p className="gift-total-small">Delivered by email instantly. No delivery fee.</p>
          </div>
          <button onClick={handleBuy}>Buy Gift Card</button>
        </div>

        {bought && (
          <div className="gift-success">
            <h3>Done. Gift card sent to {recipient}.</h3>
            <p>{qty} card{qty > 1 ? "s" : ""} - ₦{finalAmount.toLocaleString()} each - Total ₦{total.toLocaleString()} - Sent to {email}</p>
            <p>They can use it at any Neon Iris cinema for tickets and food.</p>
            <button onClick={() => setBought(false)}>Buy Another Gift Card</button>
          </div>
        )}
      </div>

      <div className="gift-faq">
        <h3>Questions</h3>
        <p><b>Does it expire?</b> - No, never expires.</p>
        <p><b>Can they use it for food?</b> - Yes, tickets, popcorn, drinks, food, even VIP seats.</p>
        <p><b>What if movie is more than card?</b> - They just pay the difference at the counter.</p>
        <p><b>Can I get a refund?</b> - Gift cards are non-refundable, but they never expire.</p>
      </div>
    </div>
  );
}

export default GiftCard;