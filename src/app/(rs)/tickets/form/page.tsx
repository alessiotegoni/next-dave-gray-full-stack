import FeaturesNotFoundCard from "@/components/FeaturesNotFoundCard";
import { getCustomer, getTicket } from "@/lib/drizzle/queries";
import TicketForm from "./TicketForm";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { Users, init as kindeInit } from "@kinde/management-api-js";

type Props = {
  searchParams: Promise<{ customerId: string; ticketId: string }>;
};

export const generateMetadata = async ({ searchParams }: Props) => {
  const { customerId, ticketId } = await searchParams;

  if (!customerId && !ticketId)
    return { title: "Missing Ticket ID or Customer ID" };

  if (customerId) {
    const customer = await getCustomer(parseInt(customerId));

    if (!customer) return { title: "Customer Not Found" };

    if (!customer.active) return { title: "Customer not active" };

    return { title: `New Ticket` };
  }

  if (ticketId) {
    const ticket = await getTicket(parseInt(ticketId));

    if (!ticket) return { title: "Ticket Not Found" };

    return { title: `Edit Ticket #${ticketId}` };
  }
};

export default async function TicketFormPage({ searchParams }: Props) {
  const { customerId, ticketId } = await searchParams;

  if (!customerId && !ticketId)
    return (
      <FeaturesNotFoundCard
        title="Error"
        description="Ticket ID or Customer ID params are required to load ticket form"
      />
    );

  const { getPermission, getUser } = getKindeServerSession();
  const [managerPermission, user] = await Promise.all([
    getPermission("manager"),
    getUser(),
  ]);
  const isManager = managerPermission?.isGranted;

  if (customerId) {
    const customer = await getCustomer(parseInt(customerId));

    if (!customer) return <FeaturesNotFoundCard feature="Customer" />;

    if (!customer.active)
      return (
        <FeaturesNotFoundCard
          title="Error"
          description={`${customer.firstName} is not active`}
        />
      );

    if (isManager) {
      kindeInit();
      const { users } = await Users.getUsers();
      const techs = users
        ? users.map((user) => ({
            id: user.email!.toLowerCase(),
            description: user.email!.toLowerCase(),
          }))
        : [];

      return (
        <TicketForm customer={customer} techs={techs} isManager={isManager} />
      );
    } else return <TicketForm customer={customer} />;
  }

  if (ticketId) {
    const ticket = await getTicket(parseInt(ticketId));

    if (!ticket) return <FeaturesNotFoundCard feature="Ticket" />;

    const customer = await getCustomer(ticket.customer_id);

    if (isManager) {
      kindeInit();
      const { users } = await Users.getUsers();
      const techs = users
        ? users.map((user) => ({
            id: user.email!.toLowerCase(),
            description: user.email!.toLowerCase(),
          }))
        : [];

      return (
        <TicketForm
          customer={customer}
          ticket={ticket}
          techs={techs}
          isManager={isManager}
        />
      );
    } else
      return (
        <TicketForm
          customer={customer}
          ticket={ticket}
          isEditable={user.email?.toLowerCase() === ticket.tech?.toLowerCase()}
        />
      );
  }
}
