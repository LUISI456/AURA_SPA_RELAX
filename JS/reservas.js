
// ============================================
// AURA SPA & RELAX
// ARCHIVO: reservas.js
// SISTEMA DE RESERVAS Y CALCULOS
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 1. CONSTANTES Y VARIABLES
    // ========================================

    const IGV = 0.18;

    let precioTotal = 0;

    // Arreglo unidimensional
    const servicios = [
        "Masaje relajante",
        "Limpieza facial",
        "Aromaterapia",
        "Manicura",
        "Pedicura"
    ];

    // Arreglo bidimensional
    // Nombre, precio y duracion
    const catalogo = [
        ["Masaje relajante", 80, 60],
        ["Limpieza facial", 65, 45],
        ["Aromaterapia", 50, 30],
        ["Manicura", 35, 40],
        ["Pedicura", 40, 45]
    ];

    // ========================================
    // 2. MOSTRAR SERVICIOS EN CONSOLA
    // ========================================

    console.log("Servicios disponibles:");

    for (let i = 0; i < servicios.length; i++) {

        console.log((i + 1) + ". " + servicios[i]);

    }

    // ========================================
    // 3. FUNCION PARA BUSCAR UN SERVICIO
    // ========================================

    function buscarServicio(nombre) {

        let encontrado = null;

        catalogo.forEach(function (servicio) {

            if (servicio[0] === nombre) {

                encontrado = servicio;

            }

        });

        return encontrado;

    }

    // ========================================
    // 4. CALCULAR PRECIO
    // ========================================

    function calcularPrecio(nombreServicio, cantidad) {

        const servicio = buscarServicio(nombreServicio);

        if (servicio === null) {

            return 0;

        } else {

            return servicio[1] * cantidad;

        }

    }

    // ========================================
    // 5. APLICAR DESCUENTO
    // ========================================

    function aplicarDescuento(total) {

        let descuento = 0;

        if (total >= 150) {

            descuento = total * 0.10;

        } else if (total >= 100) {

            descuento = total * 0.05;

        } else {

            descuento = 0;

        }

        return total - descuento;

    }

    // ========================================
    // 6. EJEMPLO DE ESTRUCTURA WHILE
    // ========================================

    let contador = 1;

    while (contador <= 3) {

        console.log("Verificando reserva: " + contador);

        contador++;

    }

    // ========================================
    // 7. CONECTAR CON EL FORMULARIO
    // ========================================

    const formulario = document.querySelector("[data-reserva-form]");

    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre = formulario.querySelector(
                "[name='nombre']"
            ).value.trim();

            const servicioSeleccionado = formulario.querySelector(
                "[name='servicio']"
            ).value;

            const cantidad = Number(
                formulario.querySelector("[name='cantidad']").value
            );

            if (nombre === "" || servicioSeleccionado === "") {

                alert("Complete los datos de su reserva.");

                return;

            }

            if (!Number.isInteger(cantidad) || cantidad < 1) {

                alert("Ingrese una cantidad valida.");

                return;

            }

            precioTotal = calcularPrecio(
                servicioSeleccionado,
                cantidad
            );

            if (precioTotal === 0) {

                alert("Seleccione un servicio disponible.");

                return;

            }

            const totalFinal = aplicarDescuento(precioTotal);

            const resultado = formulario.querySelector(
                "[data-resultado-reserva]"
            );

            if (resultado) {

                resultado.textContent =
                    "Cliente: " + nombre +
                    " | Total: " + AURA.formatearPrecio(totalFinal);

            }

            alert(
                "Reserva calculada correctamente. Total: " +
                AURA.formatearPrecio(totalFinal)
            );

        });

    }

    console.log("AURA SPA: reservas cargadas correctamente.");

});
