// POST /api/inquiry
// Notifies the restaurant of a catering / large-order inquiry via Email (Resend)
// and/or WhatsApp/SMS (Twilio). Each channel fires only if its env vars are set;
// with none set it runs in DEMO MODE (logs the inquiry, returns success).

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const { name, phone, email, date, guests, notes } = data || {};
  if (!name || !phone) {
    return Response.json({ ok: false, error: "Name and phone are required" }, { status: 400 });
  }

  const summary =
    `New catering / group-order inquiry — Maiwand Grill\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email || "—"}\n` +
    `Event date: ${date || "—"}\n` +
    `Guests: ${guests || "—"}\n` +
    `Notes: ${notes || "—"}`;

  const results = { email: false, whatsapp: false, sms: false, demo: false };

  if (process.env.RESEND_API_KEY && process.env.SHOP_EMAIL) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.FROM_EMAIL || "Maiwand Grill <onboarding@resend.dev>",
          to: [process.env.SHOP_EMAIL],
          subject: `Catering inquiry — ${name}`,
          text: summary,
        }),
      });
      results.email = res.ok;
    } catch {}
  }

  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_FROM &&
    process.env.SHOP_PHONE
  ) {
    const useWa = process.env.NOTIFY_WHATSAPP === "true";
    const from = useWa ? `whatsapp:${process.env.TWILIO_FROM}` : process.env.TWILIO_FROM;
    const to = useWa ? `whatsapp:${process.env.SHOP_PHONE}` : process.env.SHOP_PHONE;
    try {
      const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64");
      const body = new URLSearchParams({ From: from, To: to, Body: summary });
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
        { method: "POST", headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() }
      );
      if (useWa) results.whatsapp = res.ok;
      else results.sms = res.ok;
    } catch {}
  }

  if (!results.email && !results.whatsapp && !results.sms) {
    results.demo = true;
    console.log("[DEMO CATERING INQUIRY]\n" + summary);
  }

  return Response.json({ ok: true, results });
}
