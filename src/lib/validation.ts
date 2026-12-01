import type { OrderCustomer } from "./whatsapp";

export type CustomerErrors = Partial<Record<keyof OrderCustomer, string>>;

/** Normalises an Indian mobile number: strips spaces, dashes, +91 / 0 prefix. Returns 10 digits or "". */
export function normalisePhone(raw: string): string {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  else if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

export const isValidPin = (pin: string) => /^[1-9]\d{5}$/.test(pin.trim());
export const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

export function validateCustomer(c: OrderCustomer): CustomerErrors {
  const e: CustomerErrors = {};
  if (c.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!c.phone.trim()) e.phone = "Please enter your mobile number.";
  else if (!normalisePhone(c.phone)) e.phone = "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
  if (!c.email.trim()) e.email = "Please enter your email address.";
  else if (!isValidEmail(c.email)) e.email = "Enter a valid email address.";
  if (!c.house.trim()) e.house = "Please enter your house / flat number.";
  if (!c.street.trim()) e.street = "Please enter your street / area.";
  if (!c.city.trim()) e.city = "Please enter your city.";
  if (!c.state.trim()) e.state = "Please select your state.";
  if (!c.pin.trim()) e.pin = "Please enter your PIN code.";
  else if (!isValidPin(c.pin)) e.pin = "Enter a valid 6-digit PIN code.";
  return e;
}

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];
