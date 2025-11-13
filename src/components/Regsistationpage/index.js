import { Component } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import "./index.css";

class RegistrationPage extends Component {
  state = {
    userName: "",
    userPassword: "",
    confirmPassword: "",
    errorMsg: "",
    successMsg: "",
  };

  handleUsernameChange = (event) => {
    this.setState({ userName: event.target.value });
  };

  handlePasswordChange = (event) => {
    this.setState({ userPassword: event.target.value });
  };

  handleConfirmPasswordChange = (event) => {
    this.setState({ confirmPassword: event.target.value });
  };

  onSubmit = async (event) => {
    event.preventDefault();
    const { userName, userPassword, confirmPassword } = this.state;

    if (userPassword !== confirmPassword) {
      this.setState({ errorMsg: "Passwords do not match!", successMsg: "" });
      return;
    }

    try {
      const response = await fetch(" https://resturantbackend-l9tx.onrender.com/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: userName,
          password: userPassword,
          confirmPassword: confirmPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        this.setState({
          successMsg: data.message,
          errorMsg: "",
          userName: "",
          userPassword: "",
          confirmPassword: "",
        });
      } else {
        this.setState({
          errorMsg: data.message || "Registration failed. Try again.",
          successMsg: "",
        });
      }
    } catch (error) {
      this.setState({ errorMsg: "Network error. Please try later." });
    }
  };

  render() {
    const {
      userName,
      userPassword,
      confirmPassword,
      errorMsg,
      successMsg,
    } = this.state;

    return (
      <div className="register-container">
        <div className="register-card">
          <div className="register-image-section">
            <img
              src="https://res.cloudinary.com/dcl6z3nux/image/upload/v1762838724/Reg_na6zpv.jpg"
              alt="Register"
              className="register-image"
            />
          </div>

          <form className="register-form" onSubmit={this.onSubmit}>
            <h2 className="register-title">Create Account</h2>

            <label>Username</label>
            <input
              type="text"
              value={userName}
              placeholder="Enter your username"
              onChange={this.handleUsernameChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={userPassword}
              placeholder="Enter your password"
              onChange={this.handlePasswordChange}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              placeholder="Re-enter password"
              onChange={this.handleConfirmPasswordChange}
              required
            />

            <button type="submit">Register</button>

            {errorMsg && <p className="error">{errorMsg}</p>}
            {successMsg && <p className="success">{successMsg}</p>}

            <p className="login-link">
              Already have an account?{" "}
              <Link to="/login" className="link">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    );
  }
}

export default RegistrationPage;
