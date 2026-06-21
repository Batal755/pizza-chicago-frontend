"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/shared/api";
import { Badge, Container, Section } from "@/shared/ui-kit";
import { formatPrice } from "@/shared/lib";
import { useSession } from "@/entities/user";
import { LogoutButton } from "@/features/auth";
import {
  getStatusLabel,
  getStatusTone,
  type Order,
} from "@/entities/order";

// Личный кабинет: данные пользователя и история заказов.
// Если сессии нет — редирект на /login (после гидратации).
export function ProfileView() {
  const router = useRouter();
  const user = useSession((s) => s.user);
  const token = useSession((s) => s.token);
  const hydrated = useSession((s) => s.hydrated);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Редирект для неавторизованных (только после гидратации сессии).
  useEffect(() => {
    if (hydrated && !token) {
      router.replace("/login");
    }
  }, [hydrated, token, router]);

  // Загрузка истории заказов.
  useEffect(() => {
    if (!hydrated || !token) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await apiFetch<Order[]>("/orders/my");
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Не удалось загрузить заказы",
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
  }, [hydrated, token]);

  // До гидратации или при отсутствии сессии не мигаем контентом.
  if (!hydrated || !token || !user) {
    return (
      <Section>
        <Container>
          <p className="pc-menu__state">Загрузка…</p>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container className="pc-profile">
        <div className="pc-profile__head">
          <div>
            <h1 className="pc-h1">{user.name}</h1>
            <p className="pc-profile__phone">{user.phone}</p>
          </div>
          <LogoutButton variant="outline" />
        </div>

        <h2 className="pc-h2">История заказов</h2>

        {loading && <p className="pc-menu__state">Загружаем заказы…</p>}
        {error && !loading && (
          <p className="pc-menu__state pc-form__error">{error}</p>
        )}
        {!loading && !error && orders.length === 0 && (
          <p className="pc-menu__state">
            Заказов пока нет. Самое время заказать пиццу 🍕
          </p>
        )}

        <div className="pc-orders">
          {orders.map((order) => (
            <article key={order.id} className="pc-order">
              <div className="pc-order__head">
                <div className="pc-order__meta">
                  <span className="pc-order__id">Заказ №{order.id}</span>
                  <span className="pc-order__date">
                    {formatDate(order.createdAt)}
                  </span>
                </div>
                <Badge tone={getStatusTone(order.status)}>
                  {getStatusLabel(order.status)}
                </Badge>
              </div>

              <ul className="pc-order__items">
                {order.items.map((item, idx) => (
                  <li key={idx} className="pc-order__item">
                    <span>
                      {item.productName} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="pc-order__total">
                <span>Итого</span>
                <span className="pc-order__total-value">
                  {formatPrice(order.total)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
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
