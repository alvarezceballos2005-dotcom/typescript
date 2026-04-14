type Unidad = "cm" | "m" | "km";

function convertir(valor: number, de: Unidad, a: Unidad): number {
  const enMetros: any = {
    cm: valor / 100,
    m: valor,
    km: valor * 1000
  };

  const metros = enMetros[de];

  if (a === "cm") return metros * 100;
  if (a === "km") return metros / 1000;

  return metros;
}