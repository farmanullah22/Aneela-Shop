import React from "react";
import { Link, Navigate } from "react-router-dom";
import Myfooter from "../components/Myfooter";
import ProductManager from "../components/ProductManager";
import { useSite } from "../store/SiteContext";
import "./Admin.css";

const AdminProducts = () => {
  const { isLoggedIn } = useSite();

  if (!isLoggedIn()) return <Navigate to="/login" replace />;

  return (
    <>
      <div className="ad-page">
        <div className="ad-shell">
          <Link className="store-back" to="/dashboard">← Back to dashboard</Link>
          <ProductManager />
        </div>
      </div>
      <Myfooter />
    </>
  );
};

export default AdminProducts;
