import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { addItem, decreaseItem } from "../store/cartSlice";
import { formatCurrency } from "../utilities/formatCurrency";
import "../styles/StoreItem.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

type StoreItemProps = {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
};

export function StoreItem({ id, name, price, imgUrl }: StoreItemProps) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const quantity = useSelector((state: RootState) => {
        const item = state.cart?.items?.find((i) => i.id === id);
        return item ? item.quantity : 0;
    });

    const handleAddToCart = () => {
        if (!currentUser) {
            const confirmLogin = window.confirm("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Bạn có muốn đăng nhập ngay không?");
            if (confirmLogin) {
                navigate("/login");
            }
            return;
        }
        dispatch(addItem({ id, name, price, imgUrl }));
    };

    return (
        <div className="store-card">
            <img
                src={imgUrl}
                className="store-card-img"
                alt={name}
                onClick={() => navigate(`/product/${id}`)}
                style={{ cursor: "pointer" }}
            />
            <div className="store-card-body">
                <div className="store-card-title">
                    <span className="store-item-name">{name}</span>
                    <span className="store-item-price">{formatCurrency(price)}</span>
                </div>
                <div className="store-card-footer">
                    {quantity === 0 ? (
                        <button className="btn full-width" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                    ) : (
                        <div className="cart-controls">
                            <div className="quantity-controls">
                                <button onClick={() => dispatch(decreaseItem(id))}>-</button>
                                <span className="quantity-text">{quantity}</span>
                                <button onClick={handleAddToCart}>+</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
