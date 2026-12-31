// Shared between the contact form (browser) and /api/contact (server),
// so both sides apply exactly the same rules.

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  design: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const contactLimits = { name: 100, email: 254, interest: 100, design: 5, message: 2000 } as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Strips spaces/dashes and an Indian country/trunk prefix, leaving 10 digits for a valid number. */
export function normalisePhone(phone: string) {
  return phone.replace(/[\s-]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0)/, "");
}

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  if (name.length < 2) e.name = "Please enter your name.";
  else if (name.length > contactLimits.name) e.name = "Please shorten your name.";

  const email = v.email.trim();
  if (!emailPattern.test(email) || email.length > contactLimits.email) e.email = "Please enter a valid email address.";

  if (!/^[6-9]\d{9}$/.test(normalisePhone(v.phone))) e.phone = "Please enter a valid 10-digit mobile number.";

  if (v.design && !/^[0-9]{3,5}$/.test(v.design.trim())) e.design = "Design numbers are digits only, e.g. 5012.";

  const message = v.message.trim();
  if (message.length < 5) e.message = "Please tell us a little about what you are looking for.";
  else if (message.length > contactLimits.message) e.message = `Please keep your message under ${contactLimits.message} characters.`;

  if (v.interest.length > contactLimits.interest) e.interest = "Please choose an option.";
  return e;
}
