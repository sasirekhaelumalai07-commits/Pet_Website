

import { useState } from "react";
import './Navbar.css'

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <header className="header sticky-top">
        <div className="brand">
          <span className="brand-mark">P</span>

          <div>
            <div className="brand-name">Pet Store</div>
            <div className="brand-tag">Care for every companion</div>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#shop" className="nav-link">Shop By Pet</a>
          <a href="#trending" className="nav-link">Trending</a>
          <a href="#featured" className="nav-link">Products</a>
          {/* <a href="#footer" className="nav-link">Contact</a> */}
          <button
  className="nav-link nav-btn"
  onClick={() => setShowContact(true)}
>
  Contact
</button>
        </nav>

        <div className="header-actions">

          <button
            className="icon-button"
            onClick={() => setShowSearch(true)}
          >
            <i className="bi bi-search"></i>
          </button>

          <button
            className="icon-button"
            onClick={() => setShowWishlist(true)}
          >
            <i className="bi bi-heart"></i>
          </button>

          {/* <button className="icon-button">
            <i className="bi bi-bag"></i>
          </button>  */}

          <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>

    

        </div>
      </header>

      {/* Search Modal */}
      {showSearch && (
        <div className="modal-overlay">
          <div className="custom-modal">
            <button
              className="close-btn"
              onClick={() => setShowSearch(false)}
            >
              ×
            </button>

            <h3>Search Products</h3>

            <input
              type="text"
              placeholder="Search dog food, toys, care products..."
              className="modal-input"
            />
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {showWishlist && (
        <div className="modal-overlay">
          <div className="custom-modal">
            <button
              className="close-btn"
              onClick={() => setShowWishlist(false)}
            >
              ×
            </button>

            <h3>Wishlist</h3>

            <p>No products added yet.</p>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="custom-modal">
            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h3>Login</h3>

            <input
              type="email"
              placeholder="Email"
              className="modal-input"
            />

            <input
              type="password"
              placeholder="Password"
              className="modal-input"
            />

            {/* <button className="login-submit">
              Login
            </button> */}
            <button
  className="login-submit"
  onClick={() => {
    alert("Successfully Logged In!");
    setShowLogin(false);
  }}
>
  Login
</button>
          </div>
        </div>
      )}

{showContact && (
  <div className="modal-overlay">
    <div className="custom-modal">

      <button
        className="close-btn"
        onClick={() => setShowContact(false)}
      >
        ×
      </button>

      <h3>Contact Us</h3>

      <input
        type="text"
        placeholder="Your Name"
        className="modal-input" required
      />

      <input
        type="email"
        placeholder="Email Address"
        className="modal-input" required
      />

      <input
        type="tel"
        placeholder="Phone Number"
        className="modal-input" required
      />

      <textarea
        placeholder="Your Message"
        className="modal-textarea" required
      ></textarea>

      {/* <button className="login-submit">
        Send Message
      </button> */}

<button
  className="login-submit"
  onClick={() => {
    alert("Message Submitted Successfully!");
    setShowContact(false);
  }}
>
  Send Message
</button>

    </div>
  </div>
)}

    </>
  );
}