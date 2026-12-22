"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitEnquiry, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const input =
  "mt-2 block w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none aria-[invalid=true]:border-danger";

export function ContactForm({ products, phones = [] }: { products: { slug: string; title: string }[]; phones?: string[] }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const params = useSearchParams();
  const preselected = products.find((p) => p.slug === params.get("product"))?.title ?? "";
  const subject = params.get("subject") ?? "";

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-lg border border-line bg-white p-8">
        <CheckCircle2 aria-hidden className="size-8 text-success" />
        <h2 className="mt-4 text-h3">Thank you, we&apos;ve received your message.</h2>
        <p className="mt-2 text-ink-2">Our team will contact you within one working day.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};
  const field = (name: keyof NonNullable<ContactState["errors"]>) => ({
    id: name,
    name,
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });
  return (
    <form action={action} noValidate className="rounded-lg border border-line bg-white p-6 md:p-8" aria-describedby={state.message ? "form-message" : undefined}>
      {state.status === "error" && state.message && (
        <p id="form-message" role="alert" className="mb-6 rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-ui text-danger">
          {state.message}
          {/* A send failure (not a validation error): give the numbers, don't just say "call us". */}
          {!state.errors && phones.length > 0 && (
            <>
              {" "}
              {phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && " or "}
                  <a href={`tel:${p.replace(/[^\d+]/g, "")}`} className="font-medium underline underline-offset-2">{p}</a>
                </span>
              ))}
            </>
          )}
        </p>
      )}
      {preselected && (
        <p className="mb-6 text-ui text-ink-2">
          Quote for <strong className="font-medium text-ink">{preselected}</strong>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-ui font-medium">Name</label>
          <input {...field("name")} autoComplete="name" defaultValue={v.name} className={input} required />
          <FieldError id="name-error" message={err.name} />
        </div>
        <div>
          <label htmlFor="phone" className="text-ui font-medium">Phone</label>
          <input
            {...field("phone")}
            aria-describedby={[err.phone && "phone-error", "phone-hint"].filter(Boolean).join(" ")}
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
            className={input}
            required
          />
          <p id="phone-hint" className="mt-1.5 text-sm text-muted">For example 012 345 678</p>
          <FieldError id="phone-error" message={err.phone} />
        </div>
        <div>
          <label htmlFor="email" className="text-ui font-medium">
            Email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...field("email")} type="email" autoComplete="email" defaultValue={v.email} className={input} />
          <FieldError id="email-error" message={err.email} />
        </div>
        <div>
          <label htmlFor="interest" className="text-ui font-medium">Interested in</label>
          <select {...field("interest")} defaultValue={v.interest ?? (preselected || (subject ? "Other" : ""))} className={input}>
            <option value="">Not sure yet</option>
            {products.map((p) => (
              <option key={p.slug} value={p.title}>{p.title}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-ui font-medium">Message</label>
          <textarea
            {...field("message")}
            rows={5}
            defaultValue={v.message ?? (subject ? `${subject}\n\n` : "")}
            placeholder="Your car model or building type, the windows you want to cover, and anything else we should know."
            className={input}
            required
          />
          <FieldError id="message-error" message={err.message} />
        </div>
      </div>
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" disabled={pending} className="mt-6 w-full sm:w-auto">
        {pending ? "Sending…" : "Send quote request"}
      </Button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-danger">
      {message}
    </p>
  );
}
