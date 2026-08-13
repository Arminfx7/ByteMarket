import Link from "next/link";

export function EmptyCart() { return <div className="empty-cart"><div className="empty-icon">🛒</div><h2>Tu carrito está vacío</h2><p>Agrega productos al carrito y aquí podrás revisar tu compra.</p><Link href="/" className="checkout-button">Explorar productos <span>→</span></Link></div>; }
