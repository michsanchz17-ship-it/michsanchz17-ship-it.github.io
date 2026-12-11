
// Base de datos inicial de microorganismos

const microorganismos = [

    {
        nombre: "Bacillus subtilis",
        tipo: "Bacteria",
        descripcion: "Bacteria Gram positiva formadora de esporas, comúnmente encontrada en el suelo y el tracto gastrointestinal de rumiantes.",
        caracteristicas: "Es unicelular, procariota, forma de bacilo y capaz de formar endosporas resistentes.",
        habitat: "Suelo, plantas y tracto intestinal de animales.",
        importancia: "Se usa como probiótico, en producción de enzimas y como organismo modelo en genética.",
        imagen: "img/Bacillus.jpg"
    },

    {
        nombre: "Lactobacillus delbrueckii subsp. bulgaricus",
        tipo: "Bacteria",
        descripcion: "Bacteria láctica utilizada junto con Streptococcus thermophilus en la producción de yogur.",
        caracteristicas: "Es un bacilo Gram positivo, anaerobio facultativo y acidófilo.",
        habitat: "Leche y productos lácteos fermentados.",
        importancia: "Es esencial en la fermentación del yogur y tiene propiedades probióticas.",
        imagen:"img/Lactobacillus.jpg"
    },

    {
        nombre: "Streptococcus thermophilus",
        tipo: "Bacteria",
        descripcion: "Bacteria láctica termófila empleada como cultivo iniciador en la industria láctea.",
        caracteristicas: "Es un coco Gram positivo, anaerobio facultativo y termófilo moderado.",
        habitat: "Leche y derivados lácteos.",
        importancia: "Se usa en la producción de yogur y quesos, contribuyendo a la textura y aroma.",
        imagen:"img/Streptococcus.jpg"
    },

    {
        nombre: "Staphylococcus aureus",
        tipo: "Bacteria",
        descripcion: "Bacteria Gram positiva que puede causar infecciones en humanos y animales.",
        caracteristicas: "Es un coco Gram positivo dispuesto en racimos, anaerobio facultativo y productor de toxinas.",
        habitat: "Piel y mucosas de humanos y animales.",
        importancia: "Es un patógeno importante y modelo en estudios de resistencia a antibióticos.",
        imagen: "img/Staphylococcusaureus.jpg"
    },

    {
        nombre: "Streptomyces coelicolor",
        tipo: "Bacteria",
        descripcion: "Actinobacteria del suelo conocida por producir múltiples antibióticos.",
        caracteristicas: "Es Gram positiva, filamentosa y forma micelio con esporas aéreas.",
        habitat: "Suelo, especialmente en la rizosfera.",
        importancia: "Produce antibióticos como actinorrodina y es modelo en genética de actinobacterias.",
        imagen: "img/Streptomycescoelicolor.jpg"
    },

    {
        nombre: "Mycobacterium tuberculosis",
        tipo: "Bacteria",
        descripcion: "Bacteria causante de la tuberculosis, una enfermedad respiratoria grave.",
        caracteristicas: "Es un bacilo Gram positivo con pared celular rica en lípidos (ácido micólico), aerobio estricto.",
        habitat: "Pulmones humanos y otros órganos.",
        importancia: "Es un patógeno humano de gran relevancia en salud pública y estudio de resistencia.",
        imagen: "img/Mycobacteriumtuberculosis.jpg"
    },

    {
        nombre: "Pseudomonas aeruginosa",
        tipo: "Bacteria",
        descripcion: "Bacteria oportunista que causa infecciones en pacientes inmunocomprometidos.",
        caracteristicas: "Es un bacilo Gram negativo, aerobio estricto y móvil por flagelo.",
        habitat: "Suelo, agua y ambientes hospitalarios.",
        importancia: "Es un patógeno nosocomial y modelo en estudios de biopelículas y resistencia.",
        imagen: "img/Pseudomonasaeruginosa.jpg"
    },

    {
        nombre: "Vibrio cholerae",
        tipo: "Bacteria",
        descripcion: "Bacteria causante del cólera, una enfermedad diarreica aguda.",
        caracteristicas: "Es un bacilo Gram negativo curvado, anaerobio facultativo y móvil por flagelo polar.",
        habitat: "Ambientes acuáticos y tracto intestinal humano.",
        importancia: "Es un patógeno importante y modelo en estudios de toxinas y epidemiología.",
        imagen: "img/Vibriocholerae.jpg"
    },

    {
        nombre: "Helicobacter pylori",
        tipo: "Bacteria",
        descripcion: "Bacteria que coloniza el estómago humano y se asocia con úlceras y cáncer gástrico.",
        caracteristicas: "Es un bacilo Gram negativo curvado, microaerófilo y productor de ureasa.",
        habitat: "Mucosa gástrica humana.",
        importancia: "Es un patógeno de gran relevancia clínica y modelo en estudios de carcinogénesis.",
        imagen: "img/Helicobacterpylori.jpg"
    },

    {
        nombre: "Clostridium botulinum",
        tipo: "Bacteria",
        descripcion: "Bacteria anaerobia productora de la toxina botulínica, causante del botulismo.",
        caracteristicas: "Es un bacilo Gram positivo, anaerobio estricto y formador de esporas.",
        habitat: "Suelo y sedimentos acuáticos.",
        importancia: "Produce la toxina botulínica, usada en medicina estética y tratamiento de trastornos neuromusculares.",
        imagen: "img/Clostridiumbotulinum.jpg"
    },

    {
        nombre: "Sulfolobus acidocaldarius",
        tipo: "Archaea",
        descripcion: "Arquea termoacidófila que habita en fuentes termales ácidas.",
        caracteristicas: "Es unicelular, procariota, aerobia y con forma esférica irregular.",
        habitat: "Fuentes termales volcánicas con pH bajo y temperaturas de 75-85 °C.",
        importancia: "Es modelo en estudios de adaptación a ambientes extremos y enzimas termoestables.",
        imagen: "img/Sulfolobusacidocaldarius.jpg"
    },

    {
        nombre: "Methanobacterium bryantii",
        tipo: "Archaea",
        descripcion: "Arquea metanogénica que produce metano en ambientes anaerobios.",
        caracteristicas: "Es un bacilo procariota, anaerobio estricto y productor de metano a partir de CO2 e H2.",
        habitat: "Sedimentos anaerobios, digestores de lodos y tracto intestinal de rumiantes.",
        importancia: "Es relevante en el ciclo del carbono y en la producción de biogás.",
        imagen: "img/Methanobacteriumbryantii.jpg"
    },

    {
        nombre: "Halobacterium salinarum",
        tipo: "Archaea",
        descripcion: "Arquea halófila extrema que vive en ambientes con alta concentración de sal.",
        caracteristicas: "Es un bacilo procariota, aerobio y requiere altas concentraciones de NaCl para crecer.",
        habitat: "Salinas y lagos hipersalinos.",
        importancia: "Es modelo en estudios de adaptación a estrés osmótico y en biotecnología de bacteriiorodopsina.",
        imagen: "img/Halobacteriumsalinarum.jpg"
    },

    {
        nombre: "Aspergillus niger",
        tipo: "Hongo",
        descripcion: "Hongo filamentoso utilizado en la producción industrial de ácido cítrico.",
        caracteristicas: "Es eucariota, filamentoso y forma conidias negras.",
        habitat: "Suelo, materia orgánica en descomposición y alimentos.",
        importancia: "Es un productor industrial de ácido cítrico y enzimas como la glucoamilasa.",
        imagen: "img/Aspergillusniger.jpg"
    },

    {
        nombre: "Penicillium chrysogenum",
        tipo: "Hongo",
        descripcion: "Hongo filamentoso productor de penicilina, el primer antibiótico descubierto.",
        caracteristicas: "Es eucariota, filamentoso y forma conidias verde-azuladas.",
        habitat: "Suelo y materia orgánica en descomposición.",
        importancia: "Es la fuente industrial de penicilina y modelo en biotecnología de antibióticos.",
        imagen: "img/Penicilliumchrysogenum.jpg"
    },

    {
        nombre: "Schizosaccharomyces pombe",
        tipo: "Hongo",
        descripcion: "Levadura de fisión utilizada como organismo modelo en biología celular.",
        caracteristicas: "Es unicelular, eucariota y se divide por fisión binaria.",
        habitat: "Frutas y alimentos ricos en azúcares.",
        importancia: "Es modelo en estudios del ciclo celular y fue objeto de premios Nobel.",
        imagen: "img/Schizosaccharomycespombe.jpg"
    },

    {
        nombre: "Cryptococcus neoformans",
        tipo: "Hongo",
        descripcion: "Levadura capsulada que causa meningitis en pacientes inmunocomprometidos.",
        caracteristicas: "Es una levadura eucariota con cápsula polisacárida y puede formar filamentos.",
        habitat: "Suelo, excrementos de aves y ambientes urbanos.",
        importancia: "Es un patógeno fúngico oportunista de relevancia clínica.",
        imagen: "img/Cryptococcusneoformans.jpg"
    },

    {
        nombre: "Entamoeba histolytica",
        tipo: "Protozoo",
        descripcion: "Protozoo parásito causante de amebiasis intestinal y hepática.",
        caracteristicas: "Es unicelular, eucariota y se presenta como trofozoíto móvil o quiste infeccioso.",
        habitat: "Intestino grueso humano.",
        importancia: "Es un patógeno importante en salud pública y modelo en estudios de parasitismo.",
        imagen: "img/Entamoebahistolytica.jpg"
    },

    {
        nombre: "Giardia lamblia",
        tipo: "Protozoo",
        descripcion: "Protozoo flagelado causante de giardiasis, una infección intestinal.",
        caracteristicas: "Es unicelular, eucariota, flagelado y forma quistes resistentes.",
        habitat: "Intestino delgado humano y de animales.",
        importancia: "Es un patógeno intestinal común y modelo en estudios de biología de parásitos.",
        imagen: "img/Giardialamblia.jpg"
    },

    {
        nombre: "Plasmodium falciparum",
        tipo: "Protozoo",
        descripcion: "Protozoo parásito causante de la malaria falciparum, la forma más grave de malaria.",
        caracteristicas: "Es unicelular, eucariota y tiene un ciclo de vida complejo con estadios en mosquito y humano.",
        habitat: "Glóbulos rojos humanos y mosquito Anopheles.",
        importancia: "Es el agente de la malaria más letal y un objetivo principal en salud global.",
        imagen: "img/Plasmodiumfalciparum.jpg"
    },

    {
        nombre: "Chlorella vulgaris",
        tipo: "Microalga",
        descripcion: "Microalga verde unicelular de agua dulce utilizada en alimentación y biotecnología.",
        caracteristicas: "Es eucariota, unicelular, esférica y realiza fotosíntesis oxigénica.",
        habitat: "Aguas dulces y estanques.",
        importancia: "Se usa como suplemento alimenticio, en acuicultura y en producción de lípidos para biodiesel.",
        imagen: "img/Chlorellavulgaris.jpg"
    },

    {
        nombre: "Dunaliella salina",
        tipo: "Microalga",
        descripcion: "Microalga halófila unicelular productora de carotenoides como el beta-caroteno.",
        caracteristicas: "Es eucariota, unicelular, biflagelada y carece de pared celular rígida.",
        habitat: "Salinas y lagos hipersalinos.",
        importancia: "Es productora industrial de beta-caroteno y modelo en estudios de estrés osmótico.",
        imagen: "img/Dunaliellasalina.jpg"
    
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

    <img src="${encontrado.imagen}" 
         alt="${encontrado.nombre}" 
         class="imagen-organismo">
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

function mostrarCatalogo() {

    let catalogo = document.getElementById("catalogo");

    // Crear el título del catálogo

    let contenido = `
        <h2>Catálogo de microorganismos</h2>
        <p>Estos son todos los microorganismos disponibles en MicroWiki.</p>
    `;

    // Recorrer todos los microorganismos registrados

    microorganismos.forEach(function(microorganismo, indice) {

        contenido += `
            <div class="tarjeta">

                <h3>${microorganismo.nombre}</h3>

                <p><strong>Tipo:</strong> ${microorganismo.tipo}</p>

                <button onclick="consultarCatalogo(${indice})">
                    Ver información
                </button>

            </div>
        `;

    });

    catalogo.innerHTML = contenido;

}


// Mostrar información al seleccionar uno del catálogo

function consultarCatalogo(indice) {

    let microorganismo = microorganismos[indice];

    document.getElementById("busqueda").value = microorganismo.nombre;

    buscarMicroorganismo();

    document.getElementById("resultado").scrollIntoView({
        behavior: "smooth"
    });

}
