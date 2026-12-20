// Texto que ve el cliente para cada estado del pedido.
export const statusLabels = {
  recibido: "Recibido",
  preparando: "En preparación",
  listo: "Listo para retirar",
  retirado: "Retirado",
  cancelado: "Cancelado",
};

// Orden en que avanza un pedido (línea de tiempo del detalle).
export const orderSteps = ["recibido", "preparando", "listo", "retirado"];

// Estados que aparecen en "En curso".
export const activeStatuses = ["recibido", "preparando", "listo"];
