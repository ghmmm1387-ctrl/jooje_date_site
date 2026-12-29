# Jooje Date invitation site

## What this does
- Serves the pink Persian invitation page.
- When the visitor submits date, time and place, sends the answers to your Telegram bot.
- The bot token is stored as a Cloudflare Pages secret, not in the webpage.

## Before publishing
1. In Telegram, open **BotFather** and revoke the token that was accidentally shared in chat. Generate/use a fresh token. Do not put the new token in `index.html`, GitHub, or a public message.
2. Open your new bot `https://t.me/JoojeDateBot` and press **Start** from the Telegram account that should receive notifications.
3. Find your Telegram numeric chat ID. One simple way is to message `@userinfobot` from that same account and note the numeric ID. Do not share it publicly.

## Deploy with Cloudflare Pages
1. Create a Cloudflare account and open Workers & Pages → Create → Pages → Upload assets (Direct Upload).
2. Upload the contents of this folder: `index.html` and the `functions` folder. Keep the `functions/api/submit.js` folder structure intact. If the dashboard's upload flow does not support Pages Functions, create a Git repository and connect it to Pages instead; use the project root as the build directory and no build command.
3. In the Pages project, open Settings → Variables and Secrets → Add.
   - Name: `BOT_TOKEN` ; value: your newly rotated BotFather token. Mark it as a secret.
   - Name: `CHAT_ID` ; value: your numeric Telegram chat ID.
4. Redeploy the Pages project after adding the variables.
5. Open the public `pages.dev` address and test a submission. You should receive the message in Telegram.

## Important
- Never share the bot token. If exposed, revoke it with BotFather and replace the `BOT_TOKEN` secret.
- This simple version sends notifications only; it does not save responses in a database.
- The page intentionally keeps the "No" buttons visible and usable. A refusal should remain a real choice.
- Anyone with the public link can submit the form. Share it only with the intended recipient. For a public/high-traffic site, add rate limiting and abuse protection.
