import { useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { CartItem } from "../components/CartItem";
import storeItems from "../data/item.json";
import { formatCurrency } from "../utilities/formatCurrency";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

const CartPage = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const navigate = useNavigate();

    const total = cartItems.reduce((total, cartItem) => {
        const item = storeItems.find(i => i.id === cartItem.id);
        return total + (item?.price || 0) * cartItem.quantity;
    }, 0);

    return (
        <div className="shopcart-page">
            <div className="shopcart-container">
                <h2>Shopping Cart</h2>
                <div className="shopcart-body">
                    {cartItems.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <>
                            {cartItems.map(item => (
                                <CartItem key={item.id} {...item} />
                            ))}
                            <div className="shopcart-total">
                                Total: {formatCurrency(total)}
                            </div>
                            <div className="checkout-button-container">
                                <button
                                    className="btn checkout-btn"
                                    onClick={() => navigate("/checkout")}
                                >
                                    Tiếp tục thanh toán
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartPage;