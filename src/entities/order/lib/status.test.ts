import { describe, expect, it } from "vitest";
import type { OrderStatus } from "../model/types";
import { getStatusLabel, getStatusTone } from "./status";

// Полный список статусов: клиентские (нижний регистр) + админские (верхний регистр).
// Экспортируемого массива со всеми статусами нет, поэтому собираем его здесь
// в соответствии с типом OrderStatus.
const ALL_STATUSES: OrderStatus[] = [
  "new",
  "accepted",
  "cooking",
  "delivering",
  "completed",
  "cancelled",
  "NEW",
  "CONFIRMED",
  "COOKING",
  "DELIVERING",
  "DONE",
  "CANCELLED",
];

// Регэксп для проверки, что подпись содержит кириллицу (русскую).
const CYRILLIC = /[А-Яа-яЁё]/;

describe("getStatusLabel", () => {
  it("для каждого статуса возвращает непустую русскую подпись, отличную от кода", () => {
    for (const status of ALL_STATUSES) {
      const label = getStatusLabel(status);
      expect(label.length).toBeGreaterThan(0);
      expect(CYRILLIC.test(label)).toBe(true);
      // Подпись не должна совпадать с самим кодом статуса.
      expect(label).not.toBe(status);
    }
  });

  it("для неизвестного статуса возвращает исходную строку", () => {
    expect(getStatusLabel("unknown_status")).toBe("unknown_status");
  });
});

describe("getStatusTone", () => {
  it("возвращает корректные тона для ключевых статусов", () => {
    expect(getStatusTone("completed")).toBe("green");
    expect(getStatusTone("DONE")).toBe("green");
    expect(getStatusTone("cancelled")).toBe("red");
    expect(getStatusTone("CANCELLED")).toBe("red");
    expect(getStatusTone("new")).toBe("gold");
  });

  it("для неизвестного статуса возвращает нейтральный тон 'muted'", () => {
    expect(getStatusTone("whatever")).toBe("muted");
  });
});
