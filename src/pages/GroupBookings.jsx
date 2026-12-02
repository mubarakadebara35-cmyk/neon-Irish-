import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./GroupBookings .css";

const groups = [
  {
    id: 1,
    title: "School Group",
    price: "₦3,500 per student",
    desc: "Schools, excursions, end-of-term trips. Teachers go free.",
    detail: "1 free teacher ticket for every 10 students. Popcorn + drink + lunch pack included. Tour of projection room.",
    min: "20 students",
    tag: "Most Popular",
  },
  {
    id: 2,
    title: "Corporate / Office Group",
    price: "₦5,000 per person",
    desc: "Team bonding, end-of-year party, product launch, staff reward.",
    detail: "Private hall option, projector for speeches, food + drinks, DJ, dedicated event manager.",
    min: "15 people",
    tag: "For Companies",
  },
  {
    id: 3,
    title: "Church / Community Group",
    price: "₦4,000 per person",
    desc: "Faith movies, community films, charity screenings.",
    detail: "Discount for members, sound system for speeches, stage for announcements, group seating together.",
    min: "20 people",
    tag: "Community",
  },
  {
    id: 4,
    title: "Friends / Family Group",
    price: "₦4,500 per person",
    desc: "Birthday with friends, reunion, family outing - 10+ people.",
    detail: "Group seating together, free popcorn for birthday person, group photo, 10% off food.",
    min: "10 people",
    tag: "Friends & Family",
  },
];

