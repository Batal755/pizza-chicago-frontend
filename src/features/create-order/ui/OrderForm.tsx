"use client";

import { useState } from "react";
import { Button, Input, Textarea } from "@/shared/ui-kit";
import { useSession } from "@/entities/user";
import { useCartStore } from "@/features/cart";
import { createPayment } from "@/features/payment";
import { createOrder } from "../api";

interface OrderFormProps {
  // Колбэк после успешного оформления (напр. закрыть корзину).
  onSuccess?: () => void;
}

// Способ оплаты.
type PaymentMethod = "cash" | "card";

// Форма оформления заказа: имя, телефон, адрес, комментарий, способ оплаты.
// Наличными — создаём заказ и показываем экран благодарности.
// Картой онлайн — создаём заказ, заводим платёж и уходим на витрину провайдера.
export function OrderForm({ onSuccess }: OrderFormProps) {
  const user = useSession((s) => s.user);
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);

  const [customerName, setCustomerName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  // Уже созданный заказ: если POST /orders прошёл, а оплата упала,
  // при повторной попытке не создаём заказ заново (иначе дубль) и
  // сохраняем сумму для платежа.
  const [createdOrder, setCreatedOrder] = useState<{
    id: string;
    total: number;
  } | null>(null);

  const isEmpty = Object.keys(items).length === 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (isEmpty) {
      setError("Корзина пуста — добавьте товары из меню.");
      return;
    }

    setLoading(true);
    try {
      // Создаём заказ только если он ещё не создан (защита от дублей при ретрае).
      const order =
        createdOrder ??
        (await createOrder({
          customerName,
          phone,
          address,
          comment: comment.trim() ? comment.trim() : undefined,
          items: Object.entries(items).map(([productId, quantity]) => ({
            productId,
            quantity,
          })),
        }));

      if (method === "card") {
        // Запоминаем заказ на случай, если оплата не пройдёт и нужен ретрай.
        setCreatedOrder({ id: order.id, total: order.total });
        const payment = await createPayment({
          orderId: order.id,
          amount: order.total,
          returnUrl: window.location.origin,
        });
        // Очищаем корзину только после успешного создания платежа,
        // прямо перед уходом на витрину провайдера.
        clear();
        window.location.href = payment.confirmationUrl;
        return;
      }

      // Наличными: корзину НЕ очищаем здесь — иначе родитель (CartDrawer)
      // перерисуется в «пустое» состояние и размонтирует форму вместе с
      // экраном успеха. Очистка — при закрытии успеха (кнопка «Отлично»).
      setDone(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось оформить заказ",
      );
    } finally {
      setLoading(false);
    }
  }

  // Экран успеха (только для оплаты наличными).
  if (done) {
    return (
      <div className="pc-order-success">
        <div className="pc-order-success__icon">🍕</div>
        <h3 className="pc-order-success__title">Заказ принят!</h3>
        <p className="pc-order-success__text">
          Мы уже начали готовить. Наш оператор перезвонит для подтверждения.
        </p>
        <Button
          variant="gold"
          onClick={() => {
            // Очищаем корзину и закрываем панель уже после показа успеха.
            clear();
            onSuccess?.();
          }}
        >
          Отлично
        </Button>
      </div>
    );
  }

  return (
    <form className="pc-form" onSubmit={handleSubmit} noValidate>
      <Input
        label="Имя"
        type="text"
        placeholder="Как к вам обращаться"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />
      <Input
        label="Телефон"
        type="tel"
        placeholder="+7 928 000-00-00"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <Input
        label="Адрес доставки"
        type="text"
        placeholder="Улица, дом, квартира"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        required
      />
      <Textarea
        label="Комментарий (необязательно)"
        placeholder="Подъезд, домофон, пожелания"
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      {/* Выбор способа оплаты: сегментированный переключатель из Button. */}
      <div className="pc-pay-method" role="radiogroup" aria-label="Способ оплаты">
        <Button
          type="button"
          variant={method === "card" ? "gold" : "outline"}
          fullWidth
          aria-pressed={method === "card"}
          onClick={() => setMethod("card")}
        >
          Картой онлайн
        </Button>
        <Button
          type="button"
          variant={method === "cash" ? "gold" : "outline"}
          fullWidth
          aria-pressed={method === "cash"}
          onClick={() => setMethod("cash")}
        >
          Наличными при получении
        </Button>
      </div>

      {error && <p className="pc-form__error">{error}</p>}
      <Button type="submit" variant="gold" fullWidth disabled={loading}>
        {loading
          ? method === "card"
            ? "Переходим к оплате…"
            : "Оформляем…"
          : method === "card"
            ? "Оплатить онлайн"
            : "Оформить заказ"}
      </Button>
    </form>
  );
}
