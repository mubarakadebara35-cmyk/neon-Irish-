import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import "./CreateAccount .css";

function CreateAccount() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [genre, setGenre] = useState("Action");
  const [cinema, setCinema] = useState("Lekki");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [aiTyping, setAiTyping] = useState("");
  const [created, setCreated] = useState(false);

  const aiMessages = [
    "Hi, I'm IRIS - your AI cinema assistant.",
    "I will learn what you love and pick movies for you.",
    "You get 50 points free. Let's build your AI profile.",
  ];

  useEffect(() => {
    let i = 0;
    let char = 0;
    let current = "";
    const interval = setInterval(() => {
      if (i >= aiMessages.length) { clearInterval(interval); return; }
      const msg = aiMessages[i];
      if (char < msg.length) {
        current += msg[char];
        setAiTyping(current);
        char++;
      } else {
        setTimeout(() => { i++; char = 0; current = ""; }, 1800);
      }
    }, 28);
    return () => clearInterval(interval);
  }, []);

  const getStrength = () => {
    if (password.length === 0) return { label: "", width: "0%", color: "#333" };
    if (password.length < 6) return { label: "Weak - Add more", width: "30%", color: "#ff4444" };
    if (password.length < 10) return { label: "Good - Almost there", width: "65%", color: "#ffaa00" };
    return { label: "Excellent - AI Approved", width: "100%", color: "#00e676" };
  };
  const strength = getStrength();

  const aiPick = genre === "Action" ? "DOOMSDAY in IMAX" : genre === "Comedy" ? "CAT IN THE HAT in 3D" : genre === "Nollywood" ? "FIVE FIGURINES" : genre === "Horror" ? "GHOST SOLDIER" : "RAMAYANA in IMAX";

  const handleNext = () => {
    if (step === 1 && !name) { setError("IRIS: What's your name?"); return; }
    if (step === 2 && (!email.includes("@") || !phone)) { setError("IRIS: Enter a valid email and phone"); return; }
    if (step === 3 && password.length < 6) { setError("IRIS: Password needs 6+ characters"); return; }
    setError("");
    setStep(step + 1);
  };

  const handleCreate = () => {
    if (!agree) { setError("Tick the agreement to let IRIS activate your account"); return; }
    setCreated(true);
  };

  if (created) {
    return (
      <div className="ai-page">
        {/* ===== BANNER ADDED HERE TOO - FOR SUCCESS SCREEN ===== */}
        <PageBanner
          title="Welcome To IRIS"
          subtitle="Your AI profile is activated. Your cinema now knows you."
          backgroundImage="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1400&q=80"
        />
        <div className="ai-success">
          <div className="ai-orb-big"><span>IRIS</span><div className="ai-ring"></div></div>
          <span className="ai-badge">AI PROFILE ACTIVATED</span>
          <h1>Welcome, {name}.</h1>
          <p className="ai-sub">IRIS has built your profile. Your cinema now knows you.</p>
          <div className="ai-success-card">
            <div><label>YOUR AI PICK</label><b>{aiPick}</b><span>Based on {genre} • {cinema}</span></div>
            <div><label>WELCOME BONUS</label><b>50 Points = ₦500 OFF</b><span>Added to your wallet</span></div>
            <div><label>MEMBER ID</label><b>IRIS-{phone.slice(-4) || "2026"}</b><span>{email}</span></div>
          </div>
          <p className="ai-note">IRIS will text you on {phone} when a {genre} movie drops.</p>
          <div className="ai-btns">
            <button onClick={() => navigate("/showtimes")}>Book My AI Pick - {aiPick}</button>
            <button className="ai-ghost" onClick={() => navigate("/")}>Explore Cinema</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ai-page">
      {/* ===== BANNER ADDED HERE - TOP OF PAGE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Create Account"
        subtitle="Your cinema now thinks for you. Join IRIS AI in 1 minute."
        backgroundImage="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1400&q=80"
      />
      <div className="ai-bg-glow"></div>
      <div className="ai-wrap">
        {/* LEFT - AI */}
        <div className="ai-left">
          <div className="ai-logo">THE NEON <span>IRIS</span> <em>AI</em></div>
          <div className="ai-orb"><span>IRIS</span><div className="ai-ring"></div><div className="ai-ring2"></div></div>
          <h1>Your Cinema,<br /><span>Now Thinks<br />For You.</span></h1>
          <p className="ai-left-desc">IRIS learns what you love, books for you in 1 tap, and never lets you miss a movie you will love.</p>

          <div className="ai-chat">
            <div className="ai-chat-head"><span className="ai-dot"></span> IRIS AI • Online • Typing...</div>
            <p>{aiTyping}<span className="ai-cursor">|</span></p>
          </div>

          <div className="ai-features">
            <div><b>AI Picks</b><span>Movies chosen for you</span></div>
            <div><b>1-Tap Book</b><span>No forms ever again</span></div>
            <div><b>Smart Alerts</b><span>Only movies you love</span></div>
          </div>

          <div className="ai-live">
            <span className="ai-live-dot"></span> 2,418 people joined IRIS this week • Lekki
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div className="ai-form">
          <div className="ai-steps">
            {[1,2,3,4].map(n => <div key={n} className={`ai-step ${step >= n ? "ai-step-on" : ""}`}><span>{n}</span><label>{n===1?"You":n===2?"Contact":n===3?"Secure":"Taste"}</label></div>)}
            <div className="ai-progress"><div style={{width: `${step*25}%`}}></div></div>
          </div>

          <h2>{step===1?"Who are you?":step===2?"How do we reach you?":step===3?"Lock your account": "What do you love?"}</h2>
          <p className="ai-form-sub">Step {step} of 4 • IRIS is building your profile live</p>

          {step===1 && <>
            <label>Full Name</label>
            <input className="ai-input" placeholder="e.g. Ada Okafor" value={name} onChange={e=>setName(e.target.value)} />
            <div className="ai-preview">Hello <b>{name || "Movie Lover"}</b> — IRIS is excited to meet you.</div>
          </>}

          {step===2 && <>
            <label>Email Address</label>
            <input className="ai-input" placeholder="ada@email.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <label>Phone / WhatsApp</label>
            <input className="ai-input" placeholder="0900 123 4567" value={phone} onChange={e=>setPhone(e.target.value)} />
            <p className="ai-hint">We send your ticket code here. No spam.</p>
          </>}

          {step===3 && <>
            <label>Create Password</label>
            <div className="ai-pass">
              <input type={showPass?"text":"password"} placeholder="At least 6 characters" value={password} onChange={e=>setPassword(e.target.value)} />
              <button onClick={()=>setShowPass(!showPass)}>{showPass?"Hide":"Show"}</button>
            </div>
            <div className="ai-strength"><div style={{width: strength.width, background: strength.color}}></div></div>
            <p className="ai-strength-label" style={{color: strength.color}}>{strength.label}</p>
          </>}

          {step===4 && <>
            <label>Your Favourite Genre - IRIS will recommend</label>
            <div className="ai-genres">
              {["Action","Comedy","Nollywood","Horror","Epic"].map(g=>(
                <button key={g} className={genre===g?"ai-genre-on":""} onClick={()=>setGenre(g)}>{g}</button>
              ))}
            </div>
            <label>Your Home Cinema</label>
            <div className="ai-genres">
              {["Lekki","Ikeja","Surulere","Abuja"].map(c=>(
                <button key={c} className={cinema===c?"ai-genre-on":""} onClick={()=>setCinema(c)}>{c}</button>
              ))}
            </div>
            <div className="ai-pick-box">
              <span>IRIS AI PICK FOR YOU</span>
              <h3>{aiPick}</h3>
              <p>Because you love {genre} • Showing at {cinema} this week</p>
            </div>
            <div className="ai-agree">
              <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} />
              <span>I agree to Terms & Privacy. Let IRIS send me smart offers on WhatsApp.</span>
            </div>
          </>}

          {error && <p className="ai-error">{error}</p>}

          <div className="ai-nav">
            {step>1 && <button className="ai-back" onClick={()=>setStep(step-1)}>Back</button>}
            {step<4 && <button className="ai-next" onClick={handleNext}>Continue →</button>}
            {step===4 && <button className="ai-next ai-create" onClick={handleCreate}>Activate My IRIS Account ✨</button>}
          </div>

          <div className="ai-divider"><span>or</span></div>
          <div className="ai-social"><button>Continue with Google</button><button>Continue with Apple</button></div>
          <p className="ai-login">Already have an account? <a href="/login">Login with IRIS</a></p>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;