// Importamos el modelo Producto para poder consultar MongoDB
const Producto = require("../models/Producto");

console.log("=================================");
console.log("Producto:", Producto);
console.log("Tipo:", typeof Producto);
console.log("Tiene create:", Producto.create);
console.log("=================================");

console.log("Estoy dentro del controlador");
/*
=========================================
OBTENER TODOS LOS PRODUCTOS
GET /productos
=========================================
async significa que una función es asíncrona.

Es decir, puede ejecutar tareas que tardan un tiempo (como consultar una base de datos, leer un archivo o hacer una petición HTTP) sin bloquear el programa.
*/
const obtenerProductos = async (req, res) => {

    try {

        // Busca todos los documentos de la colección productos
        const productos = await Producto.find();

        // Devuelve los productos en formato JSON
        res.status(200).json(productos);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: "Error al obtener los productos"
        });

    }

};
/*
=========================================
CREAR UN PRODUCTO
POST /productos
=========================================
*/
const crearProducto = async (req, res) => {

    try {

        // Obtenemos la información enviada por el cliente
        const datos = req.body;

        // Creamos el producto en MongoDB
        const producto = await Producto.create(datos);

        // Respondemos con código 201 (Creado)
        res.status(201).json({
            mensaje: "Producto creado correctamente",
            producto
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: "Error al crear el producto"
        });

    }

};
/*
=========================================
ACTUALIZAR PRODUCTO
PUT /productos/:id
=========================================
*/
const actualizarProducto = async (req, res) => {

    try {

        // Obtenemos el id que viene en la URL
        const { id } = req.params;

        // Obtenemos los nuevos datos enviados desde el cliente
        const { nombre, precio } = req.body;

        // Buscamos el producto y lo actualizamos
        const productoActualizado = await Producto.findByIdAndUpdate(

            id,

            {
                nombre,
                precio
            },

            // new:true hace que retorne el documento actualizado
            // runValidators:true vuelve a ejecutar las validaciones del Schema
            {
                new: true,
                runValidators: true
            }

        );

        // Si no existe el producto
        if (!productoActualizado) {

            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });

        }

        // Respuesta exitosa
        res.status(200).json({

            mensaje: "Producto actualizado correctamente",

            producto: productoActualizado

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            mensaje: "Error al actualizar el producto"

        });

    }

};
/*
=========================================
ELIMINAR PRODUCTO
DELETE /productos/:id
=========================================
*/
const eliminarProducto = async (req, res) => {

    try {

        // Obtenemos el id enviado en la URL
        const { id } = req.params;

        // Buscamos el producto y lo eliminamos
        const productoEliminado = await Producto.findByIdAndDelete(id);

        // Si el producto no existe
        if (!productoEliminado) {

            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });

        }

        // Respuesta exitosa
        res.status(200).json({

            mensaje: "Producto eliminado correctamente",

            producto: productoEliminado

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            mensaje: "Error al eliminar el producto"

        });

    }

};

/*
=========================================
Consultar por id PRODUCTO
GET /productos/:id
=========================================
*/
const obtenerProductoPorId = async (req, res) => {

    try {

        // Obtenemos el id enviado en la URL
        const { id } = req.params;

        // Buscamos el producto por su id
        const producto = await Producto.findById(id);

        // Si el producto no existe
        if (!producto) {

            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });

        }

        // Respuesta exitosa
        res.status(200).json({

            mensaje: "Producto encontrado correctamente",

            producto

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            mensaje: "Error al consultar el producto"

        });

    }

};







// Exportamos la función para poder usarla en las rutas
module.exports = {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductoPorId
    
};

console.log("Voy a exportar:", {
    obtenerProductos,
    crearProducto,
    actualizarProducto
});