
function abrir(id) {

    document.getElementById("menu").style.display = "none";

    document.querySelectorAll(".pantalla").forEach(function(pantalla) {
        pantalla.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

function regresar() {

    document.querySelectorAll(".pantalla").forEach(function(pantalla) {
        pantalla.style.display = "none";
    });

    document.getElementById("menu").style.display = "block";
}
