import { useState } from "react";
import "./Dashboard.css";

/* SVG ICONS */
const BellIcon = () => (
  <svg
    className="bell-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const AppIcon = () => (
  <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 3v18M3 9h18M3 15h6" />
  </svg>
);

const TravelIcon = () => (
  <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const NotificationIcon = () => (
  <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const ShopIcon = () => (
  <svg className="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

function Dashboard({ onCheckIn }) {
  const [showNotification, setShowNotification] = useState(false);

  return (
    <div className="dashboard">
      {/* HEADER */}
      <header className="dashboard-header">
        <div className="header-content">
          <img
            src="/qatar-logo.png"
            alt="Qatar Airways"
            className="header-logo"
          />

          <nav className="nav-menu">
            <a href="#" className="nav-link">Explore</a>
            <a href="#" className="nav-link">Book</a>
            <a href="#" className="nav-link">Experience</a>
            <a href="#" className="nav-link">Privilege Club</a>
          </nav>

          <div className="header-right">
            <a href="#" className="help-link">Help</a>
            <button className="search-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button className="lang-btn">EN</button>
            <div className="notification-wrapper">
              <button 
                className="notification-btn" 
                aria-label="Notifications"
                onClick={() => setShowNotification(!showNotification)}
              >
                <BellIcon />
                <span className="notification-dot"></span>
              </button>
            </div>
            <div className="user-name">Angelika Caratao</div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="content-wrapper">
          <section className="hero-section">
            <h1 className="hero-title">Be ready to fly</h1>
            <p className="hero-subtitle">
              Enhance your experience and save time at the airport by checking in through qatarairways.com or our mobile app.
            </p>
          </section>

          <div className="cards-grid">
            <div className="feature-card">
              <AppIcon />
              <h3 className="card-title">Download our app</h3>
              <p className="card-text">
                It's the easiest way to check in and comes with a range of benefits.
              </p>
            </div>

            <div className="feature-card">
              <TravelIcon />
              <h3 className="card-title">Travel hassle-free</h3>
              <p className="card-text">
                Use the fast-bag-drop counters for a hassle-free experience at the airport.
              </p>
            </div>

            <div className="feature-card">
              <NotificationIcon />
              <h3 className="card-title">Stay up to date</h3>
              <p className="card-text">
                Ensure notifications are on for our app to get helpful updates along the way.
              </p>
            </div>

            <div className="feature-card">
              <ShopIcon />
              <h3 className="card-title">Shop, dine or relax</h3>
              <p className="card-text">
                You'll have more time to enjoy shopping, dining or relaxing at the airport.
              </p>
            </div>
          </div>

          <button className="check-in-btn" onClick={onCheckIn}>
            Check in now
          </button>
        </div>

        {/* BOTTOM SECTION */}
        <section className="breeze-section">
          <div className="breeze-content">
            <div className="breeze-text">
              <h2 className="breeze-title">Breeze through check in on our app</h2>
              <p className="breeze-description">
                Add your booking to 'My Trips', check in, and add your digital boarding pass to your Wallet.
              </p>
              <p className="breeze-description">
                Track your journey, receive alerts about any trip updates, and access exclusive offers.
              </p>
            </div>
            <div className="breeze-image">
              <div className="phone-mockup"></div>
            </div>
          </div>
        </section>
      </main>

      {/* NOTIFICATION POPUP (for future Valentine's surprise) */}
      {showNotification && (
        <div className="notification-popup">
          <div className="notification-header">
            <h3>Notifications</h3>
            <button onClick={() => setShowNotification(false)}>×</button>
          </div>
          <div className="notification-body">
            <p>No new notifications</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
