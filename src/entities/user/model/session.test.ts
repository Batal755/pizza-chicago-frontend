import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TOKEN_STORAGE_KEY } from "@/shared/api";
import type { User } from "./types";
import { useSession } from "./session";

// Ключ пользователя продублирован здесь намеренно: модуль session.ts держит его
// приватным, а тест проверяет именно фактический ключ записи в localStorage.
const USER_STORAGE_KEY = "pc_user";

const testUser: User = {
  id: "u1",
  name: "Иван",
  phone: "+79991234567",
  role: "customer",
};

describe("session store", () => {
  beforeEach(() => {
    // Сбрасываем синглтон-стор и хранилище перед каждым тестом.
    useSession.setState({ token: null, user: null, hydrated: false });
    window.localStorage.clear();
  });

  afterEach(() => {
    // Возвращаем подменённые глобалы (актуально для теста «без window»).
    vi.unstubAllGlobals();
  });

  it("login: сохраняет token и user в localStorage под правильными ключами и в стор", () => {
    useSession.getState().login("token-123", testUser);

    // В стор.
    expect(useSession.getState().token).toBe("token-123");
    expect(useSession.getState().user).toEqual(testUser);

    // В localStorage под нужными ключами.
    expect(window.localStorage.getItem(TOKEN_STORAGE_KEY)).toBe("token-123");
    expect(window.localStorage.getItem(USER_STORAGE_KEY)).toBe(
      JSON.stringify(testUser),
    );
  });

  it("logout: очищает стор и localStorage", () => {
    useSession.getState().login("token-123", testUser);
    useSession.getState().logout();

    expect(useSession.getState().token).toBeNull();
    expect(useSession.getState().user).toBeNull();
    expect(window.localStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull();
    expect(window.localStorage.getItem(USER_STORAGE_KEY)).toBeNull();
  });

  it("hydrate: читает token и user из localStorage и ставит hydrated=true", () => {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, "token-xyz");
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(testUser));

    useSession.getState().hydrate();

    expect(useSession.getState().token).toBe("token-xyz");
    expect(useSession.getState().user).toEqual(testUser);
    expect(useSession.getState().hydrated).toBe(true);
  });

  it("hydrate: при битом JSON пользователя не падает, user=null", () => {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, "token-xyz");
    window.localStorage.setItem(USER_STORAGE_KEY, "{не json");

    useSession.getState().hydrate();

    expect(useSession.getState().token).toBe("token-xyz");
    expect(useSession.getState().user).toBeNull();
    expect(useSession.getState().hydrated).toBe(true);
  });

  it("hydrate: на «сервере» (без window) не падает и ставит hydrated=true", () => {
    // Эмулируем серверное окружение: глобальный window === undefined.
    // typeof window === "undefined" станет true и сработает серверная ветка.
    vi.stubGlobal("window", undefined);

    expect(() => useSession.getState().hydrate()).not.toThrow();
    expect(useSession.getState().hydrated).toBe(true);
  });
});
