import { useState } from "react";
import storeItems from "../data/item.json";
import { StoreItem } from "../components/StoreItem";
import { FaSearch } from "react-icons/fa";
import "../styles/Store.css";

export function Store() {
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("");
    const [priceRange, setPriceRange] = useState("");

    const filteredItems = storeItems.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category ? item.category === category : true;

        let matchesPrice = true;
        if (priceRange) {
            const [min, max] = priceRange.split("-").map(Number);
            if (max) {
                matchesPrice = item.price >= min && item.price <= max;
            } else {
                matchesPrice = item.price >= min;
            }
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    return (
        <div>
            <div className="search-filter-bar">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Tìm món ăn..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <FaSearch className="search-icon" />
                </div>

                <div className="filter-options">
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">Tất cả loại</option>
                        <option value="bún">Bún</option>
                        <option value="kem">Kem</option>
                        <option value="trà">Trà</option>
                        <option value="xôi">Xôi</option>
                        <option value="bánh mì">Bánh mì</option>
                    </select>

                    <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                        <option value="">Tất cả giá</option>
                        <option value="0-10">Dưới 10</option>
                        <option value="10-20">10 - 20</option>
                        <option value="20-30">20 - 30</option>
                        <option value="30-">Trên 30</option>
                    </select>
                </div>
            </div>

            <div className="store-grid">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                        <div className="store-item-wrapper" key={item.id}>
                            <StoreItem {...item} />
                        </div>
                    ))
                ) : (
                    <p className="no-result">Không tìm thấy món nào</p>
                )}
            </div>
        </div>
    );
}