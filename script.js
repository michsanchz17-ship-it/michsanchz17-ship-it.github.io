
// Base de datos inicial de microorganismos

const microorganismos = [

    {
        nombre: "Escherichia coli",
        tipo: "Bacteria",
        descripcion: "Bacteria que habita comúnmente en el intestino de los seres humanos y otros animales.",
        caracteristicas: "Es unicelular, procariota y tiene forma de bacilo.",
        habitat: "Tracto intestinal.",
        importancia: "Se utiliza en investigación genética y producción de proteínas."
    },

    {
        nombre: "Candida albicans",
        tipo: "Hongo",
        descripcion: "Levadura que puede encontrarse naturalmente en el cuerpo humano.",
        caracteristicas: "Es un organismo eucariota y puede presentar forma de levadura o filamentos.",
        habitat: "Mucosas y piel humana.",
        importancia: "Es importante para el estudio de infecciones fúngicas."
    },

    {
        nombre: "Saccharomyces cerevisiae",
        tipo: "Hongo",
        descripcion: "Levadura utilizada ampliamente en procesos de fermentación.",
        caracteristicas: "Es unicelular y eucariota.",
        habitat: "Frutas y ambientes ricos en azúcares.",
        importancia: "Se utiliza en la elaboración de pan, cerveza y estudios biotecnológicos."
    }

];


// Función para buscar microorganismos

function buscarMicroorganismo() {

    let nombreBuscado = document
        .getElementById("busqueda")
        .value
        .toLowerCase()
        .trim();

    let resultado = document.getElementById("resultado");

    // Comprobar que el usuario escribió algo

    if (nombreBuscado === "") {

        resultado.innerHTML = "<p class='mensaje'>Escribe el nombre de un microorganismo.</p>";

        return;
    }

    // Buscar en el arreglo

    let encontrado = microorganismos.find(microorganismo =>
        microorganismo.nombre.toLowerCase().includes(nombreBuscado)
    );

    // Mostrar información

    if (encontrado) {

        resultado.innerHTML = `
            <h2>${encontrado.nombre}</h2>

            <p><strong>Tipo:</strong> ${encontrado.tipo}</p>

            <p><strong>Descripción:</strong> ${encontrado.descripcion}</p>

            <p><strong>Características:</strong> ${encontrado.caracteristicas}</p>

            <p><strong>Hábitat:</strong> ${encontrado.habitat}</p>

            <p><strong>Importancia biotecnológica:</strong> ${encontrado.importancia}</p>
        `;

    } else {

        resultado.innerHTML = `
            <p class="mensaje">
                No encontramos ese microorganismo en nuestra enciclopedia.
            </p>
        `;

    }

}


// Permitir buscar presionando Enter

document.getElementById("busqueda").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        buscarMicroorganismo();
    }

});
