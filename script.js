const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje-formulario");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const texto = document.getElementById("mensaje").value;

    if (nombre === "" || email === "" || texto === "") {

        mensaje.textContent = "Por favor completá todos los campos.";
        mensaje.style.color = "red";

    } else {

        mensaje.textContent = "Mensaje enviado correctamente.";
        mensaje.style.color = "lightgreen";

        formulario.reset();
    }

});