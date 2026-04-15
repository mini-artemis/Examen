const botonEnviar = document.getElementById("btnEnviar");
const total = document.getElementById("totalDisplay");
const error = document.getElementById("error");
const formGasto = document.getElementById("formGasto");
let listaGastos = JSON.parse(localStorage.getItem("gastos")) || [];

function actualizarTotal() {
    let suma = 0;
    for (let i = 0; i < listaGastos.length; i++) {
        suma += listaGastos[i].montoGasto;
    }
    if (total) {
        total.textContent = suma.toFixed(2);
    }
}

formGasto.addEventListener("submit", (event) => {
    event.preventDefault();

    const inputNombre = document.getElementById("nombreGasto");
    const inputMonto = document.getElementById("montoGasto");

    const nombreGasto = inputNombre.value.trim();
    const montoGasto = parseFloat(inputMonto.value);

    error.textContent = "";

    if (nombreGasto.length < 3) {
        error.textContent = "El nombre no es válido (ya que tiene menos de 3 caracteres).";
        return;
    }

    if (montoGasto <= 0 || isNaN(montoGasto)) {
        error.textContent = "El monto no es válido (ya que tiene que ser mayor a 0).";
        return;
    }

    const info = { nombreGasto, montoGasto };
    listaGastos.push(info);

    localStorage.setItem("gastos", JSON.stringify(listaGastos));

    actualizarTotal();

    inputNombre.value = "";
    inputMonto.value = "";
});