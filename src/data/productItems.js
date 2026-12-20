// Catálogo de la panadería: producto, categoría, precio y stock inicial.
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

export default productItems;
