/**
 * Componente BadgeTipo
 * Renderiza un badge con icono y nombre del tipo de empresa
 * @param {Object} tipoEmpresa - Objeto con datos del tipo de empresa
 * @returns {HTMLElement} - Elemento span con el badge
 */
export function BadgeTipo(tipoEmpresa) {
  // Validación de datos con valores por defecto
  const nombre = tipoEmpresa?.nombre ?? "Sin clasificar";
  const iconoFA = tipoEmpresa?.icono?.FontAwesome ?? "fa-question-circle";
  const colorBg = tipoEmpresa?.color?.css ?? "#e5e7eb";

  // Crear contenedor del badge
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.style.backgroundColor = colorBg;
  badge.setAttribute("aria-label", `Tipo de empresa: ${nombre}`);

  // Crear icono de FontAwesome
  const icon = document.createElement("i");
  icon.className = `fas ${iconoFA}`;
  icon.setAttribute("aria-hidden", "true");

  // Crear texto del tipo
  const textoTipo = document.createElement("span");
  textoTipo.className = "badge-text";
  textoTipo.textContent = nombre;

  // Ensamblar badge
  badge.appendChild(icon);
  badge.appendChild(textoTipo);

  return badge;
}
