
function mostrarCalculadora(tipo) {

    const titulo = document.getElementById("titulo-calculadora");
    const formulario = document.getElementById("formulario-calculadora");
    const resultado = document.getElementById("resultado");

    formulario.innerHTML = "";
    resultado.innerHTML = "";

    if (tipo === "ph") {

        titulo.textContent = "🧪 Calculadora de pH";

        formulario.innerHTML = `
            <label>Concentración de H+ (mol/L):</label>
            <input type="number" id="h" step="any" placeholder="Ej: 0.001">

            <button onclick="calcularPH()">Calcular pH</button>
        `;

    }

    else if (tipo === "molaridad") {

        titulo.textContent = "⚗️ Calculadora de Molaridad";

        formulario.innerHTML = `
            <label>Moles de soluto (mol):</label>
            <input type="number" id="moles" step="any">

            <label>Volumen de solución (L):</label>
            <input type="number" id="volumen" step="any">

            <button onclick="calcularMolaridad()">Calcular</button>
        `;

    }

    else if (tipo === "diluciones") {

        titulo.textContent = "💧 Calculadora de Diluciones";

        formulario.innerHTML = `
            <label>Concentración inicial (C1):</label>
            <input type="number" id="c1" step="any">

            <label>Volumen inicial (V1):</label>
            <input type="number" id="v1" step="any">

            <label>Concentración final (C2):</label>
            <input type="number" id="c2" step="any">

            <button onclick="calcularDilucion()">Calcular volumen final</button>
        `;

    }

    else if (tipo === "porcentaje") {

        titulo.textContent = "📊 Porcentaje de concentración";

        formulario.innerHTML = `
            <label>Cantidad de soluto (g):</label>
            <input type="number" id="soluto" step="any">

            <label>Cantidad de solución (g):</label>
            <input type="number" id="solucion" step="any">

            <button onclick="calcularPorcentaje()">Calcular</button>
        `;

    }

    else if (tipo === "masa") {

        titulo.textContent = "⚛️ Consulta de masa molar";

        formulario.innerHTML = `
            <label>Selecciona una sustancia:</label>

            <select id="sustancia">
                <option value="18.015">Agua (H₂O)</option>
                <option value="58.44">Cloruro de sodio (NaCl)</option>
                <option value="44.01">Dióxido de carbono (CO₂)</option>
                <option value="180.16">Glucosa (C₆H₁₂O₆)</option>
                <option value="98.08">Ácido sulfúrico (H₂SO₄)</option>
            </select>

            <button onclick="calcularMasa()">Consultar</button>
        `;

    }

    else if (tipo === "densidad") {

        titulo.textContent = "🧫 Calculadora de Densidad";

        formulario.innerHTML = `
            <label>Masa (g):</label>
            <input type="number" id="masa" step="any">

            <label>Volumen (mL):</label>
            <input type="number" id="vol" step="any">

            <button onclick="calcularDensidad()">Calcular</button>
        `;

    }

    else if (tipo === "temperatura") {

        titulo.textContent = "🌡️ Conversor de Temperatura";

        formulario.innerHTML = `
            <label>Temperatura:</label>
            <input type="number" id="temp" step="any">

            <label>Unidad de origen:</label>
            <select id="unidad">
                <option value="C">Celsius</option>
                <option value="F">Fahrenheit</option>
                <option value="K">Kelvin</option>
            </select>

            <button onclick="calcularTemperatura()">Convertir</button>
        `;

    }

    else if (tipo === "soluciones") {

        titulo.textContent = "🔬 Preparación de soluciones";

        formulario.innerHTML = `
            <label>Concentración deseada (mol/L):</label>
            <input type="number" id="concentracion" step="any">

            <label>Volumen deseado (L):</label>
            <input type="number" id="litros" step="any">

            <label>Masa molar del soluto (g/mol):</label>
            <input type="number" id="molar" step="any">

            <button onclick="calcularSolucion()">Calcular</button>
        `;

    }

}

