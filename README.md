# ByteMarket

Tienda frontend de hardware y periféricos construida con Next.js, React y TypeScript.

## Instalación

```bash
npm install
npm run dev
```

Para validar producción:

```bash
npm run build
```

## Arquitectura

El catálogo sigue el flujo `API → Service → DTO → Mapper → Model → Hook → Component`.

- **API**: `src/app/api/products/route.ts` lee el catálogo simulado de `src/data/db.ts`.
- **Service**: realiza exclusivamente la petición HTTP y devuelve DTOs.
- **DTO**: describe la estructura externa de la API.
- **Mapper**: valida y transforma DTOs en modelos internos.
- **Model**: tipos seguros usados por la UI y el carrito.
- **Hook**: maneja carga, error, filtros y ordenamiento.
- **Componentes**: presentan modelos y disparan acciones de usuario.

El carrito utiliza `CartContext` + `useCart`, trabaja solo con `Product` y `CartItem`, suma cantidades por `product.id`, recalcula el total y persiste el estado en `localStorage` únicamente después de la hidratación.

## Funcionalidades

Catálogo responsive, filtros por categoría, ordenamiento por precio, agregar al carrito sin duplicados, incremento/decremento, eliminación automática al llegar a cero, eliminación manual, total dinámico, persistencia local y estados de carga/error/sin resultados.
