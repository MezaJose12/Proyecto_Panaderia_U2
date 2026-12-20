import { useEffect, useState } from "react";
import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import Button from "./components/Button";
import Catalog from "./components/Catalog";
import ProductList from "./components/ProductList";
import ProductItem from "./components/ProductItem";
import Cart from "./components/Cart";
import PaymentForm from "./components/PaymentForm";
import OrderList from "./components/OrderList";
import OrderItem from "./components/OrderItem";
import OrderDetail from "./components/OrderDetail";
import NotificationList from "./components/NotificationList";
import Chat from "./components/Chat";
import BottomNav from "./components/BottomNav";
import formatPrice from "./formatPrice";
import styles from "./App.module.css";

/* ---------------- Datos ---------------- */

const categories = [
  { id: "pan", name: "Pan", imagePath: "./images/cat-pan.png" },
  { id: "snacks", name: "Snacks", imagePath: "./images/cat-snacks.png" },
  { id: "bebidas", name: "Bebidas", imagePath: "./images/cat-bebidas.png" },
  { id: "extras", name: "Extras", imagePath: "./images/cat-extras.png" },
];

const productItems = [
  { id: 1, product: { id: 1, name: "Pan enrollado", imagePath: "./images/pan-enrollado.png" }, categoryId: "pan", price: 0.15, stock: 20 },
  { id: 2, product: { id: 2, name: "Pan de agua", imagePath: "./images/pan-de-agua.png" }, categoryId: "pan", price: 0.15, stock: 16 },
  { id: 3, product: { id: 3, name: "Cachos con queso", imagePath: "./images/cachos.png" }, categoryId: "pan", price: 0.15, stock: 14 },
  { id: 4, product: { id: 4, name: "Cachos sin queso", imagePath: "./images/cachos.png" }, categoryId: "pan", price: 0.15, stock: 18 },
  { id: 5, product: { id: 5, name: "Bizcocho", imagePath: "./images/bizcocho.png" }, categoryId: "pan", price: 0.2, stock: 20 },
  { id: 6, product: { id: 6, name: "Reventados", imagePath: "./images/reventados.png" }, categoryId: "pan", price: 0.15, stock: 14 },
  { id: 7, product: { id: 7, name: "Rosa", imagePath: "./images/rosa.png" }, categoryId: "pan", price: 0.15, stock: 10 },
  { id: 8, product: { id: 8, name: "Cheetos", imagePath: "./images/cheetos.png" }, categoryId: "snacks", price: 0.5, stock: 15 },
  { id: 9, product: { id: 9, name: "Kchitos", imagePath: "./images/kchitos.png" }, categoryId: "snacks", price: 0.4, stock: 10 },
  { id: 10, product: { id: 10, name: "Ruffles", imagePath: "./images/ruffles.png" }, categoryId: "snacks", price: 0.6, stock: 12 },
  { id: 11, product: { id: 11, name: "Tostitos", imagePath: "./images/tostitos.png" }, categoryId: "snacks", price: 0.6, stock: 12 },
  { id: 12, product: { id: 12, name: "CocaCola personal", imagePath: "./images/cocacola.png" }, categoryId: "bebidas", price: 0.6, stock: 25 },
  { id: 13, product: { id: 13, name: "Sprite 2l", imagePath: "./images/sprite.png" }, categoryId: "bebidas", price: 1.75, stock: 14 },
  { id: 14, product: { id: 14, name: "Fanta personal", imagePath: "./images/fanta.png" }, categoryId: "bebidas", price: 0.6, stock: 15 },
  { id: 15, product: { id: 15, name: "FioraVanti", imagePath: "./images/fioravanti.png" }, categoryId: "bebidas", price: 0.6, stock: 14 },
  { id: 16, product: { id: 16, name: "Agua 500ml", imagePath: "./images/agua.png" }, categoryId: "bebidas", price: 0.5, stock: 10 },
  { id: 17, product: { id: 17, name: "Leche Vita", imagePath: "./images/leche-vita.png" }, categoryId: "extras", price: 0.5, stock: 14 },
  { id: 18, product: { id: 18, name: "Leche Vita Semidescremada", imagePath: "./images/leche-semidescremada.png" }, categoryId: "extras", price: 0.95, stock: 11 },
  { id: 19, product: { id: 19, name: "ReyLeche", imagePath: "./images/reyleche.png" }, categoryId: "extras", price: 0.9, stock: 17 },
  { id: 20, product: { id: 20, name: "Yogurt Toni", imagePath: "./images/yogurt-toni.png" }, categoryId: "extras", price: 0.8, stock: 14 },
  { id: 21, product: { id: 21, name: "Yogurt Regeneris", imagePath: "./images/yogurt-regeneris.png" }, categoryId: "extras", price: 0.85, stock: 12 },
  { id: 22, product: { id: 22, name: "Huevos", imagePath: "./images/huevos.png" }, categoryId: "extras", price: 0.15, stock: 50 },
];

