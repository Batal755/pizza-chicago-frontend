"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/shared/api";
import { Container } from "@/shared/ui-kit";
import type { Category } from "@/entities/category";
import { ProductCard, useCatalogStore } from "@/entities/product";
import { AddToCartButton } from "@/features/cart";

// Каталог меню: загружает категории с товарами, рисует табы и сетку карточек.
export function MenuCatalog() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const setProducts = useCatalogStore((s) => s.setProducts);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await apiFetch<Category[]>("/catalog/menu", {
          auth: false,
        });
        if (cancelled) return;
        setCategories(data);
        setActiveSlug(data[0]?.slug ?? null);
        // Наполняем кэш товаров, чтобы корзина знала названия и цены.
        setProducts(data.flatMap((c) => c.products));
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Не удалось загрузить меню",
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [setProducts]);

  const active = categories.find((c) => c.slug === activeSlug) ?? categories[0];

  return (
    <Container>
      {/* Табы категорий */}
      {categories.length > 0 && (
        <div className="pc-tabs" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={cat.slug === active?.slug}
              className={`pc-tab ${cat.slug === active?.slug ? "pc-tab--active" : ""}`}
              onClick={() => setActiveSlug(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="pc-menu__state">Загружаем меню…</p>}
      {error && !loading && <p className="pc-menu__state pc-form__error">{error}</p>}
      {!loading && !error && !active && (
        <p className="pc-menu__state">Меню пока пустое.</p>
      )}

      {active && (
        <div className="pc-grid">
          {active.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              action={<AddToCartButton productId={product.id} />}
            />
          ))}
        </div>
      )}
    </Container>
  );
}
