// principal.js - La página: el mismo cálculo con y sin Web Worker

const limite = document.getElementById("limite");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
let clics = 0;

// El botón contador demuestra si la página responde
contador.addEventListener("click", () => {
    clics++;
    contador.textContent = `Clic aquí: ${clics}`;
});

// ---------- PARTE A (ya está lista): SIN worker
function esPrimo(n) {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
}
    return n > 1;
}

document.getElementById("sin-worker").addEventListener("click", () => {
    const inicio = Date.now();
    let primos = 0;
    for (let n = 2; n <= Number(limite.value); n++) {
        // congela la página
        if (esPrimo(n)) primos++;
}
    const ms = Date.now() - inicio;
    resultado.textContent = `SIN worker: ${primos} primos (${ms} ms)`;
    console.log(resultado.textContent);
});

// ---------- PARTE B (la escribe usted): CON worker
// Escriba aquí la PARTE B

document.getElementById("sin-woker"),addEventListener("click", () => {
    const inicio = Date.now();
    resultado.textContent = "Calculando el worker..............";
    const trabajador = new Worker("js/calculo.js");     //! 1-CREA EL WORKER
    trabajador.onmessage = (evento) => {                //! 3-RECIBIR
        const ms = Date.now() - inicio;
        resultado.textContent = `CON worker: ${evento.data} primos (${ms} ms)`;
        console.log(resultado.textContent);
        
        trabajador.terminate();                         //! 4-CERRAR
    };
    trabajador.postMessage(Number(limite.value));       //! 1-ENVIAR
    console.log("La pagina sigue libre mientras el worker caclcula");
    

})