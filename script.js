
// Base de datos de microorganismos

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
    
    },

    {
        nombre: "Listeria monocytogenes",
        tipo: "Bacteria",
        descripcion: "Bacteria que puede contaminar alimentos y causar listeriosis.",
        caracteristicas: "Bacilo Gram positivo, anaerobio facultativo y móvil.",
        habitat: "Suelo, agua y alimentos.",
        importancia: "Es importante en microbiología de alimentos y salud pública.",
        imagen: "img/Listeriamonocytogenes.jpg"
    },

    {
        nombre: "Klebsiella pneumoniae",
        tipo: "Bacteria",
        descripcion: "Bacteria que puede causar infecciones respiratorias y urinarias.",
        caracteristicas: "Bacilo Gram negativo, encapsulado y anaerobio facultativo.",
        habitat: "Intestino humano, suelo y ambientes hospitalarios.",
        importancia: "Se estudia por su importancia clínica y resistencia a antibióticos.",
        imagen: "img/Klebsiellapneumoniae.jpg"
    },

    {
        nombre: "Neisseria meningitidis",
        tipo: "Bacteria",
        descripcion: "Bacteria responsable de algunos casos de meningitis bacteriana.",
        caracteristicas: "Diplococo Gram negativo y aerobio.",
        habitat: "Nasofaringe humana.",
        importancia: "Es importante en medicina y estudios de enfermedades infecciosas.",
        imagen: "img/Neisseriameningitidis.jpg"
    },

    {
        nombre: "Campylobacter jejuni",
        tipo: "Bacteria",
        descripcion: "Bacteria relacionada con infecciones gastrointestinales.",
        caracteristicas: "Bacilo curvado Gram negativo y microaerófilo.",
        habitat: "Intestino de aves y otros animales.",
        importancia: "Es una causa importante de enfermedades transmitidas por alimentos.",
        imagen: "img/Campylobacterjejuni.jpg"
    },

    {
        nombre: "Enterococcus faecalis",
        tipo: "Bacteria",
        descripcion: "Bacteria que forma parte de la microbiota intestinal y puede causar infecciones oportunistas.",
        caracteristicas: "Coco Gram positivo y anaerobio facultativo.",
        habitat: "Intestino humano y animal.",
        importancia: "Se estudia en microbiología clínica y resistencia antimicrobiana.",
        imagen: "img/Enterococcusfaecalis.jpg"
    },

    {
        nombre: "Bifidobacterium longum",
        tipo: "Bacteria",
        descripcion: "Bacteria beneficiosa que forma parte de la microbiota intestinal.",
        caracteristicas: "Bacilo Gram positivo, anaerobio y de forma ramificada.",
        habitat: "Intestino humano.",
        importancia: "Se utiliza en investigaciones sobre probióticos y salud intestinal.",
        imagen: "img/Bifidobacteriumlongum.jpg"
    },

    {
        nombre: "Deinococcus radiodurans",
        tipo: "Bacteria",
        descripcion: "Bacteria conocida por su extraordinaria capacidad de tolerar radiación.",
        caracteristicas: "Coco Gram positivo, resistente a condiciones ambientales extremas.",
        habitat: "Suelo, polvo y ambientes expuestos a radiación.",
        importancia: "Se estudia para comprender la reparación del ADN y la resistencia celular.",
        imagen: "img/Deinococcusradiodurans.jpg"
    },

    {
        nombre: "Neurospora crassa",
        tipo: "Hongo",
        descripcion: "Hongo filamentoso utilizado ampliamente en investigaciones genéticas.",
        caracteristicas: "Eucariota, filamentoso y productor de esporas.",
        habitat: "Materia vegetal y restos orgánicos.",
        importancia: "Es un organismo modelo en genética y biología molecular.",
        imagen: "img/Neurosporacrassa.jpg"
    },

    {
        nombre: "Fusarium oxysporum",
        tipo: "Hongo",
        descripcion: "Hongo del suelo conocido por causar enfermedades en diferentes plantas.",
        caracteristicas: "Hongo filamentoso que produce diferentes tipos de esporas.",
        habitat: "Suelo y raíces de plantas.",
        importancia: "Es importante en fitopatología y agricultura.",
        imagen: "img/Fusariumoxysporum.jpg"
    },

    {
        nombre: "Trichoderma reesei",
        tipo: "Hongo",
        descripcion: "Hongo utilizado industrialmente para producir enzimas que degradan celulosa.",
        caracteristicas: "Hongo filamentoso de crecimiento rápido.",
        habitat: "Suelo y materia vegetal en descomposición.",
        importancia: "Se utiliza en biotecnología industrial y producción de enzimas.",
        imagen: "img/Trichodermareesei.jpg"
    },

    {
        nombre: "Aspergillus fumigatus",
        tipo: "Hongo",
        descripcion: "Hongo ambiental que puede causar infecciones oportunistas.",
        caracteristicas: "Hongo filamentoso que produce conidias.",
        habitat: "Suelo, compost y materia orgánica.",
        importancia: "Es importante en microbiología médica e inmunología.",
        imagen: "img/Aspergillusfumigatus.jpg"
    },

    {
        nombre: "Leishmania donovani",
        tipo: "Protozoo",
        descripcion: "Parásito causante de la leishmaniasis visceral.",
        caracteristicas: "Protozoo unicelular con flagelo en determinadas etapas de su ciclo de vida.",
        habitat: "Células del sistema inmunitario de mamíferos y flebótomos.",
        importancia: "Es relevante en medicina tropical y parasitología.",
        imagen: "img/Leishmaniadonovani.jpg"
    },

    {
        nombre: "Acanthamoeba castellanii",
        tipo: "Protozoo",
        descripcion: "Ameba de vida libre que se encuentra en diferentes ambientes.",
        caracteristicas: "Organismo unicelular que presenta formas de trofozoíto y quiste.",
        habitat: "Agua, suelo y polvo.",
        importancia: "Se utiliza en estudios de microbiología ambiental y parasitología.",
        imagen: "img/Acanthamoebacastellanii.jpg"
    },

    {
        nombre: "Trypanosoma brucei",
        tipo: "Protozoo",
        descripcion: "Parásito relacionado con la enfermedad del sueño africana.",
        caracteristicas: "Protozoo unicelular alargado y flagelado.",
        habitat: "Sangre y tejidos de mamíferos, además de la mosca tse-tsé.",
        importancia: "Es importante en investigaciones sobre parasitología y enfermedades tropicales.",
        imagen: "img/Trypanosomabrucei.jpg"
    },

    {
        nombre: "Volvox carteri",
        tipo: "Microalga",
        descripcion: "Microalga verde colonial formada por numerosas células organizadas en esferas.",
        caracteristicas: "Eucariota fotosintética y colonial, con células flageladas.",
        habitat: "Aguas dulces y estanques.",
        importancia: "Es un organismo modelo para estudiar la evolución de la multicelularidad.",
        imagen: "img/Volvoxcarteri.jpg"
    },

    {
        nombre: "Nannochloropsis oceanica",
        tipo: "Microalga",
        descripcion: "Microalga marina conocida por su capacidad de acumular lípidos.",
        caracteristicas: "Eucariota, unicelular y fotosintética.",
        habitat: "Ambientes marinos y aguas salobres.",
        importancia: "Se investiga para producir biocombustibles y compuestos de interés industrial.",
        imagen: "img/Nannochloropsisoceanica.jpg"
    }


];


