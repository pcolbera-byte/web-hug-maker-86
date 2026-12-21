import { createFileRoute, Link } from "@tanstack/react-router";
import { SeoLayout, seoHead, S } from "../seo/SeoLayout";

export const Route = createFileRoute("/conversor-calendario-hebraico")({
  head: () =>
    seoHead({
      path: "/conversor-calendario-hebraico",
      title: "Conversor de Data para o Calendário Hebraico (aniversário hebraico) | Moedim360",
      description:
        "Converta qualquer data para o calendário hebraico e descubra seu aniversário hebraico, o mês, a tribo de Israel e a parashá da semana em que você nasceu. Grátis.",
      crumb: "Conversor de datas",
    }),
  component: Page,
});

function Page() {
  return (
    <SeoLayout
      current="/conversor-calendario-hebraico"
      h1="Conversor de datas: calendário hebraico e aniversário hebraico"
      intro="Digite uma data do calendário comum e veja o dia, o mês e o ano hebraicos correspondentes. Na opção “Meu Aniversário Hebraico” você descobre também a tribo de Israel ligada ao seu mês de nascimento e a parashá da semana em que nasceu."
    >
      <p style={{ margin: "20px 0" }}>
        <a href="/?tab=converter" style={{ background: "#D49414", color: "#082848", fontWeight: 700, padding: "12px 22px", borderRadius: 10, textDecoration: "none", display: "inline-block" }}>
          Abrir o conversor
        </a>
      </p>
      <h2 style={S.h2}>Como funciona</h2>
      <ul>
        <li><strong>Dia hebraico:</strong> o dia começa ao pôr do sol. Quem nasceu depois do pôr do sol tem como data hebraica a do dia seguinte.</li>
        <li><strong>Mês hebraico:</strong> os meses seguem o ciclo lunar e começam no Rosh Chodesh. O primeiro mês é Nisan.</li>
        <li><strong>Ano hebraico:</strong> conta-se a partir da criação do mundo, por isso o número é maior que o do ano comum (por exemplo, 5787).</li>
        <li><strong>Anos bissextos:</strong> alguns anos têm um mês extra, Adar II, para manter os meses alinhados às estações.</li>
      </ul>
      <h2 style={S.h2}>Parashá da semana de nascimento</h2>
      <p>
        A parashá do nascimento é a porção da Torá lida no Shabat da semana (de domingo a sábado) em que a pessoa nasceu. Ela depende do ano
        hebraico, porque a distribuição das porções muda de um ano para outro. O conversor usa o ano real do seu nascimento.
      </p>
      <h2 style={S.h2}>Tribo de Israel</h2>
      <p>
        Na tradição do Sefer Yetzirah, cada mês hebraico está ligado a uma tribo de Israel, a uma letra e a uma pedra do peitoral do sumo
        sacerdote. O conversor mostra essa ligação para o mês do seu aniversário hebraico. Veja os <Link to="/rosh-chodesh" style={{ color: "#F3D9A0" }}>12 meses</Link> e as <Link to="/festas-biblicas" style={{ color: "#F3D9A0" }}>festas bíblicas</Link>.
      </p>
    </SeoLayout>
  );
}
