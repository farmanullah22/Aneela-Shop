import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeHero.css';
import { asset } from '../utils/asset';
import { useSite } from '../store/SiteContext';

export default function CustomerReviews() {
  const navigate = useNavigate();
  const { content } = useSite();

  return (
    <div className="customer-reviews">
      <h2 className="reviews-title">{content.reviewsTitle}</h2>
      <div className="reviews-container">
        {/* Left Side: Image */}
        <div className="review-image">
          <img src={asset("/images/ItemImg/5.jpg")} alt="Customer Review" />
        </div>

        {/* Right Side: Review Details */}
        <div className="review-content">
          <p className="rating">
            <strong>{content.reviewsRating}</strong> ⭐⭐⭐⭐⭐
          </p>
          <p className="review-text">{content.reviewsText}</p>
          <button className="shop-button" onClick={() => navigate('/shop')}>
            {content.shopButton}
          </button>
        </div>
      </div>
    </div>
  );
}
