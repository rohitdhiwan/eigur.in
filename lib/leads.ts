// Delivers a lead to the Eigur inbox. Server-side only.
// EIGUR_LEAD_WEBHOOK: a Discord webhook URL (HQ #eigur-leads channel). Optional EIGUR_LEAD_WEBHOOK_2 as a backup.

export type Lead = Record<string, string | undefined>;

export async function deliverLead(source: string, lead: Lead): Promise<boolean> {
  const lines = Object.entries(lead)
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `**${k}:** ${String(v).slice(0, 900)}`);
  const content = `🟢 **New Eigur lead** (${source})\n${lines.join('\n')}\n_${new Date().toISOString()}_`.slice(0, 1900);

  const hooks = [process.env.EIGUR_LEAD_WEBHOOK, process.env.EIGUR_LEAD_WEBHOOK_2].filter(Boolean) as string[];
  let delivered = false;
  for (const url of hooks) {
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Eigur Leads', content, allowed_mentions: { parse: [] } }),
      });
      if (r.ok) delivered = true;
    } catch {
      /* try the next hook */
    }
  }
  // Always keep a copy in the Vercel function logs as a last resort.
  console.log('EIGUR_LEAD', JSON.stringify({ source, lead }));
  return delivered;
}
