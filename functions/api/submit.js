export async function onRequestPost({ request, env }) {
const headers = {
"Content-Type": "application/json; charset=utf-8"
};
const reply = (status, body) =>
new Response(JSON.stringify(body), { status, headers });
try {
if (!env.BOT_TOKEN || !env.CHAT_ID) {
console.error("Missing BOT_TOKEN or CHAT_ID");
return reply(500, { ok: false, error: "Server is not configured." });
}
let data;

try {
  data = await request.json();
} catch {
  return reply(400, { ok: false, error: "Invalid JSON." });
}

const clean = (value, max) =>
  String(value ?? "").trim().slice(0, max);

const forgiveness = clean(data.forgiveness, 30);
const hug = clean(data.hug, 30);
const date = clean(data.date, 20);
const time = clean(data.time, 10);
const place = clean(data.place, 120);

if (!date || !time || !place) {
  return reply(400, { ok: false, error: "Missing fields." });
}

const message = `💌 پاسخ جدید برای دعوتت
💗 بخشیدن: ${forgiveness || "ثبت نشده"}
🫂 بغل: ${hug || "ثبت نشده"}
📅 تاریخ: ${date}
⏰ ساعت: ${time}
📍 مکان: ${place}`;
let telegramResponse;

try {
  telegramResponse = await fetch(
    `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        text: message
      })
    }
  );
} catch (error) {
  console.error("Telegram connection failed:", error);
  return reply(502, {
    ok: false,
    error: "Connection to Telegram failed."
  });
}

let telegramResult;

try {
  telegramResult = await telegramResponse.json();
} catch {
  return reply(502, {
    ok: false,
    error: "Invalid Telegram response."
  });
}

if (!telegramResponse.ok || !telegramResult.ok) {
  console.error(
    "Telegram rejected request:",
    telegramResponse.status,
    telegramResult.description || "Unknown error"
  );

  return reply(502, {
    ok: false,
    error: "Telegram delivery failed."
  });
}

return reply(200, { ok: true });
} catch (error) {
console.error("Submit function error:", error);
return reply(500, {
  ok: false,
  error: "Internal server error."
});
}
}
export async function onRequestGet() {
return new Response("Invitation API is ready.", {
status: 200
});
}
