import type { ProductDTO } from "@/dtos/product.dto";
import type { Product } from "@/models/product.model";

function isProductDTO(value: unknown): value is ProductDTO {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "number" && typeof candidate.name === "string" && typeof candidate.description === "string" && typeof candidate.image === "string" && typeof candidate.price === "number" && typeof candidate.category === "string";
}

export function mapProductDTOToProduct(dto: ProductDTO): Product {
  if (!isProductDTO(dto)) throw new Error("Formato de producto inválido");
  return { id: dto.id, name: dto.name.trim(), description: dto.description.trim(), imageUrl: dto.image, price: dto.price, category: dto.category.trim() };
}

export function mapProductDTOsToProducts(dtos: ProductDTO[]): Product[] {
  return dtos.map(mapProductDTOToProduct);
}
