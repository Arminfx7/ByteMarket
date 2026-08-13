"use client";

import Image from "next/image";
import type { Product } from "@/models/product.model";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/currency";

export function ProductCard({ product }: { product: Product }) {
  const { addProduct } = useCart();
  return <article className="product-card"><div className="product-image"><Image src={product.imageUrl} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" /></div><div className="product-body"><span className="category-pill">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="product-footer"><strong>{formatCurrency(product.price)}</strong><button className="add-button" onClick={() => addProduct(product)}>Agregar <span>+</span></button></div></div></article>;
}
