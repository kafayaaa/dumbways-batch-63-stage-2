export interface Product {
  id: number;
  name: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, name: "Mie Ayam", price: 10000 },
  { id: 2, name: "Bakso", price: 12000 },
];
