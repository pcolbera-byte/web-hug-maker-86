# Notificações push do Moedim360 (site)

O site envia notificações mesmo com o navegador fechado. Elas funcionam assim:

1. O usuário ativa as notificações em **Explorar > Configurações**. O navegador cria uma inscrição push.
2. A inscrição, as preferências, o fuso horário e a localização aproximada (arredondada a ~1 km) são guardados no Upstash Redis, em `/api/push-subscribe`.
3. A cada 5 minutos um agendador chama `/api/push-tick`. O servidor calcula o que vence e envia (`api/_lib/regras.js`).

## O que é enviado

| Tipo | Quando |
|---|---|
| Versículo do dia | Todo dia, 7h (pela data hebraica) |
| Shabat — chamas | Sexta, 30 min antes do acendimento (pôr do sol − 18 min) |
| Havdalá | Sábado, 30 min antes da Havdalá real (Sol 8,5° abaixo do horizonte, "3 estrelas") |
| Parashá do dia | Todo dia, 18h30 (aliá do dia hebraico que começou) |
| Festas | 7 dias, 3 dias e na véspera (9h) |
| Rosh Chodesh | Na véspera (9h) |

Os horários de Shabat usam a localização salva (aba Shabat, “Usar minha localização”). Sem localização, usa São Paulo.

## Configuração (uma vez)

1. **Chaves VAPID.** No computador, rode `npx web-push generate-vapid-keys` e guarde as duas chaves.
2. **Armazenamento.** Vercel > projeto > Storage > Marketplace > **Upstash Redis** (plano grátis) > conectar ao projeto. Isso cria as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_*`).
3. **Variáveis de ambiente** (Settings > Environment Variables, Production):
   - `VAPID_PUBLIC_KEY` = chave pública
   - `VAPID_PRIVATE_KEY` = chave privada (nunca compartilhe)
   - `CRON_SECRET` = uma senha longa qualquer
   Depois faça **Redeploy**.
4. **Agendador.** Em cron-job.org (grátis), crie um job:
   - URL: `https://www.moedim360.com/api/push-tick`
   - Intervalo: a cada 5 minutos
   - Cabeçalho: `Authorization: Bearer <o CRON_SECRET>`
   O Vercel Cron do plano Hobby só roda 1 vez por dia, por isso o agendador é externo.
5. **Teste.** Ative as notificações no site; confira no Upstash (Data Browser) uma chave `sub:...`. Rodar o job manualmente retorna `{"inscritos":N,"enviadas":...}`.

## Observações

- iPhone: só funciona com o site adicionado à Tela de Início (iOS 16.4 ou mais).
- Os textos das notificações estão em português.
- Atualize a política de privacidade: o site passa a guardar o fuso horário e a localização aproximada de quem ativa as notificações.
