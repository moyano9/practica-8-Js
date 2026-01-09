// =================================
// Proyecto 2 - Human Benchmark jQuery
// Máquina de estados (4 estados)
// =================================

const ESTADOS = {
  INICIO: "INICIO",
  ESPERA: "ESPERA",
  ROJO: "ROJO",
  RESULTADO: "RESULTADO",
};

let estado = ESTADOS.INICIO;
let timeoutEspera = null;
let tInicio = 0;

$(function(){
  const $zona = $("#zona");
  const $card = $("#card");
  const $titulo = $("#titulo");
  const $sub = $("#sub");
  const $small = $("#small");

  function setClaseEstado(clase){
    $card.removeClass("estado-inicio estado-espera estado-rojo estado-resultado")
         .addClass(clase);
  }

  function irInicio(){
    estado = ESTADOS.INICIO;
    if (timeoutEspera) { clearTimeout(timeoutEspera); timeoutEspera = null; }
    setClaseEstado("estado-inicio");
    $titulo.text("Pulsa para empezar");
    $sub.text("Cuando salga en rojo, pulsa lo más rápido posible.");
    $small.text("Haz click para comenzar.");
  }

  function irEspera(){
    estado = ESTADOS.ESPERA;
    setClaseEstado("estado-espera");
    $titulo.text("Espera…");
    $sub.text("No pulses todavía.");
    $small.text("Se pondrá rojo en un momento (tiempo aleatorio).");

    const ms = Math.floor(1000 + Math.random() * 3000); // 1000-4000ms
    timeoutEspera = setTimeout(() => {
      irRojo();
    }, ms);
  }

  function irRojo(){
    estado = ESTADOS.ROJO;
    setClaseEstado("estado-rojo");
    $titulo.text("Pulsa YA");
    $sub.text("Ahora.");
    $small.text("");
    tInicio = performance.now();
  }

  function irResultado(ms){
    estado = ESTADOS.RESULTADO;
    setClaseEstado("estado-resultado");
    $titulo.text(`Tu tiempo: ${Math.round(ms)} ms`);
    $sub.text("Pulsa para intentar otra vez.");
    $small.text("Objetivo: bajar de 250 ms (aprox.).");
  }

  function falloAntesDeTiempo(){
    if (timeoutEspera) { clearTimeout(timeoutEspera); timeoutEspera = null; }
    estado = ESTADOS.RESULTADO;
    setClaseEstado("estado-resultado");
    $titulo.text("Demasiado pronto");
    $sub.text("Has pulsado antes de que se pusiera rojo.");
    $small.text("Pulsa para reintentar.");
  }

  $zona.on("click", function(){
    if (estado === ESTADOS.INICIO) { irEspera(); return; }
    if (estado === ESTADOS.ESPERA) { falloAntesDeTiempo(); return; }
    if (estado === ESTADOS.ROJO) { irResultado(performance.now() - tInicio); return; }
    if (estado === ESTADOS.RESULTADO) { irEspera(); }
  });

  irInicio();
});
