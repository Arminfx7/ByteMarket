"use client";

import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/currency";

export function CartSummary() { const { total, clearCart } = useCart(); return <aside className="cart-summary"><div><span>Subtotal</span><strong>{formatCurrency(total)}</strong></div><div><span>Envío</span><span className="free-shipping">Gratis</span></div><div className="summary-total"><span>Total a pagar</span><strong>{formatCurrency(total)}</strong></div><button className="checkout-button">Continuar compra <span>→</span></button><button className="clear-button" onClick={clearCart}>Vaciar carrito</button></aside>; }
