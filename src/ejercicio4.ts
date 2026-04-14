type TipoCampo = "texto" | "numero" | "email";

interface CampoFormulario {
  nombre: string;
  tipo: TipoCampo;
  valor: string | number;
}

function validarCampos(campos: CampoFormulario[]): string[] {
  const errores: string[] = [];

  campos.forEach(campo => {
    if (campo.tipo === "numero" && typeof campo.valor !== "number") {
      errores.push(campo.nombre);
    }

    if (campo.tipo === "texto" && typeof campo.valor !== "string") {
      errores.push(campo.nombre);
    }

    if (campo.tipo === "email" && typeof campo.valor === "string") {
      if (!campo.valor.includes("@")) {
        errores.push(campo.nombre);
      }
    }
  });

  return errores;
}