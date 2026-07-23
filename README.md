<div align="center">

# PagoClaro

**Stop chasing payments.**

Marketing site for PagoClaro — a payment-collection tool for small businesses that sends
WhatsApp reminders, collects receipts instantly, and shows you at a glance who has paid and who hasn't.

[**→ Live site**](https://pago-claro.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

![PagoClaro landing page](./landingpage.png)

</div>

---

## What PagoClaro solves

Kindergartens, landlords and small service businesses in Argentina still track payments in a WhatsApp group and a spreadsheet. Someone has to remember who owes what, chase them one by one, and squint at a photo of a bank transfer to confirm it arrived.

PagoClaro puts that on rails:

| Role | What they get |
|---|---|
| **Business owner** | Sees who paid and who didn't; sends reminders in one click |
| **Parent / tenant** | Gets a WhatsApp reminder, uploads the receipt on the spot |
| **Accountant / assistant** | Income and overdue reports without living inside Excel |

This repository is the public landing page: positioning, how it works, pricing, and a WhatsApp CTA that opens a pre-filled conversation.

---

## Built with

- **Next.js** with the pages router
- **Tailwind CSS** for styling
- **Framer Motion** + a custom `ScrollAnimationWrapper` for scroll-triggered reveals
- **next/image** for image optimization
- **react-scroll** for smooth anchor navigation and active-section highlighting
- **GitHub Actions** running tests on every push
- Deployed on **Vercel**

## Structure

```
components/
├── Layout/     Header, Footer, scroll-animation wrapper
├── Hero.js     Headline, social proof counters, primary CTA
├── Feature.js  Product capabilities
├── HowItWorks.js
├── Roles.js    Value proposition per user type
├── Pricing.js
├── Testimoni.js
└── SeoHead.js  Meta tags and Open Graph
pages/
└── index.js    Single-page composition
```

## Run it locally

```bash
git clone https://github.com/jorgepassetti/pago-claro.git
cd pago-claro
npm install
npm run dev
```

Open http://localhost:3000.

---

## Credits

The initial layout was adapted from the open-source [next-landing-vpn](https://github.com/naufaldi/next-landing-vpn) template by [Faldi](https://github.com/naufaldi), then rewritten for PagoClaro's content, structure and flows. Released under the MIT license.

<div align="center">
Built by <a href="https://github.com/jorgepassetti">Jorge Passetti</a> · Córdoba, Argentina
</div>
