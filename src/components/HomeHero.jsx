import React from 'react';
import './HomeHero.css';
import { asset } from '../utils/asset';

export default function HomeHero() {
  return (
    <div className="hero">
        <img src={asset("/images/shopBack.jpg")} className='Home-hero-image' alt="Hero-Image" />
      <p className="hero-head-text">
        Aneela's in Peshawar! <br />
        Homemade Frozen Food.
      </p>
    </div>
  );
}
