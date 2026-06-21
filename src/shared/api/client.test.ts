import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { API_URL } from "@/shared/config";
import { apiFetch, TOKEN_STORAGE_KEY } from "./client";

// Хелпер: собрать мок Response. Клиент читает тело через .text(), не .json().
function mockResponse(ok: boolean, payload: unknown): Partial<Response> {
  return {
    ok,
    text: () => Promise.resolve(JSON.stringify(payload)),
  };
}

describe("apiFetch", () => {
  beforeEach(() => {
    window.localStorage.clear();
    // Подменяем глобальный fetch на мок-функцию vitest.
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("успешный ответ: парсит JSON и возвращает данные", async () => {
    const data = { id: "1", name: "Маргарита" };
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(true, data),
    );

    const result = await apiFetch<typeof data>("/products");
    expect(result).toEqual(data);

    // URL собирается из API_URL + path.
    const [url] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toBe(`${API_URL}/products`);
  });

  it("при !ok бросает Error с message от бэка", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(false, { message: "Товар не найден" }),
    );

    await expect(apiFetch("/products/999")).rejects.toThrow("Товар не найден");
  });

  it("при !ok без message бросает Error с дефолтным сообщением", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(false, {}),
    );

    await expect(apiFetch("/x")).rejects.toThrow(
      "Произошла ошибка. Попробуйте ещё раз.",
    );
  });

  it("добавляет заголовок Authorization, когда в localStorage есть токен", async () => {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, "abc");
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(true, {}),
    );

    await apiFetch("/me");

    const [, options] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(options.headers.Authorization).toBe("Bearer abc");
  });

  it("не добавляет Authorization, когда токена нет", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(true, {}),
    );

    await apiFetch("/public");

    const [, options] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(options.headers.Authorization).toBeUndefined();
  });

  it("не добавляет Authorization при auth:false даже с токеном", async () => {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, "abc");
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(true, {}),
    );

    await apiFetch("/public", { auth: false });

    const [, options] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(options.headers.Authorization).toBeUndefined();
  });

  it("сериализует body в JSON-строку", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce(
      mockResponse(true, {}),
    );

    await apiFetch("/orders", { method: "POST", body: { qty: 2 } });

    const [, options] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(options.body).toBe(JSON.stringify({ qty: 2 }));
    expect(options.headers["Content-Type"]).toBe("application/json");
  });

  it("при сетевой ошибке бросает понятное сообщение", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error("network down"),
    );

    await expect(apiFetch("/x")).rejects.toThrow(
      "Не удалось связаться с сервером. Попробуйте позже.",
    );
  });
});
