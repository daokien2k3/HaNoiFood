import React from "react";
import "../styles/Home.css";
import aboutImage from "../assets/about.jpg";
import { NavLink } from "react-router-dom";

const AboutSection: React.FC = () => {
    return (
        <section className="about">
            <div className="about-container">
                <div className="about-img-wrapper">
                    <img src={aboutImage} alt="About Us" className="about-img" />
                </div>
                <div className="about-content">
                    <h2 className="about-title">Về chúng tôi</h2>
                    <p>
                        <strong>Ẩm Thực Hà Nội</strong> tự hào mang đến những món ăn
                        <span className="highlight"> truyền thống Việt Nam</span>,
                        được chế biến từ <span className="highlight">nguyên liệu tươi ngon </span>
                        và công thức đặc trưng.
                        Đội ngũ của chúng tôi luôn nỗ lực để đem đến cho khách hàng
                        <span className="highlight"> trải nghiệm ẩm thực tốt nhất</span>.
                    </p>
                    <NavLink to="/about" className="about-btn">Tìm hiểu thêm</NavLink>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
