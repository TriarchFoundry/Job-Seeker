// src/pages/Login.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Login.css"; // ya agar alag login CSS ho to import "../styles/login.css"

import logo from "../assets/react.svg"; // replace with your logo path

const Login = () => {
  const [showSignup, setShowSignup] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // login logic here
    console.log("Login submitted");
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    // signup logic here
    console.log("Signup submitted");
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-header">
          <Link to="/" className="logo">
            <img src={logo} width="250" height="150" alt="Logo" />
          </Link>
          <h1>Welcome Back!</h1>
          <p>Sign in to access your account and continue your job search journey.</p>
        </div>

        {/* Login Form */}
        {!showSignup && (
          <form className="login-form" onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Email Address
              </label>
              <input type="email" id="email" placeholder="you@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <i className="fas fa-lock"></i> Password
              </label>
              <input type="password" id="password" placeholder="Enter your password" required />
            </div>

            <div className="form-options">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="#" className="forgot-password">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn-login">
              Sign In
            </button>

            <div className="divider">
              <span>Or continue with</span>
            </div>

            <div className="social-login">
              <button type="button" className="btn-social google">
                <i className="fab fa-google"></i> Google
              </button>
              <button type="button" className="btn-social linkedin">
                <i className="fab fa-linkedin"></i> LinkedIn
              </button>
            </div>

            <div className="signup-link">
              Don't have an account?{" "}
              <span style={{ cursor: "pointer", color: "blue" }} onClick={() => setShowSignup(true)}>
                Sign up now
              </span>
            </div>
          </form>
        )}

        {/* Signup Form */}
        {showSignup && (
          <form className="signup-form" onSubmit={handleSignupSubmit}>
            <div className="form-group">
              <label htmlFor="signupName">
                <i className="fas fa-user"></i> Full Name
              </label>
              <input type="text" id="signupName" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="signupEmail">
                <i className="fas fa-envelope"></i> Email Address
              </label>
              <input type="email" id="signupEmail" placeholder="you@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="signupPassword">
                <i className="fas fa-lock"></i> Password
              </label>
              <input type="password" id="signupPassword" placeholder="Create a password" required />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <i className="fas fa-lock"></i> Confirm Password
              </label>
              <input type="password" id="confirmPassword" placeholder="Confirm your password" required />
            </div>

            <div className="form-group">
              <label htmlFor="userType">
                <i className="fas fa-briefcase"></i> I am a...
              </label>
              <select id="userType" required>
                <option value="">Select account type</option>
                <option value="jobseeker">Job Seeker</option>
                <option value="employer">Employer</option>
              </select>
            </div>

            <div className="terms">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a> and{" "}
                <a href="#">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="btn-signup">
              Create Account
            </button>

            <div className="login-link">
              Already have an account?{" "}
              <span style={{ cursor: "pointer", color: "blue" }} onClick={() => setShowSignup(false)}>
                Sign in
              </span>
            </div>
          </form>
        )}
      </div>

      <div className="login-right">
        <div className="login-quote">
          <h2>"Success isn't always about greatness. It's about consistency."</h2>
          <p>
            Sign in to access personalized job recommendations, save your favorite listings, and track your applications.
          </p>
        </div>

        <div className="login-features">
          <div className="feature">
            <i className="fas fa-bell"></i>
            <h3>Job Alerts</h3>
            <p>Get notified about new jobs matching your profile</p>
          </div>
          <div className="feature">
            <i className="fas fa-save"></i>
            <h3>Save Jobs</h3>
            <p>Bookmark interesting positions for later</p>
          </div>
          <div className="feature">
            <i className="fas fa-chart-line"></i>
            <h3>Track Applications</h3>
            <p>Monitor the status of all your job applications</p>
          </div>
        </div>

        <div className="back-home">
          <Link to="/"><i className="fas fa-arrow-left"></i> Back to Homepage</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;