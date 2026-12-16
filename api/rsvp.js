// Saves one RSVP from the invitation form into the private Blob store.
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";

const str = (v, max) => String(v ?? "").trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  if (b.website) return res.status(200).json({ ok: true });              // honeypot: bots fill hidden field
  const name = str(b.name, 80);
  if (name.length < 2) return res.status(400).json({ error: "Please enter your name." });
  const attending = b.attending === true || b.attending === "yes";
  const guests = attending ? Math.min(Math.max(parseInt(b.guests, 10) || 1, 1), 50) : 0;
  const rec = {
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    name, attending, guests,
    arrivalDate: attending ? str(b.arrivalDate, 10) : "",
    arrivalTime: attending ? str(b.arrivalTime, 5) : "",
    departureDate: attending ? str(b.departureDate, 10) : "",
    departureTime: attending ? str(b.departureTime, 5) : "",
    days: attending ? str(b.days, 200) : "",
    message: str(b.message, 1000),
    lang: b.lang === "hi" ? "hi" : "en",
  };
  try {
    await put(`rsvp/${rec.submittedAt.replace(/[:.]/g, "-")}_${rec.id}.json`, JSON.stringify(rec), {
      access: "private", contentType: "application/json", addRandomSuffix: false,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("rsvp save failed", e);
    return res.status(500).json({ error: "Could not save RSVP" });
  }
}
