// Pedidos anteriores del cliente de ejemplo.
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

export default initialOrders;
