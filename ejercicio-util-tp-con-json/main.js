
    // Accedemos a elementos HTML para manipularlos en JS
    const btnLoad = document.getElementById("loadCourses"); 
    const courseList = document.getElementById("courseList");
    const detail = document.getElementById("detail");
    const cartItems = document.getElementById("cartItems");

    // getElementById es más rápido que, por ejemplo, querySelector si sabemos el id exacto.
    // Alternativa: document.querySelector("#loadCourses") funciona igual.

    // Carrito vacío: array (lista) vacío
    let cart = []; 

    // Función asincrónica para traer cursos
    // async indica que la función es asincrónica y permite usar await
 async function fetchCourses() {
  try {
    const response = await fetch("cursos.json"); // archivo local
    if (!response.ok) throw new Error("Error al cargar el JSON");

    const courses = await response.json(); // ya tenés el array de cursos
    courses.forEach(course => {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = course.title;

      const btnDetail = document.createElement("button");
      btnDetail.textContent = "Ver Detalle";
      btnDetail.onclick = () => showDetail(course);

      card.appendChild(title);
      card.appendChild(btnDetail);
      courseList.appendChild(card);
    });

  } catch (error) {
    console.error("Error al cargar cursos:", error);
    const msg = document.createElement("p");
    msg.textContent = "No se pudieron cargar los cursos 😢";
    courseList.appendChild(msg);
  }
}


    // Función para mostrar detalle de un curso
    function showDetail(course) {
      const title = document.createElement("h2"); //creamos un h2
      title.textContent = course.title; //le damos como contenido el titulo de lo que traemos "del backend"

      const description = document.createElement("p"); //creo un parrafo
      description.textContent = course.body; //en el parrafo se verá el body de lo que viene "del backend"

      const btnAdd = document.createElement("button"); // Creo elemento botón
      btnAdd.textContent = "Agregar al carrito"; // el botón dirá esto
      btnAdd.onclick = () => addToCart(course); // ejecutará la funcion addToCart a la que le pasamos LOS DATOS DEL CURSO QUE SELECCIONAMOS!

      // Armamos el bloque con los elementos que creamos
      detail.appendChild(title);
      detail.appendChild(description);
      detail.appendChild(btnAdd);

      // Explicación:
      // Creamos elementos dinámicamente para que cada curso tenga su detalle sin recargar la página.
    }

    // Función para agregar al carrito
    function addToCart(course) {
      cart.push(course); // agregamos ese curso seleccionado al array
      renderCart(); // llamando a la función actualizamos la vista
    }

// Función para renderizar el carrito
function renderCart() {
    // Eliminamos todos los elementos hijos de cartItems, porque sino se repiten, prueben no poner el while!!
    while (cartItems.firstChild) {
        cartItems.removeChild(cartItems.firstChild);
    }
    // recorremos el array y creamos <li> por cada elemento.
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.title;
        cartItems.appendChild(li);
    });
}


    // Evento botón Cargar Cursos
    btnLoad.addEventListener("click", fetchCourses);
    // Explicación: addEventListener permite tener varios eventos sin sobrescribir.
    // Alternativa: btnLoad.onclick = fetchCourses; funciona, pero reemplaza cualquier onclick previo.
  