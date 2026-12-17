const OS = {
  money(value) {
    return "₦" + Number(value || 0).toLocaleString("en-NG");
  },

  toast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2000);
  },

  getProducts(defaultProducts = []) {
    const stored = JSON.parse(localStorage.onebokProducts || "null");
    const source = Array.isArray(stored) ? stored : defaultProducts;

    return source.map((product, index) => {
      if (typeof product === "object" && !Array.isArray(product)) {
        return {
          id: product.id || `product-${index}`,
          name: product.name || "",
          price: Number(product.price || 0),
          stock: Number(product.stock || 0),
          barcode: product.barcode || "",
          category: product.category || "General",
        };
      }

      return {
        id: `product-${index}`,
        name: product[0] || "",
        price: Number(product[1] || 0),
        stock: Number(product[2] || 0),
        barcode: "",
        category: product[3] || "General",
      };
    });
  },

  saveProducts(products) {
    localStorage.onebokProducts = JSON.stringify(products);
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const pinDisplay = document.getElementById("pin");
  if (!pinDisplay) return;

  const keys = document.querySelectorAll("[data-pin]");
  let pin = "";

  keys.forEach((key) => {
    key.addEventListener("click", () => {
      const value = key.dataset.pin;

      if (value === "del") {
        pin = pin.slice(0, -1);
      } else if (pin.length < 4) {
        pin += value;
      }

      pinDisplay.textContent = pin
        ? "●".repeat(pin.length) + "○".repeat(4 - pin.length)
        : "••••";
    });
  });

  document.getElementById("login")?.addEventListener("click", () => {
    if (pin === "1234") {
      location.href = "pos.html";
    } else {
      OS.toast("Wrong PIN. Demo PIN: 1234");
    }
  });
});
