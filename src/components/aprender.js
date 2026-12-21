// Conteúdo da aba Aprender (em português). Cada tópico: { id, icon, title, body: [parágrafos], ref }.
// Os textos explicam o calendário bíblico de forma simples, com as passagens da Escritura.
export const LEARN_TOPICS = [
  { id: "dia", icon: "🌇", title: "Quando começa o dia?",
    body: [
      "No calendário bíblico o dia vai de um pôr do sol ao outro. A Escritura diz: “houve tarde e manhã, o primeiro dia” (Gn 1:5), e sobre o Shabat: “de tarde a tarde celebrareis o vosso Shabat” (Lv 23:32).",
      "Por isso o Shabat começa na sexta-feira ao pôr do sol e termina no sábado ao pôr do sol. No app, o dia hebraico muda às 18h, para acompanhar esse ritmo.",
    ], ref: "Gn 1:5; Lv 23:32" },
  { id: "shabat", icon: "🕯️", title: "O Shabat",
    body: [
      "O Shabat é o sétimo dia da semana, de descanso e santificação. Deus descansou no sétimo dia da criação e o abençoou (Gn 2:2-3). Os Dez Mandamentos pedem: “lembra-te do dia de Shabat para o santificar” (Êx 20:8).",
      "Levítico 23 abre a lista dos tempos determinados com o Shabat: ele é o primeiro dos moedim e acontece toda semana.",
    ], ref: "Gn 2:2-3; Êx 20:8-11; Lv 23:3" },
  { id: "lua", icon: "🌙", title: "A lua nova e o Rosh Chodesh",
    body: [
      "Rosh Chodesh quer dizer “cabeça do mês”: é o primeiro dia de cada mês hebraico, marcado pela lua nova. O mês dura 29 ou 30 dias, o tempo de um ciclo lunar.",
      "O Salmo 104:19 diz que Deus fez a lua “para marcar as estações” (em hebraico, moadim). A Torá prevê ofertas especiais no início de cada mês (Nm 28:11-15).",
    ], ref: "Nm 28:11-15; Sl 104:19" },
  { id: "ano", icon: "📅", title: "O ano bíblico e o ano civil",
    body: [
      "O primeiro mês do ano bíblico é Nisan, o mês da saída do Egito: “este mês vos será o princípio dos meses” (Êx 12:2). A contagem dos meses e das festas parte dele.",
      "O ano civil, porém, muda de número em Tishrei, no Yom Teruah (Rosh Hashaná). Por isso o ano de 5787, por exemplo, começa no outono, em Tishrei, mas o primeiro mês continua sendo Nisan.",
      "O ano hebraico conta desde a criação do mundo. Para estimar, some cerca de 3760 ao ano do calendário comum.",
    ], ref: "Êx 12:2; Lv 23:24" },
  { id: "bissexto", icon: "➕", title: "Ano bissexto e Adar II",
    body: [
      "Doze meses lunares são mais curtos que um ano solar. Para manter as festas nas estações certas (Pessach na primavera, Sucot no outono), o calendário hebraico acrescenta um mês extra em 7 de cada 19 anos.",
      "Esse mês extra é o Adar II, que vem depois de Adar. Nesses anos, Purim é celebrado em Adar II.",
    ], ref: "" },
  { id: "moedim", icon: "🎺", title: "Os Moedim: as festas do Eterno",
    body: [
      "Moedim quer dizer “tempos determinados”. Em Levítico 23 o Eterno chama as suas festas de “convocações santas”.",
      "Na primavera: Pessach, os Pães Ázimos, as Primícias e Shavuot. No outono: Yom Teruah, Yom Kipur e Sucot, com o Oitavo Dia (Shemini Atzeret).",
      "Chanucá e Purim não estão na Torá, mas são celebradas por tradição. Yeshua esteve em Jerusalém na Festa da Dedicação, Chanucá (Jo 10:22).",
    ], ref: "Lv 23; Jo 10:22" },
  { id: "torah", icon: "📜", title: "A Torá e as 54 parashot",
    body: [
      "A Torá, os cinco livros de Moisés, é dividida em 54 porções semanais chamadas parashot. Lê-se uma a cada Shabat, e em alguns anos duas porções são lidas juntas.",
      "Junto com a parashá lê-se a haftará, uma passagem dos Profetas ligada ao tema. O ciclo termina e recomeça na festa de Simchat Torá, no outono.",
      "Para estudar um pouco por dia, a parashá pode ser dividida em sete leituras (aliyot), uma para cada dia da semana. É o que a aba Parashat mostra.",
    ], ref: "Dt 31:9-13" },
  { id: "tribos", icon: "💎", title: "Os meses, as tribos e as pedras",
    body: [
      "O sumo sacerdote usava um peitoral com 12 pedras, e em cada pedra estava gravado o nome de uma tribo de Israel (Êx 28:15-21).",
      "Na tradição do Sefer Yetzirah, cada um dos 12 meses está ligado a uma tribo, a uma letra hebraica, a um sentido e a uma pedra. Essa associação é uma tradição de estudo, e não um texto bíblico. Você a vê na aba Tribos e no Rosh Chodesh.",
    ], ref: "Êx 28:15-21" },
  { id: "conversao", icon: "🔄", title: "Calendário hebraico e calendário comum",
    body: [
      "O calendário comum é solar. O hebraico é lunissolar. Por isso as festas caem em datas diferentes do calendário comum a cada ano, embora estejam sempre na mesma data hebraica.",
      "Para saber a data hebraica de qualquer dia, ou o seu aniversário hebraico, use o Conversor de datas.",
    ], ref: "" },
];

export const GLOSSARY = [
  ["Moed / Moedim", "“Tempo determinado” / “tempos determinados”: as festas do Eterno (Lv 23)."],
  ["Shabat", "O sétimo dia, de pôr do sol a pôr do sol."],
  ["Rosh Chodesh", "“Cabeça do mês”: o primeiro dia de cada mês hebraico, na lua nova."],
  ["Yom Teruah", "Dia do toque do shofar, em 1º de Tishrei. Também chamado de Rosh Hashaná."],
  ["Torá", "Os cinco livros de Moisés: Gênesis, Êxodo, Levítico, Números e Deuteronômio."],
  ["Parashá (parashot)", "Porção semanal da Torá lida a cada Shabat."],
  ["Haftará", "Leitura dos Profetas que acompanha a parashá."],
  ["Aliyá (aliyot)", "Cada uma das sete leituras em que a parashá é dividida."],
  ["Tishrei, Nisan…", "Nomes dos meses hebraicos. Nisan é o primeiro mês do ano bíblico."],
  ["Yeshua HaMashiach", "Jesus, o Messias, em hebraico."],
];
