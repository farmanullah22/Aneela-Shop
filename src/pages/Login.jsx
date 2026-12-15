import React, { useState } from "react";
import { Link } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import "./Login.css";

const DEMO_USER = "admin";
const DEMO_PASS = "aneela123";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem("aneela_admin") === "1"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username.trim() === DEMO_USER && password === DEMO_PASS) {
      localStorage.setItem("aneela_admin", "1");
      setLoggedIn(true);
    } else {
      setError("Incorrect username or password.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("aneela_admin");
    setLoggedIn(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <>
      <div className="login-page">
        <div className="login-card">
          <p className="login-eyebrow">Aneela&apos;s</p>
          <h1 className="login-title">{loggedIn ? "Welcome, Admin" : "Admin Login"}</h1>
          <p className="login-subtitle">
            {loggedIn
              ? "You are signed in to the Aneela's admin area."
              : "Sign in to manage your store."}
          </p>

          {loggedIn ? (
            <div className="login-success">
              <div className="login-success-badge">Signed in</div>
              <p className="login-success-text">
                This is a demo admin session for the Aneela&apos;s storefront.
              </p>
              <div className="login-actions">
                <Link to="/dashboard" className="login-btn login-btn-primary">
                  Go to dashboard
                </Link>
                <Link to="/shop" className="login-btn login-btn-secondary">
                  Shop
                </Link>
                <button type="button" className="login-btn login-btn-secondary" onClick={handleLogout}>
                  Log out
                </button>
              </div>
            </div>
          ) : (
            <form className="login-form" onSubmit={handleSubmit}>
              <label className="login-label" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                className="login-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="username"
                required
              />

              <label className="login-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="login-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />

              {error && <p className="login-error" role="alert">{error}</p>}

              <button type="submit" className="login-btn login-btn-primary login-submit">
                Sign in
              </button>

              <p className="login-hint">
                Store administrator access only.
              </p>
            </form>
          )}
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default Login;
