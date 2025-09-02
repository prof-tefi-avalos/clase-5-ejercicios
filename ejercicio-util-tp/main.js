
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
        // Hacemos la solicitud HTTP: PEDIMOS A LA API, QUE NOS DE LOS POSTS (QUE USAREMOS COMO CURSOS)
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
        // fetch devuelve una promesa con la respuesta HTTP

        // Convertimos la respuesta a JSON para manipular esa data
        // Esto también devuelve una promesa, por eso usamos await
        // Así podemos trabajar con un array de objetos directamente
        const courses = await response.json(); 

        // Creamos una tarjeta por cada curso.
        // foreach recorre cada elemento del array
        courses.forEach(course => {
          const card = document.createElement("div"); // Creamos un div (intenten con etiquetas semánticas a ver que tal!)
          card.className = "card"; // Le asignamos clase CSS para estilo

          const title = document.createElement("h3"); // Creamos un título para. la tarjeta
          title.textContent = course.title; // Llenamos el contenido con el título que nos llega de cada elemento de "courses"

          const btnDetail = document.createElement("button"); // botón para ver detalle
          btnDetail.textContent = "Ver Detalle"; // le ponemos el texto que queremos que muestre el botón

          // Evento onclick al hacer clic: mostramos detalle (esta es otra forma de hacer el addEventListener, ambas están bien)
          btnDetail.onclick = () => showDetail(course);
          // Alternativa: btnDetail.addEventListener("click", () => showDetail(course));

          // Armamos la tarjetita (le agregamos al div el titulo y el botón de ver detalle)
          card.appendChild(title);
          card.appendChild(btnDetail);

          // Agregamos la tarjeta al contenedor de tarjetas
          courseList.appendChild(card);
        });

      } catch (error) {
        // Manejo de errores: si algo sale mal en el pedido. Vamos a hacer esto:
        console.error("Error al cargar cursos:", error); //mostrar error por consola
        // Mostramos mensaje al usuario
        error = createElement("p")
        error.textContent = "No se pudieron cargar los cursos 😢"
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
  