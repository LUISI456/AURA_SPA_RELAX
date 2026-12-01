
// ============================================
// AURA SPA & RELAX
// ARCHIVO: principal.js
// NAVEGACION Y ELEMENTOS INTERACTIVOS
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 1. MENU RESPONSIVO
    // ========================================

    const botonMenu = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-menu]");

    if (botonMenu && menu) {

        botonMenu.addEventListener("click", function () {

            const abierto = menu.classList.toggle("activo");

            botonMenu.setAttribute("aria-expanded", abierto);

        });

        // Cerrar menu al seleccionar una opcion
        menu.querySelectorAll("a").forEach(function (enlace) {

            enlace.addEventListener("click", function () {
                menu.classList.remove("activo");
                botonMenu.setAttribute("aria-expanded", "false");
            });

        });

    }

    // ========================================
    // 2. VENTANAS FLOTANTES
    // ========================================

    const botonesAbrir = document.querySelectorAll("[data-modal-open]");
    const botonesCerrar = document.querySelectorAll("[data-modal-close]");

    botonesAbrir.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const identificador = boton.getAttribute("data-modal-open");
            const ventana = document.getElementById(identificador);

            if (ventana) {
                ventana.classList.add("activo");
                ventana.setAttribute("aria-hidden", "false");
            }

        });

    });

    botonesCerrar.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const ventana = boton.closest(".ventana-flotante");

            if (ventana) {
                ventana.classList.remove("activo");
                ventana.setAttribute("aria-hidden", "true");
            }

        });

    });

    // ========================================
    // 3. CERRAR VENTANAS CON ESCAPE
    // ========================================

    document.addEventListener("keydown", function (evento) {

        if (evento.key === "Escape") {

            document.querySelectorAll(".ventana-flotante.activo")
                .forEach(function (ventana) {

                    ventana.classList.remove("activo");
                    ventana.setAttribute("aria-hidden", "true");

                });

        }

    });

    // ========================================
    // 4. MENSAJE DE BIENVENIDA
    // ========================================

    const botonBienvenida = document.querySelector("[data-bienvenida]");

    if (botonBienvenida) {

        botonBienvenida.addEventListener("click", function () {

            AURA.mostrarMensaje(
                "¡Bienvenido a AURA SPA & RELAX! Gracias por visitarnos."
            );

        });

    }

    console.log("AURA SPA: navegacion cargada correctamente.");

});


/* =====================================
   AURA SPA & RELAX
   ARCHIVO: principal.js
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    // =================================
    // MENU RESPONSIVE
    // =================================

    const botonMenu = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-menu]");

    if (botonMenu && menu) {

        botonMenu.addEventListener("click", function() {

            const abierto = menu.classList.toggle("activo");

            botonMenu.setAttribute("aria-expanded", abierto);

        });

        // Cerrar el menu al seleccionar una opcion
        const enlaces = menu.querySelectorAll("a");

        enlaces.forEach(function(enlace) {

            enlace.addEventListener("click", function() {

                menu.classList.remove("activo");

                botonMenu.setAttribute("aria-expanded", "false");

            });

        });

    }

    // =================================
    // VENTANA FLOTANTE
    // =================================

    const botonesAbrir = document.querySelectorAll("[data-modal-open]");
    const botonesCerrar = document.querySelectorAll("[data-modal-close]");

    // Abrir ventana
    botonesAbrir.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const idVentana = boton.getAttribute("data-modal-open");
            const ventana = document.getElementById(idVentana);

            if (ventana) {

                ventana.classList.add("activo");
                ventana.setAttribute("aria-hidden", "false");

            }

        });

    });

    // Cerrar ventana
    botonesCerrar.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const ventana = boton.closest(".ventana-flotante");

            if (ventana) {

                ventana.classList.remove("activo");
                ventana.setAttribute("aria-hidden", "true");

            }

        });

    });

    // Cerrar ventana al presionar ESC
    document.addEventListener("keydown", function(evento) {

        if (evento.key === "Escape") {

            const ventanasAbiertas = document.querySelectorAll(".ventana-flotante.activo");

            ventanasAbiertas.forEach(function(ventana) {

                ventana.classList.remove("activo");
                ventana.setAttribute("aria-hidden", "true");

            });

        }

    });

});

