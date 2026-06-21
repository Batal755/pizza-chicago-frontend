"use client";

import { useState } from "react";
import { Button, Input, Textarea } from "@/shared/ui-kit";
import { sendSupport } from "../api";

// Форма обращения в поддержку.
export function SupportForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await sendSupport({ name, contact, message });
      setDone(true);
      setName("");
      setContact("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось отправить обращение",
      );
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="pc-order-success">
        <div className="pc-order-success__icon">✅</div>
        <h3 className="pc-order-success__title">Сообщение отправлено</h3>
        <p className="pc-order-success__text">
          Спасибо! Мы свяжемся с вами в ближайшее время.
        </p>
        <Button variant="outline" onClick={() => setDone(false)}>
          Написать ещё
        </Button>
      </div>
    );
  }

  return (
    <form className="pc-form" onSubmit={handleSubmit} noValidate>
      <Input
        label="Имя"
        type="text"
        placeholder="Как вас зовут"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        label="Контакт для связи"
        type="text"
        placeholder="Телефон или e-mail"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        required
      />
      <Textarea
        label="Сообщение"
        placeholder="Опишите ваш вопрос"
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      {error && <p className="pc-form__error">{error}</p>}
      <Button type="submit" fullWidth disabled={loading}>
        {loading ? "Отправляем…" : "Отправить"}
      </Button>
    </form>
  );
}
