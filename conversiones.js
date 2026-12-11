const unidades = {
    longitud: {
        titulo: '📏 Conversión de Longitud',
        base: 'm',
        lista: {
            m:  { nombre: 'Metros (m)',           factor: 1 },
            km: { nombre: 'Kilómetros (km)',      factor: 1000 },
            cm: { nombre: 'Centímetros (cm)',     factor: 0.01 },
            mm: { nombre: 'Milímetros (mm)',      factor: 0.001 },
            in: { nombre: 'Pulgadas (in)',        factor: 0.0254 },
            ft: { nombre: 'Pies (ft)',            factor: 0.3048 },
            mi: { nombre: 'Millas (mi)',          factor: 1609.344 }
        }
    },
    masa: {
        titulo: '⚖️ Conversión de Masa',
        base: 'g',
        lista: {
            g:  { nombre: 'Gramos (g)',           factor: 1 },
            kg: { nombre: 'Kilogramos (kg)',      factor: 1000 },
            mg: { nombre: 'Miligramos (mg)',      factor: 0.001 },
            lb: { nombre: 'Libras (lb)',          factor: 453.592 },
            oz: { nombre: 'Onzas (oz)',           factor: 28.3495 },
            t:  { nombre: 'Toneladas (t)',        factor: 1000000 }
        }
    },
    volumen: {
        titulo: '🧪 Conversión de Volumen',
        base: 'L',
        lista: {
            L:    { nombre: 'Litros (L)',         factor: 1 },
            mL:   { nombre: 'Mililitros (mL)',    factor: 0.001 },
            m3:   { nombre: 'Metros cúbicos (m³)', factor: 1000 },
            cm3:  { nombre: 'Centímetros cúbicos (cm³)', factor: 0.001 },
            gal:  { nombre: 'Galones (gal)',      factor: 3.78541 },
            floz: { nombre: 'Onzas líquidas (fl oz)', factor: 0.0295735 }
        }
    },
    tiempo: {
        titulo: '⏱️ Conversión de Tiempo',
        base: 's',
        lista: {
            s:   { nombre: 'Segundos (s)',        factor: 1 },
            min: { nombre: 'Minutos (min)',       factor: 60 },
            h:   { nombre: 'Horas (h)',           factor: 3600 },
            d:   { nombre: 'Días (d)',            factor: 86400 },
            sem: { nombre: 'Semanas (sem)',       factor: 604800 }
        }
    },
    presion: {
        titulo: '💨 Conversión de Presión',
        base: 'Pa',
        lista: {
            Pa:   { nombre: 'Pascales (Pa)',      factor: 1 },
            kPa:  { nombre: 'Kilopascales (kPa)', factor: 1000 },
            atm:  { nombre: 'Atmósferas (atm)',   factor: 101325 },
            mmHg: { nombre: 'Milímetros de mercurio (mmHg)', factor: 133.322 },
            bar:  { nombre: 'Bares (bar)',        factor: 100000 },
            psi:  { nombre: 'PSI (psi)',          factor: 6894.76 }
        }
    },
    energia: {
        titulo: '⚡ Conversión de Energía',
        base: 'J',
        lista: {
            J:    { nombre: 'Julios (J)',         factor: 1 },
            kJ:   { nombre: 'Kilojulios (kJ)',    factor: 1000 },
            cal:  { nombre: 'Calorías (cal)',     factor: 4.184 },
            kcal: { nombre: 'Kilocalorías (kcal)', factor: 4184 },
            Wh:   { nombre: 'Vatios-hora (Wh)',   factor: 3600 },
            kWh:  { nombre: 'Kilovatios-hora (kWh)', factor: 3600000 }
        }
    },
    datos: {
        titulo: '💾 Conversión de Datos',
        base: 'B',
        lista: {
            B:   { nombre: 'Bytes (B)',           factor: 1 },
            KB:  { nombre: 'Kilobytes (KB)',      factor: 1024 },
            MB:  { nombre: 'Megabytes (MB)',      factor: 1048576 },
            GB:  { nombre: 'Gigabytes (GB)',      factor: 1073741824 },
            TB:  { nombre: 'Terabytes (TB)',      factor: 1099511627776 }
        }
    }
};

