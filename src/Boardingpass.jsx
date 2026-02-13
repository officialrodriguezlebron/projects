import { useState } from "react";
import "./BoardingPass.css";

function BoardingPass() {
  const [showChangeMessage, setShowChangeMessage] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleChangeSeat = () => {
    setShowChangeMessage(true);
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  const handleDownloadPass = async () => {
    // We'll use html2canvas to capture the boarding pass
    const { default: html2canvas } = await import('html2canvas');
    
    const boardingPassElement = document.querySelector('.boarding-pass-card');
    if (!boardingPassElement) return;

    try {
      const canvas = await html2canvas(boardingPassElement, {
        scale: 2, // Higher quality
        backgroundColor: null,
        logging: false,
      });

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'Qatar-Airways-Boarding-Pass-Valentine.png';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      });
    } catch (error) {
      console.error('Error generating image:', error);
    }
  };

  if (confirmed) {
    return (
      <div className="confirmation-screen" style={{WebkitOverflowScrolling: "touch"}}>
        {/* Animated Flowers Background */}
        <div className="night"></div>
        <div className="flowers">
          {/* Flower 1 */}
          <div className="flower flower--1">
            <div className="flower__leafs flower__leafs--1">
              <div className="flower__leaf flower__leaf--1"></div>
              <div className="flower__leaf flower__leaf--2"></div>
              <div className="flower__leaf flower__leaf--3"></div>
              <div className="flower__leaf flower__leaf--4"></div>
              <div className="flower__white-circle"></div>
              <div className="flower__light flower__light--1"></div>
              <div className="flower__light flower__light--2"></div>
              <div className="flower__light flower__light--3"></div>
              <div className="flower__light flower__light--4"></div>
              <div className="flower__light flower__light--5"></div>
              <div className="flower__light flower__light--6"></div>
              <div className="flower__light flower__light--7"></div>
              <div className="flower__light flower__light--8"></div>
            </div>
            <div className="flower__line">
              <div className="flower__line__leaf flower__line__leaf--1"></div>
              <div className="flower__line__leaf flower__line__leaf--2"></div>
              <div className="flower__line__leaf flower__line__leaf--3"></div>
              <div className="flower__line__leaf flower__line__leaf--4"></div>
              <div className="flower__line__leaf flower__line__leaf--5"></div>
              <div className="flower__line__leaf flower__line__leaf--6"></div>
            </div>
          </div>

          {/* Flower 2 */}
          <div className="flower flower--2">
            <div className="flower__leafs flower__leafs--2">
              <div className="flower__leaf flower__leaf--1"></div>
              <div className="flower__leaf flower__leaf--2"></div>
              <div className="flower__leaf flower__leaf--3"></div>
              <div className="flower__leaf flower__leaf--4"></div>
              <div className="flower__white-circle"></div>
              <div className="flower__light flower__light--1"></div>
              <div className="flower__light flower__light--2"></div>
              <div className="flower__light flower__light--3"></div>
              <div className="flower__light flower__light--4"></div>
              <div className="flower__light flower__light--5"></div>
              <div className="flower__light flower__light--6"></div>
              <div className="flower__light flower__light--7"></div>
              <div className="flower__light flower__light--8"></div>
            </div>
            <div className="flower__line">
              <div className="flower__line__leaf flower__line__leaf--1"></div>
              <div className="flower__line__leaf flower__line__leaf--2"></div>
              <div className="flower__line__leaf flower__line__leaf--3"></div>
              <div className="flower__line__leaf flower__line__leaf--4"></div>
            </div>
          </div>

          {/* Flower 3 */}
          <div className="flower flower--3">
            <div className="flower__leafs flower__leafs--3">
              <div className="flower__leaf flower__leaf--1"></div>
              <div className="flower__leaf flower__leaf--2"></div>
              <div className="flower__leaf flower__leaf--3"></div>
              <div className="flower__leaf flower__leaf--4"></div>
              <div className="flower__white-circle"></div>
              <div className="flower__light flower__light--1"></div>
              <div className="flower__light flower__light--2"></div>
              <div className="flower__light flower__light--3"></div>
              <div className="flower__light flower__light--4"></div>
              <div className="flower__light flower__light--5"></div>
              <div className="flower__light flower__light--6"></div>
              <div className="flower__light flower__light--7"></div>
              <div className="flower__light flower__light--8"></div>
            </div>
            <div className="flower__line">
              <div className="flower__line__leaf flower__line__leaf--1"></div>
              <div className="flower__line__leaf flower__line__leaf--2"></div>
              <div className="flower__line__leaf flower__line__leaf--3"></div>
              <div className="flower__line__leaf flower__line__leaf--4"></div>
            </div>
          </div>

          {/* Grass Elements */}
          <div className="flower__grass flower__grass--1">
            <div className="flower__grass--top"></div>
            <div className="flower__grass--bottom"></div>
            <div className="flower__grass__leaf flower__grass__leaf--1"></div>
            <div className="flower__grass__leaf flower__grass__leaf--2"></div>
            <div className="flower__grass__leaf flower__grass__leaf--3"></div>
            <div className="flower__grass__leaf flower__grass__leaf--4"></div>
            <div className="flower__grass__leaf flower__grass__leaf--5"></div>
            <div className="flower__grass__leaf flower__grass__leaf--6"></div>
            <div className="flower__grass__leaf flower__grass__leaf--7"></div>
            <div className="flower__grass__leaf flower__grass__leaf--8"></div>
            <div className="flower__grass__overlay"></div>
          </div>
          <div className="flower__grass flower__grass--2">
            <div className="flower__grass--top"></div>
            <div className="flower__grass--bottom"></div>
            <div className="flower__grass__leaf flower__grass__leaf--1"></div>
            <div className="flower__grass__leaf flower__grass__leaf--2"></div>
            <div className="flower__grass__leaf flower__grass__leaf--3"></div>
            <div className="flower__grass__leaf flower__grass__leaf--4"></div>
            <div className="flower__grass__leaf flower__grass__leaf--5"></div>
            <div className="flower__grass__leaf flower__grass__leaf--6"></div>
            <div className="flower__grass__leaf flower__grass__leaf--7"></div>
            <div className="flower__grass__leaf flower__grass__leaf--8"></div>
            <div className="flower__grass__overlay"></div>
          </div>

          {/* Long Grass */}
          <div className="grow-ans" style={{"--d": "1.2s"}}>
            <div className="flower__g-long">
              <div className="flower__g-long__top"></div>
              <div className="flower__g-long__bottom"></div>
            </div>
          </div>

          {/* Additional decorative grass */}
          <div className="long-g long-g--0">
            <div className="grow-ans" style={{"--d": "2.4s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "2.8s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.2s"}}>
              <div className="leaf leaf--2"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.4s"}}>
              <div className="leaf leaf--3"></div>
            </div>
          </div>
          <div className="long-g long-g--1">
            <div className="grow-ans" style={{"--d": "3.6s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.8s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4s"}}>
              <div className="leaf leaf--2"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--3"></div>
            </div>
          </div>
          <div className="long-g long-g--2">
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.4s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.6s"}}>
              <div className="leaf leaf--2"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.8s"}}>
              <div className="leaf leaf--3"></div>
            </div>
          </div>
          <div className="long-g long-g--3">
            <div className="grow-ans" style={{"--d": "4s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.8s"}}>
              <div className="leaf leaf--2"></div>
            </div>
          </div>
          <div className="long-g long-g--4">
            <div className="grow-ans" style={{"--d": "4s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.8s"}}>
              <div className="leaf leaf--2"></div>
            </div>
          </div>
          <div className="long-g long-g--5">
            <div className="grow-ans" style={{"--d": "4s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.8s"}}>
              <div className="leaf leaf--2"></div>
            </div>
          </div>
          <div className="long-g long-g--6">
            <div className="grow-ans" style={{"--d": "4.2s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.4s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.6s"}}>
              <div className="leaf leaf--2"></div>
            </div>
            <div className="grow-ans" style={{"--d": "4.8s"}}>
              <div className="leaf leaf--3"></div>
            </div>
          </div>
          <div className="long-g long-g--7">
            <div className="grow-ans" style={{"--d": "3s"}}>
              <div className="leaf leaf--0"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.2s"}}>
              <div className="leaf leaf--1"></div>
            </div>
            <div className="grow-ans" style={{"--d": "3.5s"}}>
              <div className="leaf leaf--2"></div>
            </div>
          </div>
        </div>

        <div className="confirmation-content">
          <div className="heart-icon">♥</div>
          <h1 className="confirmation-title">See you on Valentine's Day!</h1>
          <p className="confirmation-message">
            I love you, Angelika!!<br />
            February 14, 2025
          </p>
          <div className="flight-details-small">
            <p>Flight QR 214 • Manila → Edmonton</p>
            <p>Qsuite Honeymoon Seats E & F</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="boarding-pass-page">
      {/* HEADER */}
      <header className="boarding-header">
        <div className="header-content">
          <img
            src="/qatar-logo.png"
            alt="Qatar Airways"
            className="header-logo"
          />
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="boarding-main">
        <div className="boarding-container">
          <h1 className="boarding-title">Check-in confirmation</h1>
          <p className="booking-ref-display">Booking reference: <strong>T75VVX</strong></p>

          {/* BOARDING PASS CARD */}
          <div className="boarding-pass-card">
            <div className="pass-header">
              <div className="pass-logo">
                <img src="/qatar-logo.png" alt="Qatar Airways" />
              </div>
              <div className="qsuite-badge">Qsuite</div>
            </div>

            <div className="pass-body">
              <div className="passenger-info">
                <div className="info-block">
                  <span className="info-label">Passenger</span>
                  <span className="info-value">Angelika Caratao</span>
                </div>
                
                <div className="info-block">
                  <span className="info-label">Flight</span>
                  <span className="info-value">QR 214</span>
                </div>
              </div>

              <div className="flight-route">
                <div className="route-point">
                  <span className="airport-code">MNL</span>
                  <span className="city-name">Manila</span>
                  <span className="time">10:30 AM</span>
                </div>
                
                <div className="route-line">
                  <div className="plane-icon">✈</div>
                </div>
                
                <div className="route-point">
                  <span className="airport-code">YEG</span>
                  <span className="city-name">Edmonton</span>
                  <span className="time">6:45 PM</span>
                </div>
              </div>

              <div className="date-info">
                <div className="info-block">
                  <span className="info-label">Date</span>
                  <span className="info-value valentine-date">February 14, 2025 ♥</span>
                </div>
                
                <div className="info-block">
                  <span className="info-label">Class</span>
                  <span className="info-value">Business - Qsuite</span>
                </div>
              </div>

              {/* SEAT VISUALIZATION */}
              <div className="seat-section">
                <h3 className="seat-title">Your Honeymoon Suite</h3>
                <p className="seat-subtitle">Qsuite middle seats - divider lowers to create a private double suite</p>
                
                <div className="seat-map">
                  <div className="seat-row-label">Row 12</div>
                  <div className="seat-row">
                    <div className="seat occupied">12A</div>
                    <div className="seat occupied">12B</div>
                    <div className="aisle"></div>
                    <div className="seat occupied">12C</div>
                    <div className="seat occupied">12D</div>
                    <div className="aisle"></div>
                    <div className="seat yours highlight">12E<span className="seat-name">Caratao</span></div>
                    <div className="seat partner highlight">12F<span className="seat-name">Rodriguez</span></div>
                    <div className="aisle"></div>
                    <div className="seat occupied">12G</div>
                    <div className="seat occupied">12H</div>
                  </div>
                </div>

                <div className="seat-features">
                  <div className="feature">
                    <span className="feature-icon">◆</span>
                    <span className="feature-text">Double bed mode</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">◆</span>
                    <span className="feature-text">Privacy doors</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">◆</span>
                    <span className="feature-text">Dining for two</span>
                  </div>
                </div>
              </div>

              <div className="valentine-message">
                <p className="message-text">
                  Will you be my Valentine and travel with me to Canada? ♥
                </p>
              </div>
            </div>

            <div className="pass-footer">
              <div className="barcode"></div>
              <p className="footer-text">T75VVX</p>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="action-buttons">
            <button className="btn-confirm" onClick={handleConfirm}>
              Yes! Confirm seat ♥
            </button>
            <button className="btn-change" onClick={handleChangeSeat}>
              Change seat
            </button>
          </div>

          {/* CHANGE SEAT MESSAGE */}
          {showChangeMessage && (
            <div className="change-message">
              <p>All other seats are taken, you're stuck with me ♥</p>
            </div>
          )}

          {/* ADDITIONAL ACTIONS */}
          <div className="secondary-actions">
            <button className="action-btn" onClick={handleDownloadPass}>Download/Print pass</button>
            <button className="action-btn">Email pass</button>
            <button className="action-btn">SMS pass</button>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="boarding-footer">
        <p className="footer-text">Qatar Airways. All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default BoardingPass;
