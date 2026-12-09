const CLAVE_PEDIDOS = "pedidos_dulce_rincon";

let postres = [
{
    id: 1,
    nombre: "Tarta de Chocolate",
    precio: 2.5,
    porciones: 8,
    imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
},
{
    id: 2,
    nombre: "Cheesecake de Fresa",
    precio: 4.0,
    porciones: 4,
    imagen: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
},
{
    id: 3,
    nombre: "Tiramisú Clásico",
    precio: 4.25,
    porciones: 3,
    imagen: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80"
},
{
    id: 4,
    nombre: "Brownie con Helado",
    precio: 3.75,
    porciones: 6,
    imagen: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80"
}
];

let carrito = [];

const buscador = document.getElementById("buscador");
const listaPostres = document.getElementById("lista-postres");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const formPedido = document.getElementById("form-pedido");
const listaGuardados = document.getElementById("lista-guardados");

function mostrarPostres() {
const texto = buscador.value.trim().toLowerCase();
const filtrados = postres.filter((p) => p.nombre.toLowerCase().includes(texto));

listaPostres.innerHTML = "";

if (filtrados.length === 0) {
listaPostres.innerHTML = "<p>No se encontraron postres con ese nombre.</p>";
return;
}

filtrados.forEach((postre) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
    <img src="${postre.imagen}" alt="${postre.nombre}" />
    <h3>${postre.nombre}</h3>
    <p class="precio">$${postre.precio.toFixed(2)}</p>
    <p>Disponibles: <strong>${postre.porciones}</strong></p>
    <button class="btn" onclick="agregarAlCarrito(${postre.id})" ${postre.porciones === 0 ? "disabled" : ""}>
        ${postre.porciones === 0 ? "Agotado" : "Agregar al carrito"}
    </button>
    `;
    listaPostres.appendChild(tarjeta);
});
}

function agregarAlCarrito(id) {
const postre = postres.find((p) => p.id === id);
if (!postre || postre.porciones === 0) return;

postre.porciones--;

const item = carrito.find((c) => c.id === id);
if (item) {
    item.cantidad++;
} else {
    carrito.push({
    id: postre.id,
    nombre: postre.nombre,
    precio: postre.precio,
    cantidad: 1
    });
}

mostrarPostres();
mostrarCarrito();
}

function quitarDelCarrito(id) {
const indice = carrito.findIndex((c) => c.id === id);
if (indice === -1) return;

const postre = postres.find((p) => p.id === id);
if (postre) postre.porciones++;

carrito[indice].cantidad--;
if (carrito[indice].cantidad === 0) {
    carrito.splice(indice, 1);
}

mostrarPostres();
mostrarCarrito();
}

function mostrarCarrito() {
listaCarrito.innerHTML = "";
let total = 0;

if (carrito.length === 0) {
    listaCarrito.innerHTML = "<li>Tu carrito está vacío.</li>";
    totalCarrito.textContent = "$0.00";
    return;
}

carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const li = document.createElement("li");
    li.innerHTML = `
    <span>${item.nombre} (${item.cantidad}) - $${subtotal.toFixed(2)}</span>
    <button class="btn-quitar" onclick="quitarDelCarrito(${item.id})">Quitar</button>
    `;
    listaCarrito.appendChild(li);
});

totalCarrito.textContent = `$${total.toFixed(2)}`;
}

function mostrarGuardados() {
const pedidos = JSON.parse(localStorage.getItem(CLAVE_PEDIDOS)) || [];
listaGuardados.innerHTML = "";

if (pedidos.length === 0) {
    listaGuardados.innerHTML = "<p>No hay pedidos guardados todavía.</p>";
    return;
}

pedidos.forEach((pedido) => {
const detalle = pedido.items.map((i) => `${i.nombre} x${i.cantidad}`).join(", ");
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
    <h3>${pedido.cliente}</h3>
    <p>${detalle}</p>
    <p class="precio">Total: $${pedido.total.toFixed(2)}</p>
    `;
    listaGuardados.appendChild(tarjeta);
});
}

formPedido.addEventListener("submit", (e) => {
e.preventDefault();

const cliente = document.getElementById("cliente").value.trim();
if (!cliente) {
    alert("Escribe tu nombre antes de guardar.");
    return;
}

if (carrito.length === 0) {
    alert("Agrega al menos un postre al carrito.");
    return;
}

  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
const pedidos = JSON.parse(localStorage.getItem(CLAVE_PEDIDOS)) || [];

pedidos.unshift({
    cliente,
    items: carrito,
    total
});

localStorage.setItem(CLAVE_PEDIDOS, JSON.stringify(pedidos));

carrito = [];
formPedido.reset();
mostrarCarrito();
mostrarGuardados();
alert(`Pedido guardado para ${cliente}. Total: $${total.toFixed(2)}`);
});

buscador.addEventListener("input", mostrarPostres);

mostrarPostres();
mostrarCarrito();
mostrarGuardados();