// Chamado a cada 5 minutos por um agendador externo. Envia as notificações que vencem agora.
import * as webpush from "web-push";
import { chaves, mget, del, marcarUmaVez, storeConfigurado } from "./_lib/store.js";
import { notificacoesDevidas } from "./_lib/regras.js";

const LOTE = 25;
// Ponto de troca para testes
export const envio = { enviar: (sub, payload, opts) => webpush.sendNotification(sub, payload, opts) };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const segredo = process.env.CRON_SECRET;
  const dado = (req.headers.authorization || "").replace(/^Bearer\s+/i, "") || req.headers["x-cron-secret"];
  if (!segredo || dado !== segredo) return res.status(401).json({ error: "não autorizado" });
  const { VAPID_PUBLIC_KEY: pub, VAPID_PRIVATE_KEY: priv } = process.env;
  if (!pub || !priv || !storeConfigurado()) return res.status(503).json({ error: "configuração incompleta" });
  webpush.setVapidDetails("https://www.moedim360.com", pub, priv);

  const agora = Date.now();
  const st = { inscritos: 0, enviadas: 0, removidos: 0, erros: 0 };

  async function processar(chave, sub) {
    st.inscritos++;
    const id = chave.slice(4);
    let devidas = [];
    try { devidas = notificacoesDevidas(sub, agora); } catch { st.erros++; return; }
    for (const n of devidas) {
      const novo = await marcarUmaVez(`sent:${id}:${n.key}`, 3 * 24 * 3600);
      if (!novo) continue;
      try {
        await envio.enviar(
          { endpoint: sub.endpoint, keys: sub.keys },
          JSON.stringify({ title: n.title, body: n.body, url: n.url, tag: n.tag, icon: "/icon-192.png", badge: "/icon-96.png" }),
          { TTL: 3600, urgency: "normal" },
        );
        st.enviadas++;
      } catch (e) {
        if (e && (e.statusCode === 404 || e.statusCode === 410)) { await del(chave); st.removidos++; return; }
        await del(`sent:${id}:${n.key}`); // tenta de novo no próximo ciclo
        st.erros++;
      }
    }
  }

  try {
    for await (const lote of chaves("sub:*")) {
      const subs = await mget(lote);
      for (let i = 0; i < lote.length; i += LOTE) {
        await Promise.all(lote.slice(i, i + LOTE).map((k, j) => (subs[i + j] ? processar(k, subs[i + j]) : null)));
      }
    }
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message), ...st });
  }
  return res.status(200).json(st);
}
