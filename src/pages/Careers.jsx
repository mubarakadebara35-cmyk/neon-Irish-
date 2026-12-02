import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Careers .css";

const jobs = [
  {
    id: 1,
    title: "Cinema Usher",
    dept: "Customer Service",
    location: "Lekki",
    type: "Full-Time",
    salary: "₦120,000 - ₦150,000 / month",
    desc: "Welcome guests, show them to seats, keep halls clean and help during shows.",
    skills: ["Good English", "Friendly", "No experience needed"],
    tag: "Hiring Now",
  },
  {
    id: 2,
    title: "Ticketing & Front Desk",
    dept: "Customer Service",
    location: "Ikeja",
    type: "Full-Time",
    salary: "₦130,000 - ₦170,000 / month",
    desc: "Sell tickets, help customers pick seats, answer calls and WhatsApp bookings.",
    skills: ["Computer basic", "Good with people", "Fast typing"],
    tag: "Hiring Now",
  },
  {
    id: 3,
    title: "Projectionist",
    dept: "Technical",
    location: "Lekki",
    type: "Full-Time",
    salary: "₦180,000 - ₦220,000 / month",
    desc: "Run the projector, sound and IMAX / 3D systems. We train you.",
    skills: ["Technical mind", "Attention to detail", "Night shift ok"],
    tag: "Hiring Now",
  },
  {
    id: 4,
    title: "Popcorn & Food Staff",
    dept: "Food & Beverage",
    location: "Surulere",
    type: "Part-Time",
    salary: "₦80,000 - ₦100,000 / month",
    desc: "Make popcorn, serve food and drinks, keep snack bar clean.",
    skills: ["Food hygiene", "Fast", "Friendly"],
    tag: "Part-Time",
  },
  {
    id: 5,
    title: "Marketing Assistant",
    dept: "Marketing",
    location: "Lekki (Head Office)",
    type: "Full-Time",
    salary: "₦200,000 - ₦250,000 / month",
    desc: "Post on Instagram / TikTok, take photos at events, help with promotions.",
    skills: ["Instagram / TikTok", "Canva", "Good writing"],
    tag: "Hiring Now",
  },
  {
    id: 6,
    title: "Cinema Manager",
    dept: "Management",
    location: "Abuja",
    type: "Full-Time",
    salary: "₦350,000 - ₦450,000 / month",
    desc: "Run the whole cinema. Manage staff, shows, money and customer happiness.",
    skills: ["2+ years experience", "Leadership", "Problem solving"],
    tag: "Senior Role",
  },
  {
    id: 7,
    title: "Cleaner / Hall Attendant",
    dept: "Operations",
    location: "All Locations",
    type: "Part-Time",
    salary: "₦70,000 - ₦90,000 / month",
    desc: "Clean halls between shows, keep toilets and lobby clean.",
    skills: ["Hardworking", "On time", "No experience needed"],
    tag: "Part-Time",
  },
  {
    id: 8,
    title: "IT Support",
    dept: "Technical",
    location: "Lekki (Head Office)",
    type: "Full-Time",
    salary: "₦250,000 - ₦300,000 / month",
    desc: "Fix computers, ticket system, WiFi and sound. Keep everything running.",
    skills: ["Computer repair", "Networking", "1+ year experience"],
    tag: "Hiring Now",
  },
];

