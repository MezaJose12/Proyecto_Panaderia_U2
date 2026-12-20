import productItems from "./data/productItems";

// Cálculos sobre los pedidos y textos de fecha, separados de App para que App solo tenga el estado.

export const findProductItem = (id) => productItems.find((item) => item.id === id);

export const getTotal = (items) =>
  items.reduce((sum, item) => sum + findProductItem(item.productItemId).price * item.quantity, 0);

export const getSummary = (items) => {
  const firstTwo = items.slice(0, 2).map((item) => `${item.quantity} ${findProductItem(item.productItemId).product.name}`);
  const rest = items.length - 2;
  return firstTwo.join(", ") + (rest > 0 ? ` y ${rest} más` : "");
};

export const getLines = (items) =>
  items.map((item) => {
    const productItem = findProductItem(item.productItemId);
    return { id: productItem.id, name: productItem.product.name, quantity: item.quantity, subtotal: productItem.price * item.quantity };
  });

export const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const pad = (n) => String(n).padStart(2, "0");
export const nowTime = () => `${pad(new Date().getHours())}:${pad(new Date().getMinutes())}`;
export const today = () => `${pad(new Date().getDate())}/${pad(new Date().getMonth() + 1)}/${new Date().getFullYear()}`;
