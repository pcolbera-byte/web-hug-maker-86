import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import "../fonts/inter/400.css";
import "../fonts/inter/600.css";
import "../fonts/playfair-display/700.css";

export const SITE = "https://www.moedim360.com";
export const PLAY = "https://play.google.com/store/apps/details?id=com.moedim.calendario";

export const SEO_PAGES = [
  { to: "/festas-biblicas", label: "Festas bíblicas" },
  { to: "/parashat-hashavua", label: "Parashat HaShavua" },
  { to: "/rosh-chodesh", label: "Rosh Chodesh" },
  { to: "/conversor-calendario-hebraico", label: "Conversor de datas" },
] as const;

type HeadArgs = { path: string; title: string; description: string; crumb: string };

export function seoHead({ path, title, description, crumb }: HeadArgs) {
  const url = `${SITE}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Moedim360" },
      { property: "og:image", content: `${SITE}/moedim-logo.png` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/moedim-logo.png` },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: title,
              description,
              inLanguage: "pt-BR",
              isPartOf: { "@id": `${SITE}/#website` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Moedim360", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: crumb, item: url },
              ],
            },
          ],
        }),
      },
    ],
  };
}

export const S: Record<string, CSSProperties> = {
  h2: { color: "#F3D9A0", fontSize: 22, margin: "36px 0 10px", fontFamily: "'Playfair Display', Georgia, serif" },
  h3: { color: "#F7F3EA", fontSize: 18, margin: "0 0 4px" },
  card: {
    background: "#0A2F5E55",
    border: "1px solid #D4941433",
    borderRadius: 14,
    padding: "16px 18px",
    margin: "12px 0",
  },
  muted: { color: "#B9C7D6", fontSize: 14, margin: "4px 0" },
  heb: { color: "#D49414", fontSize: 20, fontFamily: "'Noto Serif Hebrew', serif" },
};

export function SeoLayout({ h1, intro, current, children }: { h1: string; intro: string; current: string; children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#00142A",
        color: "#F7F3EA",
        fontFamily: "Inter, system-ui, sans-serif",
        lineHeight: 1.65,
      }}
    >
      <header style={{ background: "linear-gradient(90deg,#00142A 0%,#0A2F5E 100%)", borderBottom: "1px solid #D4941433" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <img src="/icon-192.png" alt="Moedim360" width={40} height={40} style={{ borderRadius: 10 }} />
            <span>
              <strong style={{ color: "#F7F3EA", display: "block", fontSize: 17 }}>Moedim360</strong>
              <em style={{ color: "#F3D9A0", fontSize: 12 }}>Os tempos determinados pelo Eterno</em>
            </span>
          </Link>
          <nav aria-label="Páginas" style={{ marginLeft: "auto", display: "flex", gap: 14, flexWrap: "wrap", fontSize: 14 }}>
            {SEO_PAGES.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                style={{ color: p.to === current ? "#F3D9A0" : "#B9C7D6", textDecoration: p.to === current ? "underline" : "none" }}
              >
                {p.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "32px 20px 56px" }}>
        <h1 style={{ color: "#D49414", fontSize: 32, lineHeight: 1.2, margin: "0 0 12px", fontFamily: "'Playfair Display', Georgia, serif" }}>{h1}</h1>
        <p style={{ fontSize: 17, color: "#E7EEF4" }}>{intro}</p>
        {children}
        <section style={{ ...S.card, textAlign: "center", marginTop: 40, padding: 24 }}>
          <h2 style={{ ...S.h2, margin: "0 0 8px" }}>Acompanhe o calendário todos os dias</h2>
          <p style={S.muted}>Data hebraica de hoje, festas, parashá da semana e versículo do dia, grátis e em 7 idiomas.</p>
          <p style={{ margin: "16px 0 0", display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/" style={{ background: "#D49414", color: "#082848", fontWeight: 700, padding: "10px 20px", borderRadius: 10, textDecoration: "none" }}>
              Abrir o calendário
            </Link>
            <a href={PLAY} style={{ border: "1px solid #D49414", color: "#F3D9A0", padding: "10px 20px", borderRadius: 10, textDecoration: "none" }}>
              Baixar no Google Play
            </a>
          </p>
        </section>
      </main>
      <footer style={{ borderTop: "1px solid #D4941433", padding: "20px", textAlign: "center", color: "#58738C", fontSize: 13 }}>
        © Moedim360 · <Link to="/" style={{ color: "#B9C7D6" }}>Início</Link>
      </footer>
    </div>
  );
}
