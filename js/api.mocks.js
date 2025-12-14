// Simulación del backend ProREP (Mock API)
// Uso de let
let gestores = [
  {
    id: 1,
    nombre: "Reciclajes Santiago Ltda.",
    empresa_tipo: {
      id: 1,
      nombre: "Reciclador de Base",
      codigo: "R",
      icono: { FontAwesome: "fa-recycle" },
      color: { Tailwind: "bg-green-100", css: "rgb(220 252 231)" },
    },
    activo: true,
  },
  {
    id: 2,
    nombre: "Gestor Ambiental Norte",
    empresa_tipo: {
      id: 2,
      nombre: "Valorizador",
      codigo: "V",
      icono: { FontAwesome: "fa-industry" },
      color: { Tailwind: "bg-blue-100", css: "#eff6ff" },
    },
    activo: true,
  },
  {
    id: 3,
    nombre: "Transportes Verdes SPA",
    empresa_tipo: {
      id: 4,
      nombre: "Transportista",
      codigo: "T",
      icono: { FontAwesome: "fa-truck" },
      color: { Tailwind: "bg-yellow-100", css: "rgb(254 249 195)" },
    },
    activo: false,
  },
];

export function mockGetGestores() {
  return Promise.resolve([...gestores]);
}

export function mockPostGestor(data) {
  gestores.push({
    ...data,
    id: Date.now(),
    activo: true,
  });
  return Promise.resolve();
}

export function mockPutGestor(id, data) {
  gestores = gestores.map((g) => (g.id === id ? { ...g, ...data } : g));
  return Promise.resolve();
}

export function mockPatchGestor(id) {
  gestores = gestores.map((g) =>
    g.id === id ? { ...g, activo: !g.activo } : g
  );
  return Promise.resolve();
}

//Uso de const
export const MOCK_EMPRESA_TIPO = [
  {
    id: 1,
    nombre: "Reciclador de Base",
    codigo: "R",
    icono: { FontAwesome: "fa-recycle" },
    color: { Tailwind: "bg-green-100", css: "rgb(220 252 231)" },
    activo: true,
  },
  {
    id: 2,
    nombre: "Valorizador",
    codigo: "V",
    icono: { FontAwesome: "fa-industry" },
    color: { Tailwind: "bg-blue-100", css: "#eff6ff" },
    activo: true,
  },
];
