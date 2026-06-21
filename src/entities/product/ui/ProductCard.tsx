import type { ReactNode } from "react";
import { formatPrice } from "@/shared/lib";
import type { Product } from "../model/types";

interface ProductCardProps {
  product: Product;
  // Слот под кнопку действия (напр. «В корзину»).
  action?: ReactNode;
}

// Карточка товара: фото, название, описание, цена и слот под кнопку.
export function ProductCard({ product, action }: ProductCardProps) {
  return (
    <article className="pc-product">
      <div className="pc-product__media">
        {/* Используем обычный img, чтобы не настраивать домены next/image. */}
        <img
          className="pc-product__img"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
        />
      </div>
      <div className="pc-product__body">
        <h3 className="pc-product__name">{product.name}</h3>
        <p className="pc-product__desc">{product.description}</p>
        <div className="pc-product__footer">
          <span className="pc-product__price">{formatPrice(product.price)}</span>
          {action && <div className="pc-product__action">{action}</div>}
        </div>
      </div>
    </article>
  );
}
