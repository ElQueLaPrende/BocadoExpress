
let carrito = [];

function agregarProducto(nombre, precio) {
    carrito.push({
        nombre: nombre,
        precio: precio
    });

    actualizarCarrito();
}

function actualizarCarrito() {
    const contenedor = document.getElementById("cart-items");
    const total = document.getElementById("cart-total");
    const cantidad = document.getElementById("cart-count");

    contenedor.innerHTML = "";

    let suma = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    }

    carrito.forEach((producto, indice) => {
        suma += producto.precio;

        contenedor.innerHTML += `
            <p>
                ${producto.nombre} - RD$${producto.precio}
                <button onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>
            </p>
        `;
    });

    total.textContent = suma;
    cantidad.textContent = carrito.length;
}

function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    actualizarCarrito();
}

function realizarPedido() {
    if (carrito.length === 0) {
        alert("Primero debes agregar productos a tu pedido.");
        return;
    }

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio, 0
    );

    alert(
        "¡Pedido preparado!\n" +
        "Cantidad de productos: " + carrito.length +
        "\nTotal: RD$" + total
    );

    carrito = [];
    actualizarCarrito();
}

function seleccionarPlan(plan) {
    document.getElementById("plan").value = plan;

    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("form-suscripcion")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const plan = document.getElementById("plan").value;

    document.getElementById("mensaje").textContent =
        "¡Gracias, " + nombre +
        "! Tu solicitud para el " + plan +
        " ha sido registrada en esta demostración.";

    this.reset();
});