const paymentOptions = [
  { id: "efectivo", name: "Efectivo", description: "Pagas al retirar en la panadería." },
  { id: "transferencia", name: "Transferencia (Pichincha)", description: "La panadería confirma tu pago; no tienes que esperar." },
];

const bankAccount = {
  bank: "Banco Pichincha",
  type: "Cuenta de ahorros",
  number: "[NÚMERO DE CUENTA]",
  holder: "Panadería El Sabor del Valle",
};

const initialOrders = [
  {
    id: 1021, date: "10/11/2026", time: "07:45", status: "retirado", paymentId: "transferencia", paymentConfirmed: true,
    items: [{ productItemId: 1, quantity: 6 }, { productItemId: 3, quantity: 2 }, { productItemId: 6, quantity: 3 }, { productItemId: 17, quantity: 2 }],
  },
  {
    id: 1018, date: "03/11/2026", time: "08:10", status: "retirado", paymentId: "efectivo", paymentConfirmed: true,
    items: [{ productItemId: 2, quantity: 10 }, { productItemId: 17, quantity: 1 }],
  },
];

const initialNotifications = [
  { id: 1, title: "Pedido retirado", message: "Pedido #1021 · ¡gracias por tu compra!", time: "10/11", orderId: 1021, isRead: true },
];

const initialMessages = [
  { id: 1, fromCustomer: true, text: "Buenos días", time: "07:02" },
  { id: 2, fromCustomer: false, text: "Buenos días. ¿En qué le puedo ayudar?", time: "07:03" },
  { id: 3, fromCustomer: true, text: "¿Puede realizarme un pedido de 100 panes Ambato para mañana?", time: "07:04" },
  { id: 4, fromCustomer: false, text: "Seguro, ¿a qué hora desea retirar el pedido?", time: "07:05" },
];

const ACTIVE_STATUSES = ["recibido", "preparando", "listo"];

/* ---------------- Funciones de apoyo ---------------- */

const findProductItem = (id) => productItems.find((item) => item.id === id);

const getTotal = (items) =>
  items.reduce((sum, item) => sum + findProductItem(item.productItemId).price * item.quantity, 0);

const getSummary = (items) => {
  const firstTwo = items.slice(0, 2).map((item) => `${item.quantity} ${findProductItem(item.productItemId).product.name}`);
  const rest = items.length - 2;
  return firstTwo.join(", ") + (rest > 0 ? ` y ${rest} más` : "");
};

const getLines = (items) =>
  items.map((item) => {
    const productItem = findProductItem(item.productItemId);
    return { id: productItem.id, name: productItem.product.name, quantity: item.quantity, subtotal: productItem.price * item.quantity };
  });

const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const pad = (n) => String(n).padStart(2, "0");
const nowTime = () => `${pad(new Date().getHours())}:${pad(new Date().getMinutes())}`;
const today = () => `${pad(new Date().getDate())}/${pad(new Date().getMonth() + 1)}/${new Date().getFullYear()}`;

/* ---------------- App ---------------- */

