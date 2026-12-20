import React from "react";
import "./HomeHero.css";
import Myfooter from "./Myfooter";
import { asset } from "../utils/asset";
import { useSite } from "../store/SiteContext";

const ImageGrid = () => {
  const { content } = useSite();

  return (
    <>
    <p className="cooking-head-text">
      {content.workshopTitle}
    </p>
    <div className="image-grid">
      {/* First Row */}
      <div className="row">
        <img src={asset("/images/ItemImg/cook1.jpg")} alt="First" className="image first" />
        <img src={asset("/images/ItemImg/cook2.jpg")} alt="Second" className="image second big" />
        <img src={asset("/images/ItemImg/cook3.jpg")} alt="Third" className="image third" />
      </div>

      {/* Second Row */}
      <div className="row">
        <img src={asset("/images/ItemImg/cook4.jpg")} alt="First" className="image first" />
        <img src={asset("/images/ItemImg/cook5.jpg")} alt="Second" className="image second small" />
        <img src={asset("/images/ItemImg/cook6.jpg")} alt="Third" className="image third" />
      </div>
    </div>

    <Myfooter />
    </>
  );
};

export default ImageGrid;
