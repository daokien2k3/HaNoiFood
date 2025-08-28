import React from "react";
import "../styles/Home.css";
import featureIcon1 from "../assets/delivery.png";
import featureIcon2 from "../assets/menu.png";
import featureIcon3 from "../assets/quality.png";
import { NavLink } from "react-router-dom";

const features = [
    {
        title: "Giao hàng nhanh",
        desc: "Đảm bảo giao hàng tận nơi trong thời gian sớm nhất.",
        icon: featureIcon1
    },
    {
        title: "Món ăn đa dạng",
        desc: "Thực đơn phong phú với các món ăn đặc trưng.",
        icon: featureIcon2
    },
    {
        title: "Chất lượng đảm bảo",
        desc: "Nguyên liệu tươi sạch, an toàn vệ sinh thực phẩm.",
        icon: featureIcon3
    },
];

const FeaturesSection: React.FC = () => {
    return (
        <section className="features">
            <h2>Điểm nổi bật</h2>
            <div className="feature-list">
                {features.map((f, idx) => (
                    <div key={idx} className="feature-card fade-in-up" style={{ animationDelay: `${idx * 0.2}s` }}>
                        <img src={f.icon} alt={f.title} className="feature-icon" />
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                        <NavLink to="/store" className="feature-btn">Xem chi tiết</NavLink>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
