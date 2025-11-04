export interface Order {
  id: number;
  productId: number;
  quantity: number;
  totalPrice: number;
}

export const orders: Order[] = [
  { id: 1, productId: 1, quantity: 2, totalPrice: 20000 },
  { id: 2, productId: 2, quantity: 1, totalPrice: 12000 },
];
