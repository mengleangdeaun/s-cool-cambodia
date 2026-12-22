import "server-only";
import nodemailer from "nodemailer";

/**
 * Sends enquiries over SMTP so any provider works on your own cloud
 * (SES, Mailgun, Google Workspace, Postmark…). Configure with env vars:
 * SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM.
 * CONTACT_DRY_RUN=1 logs instead of sending (local dev and E2E tests).
 */
export async function sendEnquiry(subject: string, text: string, replyTo: string) {
  if (process.env.CONTACT_DRY_RUN === "1") {
    console.info(`[contact:dry-run] ${subject}\n${text}`);
    return;
  }
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO) throw new Error("Contact email is not configured (SMTP_HOST / CONTACT_TO).");
  const port = Number(SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });
  await transport.sendMail({ from: CONTACT_FROM ?? SMTP_USER, to: CONTACT_TO, replyTo, subject, text });
}
