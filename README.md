# Zain — portfolio site

Portfolio for Zain, Founder of Opigrow Advantages: company formation and marketplace management for the UK and USA.

Built with Next.js 16 (App Router) and Tailwind CSS 4. It exports to plain HTML, so it can be hosted anywhere.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pages reload as you edit.

## Where to change things

| What | File |
| --- | --- |
| WhatsApp number, LinkedIn, email | `data/site.ts` |
| Service pages (all text, menus, footer links) | `data/services.ts` |
| Home page sections | `components/home/*.tsx` |
| Journey text (marked NOT FINAL by the client) | `components/home/Journey.tsx` |
| "Companies I've worked with" | `components/home/Companies.tsx` |
| Header menus and footer | `components/Header.tsx`, `components/Footer.tsx` |
| Colours, fonts and site styles | `app/globals.css` (colours live in `:root`) |
| Photos | `public/images/` |

To add a service page, copy one entry in `data/services.ts` and change it. It then appears in the header menu, the footer and the home page automatically.

The palette is available as Tailwind colours: `bg-navy`, `text-teal`, `border-goldline`, `text-onnavy` and so on.

## Build and publish

```bash
npm run build
```

This writes the finished site to the `out/` folder.

- **Vercel:** import the GitHub repo at vercel.com. It detects Next.js and deploys automatically.
- **Netlify or other hosting:** upload the contents of `out/`.

`legacy-static/` holds the earlier plain HTML version, kept for reference. You can delete it once you're happy with this version.
