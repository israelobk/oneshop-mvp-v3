const defaultProducts = [
  { name: "Peak Milk 400g", price: 1200, stock: 18, barcode: "123456001" },
  {
    name: "Golden Penny Spaghetti",
    price: 950,
    stock: 4,
    barcode: "123456002",
  },
  { name: "Indomie Chicken 70g", price: 750, stock: 34, barcode: "123456003" },
  { name: "Milo 450g", price: 5200, stock: 11, barcode: "123456004" },
  {
    name: "Dettol Antiseptic 250ml",
    price: 2800,
    stock: 9,
    barcode: "123456005",
  },
];
let products =
  JSON.parse(localStorage.onebokProducts || "null") || defaultProducts;

function money(n) {
  return "₦" + Number(n || 0).toLocaleString("en-NG");
}
function render() {
  const q = (
    document.getElementById("searchProducts").value || ""
  ).toLowerCase();
  const list = products.filter(
    (p) => p.name.toLowerCase().includes(q) || (p.barcode || "").includes(q),
  );
  document.getElementById("productList").innerHTML = list.length
    ? list
        .map(
          (p, i) => `
 <div class="activity">
   <div style="width:42px;height:42px;background:#f1f4f6;border-radius:9px;display:grid;place-items:center;font-weight:900">P</div>
   <div class="grow"><b>${p.name}</b><small class="muted" style="display:block">${p.barcode || "No barcode"}</small></div>
   <strong>${money(p.price)}</strong>
   <span class="tag ${p.stock <= 5 ? "danger" : "success"}">${p.stock} in stock</span>
 </div>`,
        )
        .join("")
    : '<p class="muted">No product found.</p>';
}
function clearForm() {
  ["name", "price", "stock", "barcode"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );
}
document.addEventListener("DOMContentLoaded", () => {
  render();
  document.getElementById("searchProducts").oninput = render;
  document.getElementById("addBtn").onclick = () => {
    clearForm();
    document.getElementById("productModal").classList.add("show");
    document.getElementById("name").focus();
  };
  document.getElementById("cancel").onclick = () =>
    document.getElementById("productModal").classList.remove("show");
  document.getElementById("save").onclick = () => {
    const name = document.getElementById("name").value.trim();
    const price = Number(document.getElementById("price").value);
    const stock = Number(document.getElementById("stock").value);
    const barcode = document.getElementById("barcode").value.trim();
    if (!name || !price) {
      alert("Enter the product name and selling price.");
      return;
    }
    products.push({ name, price, stock: stock || 0, barcode });
    localStorage.onebokProducts = JSON.stringify(products);
    document.getElementById("productModal").classList.remove("show");
    render();
  };
});
