import { getOpenTickets, getTicketSearchResults } from "@/lib/drizzle/queries";
import SearchFeature from "@/components/SearchFeature";
import TicketTable from "./TicketTable";

type Props = {
  searchParams: Promise<{ search?: string }>;
};

export const metadata = {
  title: "Search Ticket",
};

export default async function page({ searchParams }: Props) {
  const { search } = await searchParams;

  if (!search) {
    const tickets = await getOpenTickets();

    return (
      <>
        <SearchFeature feature="tickets" placeholder="Search Tickets" />
        {tickets.length ? (
          <TicketTable data={tickets} />
        ) : (
          <p>No open tickets found</p>
        )}
      </>
    );
  }

  const tickets = await getTicketSearchResults(search);

  return (
    <>
      <SearchFeature
        feature="tickets"
        placeholder="Search Tickets"
        defaultValue={search}
      />
      {tickets.length ? (
        <TicketTable data={tickets} />
      ) : (
        <p>No tickets found with: "{search}"</p>
      )}
    </>
  );
}
