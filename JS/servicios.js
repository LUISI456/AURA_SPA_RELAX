
"use strict";

// ==========================================
// AURA SPA & RELAX
// CLASE SERVICIO
// ==========================================

class Servicio {
    constructor(
        id,
        nombre,
        categoria,
        precio,
        duracion,
        descripcion,
        descuento = 0
    ) {
        this.id = Number(id);
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = Number(precio);
        this.duracion = Number(duracion);
        this.descripcion = descripcion;
        this.descuento = Number(descuento);
    }

    calcularPrecioFinal() {
        return this.precio - (this.precio * this.descuento / 100);
    }

    mostrarInformacion() {
        return `${this.nombre} - S/ ${this.calcularPrecioFinal().toFixed(2)}`;
    }
}

// ==========================================
// CLASE GESTOR DE SERVICIOS
// ==========================================

class GestorServicios {

    constructor() {
        this.servicios = [];
        this.cargarDatos();
    }

    // INSERTAR
    insertar(servicio) {
        this.servicios.push(servicio);
        this.guardarDatos();
    }

    // BUSCAR
    buscar(id) {
        return this.servicios.find(
            servicio => servicio.id === Number(id)
        );
    }

    buscarPorNombre(nombre) {
        return this.servicios.filter(
            servicio => servicio.nombre
                .toLowerCase()
                .includes(nombre.toLowerCase())
        );
    }

    // EDITAR
    editar(id, nuevosDatos) {
        const posicion = this.servicios.findIndex(
            servicio => servicio.id === Number(id)
        );

        if (posicion === -1) {
            return false;
        }

        const anterior = this.servicios[posicion];

        this.servicios[posicion] = new Servicio(
            id,
            nuevosDatos.nombre,
            nuevosDatos.categoria,
            nuevosDatos.precio,
            nuevosDatos.duracion,
            nuevosDatos.descripcion,
            nuevosDatos.descuento ?? anterior.descuento
        );

        this.guardarDatos();
        return true;
    }

    // ELIMINAR
    eliminar(id) {
        const cantidadAnterior = this.servicios.length;

        this.servicios = this.servicios.filter(
            servicio => servicio.id !== Number(id)
        );

        if (this.servicios.length < cantidadAnterior) {
            this.guardarDatos();
            return true;
        }

        return false;
    }

    // MOSTRAR TODOS
    mostrarTodos() {
        return this.servicios;
    }

    // FILTRAR POR CATEGORÍA
    filtrarCategoria(categoria) {
        return this.servicios.filter(
            servicio => servicio.categoria === categoria
        );
    }

    // ORDENAMIENTO BURBUJA
    ordenarBurbuja(criterio = "original") {

        const lista = [...this.servicios];

        for (let i = 0; i < lista.length - 1; i++) {

            for (let j = 0; j < lista.length - i - 1; j++) {

                let intercambiar = false;

                if (
                    criterio === "menor" &&
                    lista[j].calcularPrecioFinal() >
                    lista[j + 1].calcularPrecioFinal()
                ) {
                    intercambiar = true;
                }

                if (
                    criterio === "mayor" &&
                    lista[j].calcularPrecioFinal() <
                    lista[j + 1].calcularPrecioFinal()
                ) {
                    intercambiar = true;
                }

                if (
                    criterio === "nombre" &&
                    lista[j].nombre.localeCompare(lista[j + 1].nombre) > 0
                ) {
                    intercambiar = true;
                }

                if (intercambiar) {
                    const temporal = lista[j];
                    lista[j] = lista[j + 1];
                    lista[j + 1] = temporal;
                }
            }
        }

        return lista;
    }

    ordenarPorPrecio(orden = "menor") {
        return this.ordenarBurbuja(orden);
    }

    ordenarPorNombre() {
        return this.ordenarBurbuja("nombre");
    }

    // OBTENER CATEGORÍAS
    obtenerCategorias() {
        return [...new Set(
            this.servicios.map(servicio => servicio.categoria)
        )];
    }

    // ARREGLO BIDIMENSIONAL
    generarMatriz() {

        const matriz = [
            ["Categoría", "Experiencia", "Precio", "Duración"]
        ];

        this.servicios.forEach(servicio => {

            matriz.push([
                servicio.categoria,
                servicio.nombre,
                `S/ ${servicio.calcularPrecioFinal().toFixed(2)}`,
                `${servicio.duracion} min`
            ]);

        });

        return matriz;
    }

    // PROMEDIO
    calcularPromedio() {

        if (this.servicios.length === 0) {
            return 0;
        }

        const suma = this.servicios.reduce(
            (total, servicio) =>
                total + servicio.calcularPrecioFinal(),
            0
        );

        return suma / this.servicios.length;
    }

