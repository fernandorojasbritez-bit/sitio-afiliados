// ===================================================================
//  Este archivo NO hace falta tocarlo.
//  Los productos se cargan desde products.json: editá ese archivo
//  para agregar, quitar o cambiar productos.
// ===================================================================

const ARCHIVO_PRODUCTOS = "products.json";
const IMAGEN_POR_DEFECTO = "img/sin-imagen.svg";

const grid = document.getElementById("grid-productos");
const filtrosEl = document.getElementById("filtros");
let productos = [];

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

// Solo deja pasar enlaces http/https, para que un error de tipeo no rompa nada.
function enlaceSeguro(url) {
  return /^https?:\/\//i.test(url || "") ? url : "#";
}

function crearTarjeta(p) {
  const imagen = p.imagen || IMAGEN_POR_DEFECTO;
  return `
    <article class="card">
      <div class="card-img">
        <img src="${escapar(imagen)}" alt="${escapar(p.nombre)}" loading="lazy"
             onerror="this.onerror=null; this.src='${IMAGEN_POR_DEFECTO}'">
      </div>
      <div class="card-body">
        ${p.categoria ? `<p class="card-cat">${escapar(p.categoria)}</p>` : ""}
        <h3 class="card-title">${escapar(p.nombre)}</h3>
        <p class="card-desc">${escapar(p.descripcion)}</p>
        ${p.precio ? `<p class="card-precio"><span>Precio aprox.</span> ${escapar(p.precio)}</p>` : ""}
        <a class="btn btn-oferta" href="${escapar(enlaceSeguro(p.enlace))}" target="_blank" rel="sponsored nofollow noopener">Ver oferta</a>
      </div>
    </article>`;
}

function mostrar(categoria) {
  const lista = productos.filter((p) => categoria === "Todos" || p.categoria === categoria);
  grid.innerHTML = lista.map(crearTarjeta).join("");
}

function crearFiltros() {
  const categorias = [...new Set(productos.map((p) => p.categoria).filter(Boolean))];
  // Si no hay al menos 2 categorías, los filtros no tienen sentido: se ocultan.
  if (categorias.length < 2) {
    filtrosEl.hidden = true;
    return;
  }
  filtrosEl.innerHTML = ["Todos", ...categorias]
    .map((c, i) => `<button class="filtro${i === 0 ? " activo" : ""}" data-cat="${escapar(c)}">${escapar(c)}</button>`)
    .join("");

  filtrosEl.addEventListener("click", (e) => {
    const boton = e.target.closest(".filtro");
    if (!boton) return;
    filtrosEl.querySelectorAll(".filtro").forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    mostrar(boton.dataset.cat);
  });
}

function mostrarError(mensaje) {
  grid.innerHTML = `<div class="error-carga">${mensaje}</div>`;
}

async function iniciar() {
  document.getElementById("anio").textContent = new Date().getFullYear();
  try {
    const respuesta = await fetch(ARCHIVO_PRODUCTOS, { cache: "no-store" });
    if (!respuesta.ok) throw new Error("No se encontró " + ARCHIVO_PRODUCTOS);
    const texto = await respuesta.text();
    try {
      productos = JSON.parse(texto);
    } catch (e) {
      mostrarError(
        "<strong>Hay un error en products.json.</strong><br>" +
        "Revisá que no falte ni sobre una coma, y que todos los textos estén entre comillas dobles.<br>" +
        `<small>${escapar(e.message)}</small>`
      );
      return;
    }
    crearFiltros();
    mostrar("Todos");
  } catch (e) {
    mostrarError(
      "<strong>No se pudieron cargar los productos.</strong><br>" +
      "Si abriste index.html con doble clic, el navegador bloquea la lectura de products.json. " +
      "Subí el sitio a tu hosting o abrilo con un servidor local (ver LEEME.md)."
    );
  }
}

iniciar();
