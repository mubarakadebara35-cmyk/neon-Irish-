import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Birthday Parties.css";

const packages = [
  {
    id: 1,
    name: "Movie Party - Basic",
    price: "₦80,000",
    per: "for up to 10 kids",
    desc: "Perfect small birthday. Movie + popcorn.",
    features: ["10 movie tickets", "10 small popcorn", "10 drinks", "Birthday shoutout on screen", "Party host for 1 hour"],
    popular: false,
  },
  {
    id: 2,
    name: "Movie Party - Premium",
    price: "₦150,000",
    per: "for up to 15 kids",
    desc: "Most popular. Full party room + food.",
    features: ["15 movie tickets", "15 popcorn + drinks", "Private party room for 1 hour", "Birthday cake", "Party host + games", "Birthday shoutout on screen", "Photo with movie poster"],
    popular: true,
  },
  {
    id: 3,
    name: "VIP Party - Private Hall",
    price: "₦280,000",
    per: "for up to 25 kids",
    desc: "Your own private hall. Full VIP experience.",
    features: ["25 movie tickets", "Private hall for 2 hours", "Full food - shawarma, small chops, drinks", "Birthday cake + decorations", "2 party hosts + DJ", "Gift bags for all kids", "Free parking for parents"],
    popular: false,
  },
];

const addons = [
  { id: 1, name: "Extra Kid", price: 5000 },
  { id: 2, name: "Extra Cake", price: 20000 },
  { id: 3, name: "Face Painting", price: 15000 },
  { id: 4, name: "Clown / Mascot", price: 30000 },
  { id: 5, name: "Photo Booth", price: 25000 },
  { id: 6, name: "Gift Bags - 10pcs", price: 18000 },
];

