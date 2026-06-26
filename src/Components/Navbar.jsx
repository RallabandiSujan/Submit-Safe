import React, { useState, useEffect } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import "./Navbar.css";

function Navbar() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const toggleTheme = () => {
    setTheme(
      theme === "dark"
        ? "light"
        : "dark"
    );
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          <img
            src="/submitsafe-logo.png"
            alt="SubmitSafe"
            className="logo-img-full"
          />

          <span className="logo-text">
            SubmitSafe
          </span>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          <a href="#about">Platform</a>
          <a href="#features">Features</a>
          <a href="#roles">Roles</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
        </nav>

        {/* Right Side Actions */}
        <div className="nav-actions">
          <button className="theme-btn"
           onClick={toggleTheme}>
           {theme === "dark" ? <FiMoon /> : <FiSun />} 
          </button>

          <button className="demo-btn">
            Book Demo
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;