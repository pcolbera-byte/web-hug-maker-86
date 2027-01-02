// Regras das notificações push do Moedim360 (servidor).
// Dado um inscrito e o instante atual, devolve as notificações que devem sair agora.
import { HDate, Sedra, GeoLocation, Zmanim } from "@hebcal/core";
import VERSES from "./verses360.js";
import { ALIYOT, PARASHOT, FEASTS, MONTHS } from "./dados.js";

const MIN = 60000;
const JANELA = 40 * MIN; // tolerância para atrasos do agendador externo

// ── Horários do dia (hora local do usuário) ──────────────────────────────
export const HORA_VERSICULO = [7, 0];
export const HORA_PARASHA = [18, 30];
export const HORA_AVISOS = [9, 0]; // festas e Rosh Chodesh
export const MIN_ANTES_VELAS = 30;   // avisa 30 min antes do acendimento
export const MIN_ANTES_HAVDALA = 30; // avisa 30 min antes da Havdalá
const VELAS_ANTES_POR_DO_SOL = 18;   // igual ao app
const HAVDALA_DEPOIS_POR_DO_SOL = 42; // só se o cálculo astronômico falhar (latitudes extremas)
const HAVDALA_ANGULO = 8.5; // Havdalá real: Sol 8,5° abaixo do horizonte (3 estrelas), igual ao app

const NOMES_PARASHA = {
  "Achrei Mot": "Acharei Mot", "Achrei Mot-Kedoshim": "Acharei Mot-Kedoshim", "Chayei Sara": "Chayei Sarah",
  "Lech-Lecha": "Lech Lecha", "Sh'lach": "Shelach", "Shmini": "Shemini", "Vaera": "Va'era",
  "Vaetchanan": "Va'etchanan", "Vayeilech": "Vayelech", "Vayetzei": "Vayetze", "Nitzavim-Vayeilech": "Nitzavim-Vayelech",
};
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MES_HEB = { nisan: 1, nissan: 1, iyar: 2, sivan: 3, tamuz: 4, av: 5, elul: 6, tishrei: 7, cheshvan: 8, kislev: 9, tevet: 10, shvat: 11, adar: 12 };

// ── Fuso horário ─────────────────────────────────────────────────────────
function partes(ms, tz) {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(new Date(ms));
  const g = (t) => parseInt(f.find((p) => p.type === t).value, 10);
  return { y: g("year"), m: g("month"), d: g("day"), hh: g("hour"), mm: g("minute") };
}
function deslocamento(ms, tz) {
  const p = partes(ms, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.hh, p.mm) - Math.floor(ms / MIN) * MIN;
}
// Instante (ms) de um horário de relógio local (y,m,d,hh,mm) no fuso tz
export function instanteLocal(y, m, d, hh, mm, tz) {
  const base = Date.UTC(y, m - 1, d, hh, mm);
  let ms = base - deslocamento(base, tz);
  ms = base - deslocamento(ms, tz); // segunda passagem (mudança de horário de verão)
  return ms;
}
export function hhmm(ms, tz) {
  const p = partes(ms, tz);
  return `${String(p.hh).padStart(2, "0")}:${String(p.mm).padStart(2, "0")}`;
}
const meioDia = (y, m, d) => new Date(y, m - 1, d, 12, 0, 0);
function somaDias(y, m, d, n) {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}
function diaSemana(y, m, d) { return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }

// ── Dados hebraicos ──────────────────────────────────────────────────────
function hebraico(y, m, d) { return new HDate(meioDia(y, m, d)); }

function festaDe(hd) {
  const ano = hd.getFullYear();
  const bissexto = HDate.isLeapYear(ano);
  for (const f of FEASTS) {
    if (f.name === "Pães Ázimos") continue; // coberto por Pessach
    const mm = /^(\d+)\s+([A-Za-z]+)/.exec(f.date);
    if (!mm) continue;
    let mes = MES_HEB[mm[2].toLowerCase()];
    if (!mes) continue;
    if (mes === 12 && bissexto) mes = 13; // Purim em Adar II
    if (hd.getMonth() === mes && hd.getDate() === parseInt(mm[1], 10)) return f;
  }
  return null;
}

// Primeiro dia de Rosh Chodesh? (dia 30 do mês anterior, ou dia 1 se o anterior teve 29 dias)
function inicioRoshChodesh(hd) {
  if (hd.getMonth() === 7 && hd.getDate() === 1) return null; // Tishrei 1 = Yom Teruah
  if (hd.getDate() === 30) return hd.add(1, "d");
  if (hd.getDate() === 1) {
    const ontem = hd.prev();
    return ontem.getDate() === 30 ? null : hd;
  }
  return null;
}

function parashaDaSemana(y, m, d) {
  // Parashá do Shabat da semana do dia (y,m,d) — diáspora
  const sab = somaDias(y, m, d, (6 - diaSemana(y, m, d) + 7) % 7);
  const hd = hebraico(sab.y, sab.m, sab.d);
  const l = new Sedra(hd.getFullYear(), false).lookup(hd);
  if (!l || l.chag || !l.parsha) return null;
  const nomes = l.parsha.map((n) => NOMES_PARASHA[n] || n);
  return nomes;
}

