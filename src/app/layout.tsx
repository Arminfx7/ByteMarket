import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = { title: "ByteMarket · Hardware que impulsa tus ideas", description: "Componentes y periféricos para tu próximo setup." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body><CartProvider><Header />{children}<Footer /></CartProvider></body></html>; }
