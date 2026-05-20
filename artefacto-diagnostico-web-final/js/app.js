const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const producto = document.querySelector("#producto").value.trim();
  const cantidadTexto = document.querySelector("#cantidad").value;
  const cantidad = Number(cantidadTexto);
  const unidad = document.querySelector("#unidad").value.trim();
  const fecha = document.querySelector("#fecha").value;
  const responsable = document.querySelector("#responsable").value.trim();

  resultado.className = "resultado";

  if (!producto || !cantidadTexto || !unidad || !fecha || !responsable) {
    resultado.textContent = "Error: todos los campos son obligatorios.";
    resultado.classList.add("error");
    return;
  }

  if (isNaN(cantidad)) {
    resultado.textContent = "Error: la cantidad debe ser un valor numérico.";
    resultado.classList.add("error");
    return;
  }

  if (cantidad <= 0) {
    resultado.textContent = "Advertencia: la cantidad debe ser mayor que cero.";
    resultado.classList.add("advertencia");
    return;
  }

  if (cantidad > 10000) {
    resultado.textContent = "Advertencia: la cantidad ingresada parece inusual. Verifica el dato antes de reportarlo.";
    resultado.classList.add("advertencia");
    return;
  }

  resultado.innerHTML = `
    <strong>Registro válido</strong><br><br>
    Producto: ${producto}<br>
    Cantidad: ${cantidad}<br>
    Unidad de medida: ${unidad}<br>
    Día de registro: ${fecha}<br>
    Responsable: ${responsable}
  `;

  resultado.classList.add("exito");
});
