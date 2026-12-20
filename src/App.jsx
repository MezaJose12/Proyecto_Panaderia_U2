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
import CartBar from "./components/CartBar";
import BottomNav from "./components/BottomNav";
import bakery from "./data/bakery";
import categories from "./data/categories";
import customer from "./data/customer";
import paymentOptions from "./data/paymentOptions";
import productItems from "./data/productItems";
import styles from "./App.module.css";

/* ---------------- Datos ---------------- */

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

const CART_KEY = "sabor-del-valle-carrito";

// Lee el carrito guardado. Descarta lo que ya no exista en el catálogo o supere el stock.
const readSavedCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) ?? {};
    return Object.fromEntries(
      productItems
        .map((item) => [item.id, Math.min(saved[item.id], item.stock)])
        .filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0),
    );
  } catch {
    return {};
  }
};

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
  const [cart, setCart] = useState(readSavedCart); // { productItemId: cantidad }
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

  // El título de la pestaña dice cuántos productos lleva el pedido.
  useEffect(() => {
    document.title = cartCount > 0 ? `El Sabor del Valle · ${cartCount} en tu pedido` : bakery.name;
  }, [cartCount]);

  // El pedido sin confirmar sigue ahí al recargar la página.
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Sin localStorage (modo privado) la app funciona igual, solo no recuerda el carrito.
    }
  }, [cart]);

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
      <main className={styles.app}>
        <LoginForm
          initialUser={customer.email}
          onLogin={(user) => { setUserName(user); goToTab("pedidos"); }}
          onForgotPassword={() => setToast("Te enviamos un código a tu correo")}
          onRegister={() => setToast("El registro aún no está disponible")}
        />
        <div role="status">{toast && <p className={styles.toast}>{toast}</p>}</div>
      </main>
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
      <Header userName={customer.name} onLogout={() => setUserName(null)} title={back?.title} onBack={back?.onBack} />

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
            resultCount={searchResults.length}
            onSearch={setSearch}
            onSelectCategory={(id) => { setSelectedCategoryId(id); setScreen("productos"); }}
          >
            <ProductList title={`Resultados para "${search.trim()}"`} emptyText="No encontramos productos con ese nombre.">
              {searchResults.map((item) => renderProductItem(item))}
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
            bankAccount={bakery.bankAccount}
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
      {isShopping && <CartBar itemCount={cartCount} total={cartTotal} onOpenCart={openCart} />}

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

      <div role="status">{toast && <p className={styles.toast}>{toast}</p>}</div>
    </div>
  );
};

export default App;
