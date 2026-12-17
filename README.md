# Kabab Station website (frontend demo)
## Photos and logo
Put files in `assets/logo/logo.png` (official logo) and `assets/images/`:
hero.jpg, story.jpg, kebab.jpg, ramen.jpg, biryani.jpg, chinese.jpg, g1.jpg ... g5.jpg
(landscape, under ~300 KB each, JPG/WebP). Missing photos show a dark placeholder.
No file editing needed: open `/admin/` > Photos / Menu / Website settings to upload from your device (demo mode: saved in that browser only).
## Phone / WhatsApp
Set `whatsapp` (format 8801XXXXXXXXX) in `assets/js/config.js`, or in Admin > Website settings.
## Deploy
Push the folder to GitHub, import in Vercel (no build step, framework: Other).
## Supabase later
All data goes through `Data.*` in `assets/js/data.js`. Swap those functions for Supabase calls and move image upload to Supabase Storage.
Add real auth to `/admin/` before launch: it has no login in this demo.
