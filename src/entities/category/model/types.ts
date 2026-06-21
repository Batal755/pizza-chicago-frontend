import type { Product } from "@/entities/product";

// Категория меню с вложенными товарами.
export interface Category {
  id: string;
  name: string;
  slug: string;
  products: Product[];
}
