"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/services/product.service";
import { mapProductDTOsToProducts } from "@/mappers/product.mapper";
import type { Product } from "@/models/product.model";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    getProducts().then((dtos) => { if (active) setProducts(mapProductDTOsToProducts(dtos)); }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { products, loading, error };
}
