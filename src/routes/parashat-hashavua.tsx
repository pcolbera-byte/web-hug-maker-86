import { createFileRoute } from "@tanstack/react-router";
import { SeoLayout, seoHead, S } from "../seo/SeoLayout";
import dados from "../seo/dados.json";
import { PARASHA_COMMENTS } from "../components/parashaComentarios.js";

const BOOKS: Record<string, string> = { Gn: "Bereshit (Gênesis)", Ex: "Shemot (Êxodo)", Êx: "Shemot (Êxodo)", Lv: "Vayikra (Levítico)", Nm: "Bamidbar (Números)", Dt: "Devarim (Deuteronômio)" };
const ORDER = ["Bereshit (Gênesis)", "Shemot (Êxodo)", "Vayikra (Levítico)", "Bamidbar (Números)", "Devarim (Deuteronômio)"];

export const Route = createFileRoute("/parashat-hashavua")({
  head: () =>
    seoHead({
      path: "/parashat-hashavua",
      title: "Parashat HaShavua: as 54 porções semanais da Torá | Moedim360",
      description:
        "Lista das 54 parashot da Torá em ordem de leitura, com versículos, haftará, texto do Novo Testamento relacionado, tema e resumo de cada porção semanal.",
      crumb: "Parashat HaShavua",
    }),
  component: Page,
});

function Page() {
  const byBook = ORDER.map((b) => ({
    book: b,
    items: dados.parashot.filter((p) => BOOKS[p.ref.slice(0, 2)] === b),
  }));
  return (
    <SeoLayout
      current="/parashat-hashavua"
      h1="Parashat HaShavua: a porção semanal da Torá"
      intro="A Torá é lida em um ciclo anual, dividido em 54 porções (parashot), uma por Shabat. Em alguns anos duas porções são lidas juntas. Aqui estão todas, na ordem de leitura, com o trecho, a haftará, o texto relacionado do Novo Testamento, o tema e um resumo. Para saber qual é a parashá desta semana, abra o calendário."
    >
      <nav aria-label="Livros" style={{ ...S.muted, margin: "16px 0" }}>
        {ORDER.map((b, i) => (
          <span key={b}>
            {i > 0 && " · "}
            <a href={`#${i}`} style={{ color: "#F3D9A0" }}>{b}</a>
          </span>
        ))}
      </nav>
      {byBook.map((g, i) => (
        <section key={g.book} id={String(i)}>
          <h2 style={S.h2}>{g.book}</h2>
          {g.items.map((p) => {
            const c = (PARASHA_COMMENTS as Record<string, string[]>)[p.name];
            return (
              <article key={p.name} style={S.card}>
                <h3 style={S.h3}>
                  {p.name} <span style={S.heb}>{p.heb}</span>
                </h3>
                <p style={S.muted}>
                  <strong>Torá:</strong> {p.ref}
                  {p.haftara && <> · <strong>Haftará:</strong> {p.haftara}</>}
                  {p.brit && <> · <strong>Novo Testamento:</strong> {p.brit}</>}
                </p>
                {p.theme && <p style={{ margin: "6px 0", color: "#F3D9A0" }}>{p.theme}</p>}
                {c && <p style={{ margin: "6px 0" }}>{c[0]}</p>}
              </article>
            );
          })}
        </section>
      ))}
    </SeoLayout>
  );
}
