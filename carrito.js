// 🏆 Desafío 1: El Sistema de "Carrito del CarrerCei" Objetivo: Aplicar variables (const/let), funciones con parámetros, objetos y manipulación de arrays. 📝 Enunciado Crea un array de objetos llamado inventario. Cada objeto debe representar un producto con: nombre, precio y stock. (Añade al menos 3 productos).Crea una función llamada agregarCarrito que reciba dos parámetros: el nombre del producto y la cantidad deseada.Dentro de la función: Busca el producto en el inventario. Si el producto existe y hay stock suficiente, imprime en consola el total a pagar (precio * cantidad). Si no hay stock, imprime un mensaje de advertencia. Extra: Usa un Template Literal para mostrar el mensaje final: "Has comprado [X] unidades de [Producto] por un total de $[Total]". Debes subirlo a un proyecto en tu Github (aprovechen para usar ramas)

// Inventario de productos
const inventario = [
    { nombre: "Camiseta", precio: 20, stock: 10 },
    { nombre: "Pantalón", precio: 40, stock: 5 },
    { nombre: "Zapatos", precio: 60, stock: 3 }
];

// Función para agregar al carrito
function agregarCarrito(nombreProducto, cantidad) {
    // Buscar el producto en el inventario
    const producto = inventario.find(item => item.nombre === nombreProducto);

    if (producto) {
        if (producto.stock >= cantidad) {
            const total = producto.precio * cantidad;
            console.log(`Has comprado ${cantidad} unidades de ${producto.nombre} por un total de $${total}.`);
            // Actualizar el stock
            producto.stock -= cantidad;
        } else {
            console.log(`Lo siento, no hay suficiente stock de ${producto.nombre}. Stock disponible: ${producto.stock}.`);
        }
    } else {
        console.log(`El producto ${nombreProducto} no se encuentra en el inventario.`);
    }
}


agregarCarrito("Camiseta", 2); // Compra exitosa
agregarCarrito("Pantalón", 6); // Stock insuficiente
agregarCarrito("Gorra", 1); // Producto no encontrado                                                                                                                                                                                               
