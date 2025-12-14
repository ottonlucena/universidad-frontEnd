import { fetchGestores } from "./api.js";
import { RenderListado } from "./components/RenderListado.js";

/**
 * Maneja errores de carga y los muestra al usuario
 * Centraliza el manejo de errores en un solo lugar
 */
function mostrarError(container, error) {
  container.innerHTML = "";

  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.setAttribute("role", "alert");
  errorDiv.setAttribute("aria-live", "polite");

  const errorIcon = document.createElement("i");
  errorIcon.className = "fas fa-exclamation-triangle";
  errorIcon.setAttribute("aria-hidden", "true");

  const errorText = document.createElement("p");
  errorText.textContent = `Error al cargar los gestores: ${error.message}`;

  errorDiv.append(errorIcon, errorText);
  container.appendChild(errorDiv);
}

/**
 * Muestra indicador de carga mientras se obtienen datos
 */
function mostrarCargando(container) {
  container.innerHTML = "";

  const loader = document.createElement("div");
  loader.className = "loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Cargando gestores");

  const spinner = document.createElement("i");
  spinner.className = "fas fa-spinner fa-spin";
  spinner.setAttribute("aria-hidden", "true");

  const texto = document.createElement("p");
  texto.textContent = "Cargando gestores...";

  loader.append(spinner, texto);
  container.appendChild(loader);
}

/**
 * Muestra mensaje cuando no hay datos disponibles
 */
function mostrarSinDatos(container) {
  container.innerHTML = "";

  const mensaje = document.createElement("div");
  mensaje.className = "no-data";
  mensaje.setAttribute("role", "status");

  const icon = document.createElement("i");
  icon.className = "fas fa-inbox";
  icon.setAttribute("aria-hidden", "true");

  const texto = document.createElement("p");
  texto.textContent = "No hay gestores disponibles en este momento";

  mensaje.append(icon, texto);
  container.appendChild(mensaje);
}

/**
 * Inicializa la aplicación con manejo completo de errores
 */
async function inicializarApp() {
  // Obtener contenedor con validación
  const container = document.getElementById("listado");

  // Validación del contenedor SIN if/else
  const contenedorValido = container ?? document.body;

  try {
    // PASO 1: Mostrar estado de carga
    mostrarCargando(contenedorValido);

    // PASO 2: Intentar obtener datos del servidor
    const gestores = await fetchGestores();

    // PASO 3: Validar que los datos sean correctos SIN if/else
    const esArray = Array.isArray(gestores);
    const tieneElementos = gestores?.length > 0;
    const datosValidos = esArray && tieneElementos;

    // PASO 4: Renderizar o mostrar mensaje según corresponda
    // Usando operadores lógicos en lugar de if/else
    datosValidos && RenderListado(gestores, contenedorValido);
    datosValidos || mostrarSinDatos(contenedorValido);
  } catch (error) {
    // MANEJO DE ERRORES CENTRALIZADO
    console.error("Error en inicialización:", error);
    mostrarError(contenedorValido, error);
  }
}

// Iniciar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", inicializarApp);
