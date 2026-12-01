
document.addEventListener("DOMContentLoaded", function() {

    // ARREGLO CON LA INFORMACION DE LOS PAQUETES
    const paquetes = [
        {
            nombre: "Relax Total",
            descripcion: "Una experiencia dedicada al descanso y la relajación.",
            duracion: "60 minutos",
            precio: "S/ 90",
            servicios: [
                "Masaje relajante",
                "Sesión de aromaterapia",
                "Ambiente de relajación"
            ]
        },
        {
            nombre: "Día de Bienestar",
            descripcion: "Una experiencia especial para el cuidado facial y corporal.",
            duracion: "90 minutos",
            precio: "S/ 120",
            servicios: [
                "Limpieza facial",
                "Mascarilla facial",
                "Tratamiento corporal"
            ]
        },
        {
            nombre: "Belleza Completa",
            descripcion: "Un paquete dedicado al cuidado y belleza de manos y pies.",
            duracion: "90 minutos",
            precio: "S/ 100",
            servicios: [
                "Manicura clásica",
                "Pedicura spa",
                "Hidratación de manos y pies"
            ]
        },
        {
            nombre: "Experiencia Premium",
            descripcion: "Una experiencia integral que combina diferentes servicios de spa.",
            duracion: "120 minutos",
            precio: "S/ 150",
            servicios: [
                "Masaje relajante",
                "Tratamiento facial",
                "Aromaterapia",
                "Hidratación corporal"
            ]
        }
    ];

    // ELEMENTOS DEL HTML
    const botones = document.querySelectorAll("[data-paquete]");
    const titulo = document.getElementById("detalleTitulo");
    const descripcion = document.getElementById("detalleDescripcion");
    const servicios = document.getElementById("detalleServicios");
    const duracion = document.getElementById("detalleDuracion");
    const precio = document.getElementById("detallePrecio");
    const detalle = document.getElementById("detallePaquete");

    // FUNCION PARA MOSTRAR LOS SERVICIOS
    function mostrarPaquete(indice) {

        const paquete = paquetes[indice];

        titulo.textContent = paquete.nombre;
        descripcion.textContent = paquete.descripcion;

        servicios.innerHTML = "";

        const subtitulo = document.createElement("h3");
        subtitulo.textContent = "Servicios incluidos";
        servicios.appendChild(subtitulo);

        const lista = document.createElement("ul");

        paquete.servicios.forEach(function(servicio) {
            const elemento = document.createElement("li");
            elemento.textContent = servicio;
            lista.appendChild(elemento);
        });

        servicios.appendChild(lista);

        duracion.textContent = "Duración: " + paquete.duracion;
        precio.textContent = "Precio: " + paquete.precio;

        detalle.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // EVENTOS DE LOS CUATRO BOTONES
    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const tipo = boton.getAttribute("data-paquete");
            let indice = -1;

            // ESTRUCTURA SWITCH
            switch(tipo) {
                case "relax":
                    indice = 0;
                    break;

                case "bienestar":
                    indice = 1;
                    break;

                case "belleza":
                    indice = 2;
                    break;

                case "premium":
                    indice = 3;
                    break;

                default:
                    indice = -1;
            }

            if(indice !== -1) {
                mostrarPaquete(indice);
            } else {
                alert("No se encontró el paquete seleccionado.");
            }

        });

    });

});
