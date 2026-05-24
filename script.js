const selectorSucursal = document.getElementById("selectorSucursal");
const btnBuscar = document.getElementById("btnBuscar");

btnBuscar.addEventListener("click", function () {
  const sucursal = selectorSucursal.value;

  if (sucursal === "") {
    alert("Por favor selecciona una sucursal.");
  } else if (sucursal === "salvador") {
    alert("Seleccionaste la sucursal San Salvador.");
  } else if (sucursal === "urcos") {
    alert("Seleccionaste la sucursal Urcos.");
  }
});

selectorSucursal.addEventListener("change", function () {
  console.log("Sucursal seleccionada:", selectorSucursal.value);
});

function enviarWhatsApp() {
  const numero = "51963396450"; // cambia por tu número real
  const mensaje = "Hola, quiero información sobre Grifos RK";
  const url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);

  window.open(url, "_blank");
}