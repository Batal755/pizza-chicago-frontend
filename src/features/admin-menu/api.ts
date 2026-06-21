import { apiFetch } from "@/shared/api";
import type { Category } from "@/entities/category";
import type { Product } from "@/entities/product";

// Тело запроса на создание товара.
export interface CreateProductPayload {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  isAvailable?: boolean;
}

// Тело запроса на частичное обновление товара.
export type UpdateProductPayload = Partial<CreateProductPayload>;

// Получить меню (категории с товарами) для списка товаров.
export function fetchMenu(): Promise<Category[]> {
  return apiFetch<Category[]>("/catalog/menu");
}

// Получить список категорий (для выбора при создании/редактировании товара).
export function fetchAdminCategories(): Promise<Category[]> {
  return apiFetch<Category[]>("/admin/categories");
}

// Создать товар.
export function createProduct(payload: CreateProductPayload): Promise<Product> {
  return apiFetch<Product>("/admin/products", {
    method: "POST",
    body: payload,
  });
}

// Частично обновить товар.
export function updateProduct(
  id: string,
  payload: UpdateProductPayload,
): Promise<Product> {
  return apiFetch<Product>(`/admin/products/${id}`, {
    method: "PATCH",
    body: payload,
  });
}

// Удалить товар.
export function deleteProduct(id: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>(`/admin/products/${id}`, {
    method: "DELETE",
  });
}
