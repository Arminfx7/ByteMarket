"use client";

import { useProducts } from "@/hooks/useProducts";
import { useProductFilters } from "@/hooks/useProductFilters";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export function ProductCatalog() {
  const { products, loading, error } = useProducts();
  const filters = useProductFilters(products);
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="notice error-notice">No fue posible cargar los productos. Intenta de nuevo.</div>;
  return <section className="catalog-section" id="catalogo"><div className="section-heading"><div><span className="eyebrow">SELECCIÓN BYTE</span><h2>Explora el catálogo</h2><p>{filters.filteredProducts.length} productos listos para tu próximo setup.</p></div><ProductFilters {...filters} /></div>{filters.filteredProducts.length ? <ProductGrid products={filters.filteredProducts} /> : <div className="notice">No encontramos productos con los filtros seleccionados.</div>}</section>;
}
