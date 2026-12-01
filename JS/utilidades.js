
// ============================================
// AURA SPA & RELAX
// ARCHIVO: utilidades.js
// FUNCIONES GENERALES DEL SITIO WEB
// ============================================

// Objeto general para compartir funciones
// entre los archivos JavaScript.
window.AURA = window.AURA || {};

// Funcion para buscar elementos HTML
AURA.obtenerElemento = function (selector) {
    return document.querySelector(selector);
};

// Funcion para mostrar mensajes
AURA.mostrarMensaje = function (mensaje) {
    alert(mensaje);
};

// Funcion para formatear precios en soles
AURA.formatearPrecio = function (precio) {
    return "S/ " + Number(precio).toFixed(2);
};

// Funcion para comprobar campos vacios
AURA.campoVacio = function (valor) {
    return valor.trim() === "";
};

// Funcion para clasificar los servicios
AURA.clasificarServicio = function (tipo) {

    let resultado;

    switch (tipo) {
        case "masaje":
            resultado = "Servicio de masajes";
            break;

        case "facial":
            resultado = "Tratamiento facial";
            break;

        case "manicura":
            resultado = "Servicio de manicura";
            break;

        case "depilacion":
            resultado = "Servicio de depilacion";
            break;

        default:
            resultado = "Servicio general de SPA";
    }

    return resultado;
};

// Funcion para recorrer una lista de servicios
AURA.mostrarServicios = function (servicios) {

    servicios.forEach(function (servicio) {
        console.log("Servicio disponible: " + servicio);
    });

};

// Mensaje de inicializacion
console.log("AURA SPA: utilidades cargadas correctamente.");


/* =====================================
   AURA SPA & RELAX
   ARCHIVO: utilidades.js
===================================== */

window.AURA = window.AURA || {};

// Funcion para mostrar mensajes
window.AURA.mostrarMensaje = function(mensaje) {
    alert(mensaje);
};

// Funcion para comprobar campos vacios
window.AURA.camposVacios = function(campos) {
    for (let i = 0; i < campos.length; i++) {
        if (campos[i].trim() === "") {
            return true;
        }
    }

    return false;
};

// Funcion para calcular un descuento
window.AURA.calcularDescuento = function(precio, porcentaje) {
    let descuento = precio * porcentaje / 100;
    return precio - descuento;
};

// Funcion para mostrar la fecha actual
window.AURA.obtenerFecha = function() {
    let fecha = new Date();
    return fecha.toLocaleDateString("es-PE");
};
