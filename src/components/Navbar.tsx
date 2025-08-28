import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";
import { useState, useEffect } from "react";

export function Navbar() {
    const navigate = useNavigate();
    const cartQuantity = useSelector((state: RootState) =>
        state.cart?.items?.reduce((total, item) => total + item.quantity, 0) ?? 0
    );

    const { currentUser, logout } = useAuth();
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        setShowDropdown(false);
    }, [currentUser]);

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="logo" onClick={() => navigate("/")}>
                    <img src="/imgs/logo.png" alt="Logo" />
                </div>
                <div className="nav-left">
                    <NavLink to="/" className="nav-link">Home</NavLink>
                    <NavLink to="/store" className="nav-link">Store</NavLink>
                    <NavLink to="/about" className="nav-link">About</NavLink>
                </div>

                <div className="nav-right">
                    <button className="cart-btn" onClick={() => navigate("/cart")}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor">
                            <path d="M96 0C107.5 0 117.4 8.19 119.6 19.51L121.1
                                    32H541.8C562.1 32 578.3 52.25 572.6 72.66L518.6
                                    264.7C514.7 278.5 502.1 288 487.8 288H170.7L179.9
                                    336H488C501.3 336 512 346.7 512 360C512 373.3 501.3
                                    384 488 384H159.1C148.5 384 138.6 375.8 136.4 364.5L76.14
                                    48H24C10.75 48 0 37.25 0 24C0 10.75 10.75 0 24 0H96zM128
                                    464C128 437.5 149.5 416 176 416C202.5 416 224 437.5 224
                                    464C224 490.5 202.5 512 176 512C149.5 512 128 490.5 128
                                    464zM512 464C512 490.5 490.5 512 464 512C437.5 512 416
                                    490.5 416 464C416 437.5 437.5 416 464 416C490.5 416 512
                                    437.5 512 464z" />
                        </svg>
                        {cartQuantity > 0 && <div className="cart-badge">{cartQuantity}</div>}
                    </button>

                    {!currentUser ? (
                        <NavLink to="/login" className="login-link">Login</NavLink>
                    ) : (
                        <div
                            className="user-menu"
                            onMouseEnter={() => setShowDropdown(true)}
                            onMouseLeave={() => setShowDropdown(false)}
                        >
                            <div className="user-avatar">
                                {currentUser.email?.charAt(0).toUpperCase() || "U"}
                            </div>
                            {showDropdown && (
                                <div className="dropdown">
                                    <div onClick={() => navigate("/my-orders")}>Đơn hàng</div>
                                    <div onClick={handleLogout}>Đăng xuất</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
