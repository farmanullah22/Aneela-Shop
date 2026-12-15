import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "./Myfooter.css"; // Ensure you use a separate CSS file for the footer

const Myfooter = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container footer-content">
        <div className=" footer-about">
          <h3 className='footerabout'>About Us</h3>
          <p className='footer-para'>
            Aneela Khan, founder of Aneela’s, turned her passion for cooking into a thriving business
            offering fresh homemade desi and frozen food across Peshawar.
          </p>
        </div>
        
        <div className="footer-section footer-content Menus">
          <ul>
          <h3 className="footerli">Menu</h3>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        <div className="footer-Quick">
          <h3 className='footerli'>Quick Links</h3>
          <ul>
            <li><a href="/">Privacy Policy</a></li>
            <li><a href="/">Order Return and Refund Policy</a></li>
            <li><a href="/">Ordering and Shipping Policy</a></li>
            <li><a href="/">Food Authority License</a></li>
          </ul>
        </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button className="scroll-to-top" onClick={scrollToTop}>↑</button>
      )}
    </footer>
  );
};

export default Myfooter;
