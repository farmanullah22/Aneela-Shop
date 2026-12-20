import React from "react";
import "./About.css";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import Myfooter from "../components/Myfooter";
import { useSite } from "../store/SiteContext";

function About() {
  const { content } = useSite();

  return (
    <div>
      <div className="about-container">
        <h2 className="about-heading">{content.aboutTitle}</h2>
        <p className="about-description">{content.aboutText}</p>
        <h3 className="about-subheading">Let's Connect</h3>
        <div className="social-icons">
          <a href="#" className="social-icon facebook"><FaFacebookF /></a>
          <a href="#" className="social-icon twitter"><FaTwitter /></a>
          <a href="#" className="social-icon youtube"><FaYoutube /></a>
        </div>
        <h3 className="about-subheading">Call Us</h3>
      </div>
      <Myfooter />
    </div>
  );
}

export default About;
