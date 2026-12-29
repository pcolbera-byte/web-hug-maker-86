// Inscrição de notificações push: GET (chave pública), POST (salvar/atualizar), DELETE (remover).
import { createHash } from "node:crypto";
import { get, set, del, storeConfigurado } from "./_lib/store.js";

const SERVICOS_PUSH = /^https:\/\/([a-z0-9-]+\.)*(googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com)\//i;
const CHAVES_PREFS = ["shabat", "havdala", "feasts", "parasha", "rosh", "verse"];

export const idDe = (endpoint) => createHash("sha256").update(endpoint).digest("hex").slice(0, 32);

function tzValido(tz) {
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; }
}
const num = (v, min, max) => (Number.isFinite(Number(v)) && Number(v) >= min && Number(v) <= max ? Math.round(Number(v) * 100) / 100 : null);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    return res.status(200).json({ publicKey: process.env.VAPID_PUBLIC_KEY || null });
  }
  if (!storeConfigurado()) return res.status(503).json({ error: "armazenamento não configurado" });
  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (JSON.stringify(body).length > 4000) return res.status(413).json({ error: "corpo grande demais" });

  if (req.method === "DELETE") {
    if (typeof body.endpoint !== "string" || !SERVICOS_PUSH.test(body.endpoint)) return res.status(400).json({ error: "endpoint inválido" });
    await del(`sub:${idDe(body.endpoint)}`);
    return res.status(200).json({ ok: true });
  }

  if (req.method === "POST") {
    const s = body.subscription || {};
    if (typeof s.endpoint !== "string" || !SERVICOS_PUSH.test(s.endpoint) || !s.keys || typeof s.keys.p256dh !== "string" || typeof s.keys.auth !== "string") {
      return res.status(400).json({ error: "inscrição inválida" });
    }
    const prefs = {};
    for (const k of CHAVES_PREFS) prefs[k] = !!(body.prefs && body.prefs[k]);
    const tz = typeof body.tz === "string" && tzValido(body.tz) ? body.tz : "America/Sao_Paulo";
    const lat = num(body.lat, -90, 90), lon = num(body.lon, -180, 180);
    const id = idDe(s.endpoint);
    const antes = await get(`sub:${id}`);
    await set(`sub:${id}`, {
      endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth },
      prefs, tz, lat, lon, lang: typeof body.lang === "string" ? body.lang.slice(0, 5) : "pt",
      criadoEm: (antes && antes.criadoEm) || Date.now(), atualizadoEm: Date.now(),
    });
    return res.status(200).json({ ok: true });
  }
  res.setHeader("Allow", "GET, POST, DELETE");
  return res.status(405).json({ error: "método não permitido" });
}
