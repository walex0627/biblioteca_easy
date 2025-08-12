//Importar la libreria
import cors from 'cors'
import express from "express";
//importo la variable pool que es la conexion
import { pool } from '../server/connections_db.js';

const app = express();

//Para que la app backend pueda ser consumida por una api
app.use(cors())
// permite que Express interprete automáticamente el body en JSON cuando recibes una petición POST o PUT.
app.use(express.json())


//Para que la informacion se mande en json
app.use(express.json());
const PORT = "3000";

app.get("/api/v1/", async (req, res) => {
    res.send("server online");
});

//Crud de prestamos

//get
app.get("/api/v1/prestamos", async (req, res) => {
    try {
        const query = `
        SELECT 
            prestamos.id_prestamo AS id_prestamo, 
            prestamos.id_usuario AS id_usuario,
            prestamos.isbn AS isbn,
            prestamos.fecha_prestamo AS fecha_prestamo,
            prestamos.fecha_devolucion AS fecha_devolucion,
            prestamos.estado AS estado,
            usuarios.nombre_completo AS usuario,
            usuarios.correo AS correo,
            libros.titulo AS libro,
            libros.autor AS autor
        FROM prestamos
        JOIN usuarios ON usuarios.id_usuario = prestamos.id_usuario
        JOIN libros ON libros.isbn = prestamos.isbn
        `

        const [filas] = await pool.query(query)
        return res.json(filas)
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//Endpoints especial
//get prestamos/activos 
app.get("/api/v1/prestamos/activo", async (req, res) => {
    try {
        const query = `
                SELECT 
                    prestamos.id_prestamo as id_prestamo,
                    prestamos.estado as estado,
                    prestamos.fecha_prestamo,
                    prestamos.fecha_devolucion,
                    usuarios.nombre_completo as usuario,
                    usuarios.correo,
                    libros.titulo as libro,
                    libros.isbn,
                    libros.autor
                FROM prestamos
                JOIN usuarios ON usuarios.id_usuario = prestamos.id_usuario
                JOIN libros ON libros.isbn = prestamos.isbn
                WHERE prestamos.estado = "activo"
                `;

        const [filas] = await pool.query(query);
        return res.status(200).json(filas);

    } catch (error) {
        console.log("❌ Existe un problema:", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//get prestamos/en-retrasos
app.get("/api/v1/prestamos/en-retrasos", async (req, res) => {
    try {
        const query = `
            SELECT 
                prestamos.id_prestamo as id_prestamo,
                prestamos.estado,
                prestamos.fecha_prestamo,
                prestamos.fecha_devolucion,
                usuarios.nombre_completo as usuario,
                libros.titulo as libro
            FROM prestamos
            JOIN usuarios ON usuarios.id_usuario = prestamos.id_usuario
            JOIN libros ON libros.isbn = prestamos.isbn
            WHERE prestamos.estado = "retrasado"
        `;

        const [filas] = await pool.query(query);
        return res.status(200).json(filas);

    } catch (error) {
        console.log("❌ Existe un problema:", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//get by id
app.get("/api/v1/prestamos/:id_prestamo", async (req, res) => {
    try {
        const { id_prestamo } = req.params;
        const query = `
            SELECT 
                prestamos.id_prestamo,
                prestamos.id_usuario,
                usuarios.nombre_completo,
                usuarios.correo,
                libros.titulo,
                libros.isbn,
                libros.autor,
                prestamos.fecha_prestamo,
                prestamos.fecha_devolucion,
                prestamos.estado
            FROM prestamos
            JOIN usuarios ON usuarios.id_usuario = prestamos.id_usuario
            JOIN libros ON libros.isbn = prestamos.isbn
            WHERE prestamos.id_prestamo = ?
        `;

        const [filas] = await pool.query(query, [id_prestamo]);
        if (filas.length === 0) {
            return res.status(404).json({ message: "Préstamo no encontrado" });
        }
        return res.json(filas[0]);
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});


//post
app.post("/api/v1/prestamos", async (req, res) => {
    try {
        const {
            id_usuario,
            isbn,
            fecha_prestamo,
            fecha_devolucion,
            estado
        } = req.body

        const query = `INSERT INTO prestamos(id_usuario,isbn,fecha_prestamo,fecha_devolucion,estado) VALUES (?,?,?,?,?)`
        const values = [
            id_usuario,
            isbn,
            fecha_prestamo,
            fecha_devolucion,
            estado
        ]
        const [result] = await pool.query(query, values)

        res.status(201).json({
            mensaje: "Prestamo creado exitosamente"
        })
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

//put
app.put("/api/v1/prestamos/:id_prestamo", async (req, res) => {
    try {
        const { id_prestamo } = req.params
        const {
            id_usuario,
            isbn,
            fecha_prestamo,
            fecha_devolucion,
            estado
        } = req.body

        const query = `
        UPDATE prestamos SET
            id_usuario = ?,
            isbn = ?,
            fecha_prestamo = ?,
            fecha_devolucion = ?,
            estado = ?
        WHERE id_prestamo = ?
        `
        const values = [
            id_usuario,
            isbn,
            fecha_prestamo,
            fecha_devolucion,
            estado,
            id_prestamo
        ]
        const [result] = await pool.query(query, values)
        if (result.affectedRows != 0) {
            res.status(200).json({ message: "Prestamo actualizado" })
        }
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

//delete
app.delete("/api/v1/prestamos/:id_prestamo", async (req, res) => {
    try {
        const { id_prestamo } = req.params

        const query = `DELETE FROM prestamos WHERE id_prestamo = ?`
        const [result] = await pool.query(query, (id_prestamo))
        if (result.affectedRows != 0) {
            res.status(201).json({ message: "Prestamo eliminado" })
        }
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
})

//Endpoints especial
//get prestamos/usuario/:id
app.get("/api/v1/prestamos/usuarios/:id_usuario", async (req, res) => {
    try {
        const { id_usuario } = req.params
        const query = `
        SELECT 
        p.id_prestamo,
        u.nombre_completo,
        l.titulo,
        p.fecha_prestamo,
        p.fecha_devolucion,
        p.estado
        FROM prestamos p
        JOIN usuarios u ON p.id_usuario = u.id_usuario
        JOIN libros l ON p.isbn = l.isbn
        WHERE u.id_usuario = ?; 
        `

        const [filas] = await pool.query(query, id_usuario)
        return res.json(filas)
    } catch (error) {
        console.log("existe un problema", error.message);
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});




app.listen(PORT, () => {
    console.log(`El servidor esta corriendo en el http://localhost:${PORT}`);
});
