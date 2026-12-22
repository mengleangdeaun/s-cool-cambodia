"use server";

import { z } from "zod";
import { sendEnquiry } from "@/lib/mailer";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z.string().trim().min(6, "Please enter a phone number we can reach you on."),
  email: z.union([z.literal(""), z.email("Please enter a valid email address.")]),
  interest: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(4000),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof schema>, string>>;
  values?: Record<string, string>;
};

export async function submitEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    ["name", "phone", "email", "interest", "message"].map((k) => [k, String(formData.get(k) ?? "")]),
  );

  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const d = parsed.data;
  try {
    await sendEnquiry(
      `Website enquiry${d.interest ? `: ${d.interest}` : ""} (${d.name})`,
      [`Name: ${d.name}`, `Phone: ${d.phone}`, `Email: ${d.email || "-"}`, `Interested in: ${d.interest || "-"}`, "", d.message].join("\n"),
      d.email || "",
    );
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error", message: "Sorry, we couldn't send your message. Please call us or try again later.", values };
  }
  return { status: "success" };
}
