
/**
 * Componente hijo que muestra un producto.
 * Calcula el stock restante según las unidades
 * agregadas al carrito de compras.
 */
function Producto({
  producto,
  agregarAlCarrito,
  cantidadEnCarrito
}) {
  // Calcula las unidades que quedan disponibles.
  const stockDisponible = Math.max(
    0,
    producto.stock - cantidadEnCarrito
  );

  return (
    <div className="card h-100">
      <div className="card-body text-center">
        <h5 className="card-title">
          {producto.nombre}
        </h5>

        <p>
          Precio: ${producto.precio.toLocaleString("es-CL")}
        </p>

        <p>
          Stock disponible: {stockDisponible}
        </p>

        <button
          className="btn btn-primary"
          onClick={() => agregarAlCarrito(producto)}
          disabled={stockDisponible === 0}
        >
          {stockDisponible === 0
            ? "Sin stock"
            : "Agregar al carrito"}
        </button>
      </div>
    </div>
  );
}

export default Producto;
