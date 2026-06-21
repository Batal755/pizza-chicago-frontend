"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Input } from "@/shared/ui-kit";
import { useSession } from "@/entities/user";
import { login } from "../api";

// Форма входа по телефону и паролю.
export function LoginForm() {
  const router = useRouter();
  const setSession = useSession((s) => s.login);

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await login({ phone, password });
      setSession(res.tokens.accessToken, res.user);
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось войти");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="pc-form" onSubmit={handleSubmit} noValidate>
      <Input
        label="Телефон"
        type="tel"
        placeholder="+7 928 000-00-00"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        autoComplete="tel"
        required
      />
      <Input
        label="Пароль"
        type="password"
        placeholder="Ваш пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        required
      />
      {error && <p className="pc-form__error">{error}</p>}
      <Button type="submit" fullWidth disabled={loading}>
        {loading ? "Входим…" : "Войти"}
      </Button>
      <p className="pc-form__hint">
        Нет аккаунта? <Link href="/register">Зарегистрироваться</Link>
      </p>
    </form>
  );
}
