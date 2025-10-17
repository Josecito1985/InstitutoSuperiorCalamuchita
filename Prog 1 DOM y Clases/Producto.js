// classes/Producto.js

export class Producto {
    // Propiedad estática para almacenar todas las instancias
    static items = [];

    // Constructor con las propiedades: codigo, nombre y precio
    constructor(codigo, nombre, precio) {
        this.codigo = codigo;  // Propiedad para el código del producto
        this.nombre = nombre;  // Propiedad para el nombre del producto
        this.precio = precio;  // Propiedad para el precio del producto
        
        // Agregar la instancia actual al array items
        Producto.items.push(this);
    }

    // Método estático para eliminar un producto por su código
    static eliminarPorCodigo(codigo) {
        Producto.items = Producto.items.filter(item => item.codigo !== codigo);
    }
}