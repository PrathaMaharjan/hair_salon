# Hairplay-Zone

A static Next.js website for a unisex salon in Nakhipot, Lalitpur. The appointment buttons open the salon’s existing Chairlyo booking page. The site collects no booking data.

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev`. The development server defaults to http://localhost:3000.

## Static build

Run `npm run lint` and `npm run build`. Preview the exported site with `npm start`. Deploy the contents of `out/` at the root of a static host. No application server or environment variables are required.

## Content

- Edit booking and Instagram links in `src/app/common.tsx`.
- Edit services, lookbook captions, opening hours, directions and the booking contact in `src/app/page.tsx`.
- The images in `public/images/` are AI-generated style references. Replace them with salon photography as needed. The three wide portraits in `src/app/hero.tsx` leave space on the left for the headline.
- Instrument Serif and DM Sans are self-hosted. Their licenses are in `src/app/fonts/`.
