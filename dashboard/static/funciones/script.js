class Calculadora {
    constructor(n1, n2) {
        this.n1 = n1;
        this.n2 = n2;
    }

    sumar() {
        return this.n1 + this.n2;
    }

    restar() {
        return this.n1 - this.n2;
    }

    multiplicar() {
        return this.n1 * this.n2;
    }

    dividir() {
        if (this.n2 === 0) {
            return "Error: División por 0";
        }
        return this.n1 / this.n2;
    }
}

function formatearResultado(valor) {
    if (typeof valor !== "number") {
        return valor;
    }
    if (!Number.isFinite(valor)) {
        return "Resultado fuera de rango";
    }
    // Evita imprecisiones típicas de coma flotante como 0.30000000000000004
    return Number(valor.toFixed(10));
}

function calcular() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const operacion = document.getElementById("operacion").value;
    const cajaResultado = document.getElementById("resultado");

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
        cajaResultado.textContent = "Faltan números";
        return;
    }

    const miCalculadora = new Calculadora(num1, num2);
    let total;

    switch (operacion) {
        case "+":
            total = miCalculadora.sumar();
            break;
        case "-": 
            total = miCalculadora.restar();
            break;
        case "*":
            total = miCalculadora.multiplicar();
            break;
        case "/":
            total = miCalculadora.dividir();
            break;
        default:
            total = "Operación no válida";
            break;
    }

    cajaResultado.textContent = formatearResultado(total);
}