function mostrarConversion(tipo) {
    const titulo = document.getElementById('titulo-calculadora');
    const formulario = document.getElementById('formulario-calculadora');
    const resultado = document.getElementById('resultado');

    resultado.innerHTML = '';
    resultado.className = '';
    formulario.innerHTML = '';

    if (tipo === 'temperatura') {
        titulo.textContent = '🌡️ Conversión de Temperatura';
        formulario.innerHTML = `
            <label>Valor de temperatura:
                <input type="number" id="tempValor" step="any" placeholder="Ej: 25">
            </label>
            <label>Unidad de origen:
                <select id="tempUnidad">
                    <option value="C">Celsius (°C)</option>
                    <option value="F">Fahrenheit (°F)</option>
                    <option value="K">Kelvin (K)</option>
                </select>
            </label>
            <button onclick="convertirTemperatura()">Convertir</button>
        `;
        return;
    }

    const data = unidades[tipo];
    if (!data) {
        titulo.textContent = 'Tu conversión aparecerá aquí';
        return;
    }

    titulo.textContent = data.titulo;

    const opciones = Object.entries(data.lista)
        .map(([key, val]) => `<option value="${key}">${val.nombre}</option>`)
        .join('');

    formulario.innerHTML = `
        <label>Valor a convertir:
            <input type="number" id="convValor" step="any" placeholder="Ej: 100">
        </label>
        <label>Unidad de origen:
            <select id="convOrigen">${opciones}</select>
        </label>
        <label>Unidad de destino:
            <select id="convDestino">${opciones}</select>
        </label>
        <button onclick="convertirUnidad('${tipo}')">Convertir</button>
    `;

    const selects = ['convOrigen', 'convDestino'];
    const claves = Object.keys(data.lista);
    document.getElementById('convOrigen').value = claves[0];
    document.getElementById('convDestino').value = claves[1] || claves[0];
}

function convertirUnidad(tipo) {
    const data = unidades[tipo];
    const valor = parseFloat(document.getElementById('convValor').value);
    const origen = document.getElementById('convOrigen').value;
    const destino = document.getElementById('convDestino').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(valor)) {
        resultado.innerHTML = '⚠️ Ingresa un valor numérico válido.';
        resultado.className = 'error';
        return;
    }

    const factorOrigen = data.lista[origen].factor;
    const factorDestino = data.lista[destino].factor;
    const convertido = (valor * factorOrigen) / factorDestino;

    resultado.className = 'exito';
    resultado.innerHTML = `
        <strong>${valor} ${origen} = ${convertido.toFixed(6)} ${destino}</strong><br>
        <small>${data.lista[origen].nombre} → ${data.lista[destino].nombre}</small>
    `;
}

function convertirTemperatura() {
    const valor = parseFloat(document.getElementById('tempValor').value);
    const unidad = document.getElementById('tempUnidad').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(valor)) {
        resultado.innerHTML = '⚠️ Ingresa un valor numérico.';
        resultado.className = 'error';
        return;
    }

    let c, f, k;

    if (unidad === 'C') {
        c = valor;
        f = (c * 9 / 5) + 32;
        k = c + 273.15;
    } else if (unidad === 'F') {
        f = valor;
        c = (f - 32) * 5 / 9;
        k = c + 273.15;
    } else {
        k = valor;
        c = k - 273.15;
        f = (c * 9 / 5) + 32;
    }

    resultado.className = 'exito';
    resultado.innerHTML = `
        <strong>🌡️ Conversión:</strong><br>
        Celsius: ${c.toFixed(2)} °C<br>
        Fahrenheit: ${f.toFixed(2)} °F<br>
        Kelvin: ${k.toFixed(2)} K
    `;
}