import { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class Homepage extends Component {
  render() {
    return (
      <div className="home-wrapper">
        <div className="bg-container">
          <div className="overlay"></div>

          <div className="description">
            <h1 className="heading">Get Delicious Food Anytime 🍽️</h1>
            <p className="para">Fresh • Healthy • Delivered Fast</p>

            <div className="btn-container">
              <Link to="/menu">
                <button className="btn secondary">View Menu</button>
              </Link>
            </div>
          </div>

          <div className="bottom-info">
            <h3 className="tagline">Trusted by 10,000+ happy food lovers!</h3>
            <p className="subtext">Available 24/7 — because cravings can’t wait 😋</p>
          </div>
        </div>

        {/* ===== Footer Section ===== */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-left">
              <h2 className="footer-logo">🍴FoodEase</h2>
              <p>Your favorite meals, delivered fresh and fast.</p>
              <p>📞 +91 98765 43210</p>
              <p>📧 support@foodease.com</p>
            </div>

            <div className="footer-center">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/menu">Menu</Link></li>
                <li><Link to="/orders">My Orders</Link></li>
              </ul>
            </div>

            <div className="footer-right">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noreferrer">🌐</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              Made with <span className="love">❤️</span> by <b>Narendra Vadlanapu</b>  
            </p>
            <p>© {new Date().getFullYear()} FoodEase — All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }
}

export default Homepage;
