
"use strict";

// ============================================
// AURA SPA & RELAX
// ARCHIVO: formularios.js
// RESERVAS, PRECIOS Y FORMULARIO DE CONTACTO
// Requiere servicios.js cargado anteriormente.
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    const gestor = window.gestorServicios;

    if (!gestor) {
        console.error(
            "AURA SPA: no se encontró el catálogo. Revisa el orden de los scripts."
        );
        return;
    }

    // ============================================
    // 1. ELEMENTOS DEL CATÁLOGO
    // ============================================

    const categoria = document.getElementById("categoriaServicio");
    const selectorServicio = document.getElementById("servicio");
    const ordenar = document.getElementById("ordenarCatalogo");
    const resumen = document.getElementById("resumenPrecio");

    let catalogoActual = [];

    // ============================================
    // 2. MOSTRAR RESUMEN DE PRECIO
    // ============================================

    function mostrarResumen(servicio) {

        if (!resumen) return;

        resumen.replaceChildren();

        const titulo = document.createElement("h3");
        titulo.textContent = "Resumen de tu experiencia";
        resumen.appendChild(titulo);

        if (!servicio) {

            const mensaje = document.createElement("p");

            mensaje.textContent =
                "Selecciona una experiencia para consultar su precio.";

            resumen.appendChild(mensaje);

            return;
        }

        const datos = [
            ["Experiencia", servicio.nombre],
            ["Categoría", servicio.categoria],
            ["Precio base", "S/ " + Number(servicio.precio).toFixed(2)],
            ["Descuento", servicio.descuento + "%"],
            [
                "Duración",
                servicio.duracion > 0
                    ? servicio.duracion + " minutos"
                    : "Por confirmar"
            ],
            ["Descripción", servicio.descripcion]
        ];

        datos.forEach(function (dato) {

            const parrafo = document.createElement("p");

            const etiqueta = document.createElement("strong");

            etiqueta.textContent = dato[0] + ": ";

            parrafo.appendChild(etiqueta);

            parrafo.appendChild(
                document.createTextNode(dato[1])
            );

            resumen.appendChild(parrafo);

        });

        const total = document.createElement("h3");

        total.className = "precio-final";

        total.textContent =
            "Total por reserva: S/ " +
            servicio.calcularPrecioFinal().toFixed(2);

        resumen.appendChild(total);
    }

    // ============================================
    // 3. MOSTRAR CATÁLOGO
    // ============================================

    function mostrarCatalogo() {

        if (!categoria || !selectorServicio) return;

        const tipo = categoria.value;

        selectorServicio.replaceChildren();

        if (!tipo) {

            selectorServicio.disabled = true;

            const opcion = document.createElement("option");

            opcion.value = "";

            opcion.textContent =
                "Primero selecciona una categoría";

            selectorServicio.appendChild(opcion);

            catalogoActual = [];

            mostrarResumen(null);

            return;
        }

        selectorServicio.disabled = false;

        catalogoActual = gestor.filtrarCategoria(tipo);

        const criterio = ordenar
            ? ordenar.value
            : "original";

        if (criterio !== "original") {

            catalogoActual = gestor
                .ordenarBurbuja(criterio)
                .filter(function (item) {
                    return item.categoria === tipo;
                });

        }

        const primeraOpcion = document.createElement("option");

        primeraOpcion.value = "";

        primeraOpcion.textContent =
            "Selecciona una experiencia";

        selectorServicio.appendChild(primeraOpcion);

        catalogoActual.forEach(function (item) {

            const opcion = document.createElement("option");

            opcion.value = String(item.id);

            opcion.textContent =
                item.nombre +
                " - S/ " +
                item.calcularPrecioFinal().toFixed(2);

            selectorServicio.appendChild(opcion);

        });

        mostrarResumen(null);
    }

    // EVENTO DE CATEGORÍA
    if (categoria) {
        categoria.addEventListener("change", mostrarCatalogo);
    }

    // EVENTO DE ORDENAMIENTO
    if (ordenar) {
        ordenar.addEventListener("change", mostrarCatalogo);
    }

    // EVENTO DE SELECCIÓN
    if (selectorServicio) {

        selectorServicio.addEventListener("change", function () {

            const seleccionado = gestor.buscar(this.value);

            mostrarResumen(seleccionado || null);

        });

    }

    // ============================================
    // 4. CONTROL DE FORMULARIOS DESPLEGABLES
    // ============================================

    const panelReserva = document.getElementById("reserva");

    const panelContacto = document.getElementById("contacto");

    if (panelReserva && panelContacto) {

        panelReserva.addEventListener("toggle", function () {

            if (panelReserva.open) {
                panelContacto.open = false;
            }

        });

        panelContacto.addEventListener("toggle", function () {

            if (panelContacto.open) {
                panelReserva.open = false;
            }

        });

    }

    // ============================================
    // 5. FECHA MÍNIMA DE RESERVA
    // ============================================

    const campoFecha = document.getElementById("fecha");

    if (campoFecha) {

        const hoy = new Date();

        const anio = hoy.getFullYear();

        const mes = String(
            hoy.getMonth() + 1
        ).padStart(2, "0");

        const dia = String(
            hoy.getDate()
        ).padStart(2, "0");

        campoFecha.min = anio + "-" + mes + "-" + dia;

    }

    // ============================================
    // 6. FORMULARIO DE RESERVAS
    // ============================================

    const formularioReserva =
        document.getElementById("formularioReserva");

    if (formularioReserva) {

        formularioReserva.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre =
                document.getElementById("nombre").value.trim();

            const celular =
                document.getElementById("celular").value.trim();

            const correo =
                document.getElementById("correo").value.trim();

            const fecha =
                document.getElementById("fecha").value;

            const hora =
                document.getElementById("hora").value;

            const personas =
                document.getElementById("personas").value;

            const comentarios =
                document.getElementById("comentarios").value.trim();

            const servicio = gestor.buscar(
                selectorServicio ? selectorServicio.value : ""
            );

            // VALIDAR NOMBRE
            if (nombre.length < 3) {

                alert("Ingresa un nombre válido.");

                return;
            }

            // VALIDAR CELULAR
            if (!/^[0-9]{9}$/.test(celular)) {

                alert(
                    "El celular debe contener exactamente 9 dígitos."
                );

                return;
            }

            // VALIDAR CORREO
            if (
                correo &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)
            ) {

                alert("Ingresa un correo electrónico válido.");

                return;
            }

            // VALIDAR SERVICIO
            if (!servicio) {

                alert(
                    "Selecciona una categoría y una experiencia válida."
                );

                return;
            }

            // VALIDAR FECHA
            if (
                !fecha ||
                (campoFecha && fecha < campoFecha.min)
            ) {

                alert("Selecciona una fecha válida.");

                return;
            }

            // VALIDAR HORA Y PERSONAS
            if (!hora || !personas) {

                alert(
                    "Completa la hora y el número de personas."
                );

                return;
            }

            // CREAR OBJETO DE RESERVA
            const nuevaReserva = {

                codigo: "AURA-" + Date.now(),

                nombre: nombre,

                celular: celular,

                correo: correo,

                servicio: servicio.nombre,

                categoria: servicio.categoria,

                precioBase: servicio.precio,

                descuento: servicio.descuento,

                precioFinal: servicio.calcularPrecioFinal(),

                fecha: fecha,

                hora: hora,

                personas: personas,

                comentarios: comentarios,

                estado: "Pendiente de confirmación"

            };

            // CONFIRMAR REGISTRO
            const confirmar = confirm(

                "¿Deseas registrar esta solicitud de cita por S/ " +

                nuevaReserva.precioFinal.toFixed(2) +

                "?\nEl precio mostrado corresponde a una reserva."

            );

            if (!confirmar) return;

            // RECUPERAR RESERVAS
            let reservas = [];

            try {

                reservas =
                    JSON.parse(
                        localStorage.getItem("reservasAura")
                    ) || [];

                if (!Array.isArray(reservas)) {
                    reservas = [];
                }

            } catch (error) {

                alert(
                    "No se pudieron recuperar las reservas anteriores."
                );

                return;
            }

            // AGREGAR NUEVA RESERVA
            reservas.push(nuevaReserva);

            // GUARDAR RESERVAS
            try {

                localStorage.setItem(
                    "reservasAura",
                    JSON.stringify(reservas)
                );

            } catch (error) {

                alert(
                    "No se pudo guardar la solicitud en este navegador."
                );

                return;
            }

            // MOSTRAR RESULTADO
            const resultado =
                document.getElementById("resultadoReserva");

            const panel =
                document.getElementById("solicitud");

            if (resultado) {

                resultado.textContent =

                    "Código de registro: " +
                    nuevaReserva.codigo + "\n" +

                    "Nombre: " +
                    nombre + "\n" +

                    "Celular: " +
                    celular + "\n" +

                    "Correo: " +
                    (correo || "No proporcionado") + "\n" +

                    "Categoría: " +
                    servicio.categoria + "\n" +

                    "Experiencia: " +
                    servicio.nombre + "\n" +

                    "Precio base: S/ " +
                    servicio.precio.toFixed(2) + "\n" +

                    "Descuento: " +
                    servicio.descuento + "%\n" +

                    "Total por reserva: S/ " +
                    servicio.calcularPrecioFinal().toFixed(2) + "\n" +

                    "Fecha: " +
                    fecha + "\n" +

                    "Hora: " +
                    hora + "\n" +

                    "Personas: " +
                    personas + "\n" +

                    "Comentarios: " +
                    (comentarios || "Ninguno") + "\n" +

                    "Estado: " +
                    nuevaReserva.estado;

            }

            if (panel) {

                panel.hidden = false;

                panel.scrollIntoView({
                    behavior: "smooth"
                });

            }

            alert(
                "¡Tu solicitud de cita ha sido registrada!"
            );

            // LIMPIAR FORMULARIO
            formularioReserva.reset();

            if (categoria) {
                categoria.value = "";
            }

            if (ordenar) {
                ordenar.value = "original";
            }

            mostrarCatalogo();

        });

    }

    // ============================================
    // 7. FORMULARIO DE CONTACTO
    // ============================================

    const formularioContacto =
        document.getElementById("formularioContacto");

    if (formularioContacto) {

        formularioContacto.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre =
                document.getElementById("contactoNombre").value.trim();

            const correo =
                document.getElementById("contactoCorreo").value.trim();

            const asunto =
                document.getElementById("asunto").value;

            const mensaje =
                document.getElementById("mensaje").value.trim();

            // VALIDAR CAMPOS
            if (!nombre || !correo || !asunto || !mensaje) {

                alert("Completa todos los campos.");

                return;
            }

            // VALIDAR CORREO
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {

                alert("Ingresa un correo electrónico válido.");

                return;
            }

            // CLASIFICAR CONSULTA
            let tipoConsulta = "Consulta general";

            switch (asunto) {

                case "Consulta sobre servicios":

                    tipoConsulta =
                        "Información de nuestros servicios";

                    break;

                case "Información sobre precios":

                    tipoConsulta =
                        "Consulta de precios";

                    break;

                case "Consulta sobre promociones":

                    tipoConsulta =
                        "Consulta de promociones";

                    break;

                case "Información sobre paquetes":

                    tipoConsulta =
                        "Consulta de paquetes";

                    break;

                default:

                    tipoConsulta =
                        "Consulta general";

            }

            // PREPARAR CORREO
            if (
                confirm(
                    "¿Deseas abrir tu correo para enviar este mensaje?"
                )
            ) {

                const destinatario =
                    "auraspayrelax@gmail.com";

                const asuntoCorreo =
                    encodeURIComponent(tipoConsulta);

                const cuerpoCorreo =
                    encodeURIComponent(

                        "Nombre: " + nombre + "\n" +

                        "Correo del cliente: " + correo + "\n\n" +

                        "Mensaje:\n" + mensaje

                    );

                const enlaceCorreo =
                    "mailto:" + destinatario +
                    "?subject=" + asuntoCorreo +
                    "&body=" + cuerpoCorreo;

                const resultadoContacto =
                    document.getElementById("resultadoContacto");

                if (resultadoContacto) {

                    resultadoContacto.textContent =
                        "Tu mensaje está preparado. Revisa tu aplicación de correo y pulsa Enviar para completar el envío.";

                }

                window.location.href = enlaceCorreo;

            }

        });

    }

    console.log(
        "AURA SPA: formularios, catálogo y reservas cargados correctamente."
    );

});