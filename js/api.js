import {
  mockGetGestores,
  mockPostGestor,
  mockPutGestor,
  mockPatchGestor,
} from "./api.mocks.js";

const USE_MOCK = true;

export async function fetchGestores() {
  if (USE_MOCK) {
    return mockGetGestores();
  }

  const response = await fetch("api/v1/gestores/");
  if (!response.ok) throw new Error("Error en el servidor");
  return response.json();
}

export function crearGestor(data) {
  return mockPostGestor(data);
}

export function actualizarGestor(id, data) {
  return mockPutGestor(id, data);
}

export function cambiarEstadoGestor(id) {
  return mockPatchGestor(id);
}
