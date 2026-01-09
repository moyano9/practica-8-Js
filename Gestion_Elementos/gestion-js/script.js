// =======================
// Proyecto 1 (JS nativo)
// =======================

const IMAGENES = ["gato.png", "perro.png", "pizza.png"]; 

const contenedor = document.getElementById("contenedor");
const colorPicker = document.getElementById("colorPicker");
const mensaje = document.getElementById("mensaje");

const COLOR_INICIAL = colorPicker.value;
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
    mensaje.textContent = "No hay imágenes configuradas en IMAGENES.";
    return;
  }
  mensaje.textContent = "";

  const div = document.createElement("div");
  div.className = "elemento";
  div.style.background = colorPicker.value;

  div.innerHTML = `
    <img src="img/${imgName}" alt="Elemento">
    <div class="fila-botones">
      <button class="cambiar" type="button">Cambiar</button>
      <button class="borrar" type="button">Borrar</button>
    </div>
  `;

  contenedor.appendChild(div);
}

function aplicarColorAElementos() {
  const color = colorPicker.value;
  document.querySelectorAll(".elemento").forEach(el => el.style.background = color);
}

function resetTodo() {
  contenedor.innerHTML = "";
  colorPicker.value = COLOR_INICIAL;
  mensaje.textContent = "";
  for (let i = 0; i < NUM_INICIAL; i++) crearElemento();
}

// Eventos botones superiores
document.getElementById("btnAdd").addEventListener("click", crearElemento);
document.getElementById("btnColor").addEventListener("click", aplicarColorAElementos);
document.getElementById("btnReset").addEventListener("click", resetTodo);

// Delegación de eventos para botones dentro de cada elemento
contenedor.addEventListener("click", (e) => {
  const btn = e.target;
  const card = btn.closest(".elemento");
  if (!card) return;

  // Borrar
  if (btn.classList.contains("borrar")) {
    card.remove();
    return;
  }

  // Cambiar imagen
  if (btn.classList.contains("cambiar")) {
    const img = card.querySelector("img");
    const actual = img.getAttribute("src").split("/").pop();
    const nueva = randomImagen(actual);
    img.setAttribute("src", `img/${nueva}`);
  }
});

// Estado inicial
resetTodo();
