document.addEventListener("DOMContentLoaded", function() {

    // ARRAY CON LAS PROMOCIONES
    const promociones = [
        {
            id: "relajante",
            nombre: "Pausa relajante",
            servicio: "Masaje relajante",
            descripcion: "Disfruta de una experiencia de masaje relajante en un ambiente tranquilo.",
            precio: 90,
            descuento: 15
        },
        {
            id: "facial",
            nombre: "Renueva tu piel",
            servicio: "Cuidado facial",
            descripcion: "Una alternativa de cuidado facial para disfrutar de una sesión de bienestar.",
            precio: 120,
            descuento: 20
        },
        {
            id: "manicura",
            nombre: "Manos cuidadas",
            servicio: "Manicura",
            descripcion: "Dedica un momento al cuidado y presentación de tus manos.",
            precio: 55,
            descuento: 10
        },
        {
            id: "aromaterapia",
            nombre: "Momento aromático",
            servicio: "Aromaterapia",
            descripcion: "Disfruta de una experiencia con aromas seleccionados para crear un ambiente agradable.",
            precio: 80,
            descuento: 12
        }
    ];


    // ELEMENTOS HTML
    const botones = document.querySelectorAll("[data-promo]");

    const nombrePromo = document.getElementById("nombrePromo");
    const descripcionPromo = document.getElementById("descripcionPromo");
    const servicioPromo = document.getElementById("servicioPromo");
    const precioOriginal = document.getElementById("precioOriginal");
    const porcentajePromo = document.getElementById("porcentajePromo");
    const precioFinal = document.getElementById("precioFinal");
    const ahorroPromo = document.getElementById("ahorroPromo");
    const mensajePromo = document.getElementById("mensajePromo");


    // FORMATEAR PRECIOS EN SOLES
    function formatoSoles(cantidad) {
        return new Intl.NumberFormat("es-PE", {
            style: "currency",
            currency: "PEN"
        }).format(cantidad);
    }


    // CALCULAR EL DESCUENTO
    function calcularPrecio(precio, porcentaje) {

        if (window.AURA &&
            typeof window.AURA.calcularDescuento === "function") {

            return window.AURA.calcularDescuento(precio, porcentaje);

        } else {

            let descuento = precio * porcentaje / 100;
            return precio - descuento;
        }
    }


    // MOSTRAR UNA PROMOCION
    function mostrarPromocion(tipo) {

        const seleccionada = promociones.find(function(promo) {
            return promo.id === tipo;
        });

        if (!seleccionada) {
            return;
        }

        let nuevoPrecio = calcularPrecio(
            seleccionada.precio,
            seleccionada.descuento
        );

        let ahorro = seleccionada.precio - nuevoPrecio;


        // ACTUALIZAR INFORMACION
        nombrePromo.textContent = seleccionada.nombre;

        descripcionPromo.textContent = seleccionada.descripcion;

        servicioPromo.textContent = seleccionada.servicio;

        precioOriginal.textContent = formatoSoles(
            seleccionada.precio
        );

        porcentajePromo.textContent =
            seleccionada.descuento + "%";

        precioFinal.textContent = formatoSoles(nuevoPrecio);

        ahorroPromo.textContent =
            "Ahorras " + formatoSoles(ahorro);


        // MARCAR EL BOTON SELECCIONADO
        botones.forEach(function(boton) {

            boton.classList.remove("activo");
            boton.setAttribute("aria-pressed", "false");

        });

        const botonActivo = document.querySelector(
            '[data-promo="' + tipo + '"]'
        );

        if (botonActivo) {

            botonActivo.classList.add("activo");
            botonActivo.setAttribute("aria-pressed", "true");

        }


        // MENSAJES SEGUN LA PROMOCION
        switch (tipo) {

            case "relajante":
                mensajePromo.textContent =
                    "Has seleccionado la promoción de masaje relajante.";
                break;

            case "facial":
                mensajePromo.textContent =
                    "Has seleccionado la promoción de cuidado facial.";
                break;

            case "manicura":
                mensajePromo.textContent =
                    "Has seleccionado la promoción de manicura.";
                break;

            case "aromaterapia":
                mensajePromo.textContent =
                    "Has seleccionado la promoción de aromaterapia.";
                break;

            default:
                mensajePromo.textContent =
                    "No se encontró la promoción seleccionada.";
        }

    }


    // EVENTOS DE LOS BOTONES
    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const tipo = boton.getAttribute("data-promo");

            mostrarPromocion(tipo);

            document.getElementById("detallePromocion").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // RECORRER LAS PROMOCIONES
    for (let i = 0; i < promociones.length; i++) {

        console.log(
            "Promoción disponible: " + promociones[i].nombre
        );

    }


    // MOSTRAR LA PRIMERA PROMOCION AL ABRIR LA PAGINA
    mostrarPromocion("relajante");

});