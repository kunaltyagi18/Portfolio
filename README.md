# Vinayak Vyas Portfolio

A filmmaking portfolio for Vinayak Vyas featuring short films, brand campaigns, creative direction, editing, and motion work. The homepage presents selected projects, screenings and releases, and brand collaborations. The work archive includes 16 project pages with credits, stills, and published video links where available.

The site uses Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lenis, and Lucide icons. Scroll-driven features include the camera hero, the Film Spotlight’s center-hinged cards, and the expanding project carousel. The site supports reduced-motion preferences.

## Run locally

Use Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/). The work archive is at `/work/`, with project pages at `/work/<slug>/`.

## Build and deploy

```bash
npm run build
```

The build checks TypeScript and writes the static site to `out/`. Deploy that directory to a static host that serves directory `index.html` files. The contact form validates inquiries in the browser and opens the WhatsApp chat configured in `app/content.ts` with a prefilled message. Visitors send the message from WhatsApp. The site requires no server credentials or environment variables.

## Update the portfolio

- Project details, press, and screenings live in [`app/content.ts`](app/content.ts).
- Homepage sections are composed in [`app/studio.tsx`](app/studio.tsx).
- Local stills, logos, and backgrounds live in [`public/media/`](public/media/).
