"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/shared/ui-kit";
import { formatPrice, useUiStore } from "@/shared/lib";
import { useCatalogStore } from "@/entities/product";
import {
  useCartStore,
  selectTotalByProducts,
  AddToCartButton,
} from "@/features/cart";
import { OrderForm } from "@/features/create-order";

// Выезжающая панель корзины: список позиций с изменением количества,
// итоговая сумма и форма оформления заказа.
export function CartDrawer() {
  const pathname = usePathname();
  const open = useUiStore((s) => s.cartOpen);
  const close = useUiStore((s) => s.closeCart);

  const items = useCartStore((s) => s.items);
  const products = useCatalogStore((s) => s.products);

  // В админке корзина не нужна — не монтируем панель.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const entries = Object.entries(items);
  const total = selectTotalByProducts(items, products);
  const isEmpty = entries.length === 0;

  return (
    <>
      {/* Затемнение фона */}
      <div
        className={`pc-overlay ${open ? "pc-overlay--show" : ""}`}
        onClick={close}
        aria-hidden={!open}
      />

      {/* Панель */}
      <aside
        className={`pc-drawer ${open ? "pc-drawer--open" : ""}`}
        aria-hidden={!open}
        aria-label="Корзина"
      >
        <div className="pc-drawer__head">
          <h2 className="pc-drawer__title">Корзина</h2>
          <button
            type="button"
            className="pc-drawer__close"
            onClick={close}
            aria-label="Закрыть корзину"
          >
            ✕
          </button>
        </div>

        <div className="pc-drawer__body">
          {isEmpty ? (
            <p className="pc-drawer__empty">
              Корзина пуста. Загляните в меню и выберите пиццу 🍕
            </p>
          ) : (
            <>
              <ul className="pc-cart-list">
                {entries.map(([id, qty]) => {
                  const product = products[id];
                  if (!product) return null;
                  return (
                    <li key={id} className="pc-cart-item">
                      <img
                        className="pc-cart-item__img"
                        src={product.imageUrl}
                        alt={product.name}
                      />
                      <div className="pc-cart-item__info">
                        <span className="pc-cart-item__name">
                          {product.name}
                        </span>
                        <span className="pc-cart-item__price">
                          {formatPrice(product.price * qty)}
                        </span>
                      </div>
                      <AddToCartButton productId={id} />
                    </li>
                  );
                })}
              </ul>

              <div className="pc-cart-total">
                <span>Итого</span>
                <span className="pc-cart-total__value">
                  {formatPrice(total)}
                </span>
              </div>

              {/* Форма оформления заказа прямо в панели */}
              <div className="pc-drawer__order">
                <OrderForm onSuccess={close} />
              </div>
            </>
          )}
        </div>

        {isEmpty && (
          <div className="pc-drawer__foot">
            <Button variant="outline" fullWidth onClick={close}>
              Перейти в меню
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
