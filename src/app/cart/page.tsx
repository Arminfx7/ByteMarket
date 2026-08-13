"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";

export default function CartPage() { const { items } = useCart(); return <main className="cart-page"><div className="breadcrumb"><Link href="/">Inicio</Link><span>/</span> Carrito</div><div className="cart-title"><div><span className="eyebrow">RESUMEN DE COMPRA</span><h1>Tu carrito</h1></div><span className="cart-items-count">{items.length} {items.length === 1 ? "producto" : "productos"}</span></div>{items.length === 0 ? <EmptyCart /> : <div className="cart-layout"><section className="cart-list">{items.map((item) => <CartItem key={item.product.id} item={item} />)}</section><CartSummary /></div>}</main>; }
