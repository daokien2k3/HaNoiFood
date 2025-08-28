import { useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { formatCurrency } from "../utilities/formatCurrency";
import { useAuth } from "../context/AuthContext";
import "../styles/MyOrders.css";

type OrderItem = {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
    quantity: number;
};

type Order = {
    id: number;
    address: string;
    phone: string;
    paymentMethod: string;
    items: OrderItem[];
    total: number;
    createdAt: string;
};

const MyOrdersPage = () => {
    const { currentUser } = useAuth();

    const orders = useSelector(
        (state: RootState) =>
            (state.orders.orders[currentUser?.uid || ""] as Order[]) || []
    );

    if (!currentUser) {
        return <p>Bạn cần đăng nhập để xem đơn hàng.</p>;
    }

    return (
        <div className="orders-container">
            <h2>Đơn hàng của tôi</h2>
            {orders.length === 0 ? (
                <p>Bạn chưa có đơn hàng nào.</p>
            ) : (
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Sản phẩm</th>
                            <th>Số điện thoại</th>
                            <th>Địa chỉ</th>
                            <th>Phương thức</th>
                            <th>Tổng</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>
                                    {order.items.map((item) => (
                                        <div key={item.id} className="order-item">
                                            <img src={item.imgUrl} alt={item.name} />
                                            <span>
                                                {item.name} x{item.quantity}
                                            </span>
                                        </div>
                                    ))}
                                </td>
                                <td>{order.phone}</td>
                                <td>{order.address}</td>
                                <td>{order.paymentMethod}</td>
                                <td>{formatCurrency(order.total)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default MyOrdersPage;
