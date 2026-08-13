"use client";

import Image from "next/image";
import type { CartItem as CartItemModel } from "@/models/cart-item.model";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/currency";

export function CartItem({ item }: { item: CartItemModel }) { const { increaseQuantity, decreaseQuantity, removeProduct } = useCart(); return <article className="cart-item"><div className="cart-item-image"><Image src={item.product.imageUrl} alt={item.product.name} fill sizes="80px" /></div><div className="cart-item-info"><span className="category-pill">{item.product.category}</span><h3>{item.product.name}</h3><span>{formatCurrency(item.product.price)} c/u</span></div><div className="quantity-controls"><button onClick={() => decreaseQuantity(item.product.id)} aria-label={`Disminuir ${item.product.name}`}>−</button><strong>{item.quantity}</strong><button onClick={() => increaseQuantity(item.product.id)} aria-label={`Aumentar ${item.product.name}`}>+</button></div><strong className="item-subtotal">{formatCurrency(item.product.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeProduct(item.product.id)} aria-label={`Eliminar ${item.product.name}`}>×</button></article>; }
