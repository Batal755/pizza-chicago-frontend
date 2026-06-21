"use client";

import { Button } from "@/shared/ui-kit";
import { useCartStore } from "../model/cart.store";

interface AddToCartButtonProps {
  productId: string;
}

// Кнопка добавления товара в корзину со счётчиком количества.
export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const qty = useCartStore((s) => s.items[productId] ?? 0);
  const add = useCartStore((s) => s.add);
  const remove = useCartStore((s) => s.remove);

  if (qty === 0) {
    return (
      <Button size="sm" onClick={() => add(productId)}>
        В корзину
      </Button>
    );
  }

  return (
    <div className="pc-qty">
      <button
        type="button"
        className="pc-qty__btn"
        onClick={() => remove(productId)}
        aria-label="Уменьшить количество"
      >
        −
      </button>
      <span className="pc-qty__value">{qty}</span>
      <button
        type="button"
        className="pc-qty__btn"
        onClick={() => add(productId)}
        aria-label="Увеличить количество"
      >
        +
      </button>
    </div>
  );
}
