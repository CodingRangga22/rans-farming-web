# Rans Farming — Web Dashboard

Standalone web app for the Rans Farming Solana meme-coin screening bot.

- **Design:** full web dashboard (not a Telegram mini app), dark green / mint Rans branding.
- **Data:** live snapshot from the bot's Cloudflare Worker bridge
  (`https://rans-farming-api.rwardana040902.workers.dev/data`, refreshed every minute on the page).
- **Wallet:** Connect Wallet button (Phantom / Solflare) — read-only and non-custodial.
  The page never holds private keys and never signs transactions; any trade is
  signed by the owner inside their own wallet app.
- **Hosting:** GitHub Pages serves this static page; the data bridge stays on Cloudflare Workers.

Screening only, not financial advice. Meme coins can go to zero.
