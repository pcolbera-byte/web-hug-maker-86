// Armazenamento simples em Upstash Redis (REST). Aceita as variáveis das duas integrações da Vercel.
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

export const storeConfigurado = () => !!(URL_ && TOKEN);

async function cmd(...args) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || `Upstash HTTP ${r.status}`);
  return j.result;
}

export const get = async (k) => {
  const v = await cmd("GET", k);
  return v ? JSON.parse(v) : null;
};
export const set = (k, v) => cmd("SET", k, JSON.stringify(v));
export const del = (k) => cmd("DEL", k);
// true se a chave ainda não existia (marca "já enviado" com validade)
export const marcarUmaVez = async (k, segundos) => (await cmd("SET", k, "1", "NX", "EX", String(segundos))) === "OK";
export const mget = async (keys) => {
  if (!keys.length) return [];
  const r = await cmd("MGET", ...keys);
  return r.map((v) => (v ? JSON.parse(v) : null));
};
export async function* chaves(padrao) {
  let cursor = "0";
  do {
    const [prox, lote] = await cmd("SCAN", cursor, "MATCH", padrao, "COUNT", "500");
    cursor = prox;
    if (lote.length) yield lote;
  } while (cursor !== "0");
}
