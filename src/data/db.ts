export interface ProductRecord {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
}

export const products: ProductRecord[] = [
  { id: 1, name: "NVIDIA RTX 4060", description: "8GB GDDR6 · DLSS 3 · ray tracing", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85", price: 2999.99, category: "Componentes" },
  { id: 2, name: "AMD Radeon RX 7600", description: "8GB GDDR6 · 1080p gaming · AMD FidelityFX", image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=85", price: 2499.99, category: "Componentes" },
  { id: 3, name: "AMD Ryzen 5 7600", description: "6 núcleos · 12 hilos · hasta 5.1 GHz", image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=900&q=85", price: 1899.99, category: "Componentes" },
  { id: 4, name: "Intel Core i5-14600K", description: "14 núcleos · 20 hilos · socket LGA1700", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", price: 2399.99, category: "Componentes" },
  { id: 5, name: "Corsair Vengeance RGB", description: "32GB (2x16) DDR5 · 6000MHz · CL36", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=85", price: 1199.99, category: "Componentes" },
  { id: 6, name: "Kingston NV3 1TB", description: "SSD NVMe PCIe 4.0 · lectura 6000 MB/s", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=85", price: 699.99, category: "Almacenamiento" },
  { id: 7, name: "Samsung Odyssey G5", description: "32 pulgadas · QHD · 165Hz · 1ms", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85", price: 3299.99, category: "Monitores" },
  { id: 8, name: "LG UltraGear 24GN60R", description: "24 pulgadas · Full HD · 144Hz · IPS", image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=900&q=85", price: 1799.99, category: "Monitores" },
  { id: 9, name: "Logitech G502 HERO", description: "Mouse gaming · 25K DPI · 11 botones", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85", price: 599.99, category: "Periféricos" },
  { id: 10, name: "Redragon K552 Kumara", description: "Teclado mecánico · switches red · RGB", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", price: 449.99, category: "Periféricos" },
  { id: 11, name: "HyperX Cloud III", description: "Audífonos gaming · DTS · micrófono incluido", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", price: 899.99, category: "Periféricos" },
  { id: 12, name: "Cooler Master MWE 650", description: "650W · 80 Plus Bronze · modular", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85", price: 799.99, category: "Componentes" },
  { id: 13, name: "WD Black SN850X 2TB", description: "SSD NVMe · PCIe 4.0 · hasta 7300 MB/s", image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85", price: 1499.99, category: "Almacenamiento" },
  { id: 14, name: "Elgato Wave:3", description: "Micrófono USB · condensador · clipguard", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=85", price: 1299.99, category: "Periféricos" }
];
