import { tickets } from "@/db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const insertTicketSchema = createInsertSchema(tickets, {
  id: z.union([z.number(), z.literal("(New)")]),
  title: (s) => s.min(1, "Title is required"),
  description: (s) => s.min(1, "Description is required"),
  tech: (s) => s.email("Invalid email address"),
});
export type insertTicketSchemaType = typeof insertTicketSchema._type;

export const selectTicketSchema = createSelectSchema(tickets);
export type selectTicketSchemaType = typeof selectTicketSchema._type;

export const getDefaultTicket = (
  customerId: number,
  ticket?: selectTicketSchemaType
): insertTicketSchemaType => ({
  id: ticket?.id ?? "(New)",
  customer_id: ticket?.customer_id ?? customerId,
  title: ticket?.title ?? "",
  description: ticket?.description ?? "",
  completed: ticket?.completed ?? false,
  tech: ticket?.tech.toLowerCase() ?? "new-ticket@example.com",
});
