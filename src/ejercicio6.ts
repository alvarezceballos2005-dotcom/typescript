type Categoria = "tareas" | "quices" | "examen";

interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: Categoria;
  nota: number;
}

function promedioPorCategoria(calificaciones: Calificacion[], id: number) {
  const filtradas = calificaciones.filter(c => c.estudianteId === id);

  const resultado: any = {};

  filtradas.forEach(c => {
    if (!resultado[c.categoria]) {
      resultado[c.categoria] = { suma: 0, cantidad: 0 };
    }

    resultado[c.categoria].suma += c.nota;
    resultado[c.categoria].cantidad++;
  });

  for (let cat in resultado) {
    resultado[cat] = resultado[cat].suma / resultado[cat].cantidad;
  }

  return resultado;
}