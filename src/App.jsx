import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import CheckIn from "./CheckIn";
import BoardingPass from "./BoardingPass";

/* SVG ICONS */
const PhoneIcon = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.24 1L6.6 10.8z" />
  </svg>
);

const LockIcon = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-7h-1V7a5 5 0 0 0-10 0v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2z" />
  </svg>
);

function App() {
  // Page navigation state
  const [currentPage, setCurrentPage] = useState("login");
  const [phone, setPhone] = useState("");

  const formatPhoneNumber = (value) => {
    const digits = value.replace(/\D/g, '');
    const limited = digits.slice(0, 11);
    
    if (limited.length <= 4) {
      return limited;
    } else if (limited.length <= 7) {
      return `${limited.slice(0, 4)} ${limited.slice(4)}`;
    } else {
      return `${limited.slice(0, 4)} ${limited.slice(4, 7)} ${limited.slice(7)}`;
    }
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

  const handleLogin = () => {
    setCurrentPage("dashboard");
  };

  const handleCheckIn = () => {
    setCurrentPage("checkin");
  };

  const handleBoardingPass = () => {
    setCurrentPage("boarding");
  };

  // DASHBOARD PAGE
  if (currentPage === "dashboard") {
    return <Dashboard onCheckIn={handleCheckIn} />;
  }

  // CHECK-IN PAGE
  if (currentPage === "checkin") {
    return <CheckIn onCheckInSuccess={handleBoardingPass} />;
  }

  // BOARDING PASS PAGE
  if (currentPage === "boarding") {
    return <BoardingPass />;
  }

  // LOGIN PAGE (default)
  return (
    <div className="app">
      <div className="card">

        {/* LOGO (SVG FILE — NOT EMOJI, NOT ICON) */}
        <img
          src="/qatar-logo.png"
          alt="Qatar Airways"
          className="logo"
        />

        <h2 className="title">Privilege Club</h2>

       {/* PHONE NUMBER */}
        <div className="field">
          <PhoneIcon />
          
          <div className="phone-wrap">
            <div className="divider"></div>
            
            <select className="country">
              <option value="+63">PH +63</option>
              <option value="+974">QA +974</option>
              <option value="+1">US +1</option>
            </select>

            <input
              type="tel"
              placeholder="Mobile number"
              value={phone}
              onChange={handlePhoneChange}
              autoComplete="off"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="field">
          <LockIcon />
          
          <div className="password-wrap">
            <div className="divider"></div>
            
            <input
              type="password"
              placeholder="Password"
            />
          </div>
        </div>

        <div className="forgot">Forgot password?</div>

        <button className="btn" onClick={handleLogin}>
          Sign In
        </button>

        <div className="join">
          Not a member yet? <span>Join now</span>
        </div>

      </div>
    </div>
  );
}

export default App;
  