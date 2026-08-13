"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/models/product.model";

export type SortOrder = "none" | "asc" | "desc";

export function useProductFilters(products: Product[]) {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [sortOrder, setSortOrder] = useState<SortOrder>("none");
  const categories = useMemo(() => ["Todas", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const filteredProducts = useMemo(() => {
    const result = selectedCategory === "Todas" ? [...products] : products.filter((product) => product.category === selectedCategory);
    if (sortOrder === "asc") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") result.sort((a, b) => b.price - a.price);
    return result;
  }, [products, selectedCategory, sortOrder]);
  return { filteredProducts, categories, selectedCategory, setSelectedCategory, sortOrder, setSortOrder };
}
