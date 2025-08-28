import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
    const { login, loginWithFacebook, loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/"); // điều hướng về trang chủ
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <img
                        src="https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=100&h=100&fit=crop"
                        alt="Logo"
                        className="login-logo"
                    />
                    <h2>Chào mừng trở lại</h2>
                    <p>Đăng nhập vào tài khoản của bạn</p>
                </div>

                {error && <p className="login-error">{error}</p>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Đăng nhập</button>
                </form>
                <div className="login-footer">
                    <p>Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