function Careers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [applied, setApplied] = useState(false);

  const filtered = jobs.filter((j) => {
    const q = search.toLowerCase();
    const matchSearch = j.title.toLowerCase().includes(q) || j.dept.toLowerCase().includes(q) || j.location.toLowerCase().includes(q);
    const matchFilter = filter === "All" || j.dept === filter;
    return matchSearch && matchFilter;
  });

  const handleApply = (job) => {
    setSelectedJob(job);
    setApplied(false);
    document.getElementById("apply").scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = () => {
    if (!name || !phone || !email) {
      alert("Please fill name, phone and email");
      return;
    }
    setApplied(true);
  };

  return (
    <div className="career-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Careers"
        subtitle="Love movies? Work with us. Free movies, good pay, friendly team."
        backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&q=80"
      />

      {/* HERO */}
      <div className="career-hero">
        <div>
          <span className="career-badge">THE NEON IRIS - CAREERS</span>
          <h1>Love Movies? <span>Work With Us.</span></h1>
          <p>We are hiring at Lekki, Ikeja, Surulere and Abuja. Free movies, good pay, friendly team. No wahala.</p>
          <div className="career-hero-btns">
            <button className="career-apply-main" onClick={() => document.getElementById("jobs").scrollIntoView({ behavior: "smooth" })}>See Open Jobs</button>
            <button className="career-perks-btn" onClick={() => document.getElementById("perks").scrollIntoView({ behavior: "smooth" })}>Why Work Here</button>
          </div>
          <div className="career-stats">
            <div><b>8</b><span>Open Roles</span></div>
            <div><b>4</b><span>Locations</span></div>
            <div><b>Free</b><span>Movies For Staff</span></div>
          </div>
        </div>
        <div className="career-hero-right">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Team" />
          <div className="career-float">
            <p>JOIN 120+ STAFF</p>
            <span>We promote from inside. Many managers started as ushers.</span>
          </div>
        </div>
      </div>

      {/* PERKS */}
      <div className="career-perks" id="perks">
        <h2>Why Work At The Neon Iris</h2>
        <div className="career-perks-grid">
          <div><span>01</span><h3>Free Movies</h3><p>Watch any movie free. Bring 1 friend free every week.</p></div>
          <div><span>02</span><h3>Good Pay + Tips</h3><p>Pay on time every month. Plus tips and bonuses for good work.</p></div>
          <div><span>03</span><h3>Grow Fast</h3><p>Usher to supervisor to manager. We train you and promote you.</p></div>
          <div><span>04</span><h3>Free Food</h3><p>Free popcorn and drink on shift. Staff discount on food.</p></div>
        </div>
      </div>

      {/* JOBS */}
      <div className="career-jobs" id="jobs">
        <div className="career-jobs-top">
          <h2>Open Jobs - {filtered.length}</h2>
          <input type="text" placeholder="Search Usher, Manager, Ikeja..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="career-pills">
          {["All", "Customer Service", "Technical", "Food & Beverage", "Marketing", "Management", "Operations"].map((f) => (
            <button key={f} className={filter === f ? "career-pill-active" : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="career-list">
          {filtered.map((j) => (
            <div className="career-row" key={j.id}>
              <div className="career-row-left">
                <div className="career-row-head">
                  <h3>{j.title}</h3>
                  <span className="career-tag">{j.tag}</span>
                </div>
                <p className="career-meta">{j.dept} - {j.location} - {j.type}</p>
                <p className="career-salary">{j.salary}</p>
                <p className="career-desc">{j.desc}</p>
                <div className="career-skills">
                  {j.skills.map((s) => <span key={s}>{s}</span>)}
                </div>
              </div>
              <button onClick={() => handleApply(j)}>Apply Now</button>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="career-no">No job found. Try Usher or Manager.</p>}
      </div>

      {/* APPLY FORM */}
      <div className="career-apply" id="apply">
        {selectedJob ? (
          <>
            <h2>Apply - {selectedJob.title}</h2>
            <p>{selectedJob.dept} - {selectedJob.location} - {selectedJob.type} - {selectedJob.salary}</p>
            <div className="career-form">
              <div><label>Full Name</label><input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div><label>Phone / WhatsApp</label><input type="text" placeholder="0900 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
              <div><label>Email</label><input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div><label>Why do you want this job? (Optional)</label><input type="text" placeholder="I love movies, I am friendly..." value={message} onChange={(e) => setMessage(e.target.value)} /></div>
            </div>
            <div className="career-submit-row">
              <p>We reply within 3 days. If you are shortlisted, we call you for interview.</p>
              <button onClick={handleSubmit}>Submit Application</button>
            </div>
            {applied && (
              <div className="career-success">
                <h3>Done. Application sent for {selectedJob.title}.</h3>
                <p>Thanks {name}. We sent a confirmation to {email}. We will call {phone} if shortlisted.</p>
                <button onClick={() => setApplied(false)}>Apply For Another Job</button>
              </div>
            )}
          </>
        ) : (
          <>
            <h2>Pick A Job To Apply</h2>
            <p>Click Apply Now on any job above - like Cinema Usher - and the form will appear here.</p>
          </>
        )}
      </div>

      <div className="career-note">
        <h3>Don't See Your Job?</h3>
        <p>Send your CV to careers@neoniris.ng or WhatsApp 0900 123 4567. Tell us what you can do and where you want to work.</p>
      </div>
    </div>
  );
}

export default Careers;