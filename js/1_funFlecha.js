const formulario = document.querySelector("form");
const nombre = document.querySelector(".inputForm");
const errorNombre = document.querySelector("#errorNombre");

const validarNombre = () => {
    if (!nombre) return false;

    const nombreValue = nombre.value.trim();

    if (nombreValue === "") {
        errorNombre.textContent = "el nombre no puede quedar vacío";
        return false;
    } else if (nombreValue.length < 2) {
        errorNombre.textContent = "el nombre debe tener al menos 2 caracteres";
        return false;
    } else {
        errorNombre.textContent = "";
        return true;
    }
};

if (nombre) {
    nombre.addEventListener("input", validarNombre);
}

if (formulario) {
    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        if (validarNombre()) {
            alert(`Hola ${nombre.value.trim()} gracias por tu mensaje, te responderemos en brevedad`);
        }
    });
}
