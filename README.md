# Detailing Maniacs — website redesign

Redesign of [detailingmaniacs.ro](https://www.detailingmaniacs.ro/) prepared by Northstack Technologies.
Built with [Astro](https://astro.build) as a fast static site. All content is in Romanian and all URLs match the
current WordPress site (e.g. `/polish-auto-profesional-bucuresti/`, `/contact/`).

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the production build
npm run check    # type and template checks
```

## Where things live

| What | File |
| --- | --- |
| Business details, navigation, reviews, blog links | `src/data/site.ts` |
| Services, prices, packages, FAQs | `src/data/services.ts` |
| Privacy policy text | `src/data/privacy.ts` |
| Design tokens and base styles | `src/styles/global.css` |
| Photos (optimised automatically to AVIF/WebP) | `src/assets/img/` |
| Videos (loaded only when the visitor presses play) | `public/video/` |

Prices are edited in one place (`services.ts`) and flow to the service index, service pages and package tables.
Current promotions (−15% polish Level 2–4, −10% interior) are the `promo` fields on those two services. Remove a
`promo` field to end the offer.

## Content sources

Everything is taken from the live site in October 2026: business name, logo, address, phone, WhatsApp, e-mail,
company data, services, prices, package contents, FAQs, Google reviews (with links to each review), photos and videos.
Nothing was invented. Where the live site has no price, the page says "Deviz după evaluare".

Blog thumbnails are the client's existing blog images. Several of them are stock photos, so they appear only on the
blog listing and never represent the client's work.

## Needs the client's input or an integration before launch

1. **Booking form backend.** The WordPress/Elementor form can't run on a static site. Set
   `PUBLIC_FORM_ENDPOINT` (see `.env.example`) to any endpoint that accepts a FormData POST: Formspree, Basin,
   a small PHP mailer on the current hosting, etc. Until it's set, the form sends the filled-in request as a
   WhatsApp message to 0738 368 842. That path works, but it isn't silent e-mail delivery.
2. **Opening hours.** These aren't published on the current site, so they're omitted. Add them to `site.ts`
   (and to the structured data in `src/layouts/Base.astro`) once confirmed.
3. **Blog articles.** The blog page links to the existing article URLs. If WordPress is switched off, the six
   articles must be migrated (Astro content collections) or kept on a subdomain.
4. **Newsletter.** The current site has a newsletter field. It's not included here because it needs a mailing-list
   provider.
5. **Privacy policy.** Kept verbatim from the current site. It cites Law 677/2001, which has been repealed, so a
   legal review is recommended. A cookie notice will be needed only if analytics or marketing scripts are added (the
   site currently sets no cookies; the Google map loads only on request).
6. **Colantare levels.** The live site lists four price levels per size class without naming them. They're shown
   as Level 1–4 with a note that the final price depends on the film and finish chosen. Confirm the names with the
   client.
7. **Videos.** The four videos come from the current site and total about 35 MB. Re-encoding them to 1080p
   H.264/WebM would make them noticeably lighter.
