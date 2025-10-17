import { Producto } from './classes/Producto.js';

const form = document.getElementById('formProducto');  // Obtener el formulario
const tbody = document.getElementById('tbodyProductos');  // Obtener el cuerpo de la tabla

// Función para renderizar la tabla con los productos actuales
function renderizarTabla() {
    tbody.innerHTML = '';  // Limpiar el contenido actual del tbody
    
    Producto.items.forEach(producto => {
        const row = document.createElement('tr');  // Crear una nueva fila
        row.innerHTML = `
            <td>${producto.codigo}</td>
            <td>${producto.nombre}</td>
            <td>${producto.precio}</td>
            <td><button class="btnEliminar" data-codigo="${producto.codigo}">Eliminar</button></td>
        `;
        tbody.appendChild(row);  // Agregar la fila al tbody
    });
    
    // Agregar listeners a los botones de eliminar
    const btnsEliminar = document.querySelectorAll('.btnEliminar');
    btnsEliminar.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const codigo = e.target.getAttribute('data-codigo');  // Obtener el código del producto
            Producto.eliminarPorCodigo(codigo);  // Llamar al método para eliminar
            renderizarTabla();  // Volver a renderizar la tabla
        });
    });
}

// Listener para el formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();  // Evitar que el formulario recargue la página
    
    const codigo = document.getElementById('codigo').value;
    const nombre = document.getElementById('nombre').value;
    const precio = parseFloat(document.getElementById('precio').value);  // Convertir a número
    
    if (codigo && nombre && precio) {  // Validar que los campos no estén vacíos
        const nuevoProducto = new Producto(codigo, nombre, precio);  // Crear una nueva instancia
        renderizarTabla();  // Actualizar la tabla
        form.reset();  // Limpiar el formulario
    } else {
        alert('Por favor, complete todos los campos.');
    }
});

// Renderizar la tabla inicialmente (aunque esté vacía)
renderizarTabla();