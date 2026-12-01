
/* =====================================
   AURA SPA & RELAX
   ARCHIVO: circuitos.js
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    // ARREGLO DE CIRCUITOS
    const circuitos = [
        {
            id: "esencial",
            nombre: "Circuito esencial",
            descripcion: "Una experiencia introductoria que combina un ambiente tranquilo y una pausa en la zona de descanso.",
            duracion: "30 minutos"
        },
        {
            id: "agua",
            nombre: "Circuito de agua",
            descripcion: "Una propuesta centrada en los espacios acuáticos y las áreas de hidromasaje.",
            duracion: "45 minutos"
        },
        {
            id: "termal",
            nombre: "Circuito termal",
            descripcion: "Una experiencia que presenta ambientes de sauna y vapor, siguiendo las indicaciones del establecimiento.",
            duracion: "45 minutos"
        },
        {
            id: "completo",
            nombre: "Circuito completo",
            descripcion: "Una propuesta que reúne diferentes espacios: agua, ambientes cálidos y una zona de descanso.",
            duracion: "60 minutos"
        }
    ];

    // ELEMENTOS HTML
    const botones = document.querySelectorAll("[data-circuito]");
    const nombre = document.getElementById("nombreCircuito");
    const descripcion = document.getElementById("descripcionCircuito");
    const duracion = document.getElementById("duracionCircuito");

    // FUNCION PARA MOSTRAR UN CIRCUITO
    function mostrarCircuito(tipo) {

        const circuitoSeleccionado = circuitos.find(function(circuito) {
            return circuito.id === tipo;
        });

        if (!circuitoSeleccionado) {
            return;
        }

        // ACTUALIZAR CONTENIDO
        nombre.textContent = circuitoSeleccionado.nombre;
        descripcion.textContent = circuitoSeleccionado.descripcion;
        duracion.textContent = "Duración referencial: " +
                               circuitoSeleccionado.duracion + ".";

        // CAMBIAR BOTON ACTIVO
        botones.forEach(function(boton) {
            boton.classList.remove("activo");
            boton.setAttribute("aria-pressed", "false");
        });

        const botonActivo = document.querySelector(
            '[data-circuito="' + tipo + '"]'
        );

        if (botonActivo) {
            botonActivo.classList.add("activo");
            botonActivo.setAttribute("aria-pressed", "true");
        }

        // ESTRUCTURA SWITCH
        switch (tipo) {
            case "esencial":
                console.log("Circuito esencial seleccionado.");
                break;

            case "agua":
                console.log("Circuito de agua seleccionado.");
                break;

            case "termal":
                console.log("Circuito termal seleccionado.");
                break;

            case "completo":
                console.log("Circuito completo seleccionado.");
                break;

            default:
                console.log("Circuito no reconocido.");
        }
    }

    // EVENTOS DE LOS BOTONES
    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const tipo = boton.getAttribute("data-circuito");

            mostrarCircuito(tipo);

        });

    });

    // RECORRER EL ARREGLO CON FOR
    for (let i = 0; i < circuitos.length; i++) {
        console.log("Circuito disponible: " + circuitos[i].nombre);
    }

    // SELECCION INICIAL
    mostrarCircuito("esencial");

});
