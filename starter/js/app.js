// Bài thi CSE122: viết JavaScript tại đây.

const products = [
  {
    id: 1,
    name: "Laptop Pro 14",
    description: "Hiệu năng mạnh mẽ, thiết kế mỏng nhẹ.",
    price: 16990000,
    image: "assets/images/item-01.jpg",
  },
  {
    id: 2,
    name: "Smartphone Pro",
    description: "Camera 48 MP, màn hình sắc nét.",
    price: 21990000,
    image: "assets/images/item-02.jpg",
  },
  {
    id: 3,
    name: "Tai nghe Wireless",
    description: "Âm thanh chất lượng, chống ồn tốt.",
    price: 2990000,
    image: "assets/images/item-03.jpg",
  },
];

let cart = [];

function formatCurrency(amount) {
  return amount.toLocaleString("vi-VN") + " đ";
}
