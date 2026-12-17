document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".money input")
    .forEach(
      (i) => (i.oninput = () => (i.value = i.value.replace(/[^\d]/g, ""))),
    );
  document.getElementById("submit").onclick = () => {
    localStorage.onebokTill = JSON.stringify({
      cash: document.getElementById("cash").value,
      pos: document.getElementById("pos").value,
      transfer: document.getElementById("transfer").value,
      note: document.getElementById("note").value,
      at: new Date().toISOString(),
    });
    document.getElementById("submit").disabled = true;
    document.getElementById("submit").textContent = "SHIFT CLOSED";
    document.getElementById("security").textContent =
      "Your count has been submitted. You cannot edit it now.";
    setTimeout(() => (location.href = "index.html"), 1400);
  };
});
