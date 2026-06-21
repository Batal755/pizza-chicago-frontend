import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("форматирует число с символом рубля: 700 -> '700 ₽'", () => {
    expect(formatPrice(700)).toBe("700 ₽");
  });

  it("разделяет тысячные разряды пробелом: 1000 -> '1 000 ₽'", () => {
    expect(formatPrice(1000)).toBe("1 000 ₽");
  });

  it("работает с большими числами: 1234567 -> '1 234 567 ₽'", () => {
    expect(formatPrice(1234567)).toBe("1 234 567 ₽");
  });

  it("округляет дробные значения: 699.6 -> '700 ₽'", () => {
    expect(formatPrice(699.6)).toBe("700 ₽");
  });

  it("корректно отображает ноль: 0 -> '0 ₽'", () => {
    expect(formatPrice(0)).toBe("0 ₽");
  });
});
