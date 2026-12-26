import { asc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { customers, tickets } from "@/db/schema";

export async function getCustomer(id: number) {
  const [customer] = await db
    .select()
    .from(customers)
    .where(eq(customers.id, id));

  return customer;
}

export async function getCustomerSearchResults(search: string) {
  const results = await db
    .select()
    .from(customers)
    .where(
      or(
        ilike(customers.email, `%${search}%`),
        ilike(customers.phone, `%${search}%`),
        ilike(customers.city, `%${search}%`),
        ilike(customers.zip, `%${search}%`),
        sql`lower(concat(${customers.firstName}, ' ', ${
          customers.lastName
        })) LIKE ${`%${search.toLowerCase()}%`}`
      )
    )
    .orderBy(customers.lastName);
  return results;
}

export async function getTicket(id: number) {
  const [ticket] = await db.select().from(tickets).where(eq(tickets.id, id));

  return ticket;
}

export async function getTicketSearchResults(search: string) {
  const results = await db
    .select({
      id: tickets.id,
      ticketDate: tickets.createdAt,
      title: tickets.title,
      firstName: customers.firstName,
      lastName: customers.lastName,
      email: customers.email,
      tech: tickets.tech,
      completed: tickets.completed,
    })
    .from(tickets)
    .leftJoin(customers, eq(tickets.customer_id, customers.id))
    .where(
      or(
        ilike(tickets.title, `%${search}%`),
        ilike(tickets.tech, `%${search}%`),
        ilike(customers.email, `%${search}%`),
        ilike(customers.phone, `%${search}%`),
        ilike(customers.city, `%${search}%`),
        ilike(customers.zip, `%${search}%`),
        sql`lower(concat(${customers.firstName}, ' ', ${
          customers.lastName
        })) LIKE ${`%${search.toLowerCase()}%`}`
      )
    )
    .orderBy(asc(tickets.createdAt));

  return results;
}

export type TicketSearchResultsType = Awaited<
  ReturnType<typeof getTicketSearchResults>
>;

export async function getOpenTickets() {
  const results = await db
    .select({
      id: tickets.id,
      ticketDate: tickets.createdAt,
      title: tickets.title,
      firstName: customers.firstName,
      lastName: customers.lastName,
      email: customers.email,
      tech: tickets.tech,
      completed: tickets.completed,
    })
    .from(tickets)
    .leftJoin(customers, eq(tickets.customer_id, customers.id))
    .where(eq(tickets.completed, false))
    .orderBy(asc(tickets.createdAt));

  return results;
}
