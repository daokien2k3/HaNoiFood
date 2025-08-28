import { useDispatch } from "react-redux";
import { addItem, decreaseItem, removeItem } from "../store/cartSlice";
import storeItems from "../data/item.json";
import { formatCurrency } from "../utilities/formatCurrency";
import "../styles/CartItem.css";

type CartItemProps = {
    id: number;
    quantity: number;
};

export function CartItem({ id, quantity }: CartItemProps) {
    const dispatch = useDispatch();
    const item = storeItems.find(item => item.id === id);
    if (!item) return null;

    return (
        <div className="cart-item">
            <img className="cart-item-img" src={item.imgUrl} alt={item.name} />

            <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">{formatCurrency(item.price)}</div>
            </div>

            <div className="cart-item-controls">
                <button
                    className="quantity-btn"
                    onClick={() => dispatch(decreaseItem(id))}
                >-</button>
                <span className="cart-item-quantity">{quantity}</span>
                <button
                    className="quantity-btn"
                    onClick={() => dispatch(addItem(item))}
                >+</button>
            </div>

            <div className="cart-item-total">
                {formatCurrency(item.price * quantity)}
            </div>

            <button
                className="cart-item-remove"
                onClick={() => dispatch(removeItem(id))}
            >x</button>
        </div>
    );
}