"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Input } from "@/shared/ui-kit";
import { useSession } from "@/entities/user";
import { register } from "../api";

// Форма регистрации нового пользователя.
export function RegisterForm() {
  const router = useRouter();
  const setSession = useSession((s) => s.login);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await register({
        name,
        phone,
        email: email.trim() ? email.trim() : undefined,
        password,
      });
      setSession(res.tokens.accessToken, res.user);
      router.push("/profile");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось зарегистрироваться",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="pc-form" onSubmit={handleSubmit} noValidate>
      <Input
        label="Имя"
        type="text"
        placeholder="Как вас зовут"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="name"
        required
      />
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
        label="E-mail (необязательно)"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />
      <Input
        label="Пароль"
        type="password"
        placeholder="Придумайте пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="new-password"
        required
      />
      {error && <p className="pc-form__error">{error}</p>}
      <Button type="submit" fullWidth disabled={loading}>
        {loading ? "Создаём аккаунт…" : "Зарегистрироваться"}
      </Button>
      <p className="pc-form__hint">
        Уже есть аккаунт? <Link href="/login">Войти</Link>
      </p>
    </form>
  );
}
