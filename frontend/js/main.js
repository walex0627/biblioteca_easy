import axios from 'axios';

const API_URL = 'http://localhost:3000/api/v1/prestamos'
const tablaPrestamos = document.getElementById('tablaPrestamos');
const prestamoForm = document.getElementById('prestamoForm');

//Obtener prestamos
async function obtenerPrestamos() {
    try {
        const res = await axios.get(API_URL);
        const data = res.data;

        tablaPrestamos.innerHTML = ""; // Limpiar tabla

        data.forEach(prestamo => {
            tablaPrestamos.innerHTML += `
                <tr>
                    <td>${prestamo.id_prestamo}</td>
                    <td>${prestamo.usuario}</td>
                    <td>${prestamo.libro }</td>
                    <td>${prestamo.fecha_prestamo ? prestamo.fecha_prestamo.split("T")[0] : ''}</td>
                    <td>${prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split("T")[0] : ''}</td>
                    <td>${prestamo.estado }</td>
                    <td>
                        <button onclick="editarPrestamo(${prestamo.id_prestamo})">Editar</button>
                        <button onclick="eliminarPrestamo(${prestamo.id_prestamo})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error cargando prestamos: ", error);
    }
}

//Obtener los prestamos activos
window.obtenerPrestamosActivos = async ()=>{
    try {
        const res = await axios.get(`${API_URL}/activo`)
        const data = res.data

        tablaPrestamos.innerHTML = ""
        data.forEach(prestamo=>{
            tablaPrestamos.innerHTML += `
            <tr>
                <td>${prestamo.id_prestamo}</td>
                <td>${prestamo.usuario}</td>
                <td>${prestamo.libro}</td>
                <td>${prestamo.fecha_prestamo ? prestamo.fecha_prestamo.split("T")[0] : ''}</td>
                <td>${prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split("T")[0] : ''}</td>
                <td>${prestamo.estado}</td>
                <td>
                    <button onclick="editarPrestamo(${prestamo.id_prestamo})">Editar</button>
                    <button onclick="eliminarPrestamo(${prestamo.id_prestamo})">Eliminar</button>
                </td>
            </tr>
            `
        })
    } catch (error) {
        console.error("Error al obtener préstamos activos: ", error);
        alert("Error al obtener préstamos activos");
    }
}

//Obtener los prestamos en retrasos
window.obtenerPrestamosRetrasados = async ()=>{
    try {
        const res = await axios.get(`${API_URL}/en-retrasos`)
        const data = res.data

        tablaPrestamos.innerHTML = ""
        data.forEach(prestamo=>{
            tablaPrestamos.innerHTML += `
            <tr>
                <td>${prestamo.id_prestamo}</td>
                <td>${prestamo.usuario}</td>
                <td>${prestamo.libro}</td>
                <td>${prestamo.fecha_prestamo ? prestamo.fecha_prestamo.split("T")[0] : ''}</td>
                <td>${prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split("T")[0] : ''}</td>
                <td>${prestamo.estado}</td>
                <td>
                    <button onclick="editarPrestamo(${prestamo.id_prestamo})">Editar</button>
                    <button onclick="eliminarPrestamo(${prestamo.id_prestamo})">Eliminar</button>
                </td>
            </tr>
            `
        })
    } catch (error) {
        console.error("Error al obtener préstamos activos: ", error);
        alert("Error al obtener préstamos activos");
    }
}

// Ver todos los préstamos de un usuario 
window.buscarPrestamosUsuario = async () => {
    const idUsuario = document.getElementById('id_usuario_busqueda').value;
    if (!idUsuario) {
        alert("Por favor ingresa un ID de usuario");
        return;
    }

    try {
        const res = await axios.get(`${API_URL}/usuarios/${idUsuario}`);
        const data = res.data;

        tablaPrestamos.innerHTML = "";

        data.forEach(prestamo => {
            tablaPrestamos.innerHTML += `
        <tr>
            <td>${prestamo.id_prestamo}</td>
            <td>${prestamo.nombre_completo}</td>
            <td>${prestamo.titulo}</td>
            <td>${prestamo.fecha_prestamo ? prestamo.fecha_prestamo.split("T")[0] : ''}</td>
            <td>${prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split("T")[0] : ''}</td>
            <td>${prestamo.estado}</td>
            <td>
                <button onclick="editarPrestamo(${prestamo.id_prestamo})">Editar</button>
                <button onclick="eliminarPrestamo(${prestamo.id_prestamo})">Eliminar</button>
            </td>
        </tr>
        `;
        });

    } catch (error) {
        console.error("Error al buscar préstamos del usuario:", error);
        alert("Error al buscar préstamos del usuario");
    }
};

//Guardar y Actualizar
prestamoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const prestamo = {
        id_usuario: document.getElementById("id_usuario").value,
        isbn: document.getElementById("isbn").value,
        fecha_prestamo: document.getElementById("fecha_prestamo").value || null,
        fecha_devolucion: document.getElementById("fecha_devolucion").value || null,
        estado: document.getElementById("estado").value,
    };

    const id_prestamo = document.getElementById("id_prestamo").value;

    try {
        if (id_prestamo) {
            // update
            await axios.put(`${API_URL}/${id_prestamo}`, prestamo);
            alert("Préstamo actualizado correctamente");
        } else {
            // create
            await axios.post(API_URL, prestamo);
            alert("Préstamo creado correctamente");
        }
        prestamoForm.reset();
        obtenerPrestamos();
    } catch (error) {
        console.error("Error guardando préstamo:", error.response?.data || error.message);
        alert("Hubo un error al guardar el préstamo. Revisa la consola.");
    }
});


//Editar
window.editarPrestamo = async (id) =>{
    const res = await axios.get(`${API_URL}/${id}`);
    const prestamo = res.data

    document.getElementById("id_prestamo").value = prestamo.id_prestamo;
    document.getElementById("id_usuario").value = prestamo.id_usuario;
    document.getElementById("isbn").value = prestamo.isbn;
    document.getElementById("fecha_prestamo").value = prestamo.fecha_prestamo ? prestamo.fecha_prestamo.split("T")[0] : "";
    document.getElementById("fecha_devolucion").value = prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split("T")[0] : "";
    document.getElementById("estado").value = prestamo.estado;
}

//Eliminar
window.eliminarPrestamo = async (id) => {
    if(confirm("¿Seguro que quieres eliminar este préstamo?")){
        await axios.delete(`${API_URL}/${id}`);
        obtenerPrestamos()
    }
}

//Incializar

obtenerPrestamos()    