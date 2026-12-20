// Igual que el formatPrice de la heladería, en un solo lugar para no repetirlo.
const formatPrice = (price) => {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export default formatPrice;
