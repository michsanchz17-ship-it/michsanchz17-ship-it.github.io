
function calcularPH() {

    // Obtener el valor introducido
    let concentracion = parseFloat(
        document.getElementById("concentracion").value
    );

    let resultado = document.getElementById("resultado");

    // Comprobar que el dato sea válido
    if (isNaN(concentracion) || concentracion <= 0) {

        resultado.innerHTML =
            "⚠️ Introduce una concentración mayor que cero.";

        return;
    }

    // Calcular el pH
    let ph = -Math.log10(concentracion);

    // Clasificar la solución
    let tipo;

    if (ph < 7) {
        tipo = "Ácida";
    }

    else if (ph === 7) {
        tipo = "Neutra";
    }

    else {
        tipo = "Básica o alcalina";
    }

    // Mostrar el resultado
    resultado.innerHTML = `
        <h3>Resultado del cálculo</h3>

        <p>
            <strong>Concentración:</strong>
            ${concentracion} mol/L
        </p>

        <p>
            <strong>Valor de pH:</strong>
            ${ph.toFixed(2)}
        </p>

        <p>
            <strong>Tipo de solución:</strong>
            ${tipo}
        </p>
    `;
}
