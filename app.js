const productos = [
  { id: 1, nombre: "Libreta artesanal", cat: "papeleria", precio: 130, icon: "📓", desc: "Pasta decorada a mano y hojas rayadas." },
  { id: 2, nombre: "Vela aromática", cat: "decoracion", precio: 110, icon: "🕯️", desc: "Aroma vainilla y canela en vaso." },
  { id: 3, nombre: "Maceta pintada", cat: "decoracion", precio: 150, icon: "🪴", desc: "Maceta de barro pintada con acrílico." },
  { id: 4, nombre: "Tote bag de tela", cat: "accesorios", precio: 160, icon: "👜", desc: "Bolsa de manta resistente para el día a día." },
  { id: 5, nombre: "Paquete de stickers", cat: "papeleria", precio: 50, icon: "✨", desc: "Calcomanías hechas con diseño propio." },
  { id: 6, nombre: "Llavero tejido", cat: "accesorios", precio: 65, icon: "🧶", desc: "Tejido a mano en tonos cálidos." }
];

let carrito = [];
let catActual = "todos";
let textoBuscado = "";

const listaProductos = document.getElementById("listaProductos");
const cantCarrito = document.getElementById("cantCarrito");
const itemsCarrito = document.getElementById("itemsCarrito");
const totalPrecio = document.getElementById("totalPrecio");
const toastObj = new bootstrap.Toast(document.getElementById("miToast"));

// Contador de visitas en localStorage
let numVisitas = Number(localStorage.getItem("visitasTiendita") || 0) + 1;
localStorage.setItem("visitasTiendita", numVisitas);
document.getElementById("visitas").textContent = numVisitas;

// Modo noche
const btnNoche = document.getElementById("btnNoche");
if (localStorage.getItem("modoNocheTiendita") === "si") {
  document.body.classList.add("noche");
  btnNoche.textContent = "Modo día";
}

btnNoche.addEventListener("click", () => {
  document.body.classList.toggle("noche");
  const esNoche = document.body.classList.contains("noche");
  localStorage.setItem("modoNocheTiendita", esNoche ? "si" : "no");
  btnNoche.textContent = esNoche ? "Modo día" : "Modo noche";
});

// Mostrar productos
function mostrarProductos() {
  listaProductos.innerHTML = "";

  const filtrados = productos.filter((p) => {
    const pasaCat = catActual === "todos" || p.cat === catActual;
    const pasaNombre = p.nombre.toLowerCase().includes(textoBuscado.toLowerCase());
    return pasaCat && pasaNombre;
  });

  if (filtrados.length === 0) {
    listaProductos.innerHTML = "<p>No hay productos con ese filtro.</p>";
    return;
  }

  filtrados.forEach((p) => {
    listaProductos.innerHTML += `
      <div class="col-12 col-sm-6 col-md-4">
        <div class="card-prod">
          <div>
            <div class="img-caja">${p.icon}</div>
            <small class="text-uppercase">${p.cat}</small>
            <h5 class="mt-1">${p.nombre}</h5>
            <p class="small">${p.desc}</p>
          </div>
          <div>
            <p class="fw-bold mb-2">$${p.precio} MXN</p>
            <button class="btn btn-sm btn-tierra w-100" onclick="agregar(${p.id})">Agregar al carrito</button>
          </div>
        </div>
      </div>
    `;
  });
}

// Filtros por categoría
document.querySelectorAll(".btn-filtro").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-filtro").forEach((b) => {
      b.classList.remove("btn-tierra", "active");
      b.classList.add("btn-outline-secondary");
    });
    btn.classList.remove("btn-outline-secondary");
    btn.classList.add("btn-tierra", "active");
    catActual = btn.dataset.cat;
    mostrarProductos();
  });
});

// Filtro por nombre
document.getElementById("buscarProd").addEventListener("input", (e) => {
  textoBuscado = e.target.value;
  mostrarProductos();
});

// Carrito en memoria
function agregar(id) {
  const prod = productos.find((item) => item.id === id);
  const existe = carrito.find((item) => item.id === id);

  if (existe) {
    existe.cant++;
  } else {
    carrito.push({ ...prod, cant: 1 });
  }

  document.getElementById("carritoNormal").classList.remove("d-none");
  document.getElementById("carritoFooter").classList.remove("d-none");
  document.getElementById("pedidoListo").classList.add("d-none");

  actualizarCarrito();
  document.getElementById("textoToast").textContent = "Se agregó: " + prod.nombre;
  toastObj.show();
}

function actualizarCarrito() {
  itemsCarrito.innerHTML = "";
  let total = 0;
  let cantidadTotal = 0;

  carrito.forEach((item, i) => {
    total += item.precio * item.cant;
    cantidadTotal += item.cant;
    itemsCarrito.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent text-reset">
        <span>${item.nombre} (x${item.cant}) - $${item.precio * item.cant}</span>
        <button class="btn btn-sm btn-outline-danger" onclick="quitar(${i})">x</button>
      </li>
    `;
  });

  if (carrito.length === 0) {
    itemsCarrito.innerHTML = "<li class='list-group-item bg-transparent text-reset'>Carrito vacío</li>";
  }

  cantCarrito.textContent = cantidadTotal;
  totalPrecio.textContent = total;
}

function quitar(indice) {
  carrito.splice(indice, 1);
  actualizarCarrito();
}

document.getElementById("btnVaciar").addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

document.getElementById("btnComprar").addEventListener("click", () => {
  if (carrito.length === 0) return;
  document.getElementById("folio").textContent = "#" + Math.floor(100 + Math.random() * 900);
  carrito = [];
  actualizarCarrito();
  document.getElementById("carritoNormal").classList.add("d-none");
  document.getElementById("carritoFooter").classList.add("d-none");
  document.getElementById("pedidoListo").classList.remove("d-none");
});

// Validación formulario contacto
document.getElementById("formContacto").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");

  const okNombre = nombre.value.trim().length > 1;
  const okCorreo = correo.value.includes("@") && correo.value.includes(".");
  const okMsg = mensaje.value.trim().length >= 8;

  nombre.classList.toggle("is-invalid", !okNombre);
  correo.classList.toggle("is-invalid", !okCorreo);
  mensaje.classList.toggle("is-invalid", !okMsg);

  if (okNombre && okCorreo && okMsg) {
    const aviso = document.getElementById("msgEnviado");
    aviso.textContent = "Mensaje enviado (simulado). ¡Gracias por escribirnos, " + nombre.value + "!";
    aviso.classList.remove("d-none");
    e.target.reset();
  }
});

// Botón flotante para subir
const btnArriba = document.getElementById("btnArriba");
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    btnArriba.classList.add("mostrar");
  } else {
    btnArriba.classList.remove("mostrar");
  }
});

mostrarProductos();
actualizarCarrito();