# Telegram v1385
Webhook hardened: configured only when token AND webhook secret exist; POST fails closed without secret; wrong secret 401; callback_query answered; Mini App URL points at v1385. Bot is NOT live until Eron creates it in BotFather and enters token+secret only in Cloudflare secure variables, then registers webhook. Never send token in chat/repo/logs.
