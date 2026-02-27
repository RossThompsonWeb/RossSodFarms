# Website Template

Production-ready Astro + Tailwind CSS template for rapid client site creation. One config file, reusable sections, Netlify-ready.

**Stack:** Astro (latest), Tailwind CSS, TypeScript. **Deploy:** Netlify. **Version:** GitHub.

---

## Create a new client site in ~10 minutes

1. **Copy this repo** (Use as template, or clone and rename.)
2. **Install:** `npm install`
3. **Edit one file:** `src/config/site.config.ts` — brand name, tagline, logo paths, colors, fonts, nav, socials, contact, services, testimonials, FAQs, and `homeSections` order.
4. **Replace assets:** Add your logo to `public/` (e.g. `logo.svg`), favicon, and `public/og-default.png` (1200×630) for social sharing.
5. **Run locally:** `npm run dev` — open http://localhost:4321
6. **Build:** `npm run build`
7. **Deploy:** Connect the repo to Netlify; build command `npm run build`, publish directory `dist`.

---

## Where to edit branding and content

**Single source of truth:** `src/config/site.config.ts`

- **Brand:** `brand.name`, `brand.tagline`, `brand.logo`, `brand.logoDark`, `brand.favicon`
- **Theme:** `theme.fontHeading`, `theme.fontBody`, `theme.colorPrimary`, `theme.colorPrimaryHover`, `theme.colorAccent`
- **Navigation:** `nav.links`, `nav.ctaLabel`, `nav.ctaHref`
- **Socials:** `socials[]`
- **Contact:** `contact.email`, `contact.phone`, `contact.address`, `contact.businessHours`
- **Primary CTA:** `primaryCTA.label`, `primaryCTA.href`
- **Content:** `services[]`, `testimonials[]`, `faqs[]`, `team[]`, `process[]`, `stats[]`
- **SEO:** `seo.titleTemplate`, `seo.defaultTitle`, `seo.defaultDescription`, `seo.siteUrl`, `seo.ogImage`, `seo.twitterHandle`
- **Section options:** `sections.hero` (`'split' | 'simple'`), `sections.services` (`'grid' | 'list'`), `sections.testimonials` (`'cards' | 'marquee'`), `sections.cta` (`'banner' | 'split'`), `sections.animationsEnabled` (boolean)

All client-specific info lives here; no need to hunt through components for copy or links.

---

## How to reorder homepage sections

In `src/config/site.config.ts`, edit the **`homeSections`** array. Order of IDs = order on the page.

```ts
homeSections: [
  'Hero',
  'SocialProof',
  'Services',
  'Gallery',
  'FAQ',
  'CTA',
  'Contact',
],
```

Available section IDs: `Hero`, `SocialProof`, `Services`, `About`, `Gallery`, `Testimonials`, `FAQ`, `Pricing`, `CTA`, `Contact`, `FooterCTA`, `Stats`, `Process`, `Team`, `Map`.

Add or remove IDs to show/hide sections. No need to touch `index.astro` for reordering.

---

## How to add a new section

1. **Create the component:** `src/components/sections/YourSection.astro`. Use `siteConfig` for content and accept optional props (e.g. `variant`, `animate`).
2. **Register the section ID:** In `src/config/site.config.ts`, add `'YourSection'` to the `HomeSectionId` type and to the `homeSections` array if it should appear on the homepage.
3. **Map it on the homepage:** In `src/pages/index.astro`, import `YourSection` and add `YourSection` to the `sectionMap` object.

That’s it. New sections are reusable and config-driven.

---

## How to deploy on Netlify

1. Push the repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → choose the repo.
3. Build settings (already in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy. For the contact form, Netlify will auto-detect forms with `data-netlify="true"` and add a “Forms” tab after the first deploy. No backend required.

**Optional:** Add `public/og-default.png` (1200×630) for social previews. Set `seo.siteUrl` in config to your production URL.

---

## How to swap fonts and colors

- **Fonts:** In `src/config/site.config.ts`, set `theme.fontHeading` and `theme.fontBody` (e.g. `'Playfair Display, serif'` and `'Open Sans, sans-serif'`). Add the font links in `src/layouts/BaseLayout.astro` (e.g. Google Fonts) so the fonts load.
- **Colors:** In `site.config.ts`, set `theme.colorPrimary`, `theme.colorPrimaryHover`, and optionally `theme.colorAccent`. These are injected as CSS variables and used by Tailwind and components. No need to edit `global.css` for per-client colors.

---

## Project structure

```
src/
  config/
    site.config.ts    # Single config for the whole site
    motion.config.ts   # Animation durations, easing, stagger
  styles/
    global.css         # Base theme variables, typography, utilities
  layouts/
    BaseLayout.astro   # HTML shell, fonts, SEO, theme injection
  components/
    ui/                # Button, Container, Section, Card, Badge, Input, Textarea
    motion/            # Reveal, Stagger, Hover (respect prefers-reduced-motion)
    sections/          # Hero, Services, About, Gallery, Testimonials, FAQ, etc.
    Header.astro
    Footer.astro
    SEO.astro
  pages/
    index.astro        # Home: sections from config
    about.astro
    services.astro
    contact.astro
    thank-you.astro
    privacy.astro
    404.astro
public/
  _redirects
  logo.svg             # Replace with client logo
  og-default.png      # Add 1200×630 image for social sharing
netlify.toml
```

---

## Scripts

| Command       | Description           |
|---------------|-----------------------|
| `npm run dev` | Start dev server      |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run format` | Format with Prettier |

---

## Accessibility and performance

- Mobile-first, responsive layout.
- Focus states and semantic HTML for nav, buttons, forms.
- `prefers-reduced-motion` respected: motion tokens are reduced to 0 in `global.css` when the user prefers reduced motion.
- SEO component sets title, meta description, canonical, OG, and Twitter tags from config.

---

## License

Use as you like for client work. No warranty.
