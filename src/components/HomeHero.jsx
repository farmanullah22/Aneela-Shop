import React from 'react';
import './HomeHero.css';
import { asset } from '../utils/asset';
import { useSite } from '../store/SiteContext';

export default function HomeHero() {
  const { content } = useSite();

  return (
    <div className="hero">
        <img src={asset("/images/shopBack.jpg")} className='Home-hero-image' alt="Hero-Image" />
      <p className="hero-head-text">
        {content.heroTitle} <br />
        {content.heroSubtitle}
      </p>
    </div>
  );
}
