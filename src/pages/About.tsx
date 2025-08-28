import React from "react";
import "../styles/About.css";
import aboutImage from "../assets/about.jpg";
import chefImage from "../assets/chef.jpg";
import team1 from "../assets/team1.jpg";
import team2 from "../assets/team2.jpg";
import team3 from "../assets/team3.jpg";

const About: React.FC = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <h1>Về Chúng Tôi</h1>
                <p>
                    Chào mừng bạn đến với <strong>Ẩm Thực Hà Nội</strong>, nơi mang đến
                    trải nghiệm ẩm thực truyền thống Việt Nam với hương vị độc đáo và chất lượng tuyệt hảo.
                </p>
            </section>

            <section className="about-content-section">
                <div className="about-image-wrapper">
                    <img src={aboutImage} alt="About Us" className="about-main-img" />
                </div>
                <div className="about-text">
                    <h2>Giới thiệu</h2>
                    <p>
                        Ẩm Thực Hà Nội được thành lập với mong muốn mang những món ăn truyền
                        thống đến gần hơn với mọi người. Chúng tôi sử dụng những nguyên liệu
                        tươi ngon nhất, kết hợp cùng công thức chế biến tinh tế để tạo ra
                        những món ăn đậm đà bản sắc dân tộc.
                    </p>
                    <p>
                        Chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu,
                        không ngừng cải tiến quy trình phục vụ và tìm kiếm nguồn nguyên liệu tốt nhất.
                    </p>
                </div>
            </section>

            <section className="about-mvv">
                <div className="mvv-item">
                    <h3>Sứ mệnh</h3>
                    <p>
                        Mang hương vị truyền thống đến từng gia đình với chất lượng đảm bảo,
                        an toàn và đậm đà văn hóa ẩm thực Việt.
                    </p>
                </div>
                <div className="mvv-item">
                    <h3>Tầm nhìn</h3>
                    <p>
                        Trở thành thương hiệu ẩm thực hàng đầu, đưa món ăn Việt vươn tầm quốc tế.
                    </p>
                </div>
                <div className="mvv-item">
                    <h3>Giá trị cốt lõi</h3>
                    <ul>
                        <li>Chất lượng là ưu tiên số một</li>
                        <li>Tận tâm trong từng món ăn</li>
                        <li>Đổi mới và sáng tạo không ngừng</li>
                    </ul>
                </div>
            </section>

            <section className="about-chef">
                <img src={chefImage} alt="Chef" className="chef-img" />
                <div className="chef-text">
                    <h2>Đầu Bếp Chính</h2>
                    <p>
                        Bếp trưởng của chúng tôi, <strong>Vũ Huy Hoàng</strong>, với hơn
                        20 năm kinh nghiệm trong ngành ẩm thực, đã nghiên cứu và sáng tạo ra
                        những công thức mang hương vị đặc trưng, kết hợp hài hòa giữa truyền
                        thống và hiện đại.
                    </p>
                </div>
            </section>

            <section className="about-team">
                <h2>Đội Ngũ Của Chúng Tôi</h2>
                <div className="team-list">
                    <div className="team-card">
                        <img src={team1} alt="Team member" />
                        <h4>Nguyễn Văn A</h4>
                        <p>Chuyên gia pha chế</p>
                    </div>
                    <div className="team-card">
                        <img src={team2} alt="Team member" />
                        <h4>Phạm Văn B</h4>
                        <p>Chuyên gia ẩm thực</p>
                    </div>
                    <div className="team-card">
                        <img src={team3} alt="Team member" />
                        <h4>Lê Ngọc C</h4>
                        <p>Chuyên viên chăm sóc khách hàng</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
