import { BadgeTipo } from "./BadgeTipo.js";

/**
 * Componente CardEmpresa
 * Construye una tarjeta completa para mostrar información de una empresa gestora
 * @param {Object} empresa - Objeto con datos de la empresa
 * @returns {HTMLElement} - Elemento article con la estructura de la tarjeta
 */
export function CardEmpresa(empresa) {
  // Validación de datos sin if/else usando optional chaining y valores por defecto
  const nombreEmpresa = empresa?.nombre ?? "Sin nombre";
  const estadoActivo = empresa?.activo ?? false;
  const tipoEmpresa = empresa?.empresa_tipo ?? {};

  // Creación del article semántico
  const article = document.createElement("article");
  article.className = "card";
  article.setAttribute("role", "article");
  article.setAttribute("aria-label", `Empresa ${nombreEmpresa}`);

  // Header con título
  const header = document.createElement("header");
  const titulo = document.createElement("h3");
  titulo.textContent = nombreEmpresa;
  titulo.className = "card-title";
  header.appendChild(titulo);

  // Badge de tipo (componente reutilizable)
  const badge = BadgeTipo(tipoEmpresa);

  // Footer con estado - sin if/else usando objetos de configuración
  const estadoConfig = {
    true: { texto: "Activo", clase: "estado activo" },
    false: { texto: "Inactivo", clase: "estado inactivo" },
  };

  const footer = document.createElement("footer");
  const config = estadoConfig[estadoActivo];
  footer.textContent = config.texto;
  footer.className = config.clase;
  footer.setAttribute("aria-label", `Estado: ${config.texto}`);

  // Ensamblaje del componente
  article.append(header, badge, footer);

  return article;
}
