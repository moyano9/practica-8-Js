// ==============================
// Proyecto 2 - Human Benchmark JS
// Máquina de estados (4 estados)
// ==============================

const ESTADOS = {
  INICIO: "INICIO",
  ESPERA: "ESPERA",
  ROJO: "ROJO",
  RESULTADO: "RESULTADO",
};

let estado = ESTADOS.INICIO;
let timeoutEspera = null;
let tInicio = 0;

const zona = document.getElementById("zona");
const card = document.getElementById("card");
const titulo = document.getElementById("titulo");
const sub = document.getElementById("sub");
const small = document.getElementById("small");

function setClaseEstado(clase){
  card.classList.remove("estado-inicio","estado-espera","estado-rojo","estado-resultado");
  card.classList.add(clase);
}

function irInicio(){
  estado = ESTADOS.INICIO;
  if (timeoutEspera) { clearTimeout(timeoutEspera); timeoutEspera = null; }
  setClaseEstado("estado-inicio");
  titulo.textContent = "Pulsa para empezar";
  sub.textContent = "Cuando salga en rojo, pulsa lo más rápido posible.";
  small.textContent = "Haz click para comenzar.";
}

function irEspera(){
  estado = ESTADOS.ESPERA;
  setClaseEstado("estado-espera");
  titulo.textContent = "Espera…";
  sub.textContent = "No pulses todavía.";
  small.textContent = "Se pondrá rojo en un momento (tiempo aleatorio).";

  const ms = Math.floor(1000 + Math.random() * 3000); // 1000-4000ms
  timeoutEspera = setTimeout(() => {
    irRojo();
  }, ms);
}

function irRojo(){
  estado = ESTADOS.ROJO;
  setClaseEstado("estado-rojo");
  titulo.textContent = "Pulsa YA";
  sub.textContent = "Ahora.";
  small.textContent = "";
  tInicio = performance.now();
}

function irResultado(ms){
  estado = ESTADOS.RESULTADO;
  setClaseEstado("estado-resultado");
  titulo.textContent = `Tu tiempo: ${Math.round(ms)} ms`;
  sub.textContent = "Pulsa para intentar otra vez.";
  small.textContent = "Objetivo: bajar de 250 ms (aprox.).";
}

function falloAntesDeTiempo(){
  // Mantén la lógica simple: aviso y vuelta a inicio
  if (timeoutEspera) { clearTimeout(timeoutEspera); timeoutEspera = null; }
  estado = ESTADOS.RESULTADO;
  setClaseEstado("estado-resultado");
  titulo.textContent = "Demasiado pronto";
  sub.textContent = "Has pulsado antes de que se pusiera rojo.";
  small.textContent = "Pulsa para reintentar.";
}

zona.addEventListener("click", () => {
  if (estado === ESTADOS.INICIO) {
    irEspera();
    return;
  }
  if (estado === ESTADOS.ESPERA) {
    falloAntesDeTiempo();
    return;
  }
  if (estado === ESTADOS.ROJO) {
    const ms = performance.now() - tInicio;
    irResultado(ms);
    return;
  }
  if (estado === ESTADOS.RESULTADO) {
    irEspera();
  }
});

// Estado inicial
irInicio();
