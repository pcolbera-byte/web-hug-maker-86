import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";

const MoedimApp = lazy(() => import("../components/MoedimApp.jsx"));

const SITE = "https://www.moedim360.com";
const TITLE = "Moedim360 – Calendário Bíblico Hebraico, Festas e Parashot";
const DESC =
  "Calendário bíblico hebraico online e grátis: data hebraica de hoje, festas bíblicas, parashá da semana, Shabat, Rosh Chodesh, conversor de datas e versículo do dia.";
const PLAY = "https://play.google.com/store/apps/details?id=com.moedim.calendario";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: `${SITE}/moedim-logo.png` },
      { property: "og:image:width", content: "512" },
      { property: "og:image:height", content: "512" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: `${SITE}/moedim-logo.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE}/#website`,
              name: "Moedim360",
              alternateName: "Moedim360 Calendário Bíblico",
              url: `${SITE}/`,
              inLanguage: "pt-BR",
              description: DESC,
              publisher: { "@id": `${SITE}/#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${SITE}/#organization`,
              name: "Moedim360",
              url: `${SITE}/`,
              logo: { "@type": "ImageObject", url: `${SITE}/moedim-logo.png`, width: 512, height: 512 },
              sameAs: [PLAY],
            },
            {
              "@type": "WebApplication",
              "@id": `${SITE}/#app`,
              name: "Moedim360 – Calendário Bíblico",
              url: `${SITE}/`,
              applicationCategory: "LifestyleApplication",
              operatingSystem: "Web, Android",
              inLanguage: ["pt-BR", "en", "es", "fr", "de", "he", "ru"],
              description: DESC,
              image: `${SITE}/moedim-logo.png`,
              installUrl: PLAY,
              offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
              publisher: { "@id": `${SITE}/#organization` },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    const box = { maxWidth: 760, margin: "0 auto", padding: "40px 20px" } as const;
    const h2 = { color: "#F3D9A0", fontSize: 20, margin: "28px 0 8px" } as const;
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#00142A",
          color: "#F7F3EA",
          fontFamily: "Inter, system-ui, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <div style={box}>
          <h1 style={{ color: "#D49414", fontSize: 28, margin: 0 }}>
            Moedim360 – Calendário Bíblico Hebraico
          </h1>
          <p style={{ color: "#F3D9A0", fontStyle: "italic" }}>Os tempos determinados pelo Eterno</p>
          <p>
            O Moedim360 é um calendário bíblico hebraico gratuito, disponível na web e no Android, em
            português, inglês, espanhol, francês, alemão, hebraico e russo. Acompanhe a data hebraica de hoje,
            as festas do Eterno (moedim), a parashá da semana, o Shabat e o Rosh Chodesh de cada mês.
          </p>
          <h2 style={h2}>O que você encontra</h2>
          <ul>
            <li>Calendário hebraico com o mês bíblico, o dia e as festas.</li>
            <li>Festas bíblicas: Pessach, Shavuot, Yom Teruah, Yom Kipur, Sucot, Chanucá e Purim.</li>
            <li>Parashat HaShavua: a porção semanal da Torá, com leitura diária e comentários.</li>
            <li>Rosh Chodesh: significado, estação espiritual, letra hebraica, pedra do peitoral e tribo de cada mês.</li>
            <li>Conversor de datas: descubra sua data de nascimento no calendário hebraico, sua tribo e a parashá da semana em que você nasceu.</li>
            <li>Versículo do dia: um versículo para cada dia do ano bíblico (360 dias).</li>
            <li>Shabat, as 12 tribos de Israel e uma área para aprender os fundamentos do calendário.</li>
          </ul>
          <h2 style={h2}>Explore</h2>
          <ul>
            <li><Link to="/festas-biblicas" style={{ color: "#F3D9A0" }}>Festas bíblicas</Link></li>
            <li><Link to="/parashat-hashavua" style={{ color: "#F3D9A0" }}>Parashat HaShavua: as 54 porções da Torá</Link></li>
            <li><Link to="/rosh-chodesh" style={{ color: "#F3D9A0" }}>Rosh Chodesh: os 12 meses</Link></li>
            <li><Link to="/conversor-calendario-hebraico" style={{ color: "#F3D9A0" }}>Conversor de datas e aniversário hebraico</Link></li>
          </ul>
          <h2 style={h2}>Como funciona o calendário bíblico</h2>
          <p>
            No calendário hebraico o dia começa ao pôr do sol e os meses seguem o ciclo lunar. As festas bíblicas
            são calculadas a partir dele, e o ano é organizado a partir de Nisan, o primeiro mês.
          </p>
          <h2 style={h2}>Baixe o aplicativo</h2>
          <p>
            <a href={PLAY} style={{ color: "#F3D9A0" }}>
              Moedim360 no Google Play
            </a>
          </p>
          <p style={{ color: "#58738C" }}>Carregando o calendário…</p>
        </div>
      </main>
    );
  }
  return (
    <Suspense fallback={null}>
      <MoedimApp />
    </Suspense>
  );
}
