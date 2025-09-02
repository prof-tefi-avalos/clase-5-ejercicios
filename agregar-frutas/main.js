// DOM: El Document Object Model (DOM) es la representación en memoria del 
// HTML de una página web: un árbol de nodos que JavaScript puede leer y modificar para cambiar el 
// contenido, la estructura y el comportamiento de la página.

const botonAgregarNaranjas = document.getElementById("agregarNaranjas")
const botonAgregarPeras = document.getElementById("agregarPeras")
const botonAgregarManzanas= document.getElementById("agregarManzanas")

const lista = document. getElementById("listaFrutas")

function agregarFrutas(fruta) {
    const elementoLista = document.createElement("li")

    elementoLista.textContent = fruta
    lista.appendChild(elementoLista)
}

botonAgregarNaranjas.addEventListener("click", () => agregarFrutas("Naranja"))
botonAgregarPeras.addEventListener("click", () => agregarFrutas("Pera"))
botonAgregarManzanas.addEventListener("click", () => agregarFrutas("Manzana"))