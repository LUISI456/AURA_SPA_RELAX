
document.addEventListener("DOMContentLoaded", function() {

    // ARRAY CON LOS SERVICIOS
    const servicios = [
        {
            id: "clasica",
            nombre: "Manicura clásica",
            tipo: "Manicura",
            descripcion: "Limpieza, limado y cuidado básico de las uñas para mantener una apariencia ordenada.",
            duracion: "30 minutos",
            precio: 35
        },
        {
            id: "diseno",
            nombre: "Diseño de uñas",
            tipo: "Manicura",
            descripcion: "Aplicación de color y decoración con diseños personalizados para tus uñas.",
            duracion: "50 minutos",
            precio: 50
        },
        {
            id: "cuidado",
            nombre: "Cuidado de uñas",
            tipo: "Manicura",
            descripcion: "Atención básica de uñas y cutículas, limado y preparación de las manos.",
            duracion: "40 minutos",
            precio: 40
        },
        {
            id: "pedicura",
            nombre: "Pedicura Spa",
            tipo: "Pedicura",
            descripcion: "Limpieza, cuidado de uñas, hidratación y una experiencia agradable para tus pies.",
            duracion: "60 minutos",
            precio: 60
        }
    ];

    // ELEMENTOS HTML
    const botones = document.querySelectorAll("[data-servicio]");

    const nombreServicio = document.getElementById("nombreServicio");
    const descripcionServicio = document.getElementById("descripcionServicio");
    const tipoServicio = document.getElementById("tipoServicio");
    const duracionServicio = document.getElementById("duracionServicio");
    const precioServicio = document.getElementById("precioServicio");
    const mensajeServicio = document.getElementById("mensajeServicio");

    // ELEMENTOS DEL CARRUSEL
    const carrusel = document.getElementById("carruselServicios");
    const botonAnterior = document.querySelector("[data-carrusel-anterior]");
    const botonSiguiente = document.querySelector("[data-carrusel-siguiente]");

    // FORMATO DE PRECIO
    function formatoSoles(cantidad) {
        return new Intl.NumberFormat("es-PE", {
            style: "currency",
            currency: "PEN"
        }).format(cantidad);
    }

    // MOSTRAR SERVICIO SELECCIONADO
    function mostrarServicio(id) {

        const seleccionado = servicios.find(function(servicio) {
            return servicio.id === id;
        });

        if (!seleccionado) {
            return;
        }

        nombreServicio.textContent = seleccionado.nombre;
        descripcionServicio.textContent = seleccionado.descripcion;
        tipoServicio.textContent = seleccionado.tipo;
        duracionServicio.textContent = seleccionado.duracion;
        precioServicio.textContent = formatoSoles(seleccionado.precio);

        mensajeServicio.textContent =
            "Has seleccionado el servicio: " + seleccionado.nombre + ".";

        // CAMBIAR ESTADO DE LOS BOTONES
        botones.forEach(function(boton) {
            boton.classList.remove("seleccionado");
            boton.setAttribute("aria-pressed", "false");
        });

        const botonActivo = document.querySelector(
            '[data-servicio="' + id + '"]'
        );

        if (botonActivo) {
            botonActivo.classList.add("seleccionado");
            botonActivo.setAttribute("aria-pressed", "true");
        }

        // DECISIONES CON SWITCH
        switch (id) {
            case "clasica":
                console.log("Servicio clásico seleccionado.");
                break;

            case "diseno":
                console.log("Servicio de diseño seleccionado.");
                break;

            case "cuidado":
                console.log("Servicio de cuidado seleccionado.");
                break;

            case "pedicura":
                console.log("Servicio de pedicura seleccionado.");
                break;

            default:
                console.log("Servicio no encontrado.");
        }
    }

    // EVENTOS DE LOS BOTONES CONOCER MAS
    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const id = boton.getAttribute("data-servicio");

            mostrarServicio(id);

            document.getElementById("detalleServicio").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    });

    // FLECHA PARA AVANZAR
    if (carrusel && botonSiguiente) {

        botonSiguiente.addEventListener("click", function() {

            const tarjeta = carrusel.querySelector(".manicura-tarjeta");

            if (tarjeta) {
                const espacio = tarjeta.offsetWidth + 22;

                carrusel.scrollBy({
                    left: espacio,
                    behavior: "smooth"
                });
            }

        });

    }

    // FLECHA PARA RETROCEDER
    if (carrusel && botonAnterior) {

        botonAnterior.addEventListener("click", function() {

            const tarjeta = carrusel.querySelector(".manicura-tarjeta");

            if (tarjeta) {
                const espacio = tarjeta.offsetWidth + 22;

                carrusel.scrollBy({
                    left: -espacio,
                    behavior: "smooth"
                });
            }

        });

    }

    // RECORRIDO DEL ARRAY
    for (let i = 0; i < servicios.length; i++) {

        console.log(
            "Servicio disponible: " + servicios[i].nombre +
            " - " + formatoSoles(servicios[i].precio)
        );

    }

    // SERVICIO INICIAL
    mostrarServicio("clasica");

});
