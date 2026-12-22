# HotelBill - Next.js site

Lightweight Next.js (App Router, plain CSS, only `nodemailer` as extra dependency).

## Run
```
npm install
cp .env.example .env.local   # fill in SMTP + MAIL_TO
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

## Replace images
- Hero: `public/images/hero-hotel.svg` (swap for your photo and update the path in `app/globals.css` `.hero-art`)
- Room: `public/images/room.svg` (`.gen-room` in the same file)
- Contact details: `lib/site.js`

## Using your own photos
Drop these files into `public/images/` (any that are missing fall back to the built-in illustration / initials):
- `hero-hotel.jpg` - hero hotel photo (about 1600x1000)
- `room.jpg` - hotel room photo behind the invoice (about 1200x800)
- `user-1.jpg`, `user-2.jpg`, `user-3.jpg` - square testimonial photos (about 200x200)

## Editing content
All page text (services, FAQ, stats, Pune areas, etc.) is in `lib/content.js`. The stats ("10,000+ bills", "4.9/5") are sample numbers - replace them with your real ones.
Phone, email, WhatsApp and address are in `lib/site.js`.