// ── Notificações devidas ─────────────────────────────────────────────────
// sub: { prefs, lat, lon, tz }   now: ms
export function notificacoesDevidas(sub, now) {
  const tz = sub.tz || "America/Sao_Paulo";
  const p = sub.prefs || {};
  const hoje = partes(now, tz);
  const saida = [];
  const devida = (at) => now >= at && now < at + JANELA;
  const dataStr = `${hoje.y}-${String(hoje.m).padStart(2, "0")}-${String(hoje.d).padStart(2, "0")}`;

  // 1) Versículo do dia — 07:00, pela data hebraica do dia
  if (p.verse) {
    const at = instanteLocal(hoje.y, hoje.m, hoje.d, ...HORA_VERSICULO, tz);
    if (devida(at)) {
      const hd = hebraico(hoje.y, hoje.m, hoje.d);
      const mes = Math.min(hd.getMonth(), 12), dia = Math.min(hd.getDate(), 30);
      const v = VERSES[(mes - 1) * 30 + (dia - 1)];
      if (v) saida.push({ key: `verse:${dataStr}`, tag: "versiculo", title: `📖 Versículo do dia — ${v[0]}`, body: v[2], url: "/?tab=verse" });
    }
  }

  // 2) Shabat: sexta (velas) e sábado (Havdalá), com a localização do usuário
  const dow = diaSemana(hoje.y, hoje.m, hoje.d);
  if ((dow === 5 && p.shabat) || (dow === 6 && p.havdala)) {
    const lat = Number(sub.lat), lon = Number(sub.lon);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      const z = new Zmanim(new GeoLocation(null, lat, lon, 0, tz), meioDia(hoje.y, hoje.m, hoje.d), false);
      const por = z.sunset().getTime();
      if (dow === 5 && p.shabat) {
        const velas = Math.floor((por - VELAS_ANTES_POR_DO_SOL * MIN) / MIN) * MIN;
        if (devida(velas - MIN_ANTES_VELAS * MIN)) {
          saida.push({ key: `velas:${dataStr}`, tag: "shabat", url: "/?tab=shabat",
            title: `🪔 Shabat em ${MIN_ANTES_VELAS} minutos`,
            body: `Acendimento das chamas às ${hhmm(velas, tz)}. Prepare a mesa e o coração. “Lembra do dia do Shabat para santificá-lo.” (Êx 20:8)` });
        }
      } else if (dow === 6 && p.havdala) {
        const tzeit = z.tzeit(HAVDALA_ANGULO);
        const hav = tzeit && Number.isFinite(tzeit.getTime())
          ? Math.ceil(tzeit.getTime() / MIN) * MIN
          : por + HAVDALA_DEPOIS_POR_DO_SOL * MIN;
        if (devida(hav - MIN_ANTES_HAVDALA * MIN)) {
          saida.push({ key: `havdala:${dataStr}`, tag: "havdala", url: "/?tab=shabat",
            title: `✨ Havdalá em ${MIN_ANTES_HAVDALA} minutos`,
            body: `O Shabat termina às ${hhmm(hav, tz)}. Prepare o vinho, as especiarias e a chama trançada.` });
        }
      }
    }
  }

  // 3) Parashá do dia — 18:30 (o dia hebraico já virou às 18h)
  if (p.parasha) {
    const at = instanteLocal(hoje.y, hoje.m, hoje.d, ...HORA_PARASHA, tz);
    if (devida(at)) {
      const amanha = somaDias(hoje.y, hoje.m, hoje.d, 1); // dia hebraico que começou
      const idx = diaSemana(amanha.y, amanha.m, amanha.d);
      const nomes = parashaDaSemana(amanha.y, amanha.m, amanha.d);
      if (nomes) {
        const nome = nomes.join("-");
        let corpo;
        const unica = nomes.length === 1 ? nomes[0] : null;
        const alia = unica && ALIYOT[unica] && ALIYOT[unica][idx];
        if (alia) corpo = `${DIAS[idx]} — ${idx + 1}ª Aliá: ${alia}`;
        else corpo = nomes.map((n) => (PARASHOT[n] ? `${n}: ${PARASHOT[n].ref}` : n)).join(" · ");
        const tema = unica && PARASHOT[unica] && PARASHOT[unica].theme;
        saida.push({ key: `parasha:${dataStr}`, tag: "parasha", url: "/?tab=parasha",
          title: `📜 Parashat ${nome}`, body: tema ? `${corpo}\n${tema}` : corpo });
      }
    }
  }

  // 4) Festas e Rosh Chodesh — avisos às 09:00 (7, 3 e 1 dia antes; 1 dia = véspera)
  if (p.feasts || p.rosh) {
    const at = instanteLocal(hoje.y, hoje.m, hoje.d, ...HORA_AVISOS, tz);
    if (devida(at)) {
      for (const k of [7, 3, 1]) {
        const alvo = somaDias(hoje.y, hoje.m, hoje.d, k);
        const hd = hebraico(alvo.y, alvo.m, alvo.d);
        if (p.feasts) {
          const f = festaDe(hd);
          if (f) {
            const quando = k === 1 ? "começa hoje ao pôr do sol" : `começa em ${k} dias`;
            saida.push({ key: `festa:${f.name}:${k}:${alvo.y}-${alvo.m}-${alvo.d}`, tag: `festa-${f.name}`, url: "/?tab=feasts",
              title: `✨ ${f.name} ${quando}`, body: f.desc });
          }
        }
        if (p.rosh && k === 1) {
          const rc = inicioRoshChodesh(hd);
          if (rc) {
            const mes = MONTHS[rc.getMonth()] || { name: rc.getMonthName(), desc: "" };
            saida.push({ key: `rosh:${alvo.y}-${alvo.m}-${alvo.d}`, tag: "rosh", url: "/?tab=roshchodesh",
              title: `🌙 Rosh Chodesh ${mes.name} começa hoje ao pôr do sol`, body: mes.desc ? `Mês ${rc.getMonth() <= 12 ? rc.getMonth() : 12}: ${mes.desc}. Tempo de renovação e bênção.` : "Tempo de renovação e bênção." });
          }
        }
      }
    }
  }
  return saida;
}
