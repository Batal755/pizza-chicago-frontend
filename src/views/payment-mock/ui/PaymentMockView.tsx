"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button, Container, Section } from "@/shared/ui-kit";
import { confirmPayment } from "@/features/payment";

// Мок-витрина платёжного провайдера: показывает заказ и кнопку оплаты.
// После «оплаты» подтверждает платёж и показывает экран успеха.
export function PaymentMockView() {
  const params = useParams<{ id: string }>();
  // useParams в strict-режиме отдаёт string | string[] — нормализуем.
  const rawId = params?.id;
  const paymentId = Array.isArray(rawId) ? rawId[0] : rawId;

  // Сумма во фронтенде недоступна (в роуте только id) — поэтому опциональна.
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  async function handlePay() {
    if (!paymentId) {
      setError("Не удалось определить платёж.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await confirmPayment(paymentId);
      setPaid(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось провести оплату",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section>
      <Container className="pc-pay">
        <div className="pc-auth__card pc-pay__card">
          {paid ? (
            <div className="pc-order-success">
              <div className="pc-order-success__icon">🍕</div>
              <h3 className="pc-order-success__title">
                Оплата прошла, заказ принят
              </h3>
              <p className="pc-order-success__text">
                Спасибо! Мы уже начали готовить. Оператор перезвонит для
                подтверждения.
              </p>
              <Link href="/" className="pc-btn pc-btn--gold pc-btn--md">
                На главную
              </Link>
            </div>
          ) : (
            <>
              <h1 className="pc-auth__title">Оплата заказа</h1>
              <p className="pc-auth__subtitle">
                Безопасная оплата картой. Нажмите кнопку, чтобы завершить
                платёж.
              </p>
              {error && <p className="pc-form__error">{error}</p>}
              <Button
                variant="gold"
                fullWidth
                disabled={loading || !paymentId}
                onClick={handlePay}
              >
                {loading ? "Проводим оплату…" : "Оплатить"}
              </Button>
              <p className="pc-form__hint">
                Это демонстрационная страница оплаты.
              </p>
            </>
          )}
        </div>
      </Container>
    </Section>
  );
}
