// Importamos mongoose para poder crear el modelo
const mongoose = require("mongoose");
console.log("=== Estoy dentro de models/Producto.js ===");

// Creamos el esquema (estructura) que tendrán los documentos
const productoSchema = new mongoose.Schema({

    // Nombre del producto v// propiedad  == nombre
    nombre: {
        type: String,          // Debe ser un texto
        required: true,        // Es obligatorio
        trim: true             // Elimina espacios al inicio y al final
    },

    // Precio del producto
    precio: {
        type: Number,          // Debe ser un número
        required: true,        // Es obligatorio
        min: 0                 // No permite números negativos
    }

},
{
    // Agrega automáticamente:
    // createdAt
    // updatedAt
    timestamps: true
});
const modelo = mongoose.model("Producto", productoSchema);

console.log("Modelo creado:", modelo);
console.log("Tipo del modelo:", typeof modelo);

// Creamos el modelo llamado Producto.
// MongoDB creará automáticamente la colección "productos".
module.exports = mongoose.model("Producto", productoSchema);

