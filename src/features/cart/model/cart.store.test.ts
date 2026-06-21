import { beforeEach, describe, expect, it } from "vitest";
import type { Product } from "@/entities/product";
import {
  selectCount,
  selectTotalByProducts,
  useCartStore,
} from "./cart.store";

// Хелпер: быстро собрать тестовый товар.
function makeProduct(id: string, price: number): Product {
  return {
    id,
    name: `Товар ${id}`,
    description: "Описание",
    price,
    imageUrl: "https://example.com/img.png",
  };
}

describe("cart.store", () => {
  // Стор — это модульный синглтон, поэтому сбрасываем состояние перед каждым тестом,
  // иначе тесты будут влиять друг на друга.
  beforeEach(() => {
    useCartStore.setState({ items: {} });
  });

  it("add: добавление товара увеличивает общее количество (count)", () => {
    useCartStore.getState().add("p1");
    expect(useCartStore.getState().items).toEqual({ p1: 1 });
    expect(selectCount(useCartStore.getState())).toBe(1);
  });

  it("add: повторное добавление увеличивает qty той же позиции", () => {
    const { add } = useCartStore.getState();
    add("p1");
    add("p1");
    add("p1");
    expect(useCartStore.getState().items.p1).toBe(3);
    expect(selectCount(useCartStore.getState())).toBe(3);
  });

  it("changeQty: установка количества > 0 задаёт значение", () => {
    useCartStore.getState().changeQty("p1", 5);
    expect(useCartStore.getState().items.p1).toBe(5);
  });

  it("changeQty: значение <= 0 удаляет позицию из корзины", () => {
    const { add, changeQty } = useCartStore.getState();
    add("p1");
    changeQty("p1", 0);
    expect(useCartStore.getState().items.p1).toBeUndefined();
    expect(useCartStore.getState().items).toEqual({});
  });

  it("remove: уменьшает qty, а при 1 — удаляет позицию", () => {
    const { changeQty, remove } = useCartStore.getState();
    changeQty("p1", 2);
    remove("p1");
    expect(useCartStore.getState().items.p1).toBe(1);
    remove("p1");
    expect(useCartStore.getState().items.p1).toBeUndefined();
  });

  it("clear: очищает корзину полностью", () => {
    const { add, clear } = useCartStore.getState();
    add("p1");
    add("p2");
    clear();
    expect(useCartStore.getState().items).toEqual({});
    expect(selectCount(useCartStore.getState())).toBe(0);
  });

  it("selectCount: суммирует количества всех позиций", () => {
    const { add, changeQty } = useCartStore.getState();
    add("p1");
    changeQty("p2", 4);
    expect(selectCount(useCartStore.getState())).toBe(5);
  });

  it("selectTotalByProducts: считает сумму по переданному словарю товаров", () => {
    const items = { p1: 2, p2: 3 };
    const products: Record<string, Product> = {
      p1: makeProduct("p1", 700),
      p2: makeProduct("p2", 500),
    };
    // 700*2 + 500*3 = 1400 + 1500 = 2900
    expect(selectTotalByProducts(items, products)).toBe(2900);
  });

  it("selectTotalByProducts: пропускает товары, которых нет в словаре", () => {
    const items = { p1: 2, unknown: 10 };
    const products: Record<string, Product> = {
      p1: makeProduct("p1", 700),
    };
    expect(selectTotalByProducts(items, products)).toBe(1400);
  });

  it("selectTotalByProducts: пустая корзина даёт 0", () => {
    expect(selectTotalByProducts({}, {})).toBe(0);
  });
});
