import { apiFetch } from "@/shared/api";

// Тело запроса на создание платежа.
export interface CreatePaymentPayload {
  orderId: string;
  amount: number;
  // Куда вернуть пользователя после оплаты у провайдера.
  returnUrl: string;
}

// Статус платежа на стороне провайдера.
export type PaymentStatus =
  | "pending"
  | "waiting_for_capture"
  | "succeeded"
  | "canceled";

// Ответ на создание платежа: ссылка на витрину провайдера и его идентификатор.
export interface Payment {
  paymentId: string;
  // URL, на который нужно перенаправить пользователя для оплаты.
  confirmationUrl: string;
  status: PaymentStatus;
}

// Создать платёж под уже созданный заказ.
export function createPayment(payload: CreatePaymentPayload): Promise<Payment> {
  return apiFetch<Payment>("/payments", {
    method: "POST",
    body: payload,
  });
}

// Подтвердить платёж (мок-демо: провайдер «успешно» списал деньги).
export function confirmPayment(paymentId: string): Promise<Payment> {
  return apiFetch<Payment>(`/payments/confirm/${paymentId}`, {
    method: "POST",
  });
}
