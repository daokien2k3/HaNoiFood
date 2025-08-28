import React from "react";
import "../styles/Home.css";

const Footer: React.FC = () => {
    return (
        <footer className="footer" id="footer">
            <div className="footer-container">
                <div className="footer-links">
                    <h3>Điều hướng</h3>
                    <ul>
                        <li>Trang chủ</li>
                        <li>Thực đơn</li>
                        <li>Về chúng tôi</li>
                        <li>Liên hệ</li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3>Chính sách</h3>
                    <ul>
                        <li>Chính sách bảo mật</li>
                        <li>Điều khoản sử dụng</li>
                        <li>Chính sách hoàn trả</li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h3>Liên hệ</h3>
                    <ul>
                        <li>📞 0975 xxx xxx</li>
                        <li>📧 amthuchanoi@gmail.com</li>
                        <li>📍 123 Đường Hà Nội, Việt Nam</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
