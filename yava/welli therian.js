// ================= script.js =================
function calcularTotal() {
  let hamburguesa = document.getElementById("hamburguesa").value * 10;
  let pizza = document.getElementById("pizza").value * 15;
  let refresco = document.getElementById("refresco").value * 5;

  let total = hamburguesa + pizza + refresco;

  document.getElementById("total").innerText = "Total: Bs " + total;
}

// SUMA AUTOMÁTICA
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", calcularTotal);
});

// CLICK ANIMACIÓN
document.querySelectorAll(".animada").forEach(img => {
  img.addEventListener("click", () => {
    img.classList.add("click");
    setTimeout(() => img.classList.remove("click"), 500);
  });
});