const App = () => {
  // Navegación
  const [userName, setUserName] = useState(null);
  const [tab, setTab] = useState("pedidos");         // mas | pedidos | notificaciones | mensajes
  const [screen, setScreen] = useState(null);        // null | categorias | productos | carrito | pago | enviado | detalle
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [cartReturnScreen, setCartReturnScreen] = useState(null);
  const [search, setSearch] = useState("");
  const [paymentId, setPaymentId] = useState("efectivo");

  // Datos que cambian
  const [stock, setStock] = useState(Object.fromEntries(productItems.map((item) => [item.id, item.stock])));
  const [cart, setCart] = useState({}); // { productItemId: cantidad }
  const [orders, setOrders] = useState(initialOrders);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [messages, setMessages] = useState(initialMessages);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  /* ---- Acciones ---- */

  const goToTab = (tabId) => { setTab(tabId); setScreen(null); };
  const openOrder = (orderId) => { setSelectedOrderId(orderId); setScreen("detalle"); };
  const openCart = () => { setCartReturnScreen(screen); setScreen("carrito"); };

  const changeQuantity = (productItemId, change) => {
    const next = (cart[productItemId] || 0) + change;
    if (next > stock[productItemId]) {
      setToast(`Solo hay ${stock[productItemId]} disponibles`);
      return;
    }
    const newCart = { ...cart };
    if (next <= 0) delete newCart[productItemId];
    else newCart[productItemId] = next;
    setCart(newCart);
  };

  const cartItems = Object.entries(cart).map(([id, quantity]) => ({ productItemId: Number(id), quantity }));
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = getTotal(cartItems);

  const confirmOrder = () => {
    const newOrder = {
      id: Math.max(...orders.map((order) => order.id)) + 1,
      date: today(), time: nowTime(), status: "recibido",
      paymentId, paymentConfirmed: paymentId === "efectivo", items: cartItems,
    };
    const newStock = { ...stock };
    cartItems.forEach((item) => { newStock[item.productItemId] -= item.quantity; });
    setOrders([newOrder, ...orders]);
    setStock(newStock);
    setCart({});
    setSelectedOrderId(newOrder.id);
    setScreen("enviado");
  };

  const cancelOrder = (order) => {
    const newStock = { ...stock };
    order.items.forEach((item) => { newStock[item.productItemId] += item.quantity; });
    setStock(newStock);
    setOrders(orders.map((o) => (o.id === order.id ? { ...o, status: "cancelado" } : o)));
    setToast(`Pedido #${order.id} cancelado`);
  };

  const reorder = (order) => {
    const newCart = {};
    order.items.forEach((item) => {
      const quantity = Math.min(item.quantity, stock[item.productItemId]);
      if (quantity > 0) newCart[item.productItemId] = quantity;
    });
    setCart(newCart);
    openCart();
  };

  const openNotification = (notification) => {
    setNotifications(notifications.map((n) => (n.id === notification.id ? { ...n, isRead: true } : n)));
    if (notification.orderId) openOrder(notification.orderId);
  };

  const sendMessage = (text) => {
    setMessages([...messages, { id: Date.now(), fromCustomer: true, text, time: nowTime() }]);
  };

  /* ---- Datos derivados ---- */

  const activeOrders = orders.filter((order) => ACTIVE_STATUSES.includes(order.status));
  const pastOrders = orders.filter((order) => !ACTIVE_STATUSES.includes(order.status));
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const selectedCategory = categories.find((category) => category.id === selectedCategoryId);
  const searchResults = search.trim()
    ? productItems.filter((item) => normalize(item.product.name).includes(normalize(search.trim())))
    : [];

  const soldCount = {};
  orders.filter((order) => order.status !== "cancelado").forEach((order) =>
    order.items.forEach((item) => { soldCount[item.productItemId] = (soldCount[item.productItemId] || 0) + item.quantity; }));
  const bestSellers = [...productItems].sort((a, b) => (soldCount[b.id] || 0) - (soldCount[a.id] || 0)).slice(0, 6);

  // Un ProductItem ya conectado al carrito (se usa en varias listas)
  const renderProductItem = (productItem, inCart = false) => (
    <ProductItem
      key={productItem.id}
      productItem={productItem}
      stock={stock[productItem.id]}
      quantity={cart[productItem.id] || 0}
      inCart={inCart}
      onAdd={() => changeQuantity(productItem.id, 1)}
      onRemove={() => changeQuantity(productItem.id, -1)}
    />
  );

  const renderOrderItem = (order) => (
    <OrderItem
      key={order.id}
      order={order}
      summary={getSummary(order.items)}
      total={getTotal(order.items)}
      onOpen={() => openOrder(order.id)}
      onReorder={() => reorder(order)}
    />
  );

  /* ---- Sin sesión ---- */

  if (!userName) {
    return (
      <div className={styles.app}>
        <LoginForm
          onLogin={(user) => { setUserName(user); goToTab("pedidos"); }}
          onForgotPassword={() => setToast("Te enviamos un código a tu correo")}
          onRegister={() => setToast("El registro aún no está disponible")}
        />
        {toast && <div className={styles.toast} role="status">{toast}</div>}
      </div>
    );
  }

  /* ---- Pantalla actual ---- */

  const backActions = {
    categorias: { title: "Nuevo pedido", onBack: () => setScreen(null) },
    productos: { title: selectedCategory?.name, onBack: () => setScreen("categorias") },
    carrito: { title: "Tu pedido", onBack: () => setScreen(cartReturnScreen) },
    pago: { title: "Forma de pago", onBack: () => setScreen("carrito") },
    detalle: { title: `Pedido #${selectedOrderId}`, onBack: () => goToTab("pedidos") },
  };
  const back = backActions[screen];
  const isShopping = screen === "categorias" || screen === "productos" || (!screen && tab === "mas");
  const paymentText = (order) => order.paymentId === "efectivo"
    ? "efectivo al retirar"
    : `transferencia · ${order.paymentConfirmed ? "confirmada" : "por confirmar"}`;

  return (
    <div className={styles.app}>
      <Header userName="Juan Pozo" onLogout={() => setUserName(null)} title={back?.title} onBack={back?.onBack} />

      <main className={styles.content}>
        {/* Pestaña Pedidos (inicio) */}
        {!screen && tab === "pedidos" && (
          <>
            <div className={styles.banner}>
              <img className={styles.bannerImage} src="./images/logo.png" alt="" />
              <div>
                <h2 className={styles.bannerTitle}>¿Qué llevas hoy?</h2>
                <p className={styles.bannerText}>Pide desde aquí y retira sin hacer fila.</p>
              </div>
            </div>
            <Button fullWidth onClick={() => setScreen("categorias")}>Nuevo pedido</Button>
            <OrderList title="En curso" emptyText="No tienes pedidos en curso.">
              {activeOrders.map(renderOrderItem)}
            </OrderList>
            <OrderList title="Historial" emptyText="Aún no tienes pedidos anteriores.">
              {pastOrders.map(renderOrderItem)}
            </OrderList>
          </>
        )}

        {/* Pestaña Más vendido */}
        {!screen && tab === "mas" && (
          <ProductList title="Más vendido" description="Lo que más piden nuestros clientes.">
            {bestSellers.map((item) => renderProductItem(item))}
          </ProductList>
        )}

        {/* Nuevo pedido: buscador + categorías (o resultados) */}
        {screen === "categorias" && (
          <Catalog
            categories={categories.map((category) => ({
              ...category,
              productCount: productItems.filter((item) => item.categoryId === category.id).length,
            }))}
            search={search}
            onSearch={setSearch}
            onSelectCategory={(id) => { setSelectedCategoryId(id); setScreen("productos"); }}
          >
            <ProductList title={`Resultados para "${search.trim()}"`}>
              {searchResults.length > 0
                ? searchResults.map((item) => renderProductItem(item))
                : <p className={styles.emptyText}>No encontramos productos con ese nombre.</p>}
            </ProductList>
          </Catalog>
        )}

        {/* Productos de una categoría */}
        {screen === "productos" && (
          <ProductList label={selectedCategory.name}>
            {productItems.filter((item) => item.categoryId === selectedCategoryId).map((item) => renderProductItem(item))}
          </ProductList>
        )}

        {/* Carrito */}
        {screen === "carrito" && (
          <Cart
            isEmpty={cartItems.length === 0}
            total={cartTotal}
            onCheckout={() => setScreen("pago")}
            onKeepShopping={() => setScreen("categorias")}
          >
            {cartItems.map((item) => renderProductItem(findProductItem(item.productItemId), true))}
          </Cart>
        )}

        {/* Forma de pago */}
        {screen === "pago" && (
          <PaymentForm
            options={paymentOptions}
            selectedId={paymentId}
            onSelect={setPaymentId}
            bankAccount={bankAccount}
            itemCount={cartCount}
            total={cartTotal}
            onConfirm={confirmOrder}
          />
        )}

        {/* Pedido enviado / Detalle del pedido (mismo componente, dos modos) */}
        {(screen === "enviado" || screen === "detalle") && selectedOrder && (
          <OrderDetail
            order={selectedOrder}
            lines={getLines(selectedOrder.items)}
            total={getTotal(selectedOrder.items)}
            justPlaced={screen === "enviado"}
            paymentText={screen === "enviado"
              ? (selectedOrder.paymentId === "efectivo"
                ? "Paga en efectivo al retirar. Te avisamos cuando esté listo."
                : "Estamos confirmando tu transferencia. Te avisaremos.")
              : paymentText(selectedOrder)}
            onViewStatus={() => setScreen("detalle")}
            onBackToOrders={() => goToTab("pedidos")}
            onCancel={() => cancelOrder(selectedOrder)}
            onReorder={() => reorder(selectedOrder)}
          />
        )}

        {/* Pestaña Notificaciones */}
        {!screen && tab === "notificaciones" && (
          <NotificationList
            notifications={notifications}
            onOpen={openNotification}
            onMarkAllRead={() => setNotifications(notifications.map((n) => ({ ...n, isRead: true })))}
          />
        )}

        {/* Pestaña Mensajes */}
        {!screen && tab === "mensajes" && <Chat messages={messages} onSend={sendMessage} />}
      </main>

      {/* Barra "Ver pedido" mientras eliges productos */}
      {isShopping && cartCount > 0 && (
        <div className={styles.cartBar}>
          <button type="button" className={styles.cartButton} onClick={openCart}>
            <span>Ver pedido · {cartCount} {cartCount === 1 ? "producto" : "productos"}</span>
            <span>{formatPrice(cartTotal)}</span>
          </button>
        </div>
      )}

      <BottomNav
        activeId={screen ? "pedidos" : tab}
        onSelect={goToTab}
        items={[
          { id: "mas", label: "Más vendido", icon: "star" },
          { id: "pedidos", label: "Pedidos", icon: "bag", count: activeOrders.length },
          { id: "notificaciones", label: "Notificaciones", icon: "bell", count: unreadCount },
          { id: "mensajes", label: "Mensajes", icon: "message" },
        ]}
      />

      {toast && <div className={styles.toast} role="status">{toast}</div>}
    </div>
  );
};

export default App;
