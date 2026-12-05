/** Shared by the contact form (client) and the API route (server). */

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = {
  name: [2, 80],
  subject: [3, 120],
  message: [10, 5000],
} as const;

export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const errors: ContactErrors = {};
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const subject = (input.subject ?? "").trim();
  const message = (input.message ?? "").trim();

  if (name.length < LIMITS.name[0]) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name[1]) errors.name = `Name must be under ${LIMITS.name[1]} characters.`;

  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";

  if (subject.length < LIMITS.subject[0]) errors.subject = "Please add a short subject.";
  else if (subject.length > LIMITS.subject[1]) errors.subject = `Subject must be under ${LIMITS.subject[1]} characters.`;

  if (message.length < LIMITS.message[0]) errors.message = `Message should be at least ${LIMITS.message[0]} characters.`;
  else if (message.length > LIMITS.message[1]) errors.message = `Message must be under ${LIMITS.message[1]} characters.`;

  return errors;
}
