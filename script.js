
let arreglo_personas = [];


function guardar() {
    let persona = {
        cedula: document.getElementById("cedula").value,
        nombres: document.getElementById("nombres").value,
        apellidos: document.getElementById("apellidos").value,
        email: document.getElementById("email").value,
        fecha_nacimiento: document.getElementById("fecha_nacimiento").value,
        telefono: document.getElementById("telefono").value,
        sexo: document.getElementById("sexo").value,
        rol: document.getElementById("rol").value
    };

    arreglo_personas.push(persona);
    localStorage.setItem("list", JSON.stringify(arreglo_personas));
    limpiarFormulario();
}

arreglo_personas = JSON.parse(localStorage.getItem("list"));
console.log(arreglo_personas)

function limpiarFormulario() {
    document.getElementById("cedula").value = "";
    document.getElementById("nombres").value = "";
    document.getElementById("apellidos").value = "";
    document.getElementById("email").value = "";
    document.getElementById("fecha_nacimiento").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("rol").value = "";
}
