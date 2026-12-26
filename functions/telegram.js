/* v1385 item 20 Telegram bot (Eron approved build).
   Webhook only: /start, /help, /play answer with a Mini App
   (web_app) button opening the same game; the player signs in
   inside with the SAME game account (email + password), so hero,
   save and progress are identical. The bot token and webhook
   secret live ONLY in Cloudflare Pages environment secrets
   (TELEGRAM_BOT_TOKEN / TELEGRAM_WEBHOOK_SECRET) -- never in
   chat, never in this repo, never logged. Without the token the
   endpoint honestly reports not-configured and sends nothing. */
const DEFAULT_GAME_URL =
  'https://etranom.pages.dev/?v=2026-12-26-etranom-v1412&tg=1';

function gameUrl(env) {
  const u = env && env.TELEGRAM_GAME_URL;
  return typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u)
    ? u : DEFAULT_GAME_URL;
}

function commandOf(text) {
  const m = /^\/(start|help|play)(?:@[A-Za-z0-9_]+)?(?:\s|$)/i
    .exec(String(text || '').trim());
  return m ? m[1].toLowerCase() : '';
}

function replyFor(command, url) {
  const play = {
    text: '⚔️ اترانوم آماده است.\n' +
      'با دکمهٔ زیر وارد بازی شو و با همان حساب بازی خودت ' +
      '(ایمیل و رمز) وارد شو تا قهرمان و سیوت همان قبلی باشد.',
    reply_markup: { inline_keyboard: [[
      { text: '🎮 بازی اترانوم', web_app: { url } },
    ], [
      { text: '🌐 باز کردن در مرورگر', url },
    ]] },
  };
  if (command === 'help') {
    return {
      text: '📜 راهنمای اترانوم\n' +
        '/play — ورود به بازی\n' +
        '/start — شروع و دکمهٔ بازی\n' +
        '/help — همین راهنما\n\n' +
        'حساب بازی همان حساب سایت است؛ قهرمان، سکه و پیشرفتت ' +
        'در تلگرام و مرورگر یکی است.',
      reply_markup: play.reply_markup,
    };
  }
  if (command === 'play') return play;
  return {
    text: '🏰 به اترانوم خوش آمدی!\n' +
      'دنیای تاریک خاکستر منتظر توست. با دکمهٔ زیر وارد شو؛ ' +
      'با همان حساب بازی خودت وارد شو تا قهرمانت ادامه پیدا کند.',
    reply_markup: play.reply_markup,
  };
}

async function sendMessage(token, chatId, payload) {
  const r = await fetch(
    'https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, ...payload }),
    });
  return r.ok;
}

export async function onRequest(context) {
  const { request, env } = context;
  const json = (status, body) => new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
  const token = env && env.TELEGRAM_BOT_TOKEN;
  if (request.method === 'GET') {
    return json(200, {
      ok: true, service: 'etranom-telegram',
      configured: !!(token && env && env.TELEGRAM_WEBHOOK_SECRET),
      commands: ['/start', '/help', '/play'],
    });
  }
  if (request.method !== 'POST') return json(405, { ok: false });
  if (!token || !(env && env.TELEGRAM_WEBHOOK_SECRET)) return json(503, { ok: false, configured: false });
  const secret = env && env.TELEGRAM_WEBHOOK_SECRET;
  if (request.headers.get('x-telegram-bot-api-secret-token') !== secret) {
    return json(401, { ok: false });
  }
  let update;
  try { update = await request.json(); } catch {
    return json(400, { ok: false });
  }
  const cb = update && update.callback_query;
  if (cb && cb.id) {
    try {
      await fetch('https://api.telegram.org/bot' + token + '/answerCallbackQuery', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ callback_query_id: cb.id }),
      });
    } catch { return json(502, { ok: false }); }
    return json(200, { ok: true });
  }
  const msg = update && (update.message || update.edited_message);
  const chatId = msg && msg.chat && msg.chat.id;
  if (!chatId) return json(200, { ok: true, ignored: true });
  const command = commandOf(msg.text);
  const payload = replyFor(command || 'help', gameUrl(env));
  try {
    await sendMessage(token, chatId, payload);
  } catch {
    return json(502, { ok: false });
  }
  return json(200, { ok: true });
}

export const __telegram1385 = { commandOf, replyFor, gameUrl };
