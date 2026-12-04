
import React, { Component } from "react";

// Componentes de la aplicación
import Producto from "./components/Producto";
import Carrito from "./components/Carrito";
import FormularioCliente from "./components/FormularioCliente";
import Autenticacion from "./components/Autenticacion";

// Servicios de Firebase
import { auth, db } from "./firebase";
import {
  addDoc,
  collection,
  serverTimestamp
} from "firebase/firestore";

import "./App.css";

/**
 * Componente principal de la tienda.
 * Administra el catálogo, el carrito y el registro de clientes.
 */
class App extends Component {
  constructor(props) {
    super(props);

    // Estado inicial de la aplicación.
    this.state = {
      productos: [
        { id: 1, nombre: "Audífono", precio: 30000, stock: 3 },
        { id: 2, nombre: "Mouse", precio: 20000, stock: 5 },
        { id: 3, nombre: "Teclado", precio: 15000, stock: 10 },
        { id: 4, nombre: "Gabinete", precio: 35000, stock: 4 },
        { id: 5, nombre: "Pantalla", precio: 175000, stock: 3 },
        { id: 6, nombre: "Silla", precio: 150000, stock: 2 }
      ],
      carrito: [],
      usuario: null
    };
  }

  /**
   * Actualiza el usuario autenticado.
   * Recibe la información desde el componente Autenticacion.
   */
  actualizarUsuario = (usuarioActual) => {
    this.setState({ usuario: usuarioActual });
  };

  /**
   * Agrega un producto al carrito sin superar su stock.
   * Actualiza el estado mediante this.setState().
   */
  agregarAlCarrito = (producto) => {
    this.setState((estadoAnterior) => {
      const existente = estadoAnterior.carrito.find(
        (item) => item.id === producto.id
      );

      const cantidadActual = existente
        ? existente.cantidad
        : 0;

      if (cantidadActual >= producto.stock) {
        return null;
      }

      let nuevoCarrito;

      if (existente) {
        // Aumenta la cantidad del producto existente.
        nuevoCarrito = estadoAnterior.carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        // Agrega un producto nuevo al carrito.
        nuevoCarrito = [
          ...estadoAnterior.carrito,
          { ...producto, cantidad: 1 }
        ];
      }

      return { carrito: nuevoCarrito };
    });
  };

  /**
   * Descuenta una unidad del producto seleccionado.
   * Si llega a cero, lo elimina del carrito.
   */
  eliminarDelCarrito = (id) => {
    this.setState((estadoAnterior) => ({
      carrito: estadoAnterior.carrito
        .map((producto) =>
          producto.id === id
            ? {
                ...producto,
                cantidad: producto.cantidad - 1
              }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    }));
  };

  /**
   * Guarda los clientes en Firebase Firestore.
   * Solo permite registros con una sesión autenticada
   * mediante correo y contraseña.
   */
  guardarCliente = async (cliente) => {
    const usuarioActual = auth.currentUser;

    // Verifica que exista una sesión no anónima.
    if (!usuarioActual || usuarioActual.isAnonymous) {
      throw new Error(
        "Debes iniciar sesión para registrar clientes."
      );
    }

    try {
      // Crea un documento en la colección clientes.
      const referencia = await addDoc(
        collection(db, "clientes"),
        {
          nombre: cliente.nombre.trim(),
          correo: cliente.correo.trim(),
          direccion: cliente.direccion.trim(),
          usuarioId: usuarioActual.uid,
          creadoEn: serverTimestamp()
        }
      );

      console.log(
        "Cliente guardado con ID:",
        referencia.id
      );
    } catch (error) {
      console.error("Error al guardar cliente:", error);
      throw error;
    }
  };

  /**
   * Renderiza los componentes de la aplicación.
   */
  render() {
    const { productos, carrito, usuario } = this.state;

    const usuarioAutenticado =
      usuario !== null && !usuario.isAnonymous;

    return (
      <div className="container mt-4 mb-5">
        <h1 className="text-center mb-4">
          Tienda Online
        </h1>

        {/* EJERCICIO 1: Catálogo y carrito */}
        <div className="row">
          <div className="col-md-8">
            <h3>Catálogo de productos</h3>

            <div className="row">
              {productos.map((producto) => (
                <div
                  className="col-md-6 mb-3"
                  key={producto.id}
                >
                 
              
              <Producto
                producto={producto}
                agregarAlCarrito={this.agregarAlCarrito}
                cantidadEnCarrito={
                  carrito.find((item) => item.id === producto.id)
                    ?.cantidad ?? 0
                }
              />


                </div>
              ))}
            </div>
          </div>

          <div className="col-md-4">
            <Carrito
              carrito={carrito}
              eliminarDelCarrito={
                this.eliminarDelCarrito
              }
            />
          </div>
        </div>

        {/* EJERCICIO 3: Firebase Authentication */}
        <div className="row mt-4">
          <div className="col-md-8 mx-auto">
            <Autenticacion
              onUsuarioChange={this.actualizarUsuario}
            />
          </div>
        </div>

        {/* EJERCICIO 2: Registro de clientes */}
        <div className="row mt-4">
          <div className="col-md-8 mx-auto">
            {usuarioAutenticado ? (
              <FormularioCliente
                onGuardar={this.guardarCliente}
              />
            ) : (
              <div
                className="alert alert-info mt-3"
                role="status"
              >
                Inicia sesión con tu correo y contraseña
                para registrar clientes.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
