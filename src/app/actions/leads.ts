"use server";

/**
 * Server actions for lead intake (consultation, contact, newsletter).
 *
 * In production these write to PostgreSQL via Prisma and fan out to:
 *  - Resend (transactional email to the lead and to ops@chinabytrade.com)
 *  - Slack / WhatsApp alerts to the on-call sourcing agent
 *  - PostHog for funnel analytics
 *
 * For now we log to the server console and return ok:true so the UI flow
 * is fully exercisable without external credentials. Swap the TODO blocks
 * for real Prisma + Resend calls once env vars are configured.
 */

interface LeadResult {
  ok: boolean;
  error?: string;
  id?: string;
}

export async function submitConsultation(input: unknown): Promise<LeadResult> {
  // Validate again on the server — never trust client schemas alone.
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid payload" };
  }

  const data = input as Record<string, string | undefined>;
  if (!data.name || !data.email || !data.phone || !data.country || !data.product) {
    return { ok: false, error: "Missing required fields" };
  }

  // TODO: persist via Prisma
  // const lead = await prisma.lead.create({ data: { ...data, source: "consultation" } });

  // TODO: notify ops
  // await resend.emails.send({
  //   from: "leads@chinabytrade.com",
  //   to: "ops@chinabytrade.com",
  //   subject: `New consultation: ${data.name} (${data.country})`,
  //   text: JSON.stringify(data, null, 2),
  // });

  console.info("[CBT lead/consultation]", data);

  return { ok: true, id: `lead_${Date.now()}` };
}

export async function submitContact(input: unknown): Promise<LeadResult> {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid payload" };
  }
  const data = input as Record<string, string | undefined>;
  if (!data.name || !data.email || !data.message) {
    return { ok: false, error: "Missing required fields" };
  }
  console.info("[CBT lead/contact]", data);
  return { ok: true, id: `contact_${Date.now()}` };
}

export async function subscribeNewsletter(email: string): Promise<LeadResult> {
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, error: "Invalid email" };
  }
  console.info("[CBT newsletter]", email);
  return { ok: true };
}
