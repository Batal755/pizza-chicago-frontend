"use client";

import { useEffect, useState } from "react";
import { Badge, Button } from "@/shared/ui-kit";
import type { Ticket } from "@/entities/ticket";
import { closeTicket, fetchTickets } from "../api";

// Подпись и тон бейджа для статуса обращения.
function ticketStatusLabel(status: string): string {
  if (status === "CLOSED") return "Закрыто";
  if (status === "OPEN") return "Открыто";
  return status;
}

// Экран «Обращения»: список тикетов с кнопкой «Закрыть».
export function AdminTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTickets();
        if (!cancelled) setTickets(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Не удалось загрузить обращения",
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
  }, []);

  async function handleClose(ticket: Ticket) {
    setBusyId(ticket.id);
    try {
      const updated = await closeTicket(ticket.id);
      setTickets((list) =>
        list.map((t) => (t.id === ticket.id ? updated : t)),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось закрыть обращение",
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="pc-admin-page">
      <div className="pc-admin-page__head">
        <h1 className="pc-h1">Обращения</h1>
      </div>

      {loading && <p className="pc-menu__state">Загружаем обращения…</p>}
      {error && !loading && (
        <p className="pc-menu__state pc-form__error">{error}</p>
      )}
      {!loading && !error && tickets.length === 0 && (
        <p className="pc-menu__state">Обращений нет.</p>
      )}

      <div className="pc-admin-tickets">
        {tickets.map((ticket) => {
          const closed = ticket.status === "CLOSED";
          return (
            <article key={ticket.id} className="pc-admin-ticket">
              <div className="pc-admin-ticket__head">
                <div className="pc-admin-ticket__meta">
                  <span className="pc-admin-ticket__name">{ticket.name}</span>
                  <span className="pc-admin-ticket__contact">
                    {ticket.contact}
                  </span>
                </div>
                <Badge tone={closed ? "muted" : "gold"}>
                  {ticketStatusLabel(ticket.status)}
                </Badge>
              </div>

              <p className="pc-admin-ticket__message">{ticket.message}</p>

              <div className="pc-admin-ticket__foot">
                <span className="pc-admin-ticket__date">
                  {formatDate(ticket.createdAt)}
                </span>
                {!closed && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === ticket.id}
                    onClick={() => handleClose(ticket)}
                  >
                    {busyId === ticket.id ? "Закрываем…" : "Закрыть"}
                  </Button>
                )}
              </div>
            </article>
          );
        })}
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
