import { useEffect, useState } from "react";
const [productoEditar, setProductoEditar] = useState(null);

import ProductoForm from "./components/ProductoForm";
import ProductoList from "./components/ProductoList";

import {

    obtenerProductos,

    eliminarProducto as eliminarProductoService

} from "./services/productoService";

function App() {

    /*
    ===========================
    ESTADO
    ===========================
    */

    const [productos, setProductos] = useState([]);

    /*
    ===========================
    CARGAR PRODUCTOS
    ===========================
    */

    const cargarProductos = async () => {

        try {

            const respuesta = await obtenerProductos();

            setProductos(respuesta.data);

        } catch (error) {

            console.log(error);

        }

    };

    /*
    ===========================
    ELIMINAR PRODUCTO
    ===========================
    */

    const eliminarProducto = async (id) => {

        try {

            await eliminarProductoService(id);

            cargarProductos();

        } catch (error) {

            console.log(error);

        }

    };

    /*
    ===========================
    useEffect
    ===========================
    */

    useEffect(() => {

        cargarProductos();

    }, []);

    return (

        <div style={{ padding: "20px" }}>

            <h1>CRUD React + Node + MongoDB</h1>

<ProductoForm
    cargarProductos={cargarProductos}
    productoEditar={productoEditar}
    setProductoEditar={setProductoEditar}
/>

            <hr />

<ProductoList
    productos={productos}
    eliminarProducto={eliminarProducto}
    editarProducto={editarProducto}
/>

        </div>

    );
    const editarProducto = (producto) => {

    setProductoEditar(producto);

};

}

export default App;