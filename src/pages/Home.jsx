import React from "react";
import { Link } from "react-router-dom";
import HomeHero from "../components/HomeHero";
import Product from "../components/Product";
import CartSidebar from "../components/CookingWorkshop";
import { useSite } from "../store/SiteContext";

const Home = () => {
  const { content } = useSite();

  return (
    <div>
      <HomeHero />

      <div className="Aneelas-Trust">
        <p className="Aneelas-trust-text">
          <span className="Aneelas-trust-bold">{content.trustBold} </span>
          {content.trustTitle}
        </p>
        <p className="Aneela-para">{content.trustText}</p>
        <Link to="/shop" className="Aneela-button">Shop Now !</Link>
      </div>

      <Product />
      <CartSidebar />
    </div>
  );
};

export default Home;
