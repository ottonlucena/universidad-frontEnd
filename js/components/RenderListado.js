import { CardEmpresa } from "./CardEmpresa.js";

export function RenderListado(empresas, container) {
  container.innerHTML = "";

  empresas.forEach((empresa) => {
    const card = CardEmpresa(empresa);
    container.appendChild(card);
  });
}
