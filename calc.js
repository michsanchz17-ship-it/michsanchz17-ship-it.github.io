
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
            <input type="number" id="temp" step="any" placeholder="Ej: 25">

            <label>Unidad de origen:</label>
            <select id="unidad">
                <option value="C">Celsius (°C)</option>
                <option value="F">Fahrenheit (°F)</option>
                <option value="K">Kelvin (K)</option>
            </select>

            <button onclick="calcularTemperatura()">Convertir</button>
        `;

    }

}

function obtenerNumero(id) {
    return parseFloat(document.getElementById(id).value);
}

function mostrarResultado(mensaje) {
    document.getElementById("resultado").innerHTML = mensaje;
}

function validar(...valores) {
    return valores.every(v => Number.isFinite(v));
}


// CALCULADORA DE pH

function calcularPH() {

    const h = obtenerNumero("h");

    if (!validar(h) || h <= 0) {
        return mostrarResultado("Ingresa una concentración válida.");
    }

    const ph = -Math.log10(h);

    let tipo;

    if (ph < 7) {
        tipo = "ÁCIDA";
    }
    else if (Math.abs(ph - 7) < 0.0000001) {
        tipo = "NEUTRA";
    }
    else {
        tipo = "ALCALINA";
    }

    mostrarResultado(`
        <strong>Resultado:</strong><br>
        pH: ${ph.toFixed(2)}<br>
        La solución es: <strong>${tipo}</strong>
    `);

}


// MOLARIDAD

function calcularMolaridad() {

    const moles = obtenerNumero("moles");
    const volumen = obtenerNumero("volumen");

    if (!validar(moles, volumen) || moles < 0 || volumen <= 0) {
        return mostrarResultado("Verifica los datos ingresados.");
    }

    const M = moles / volumen;

    mostrarResultado(`
        La molaridad es: <strong>${M.toFixed(4)} mol/L</strong>
    `);

}


// DILUCIONES

function calcularDilucion() {

    const c1 = obtenerNumero("c1");
    const v1 = obtenerNumero("v1");
    const c2 = obtenerNumero("c2");

    if (!validar(c1, v1, c2) || c1 <= 0 || v1 <= 0 || c2 <= 0 || c2 > c1) {
        return mostrarResultado("Verifica los datos de la dilución.");
    }

    const v2 = (c1 * v1) / c2;

    mostrarResultado(`
        El volumen final es: <strong>${v2.toFixed(3)}</strong><br>
        Fórmula: C1 × V1 = C2 × V2
    `);

}


// MASA MOLAR

function calcularMasa() {

    const masa = obtenerNumero("sustancia");

    mostrarResultado(`
        La masa molar es: <strong>${masa} g/mol</strong>
    `);

}


// DENSIDAD

function calcularDensidad() {

    const masa = obtenerNumero("masa");
    const volumen = obtenerNumero("vol");

    if (!validar(masa, volumen) || masa < 0 || volumen <= 0) {
        return mostrarResultado("Verifica los datos ingresados.");
    }

    const densidad = masa / volumen;

    mostrarResultado(`
        La densidad es: <strong>${densidad.toFixed(3)} g/mL</strong>
    `);

}


// TEMPERATURA

function calcularTemperatura() {

    const temp = obtenerNumero("temp");
    const unidad = document.getElementById("unidad").value;

    if (!validar(temp) ||
        (unidad === "K" && temp < 0) ||
        (unidad === "C" && temp < -273.15) ||
        (unidad === "F" && temp < -459.67)) {

        return mostrarResultado("Ingresa una temperatura válida.");
    }

    let c;

    if (unidad === "C") {
        c = temp;
    }
    else if (unidad === "F") {
        c = (temp - 32) * 5 / 9;
    }
    else {
        c = temp - 273.15;
    }

    const f = (c * 9 / 5) + 32;
    const k = c + 273.15;

    mostrarResultado(`
        <strong>Resultado de conversión:</strong><br><br>
        Celsius: ${c.toFixed(2)} °C<br>
        Fahrenheit: ${f.toFixed(2)} °F<br>
        Kelvin: ${k.toFixed(2)} K
    `);

}
