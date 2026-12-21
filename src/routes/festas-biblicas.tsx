import { createFileRoute } from "@tanstack/react-router";
import { SeoLayout, seoHead, S } from "../seo/SeoLayout";
import dados from "../seo/dados.json";

const GROUPS = [
  { cat: "spring", title: "Festas da primavera" },
  { cat: "fall", title: "Festas do outono" },
  { cat: "other", title: "Outras festas e datas" },
];

export const Route = createFileRoute("/festas-biblicas")({
  head: () =>
    seoHead({
      path: "/festas-biblicas",
      title: "Festas Bíblicas: Pessach, Shavuot, Yom Kipur, Sucot e mais | Moedim360",
      description:
        "Conheça as festas bíblicas (moedim): data no calendário hebraico, duração, significado e passagens da Escritura de Pessach, Shavuot, Yom Teruah, Yom Kipur, Sucot, Chanucá e Purim.",
      crumb: "Festas bíblicas",
    }),
  component: Page,
});

function Page() {
  return (
    <SeoLayout
      current="/festas-biblicas"
      h1="Festas bíblicas (Moedim)"
      intro="As festas do Eterno, os moedim (“tempos determinados”), estão listadas em Levítico 23. Veja cada festa com a data no calendário hebraico, quantos dias dura, o significado e as passagens da Escritura. A data no calendário comum muda a cada ano, porque o calendário hebraico segue o ciclo lunar; o Moedim360 calcula a data de cada festa para o ano atual."
    >
      {GROUPS.map((g) => (
        <section key={g.cat}>
          <h2 style={S.h2}>{g.title}</h2>
          {dados.feasts
            .filter((f) => f.cat === g.cat)
            .map((f) => (
              <article key={f.name} style={S.card}>
                <h3 style={S.h3}>
                  {f.name} <span style={S.heb}>{f.heb}</span>
                </h3>
                <p style={S.muted}>
                  <strong>Data hebraica:</strong> {f.date} · <strong>Duração:</strong> {f.dur} {f.dur === 1 ? "dia" : "dias"}
                </p>
                <p style={{ margin: "8px 0" }}>{f.desc}</p>
                <p style={{ margin: "8px 0", color: "#E7EEF4" }}>
                  <strong style={{ color: "#F3D9A0" }}>Em Yeshua:</strong> {f.sig}
                </p>
                <p style={S.muted}>
                  <strong>Leitura:</strong> {f.scripture}
                </p>
              </article>
            ))}
        </section>
      ))}
    </SeoLayout>
  );
}
