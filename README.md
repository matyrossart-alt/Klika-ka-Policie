# Klikačka k přijímačkám

Offline webová aplikace (PWA) na trénink psychotestů a fyzických testů k Policii ČR.

- `questions.js` – otázky (první možnost je vždy správná) a scénáře na paměť
- `app.js` – aplikace; `sw.js` – offline cache (při změně zvyš `V`)
- Nasazení: Cloudflare Workers se statickými soubory (`wrangler.jsonc`), `npx wrangler deploy`

Fyzické testy podle https://nabor.policie.gov.cz/posouzeni-fyzicke-zpusobilosti-uchazece
Písmo Barlow (SIL Open Font License, viz fonts/OFL-LICENSE.txt).
