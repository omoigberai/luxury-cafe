// src/App.jsx
import hero from "./assets/hero-cafe.jpg";
import cake from "./assets/cake.jpg";
import coffee from "./assets/coffee.jpg";
import macaron from "./assets/macaron.jpg";
import React, { useState } from "react";
import "./App.css";
export default function App() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div>
      {/* Hero Section */}
      <header className="hero"
        style={{
         backgroundImage: `url(${hero})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
        <div className="hero-content" style={{ textAlign: "center", color: "white" }}>
    <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Indulge in Luxury</h1>
    <p style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>
      Experience the finest desserts & drinks in town
    </p>
    <button 
      className="btn" 
      onClick={() => setShowModal(true)}
      style={{
        backgroundColor: "#ec4899",
        color: "white",
        padding: "1rem 2rem",
        borderRadius: "0.5rem",
        fontSize: "1.2rem"
      }}
    >
      Reserve a Table
    </button>
  </div>
</header>
      {/* Menu Highlights */}
      <section className="menu">
        <h2>Our Favourites</h2>
        <div className="menu-cards">
          <div className="card">
            <img src={cake} alt="Cake" />
            <h3>Chocolate Cake</h3>
            <p>Rich, creamy, and irresistible.</p>
          </div>
          <div className="card">
            <img src={coffee} alt="Cappuccino" />
            <h3>Cappuccino</h3>
            <p>Perfectly brewed with a frothy top.</p>
          </div>
          <div className="card">
            <img src={macaron} alt="Macarons" />
            <h3>Macarons</h3>
            <p>Delicate French flavours in every bite</p>
          </div>
</div>
</section>
          {/* About Section */}
          <section className="about">
            <h2>About Us</h2>
            <p>Luxury Café is dedicated to bringing you a premium dessert and beverage experience.
          Every item is handcrafted with care, using only the finest ingredients.
        </p>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial">
            <p>"Absolutely amazing desserts! My favorite café in town."</p>
            <h4>- Sarah L.</h4>
          </div>
          <div className="testimonial">
            <p>"The ambiance and drinks are top-notch. Highly recommend!"</p>
            <h4>- James K.</h4>
          </div>
        </div>
      </section>

      {/* Modal Reservation */}
      { showModal &&(
        <div className="modal-overlay">
          <div className="modal">
        <h2>Reserve a Table</h2>
        <form onSubmit={(e) => {
  e.preventDefault(); // prevent page refresh
  alert("Reservation submitted! Thank you!"); // show message
  setShowModal(false); // close modal
}}>
  <input type="text" name="name" placeholder="Your Name" required />
  <input type="email" name="email" placeholder="Your Email" required />
  <input type="date" name="date" required />
  <input type="number" name="guests" placeholder="Guests" required />
  <button type="submit">Book Now</button>
</form>
        <button className="close-btn" onClick={() => setShowModal(false)}>Close</button>
      </div>
      </div>
      )}

      {/* Footer */}
      <footer>
        <p>&copy; 2026 Luxury Café. All rights reserved.</p>
        <div className="socials">
          <a href="#">Instagram</a> | <a href="#">Facebook</a> | <a href="#">Twitter</a>
        </div>
      </footer>
    </div>
  );
}