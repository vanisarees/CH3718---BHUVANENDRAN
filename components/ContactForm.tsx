"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { business } from "@/data/business";
import { collections } from "@/data/collections";
import { contactLimits, validateContact, type ContactErrors, type ContactValues } from "@/lib/contact";
import { whatsappLink } from "@/lib/whatsapp";

type Values = ContactValues;
type Errors = ContactErrors;
type Status = "idle" | "sending" | "sent" | "error";

const interests = [
  "General enquiry",
  business.catalogueTitle,
  ...collections.map((c) => c.name),
];

const empty: Values = { name: "", email: "", phone: "", interest: interests[0], design: "", message: "" };

function whatsappFallback(v: Values) {
  const lines = [
    "Hello Vani Sarees, I have an enquiry.",
    "",
    `Name: ${v.name.trim()}`,
    v.phone.trim() ? `Phone: ${v.phone.trim()}` : null,
    `Interested in: ${v.interest}`,
    v.design.trim() ? `Design No: D.No ${v.design.trim()}` : null,
    "",
    v.message.trim(),
  ].filter((l) => l !== null);
  return whatsappLink(lines.join("\n"));
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const focusField = (form: HTMLFormElement, name?: string) => {
    if (name) form.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const found = validateContact(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      focusField(form, firstError);
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      const data: { ok?: boolean; error?: string; errors?: Errors } = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors && Object.keys(data.errors).length) {
          setErrors(data.errors);
          focusField(form, Object.keys(data.errors)[0]);
        }
        setServerError(data.error || "We could not send your message right now.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setValues(empty);
    } catch {
      setServerError("We could not reach the server. Please check your connection.");
      setStatus("error");
    }
  };

  const field =
    "mt-2 block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-soft/50 focus:border-maroon focus:outline-none focus:ring-0";
  const border = (k: keyof Values) => (errors[k] ? "border-red-700" : "border-maroon/25");
  const label = "text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft";
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Values) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  const sending = status === "sending";

  return (
    <form noValidate onSubmit={onSubmit} className="bg-white p-6 shadow-[0_30px_60px_-30px_rgba(74,15,35,0.25)] sm:p-10">
      <h3 className="font-serif text-3xl font-medium text-maroon sm:text-4xl">Send us a message</h3>
      <p className="mt-2 text-ink-soft">
        Your message is emailed straight to our team, and we reply by email or phone.
      </p>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <fieldset disabled={sending} className="mt-8 grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" autoComplete="name" maxLength={contactLimits.name} value={values.name} onChange={set("name")} className={`${field} ${border("name")}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email address</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" maxLength={contactLimits.email} value={values.email} onChange={set("email")} className={`${field} ${border("email")}`} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Mobile number</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" maxLength={20} value={values.phone} onChange={set("phone")} className={`${field} ${border("phone")}`} {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="interest" className={label}>Interested in</label>
          <select id="interest" name="interest" value={values.interest} onChange={set("interest")} className={`${field} ${border("interest")} cursor-pointer`}>
            {interests.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="design" className={label}>
            Design no. <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input id="design" name="design" inputMode="numeric" placeholder="e.g. 5012" maxLength={contactLimits.design} value={values.design} onChange={set("design")} className={`${field} ${border("design")}`} {...aria("design")} />
          {err("design")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Your message</label>
          <textarea id="message" name="message" rows={4} maxLength={contactLimits.message} value={values.message} onChange={set("message")} className={`${field} ${border("message")} resize-none`} {...aria("message")} />
          {err("message")}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={sending}
        className="group mt-9 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-maroon px-8 font-semibold text-ivory transition-colors hover:bg-burgundy disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {sending ? (
          <>
            Sending…
            <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <div aria-live="polite">
        {status === "sent" && (
          <p role="status" className="mt-5 flex items-start gap-2 text-sm text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            Thank you! Your message has been sent. We will get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mt-5 flex items-start gap-2 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {serverError}{" "}
              {!Object.keys(errors).length && (
                <>
                  You can also{" "}
                  <a href={whatsappFallback(values)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                    send it on WhatsApp
                  </a>{" "}
                  or call{" "}
                  <a href={`tel:${business.phones[0].tel}`} className="font-semibold whitespace-nowrap underline underline-offset-2">
                    {business.phones[0].display}
                  </a>
                  .
                </>
              )}
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
