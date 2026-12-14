import { z } from "zod";

/** Accepts Indian mobile numbers with or without +91 / spaces / dashes. */
const phone = z
  .string()
  .trim()
  .min(1, "Please enter your phone number.")
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(\+?91|0)?[6-9]\d{9}$/.test(v) || /^\+\d{8,15}$/.test(v), "Please enter a valid phone number, e.g. 98765 43210.");

export const businessEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80, "Please keep your name under 80 characters."),
  phone,
  business: z.string().trim().max(100, "Please keep the business name under 100 characters.").optional().or(z.literal("")),
  inquiryType: z.enum(["B2B Supply", "Franchise"], { message: "Please choose an inquiry type." }),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(1000, "Please keep your message under 1000 characters."),
});
export type BusinessEnquiry = z.infer<typeof businessEnquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Please keep your name under 80 characters."),
  phone,
  message: z.string().trim().min(5, "Please enter a message.").max(1000, "Please keep your message under 1000 characters."),
});
export type ContactMessage = z.infer<typeof contactSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0]);
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export function formatBusinessMessage(d: BusinessEnquiry): string {
  return [
    "Hello Hi Greens,",
    "",
    "I would like to enquire about your business opportunity.",
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Business: ${d.business ? d.business : "—"}`,
    `Inquiry Type: ${d.inquiryType}`,
    `Requirements: ${d.message}`,
    "",
    "Please contact me with more details.",
    "",
    "Thank you.",
  ].join("\n");
}

export function formatContactMessage(d: ContactMessage): string {
  return ["Hello Hi Greens,", "", "I would like to get in touch with your team.", "", `Name: ${d.name}`, `Phone: ${d.phone}`, `Message: ${d.message}`, "", "Thank you."].join("\n");
}
