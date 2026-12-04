
import { useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "../firebase";

// Componente para registrar usuarios e iniciar o cerrar sesión.
function Autenticacion({ onUsuarioChange }) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [modoRegistro, setModoRegistro] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Detecta automáticamente los cambios de sesión.
  useEffect(() => {
    const cancelarSuscripcion = onAuthStateChanged(
      auth,
      (usuarioActual) => {
        setUsuario(usuarioActual);

        if (typeof onUsuarioChange === "function") {
          onUsuarioChange(usuarioActual);
        }
      }
    );

    // Elimina el observador al desmontar el componente.
    return () => cancelarSuscripcion();
  }, [onUsuarioChange]);

  // Registra usuarios o inicia sesión según el modo elegido.
  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setMensaje("");

    if (!correo.trim() || !contrasena) {
      setMensaje("Completa todos los campos.");
      return;
    }

    setCargando(true);

    try {
      if (modoRegistro) {
        await createUserWithEmailAndPassword(
          auth,
          correo.trim(),
          contrasena
        );

        setMensaje("Usuario registrado correctamente.");
      } else {
        await signInWithEmailAndPassword(
          auth,
          correo.trim(),
          contrasena
        );

        setMensaje("Sesión iniciada correctamente.");
      }

      setCorreo("");
      setContrasena("");
    } catch (error) {
      // Mensajes sencillos sin mostrar datos sensibles.
      switch (error.code) {
        case "auth/email-already-in-use":
          setMensaje("Este correo ya está registrado.");
          break;
        case "auth/weak-password":
          setMensaje("La contraseña es demasiado débil.");
          break;
        case "auth/invalid-email":
          setMensaje("El correo electrónico no es válido.");
          break;
        case "auth/invalid-credential":
          setMensaje("Correo o contraseña incorrectos.");
          break;
        default:
          setMensaje("No se pudo completar la autenticación.");
      }

      console.error("Error de autenticación:", error.code);
    } finally {
      setCargando(false);
    }
  };

  // Cierra la sesión del usuario autenticado.
  const cerrarSesion = async () => {
    setCargando(true);
    setMensaje("");

    try {
      await signOut(auth);
      setMensaje("Sesión cerrada correctamente.");
    } catch (error) {
      console.error("Error al cerrar sesión:", error.code);
      setMensaje("No fue posible cerrar la sesión.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="card mt-4">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">Autenticación de usuarios</h4>
      </div>

      <div className="card-body">
        {usuario && !usuario.isAnonymous ? (
          <div>
            <p>
              Sesión iniciada como:
              <strong> {usuario.email}</strong>
            </p>

            <button
              className="btn btn-danger"
              onClick={cerrarSesion}
              disabled={cargando}
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <form onSubmit={manejarEnvio}>
            <h5>
              {modoRegistro
                ? "Registrar usuario"
                : "Iniciar sesión"}
            </h5>

            <div className="mb-3">
              <label
                htmlFor="auth-correo"
                className="form-label"
              >
                Correo electrónico
              </label>

              <input
                id="auth-correo"
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label
                htmlFor="auth-contrasena"
                className="form-label"
              >
                Contraseña
              </label>

              <input
                id="auth-contrasena"
                type="password"
                className="form-control"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success"
              disabled={cargando}
            >
              {cargando
                ? "Procesando..."
                : modoRegistro
                  ? "Registrarse"
                  : "Ingresar"}
            </button>

            <button
              type="button"
              className="btn btn-outline-primary ms-2"
              disabled={cargando}
              onClick={() => {
                setModoRegistro(!modoRegistro);
                setMensaje("");
              }}
            >
              {modoRegistro
                ? "Ya tengo cuenta"
                : "Crear cuenta"}
            </button>
          </form>
        )}

        {mensaje && (
          <p className="mt-3 mb-0" role="status">
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}

export default Autenticacion;
