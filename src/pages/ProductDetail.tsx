import { useParams, useNavigate } from "react-router-dom";
import products from "../data/item.json";
import { formatCurrency } from "../utilities/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { addItem, decreaseItem } from "../store/cartSlice";
import "../styles/ProductDetail.css";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import type { RootState } from "../store/store";

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const quantity = useSelector((state: RootState) => {
        const item = state.cart.items.find((i) => i.id === Number(id));
        return item ? item.quantity : 0;
    });

    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return <h2>Product not found</h2>;
    }

    const relatedProducts = products.filter(
        (p) => p.category === product.category && p.id !== product.id
    );

    const handleAddToCart = () => {
        if (!currentUser) {
            const confirmLogin = window.confirm("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Bạn có muốn đăng nhập ngay không?");
            if (confirmLogin) {
                navigate("/login");
            }
            return;
        }
        dispatch(
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                imgUrl: product.imgUrl,
            })
        );
    };

    const handleIncrease = () => {
        dispatch(
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                imgUrl: product.imgUrl,
            })
        );
    };

    const handleDecrease = () => {
        dispatch(decreaseItem(product.id));
    };

    return (
        <div className="product-detail">
            <div className="product-detail-container">
                <div className="product-detail-image">
                    <img src={product.imgUrl} alt={product.name} />
                </div>
                <div className="product-detail-info">
                    <h1>{product.name}</h1>
                    <div className="product-detail-price">{formatCurrency(product.price)}</div>
                    <p className="product-detail-description">{product.description}</p>
                    <div>
                        {quantity === 0 ? (
                            <button className="btn" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                        ) : (
                            <div className="detail-cart-controls">
                                <button className="quantity-btn" onClick={handleDecrease}>-</button>
                                <span className="quantity-text">{quantity}</span>
                                <button className="quantity-btn" onClick={handleIncrease}>+</button>
                            </div>
                        )}

                    </div>
                </div>
            </div>

            <div className="related-products">
                <h2>Sản phẩm cùng loại</h2>
                <div className="related-list">
                    {relatedProducts.map((rp) => (
                        <div
                            className="related-card"
                            key={rp.id}
                            onClick={() => navigate(`/product/${rp.id}`)}
                        >
                            <img src={rp.imgUrl} alt={rp.name} />
                            <div className="related-card-name">{rp.name}</div>
                            <div className="related-card-price">{formatCurrency(rp.price)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
