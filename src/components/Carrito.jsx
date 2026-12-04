
function Carrito({ carrito, eliminarDelCarrito }) {
  const total = carrito.reduce(
    (suma, producto) =>
      suma + producto.precio * producto.cantidad,
    0
  );

  const formatoPrecio = (precio) =>
    "$" + precio.toLocaleString("es-CL");

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        <h5>Carrito de compras</h5>
      </div>

      <div className="card-body">
        {carrito.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <>
            {carrito.map((producto) => (
              <div key={producto.id} className="mb-3">
                <h6>{producto.nombre}</h6>

                <p>Cantidad: {producto.cantidad}</p>

                <p>
                  Subtotal:{" "}
                  {formatoPrecio(
                    producto.precio * producto.cantidad
                  )}
                </p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    eliminarDelCarrito(producto.id)
                  }
                >
                  Eliminar 1 unidad
                </button>

                <hr />
              </div>
            ))}

            <h5>Total: {formatoPrecio(total)}</h5>
          </>
        )}
      </div>
    </div>
  );
}

export default Carrito;
