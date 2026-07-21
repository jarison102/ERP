function ProductoList({
    productos,
    eliminarProducto,
    editarProducto
}) {
    return (

        <div>

            <h2>Lista de Productos</h2>

            {
                productos.length === 0
                ?
                    <p>No hay productos registrados.</p>
                :
                    productos.map((producto) => (

                        <div
                            key={producto._id}
                            style={{
                                border: "1px solid gray",
                                padding: "10px",
                                marginBottom: "10px"
                            }}
                        >

                            <h3>{producto.nombre}</h3>

                            <p>

                                Precio:
                                {" "}
                                ${producto.precio}

                            </p>
<button
    onClick={() => editarProducto(producto)}
>
    Editar
</button>

                            {" "}

                            <button

                                onClick={() => eliminarProducto(producto._id)}

                            >

                                Eliminar

                            </button>

                        </div>

                    ))
            }

        </div>

    );

}

export default ProductoList;