import { getCustomerSearchResults } from "@/lib/drizzle/queries";
import SearchFeature from "@/components/SearchFeature";
import * as Sentry from "@sentry/nextjs";
import CustomerTable from "./CustomerTable";

type Props = {
  searchParams: Promise<{ search?: string }>;
};

export const metadata = {
  title: "Search Customer",
};

export default async function page({ searchParams }: Props) {
  const { search } = await searchParams;

  if (!search)
    return <SearchFeature feature="customers" placeholder="Search Customers" />;

  const span = Sentry.startInactiveSpan({
    name: "getCustomerSearchResults-2",
  });
  const customers = await getCustomerSearchResults(search);
  span.end();

  return (
    <>
      <SearchFeature
        feature="customers"
        placeholder="Search Customers"
        defaultValue={search}
      />
      {customers.length ? (
        <CustomerTable data={customers} />
      ) : (
        <p className="mt-4">No customers found with: "{search}"</p>
      )}
    </>
  );
}
