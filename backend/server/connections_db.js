//Importo la libreria de mysql
import mysql2 from 'mysql2/promise';
import dotenv from 'dotenv';

//Para cargar las variables .env
dotenv.config();

//Conexion creada
export const pool = mysql2.createPool({
    host : process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
})

//Probando la conexion con la base de datos
// async function probarConexion(){
//     try{
//         const connection = await pool.getConnection();
//         console.log('conexion exitosa')
//         connection.release()
//     }catch(error){
//         console.error('error al conectar', error.message);
//     }
// }
