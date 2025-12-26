// const express = require('express');
import express  from 'express'

// para leer nuestras carpetas que tenemos (path es propio de node)
// const path = require('path');
import path from 'path'


export const startServer = (options) => {
    const { port, public_path = 'public' } = options
    
    const app = express();

    // Para poder usar middlewares se usa la palabra use (es propio de express)
    app.use(express.static(public_path)) // contenido estatico que ponemos disponible 

   

    app.get('/{*path}', (req, res) => {
        const indexPath = path.join(__dirname, '..', '..', public_path, 'index.html') // dirname es de node y nos da nuestra ruta actual
        console.log('Ruta absoluta usada:', indexPath)

        res.sendFile(indexPath)
    })
    app.listen(port, () => {
        console.log(`Escuchando en el puesto ${port}`)
    })
}

