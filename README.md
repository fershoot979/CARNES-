# Carnes M&M - Sitio web profesional

Versión separada en 3 páginas principales:

1. `index.html` - Inicio / home del supermercado.
2. `productos.html` - Catálogo, filtros laterales, carrito y checkout dinámico.
3. `admin.html` - Panel administrador para agregar mercancía.

## Cómo probarlo

1. Descomprime el ZIP.
2. Abre la carpeta en VS Code.
3. Ejecuta `index.html` con Live Server.
4. Entra a `productos.html` para probar catálogo, carrito y pagos.
5. Entra a `admin.html` para probar el panel de mercancía.

## Acceso admin de prueba

Clave demo:

```txt
MMADMIN2026
```

Importante: esta clave solo protege de forma visual en el navegador porque el sitio es estático. Para producción real se debe usar backend con login seguro, roles, base de datos y validaciones del lado servidor.

## Checkout mejorado

El flujo de pago ahora permite elegir primero:

- Efectivo
- Tarjeta crédito/débito
- Transferencia
- PayPal

Después de elegir, aparecen campos específicos para cada opción.

## Datos guardados localmente

El carrito, productos agregados y pedidos se guardan con `localStorage` en el navegador. Para un negocio real se recomienda conectar:

- Node.js o PHP como backend.
- PostgreSQL o MySQL para productos, usuarios, pedidos e inventario.
- Pasarela de pago real: Mercado Pago, Stripe, PayPal Checkout o banco.

## Logo oficial
Se agregó el logo proporcionado por el cliente en `assets/logo-carnes-mm.png` y se utiliza en la barra de navegación, favicon y manifest.
