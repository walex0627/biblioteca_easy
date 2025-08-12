import { cargarUsuarios, cargarLibros, cargarPrestamos } from "./load.services.js";

// se encargara de llamarlos
(async ()=>{
    try{
        console.log('iniciando seeders');
        await cargarUsuarios()
        await cargarLibros()
        await cargarPrestamos()
        console.log('todos los seeders ejecutados correctamente');
        
    }catch(error){
        console.error('error ejecutando los seeders:', error.message)
    }finally{
        process.exit()
    }
})()