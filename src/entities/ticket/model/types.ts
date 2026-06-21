// Статус обращения в поддержку.
export type TicketStatus = "OPEN" | "CLOSED" | string;

// Обращение в поддержку (тикет).
export interface Ticket {
  id: string;
  createdAt: string;
  name: string;
  contact: string;
  message: string;
  status: TicketStatus;
}
