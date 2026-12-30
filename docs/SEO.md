# Search engines and link previews

`npm run build` runs `scripts/prerender.mjs`, which saves every page as complete HTML with its own title, description,
share photo and business details, and writes `sitemap.xml`. Google and WhatsApp can read these without JavaScript.

## Titles and descriptions

Each page sets them with `usePageMeta({ title, description, image })`. `image` is the name of a photo in `public/share`
(JPEG, 1200 × 630). The home page uses `tagline` and `description` in `src/config/site.js`. Stories use their Contentful
title, excerpt and cover photo.

## Service pages

Text is in `src/data/servicePages.js`; name, icon and main photo are in `src/data/services.js`. To add a service, add it to
both with the same `slug`. The page, menu links and sitemap follow.

## New stories and projects

Visitors see them as soon as they are published. Google's version, the WhatsApp preview and the sitemap are updated the next
time the site is deployed. To do that automatically, create a **build hook** in the hosting dashboard and add its address in
Contentful under **Settings > Webhooks**, for publishing and unpublishing entries.

The build needs the `VITE_CONTENTFUL_…` keys in the hosting dashboard. If Contentful cannot be reached, the build finishes
with the backup stories and says so in its log.
