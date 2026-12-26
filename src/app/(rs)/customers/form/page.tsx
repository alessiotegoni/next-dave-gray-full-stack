import FeaturesNotFoundCard from "@/components/FeaturesNotFoundCard";
import { getCustomer } from "@/lib/drizzle/queries";
import CustomerForm from "./CustomerForm";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

type Props = {
  searchParams: Promise<{ customerId?: string }>;
};

export const generateMetadata = async ({ searchParams }: Props) => {
  const { customerId } = await searchParams;

  if (!customerId) return { title: "New Customer" };

  const customer = await getCustomer(parseInt(customerId));

  if (!customer) return { title: "Customer Not Found" };

  return { title: `Edit Customer #${customerId}` };
};

export default async function CustomerFormPage({ searchParams }: Props) {
  const { customerId } = await searchParams;

  const { getPermission } = getKindeServerSession();
  const isManager = (await getPermission("manager"))?.isGranted;

  if (!customerId)
    return <CustomerForm key={`new-${customerId}`} isManager={isManager} />;

  const customer = await getCustomer(parseInt(customerId));

  if (!customer) return <FeaturesNotFoundCard />;

  return (
    <CustomerForm
      key={`edit-${customer.id}`}
      customer={customer}
      isManager={isManager}
    />
  );
}