function BirthdayParties() {
  const [selected, setSelected] = useState(2);
  const [childName, setChildName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [movie, setMovie] = useState("CAT IN THE HAT");
  const [age, setAge] = useState("7");
  const [chosenAddons, setChosenAddons] = useState([]);
  const [booked, setBooked] = useState(false);

  const toggleAddon = (id) => {
    if (chosenAddons.includes(id)) {
      setChosenAddons(chosenAddons.filter((a) => a !== id));
    } else {
      setChosenAddons([...chosenAddons, id]);
    }
  };

  const basePrice = Number(packages.find((p) => p.id === selected).price.replace(/[^0-9]/g, ""));
  const addonTotal = addons.filter((a) => chosenAddons.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
  const total = basePrice + addonTotal;

  const handleBook = () => {
    if (!childName || !parentName || !phone || !date) {
      alert("Please fill child's name, parent name, phone and date");
      return;
    }
    setBooked(true);
  };

  return (
    <div className="bday-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Birthday Parties"
        subtitle="Make their birthday a movie star day. Movie, food, cake & games."
        backgroundImage="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1400&q=80"
      />

      {/* HERO */}
      <div className="bday-hero">
        <div>
          <span className="bday-badge">THE NEON IRIS - BIRTHDAY PARTIES</span>
          <h1>Make Their Birthday<br />A <span>Movie Star</span> Day.</h1>
          <p>Movie, food, cake, games and a private party room. You just bring the birthday child. We handle the rest.</p>
          <div className="bday-hero-btns">
            <button className="bday-book-btn" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>Book A Party</button>
            <button className="bday-price-btn" onClick={() => document.getElementById("packages").scrollIntoView({ behavior: "smooth" })}>See Packages</button>
          </div>
          <div className="bday-stats">
            <div><b>500+</b><span>Parties Done</span></div>
            <div><b>4.9 / 5</b><span>Parent Rating</span></div>
            <div><b>₦80k</b><span>Starting Price</span></div>
          </div>
        </div>
        <div className="bday-hero-right">
          <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80" alt="Birthday Party" />
          <div className="bday-float">
            <p className="bday-float-title">THIS WEEKEND</p>
            <p className="bday-float-text">Only 3 party slots left</p>
            <p className="bday-float-sub">Book early - Saturdays sell out fast</p>
          </div>
        </div>
      </div>

      {/* WHAT YOU GET */}
      <div className="bday-section">
        <h2>What Every Party Gets</h2>
        <div className="bday-perks">
          <div><span>01</span><h3>Movie Tickets</h3><p>Everyone watches the movie together.</p></div>
          <div><span>02</span><h3>Party Room</h3><p>Private room after the movie for cake and games.</p></div>
          <div><span>03</span><h3>Party Host</h3><p>Our host handles games, cake cutting and photos.</p></div>
          <div><span>04</span><h3>Food Included</h3><p>Popcorn, drinks and food - no stress for parents.</p></div>
        </div>
      </div>

      {/* PACKAGES */}
      <div className="bday-section" id="packages">
        <h2>Pick Your Party Package</h2>
        <p className="bday-sub">All packages include a party host. No hidden charges.</p>
        <div className="bday-prices">
          {packages.map((pkg) => (
            <div className={`bday-card ${pkg.popular ? "bday-popular" : ""} ${selected === pkg.id ? "bday-selected" : ""}`} key={pkg.id} onClick={() => setSelected(pkg.id)}>
              {pkg.popular && <span className="bday-popular-tag">MOST POPULAR</span>}
              <h3>{pkg.name}</h3>
              <p className="bday-price">{pkg.price}</p>
              <p className="bday-per">{pkg.per}</p>
              <p className="bday-desc">{pkg.desc}</p>
              <ul>
                {pkg.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button className={selected === pkg.id ? "bday-select-active" : "bday-select"}>
                {selected === pkg.id ? "Selected" : "Select Package"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ADD ONS */}
      <div className="bday-section">
        <h2>Add Extra Fun - Optional</h2>
        <p className="bday-sub">Tap to add to your party. Total updates below.</p>
        <div className="addon-grid">
          {addons.map((a) => (
            <div className={`addon-card ${chosenAddons.includes(a.id) ? "addon-active" : ""}`} key={a.id} onClick={() => toggleAddon(a.id)}>
              <div>
                <h3>{a.name}</h3>
                <p>₦{a.price.toLocaleString()}</p>
              </div>
              <span>{chosenAddons.includes(a.id) ? "Added" : "Add"}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING */}
      <div className="bday-booking" id="book">
        <h2>Book Your Birthday Party</h2>
        <p>You selected: <b>{packages.find((p) => p.id === selected).name} - {packages.find((p) => p.id === selected).price}</b> {chosenAddons.length > 0 && `+ ${chosenAddons.length} add-on(s)`}</p>

        <div className="bday-form">
          <div><label>Birthday Child's Name</label><input type="text" placeholder="e.g. Ada" value={childName} onChange={(e) => setChildName(e.target.value)} /></div>
          <div><label>Age Turning</label><input type="number" value={age} onChange={(e) => setAge(e.target.value)} /></div>
          <div><label>Parent Name</label><input type="text" placeholder="Your name" value={parentName} onChange={(e) => setParentName(e.target.value)} /></div>
          <div><label>Phone / WhatsApp</label><input type="text" placeholder="0900 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div><label>Party Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label>Movie</label>
            <select value={movie} onChange={(e) => setMovie(e.target.value)}>
              <option>CAT IN THE HAT</option>
              <option>FIVE FIGURINES</option>
              <option>HOW TO ROB A BANK</option>
              <option>GHOST SOLDIER</option>
              <option>STREET FIGHTER</option>
              <option>RAMAYANA</option>
            </select>
          </div>
        </div>

        <div className="bday-total">
          <div>
            <p>Package: ₦{basePrice.toLocaleString()}</p>
            <p>Add-ons: ₦{addonTotal.toLocaleString()}</p>
            <p className="bday-total-big">Total: ₦{total.toLocaleString()}</p>
          </div>
          <button onClick={handleBook}>Confirm Party Booking</button>
        </div>

        {booked && (
          <div className="bday-success">
            <h3>Done. Party booked for {childName}.</h3>
            <p>{packages.find((p) => p.id === selected).name} - {movie} - Turning {age} - Date: {date} - Total: ₦{total.toLocaleString()}</p>
            <p>We will call {phone} to confirm details and decorations.</p>
            <button onClick={() => setBooked(false)}>Book Another Party</button>
          </div>
        )}
      </div>

      <div className="bday-faq">
        <h3>Parents Ask Us</h3>
        <p><b>How early should I book?</b> - At least 1 week before. Saturdays sell out fast.</p>
        <p><b>Can adults stay?</b> - Yes, parents can watch the movie or wait in the party room. Parents tickets are half price.</p>
        <p><b>Can I bring my own cake?</b> - Yes, you can bring your own cake. We will cut and serve it for free.</p>
        <p><b>Do you decorate?</b> - Yes, Premium and VIP include decorations. Basic can add decorations for ₦15,000.</p>
      </div>
    </div>
  );
}

export default BirthdayParties;