import { contactLimits, validateContact, type ContactValues } from "@/lib/contact";

/**
 * Contact form endpoint. Sends the enquiry to the shop's mailbox (e.g. a Zoho
 * Mail address) through Resend. Nothing is stored on the website.
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      required  API key from resend.com
 *   CONTACT_FROM_EMAIL  required  sender on a domain verified in Resend,
 *                                 e.g. "Vani Sarees Website <enquiry@yourdomain.com>"
 *   CONTACT_TO_EMAIL    optional  where enquiries are delivered (your Zoho mailbox);
 *                                 comma-separate several. Defaults to info@vanisarees.com.
 */

// Best-effort throttle per server instance: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max * 2) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const values: ContactValues = {
    name: str(body.name, contactLimits.name),
    email: str(body.email, contactLimits.email),
    phone: str(body.phone, 20),
    interest: str(body.interest, contactLimits.interest) || "General enquiry",
    design: str(body.design, contactLimits.design),
    message: str(body.message, contactLimits.message),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = (process.env.CONTACT_TO_EMAIL || "info@vanisarees.com").split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not set.");
    return Response.json({ error: "Email is not configured yet." }, { status: 503 });
  }

  const v = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    interest: values.interest.trim(),
    design: values.design.trim(),
    message: values.message.trim(),
  };

  const rows: [string, string][] = [
    ["Name", v.name],
    ["Email", v.email],
    ["Mobile", v.phone],
    ["Interested in", v.interest],
    ...(v.design ? ([["Design no.", `D.No ${v.design}`]] as [string, string][]) : []),
  ];

  const text = [...rows.map(([k, val]) => `${k}: ${val}`), "", "Message:", v.message].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#FFF8EE;font-family:Arial,Helvetica,sans-serif;color:#302321">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8EE;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-top:4px solid #C5A15B">
<tr><td style="background:#64152F;padding:20px 24px;color:#FFF8EE;font-family:Georgia,serif;font-size:22px">New website enquiry</td></tr>
<tr><td style="padding:20px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
${rows
  .map(
    ([k, val]) =>
      `<tr><td style="padding:6px 12px 6px 0;color:#5c4a45;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;font-weight:bold">${
        k === "Email"
          ? `<a href="mailto:${escapeHtml(val)}" style="color:#64152F">${escapeHtml(val)}</a>`
          : k === "Mobile"
            ? `<a href="tel:${escapeHtml(val.replace(/[^\d+]/g, ""))}" style="color:#64152F">${escapeHtml(val)}</a>`
            : escapeHtml(val)
      }</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:20px 0 6px;color:#5c4a45;font-size:13px;text-transform:uppercase;letter-spacing:1px">Message</p>
<p style="margin:0;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(v.message)}</p>
<p style="margin:24px 0 0;font-size:13px;color:#5c4a45">Reply to this email to answer ${escapeHtml(v.name)} directly.</p>
</td></tr></table></td></tr></table></body></html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: v.email,
        subject: `Website enquiry from ${v.name}${v.design ? ` (D.No ${v.design})` : ""}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend error", res.status, await res.text());
      return Response.json({ error: "We could not send your message right now." }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form: Resend request failed", err);
    return Response.json({ error: "We could not send your message right now." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
