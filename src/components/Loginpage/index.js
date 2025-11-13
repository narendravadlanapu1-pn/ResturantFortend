import { Component } from "react";
import { Link, Navigate } from "react-router-dom"; // ✅ use React Router
import "./index.css";

class LoginPage extends Component {
  state = {
    username: "",
    password: "",
    errorMsg: "",
    successMsg: "",
    redirect: false, // ✅ handle navigation after login
  };

  handleUsername = (event) => {
    this.setState({ username: event.target.value });
  };

  handlePassword = (event) => {
    this.setState({ password: event.target.value });
  };

  onSubmit = async (event) => {
    event.preventDefault();
    const { username, password } = this.state;

    try {
      const response = await fetch(" https://resturantbackend-l9tx.onrender.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Login success
        localStorage.setItem("user", JSON.stringify({ username }));
        this.setState({
          successMsg: data.message || "Login successful!",
          errorMsg: "",
          redirect: true, // ✅ trigger redirect
        });
      } else {
        this.setState({
          errorMsg: data.message || "Invalid credentials",
          successMsg: "",
        });
      }
    } catch (err) {
      this.setState({ errorMsg: "Network error. Try again later." });
    }
  };

  render() {
    const { username, password, errorMsg, successMsg, redirect } = this.state;

    // ✅ Navigate to /home after successful login
    if (redirect) {
      return <Navigate to="/home" />;
    }

    return (
      <div className="login-container">
        <div className="login-card">
          {/* Left side image */}
          <div className="login-image-section">
            <img
              src="https://res.cloudinary.com/dcl6z3nux/image/upload/v1762838724/Reg_na6zpv.jpg"
              alt="login"
              className="login-image"
            />
          </div>

          {/* Login form */}
          <form className="login-form" onSubmit={this.onSubmit}>
            <h2 className="login-title">Welcome Back 👋</h2>

            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={this.handleUsername}
              placeholder="Enter your username"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={this.handlePassword}
              placeholder="Enter your password"
              required
            />

            <button type="submit" className="login-btn">
              Login
            </button>

            {errorMsg && <p className="error">{errorMsg}</p>}
            {successMsg && <p className="success">{successMsg}</p>}

            <p className="register-link">
              Don’t have an account?{" "}
              <Link to="/register" className="link">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    );
  }
}

export default LoginPage;
