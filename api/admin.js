// Admin API: list or delete RSVPs. Needs header x-admin-key = ADMIN_PASSWORD.
import { list, get, del } from "@vercel/blob";
import { timingSafeEqual, createHash } from "node:crypto";

const h = s => createHash("sha256").update(String(s)).digest();
function authorised(req) {
  const want = process.env.ADMIN_PASSWORD;
  const got = req.headers["x-admin-key"];
  return !!want && !!got && timingSafeEqual(h(want), h(got));
}

async function readAll() {
  const blobs = [];
  let cursor;
  do {
    const r = await list({ prefix: "rsvp/", limit: 1000, cursor });
    blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  const rows = await Promise.all(blobs.map(async bl => {
    try {
      const r = await get(bl.pathname, { access: "private", useCache: false });
      if (!r || r.statusCode !== 200) return null;
      const rec = JSON.parse(await new Response(r.stream).text());
      return { ...rec, path: bl.pathname };
    } catch { return null; }
  }));
  return rows.filter(Boolean).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

export default async function handler(req, res) {
  if (!authorised(req)) { await new Promise(r => setTimeout(r, 600)); return res.status(401).json({ error: "Wrong password" }); }
  try {
    if (req.method === "GET") return res.status(200).json({ rsvps: await readAll() });
    if (req.method === "DELETE") {
      const path = String(req.query.path || "");
      if (!/^rsvp\/[\w-]+\.json$/.test(path)) return res.status(400).json({ error: "Bad path" });
      await del(path);
      return res.status(200).json({ ok: true });
    }
    res.setHeader("Allow", "GET, DELETE");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    console.error("admin failed", e);
    return res.status(500).json({ error: "Server error" });
  }
}
