
const unidades = {

    longitud: {
        titulo: "📏 Conversión de Longitud",
        lista: {
            m: ["Metros", 1],
            km: ["Kilómetros", 1000],
            cm: ["Centímetros", 0.01],
            mm: ["Milímetros", 0.001],
            in: ["Pulgadas", 0.0254],
            ft: ["Pies", 0.3048],
            mi: ["Millas", 1609.344]
        }
    },

    masa: {
        titulo: "⚖️ Conversión de Masa",
        lista: {
            g: ["Gramos", 1],
            kg: ["Kilogramos", 1000],
            mg: ["Miligramos", 0.001],
            lb: ["Libras", 453.592],
            oz: ["Onzas", 28.3495],
            t: ["Toneladas", 1000000]
        }
    },

    volumen: {
        titulo: "🧪 Conversión de Volumen",
        lista: {
            L: ["Litros", 1],
            mL: ["Mililitros", 0.001],
            m3: ["Metros cúbicos", 1000],
            cm3: ["Centímetros cúbicos", 0.001],
            gal: ["Galones", 3.78541],
            floz: ["Onzas líquidas", 0.0295735]
        }
    },

    tiempo: {
        titulo: "⏱️ Conversión de Tiempo",
        lista: {
            s: ["Segundos", 1],
            min: ["Minutos", 60],
            h: ["Horas", 3600],
            d: ["Días", 86400],
            sem: ["Semanas", 604800]
        }
    },

    energia: {
        titulo: "⚡ Conversión de Energía",
        lista: {
            J: ["Joules", 1],
            kJ: ["Kilojulios", 1000],
            cal: ["Calorías", 4.184],
            kcal: ["Kilocalorías", 4184],
            Wh: ["Vatios-hora", 3600],
            kWh: ["Kilovatios-hora", 3600000]
        }
    }

};


// MOSTRAR CONVERSIÓN

function mostrarConversion(tipo) {

    const titulo = document.getElementById("titulo-calculadora");
    const formulario = document.getElementById("formulario-calculadora");
    const resultado = document.getElementById("resultado");

    formulario.innerHTML = "";
    resultado.innerHTML = "";

    if (tipo === "temperatura") {

        titulo.textContent = "🌡️ Conversión de Temperatura";

        formulario.innerHTML = `
            <label>Temperatura:</label>
            <input type="number" id="tempValor" step="any" placeholder="Ej: 25">

            <label>Unidad de origen:</label>
            <select id="tempUnidad">
                <option value="C">Celsius (°C)</option>
                <option value="F">Fahrenheit (°F)</option>
                <option value="K">Kelvin (K)</option>
            </select>

            <button onclick="convertirTemperatura()">Convertir</button>
        `;

        return;
    }

    const data = unidades[tipo];

    titulo.textContent = data.titulo;

    let opciones = "";

    for (const clave in data.lista) {
        opciones += `<option value="${clave}">${data.lista[clave][0]}</option>`;
    }

    formulario.innerHTML = `
        <label>Valor a convertir:</label>
        <input type="number" id="convValor" step="any" placeholder="Ej: 100">

        <label>Unidad de origen:</label>
        <select id="convOrigen">
            ${opciones}
        </select>

        <button onclick="convertirUnidad('${tipo}')">Convertir</button>
    `;

}


// CONVERTIR UNIDADES

function convertirUnidad(tipo) {

    const valor = parseFloat(document.getElementById("convValor").value);
    const origen = document.getElementById("convOrigen").value;
    const resultado = document.getElementById("resultado");

    if (!Number.isFinite(valor)) {
        resultado.innerHTML = "Ingresa un valor válido.";
        return;
    }

    const data = unidades[tipo].lista;
    const factorOrigen = data[origen][1];

    const valorBase = valor * factorOrigen;

    let texto = "<strong>Resultados de conversión:</strong><br><br>";

    for (const unidad in data) {

        const nombre = data[unidad][0];
        const factor = data[unidad][1];

        const convertido = valorBase / factor;

        texto += `${nombre}: <strong>${convertido.toFixed(6)}</strong><br>`;
    }

    resultado.innerHTML = texto;

}


// CONVERSIÓN DE TEMPERATURA

function convertirTemperatura() {

    const valor = parseFloat(document.getElementById("tempValor").value);
    const unidad = document.getElementById("tempUnidad").value;
    const resultado = document.getElementById("resultado");

    if (!Number.isFinite(valor)) {
        resultado.innerHTML = "Ingresa una temperatura válida.";
        return;
    }

    let c;

    if (unidad === "C") {
        c = valor;
    }
    else if (unidad === "F") {
        c = (valor - 32) * 5 / 9;
    }
    else {
        c = valor - 273.15;
    }

    if (c < -273.15) {
        resultado.innerHTML = "La temperatura no puede ser inferior al cero absoluto.";
        return;
    }

    const f = (c * 9 / 5) + 32;
    const k = c + 273.15;

    resultado.innerHTML = `
        <strong>Resultados de conversión:</strong><br><br>
        Celsius: <strong>${c.toFixed(2)} °C</strong><br>
        Fahrenheit: <strong>${f.toFixed(2)} °F</strong><br>
        Kelvin: <strong>${k.toFixed(2)} K</strong>
    `;

}
