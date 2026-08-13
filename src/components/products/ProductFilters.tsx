"use client";

import type { SortOrder } from "@/hooks/useProductFilters";

interface ProductFiltersProps { categories: string[]; selectedCategory: string; setSelectedCategory: (value: string) => void; sortOrder: SortOrder; setSortOrder: (value: SortOrder) => void; }

export function ProductFilters({ categories, selectedCategory, setSelectedCategory, sortOrder, setSortOrder }: ProductFiltersProps) { return <div className="filters"><label>Categoría<select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Ordenar por<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}><option value="none">Precio: sin ordenar</option><option value="asc">Precio: menor a mayor</option><option value="desc">Precio: mayor a menor</option></select></label></div>; }
