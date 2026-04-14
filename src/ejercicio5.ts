type Cambio = "nombre" | "correo" | "contraseña";

interface Historial {
  tipo: Cambio;
}

function resumenCambios(cambios: Historial[]) {
  return cambios.reduce(
    (acc, c) => {
      acc[c.tipo]++;
      return acc;
    },
    { nombre: 0, correo: 0, contraseña: 0 }
  );
}