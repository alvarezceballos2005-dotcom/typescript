type CategoriaProducto = "alimentos" | "tecnología" | "papelería";

interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: CategoriaProducto;
}

function bajoStock(p: Producto): boolean {
  if (p.categoria === "alimentos") return p.cantidad < 20;
  if (p.categoria === "tecnología") return p.cantidad < 5;
  return p.cantidad < 50;
}