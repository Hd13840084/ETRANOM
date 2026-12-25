# ربات تلگرام اترانوم — v1252 (مورد ۲۰)

کد آماده است: `functions/telegram.js` روی Cloudflare Pages در مسیر
`https://etranom.pages.dev/telegram` و ورود مینی‌اپ (Mini App؛ بازی داخل
تلگرام) با همان حساب بازی. دستورها: `/start`، `/help`، `/play`.

⚠️ توکن ربات را هرگز در چت نفرست و داخل مخزن نگذار. فقط در بخش امن
Cloudflare واردش کن.

## قدم‌های دقیق فعال‌سازی (یک بار، توسط ارون)

1. در تلگرام به **@BotFather** برو و بزن: `/newbot`
2. نام ربات: `ETRANOM | اترانوم`
3. نام کاربری یکتا انتخاب کن، مثلاً `EtranomGameBot` (باید به `bot`
   ختم شود؛ اگر گرفته بود، عدد اضافه کن).
4. BotFather یک توکن می‌دهد. آن را کپی کن، ولی اینجا نفرست.
5. در Cloudflare: پروژهٔ **etranom** ← **Settings** ←
   **Variables and secrets** ← محیط **Production** ← دو متغیر رمزنگاری‌شده
   (Encrypt) اضافه کن:
   - `TELEGRAM_BOT_TOKEN` = توکن BotFather
   - `TELEGRAM_WEBHOOK_SECRET` = یک رشتهٔ طولانی تصادفی که خودت می‌سازی
     (حروف و عدد، دست‌کم ۳۲ نویسه)
6. پروژه را یک بار دوباره Deploy کن تا متغیرها خوانده شوند.
7. وب‌هوک (Webhook؛ آدرس دریافت پیام ربات) را ثبت کن. این دستور را روی
   رایانهٔ خودت اجرا کن و `<TOKEN>` و `<SECRET>` را همان‌جا جایگزین کن
   (در چت نفرست):

```bash
curl "https://api.telegram.org/bot<TOKEN>/setWebhook" \
  -d "url=https://etranom.pages.dev/telegram" \
  -d "secret_token=<SECRET>" \
  -d 'allowed_updates=["message"]'
```

8. دستورهای ربات را ثبت کن:

```bash
curl "https://api.telegram.org/bot<TOKEN>/setMyCommands" \
  -H 'Content-Type: application/json' \
  -d '{"commands":[{"command":"start","description":"شروع و دکمه بازی"},{"command":"play","description":"ورود به بازی اترانوم"},{"command":"help","description":"راهنما"}]}'
```

9. دکمهٔ منوی چت را مینی‌اپ کن:

```bash
curl "https://api.telegram.org/bot<TOKEN>/setChatMenuButton" \
  -H 'Content-Type: application/json' \
  -d '{"menu_button":{"type":"web_app","text":"🎮 بازی","web_app":{"url":"https://etranom.pages.dev/?v=2026-12-25-etranom-v1252&tg=1"}}}'
```

10. در تلگرام ربات را باز کن، `/start` بزن و دکمهٔ «🎮 بازی اترانوم» را
    بزن. داخل بازی با همان ایمیل و رمز حساب بازی وارد شو؛ قهرمان و سیو
    همان قبلی است.

بررسی سلامت بدون توکن: باز کردن `https://etranom.pages.dev/telegram`
باید `configured:true` نشان دهد. تا وقتی قدم‌های بالا انجام نشده، ربات
زنده نیست و این را نباید انجام‌شده حساب کرد.
