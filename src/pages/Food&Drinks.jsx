import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./Food&Drinks.css";

const menu = [
  { id: 1, name: "Classic Popcorn - Small", cat: "Popcorn", price: 3500, desc: "Salted, freshly popped. Perfect for one person.", tag: "Best Seller", img: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600&q=80" },
  { id: 2, name: "Classic Popcorn - Large", cat: "Popcorn", price: 6000, desc: "For sharing. Double butter, extra salt.", tag: "For Sharing", img: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600&q=80" },
  { id: 3, name: "Caramel Popcorn", cat: "Popcorn", price: 5500, desc: "Sweet caramel coating, crunchy and warm.", tag: "", img: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600&q=80" },
  { id: 4, name: "Chicken Shawarma", cat: "Hot Food", price: 7000, desc: "Grilled chicken, veggies, garlic sauce in soft bread.", tag: "Best Seller", img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80" },
  { id: 5, name: "Beef Burger + Fries", cat: "Hot Food", price: 9500, desc: "Juicy beef burger, cheese, fries on the side.", tag: "", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: 6, name: "Chicken Wings - 6pcs", cat: "Hot Food", price: 8500, desc: "Spicy or BBQ. Served with dip.", tag: "Spicy", img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80" },
  { id: 7, name: "Pepperoni Pizza Slice", cat: "Hot Food", price: 5000, desc: "Hot slice, extra cheese, straight from the oven.", tag: "", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80" },
  { id: 8, name: "Small Chops Platter", cat: "Hot Food", price: 12000, desc: "Spring rolls, samosa, puff puff, chicken. For 2-3 people.", tag: "For Sharing", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80" },
  { id: 9, name: "Coca-Cola - 50cl", cat: "Drinks", price: 2500, desc: "Ice cold. Served with straw.", tag: "", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&q=80" },
  { id: 10, name: "Chapman", cat: "Drinks", price: 4500, desc: "Nigerian classic. Fanta, Sprite, grenadine and cucumber.", tag: "Best Seller", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80" },
  { id: 11, name: "Fresh Orange Juice", cat: "Drinks", price: 4000, desc: "Squeezed fresh when you order.", tag: "", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=80" },
  { id: 12, name: "Milkshake - Chocolate", cat: "Drinks", price: 6500, desc: "Thick, creamy, topped with whipped cream.", tag: "", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
  { id: 13, name: "Chocolate Bar", cat: "Snacks", price: 3000, desc: "Snickers, KitKat, Bounty - pick your favourite.", tag: "", img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80" },
  { id: 14, name: "Nachos + Cheese", cat: "Snacks", price: 6000, desc: "Crunchy nachos with hot cheese dip.", tag: "", img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=80" },
  { id: 15, name: "Ice Cream - 2 Scoops", cat: "Snacks", price: 5000, desc: "Vanilla, chocolate or strawberry.", tag: "Kids Love It", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
];

const combos = [
  { id: 101, name: "Movie Night Combo", price: 12000, old: 15000, desc: "Large Popcorn + 2 Drinks + Chocolate" },
  { id: 102, name: "Date Night Combo", price: 20000, old: 24000, desc: "2 Shawarma + 2 Chapman + Large Popcorn" },
  { id: 103, name: "Family Combo", price: 28000, old: 33000, desc: "2 Large Popcorn + 4 Drinks + Small Chops" },
];

function FoodAndDrinks() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filtered = menu.filter((m) => {
    const matchCat = cat === "All" || m.cat === cat;
    const q = search.toLowerCase();
    const matchSearch = m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const addToCart = (item) => {
    const found = cart.find((c) => c.id === item.id);
    if (found) {
      setCart(cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="food-page">
      {/* ===== BANNER ADDED HERE - DIFFERENT IMAGE ===== */}
      <PageBanner
        title="Food & Drinks"
        subtitle="Order before your movie. We bring it to your seat."
        backgroundImage="https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=1400&q=80"
      />

      {/* TOP */}
      <div className="food-top">
        <div>
          <h1>Food and Drinks</h1>
          <p>Order before your movie. We bring it to your seat.</p>
        </div>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          My Order ({totalItems}) - ₦{total.toLocaleString()}
        </button>
      </div>

      {/* COMBOS */}
      <div className="food-section">
        <h2>Combos - Save Money</h2>
        <div className="combo-row">
          {combos.map((c) => (
            <div className="combo-card" key={c.id}>
              <span className="combo-save">SAVE ₦{(c.old - c.price).toLocaleString()}</span>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <div className="combo-price-row">
                <div>
                  <span className="combo-old">₦{c.old.toLocaleString()}</span>
                  <span className="combo-price">₦{c.price.toLocaleString()}</span>
                </div>
                <button onClick={() => addToCart(c)}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="food-search-row">
        <input
          type="text"
          placeholder="Search popcorn, shawarma, chapman..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="food-pills">
          {["All", "Popcorn", "Hot Food", "Drinks", "Snacks"].map((c) => (
            <button key={c} className={cat === c ? "pill-active" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      <p className="food-count">{filtered.length} items</p>

      {/* CART BOX */}
      {showCart && (
        <div className="cart-box">
          <h3>Your Order</h3>
          {cart.length === 0 && <p className="cart-empty">Your order is empty. Add something from the menu.</p>}
          {cart.map((c) => (
            <div className="cart-item" key={c.id}>
              <div>
                <b>{c.name}</b>
                <p>Qty: {c.qty} - ₦{(c.price * c.qty).toLocaleString()}</p>
              </div>
              <button onClick={() => removeFromCart(c.id)}>Remove</button>
            </div>
          ))}
          {cart.length > 0 && (
            <>
              <div className="cart-total"><span>Total</span><b>₦{total.toLocaleString()}</b></div>
              <button className="checkout-btn" onClick={() => { alert("Order placed. We will bring it to your seat."); setCart([]); setShowCart(false); }}>
                Place Order - ₦{total.toLocaleString()}
              </button>
            </>
          )}
        </div>
      )}

      {/* MENU GRID */}
      <div className="food-grid">
        {filtered.map((m) => (
          <div className="food-card" key={m.id}>
            <div className="food-img-wrap">
              <img src={m.img} alt={m.name} />
              {m.tag && <span className="food-tag">{m.tag}</span>}
              <span className="food-cat">{m.cat}</span>
            </div>
            <div className="food-info">
              <h3>{m.name}</h3>
              <p>{m.desc}</p>
              <div className="food-bottom">
                <span className="food-price">₦{m.price.toLocaleString()}</span>
                <button onClick={() => addToCart(m)}>Add +</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="food-no">No food found. Try popcorn or shawarma.</p>}

      {/* NOTE */}
      <div className="food-note">
        <h3>How It Works</h3>
        <p><b>1.</b> Add what you want - <b>2.</b> Click Place Order - <b>3.</b> We bring it to your seat before the movie starts. No need to queue.</p>
        <p>VIP guests get food brought to their seat for free. Regular guests can pick up at the counter.</p>
      </div>
    </div>
  );
}

export default FoodAndDrinks;