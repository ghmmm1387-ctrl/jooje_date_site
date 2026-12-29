export async function onRequestPost({ request, env }) {
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });
  if (!env.BOT_TOKEN || !env.CHAT_ID) return reply(500, { error: "Server is not configured." });

  let data;
  try { data = await request.json(); } catch { return reply(400, { error: "Invalid JSON." }); }

  const clean = (value, max) => String(value ?? "").trim().slice(0, max);
  const forgiveness = clean(data.forgiveness, 30);
  const hug = clean(data.hug, 30);
  const date = clean(data.date, 20);
  const time = clean(data.time, 10);
  const place = clean(data.place, 120);
  if (!date || !time || !place) return reply(400, { error: "Missing fields." });

  // Plain text message; values are length-limited and no HTML parse mode is used.
  const message =
`💌 پاسخ جدید برای دعوتت

💗 بخشیدن: ${forgiveness || "ثبت نشده"}
🫂 بغل: ${hug || "ثبت نشده"}
📅 تاریخ: ${date}
⏰ ساعت: ${time}
📍 مکان: ${place}`;

  const telegramResponse = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.CHAT_ID, text: message })
  });
  if (!telegramResponse.ok) {
  const error = await telegramResponse.text();
  console.error("Telegram error:", telegramResponse.status, error);
  return reply(502, { error: "Telegram delivery failed." });
  }
}

export async function onRequestGet() {
  return new Response("Invitation API is ready.", { status: 200 });
}
