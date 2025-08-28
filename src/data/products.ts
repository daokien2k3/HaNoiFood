export interface Product {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
}

export const products: Product[] = [
    { id: 1, name: "Bún chả", price: 10, imgUrl: "/imgs/bun.jpg" },
    { id: 2, name: "Kem socola", price: 8, imgUrl: "/imgs/kem.jpg" },
    { id: 3, name: "Trà đào", price: 5, imgUrl: "/imgs/tra.jpg" },
    { id: 4, name: "Xôi xéo", price: 15, imgUrl: "/imgs/xoi.jpg" },
    { id: 5, name: "Bánh mì pate", price: 12, imgUrl: "/imgs/banhmi-pate.jpg" },
    { id: 6, name: "Bánh mì thịt nướng", price: 18, imgUrl: "/imgs/banhmi-thitnuong.jpg" },
    { id: 7, name: "Bún đậu mắm tôm", price: 25, imgUrl: "/imgs/bun-dau.jpg" },
    { id: 8, name: "Kem dừa", price: 10, imgUrl: "/imgs/kem-dua.jpg" },
    { id: 9, name: "Kem trà xanh", price: 9, imgUrl: "/imgs/kem-traxanh.jpg" },
    { id: 10, name: "Trà mận", price: 6, imgUrl: "/imgs/tra-man.jpg" },
    { id: 11, name: "Trà tắc", price: 5, imgUrl: "/imgs/tra-tac.jpg" },
    { id: 12, name: "Xôi lạc", price: 14, imgUrl: "/imgs/xoi-lac.jpg" },
];
