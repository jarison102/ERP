// solo recibe peticiones 
// Importamos Express para poder crear las rutas
const express = require("express");

// Creamos un enrutador independiente
const router = express.Router();

// Importamos el controlador
const {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductoPorId
} = require("../controllers/productoController");

console.log(obtenerProductos);
console.log(crearProducto);
/*
====================================
GET /productos
====================================
Obtiene todos los productos
*/
console.log("Rutas de productos cargadas");

router.get("/", obtenerProductos);
router.post("/", crearProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);
router.get("/:id", obtenerProductoPorId);
// Exportamos el router para usarlo en index.js
module.exports = router;