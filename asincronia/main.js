/* El asincronismo es la capacidad de un programa para no quedarse bloqueado mientras espera
 que termine una tarea que lleva tiempo (como leer un archivo, pedir datos a un servidor, o esperar un temporizador).

En lugar de detener todo el programa, se sigue ejecutando lo demás, y cuando la tarea termina, se “avisa” y se procesa el resultado. */


/* JavaScript es de un solo hilo single-thread, pero gracias al asincronismo y al event loop 
(el encargado de coordinar que JavaScript ejecute tareas asíncronas cuando el hilo principal queda libre.) puede hacer tareas largas 
como peticiones a internet o temporizadores sin bloquear todo el programa. Para trabajar con esas tareas se usan promesas, 
y la forma más cómoda de escribirlas es con async y await, que permiten esperar resultados como si el código fuera normal 
y secuencial. Cuando queremos pedir datos a internet usamos fetch, que devuelve una promesa y nos da la respuesta; para 
convertirla en JSON se usa response.json() y conviene revisar response.ok para detectar errores. 
Si algo falla, podemos usar try y catch para manejar el error sin que el programa se rompa. */


const traerUsuarios = document.getElementById("cargarUsuarios")
const listaDeUsuarios = document.getElementById("listaDeUsuarios")


// async: Se usa para declarar una función asíncrona.
// Cuando una función tiene async, siempre devuelve una promesa, aunque no la escribas explícitamente.
// await: Solo se puede usar dentro de funciones async.
// Sirve para esperar el resultado de una promesa antes de seguir con el código, pero sin bloquear todo el programa.
async function cargarUsuarios(){
    try{
        //En JavaScript, una promesa es un objeto que representa una operación que todavía no se completó, 
        // pero que lo hará en algún momento (de forma exitosa o con error).
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users")
        // JSON (JavaScript Object Notation) es un formato de texto para
        // representar datos estructurados (objetos y arreglos). Se usa habitualmente para intercambiar
        // información entre cliente y servidor para convertir entre texto 
        // JSON y objetos en JS usamos JSON.parse y JSON.stringify.

        // Lo pasamos a JSON porque la API manda texto, y necesitamos convertirlo en un objeto para poder
        // usarlo en nuestro programa.
        // json() también devuelve promesa, por eso usamos await
        const respuestaAJSON = await respuesta.json()

    // Recorremos los usuarios y los agregamos al DOM
    respuestaAJSON.forEach((user) => {
      const elementosDeLista = document.createElement("li");
      elementosDeLista.textContent = `${user.name} - ${user.email}`;
      listaDeUsuarios.appendChild(elementosDeLista);
    });

    } catch (error){
    // Manejo de errores
    console.error("Error al traer usuarios:", error);

    // Mostramos un mensaje amigable al usuario:
    // Les puse esta forma porque quiero que la conozcan PERO NO LA USEN,
    // RECUERDEN QUE ES BUENA PRACTICA USAR CREATE ELEMENT Y APPENDCHILD (lo visto en clase)!!!
    listaDeUsuarios.innerHTML =
      "<li style='color:red'>No se pudieron cargar los usuarios</li>";
    }
}

    // Por qué usamos try/catch:
    // - Porque captura errores de red (internet desconectado)
    // - Tambien captura errores al parsear JSON
    // Otra alternativa: usar fetch(...).then(...).catch(...), pero try/catch + async/await es más fácil de leer
    // Si quisieran usarlo quedaría así:
    /*  
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((users) => {
        //acá todo lo que pasa si la solicitud sale bien
          userList.innerHTML = "";
          users.forEach((user) => {
            const li = document.createElement("li");
            li.textContent = `${user.name} - ${user.email}`;
            userList.appendChild(li);
          });
        })
        .catch((error) => {
            //acá todo lo que pasa si la solicitud tiene algun error
          console.error("Error al traer usuarios:", error);
          userList.innerHTML =
            "<li style='color:red'>No se pudieron cargar los usuarios 😢</li>";
        }); */

// Al hacer click, ejecutamos la función
traerUsuarios.addEventListener("click", cargarUsuarios);