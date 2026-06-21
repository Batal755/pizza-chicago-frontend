// Товар (пицца/позиция меню).
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  // Необязательные поля (приходят из админского API; в публичном меню могут отсутствовать).
  categoryId?: string;
  isAvailable?: boolean;
}
