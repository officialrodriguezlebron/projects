import { useState } from "react";
import "./CheckIn.css";

function CheckIn({ onCheckInSuccess, onBack }) {
  const [bookingRef, setBookingRef] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");

  const handleCheckIn = () => {
    // Validate booking reference and last name
    if (bookingRef.toUpperCase() === "T75VVX" && lastName.toLowerCase() === "caratao") {
      onCheckInSuccess();
    } else {
      setError("Invalid booking reference or last name. Please try again.");
    }
  };

  const handleBookingRefChange = (e) => {
    setBookingRef(e.target.value.toUpperCase());
    setError(""); // Clear error when user types
  };

  const handleLastNameChange = (e) => {
    setLastName(e.target.value);
    setError(""); // Clear error when user types
  };

  return (
    <div className="checkin-page">
      {/* HEADER */}
      <header className="checkin-header">
        <div className="header-content">
          <img
            src="/qatar-logo.png"
            alt="Qatar Airways"
            className="header-logo"
          />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="checkin-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="checkin-main-title">Check in</h1>
          <p className="checkin-subtitle">
            Online check-in opens 24 hours before departure for flights to and from the United States of America. 
            For all other routes, check-in opens 48 hours before departure. Check-in closes for all routes 90 minutes before departure.
          </p>
        </div>
      </section>

      {/* CHECK-IN FORM */}
      <main className="checkin-main">
        <div className="checkin-form-container">
          <h2 className="form-title">Check in</h2>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="booking-ref" className="form-label">
                Booking reference or e-ticket number
              </label>
              <input
                id="booking-ref"
                type="text"
                className="form-input"
                value={bookingRef}
                onChange={handleBookingRefChange}
                placeholder="Enter booking reference"
                maxLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="last-name" className="form-label">
                Last name
              </label>
              <input
                id="last-name"
                type="text"
                className="form-input"
                value={lastName}
                onChange={handleLastNameChange}
                placeholder="Enter last name"
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            className="checkin-submit-btn" 
            onClick={handleCheckIn}
            disabled={!bookingRef || !lastName}
          >
            Check in
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="checkin-footer">
        <p className="footer-text">Qatar Airways. All Rights Reserved</p>
        <div className="footer-links">
          <a href="#" className="footer-link">Cookie policy</a>
          <a href="#" className="footer-link">Legal</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Accessibility</a>
          <a href="#" className="footer-link">EU passenger rights</a>
        </div>
      </footer>
    </div>
  );
}

export default CheckIn;
