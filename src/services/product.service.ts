import type { ProductDTO } from "@/dtos/product.dto";

export async function getProducts(): Promise<ProductDTO[]> {
  const response = await fetch("/api/products");
  if (!response.ok) throw new Error("Error al obtener los productos");
  return response.json() as Promise<ProductDTO[]>;
}
