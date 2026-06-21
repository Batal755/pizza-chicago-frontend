"use client";

import { useEffect, useState } from "react";
import { Badge, Select } from "@/shared/ui-kit";
import { formatPrice } from "@/shared/lib";
import {
  ADMIN_ORDER_STATUSES,
  getStatusLabel,
  getStatusTone,
  type AdminOrder,
} from "@/entities/order";
import { fetchAdminOrders, updateOrderStatus } from "../api";

// Варианты для фильтра по статусу («все» + список статусов).
const FILTER_OPTIONS = [
  { value: "", label: "Все статусы" },
  ...ADMIN_ORDER_STATUSES.map((s) => ({ value: s, label: getStatusLabel(s) })),
];

// Варианты для выпадающего списка смены статуса заказа.
const STATUS_OPTIONS = ADMIN_ORDER_STATUSES.map((s) => ({
  value: s,
  label: getStatusLabel(s),
}));

// Экран «Заказы»: список заказов карточками, фильтр по статусу,
// смена статуса прямо в карточке (PATCH при изменении).
export function AdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // id заказа, по которому сейчас идёт обновление статуса.
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAdminOrders(filter || undefined);
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Не удалось загрузить заказы",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filter]);

  async function handleStatusChange(order: AdminOrder, status: string) {
    const prev = order.status;
    setUpdatingId(order.id);
    // Оптимистично обновляем.
    setOrders((list) =>
      list.map((o) => (o.id === order.id ? { ...o, status } : o)),
    );
    try {
      const updated = await updateOrderStatus(order.id, status);
      setOrders((list) =>
        list.map((o) => (o.id === order.id ? updated : o)),
      );
    } catch (err) {
      // Откат при ошибке.
      setOrders((list) =>
        list.map((o) => (o.id === order.id ? { ...o, status: prev } : o)),
      );
      setError(
        err instanceof Error ? err.message : "Не удалось изменить статус",
      );
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="pc-admin-page">
      <div className="pc-admin-page__head">
        <h1 className="pc-h1">Заказы</h1>
        <div className="pc-admin-filter">
          <Select
            aria-label="Фильтр по статусу"
            options={FILTER_OPTIONS}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading && <p className="pc-menu__state">Загружаем заказы…</p>}
      {error && !loading && (
        <p className="pc-menu__state pc-form__error">{error}</p>
      )}
      {!loading && !error && orders.length === 0 && (
        <p className="pc-menu__state">Заказов не найдено.</p>
      )}

      <div className="pc-admin-orders">
        {orders.map((order) => (
          <article key={order.id} className="pc-admin-order">
            <div className="pc-admin-order__head">
              <div className="pc-admin-order__meta">
                <span className="pc-admin-order__id">Заказ №{order.id}</span>
                <span className="pc-admin-order__date">
                  {formatDate(order.createdAt)}
                </span>
              </div>
              <Badge tone={getStatusTone(order.status)}>
                {getStatusLabel(order.status)}
              </Badge>
            </div>

            <div className="pc-admin-order__customer">
              <div>
                <span className="pc-admin-order__label">Клиент</span>
                <span>{order.customerName}</span>
              </div>
              <div>
                <span className="pc-admin-order__label">Телефон</span>
                <a href={`tel:${order.phone}`}>{order.phone}</a>
              </div>
              <div>
                <span className="pc-admin-order__label">Адрес</span>
                <span>{order.address}</span>
              </div>
            </div>

            <ul className="pc-admin-order__items">
              {order.items.map((item, idx) => (
                <li key={idx} className="pc-admin-order__item">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="pc-admin-order__foot">
              <div className="pc-admin-order__total">
                <span>Итого</span>
                <span className="pc-admin-order__total-value">
                  {formatPrice(order.total)}
                </span>
              </div>
              <div className="pc-admin-order__status-control">
                <Select
                  aria-label="Изменить статус заказа"
                  options={STATUS_OPTIONS}
                  value={
                    STATUS_OPTIONS.some((o) => o.value === order.status)
                      ? (order.status as string)
                      : ""
                  }
                  disabled={updatingId === order.id}
                  onChange={(e) => handleStatusChange(order, e.target.value)}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// Форматирует ISO-дату в человекочитаемый русский вид.
function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
