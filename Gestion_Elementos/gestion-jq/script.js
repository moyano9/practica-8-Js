// =======================
// Proyecto 1 (jQuery)
// =======================


const IMAGENES = ["gato.png", "perro.png", "pizza.png"]; 

$(function () {
  const $contenedor = $("#contenedor");
  const $colorPicker = $("#colorPicker");
  const $mensaje = $("#mensaje");

  const COLOR_INICIAL = $colorPicker.val();
  const NUM_INICIAL = 4;

  function randomImagen(excepto = null) {
    if (!IMAGENES.length) return null;
    if (IMAGENES.length === 1) return IMAGENES[0];

    let img = IMAGENES[Math.floor(Math.random() * IMAGENES.length)];
    while (excepto && img === excepto) {
      img = IMAGENES[Math.floor(Math.random() * IMAGENES.length)];
    }
    return img;
  }

  function crearElemento() {
    const imgName = randomImagen();
    if (!imgName) {
      $mensaje.text("No hay imágenes configuradas en IMAGENES.");
      return;
    }
    $mensaje.text("");

    const $div = $(`
      <div class="elemento">
        <img src="img/${imgName}" alt="Elemento">
        <div class="fila-botones">
          <button class="cambiar" type="button">Cambiar</button>
          <button class="borrar" type="button">Borrar</button>
        </div>
      </div>
    `);

    $div.css("background", $colorPicker.val());
    $contenedor.append($div);
  }

  function aplicarColorAElementos() {
    $(".elemento").css("background", $colorPicker.val());
  }

  function resetTodo() {
    $contenedor.empty();
    $colorPicker.val(COLOR_INICIAL);
    $mensaje.text("");
    for (let i = 0; i < NUM_INICIAL; i++) crearElemento();
  }

  $("#btnAdd").on("click", crearElemento);
  $("#btnColor").on("click", aplicarColorAElementos);
  $("#btnReset").on("click", resetTodo);

  // Delegación de eventos (porque los elementos se crean dinámicamente)
  $contenedor.on("click", ".borrar", function () {
    $(this).closest(".elemento").remove();
  });

  $contenedor.on("click", ".cambiar", function () {
    const $img = $(this).closest(".elemento").find("img");
    const actual = $img.attr("src").split("/").pop();
    const nueva = randomImagen(actual);
    $img.attr("src", `img/${nueva}`);
  });

  resetTodo();
});
