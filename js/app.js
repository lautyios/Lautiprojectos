alert("Bienvenidos a la pagina de recetas de pizza!");

function infoSitio() {
  alert("Receta casera de pizza y otras opciones");
}

function fondoOscuro() {
  document.body.style.backgroundColor = "#1f1f1f";
}

function origenPizza() {
  var caja = document.getElementById("caja-origen");
  if (caja) {
    caja.classList.toggle("oculto");
  }
}

function autorPagina() {
  alert("Autor: Lautaro Lescano");
}
