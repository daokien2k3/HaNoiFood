import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store/store";
import { formatCurrency } from "../utilities/formatCurrency";
import storeItems from "../data/item.json";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../store/cartSlice";
import { addOrder } from "../store/orderSlice";
import { getAuth } from "firebase/auth";
import "../styles/Checkout.css";

const CheckoutPage = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const auth = getAuth();
    const currentUser = auth.currentUser;

    const [address, setAddress] = useState("");
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [phone, setPhone] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("cod");

    const total = cartItems.reduce((total, cartItem) => {
        const item = storeItems.find((i) => i.id === cartItem.id);
        return total + (item?.price || 0) * cartItem.quantity;
    }, 0);

    useEffect(() => {
        if (address.length < 3) {
            setSuggestions([]);
            return;
        }

        const fetchSuggestions = async () => {
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(address)}`
                );
                const data = await res.json();
                setSuggestions(data);
            } catch (err) {
                console.error("Lỗi khi gọi Nominatim API:", err);
            }
        };

        const debounce = setTimeout(fetchSuggestions, 500);
        return () => clearTimeout(debounce);
    }, [address]);

    const handleOrder = () => {
        if (!address || !phone) {
            alert("Vui lòng nhập đầy đủ địa chỉ và số điện thoại");
            return;
        }

        if (!currentUser) {
            alert("Bạn cần đăng nhập để đặt hàng");
            return;
        }

        const uid = currentUser.uid;

        const orderData = {
            id: Date.now(),
            address,
            phone,
            paymentMethod,
            items: cartItems,
            total,
            createdAt: new Date().toISOString(),
        };

        dispatch(addOrder({ userId: uid, order: orderData }));
        dispatch(clearCart());
        navigate("/my-orders");
    };

    return (
        <div className="checkout-page">
            <h2>Thanh toán</h2>

            <div className="checkout-form">
                <label>Địa chỉ:</label>
                <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                {/* {suggestions.length > 0 && (
                    <ul className="address-suggestions">
                        {suggestions.map((sug, index) => (
                            <li
                                key={index}
                                onClick={() => {
                                    setAddress(sug.display_name);
                                    setSuggestions([]);
                                }}
                            >
                                {sug.display_name}
                            </li>
                        ))}
                    </ul>
                )} */}

                <label>Số điện thoại:</label>
                <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <label>Phương thức thanh toán:</label>
                <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                >
                    <option value="cod">Thanh toán khi nhận hàng (COD)</option>
                </select>

                <div className="checkout-total">
                    Tổng cộng: {formatCurrency(total)}
                </div>

                <button onClick={handleOrder}>Xác nhận đặt hàng</button>
            </div>
        </div>
    );
};

export default CheckoutPage;
