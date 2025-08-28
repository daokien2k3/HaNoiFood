import React from "react";
import "../styles/Home.css";
import bannerImage from "../assets/banner.jpg";
import { NavLink } from "react-router-dom";

const Banner: React.FC = () => {
    return (
        <section className="banner">
            <img src={bannerImage} alt="Banner" className="banner-image" />
            <div className="banner-content">
                <h1>Chào mừng đến với Ẩm Thực Hà Nội</h1>
                <p>Website chuyên cung cấp món ăn ngon và chất lượng</p>
                <NavLink to="/store" className="banner-btn">Khám phá ngay</NavLink>
            </div>
        </section>
    );
};

export default Banner;
