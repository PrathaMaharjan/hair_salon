# Hairplay-Zone

A static Next.js website for a unisex salon in Nakhipot, Lalitpur. The appointment buttons open the salon’s existing Chairlyo booking page. The site collects no booking data.

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev`. The development server defaults to http://localhost:3000.

## Static build

Run `npm run lint` and `npm run build`. Preview the exported site with `npm start`. Deploy the contents of `out/` at the root of a static host. No application server or environment variables are required.

## Content

- Edit booking and Instagram links in `src/app/common.tsx`.
- Edit services, FAQs, opening hours, directions and the booking contact in `src/app/page.tsx`.
- To add a look, put the WebP file in `public/images/` and add its filename without the extension, caption and alt text to `looks` in `src/app/lookbook.tsx`. The optional `position` controls the crop.
- The images in `public/images/` are generated illustrations of the salon experience and hairstyle ideas. Replace them with salon photography as available. The single hero photo (`salon.webp`) needs space for text on the left. The booking banner uses `stylist.webp` as a fixed background clipped to the section. Reduced-motion mode keeps both images in the regular page flow.
- DM Sans is self-hosted. Its license is in `src/app/fonts/`.
