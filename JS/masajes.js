
/* =====================================
   AURA SPA & RELAX
   ARCHIVO: masajes.js
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    // ARREGLO CON LOS TIPOS DE MASAJES
    const masajes = [
        {
            id: "relajante",
            nombre: "Masaje relajante",
            descripcion: "Una experiencia con movimientos suaves y un ambiente tranquilo para disfrutar de una pausa.",
            duracion: "30 minutos"
        },
        {
            id: "piedras",
            nombre: "Masaje con piedras calientes",
            descripcion: "Una experiencia que incorpora piedras templadas y técnicas realizadas por personal capacitado.",
            duracion: "45 minutos"
        },
        {
            id: "aromas",
            nombre: "Masaje con aromaterapia",
            descripcion: "Combina una experiencia de masaje con aromas seleccionados para crear un ambiente agradable.",
            duracion: "40 minutos"
        },
        {
            id: "pies",
            nombre: "Masaje de pies",
            descripcion: "Una alternativa enfocada en los pies, realizada en un espacio cómodo y preparado para el descanso.",
            duracion: "20 minutos"
        }
    ];

    // ELEMENTOS DEL DOCUMENTO HTML
    const botones = document.querySelectorAll("[data-masaje]");
    const nombre = document.getElementById("nombreMasaje");
    const descripcion = document.getElementById("descripcionMasaje");
    const duracion = document.getElementById("duracionMasaje");

    // FUNCION PARA MOSTRAR LA INFORMACION
    function mostrarMasaje(tipo) {

        const masajeSeleccionado = masajes.find(function(masaje) {
            return masaje.id === tipo;
        });

        if (!masajeSeleccionado) {
            return;
        }

        // ACTUALIZAR LOS TEXTOS
        nombre.textContent = masajeSeleccionado.nombre;
        descripcion.textContent = masajeSeleccionado.descripcion;

        duracion.textContent = "Duración referencial: " +
                               masajeSeleccionado.duracion + ".";

        // CAMBIAR EL BOTON SELECCIONADO
        botones.forEach(function(boton) {

            boton.classList.remove("activo");
            boton.setAttribute("aria-pressed", "false");

        });

        const botonActivo = document.querySelector(
            '[data-masaje="' + tipo + '"]'
        );

        if (botonActivo) {
            botonActivo.classList.add("activo");
            botonActivo.setAttribute("aria-pressed", "true");
        }

        // ESTRUCTURA SWITCH
        switch (tipo) {

            case "relajante":
                console.log("Masaje relajante seleccionado.");
                break;

            case "piedras":
                console.log("Masaje con piedras calientes seleccionado.");
                break;

            case "aromas":
                console.log("Masaje con aromaterapia seleccionado.");
                break;

            case "pies":
                console.log("Masaje de pies seleccionado.");
                break;

            default:
                console.log("Tipo de masaje no reconocido.");

        }
    }

    // EVENTOS DE LOS BOTONES
    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const tipo = boton.getAttribute("data-masaje");

            mostrarMasaje(tipo);

        });

    });

    // RECORRER EL ARREGLO CON FOR
    for (let i = 0; i < masajes.length; i++) {
        console.log("Masaje disponible: " + masajes[i].nombre);
    }

    // MOSTRAR LA PRIMERA OPCION AL CARGAR
    mostrarMasaje("relajante");

});
