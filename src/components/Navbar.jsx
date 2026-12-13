import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";
import { asset } from "../utils/asset";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top">
        <p className="top-text">Home Delivery Available in Peshawar</p>
        <p className="top-contact">Call us: +92 317-1670742</p>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          {/* Menu Icon for Mobile */}
          <div className="menu-icon" onClick={toggleSidebar}>
            <FaBars />
          </div>

          {/* Logo */}
          <Link to="/" className="logo">
            <img src={asset("/images/Aneelas.png")} alt="Logo" className="logo-img" />
          </Link>

          {/* Navbar Links for Larger Screens */}
          <ul className="nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/shop">SHOP</Link></li>
            <li><Link to="/about">ABOUT US</Link></li>
            <li><Link to="/contact">CONTACT US</Link></li>
          </ul>

          {/* Cart Icon */}
          <div className="cart-icon">
            <Link to="/cart">
              <FaShoppingCart />
              <span className="cart-badge">0</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Sidebar Menu for Mobile */}
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="close-btn" onClick={toggleSidebar}>
          <FaTimes />
        </div>
        <ul className="sidebar-links">
          <li><Link to="/" onClick={toggleSidebar}>HOME</Link></li>
          <li><Link to="/shop" onClick={toggleSidebar}>SHOP</Link></li>
          <li><Link to="/about" onClick={toggleSidebar}>ABOUT US</Link></li>
          <li><Link to="/contact" onClick={toggleSidebar}>CONTACT US</Link></li>
        </ul>
      </div>

      {/* Overlay when Sidebar is Open */}
      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Navbar;
