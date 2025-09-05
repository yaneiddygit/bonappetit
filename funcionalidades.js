document.addEventListener("DOMContentLoaded", () => {
  alert("¡Hola! Bienvenido a mi página de recetas 🍲");
});
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".ver-mas");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      alert("Aquí se mostrarían los ingredientes y pasos de la receta");
    });
  });

  const formulario = document.getElementById("formulario");
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    let nombre = document.getElementById("nombreReceta").value;
    let ingredientes = document.getElementById("ingredientes").value;
    let pasos = document.getElementById("pasos").value;

    if (nombre === "" || ingredientes === "" || pasos === "") {
      alert("Por favor completa todos los campos");
    } else {
      alert("¡Receta enviada con éxito! 🚀");
      formulario.reset();
    }
  });
});
