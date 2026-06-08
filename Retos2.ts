interface Producto {
    id: number;
    nombre: string;
    precio: number;
    descuento?: number;
    descripcion?: string;
}

const producto1: Producto = {
    id: 1,
    nombre: "Laptop",
    precio: 2500000,
    descuento: 10,
    descripcion: "Laptop para programación"
};

const producto2: Producto = {
    id: 2,
    nombre: "Mouse Gamer",
    precio: 150000
};

const productos: Producto[] = [producto1, producto2];

productos.forEach((producto) => {
    const precioFinal = producto.descuento
        ? producto.precio - (producto.precio * producto.descuento) / 100
        : producto.precio;

    console.log(`
ID: ${producto.id}
Nombre: ${producto.nombre}
Precio Original: $${producto.precio}
Descuento: ${producto.descuento ?? 0}%
Precio Final: $${precioFinal}
Descripción: ${producto.descripcion ?? "No disponible"}
`);
});