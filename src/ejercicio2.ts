type TipoTransaccion = "ingreso" | "egreso";

interface Transaccion {
  monto: number;
  tipo: TipoTransaccion;
  categoria: string;
}

function agruparTransacciones(transacciones: Transaccion[]) {
  return transacciones.reduce(
    (acc, t) => {
      acc[t.tipo] += t.monto;
      return acc;
    },
    { ingreso: 0, egreso: 0 }
  );
}