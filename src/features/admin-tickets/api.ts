import { apiFetch } from "@/shared/api";
import type { Ticket } from "@/entities/ticket";

// Получить список обращений в поддержку.
export function fetchTickets(): Promise<Ticket[]> {
  return apiFetch<Ticket[]>("/admin/tickets");
}

// Закрыть обращение.
export function closeTicket(id: string): Promise<Ticket> {
  return apiFetch<Ticket>(`/admin/tickets/${id}/close`, {
    method: "PATCH",
  });
}
