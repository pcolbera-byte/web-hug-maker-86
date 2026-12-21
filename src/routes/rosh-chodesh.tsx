import { createFileRoute } from "@tanstack/react-router";
import { SeoLayout, seoHead, S } from "../seo/SeoLayout";
import dados from "../seo/dados.json";
import { MONTH_INFO } from "../components/mesesComentarios.js";

type Info = { letter: string; letterName: string; letterMeaning: string; sense: string; season: string; meaning: string; base: string; yeshua: string; ref: string };

export const Route = createFileRoute("/rosh-chodesh")({
  head: () =>
    seoHead({
      path: "/rosh-chodesh",
      title: "Rosh Chodesh: os 12 meses do calendário hebraico bíblico | Moedim360",
      description:
        "Os 12 meses do calendário hebraico, de Nisan a Adar: significado, estação espiritual, letra hebraica, sentido (Sefer Yetzirah) e leitura em Yeshua de cada Rosh Chodesh.",
      crumb: "Rosh Chodesh",
    }),
  component: Page,
});

function Page() {
  const months = dados.months.filter((m) => m.id <= 12);
  return (
    <SeoLayout
      current="/rosh-chodesh"
      h1="Rosh Chodesh: os 12 meses do calendário bíblico"
      intro="Rosh Chodesh (“cabeça do mês”) é o primeiro dia de cada mês hebraico, marcado pela lua nova (Números 28:11-15). O ano bíblico começa em Nisan (Êxodo 12:2). Veja cada mês com seu significado, a estação espiritual, a letra hebraica e o sentido associados a ele na tradição do Sefer Yetzirah, e uma leitura em Yeshua HaMashiach."
    >
      <nav aria-label="Meses" style={{ ...S.muted, margin: "16px 0" }}>
        {months.map((m, i) => (
          <span key={m.id}>
            {i > 0 && " · "}
            <a href={`#m${m.id}`} style={{ color: "#F3D9A0" }}>{m.name}</a>
          </span>
        ))}
      </nav>
      {months.map((m, i) => {
        const info = (MONTH_INFO as Info[])[i];
        return (
          <article key={m.id} id={`m${m.id}`} style={S.card}>
            <h2 style={{ ...S.h3, fontSize: 22 }}>
              {m.id}. {m.name} <span style={S.heb}>{m.heb}</span>
            </h2>
            <p style={S.muted}>
              <strong>Mês:</strong> {m.desc.pt} · <strong>Período aproximado:</strong> {m.approx}
            </p>
            <p style={S.muted}>
              <strong>Letra:</strong> {info.letter} {info.letterName} ({info.letterMeaning}) · <strong>Sentido:</strong> {info.sense}
            </p>
            <p style={{ margin: "8px 0", color: "#F3D9A0" }}>{info.season}</p>
            <p style={{ margin: "8px 0" }}>{info.meaning}</p>
            <p style={{ margin: "8px 0" }}>{info.base}</p>
            <p style={{ margin: "8px 0", color: "#E7EEF4" }}>
              <strong style={{ color: "#F3D9A0" }}>Em Yeshua:</strong> {info.yeshua}
            </p>
            <p style={S.muted}>
              <strong>Leitura:</strong> {info.ref}
            </p>
          </article>
        );
      })}
      <p style={S.muted}>Em anos bissextos do calendário hebraico existe ainda um 13º mês, Adar II, que ocorre depois de Adar.</p>
    </SeoLayout>
  );
}
