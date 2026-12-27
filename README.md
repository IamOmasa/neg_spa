# NeG AgriTechnologies website

The site at [neg-agritech.com](https://neg-agritech.com), built with Vue 3, Vue Router and Vite. Stories come from
Contentful, and the contact form sends through EmailJS or WhatsApp.

## Run it

```sh
npm install
cp .env.example .env   # then fill in the keys
npm run dev
```

`npm run build` writes the site to `dist/`. `npm run lint` and `npm run format` tidy the code.

The hosting dashboard needs the same `VITE_…` variables as `.env.example`, and must serve `index.html` for unknown
paths so links such as `/stories/our-first-greenhouse` open directly.

## Where to change things

| To change                                    | Edit                                               |
| -------------------------------------------- | -------------------------------------------------- |
| Stories                                      | Contentful, see [docs/STORIES.md](docs/STORIES.md) |
| Phone, email, app link                       | `src/config/site.js`                               |
| Menu                                         | `src/config/navigation.js`                         |
| Services, products, projects, team, timeline | `src/data/`                                        |
| Colours and fonts                            | `src/styles/tokens.css`                            |
| Page layout                                  | `src/views/`, shared parts in `src/components/`    |

## Photos

`<AppImage name="gh-done" />` uses `public/img/gh-done.webp` (1440 px wide) and `gh-done-640.webp` (640 px, for phones),
so add both sizes. Photos in Contentful are resized automatically.
