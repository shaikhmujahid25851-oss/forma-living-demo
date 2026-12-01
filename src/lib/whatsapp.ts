import { formatNumberIN } from "./format";
import { WA_BASE, waLink } from "./site";

export type OrderCustomer = {
  name: string;
  phone: string;
  email: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pin: string;
  instructions: string;
};

export type OrderLine = {
  name: string;
  id: string;
  colour: string;
  qty: number;
  price: number;
};

export type OrderTotals = { subtotal: number; shipping: number; total: number };

const rs = (n: number) => `₹${formatNumberIN(n)}`;

/** Builds the exact order summary text requested by the store owner. */
export function buildOrderMessage(
  customer: OrderCustomer,
  lines: OrderLine[],
  totals: OrderTotals,
  paymentPreference: string,
): string {
  const out: string[] = [];
  out.push("NEW ORDER — FORMA LIVING");
  out.push(`Customer Name: ${customer.name}`);
  out.push(`Customer Phone: ${customer.phone}`);
  out.push(`Customer Email: ${customer.email}`);
  out.push("");
  out.push("DELIVERY ADDRESS:");
  out.push(customer.house);
  out.push(customer.street);
  out.push(customer.city);
  out.push(customer.state);
  out.push(customer.pin);
  if (customer.instructions.trim()) {
    out.push(`Delivery Instructions: ${customer.instructions.trim()}`);
  }
  out.push("");
  out.push("ORDER DETAILS:");
  lines.forEach((l, i) => {
    out.push(`Product: ${l.name}`);
    out.push(`Product ID: ${l.id}`);
    out.push(`Colour: ${l.colour}`);
    out.push(`Quantity: ${l.qty}`);
    out.push(`Price: ${rs(l.price)}`);
    if (i < lines.length - 1) out.push("");
  });
  out.push("");
  out.push(`SUBTOTAL: ${rs(totals.subtotal)}`);
  out.push(`SHIPPING: ${rs(totals.shipping)}`);
  out.push(`TOTAL: ${rs(totals.total)}`);
  out.push("");
  out.push(`Payment Preference: ${paymentPreference}`);
  out.push("Please review this order and confirm availability.");
  return out.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return waLink(message);
}

export { WA_BASE };
