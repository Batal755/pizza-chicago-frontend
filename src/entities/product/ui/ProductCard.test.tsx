import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Product } from "../model/types";
import { ProductCard } from "./ProductCard";

const product: Product = {
  id: "p1",
  name: "Пицца Маргарита",
  description: "Томатный соус, моцарелла, базилик",
  price: 700,
  imageUrl: "https://example.com/margherita.png",
};

describe("ProductCard", () => {
  it("рендерит название, описание и цену товара", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("Пицца Маргарита")).toBeInTheDocument();
    expect(
      screen.getByText("Томатный соус, моцарелла, базилик"),
    ).toBeInTheDocument();
    // Цена форматируется через formatPrice: 700 -> "700 ₽" (обычный пробел).
    expect(screen.getByText("700 ₽")).toBeInTheDocument();
  });

  it("рендерит изображение с alt = названием товара", () => {
    render(<ProductCard product={product} />);

    const img = screen.getByAltText("Пицца Маргарита") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toBe("https://example.com/margherita.png");
  });

  it("отображает переданный слот action", () => {
    render(
      <ProductCard product={product} action={<button>В корзину</button>} />,
    );

    expect(
      screen.getByRole("button", { name: "В корзину" }),
    ).toBeInTheDocument();
  });
});
