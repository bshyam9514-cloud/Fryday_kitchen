# FryDay Kitchen 🍳

A one-page cloud kitchen website for FryDay Kitchen — built with a retro diner aesthetic.

## Features

- Interactive food icons (click to see dish details + order via WhatsApp) — now 8 categories including Momos & Mojito
- WhatsApp order button throughout the page
- QR code that opens WhatsApp directly
- Custom logo
- Privacy Policy, Terms & Conditions, Refund Policy, and Contact/About pages
- Fully responsive (mobile-first)
- No frameworks — pure HTML, CSS, JS

## Files

```
fryday-kitchen/
├── index.html            ← Main page
├── contact.html          ← Contact / About page
├── privacy-policy.html   ← Privacy Policy
├── terms.html            ← Terms & Conditions
├── refund-policy.html    ← Refund / Cancellation Policy
├── style.css             ← All styles
├── script.js             ← Interactions, popup, QR
├── assets/
│   └── logo.png           ← Your logo
└── README.md
```

## Before You Deploy — Update These Placeholders

1. **Contact page** (`contact.html`) — replace the placeholder address, email, and hours with your real details.
2. **WhatsApp number** — already set to `917845645254` across the site. If this changes, update it in:
   - `script.js` (`WHATSAPP_URL`)
   - `index.html` and `contact.html` (search for `wa.me/917845645254`)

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