function obtenerNumero(id) {
    return Number(document.getElementById(id).value);
}

function mostrarResultado(mensaje) {
    document.getElementById("resultado").innerHTML = mensaje;
}

function validar(...valores) {
    return valores.every(v => Number.isFinite(v));
}

// pH

function calcularPH() {

    const h = obtenerNumero("h");

    if (!validar(h) || h <= 0) {
        return mostrarResultado("Ingresa una concentración válida mayor que cero.");
    }

    const ph = -Math.log10(h);

    mostrarResultado("El pH es: " + ph.toFixed(2));
}

// MOLARIDAD

function calcularMolaridad() {

    const moles = obtenerNumero("moles");
    const volumen = obtenerNumero("volumen");

    if (!validar(moles, volumen) || moles < 0 || volumen <= 0) {
        return mostrarResultado("Verifica los datos ingresados.");
    }

    const M = moles / volumen;

    mostrarResultado("La molaridad es: " + M.toFixed(4) + " mol/L");
}

// DILUCIONES

function calcularDilucion() {

    const c1 = obtenerNumero("c1");
    const v1 = obtenerNumero("v1");
    const c2 = obtenerNumero("c2");

    if (!validar(c1, v1, c2) || c1 <= 0 || v1 < 0 || c2 <= 0 || c2 > c1) {
        return mostrarResultado("Verifica los datos de la dilución.");
    }

    const v2 = (c1 * v1) / c2;

    mostrarResultado("El volumen final es: " + v2.toFixed(3));
}

// PORCENTAJE

function calcularPorcentaje() {

    const soluto = obtenerNumero("soluto");
    const solucion = obtenerNumero("solucion");

    if (!validar(soluto, solucion) || soluto < 0 || solucion <= 0 || soluto > solucion) {
        return mostrarResultado("Verifica las cantidades ingresadas.");
    }

    const porcentaje = (soluto / solucion) * 100;

    mostrarResultado("La concentración es: " + porcentaje.toFixed(2) + " % m/m");
}

// MASA MOLAR

function calcularMasa() {

    const masa = obtenerNumero("sustancia");

    mostrarResultado("La masa molar es: " + masa + " g/mol");
}

// DENSIDAD

function calcularDensidad() {

    const masa = obtenerNumero("masa");
    const volumen = obtenerNumero("vol");

    if (!validar(masa, volumen) || masa < 0 || volumen <= 0) {
        return mostrarResultado("Verifica los datos ingresados.");
    }

    const densidad = masa / volumen;

    mostrarResultado("La densidad es: " + densidad.toFixed(3) + " g/mL");
}

// TEMPERATURA

function calcularTemperatura() {

    const temp = obtenerNumero("temp");
    const unidad = document.getElementById("unidad").value;

    if (!validar(temp) || (unidad === "K" && temp < 0)) {
        return mostrarResultado("Ingresa una temperatura válida.");
    }

    let c, f, k;

    if (unidad === "C") {
        c = temp;
    } else if (unidad === "F") {
        c = (temp - 32) * 5 / 9;
    } else {
        c = temp - 273.15;
    }

    f = (c * 9 / 5) + 32;
    k = c + 273.15;

    mostrarResultado(
        "Celsius: " + c.toFixed(2) + " °C<br>" +
        "Fahrenheit: " + f.toFixed(2) + " °F<br>" +
        "Kelvin: " + k.toFixed(2) + " K"
    );
}

// PREPARACIÓN DE SOLUCIONES

function calcularSolucion() {

    const concentracion = obtenerNumero("concentracion");
    const litros = obtenerNumero("litros");
    const molar = obtenerNumero("molar");

    if (!validar(concentracion, litros, molar) ||
        concentracion <= 0 || litros <= 0 || molar <= 0) {
        return mostrarResultado("Verifica los datos ingresados.");
    }

    const masa = concentracion * litros * molar;

    mostrarResultado("Necesitas " + masa.toFixed(3) + " gramos de soluto.");
}
