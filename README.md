# PF Poultry Farm

A responsive poultry, egg, hatching and day-old chick website for PF Poultry Farm in Nyanga, Zimbabwe.

Website: https://andrewmadume.github.io/pf-poultry-farm/

Secure administration and enquiry API: https://pf-poultry-farm-nyanga.the-tasseoma-1204.chatgpt.site

## Features

- Eight customer pages, mobile navigation and a custom gold-and-brown logo concept.
- Searchable catalogue, categories, product detail dialogs and configurable independent retail/wholesale prices.
- Multi-product quotation basket, quantities, collection/delivery preferences and validated contact details.
- Persistent D1 enquiry records, rate limiting, a spam honeypot and clear email-delivery status.
- Server-authorized administrator dashboard for products, images, prices, categories, availability, enquiries, notes and site content.
- R2 image uploads, filterable gallery and keyboard-accessible lightbox.
- Hatching service and 1-day-old chick enquiries with preferred dates in the instructions field.
- Page metadata, sitemap, robots file and verified-information-only local business structured data.

## Hosting

The full application uses Vinext, React, Cloudflare Workers, D1 and R2 through Sites. GitHub stores the source. GitHub Pages alone does not run the database, protected admin routes or server-side email delivery. GitHub Pages hosts the customer-facing website from the docs folder. The existing Sites deployment provides the enquiry API, database and secure administration. Only the andrewmadume.github.io origin is allowed to use the cross-origin public enquiry API, without authenticated cookies.

Source changes in this repository do not automatically deploy to Sites. Build, synchronize the exact source to the Site source repository, and save/deploy a version through Sites. Preserve `.openai/hosting.json` and the `sites()` integration in Vite.

## GitHub Pages publication

Run `npm run build:pages` to generate the `docs` folder, then commit the source and generated files to `main`. In repository Settings > Pages, select Deploy from a branch, `main`, and `/docs`. GitHub publishes the compiled static files automatically when `docs` changes. The build generates a real HTML file for each route, project-relative assets, a sitemap, robots.txt and `.nojekyll`. The secure admin link opens the backend on its own origin.

## Local setup

Use Node 22.13 or newer. Run `npm run install:ci`, then `npm run build`.

Apply the schema to the local database:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_known_terrax.sql
```

Run `npm run dev`. Open the printed local URL. Local sign-in is simulated only on loopback; production uses Sites-managed ChatGPT identity.

## Business configuration

Business contact details are deliberately blank. Initial product prices and minimum quantities are unset; availability is enquiry-only. No certifications, farm history, production figures, stock counts, social handles or contact numbers are invented.

Set the following **server environment settings** through the hosting controls:

- `ADMIN_EMAILS`: comma-separated approved administrator email addresses. The dashboard remains locked until this is configured. Sign in at `/admin` with an approved ChatGPT account. Public visitors cannot read enquiries or change products.
- `FARM_EMAIL`: recipient for business enquiries. Alternatively set the public business email in the administrator dashboard. The source placeholder is `FARM_EMAIL = "EMAIL_TO_BE_PROVIDED"` in `app/config.ts`.
- `RESEND_API_KEY`: secret email-provider key.
- `MAIL_FROM`: a sender address verified with the email provider.

Never put the provider key in frontend code or public business settings. Without valid recipient and mail service settings, enquiries are saved and the UI explicitly says no email was sent. If provider delivery fails, the saved enquiry remains available to administrators.

In the dashboard, configure phone, international-format WhatsApp number, physical address, social URLs, prices, product units, packaging, egg sizes, eggs per tray, minimum wholesale quantities, actual availability and confirmed farming practices. Default currency is USD. There are no automatic discounts or payments.

Only publish confirmed product availability. Delivery coverage and order acceptance require farm confirmation. Administrators should periodically remove enquiry records according to an agreed retention policy. The product-delete action hides records rather than deleting enquiry history.

## Photography

Stock photographs are illustrative and are not actual PF Poultry Farm photographs. Replace them with authentic farm images in the dashboard. Do not mark stock images as authentic. A chick photograph illustrates the offering and does not verify the exact age or breed of chicks sold.

Stock sources from Unsplash: photo IDs `1548550023-2bdb3c5beed7` (chickens), `1506976785307-8732e854ad03` (eggs), `1574672280600-4accfa5b6f98` (turkey serving inspiration), `1555852095-64e7428df0fa` (duck), `1592486073361-e99c2821f475` (guinea fowl), and `1531155179084-3e1f15110922` (young chicks, Jason Leung).

## Validation

Use `npx tsc --noEmit` and `npm run build`. Local browser checks cover product category filtering, day-old chick selection, a 50-chick quote saved in D1 with honest email-unavailable confirmation, gallery lightbox, and responsive layouts. Local test enquiry records do not deploy to the production database.
