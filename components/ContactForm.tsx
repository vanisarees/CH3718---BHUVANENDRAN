"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { business } from "@/data/business";
import { collections } from "@/data/collections";
import { whatsappLink } from "@/lib/whatsapp";

type Values = { name: string; phone: string; interest: string; design: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const interests = [
  "General enquiry",
  business.catalogueTitle,
  ...collections.map((c) => c.name),
];

const empty: Values = { name: "", phone: "", interest: interests[0], design: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/[\s-]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Please enter a valid 10-digit mobile number.";
  if (v.design && !/^[0-9]{3,5}$/.test(v.design.trim())) e.design = "Design numbers are digits only, e.g. 5012.";
  if (v.message.trim().length < 5) e.message = "Please tell us a little about what you are looking for.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    const lines = [
      "Hello Vani Sarees, I have an enquiry.",
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Interested in: ${values.interest}`,
      values.design.trim() ? `Design No: D.No ${values.design.trim()}` : null,
      "",
      values.message.trim(),
    ].filter((l) => l !== null);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
    setValues(empty);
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

  return (
    <form noValidate onSubmit={onSubmit} className="bg-white p-6 shadow-[0_30px_60px_-30px_rgba(74,15,35,0.25)] sm:p-10">
      <h3 className="font-serif text-3xl font-medium text-maroon sm:text-4xl">Send us a message</h3>
      <p className="mt-2 text-ink-soft">
        Your message opens in WhatsApp, ready to send. Nothing is stored on this website.
      </p>

      <div className="mt-8 grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} className={`${field} ${border("name")}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Mobile number</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={values.phone} onChange={set("phone")} className={`${field} ${border("phone")}`} {...aria("phone")} />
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
        <div>
          <label htmlFor="design" className={label}>
            Design no. <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input id="design" name="design" inputMode="numeric" placeholder="e.g. 5012" value={values.design} onChange={set("design")} className={`${field} ${border("design")}`} {...aria("design")} />
          {err("design")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Your message</label>
          <textarea id="message" name="message" rows={4} value={values.message} onChange={set("message")} className={`${field} ${border("message")} resize-none`} {...aria("message")} />
          {err("message")}
        </div>
      </div>

      <button
        type="submit"
        className="group mt-9 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-maroon px-8 font-semibold text-ivory transition-colors hover:bg-burgundy sm:w-auto"
      >
        Send via WhatsApp
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      {sent && (
        <p role="status" className="mt-5 flex items-start gap-2 text-sm text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          WhatsApp has opened with your enquiry. Tap send there to reach us.
        </p>
      )}
    </form>
  );
}
