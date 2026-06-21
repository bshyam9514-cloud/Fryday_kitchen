# FryDay Kitchen 🍳

A one-page cloud kitchen website for FryDay Kitchen — built with a retro diner aesthetic.

## Features

- Interactive food icons (click to see dish details + order via WhatsApp)
- WhatsApp order button throughout the page
- QR code that opens WhatsApp directly
- Fully responsive (mobile-first)
- No frameworks — pure HTML, CSS, JS

## Files

```
fryday-kitchen/
├── index.html   ← Main page
├── style.css    ← All styles
├── script.js    ← Interactions, popup, QR
└── README.md
```

## Setup Before Deploying

1. **Update your WhatsApp number** in `script.js`:
   ```js
   const WHATSAPP_URL = 'https://wa.me/91XXXXXXXXXX?text=...';
   ```
   Replace `91XXXXXXXXXX` with your country code + number.

2. Also update the `href` links in `index.html` — search for `wa.me/919999999999` and replace all instances.

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "FryDay Kitchen launch"
git remote add origin https://github.com/YOUR_USERNAME/fryday-kitchen.git
git push -u origin main
```

Then go to **Settings → Pages → Source → main branch** in your GitHub repo.

## Connect Cloudflare + Custom Domain

1. Point your domain's nameservers to Cloudflare
2. In Cloudflare DNS, add a CNAME record: `www → YOUR_USERNAME.github.io`
3. In GitHub Pages settings, add your custom domain
4. Enable HTTPS in both GitHub and Cloudflare

---

Made with 🔥 for food lovers.
