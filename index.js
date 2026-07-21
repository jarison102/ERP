const express = require("express");
const conectarDB = require("./config/db");

console.log("Importación db:", conectarDB);
console.log("Tipo:", typeof conectarDB);
const productoRoutes = require("./routes/productos");

const app = express();
app.use(express.json());

conectarDB();

app.use(express.json());

// Todas las rutas que comiencen por /productos
// serán administradas por routes/productos.js
app.use("/productos", productoRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    app.get("/prueba", (req, res) => {
    res.send("Funciona");
});
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});