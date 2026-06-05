export type ContactSubmission = {
  name: string;
  email: string;
  company: string;
  opportunity: string;
  message: string;
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactSubmission, string>>;

const limits = {
  name: 80,
  email: 160,
  company: 120,
  opportunity: 160,
  message: 3000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactSubmission(input: unknown):
  | { success: true; data: ContactSubmission }
  | { success: false; errors: ContactErrors } {
  if (!input || typeof input !== "object") {
    return { success: false, errors: { message: "Please complete the contact form." } };
  }

  const record = input as Record<string, unknown>;
  const data: ContactSubmission = {
    name: stringValue(record.name),
    email: stringValue(record.email).toLowerCase(),
    company: stringValue(record.company),
    opportunity: stringValue(record.opportunity),
    message: stringValue(record.message),
    website: stringValue(record.website),
  };
  const errors: ContactErrors = {};

  if (data.website) errors.website = "Unable to submit this message.";
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (data.name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`;
  if (!emailPattern.test(data.email)) errors.email = "Enter a valid work email.";
  if (data.email.length > limits.email) errors.email = "Email address is too long.";
  if (data.company.length > limits.company) errors.company = `Keep the company name under ${limits.company} characters.`;
  if (data.opportunity.length < 2) errors.opportunity = "Tell me what role or opportunity you have in mind.";
  if (data.opportunity.length > limits.opportunity) {
    errors.opportunity = `Keep this under ${limits.opportunity} characters.`;
  }
  if (data.message.length < 20) errors.message = "Please add a little more detail (at least 20 characters).";
  if (data.message.length > limits.message) errors.message = `Keep your message under ${limits.message} characters.`;

  if (Object.keys(errors).length > 0) return { success: false, errors };
  return { success: true, data };
}

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
