let products = JSON.parse(localStorage.onebokProducts || "null") || [
  ["Peak Milk 400g", 1200, 18, "Dairy"],
  ["Golden Penny Spaghetti", 950, 4, "Food"],
  ["Indomie Chicken 70g", 750, 34, "Food"],
  ["Milo 450g", 5200, 11, "Drinks"],
  ["Dettol Antiseptic 250ml", 2800, 9, "Home Care"],
  ["Eva Water 75cl", 500, 42, "Drinks"],
  ["Power Oil 1L", 4300, 15, "Food"],
  ["Closeup Toothpaste", 2100, 7, "Personal Care"],
];
let cart = [];
function drawProducts(list = products) {
  document.getElementById("products").innerHTML = list
    .map(
      (p, i) =>
        `<button class="product" onclick="add(${i})"><small>${p[3]}</small><h3>${p[0]}</h3><strong>${OS.money(p[1])}</strong><small>${p[2]} in stock</small></button>`,
    )
    .join("");
}
function add(i) {
  let x = cart.find((a) => a.i === i);
  x ? x.q++ : cart.push({ i, q: 1 });
  drawCart();
}
function drawCart() {
  let b = document.getElementById("cartItems");
  document.getElementById("count").textContent =
    "(" + cart.reduce((a, x) => a + x.q, 0) + ")";
  let total = cart.reduce((a, x) => a + products[x.i][1] * x.q, 0);
  document.getElementById("total").textContent = OS.money(total);
  if (!cart.length) {
    b.innerHTML =
      '<div class="empty"><strong>No items yet</strong><p>Scan an item or tap a product to add it.</p></div>';
    return;
  }
  b.innerHTML = cart
    .map(
      (x) =>
        `<div class="cart-item"><div class="line"><strong>${products[x.i][0]}</strong><strong>${OS.money(products[x.i][1] * x.q)}</strong></div><div class="qty"><button onclick="change(${x.i},-1)">−</button><span>${x.q}</span><button onclick="change(${x.i},1)">+</button><button style="margin-left:auto;border:0;background:none" onclick="removeItem(${x.i})">Remove</button></div></div>`,
    )
    .join("");
}
function change(i, n) {
  let x = cart.find((a) => a.i === i);
  if (x) {
    x.q += n;
    if (x.q < 1) removeItem(i);
  }
  drawCart();
}
function removeItem(i) {
  cart = cart.filter((x) => x.i !== i);
  drawCart();
}
function sale(method) {
  if (!cart.length) return OS.toast("Add an item first.");
  let total = cart.reduce((a, x) => a + products[x.i][1] * x.q, 0);
  let id = "ONE-" + Date.now().toString().slice(-7);
  let sales = JSON.parse(localStorage.onebokSales || "[]");
  sales.push({ id, total, method, at: new Date().toISOString() });
  localStorage.onebokSales = JSON.stringify(sales);
  document.getElementById("receiptText").textContent =
    OS.money(total) + " recorded as " + method + ".";
  document.getElementById("receiptId").textContent = id;
  document.getElementById("modal").classList.add("show");
}
document.addEventListener("DOMContentLoaded", () => {
  drawProducts();
  drawCart();
  document.getElementById("search").oninput = (e) => {
    let q = e.target.value.toLowerCase();
    drawProducts(products.filter((p) => p[0].toLowerCase().includes(q)));
  };
  document.getElementById("clear").onclick = () => {
    cart = [];
    drawCart();
  };
  document
    .querySelectorAll(".pay")
    .forEach((b) => (b.onclick = () => sale(b.dataset.method)));
  document.getElementById("newSale").onclick = () => {
    cart = [];
    document.getElementById("modal").classList.remove("show");
    drawCart();
  };
});
