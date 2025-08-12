/*se encarga de cargar los usuarios a la base de datos*/
import fs from 'fs'; // es la que me permite leer archivos
import path from 'path'; // esta muestra la ruta actual
import csv from 'csv-parser';
import { pool } from "../connections_db.js"



export async function cargarUsuarios(){

    const rutaArchivo = path.resolve('server/data/01_usuarios.csv');
    const usuarios = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
                usuarios.push([
                    fila.id_usuario,
                    fila.nombre_completo.trim(),
                    fila.identificacion,
                    fila.correo,
                    fila.telefono
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO usuarios (id_usuario,nombre_completo,identificacion,correo,telefono) VALUES ?';
                    const [result] = await pool.query(sql, [usuarios]);

                    console.log(`✅ Se insertaron ${result.affectedRows} usuarios.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar usuarios:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de usuarios:', err.message);
                reject(err);
            });
    });
}

export async function cargarLibros() {

    const rutaArchivo = path.resolve('server/data/02_libros.csv');
    const libros = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv({
                mapHeaders: ({ header }) => header.trim().replace(/^\uFEFF/, '') // quita BOM y espacios
                }))
            .on("data", (fila) => {
                console.log("isbn crudo:", fila.isbn);
                console.log(fila);
                libros.push([
                    fila.isbn,
                    fila.titulo.trim(),
                    fila.anio_de_publicacion,
                    fila.autor
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO libros (isbn,titulo,anio_de_publicacion,autor) VALUES ?';
                    const [result] = await pool.query(sql, [libros]);

                    console.log(`✅ Se insertaron ${result.affectedRows} libros.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar libros:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de libros:', err.message);
                reject(err);
            });
    });
}

export async function cargarPrestamos() {

    const rutaArchivo = path.resolve('server/data/03_prestamos.csv');
    const prestamos = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
            prestamos.push([
                    fila.id_prestamo,
                    fila.id_usuario,
                    fila.isbn,
                    fila.fecha_prestamo,
                    fila.fecha_devolucion,
                    fila.estado
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO prestamos (id_prestamo,id_usuario,isbn,fecha_prestamo,fecha_devolucion,estado) VALUES ?';
                    const [result] = await pool.query(sql, [prestamos]);

                    console.log(`✅ Se insertaron ${result.affectedRows} prestamos.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertarprestamos:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV deprestamos:', err.message);
                reject(err);
            });
    });
}


