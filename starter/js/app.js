// 1. Dữ liệu 3 sản phẩm theo đúng đề bài EX01 và ảnh trong starter.zip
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

// Giỏ hàng mẫu ban đầu: Laptop Pro 14 x1, Smartphone Pro x2 (Tổng SL: 3, Tổng tiền: 60.970.000 ₫)
// (Nếu muốn giỏ hàng bắt đầu trống, đổi thành: let cart = [];)
let cart = [
  { id: 1, quantity: 1 },
  { id: 2, quantity: 2 },
];

// Định dạng tiền VNĐ
function formatCurrency(amount) {
  return Number(amount).toLocaleString("vi-VN") + " ₫";
}

// Chống lỗi HTML/XSS khi hiển thị chuỗi người dùng nhập
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return map[char];
  });
}

// Render 3 thẻ sản phẩm ra khu vực Catalog
function renderProducts() {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  productList.innerHTML = products
    .map(
      (product) => `
      <div class="col">
        <div class="card h-100 product-card p-3">
          <div class="product-img-wrap mb-3">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" />
          </div>
          <div class="card-body d-flex flex-column p-0">
            <h5 class="card-title fw-bold mb-1">${escapeHtml(product.name)}</h5>
            <p class="card-text text-muted small mb-3">${escapeHtml(product.description)}</p>
            <div class="mt-auto">
              <p class="fw-bold text-primary fs-5 mb-3">${formatCurrency(product.price)}</p>
              <button
                type="button"
                class="btn btn-primary w-100 fw-semibold btn-add-cart"
                data-id="${product.id}"
              >
                + Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Chức năng 1: Thêm sản phẩm; nếu đã có trong giỏ thì cập nhật quantity hiện tại
function addToCart(productId) {
  const id = Number(productId);
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  renderCart();
}

// Chức năng 2: Tăng/giảm số lượng; không giữ dòng có quantity <= 0
function updateQuantity(productId, delta) {
  const id = Number(productId);
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
  }

  renderCart();
}

// Chức năng 3a: Xóa từng sản phẩm
function removeFromCart(productId) {
  const id = Number(productId);
  cart = cart.filter((item) => item.id !== id);
  renderCart();
}

// Chức năng 3b: Clear Cart (Xóa toàn bộ giỏ hàng)
function clearCart() {
  cart = [];
  renderCart();
}

// Chức năng 4: Tính subtotal từng dòng, grand total và cập nhật cart counter theo tổng quantity
function renderCart() {
  const cartBody = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("empty-cart-msg");
  const grandTotalEl = document.getElementById("cart-grand-total");
  const counterEl = document.getElementById("cart-counter");
  const clearBtn = document.getElementById("btn-clear-cart");

  if (!cartBody || !grandTotalEl || !counterEl) return;

  if (cart.length === 0) {
    cartBody.innerHTML = "";
    if (emptyMsg) emptyMsg.classList.remove("d-none");
    grandTotalEl.textContent = formatCurrency(0);
    counterEl.textContent = "0";
    if (clearBtn) clearBtn.disabled = true;
    return;
  }

  if (emptyMsg) emptyMsg.classList.add("d-none");
  if (clearBtn) clearBtn.disabled = false;

  let grandTotal = 0;
  let totalQuantity = 0;

  cartBody.innerHTML = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return "";

      const subtotal = product.price * item.quantity;
      grandTotal += subtotal;
      totalQuantity += item.quantity;

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" class="cart-thumb" />
              <span class="fw-semibold">${escapeHtml(product.name)}</span>
            </div>
          </td>
          <td class="text-end text-muted">${formatCurrency(product.price)}</td>
          <td class="text-center">
            <div class="qty-control">
              <button type="button" class="btn-qty-dec" data-id="${product.id}" aria-label="Giảm số lượng">&minus;</button>
              <span>${item.quantity}</span>
              <button type="button" class="btn-qty-inc" data-id="${product.id}" aria-label="Tăng số lượng">+</button>
            </div>
          </td>
          <td class="text-end fw-bold text-primary">${formatCurrency(subtotal)}</td>
          <td class="text-center">
            <button type="button" class="btn btn-link text-danger text-decoration-none btn-sm p-0 btn-remove-item" data-id="${product.id}">
              Xóa
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  grandTotalEl.textContent = formatCurrency(grandTotal);
  counterEl.textContent = String(totalQuantity);
}

// Chức năng 5: Kiểm tra Full Name, Email, Phone Number và hiển thị feedback khi submit
function handleCheckoutSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const feedbackEl = document.getElementById("checkout-feedback");

  if (!fullNameInput || !emailInput || !phoneInput || !feedbackEl) return;

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;

  let isValid = true;

  // Kiểm tra Full Name
  if (fullName.length < 2) {
    fullNameInput.classList.add("is-invalid");
    fullNameInput.classList.remove("is-valid");
    isValid = false;
  } else {
    fullNameInput.classList.remove("is-invalid");
    fullNameInput.classList.add("is-valid");
  }

  // Kiểm tra Email
  if (!emailRegex.test(email)) {
    emailInput.classList.add("is-invalid");
    emailInput.classList.remove("is-valid");
    isValid = false;
  } else {
    emailInput.classList.remove("is-invalid");
    emailInput.classList.add("is-valid");
  }

  // Kiểm tra Phone Number (đúng 10 chữ số)
  if (!phoneRegex.test(phone)) {
    phoneInput.classList.add("is-invalid");
    phoneInput.classList.remove("is-valid");
    isValid = false;
  } else {
    phoneInput.classList.remove("is-invalid");
    phoneInput.classList.add("is-valid");
  }

  // Kiểm tra nếu giỏ hàng trống
  if (cart.length === 0) {
    feedbackEl.innerHTML = `
      <div class="alert alert-warning mb-0 small" role="alert">
        Giỏ hàng đang trống. Vui lòng thêm ít nhất 1 sản phẩm trước khi đặt hàng.
      </div>
    `;
    return;
  }

  if (!isValid) {
    feedbackEl.innerHTML = `
      <div class="alert alert-danger mb-0 small" role="alert">
        Vui lòng kiểm tra lại các trường thông tin bắt buộc.
      </div>
    `;
    return;
  }

  const grandTotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  feedbackEl.innerHTML = `
    <div class="alert alert-success mb-0 small" role="alert">
      <strong>Đặt hàng thành công!</strong><br />
      Cảm ơn <strong>${escapeHtml(fullName)}</strong>. Đơn hàng trị giá <strong>${formatCurrency(grandTotal)}</strong> đã được ghi nhận (mô phỏng).
    </div>
  `;

  form.reset();
  [fullNameInput, emailInput, phoneInput].forEach((input) => {
    input.classList.remove("is-valid", "is-invalid");
  });
}

// Khởi chạy ứng dụng và gắn sự kiện (Event Delegation)
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();

  document.addEventListener("click", (event) => {
    const addBtn = event.target.closest(".btn-add-cart");
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      return;
    }

    const decBtn = event.target.closest(".btn-qty-dec");
    if (decBtn) {
      updateQuantity(decBtn.dataset.id, -1);
      return;
    }

    const incBtn = event.target.closest(".btn-qty-inc");
    if (incBtn) {
      updateQuantity(incBtn.dataset.id, 1);
      return;
    }

    const removeBtn = event.target.closest(".btn-remove-item");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.id);
      return;
    }

    if (event.target.closest("#btn-clear-cart")) {
      clearCart();
    }
  });

  const checkoutForm = document.getElementById("checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    ["fullName", "email", "phone"].forEach((id) => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener("input", () => {
          input.classList.remove("is-invalid");
        });
      }
    });
  }
});