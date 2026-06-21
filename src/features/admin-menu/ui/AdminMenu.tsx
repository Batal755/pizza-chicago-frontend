"use client";

import { useEffect, useState } from "react";
import { Badge, Button } from "@/shared/ui-kit";
import { formatPrice } from "@/shared/lib";
import type { Category } from "@/entities/category";
import type { Product } from "@/entities/product";
import {
  deleteProduct,
  fetchAdminCategories,
  fetchMenu,
  updateProduct,
} from "../api";
import { ProductForm } from "./ProductForm";

// Режим формы: скрыта, создание или редактирование.
type FormMode =
  | { kind: "hidden" }
  | { kind: "create" }
  | { kind: "edit"; product: Product };

// Экран «Меню»: список товаров с действиями и форма создания/редактирования.
export function AdminMenu() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormMode>({ kind: "hidden" });
  const [busyId, setBusyId] = useState<string | null>(null);

  // Карта id категории -> название (для подписи у товара).
  const categoryName = (id?: string): string | null => {
    if (!id) return null;
    return categories.find((c) => c.id === id)?.name ?? null;
  };

  async function loadAll() {
    setLoading(true);
    setError(null);
    try {
      const [menu, cats] = await Promise.all([
        fetchMenu(),
        fetchAdminCategories(),
      ]);
      // Разворачиваем категории меню в плоский список товаров,
      // проставляя categoryId, если бэк его не вернул внутри товара.
      const flat: Product[] = [];
      for (const cat of menu) {
        for (const p of cat.products) {
          flat.push({ ...p, categoryId: p.categoryId ?? cat.id });
        }
      }
      setProducts(flat);
      setCategories(cats);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось загрузить меню",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function handleSaved(saved: Product) {
    setProducts((list) => {
      const exists = list.some((p) => p.id === saved.id);
      return exists
        ? list.map((p) => (p.id === saved.id ? { ...p, ...saved } : p))
        : [saved, ...list];
    });
    setForm({ kind: "hidden" });
  }

  async function handleToggleAvailable(product: Product) {
    const next = !(product.isAvailable ?? true);
    setBusyId(product.id);
    setProducts((list) =>
      list.map((p) =>
        p.id === product.id ? { ...p, isAvailable: next } : p,
      ),
    );
    try {
      const updated = await updateProduct(product.id, { isAvailable: next });
      setProducts((list) =>
        list.map((p) => (p.id === product.id ? { ...p, ...updated } : p)),
      );
    } catch (err) {
      // Откат.
      setProducts((list) =>
        list.map((p) =>
          p.id === product.id ? { ...p, isAvailable: !next } : p,
        ),
      );
      setError(
        err instanceof Error ? err.message : "Не удалось обновить доступность",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(product: Product) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Удалить товар «${product.name}»?`)
    ) {
      return;
    }
    setBusyId(product.id);
    try {
      await deleteProduct(product.id);
      setProducts((list) => list.filter((p) => p.id !== product.id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось удалить товар",
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="pc-admin-page">
      <div className="pc-admin-page__head">
        <h1 className="pc-h1">Меню</h1>
        {form.kind === "hidden" && (
          <Button variant="primary" onClick={() => setForm({ kind: "create" })}>
            + Добавить товар
          </Button>
        )}
      </div>

      {form.kind !== "hidden" && (
        <ProductForm
          categories={categories}
          product={form.kind === "edit" ? form.product : null}
          onSaved={handleSaved}
          onCancel={() => setForm({ kind: "hidden" })}
        />
      )}

      {loading && <p className="pc-menu__state">Загружаем меню…</p>}
      {error && !loading && (
        <p className="pc-menu__state pc-form__error">{error}</p>
      )}
      {!loading && !error && products.length === 0 && (
        <p className="pc-menu__state">Товаров пока нет.</p>
      )}

      <div className="pc-admin-products">
        {products.map((product) => {
          const available = product.isAvailable ?? true;
          const catLabel = categoryName(product.categoryId);
          return (
            <article key={product.id} className="pc-admin-product">
              {product.imageUrl && (
                <img
                  className="pc-admin-product__img"
                  src={product.imageUrl}
                  alt={product.name}
                />
              )}
              <div className="pc-admin-product__body">
                <div className="pc-admin-product__top">
                  <h3 className="pc-admin-product__name">{product.name}</h3>
                  <Badge tone={available ? "green" : "muted"}>
                    {available ? "Доступен" : "Скрыт"}
                  </Badge>
                </div>
                {catLabel && (
                  <span className="pc-admin-product__cat">{catLabel}</span>
                )}
                <p className="pc-admin-product__desc">{product.description}</p>
                <div className="pc-admin-product__footer">
                  <span className="pc-admin-product__price">
                    {formatPrice(product.price)}
                  </span>
                  <div className="pc-admin-product__actions">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busyId === product.id}
                      onClick={() =>
                        setForm({ kind: "edit", product })
                      }
                    >
                      Изменить
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={busyId === product.id}
                      onClick={() => handleToggleAvailable(product)}
                    >
                      {available ? "Скрыть" : "Показать"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={busyId === product.id}
                      onClick={() => handleDelete(product)}
                    >
                      Удалить
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