    // GUARDAR
    guardarDatos() {

        localStorage.setItem(
            "auraServiciosCatalogo",
            JSON.stringify(this.servicios)
        );
    }

    // RECUPERAR
    cargarDatos() {

        const datos = localStorage.getItem("auraServiciosCatalogo");

        if (datos) {

            try {

                const registros = JSON.parse(datos);

                if (Array.isArray(registros)) {

                    this.servicios = registros.map(
                        item => new Servicio(
                            item.id,
                            item.nombre,
                            item.categoria,
                            item.precio,
                            item.duracion,
                            item.descripcion,
                            item.descuento ?? 0
                        )
                    );

                    return;
                }

            } catch (error) {
                console.error("Error al recuperar el catálogo:", error);
            }
        }

        // CATÁLOGO INICIAL

        this.servicios = [

            // SERVICIOS
            new Servicio(
                1, "Masaje relajante", "Servicio",
                80, 60, "Sesión de relajación corporal."
            ),

            new Servicio(
                2, "Limpieza facial", "Servicio",
                65, 50, "Limpieza y cuidado facial."
            ),

            new Servicio(
                3, "Aromaterapia", "Servicio",
                50, 45, "Experiencia con aromas relajantes."
            ),

            new Servicio(
                4, "Manicura", "Servicio",
                35, 40, "Cuidado y belleza de las manos."
            ),

            new Servicio(
                5, "Pedicura", "Servicio",
                40, 45, "Cuidado y belleza de los pies."
            ),

            // PAQUETES
            new Servicio(
                6, "Relax Total", "Paquete",
                90, 60, "Paquete de relajación y bienestar."
            ),

            new Servicio(
                7, "Día de Bienestar", "Paquete",
                120, 90, "Experiencia completa de bienestar."
            ),

            new Servicio(
                8, "Belleza Completa", "Paquete",
                100, 90, "Tratamiento de belleza integral."
            ),

            new Servicio(
                9, "Experiencia Premium", "Paquete",
                150, 120, "Experiencia premium de spa."
            ),

            // PROMOCIONES
            new Servicio(
                10, "Pausa relajante", "Promoción",
                90, 60, "Promoción especial de relajación.", 15
            ),

            new Servicio(
                11, "Renueva tu piel", "Promoción",
                120, 90, "Promoción de cuidado facial.", 20
            ),

            new Servicio(
                12, "Manos cuidadas", "Promoción",
                55, 50, "Promoción especial de manicura.", 10
            ),

            new Servicio(
                13, "Momento aromático", "Promoción",
                80, 60, "Promoción de aromaterapia.", 12
            )
        ];

        this.guardarDatos();
    }
}

// ==========================================
// INICIALIZAR GESTOR
// ==========================================

const gestor = new GestorServicios();

window.gestorServicios = gestor;
window.Servicio = Servicio;

// ==========================================
// ADMINISTRACIÓN DE SERVICIOS
// Solo se ejecuta si existe el formulario
// administrativo en la página.
// ==========================================

const formulario = document.getElementById("formServicio");
const tabla = document.getElementById("tablaServicios");