function GroupBookings() {
  const [selected, setSelected] = useState(1);
  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [movie, setMovie] = useState("DOOMSDAY");
  const [guests, setGuests] = useState(30);
  const [booked, setBooked] = useState(false);

  const selectedGroup = groups.find((g) => g.id === selected);
  const pricePer = selected === 1 ? 3500 : selected === 2 ? 5000 : selected === 3 ? 4000 : 4500;
  const discount = guests >= 50 ? 0.1 : guests >= 30 ? 0.05 : 0;
  const subtotal = pricePer * guests;
  const discountAmount = Math.round(subtotal * discount);
  const total = subtotal - discountAmount;

  const handleBook = () => {
    if (!orgName || !contactName || !phone || !date) {
      alert("Please fill organisation, contact name, phone and date");
      return;
    }
    if (guests < 10) {
      alert("Group booking is for 10+ people");
      return;
    }
    setBooked(true);
  };

  return (
    <div className="group-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Group Bookings"
        subtitle="Bring the whole group. Save more. 10+ people = group discount."
        backgroundImage="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1400&q=80"
      />

      {/* HERO */}
      <div className="group-hero">
        <div>
          <span className="group-badge">THE NEON IRIS - GROUP BOOKINGS</span>
          <h1>Bring The <span>Whole Group.</span><br />Save More.</h1>
          <p>10+ people? You get group discount, group seating together, and a dedicated manager. No stress.</p>
          <div className="group-hero-btns">
            <button className="group-book-btn" onClick={() => document.getElementById("book").scrollIntoView({ behavior: "smooth" })}>Book Group</button>
            <button className="group-price-btn" onClick={() => document.getElementById("types").scrollIntoView({ behavior: "smooth" })}>See Group Types</button>
          </div>
          <div className="group-stats">
            <div><b>10+</b><span>People = Group</span></div>
            <div><b>10%</b><span>Off For 50+</span></div>
            <div><b>Free</b><span>Teacher Ticket</span></div>
          </div>
        </div>
        <div className="group-hero-right">
          <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" alt="Group Booking" />
          <div className="group-float">
            <p>GROUP DISCOUNT</p>
            <span>30+ people = 5% off - 50+ people = 10% off</span>
          </div>
        </div>
      </div>

      {/* TYPES */}
      <div className="group-section" id="types">
        <h2>What Group Are You?</h2>
        <div className="group-types">
          {groups.map((g) => (
            <div className={`group-card ${selected === g.id ? "group-selected" : ""}`} key={g.id} onClick={() => setSelected(g.id)}>
              <span className="group-tag">{g.tag}</span>
              <h3>{g.title}</h3>
              <p className="group-price">{g.price}</p>
              <p className="group-min">Min: {g.min}</p>
              <p className="group-desc">{g.desc}</p>
              <p className="group-detail">{g.detail}</p>
              <button className={selected === g.id ? "group-select-active" : "group-select"}>
                {selected === g.id ? "Selected" : "Select"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CALCULATOR + FORM */}
      <div className="group-booking" id="book">
        <h2>Book Your Group - {selectedGroup.title}</h2>
        <p>{selectedGroup.price} - Min {selectedGroup.min}</p>

        <div className="group-form">
          <div><label>Organisation / Group Name</label><input type="text" placeholder="e.g. XYZ School" value={orgName} onChange={(e) => setOrgName(e.target.value)} /></div>
          <div><label>Contact Person</label><input type="text" placeholder="Your name" value={contactName} onChange={(e) => setContactName(e.target.value)} /></div>
          <div><label>Phone / WhatsApp</label><input type="text" placeholder="0900 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div><label>Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label>Movie</label>
            <select value={movie} onChange={(e) => setMovie(e.target.value)}>
              <option>DOOMSDAY</option>
              <option>FIVE FIGURINES</option>
              <option>CAT IN THE HAT</option>
              <option>RAMAYANA</option>
              <option>GHOST SOLDIER</option>
              <option>HOW TO ROB A BANK</option>
              <option>STREET FIGHTER</option>
              <option>NO FURY</option>
            </select>
          </div>
          <div><label>Location</label>
            <select>
              <option>Lekki</option>
              <option>Ikeja</option>
              <option>Surulere</option>
              <option>Abuja</option>
            </select>
          </div>
        </div>

        <div className="group-guests">
          <label>How Many People?</label>
          <div className="group-guests-row">
            <div className="group-qty">
              <button onClick={() => setGuests(Math.max(10, guests - 5))}>-5</button>
              <span>{guests} people</span>
              <button onClick={() => setGuests(Math.min(300, guests + 5))}>+5</button>
            </div>
            <input type="range" min="10" max="300" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
            <span className="group-discount-label">{discount === 0.1 ? "10% OFF - 50+ People" : discount === 0.05 ? "5% OFF - 30+ People" : "Add 30+ for 5% OFF"}</span>
          </div>
        </div>

        <div className="group-total">
          <div>
            <p>{selectedGroup.title} - {movie} - {guests} people</p>
            <p>Price: ₦{pricePer.toLocaleString()} x {guests} = ₦{subtotal.toLocaleString()}</p>
            {discount > 0 && <p>Group discount ({discount * 100}%): - ₦{discountAmount.toLocaleString()}</p>}
            <p className="group-total-big">Total: ₦{total.toLocaleString()}</p>
          </div>
          <button onClick={handleBook}>Request Group Booking</button>
        </div>

        {booked && (
          <div className="group-success">
            <h3>Done. Group booking requested for {orgName}.</h3>
            <p>{selectedGroup.title} - {movie} - {guests} people - Date: {date} - Total: ₦{total.toLocaleString()}</p>
            <p>We will call {phone} within 24 hours to confirm hall and seating.</p>
            <button onClick={() => setBooked(false)}>Book Another Group</button>
          </div>
        )}
      </div>

      <div className="group-faq">
        <h3>Good To Know</h3>
        <p><b>Do we all sit together?</b> - Yes, we block seats together for your group.</p>
        <p><b>Can we pay later?</b> - Yes, pay 50% to hold your date, balance on the day.</p>
        <p><b>What if numbers change?</b> - Tell us 2 days before. We adjust the total.</p>
        <p><b>Urgent booking?</b> - Call 0900 123 4567. We can arrange in 24 hours.</p>
      </div>
    </div>
  );
}

export default GroupBookings;