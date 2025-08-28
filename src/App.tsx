import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { Store } from './pages/Store';
import About from './pages/About';
import { Navbar } from './components/Navbar';
import './App.css';
import CartPage from './pages/Cart';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MyOrdersPage from './pages/MyOrder';
import CheckOutPage from './pages/CheckOut';

function App() {
  return (
    <>
      <Navbar />
      <div className="custom-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          <Route path="/checkout" element={<CheckOutPage />} />
        </Routes>
        <ToastContainer position="top-center" autoClose={2000} />
      </div>
    </>
  );
}

export default App;
