// src/components/Navbar/index.js
import { Component } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./index.css";

function NavbarWrapper() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return <Navbar onLogout={handleLogout} />;
}

class Navbar extends Component {
  render() {
    const { onLogout } = this.props;

    return (
      <nav className="nav-container">
        <div className="nav-logo">
          <img src="https://res.cloudinary.com/dcl6z3nux/image/upload/v1762928748/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo_dftkt2.jpg" alt="resturnt-logo" className="resturant-logo"/>
        </div>
        <ul className="nav-list">
          <li>
            <Link to="/home" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/menu" className="nav-link">
              Menu
            </Link>
          </li>
        </ul>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </nav>
    );
  }
}

export default NavbarWrapper;
