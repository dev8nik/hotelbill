# Hotel Bill For Claim - Next.js site

Lightweight Next.js (App Router, plain CSS, only `nodemailer` as extra dependency).

## Run
```
npm install
# open .env.local and put in your real values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Quote email
Every form submit (home page + /contact) emails you:
- Name, mobile, email, hotel, dates, amount
- CUSTOMER DEVICE & LOCATION INFORMATION: IP, city/state/country, ISP, browser, OS, device type/model, screen, language, timezone
- VISITOR JOURNEY: first visit time, landing page, referrer, and the last 15 page URLs visited on your site (with time)

Page history is saved in the visitor's browser (`components/PageTracker.js`) and sent with the form.
Location comes from Vercel/Cloudflare headers, or a free IP lookup (ipwho.is) on other hosts.

Gmail: turn on 2-step verification, create an App Password, use it as SMTP_PASS.
On Vercel add the same variables under Project Settings > Environment Variables.

## Spam protection
Built in (`lib/spam.js`): hidden trap field, signed form ticket, minimum fill time, link blocking, and limits per visitor / mobile / email / total.
No CAPTCHA and no setup needed.

## Photos
All photos are in `public/images/`; their alt text is in `components/Photos.js`.
To use your own, replace the file (same name) and update the alt text there.

Photos are free to use under the Unsplash License (credit is optional):
- `hotel-building-exterior.jpg` (also the WhatsApp / Facebook link preview) - Carolina Munemasa - unsplash.com/photos/Jfu5byk0pnE
- `hotel-room-bed.jpg` - Vojtech Bruzek - unsplash.com/photos/Yrxr3bsPdS0
- `hotel-lobby-reception.jpg` - Maverick Frame (3D render) - unsplash.com/photos/-l1mdvHjaR4
- `hotel-claim-paperwork.jpg` - Jakub Zerdzicki - unsplash.com/photos/LNnmSumlwO4

## Editing content
- Home, FAQ and shared text: `lib/content.js`, `app/page.js`
- Service pages: `lib/services.js`
- City pages: `lib/cities.js`
- Blog posts: `lib/blog.js` (copy an entry to add a post; the page and sitemap update by themselves)
- Phone, email, WhatsApp, address and domain: `.env.local`. If the office address changes, also update it in `app/layout.js`.
