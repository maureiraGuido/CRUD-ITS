let productos = [
    {
        id: 1,
        nombre: "Minecraft",
        precio: 15000
    },
    {
        id: 2,
        nombre: "GTA V",
        precio: 20000
    }
];


function mostrarProductos() {

    const lista = document.getElementById("listaProductos");

    lista.innerHTML = "";

    productos.forEach(function(producto) {

        lista.innerHTML += `
            <div>
                <h3>${producto.nombre}</h3>

                <p>ID: ${producto.id}</p>
                <p>Precio: $${producto.precio}</p>

                <button onclick="editarProducto(${producto.id})">
                    Editar
                </button>

                <button onclick="eliminarProducto(${producto.id})">
                    Eliminar
                </button>

                <hr>
            </div>
        `;
    });
}


function agregarProducto() {

    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;

    if (nombre === "" || precio === "") {
        alert("Complete todos los campos");
        return;
    }

    const nuevoProducto = {

        id: productos.length + 1,

        nombre: nombre,

        precio: Number(precio)
    };

    productos.push(nuevoProducto);

    // Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";

    mostrarProductos();
}


function editarProducto(id) {

    const producto = productos.find(function(producto) {

        return producto.id === id;

    });

    if (producto) {

        const nuevoNombre = prompt(
            "Ingrese el nuevo nombre:",
            producto.nombre
        );

        const nuevoPrecio = prompt(
            "Ingrese el nuevo precio:",
            producto.precio
        );

        if (nuevoNombre !== null && nuevoPrecio !== null) {

            producto.nombre = nuevoNombre;

            producto.precio = Number(nuevoPrecio);

            mostrarProductos();
        }
    }
}



function eliminarProducto(id) {

    const confirmar = confirm(
        "¿Está seguro de eliminar este producto?"
    );

    if (confirmar) {

        productos = productos.filter(function(producto) {

            return producto.id !== id;

        });

        mostrarProductos();
    }
}


// Mostrar productos al iniciar
mostrarProductos();