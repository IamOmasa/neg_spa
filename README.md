# NeG AgriTechnologies website

The site at [neg-agritech.com](https://neg-agritech.com), built with Vue 3, Vue Router and Vite. Stories and projects come from
Contentful, and the contact form sends through EmailJS or WhatsApp.

## Run it

```sh
npm install
# add a .env file with the keys below
npm run dev
```

`npm run build` writes the site to `dist/`, with every page as complete HTML, see [docs/SEO.md](docs/SEO.md). `npm run lint` and `npm run format` tidy the code.

`.env` and the hosting dashboard both need `VITE_CONTENTFUL_SPACE_ID`, `VITE_CONTENTFUL_ACCESS_TOKEN`,
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`. The hosting must serve `index.html` for unknown
paths so links such as `/stories/our-first-greenhouse` open directly.

## Where to change things

| To change                          | Edit                                                 |
| ---------------------------------- | ---------------------------------------------------- |
| Stories                            | Contentful, see [docs/STORIES.md](docs/STORIES.md)   |
| Projects                           | Contentful, see [docs/PROJECTS.md](docs/PROJECTS.md) |
| Quote requests                     | See [docs/QUOTES.md](docs/QUOTES.md)                 |
| Service pages                      | `src/data/servicePages.js`                           |
| Phone, email, app link             | `src/config/site.js`                                 |
| Menu                               | `src/config/navigation.js`                           |
| Services, products, team, timeline | `src/data/`                                          |
| Colours and fonts                  | `src/styles/tokens.css`                              |
| Page layout                        | `src/views/`, shared parts in `src/components/`      |

## Photos

`<AppImage name="gh-done" />` uses `public/img/gh-done.webp` (1200 px wide) and `gh-done-640.webp` (640 px, for phones),
so add both sizes. Photos in Contentful are resized automatically.