if (formulario && tabla) {

    const busqueda = document.getElementById("buscarServicio");
    const ordenamiento = document.getElementById("ordenarServicios");

    const campoId = document.getElementById("servicioId");
    const campoNombre = document.getElementById("nombreServicio");
    const campoCategoria = document.getElementById("categoriaServicio");
    const campoPrecio = document.getElementById("precioServicio");
    const campoDuracion = document.getElementById("duracionServicio");
    const campoDescripcion = document.getElementById("descripcionServicio");

    // MOSTRAR SERVICIOS
    function mostrarServicios(lista = gestor.mostrarTodos()) {

        tabla.innerHTML = "";

        const mensajeVacio = document.getElementById("mensajeVacio");

        if (mensajeVacio) {
            mensajeVacio.hidden = lista.length !== 0;
        }

        lista.forEach(servicio => {

            const fila = document.createElement("tr");

            const datos = [
                servicio.nombre,
                servicio.categoria,
                `S/ ${servicio.calcularPrecioFinal().toFixed(2)}`,
                `${servicio.duracion} min`
            ];

            datos.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const acciones = document.createElement("td");

            const botonEditar = document.createElement("button");
            botonEditar.type = "button";
            botonEditar.textContent = "Editar";

            botonEditar.addEventListener("click", () => {
                editarServicio(servicio.id);
            });

            const botonEliminar = document.createElement("button");
            botonEliminar.type = "button";
            botonEliminar.textContent = "Eliminar";

            botonEliminar.addEventListener("click", () => {
                eliminarServicio(servicio.id);
            });

            acciones.append(botonEditar, botonEliminar);
            fila.appendChild(acciones);
            tabla.appendChild(fila);

        });

        actualizarEstadisticas();
        mostrarMatriz();
    }

    // REGISTRAR Y EDITAR
    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nombre = campoNombre.value.trim();
        const categoria = campoCategoria.value;
        const precio = Number(campoPrecio.value);
        const duracion = Number(campoDuracion.value);
        const descripcion = campoDescripcion.value.trim();

        if (
            !nombre ||
            !categoria ||
            !descripcion ||
            !Number.isFinite(precio) ||
            precio <= 0 ||
            !Number.isInteger(duracion) ||
            duracion <= 0
        ) {
            alert("Completa correctamente todos los campos.");
            return;
        }

        const datos = {
            nombre,
            categoria,
            precio,
            duracion,
            descripcion
        };

        if (campoId.value !== "") {

            const resultado = gestor.editar(
                Number(campoId.value),
                datos
            );

            if (resultado) {
                alert("Experiencia actualizada correctamente.");
            }

        } else {

            const nuevoId = gestor.servicios.length > 0
                ? Math.max(...gestor.servicios.map(s => s.id)) + 1
                : 1;

            gestor.insertar(
                new Servicio(
                    nuevoId,
                    nombre,
                    categoria,
                    precio,
                    duracion,
                    descripcion
                )
            );

            alert("Experiencia registrada correctamente.");
        }

        limpiarFormulario();
        mostrarServicios();
    });

    // EDITAR
    function editarServicio(id) {

        const servicio = gestor.buscar(id);

        if (!servicio) return;

        campoId.value = servicio.id;
        campoNombre.value = servicio.nombre;
        campoCategoria.value = servicio.categoria;
        campoPrecio.value = servicio.precio;
        campoDuracion.value = servicio.duracion;
        campoDescripcion.value = servicio.descripcion;

        const titulo = document.getElementById("tituloFormulario");
        const boton = document.getElementById("btnGuardar");

        if (titulo) titulo.textContent = "Editar experiencia";
        if (boton) boton.textContent = "Guardar cambios";

        formulario.scrollIntoView({ behavior: "smooth" });
    }

    // ELIMINAR
    function eliminarServicio(id) {

        if (!confirm("¿Estás seguro de eliminar esta experiencia?")) {
            return;
        }

        if (gestor.eliminar(id)) {
            alert("Experiencia eliminada correctamente.");
            mostrarServicios();
        }
    }

    // LIMPIAR
    function limpiarFormulario() {

        formulario.reset();

        if (campoId) campoId.value = "";

        const titulo = document.getElementById("tituloFormulario");
        const boton = document.getElementById("btnGuardar");

        if (titulo) titulo.textContent = "Registrar nueva experiencia";
        if (boton) boton.textContent = "Registrar experiencia";
    }

    const botonCancelar = document.getElementById("btnCancelar");

    if (botonCancelar) {
        botonCancelar.addEventListener("click", limpiarFormulario);
    }

    // BUSCAR
    if (busqueda) {
        busqueda.addEventListener("input", function() {
            mostrarServicios(gestor.buscarPorNombre(this.value));
        });
    }

    // ORDENAR
    if (ordenamiento) {
        ordenamiento.addEventListener("change", function() {
            mostrarServicios(gestor.ordenarBurbuja(this.value));
        });
    }

    // ESTADÍSTICAS
    function actualizarEstadisticas() {

        const total = document.getElementById("totalServicios");
        const promedio = document.getElementById("precioPromedio");
        const categorias = document.getElementById("totalCategorias");

        if (total) total.textContent = gestor.servicios.length;

        if (promedio) {
            promedio.textContent =
                "S/ " + gestor.calcularPromedio().toFixed(2);
        }

        if (categorias) {
            categorias.textContent = gestor.obtenerCategorias().length;
        }
    }

    // MATRIZ
    function mostrarMatriz() {

        const contenedor = document.getElementById("resumenMatriz");

        if (!contenedor) return;

        const matriz = gestor.generarMatriz();

        const tablaMatriz = document.createElement("table");
        tablaMatriz.className = "gestion-tabla";

        matriz.forEach((fila, indice) => {

            const tr = document.createElement("tr");

            fila.forEach(valor => {

                const celda = document.createElement(
                    indice === 0 ? "th" : "td"
                );

                celda.textContent = valor;
                tr.appendChild(celda);
            });

            tablaMatriz.appendChild(tr);
        });

        contenedor.replaceChildren(tablaMatriz);
    }

    // INICIAR ADMINISTRACIÓN
    mostrarServicios();
}

console.log("AURA SPA: catálogo de experiencias cargado correctamente.");
