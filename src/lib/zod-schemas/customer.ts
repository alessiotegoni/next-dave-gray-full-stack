import { customers } from "@/db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const insertCustomerSchema = createInsertSchema(customers, {
  firstName: (s) => s.min(1, "First name is required"),
  lastName: (s) => s.min(1, "Last name is required"),
  address1: (s) => s.min(1, "Address1 is required"),
  city: (s) => s.min(1, "City is required"),
  state: (s) => s.length(2, "State must be exactly 2 characters"),
  email: (s) => s.email("Invalid email address"),
  zip: (s) => s.regex(/^\d{5}(-\d{4})?$|^[0-9]{5}$/, "Invalid zip code"),
  phone: (s) =>
    s.regex(
      /^(\+1\s?)?(\(\d{3}\)\s?|\d{3}-)\d{3}-\d{4}$|^(\+39\s?)?(\d{2,3}\s?)?\d{6,8}$/,
      "Invalid phone number, only american and italian numbers are allowed"
    ),
});
export type insertCustomerSchemaType = typeof insertCustomerSchema._type;

export const selectCustomerSchema = createSelectSchema(customers);
export type selectCustomerSchemaType = typeof selectCustomerSchema._type;

export const getDefaultCustomer = (
  customer?: selectCustomerSchemaType
): insertCustomerSchemaType => ({
  id: customer?.id ?? 0,
  firstName: customer?.firstName ?? "",
  lastName: customer?.lastName ?? "",
  address1: customer?.address1 ?? "",
  address2: customer?.address2 ?? "",
  city: customer?.city ?? "",
  state: customer?.state ?? "",
  zip: customer?.zip ?? "",
  phone: customer?.phone ?? "",
  email: customer?.email ?? "",
  notes: customer?.notes ?? "",
  active: customer?.active ?? true,
});
