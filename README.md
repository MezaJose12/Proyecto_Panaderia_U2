# Panadería El Sabor del Valle — app del cliente

Misma organización que el ejemplo `heladeria`: todos los componentes en `src/components/`,
los datos y el armado en `App.jsx`, imágenes en `public/images/`.

## Estilos

- `src/index.css`: variables globales en `:root` (colores, estados del pedido, tipografía, espacios,
  radios, alturas, sombras) y estilos base (reset, fuente, foco).
- Cada componente tiene su CSS Module al lado: `Header.jsx` + `Header.module.css`, `SearchBar.jsx` + `SearchBar.module.css`…
  Se importa con `import styles from "./Header.module.css"` y se usa `className={styles.header}`.
- Los módulos solo usan variables: `color: var(--color-primary)`, `padding: var(--space-4)`, `border-radius: var(--radius-lg)`.
  Para cambiar el color de marca en toda la app, cambias `--color-primary` en `index.css`.
- `App.module.css` arma el marco tipo teléfono: header y barra inferior fijos, solo el contenido hace scroll.
- Fuentes: Roboto y Pacifico desde Google Fonts (en `index.html`).

```
npm install
npm run dev
```

## Cómo se arma (App → contenedores → hijos)

16 componentes. Solo las listas usan la pareja contenedor + hijo (como `<Menu><MenuItem /></Menu>`);
el resto dibuja sus partes adentro.

```
App
├── LoginForm ── Button                         (sin sesión)
├── Header ── Icon                              (con la fila "← título" si hay onBack)
├── <main> una pantalla a la vez:
│   ├── Mis pedidos:      banner + Button, OrderList ×2 ── OrderItem ── OrderStatus, Button
│   ├── Más vendido:      ProductList ── ProductItem ── Button
│   ├── Nuevo pedido:     Catalog ── Icon  (si hay búsqueda: ProductList ── ProductItem)
│   ├── Productos:        ProductList ── ProductItem
│   ├── Carrito:          Cart ── Button  (hijos: ProductItem inCart)
│   ├── Forma de pago:    PaymentForm ── Button
│   ├── Enviado/Detalle:  OrderDetail ── OrderStatus, Icon, Button
│   ├── Notificaciones:   NotificationList ── Button
│   └── Mensajes:         Chat ── Icon
├── barra "Ver pedido"                          (en App)
├── BottomNav ── Icon
└── aviso (toast)                               (en App)
```

Archivos: `src/components/` (16 `.jsx` + 16 `.module.css`), `src/App.jsx` + `App.module.css`,
`src/formatPrice.js` (el formatPrice de la heladería en un solo lugar), `src/index.css` (variables).

## Dónde está cada cosa

- `App.jsx`: datos (`categories`, `productItems`, `initialOrders`…), estado (`useState`), acciones
  (`changeQuantity`, `confirmOrder`, `cancelOrder`, `reorder`…) y qué pantalla se muestra.
- `components/`: solo muestran lo que reciben por props y avisan con `onAlgo`.
  Estado propio solo en `LoginForm` y `Chat` (el texto que se está escribiendo).
