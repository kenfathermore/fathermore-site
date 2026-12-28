# Fathermore

Static developer site for **Fathermore**, the independent app studio of Kenniko Okta Putra in Surabaya, Indonesia.

Live URL: [https://fathermore.deenote.app](https://fathermore.deenote.app)

This site exists so Google Play (and anyone using a Fathermore app) can see who makes the software and how to write. It is a few static pages: home, privacy, and a 404.

## Local development

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Edit copy and links in `src/data/site.ts`. Colours, type and spacing live in `src/styles/tokens.css`.

## Deploy

The site is static Astro (`output: 'static'`). Import this repository into Vercel as an Astro project. Then:

1. Add the domain `fathermore.deenote.app` in the Vercel project.
2. Create a CNAME for `fathermore` on the Hostinger DNS for `deenote.app`, pointing at the target Vercel shows. Do not change the apex or `www` records.

The build uses no analytics, cookies, forms, or third-party runtime scripts. Fonts (EB Garamond and Manrope) are self-hosted via `@fontsource`. Licences are in `licenses/`.
