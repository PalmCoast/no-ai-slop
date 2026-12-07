import type { Config } from "@netlify/functions";
import { hiveStore } from "../lib/store.ts";
import { mailConfigured, sendFallback } from "../lib/proto-mail.ts";
import { fallbackDecision, type ProtoLead } from "../../shared/proto.ts";

/**
 * Every minute (published production deploys only): for each lead still in proto-pending/, if /triage step 1 has not been
 * done 15 minutes after the hero submit, send ONE plain follow-up from hivesales@agentmail.to. Once per address, never to
 * internal/test addresses (the designated test inbox excepted), never after 6 hours. Without AGENTMAIL_API_KEY it only waits.
 */
export default async () => {
  if (!mailConfigured()) return;
  const store = hiveStore();
  const { blobs } = await store.list({ prefix: "proto-pending/" });
  const now = Date.now();
  for (const { key } of blobs) {
    const id = key.slice("proto-pending/".length);
    const leadKey = `proto-leads/${id}`;
    const lead = (await store.get(leadKey, { type: "json" }).catch(() => null)) as ProtoLead | null;
    if (!lead) {
      await store.delete(key);
      continue;
    }
    const decision = fallbackDecision(lead, now);
    if (decision === "wait") continue;
    if (decision === "send") {
      // Mark first so a slow send can never be repeated by the next minute's run.
      lead.fallback_sent_at = new Date().toISOString();
      lead.fallback_status = "sending";
      await store.setJSON(leadKey, lead);
      await store.delete(key);
      const res = await sendFallback(lead.email);
      lead.fallback_status = res.status;
      await store.setJSON(leadKey, lead);
      continue;
    }
    lead.fallback_status = decision;
    await store.setJSON(leadKey, lead);
    await store.delete(key);
  }
};

export const config: Config = {
  schedule: "* * * * *",
};