// MOSTRAR CATÁLOGO DE MICROORGANISMOS

function mostrarCatalogo() {

    const catalogo = document.getElementById("catalogo");

    let contenido = `
        <h2>Catálogo de microorganismos</h2>
        <p>Tenemos ${microorganismos.length} microorganismos registrados.</p>

        <div class="contenedor-organismos">
    `;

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

    contenido += `</div>`;

    catalogo.innerHTML = contenido;

}


// MOSTRAR INFORMACIÓN DEL MICROORGANISMO

function consultarCatalogo(indice) {

    const microorganismo = microorganismos[indice];

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `

        <h2>${microorganismo.nombre}</h2>

        <img src="${microorganismo.imagen}"
             alt="${microorganismo.nombre}"
             class="imagen-organismo">

        <p>
            <strong>Tipo:</strong>
            ${microorganismo.tipo}
        </p>

        <p>
            <strong>Descripción:</strong>
            ${microorganismo.descripcion}
        </p>

        <p>
            <strong>Características:</strong>
            ${microorganismo.caracteristicas}
        </p>

        <p>
            <strong>Hábitat:</strong>
            ${microorganismo.habitat}
        </p>

        <p>
            <strong>Importancia biotecnológica:</strong>
            ${microorganismo.importancia}
        </p>

    `;

    resultado.scrollIntoView({
        behavior: "smooth"
    });

}


// CARGAR CATÁLOGO AL ABRIR LA PÁGINA

mostrarCatalogo();
