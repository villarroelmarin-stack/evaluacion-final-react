
import { useRef, useState } from "react";
import SimpleReactValidator from "simple-react-validator";

// Formulario para registrar clientes de la tienda.
function FormularioCliente({ onGuardar }) {
  const [cliente, setCliente] = useState({
    nombre: "",
    correo: "",
    direccion: ""
  });

  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [, actualizarVista] = useState(0);

  // Configuración de las validaciones.
  const validator = useRef(
    new SimpleReactValidator({
      locale: "es",
      autoForceUpdate: {
        forceUpdate: () => actualizarVista(v => v + 1)
      }
    })
  );

  // Actualiza los campos cuando el usuario escribe.
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setCliente((anterior) => ({
      ...anterior,
      [name]: value
    }));

    setMensaje("");
  };

  // Valida los datos antes de enviarlos a Firebase.
  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      actualizarVista(v => v + 1);
      return;
    }

    if (typeof onGuardar !== "function") {
      setMensaje("Falta configurar la conexión con Firebase.");
      return;
    }

    setGuardando(true);

    try {
      // El componente padre guardará los datos.
      await onGuardar(cliente);

      setMensaje("Cliente registrado correctamente.");
      setCliente({
        nombre: "",
        correo: "",
        direccion: ""
      });

      validator.current.hideMessages();
    } catch (error) {
      console.error("Error al guardar cliente:", error);
      setMensaje("No fue posible registrar el cliente.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card mt-4">
      <div className="card-header bg-primary text-white">
        <h4>Registro de clientes</h4>
      </div>

      <div className="card-body">
        <form onSubmit={manejarEnvio} noValidate>
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              value={cliente.nombre}
              onChange={manejarCambio}
            />
            <div className="text-danger">
              {validator.current.message(
                "nombre",
                cliente.nombre,
                "required|min:3"
              )}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              className="form-control"
              value={cliente.correo}
              onChange={manejarCambio}
            />
            <div className="text-danger">
              {validator.current.message(
                "correo",
                cliente.correo,
                "required|email"
              )}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Dirección</label>
            <input
              type="text"
              name="direccion"
              className="form-control"
              value={cliente.direccion}
              onChange={manejarCambio}
            />
            <div className="text-danger">
              {validator.current.message(
                "direccion",
                cliente.direccion,
                "required|min:5"
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-success"
            disabled={guardando}
          >
            {guardando ? "Guardando..." : "Registrar cliente"}
          </button>

          {mensaje && (
            <p className="mt-3" role="status">
              {mensaje}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default FormularioCliente;
 