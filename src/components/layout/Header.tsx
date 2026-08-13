"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { itemCount } = useCart();
  return <header className="site-header"><div className="header-inner"><Link href="/" className="brand"><span className="brand-mark">B</span><span>Byte<span className="brand-accent">Market</span></span></Link><nav><Link href="/" className="nav-link">Inicio</Link><Link href="/cart" className="cart-link" aria-label={`Carrito con ${itemCount} productos`}><span className="cart-icon">🛒</span> Carrito <span className="cart-count">{itemCount}</span></Link></nav></div></header>;
}
