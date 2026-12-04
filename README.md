
# Evaluación Final – Programación de Componentes

## Descripción
Aplicación web de tienda online desarrollada con React y Vite.
Permite visualizar productos, administrar un carrito de compras
y registrar clientes mediante Firebase.

## Tecnologías utilizadas
- React y JavaScript
- Vite
- HTML y CSS
- Bootstrap
- Firebase Authentication
- Cloud Firestore
- simple-react-validator

## Funcionalidades

### Ejercicio 1: Tienda y carrito
- Catálogo de seis productos.
- Componentes padre e hijo.
- Comunicación mediante props y callbacks.
- Renderizado de productos con map().
- Administración del carrito mediante state y this.setState().
- Control de stock y cálculo del total de compra.

### Ejercicio 2: Formularios y Firestore
- Formulario de registro de clientes.
- Validaciones de campos.
- Almacenamiento de clientes en Firestore.

### Ejercicio 3: Bootstrap y Firebase
- Diseño adaptable con Bootstrap.
- Registro e inicio de sesión mediante Firebase Authentication.
- Control de acceso para registrar clientes.

Nota: Firebase Storage no se implementó porque requiere
habilitar la facturación del proyecto Firebase.

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:

    npm install

4. Ejecutar la aplicación:

    npm run dev

5. Abrir la dirección local indicada por Vite.

## Compilación de producción

    npm run build

La versión de producción se genera en la carpeta dist.

## Enlaces

Aplicación publicada:
https://melodic-trifle-817f8f.netlify.app/

Repositorio:
https://github.com/villarroelmarin-stack/evaluacion-final-react


## Estado del proyecto

- Ejercicio 1: Completado y probado.
- Ejercicio 2: Completado y probado con Firebase Firestore.
- Ejercicio 3: Implementación parcial.

### Aplicación Android
- APK generado mediante Apache Cordova.
- APK de distribución firmado digitalmente.
- Firma verificada mediante apksigner (v2 y v3).
- APK instalado en Honor 400.

### Limitaciones
Firebase Storage no fue implementado porque el proyecto
utiliza el plan gratuito Spark, que requiere activar
facturación para habilitar Storage.
