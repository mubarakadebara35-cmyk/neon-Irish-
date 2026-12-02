import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./FAQ .css";

const faqs = [
  { q: "How do I book tickets?", a: "Go to Showtimes or Movies, pick your movie, date, time and seats. Pay online with card, transfer or USSD. You get a ticket code instantly. Show it at the counter or scan at the door.", cat: "Booking" },
  { q: "Can I change or cancel my booking?", a: "Yes. You can change your showtime up to 2 hours before the movie starts. Go to My Bookings or WhatsApp us on 0900 123 4567. Refund goes back to your card in 2-3 days.", cat: "Booking" },
  { q: "Do I need to print my ticket?", a: "No. Just show the ticket code on your phone. We scan it at the door. Screenshot it in case network is slow.", cat: "Booking" },
  { q: "How much is a ticket?", a: "2D: Weekday ₦5,000, Weekend ₦6,000. 3D: Weekday ₦7,500, Weekend ₦9,000. IMAX: Weekday ₦12,000, Weekend ₦14,000. VIP: ₦15,000. Kids under 5 go free on parent lap for 2D movies.", cat: "Prices" },
  { q: "Do you have student discount?", a: "Yes. Students get 20% off on weekdays with valid student ID. Show your ID at the counter. Offer does not apply on weekends or IMAX.", cat: "Prices" },
  { q: "Can I use gift card for food?", a: "Yes. Gift cards work for tickets, popcorn, drinks, food and even VIP seats. They never expire. If movie is more than card balance, just pay the difference.", cat: "Prices" },
  { q: "What time should I arrive?", a: "Come 20 minutes before your show. Doors close 10 minutes after start. If you are late, we cannot refund. For IMAX and private screenings, come 30 minutes early.", cat: "Cinema" },
  { q: "Can I bring my own food?", a: "No, outside food is not allowed, except baby food and food for medical reasons. We have popcorn, shawarma, burgers, drinks and more inside. Tell us if you have allergy.", cat: "Cinema" },
  { q: "Are kids allowed?", a: "Yes. Kids love Cat In The Hat and family movies. Kids under 13 must come with an adult for 13+ movies. Kids under 18 are not allowed for 18+ movies. Kids under 5 go free on parent lap for 2D.", cat: "Cinema" },
  { q: "Do you have 3D glasses for kids?", a: "Yes. We have small 3D glasses for kids. They are included in the 3D ticket price. Kids under 5 should not wear 3D glasses for long - ask our staff.", cat: "Cinema" },
  { q: "Where are your cinemas?", a: "Lekki: The Neon Iris, Admiralty Way. Ikeja: The Neon Iris, Ikeja City Mall. Surulere: The Neon Iris, Surulere Mall. Abuja: The Neon Iris, Jabi Lake Mall. IMAX is only at Lekki & Abuja.", cat: "Locations" },
  { q: "Is there parking?", a: "Yes. Free parking at all locations. Lekki has 300 spaces, Ikeja 400 spaces, Surulere 200 spaces, Abuja 350 spaces. Security is on duty.", cat: "Locations" },
  { q: "How do I book for 10+ people?", a: "Go to Group Bookings page. Pick your group type, number of people, movie and date. 30+ people get 5% off, 50+ get 10% off. We will call you within 24 hours to confirm.", cat: "Group" },
  { q: "Can I rent a whole hall?", a: "Yes. Go to Private Screenings. Halls from ₦120,000 to ₦350,000 flat rate. Perfect for birthdays, proposals, weddings. You can play your own video before the movie.", cat: "Group" },
  { q: "Do you do school trips?", a: "Yes. Schools get ₦3,500 per student. 1 free teacher ticket for every 10 students. Popcorn + drink included. WhatsApp 0900 123 4567 to book.", cat: "Group" },
  { q: "How do I join the loyalty program?", a: "Sign up free on the Loyalty page or at any counter. Earn 1 point per ₦100 spent. 100 points = ₦1,000 off. VIP members get free popcorn and priority seating.", cat: "Loyalty" },
  { q: "I forgot my password. What do I do?", a: "Click Forgot Password on login page. We send a reset link to your email. If you still have trouble, WhatsApp 0900 123 4567 and we reset it for you.", cat: "Account" },
  { q: "How do I contact you?", a: "WhatsApp: 0900 123 4567. Email: hello@neoniris.ng. Phone: 0900 123 4567 (9am - 10pm). Or visit any cinema counter. For complaints, go to Contact page.", cat: "Account" },
];

const categories = ["All", "Booking", "Prices", "Cinema", "Locations", "Group", "Loyalty", "Account"];

function FAQ() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(0);

  const filtered = faqs.filter((f) => {
    const q = search.toLowerCase();
    const matchSearch = f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    const matchFilter = filter === "All" || f.cat === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="faq-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="FAQ"
        subtitle="Find answers fast. If you still need help, WhatsApp us on 0900 123 4567."
        backgroundImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&q=80"
      />

      <div className="faq-top">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers fast. If you still need help, WhatsApp us on 0900 123 4567.</p>
      </div>

      <div className="faq-search">
        <input type="text" placeholder="Search - how do I book, refund, parking..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="faq-pills">
          {categories.map((c) => (
            <button key={c} className={filter === c ? "faq-pill-active" : ""} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
      </div>

      <p className="faq-count">{filtered.length} questions - {filter === "All" ? "All topics" : filter}</p>

      <div className="faq-list">
        {filtered.map((f, i) => (
          <div className={`faq-item ${open === i ? "faq-open" : ""}`} key={f.q}>
            <button className="faq-question" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="faq-cat">{f.cat}</span>
              <span className="faq-q-text">{f.q}</span>
              <span className="faq-icon">{open === i ? "-" : "+"}</span>
            </button>
            {open === i && <p className="faq-answer">{f.a}</p>}
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="faq-no">No answer found. Try booking or refund. Or WhatsApp 0900 123 4567.</p>}

      <div className="faq-help">
        <h3>Still Need Help?</h3>
        <p>WhatsApp us - fastest reply. We reply in under 5 minutes from 9am to 10pm.</p>
        <div className="faq-help-btns">
          <a href="https://wa.me/2349001234567" target="_blank" rel="noreferrer">WhatsApp Us</a>
          <a href="/contact" className="faq-help-secondary">Go To Contact Page</a>
        </div>
      </div>
    </div>
  );
}

export default FAQ;