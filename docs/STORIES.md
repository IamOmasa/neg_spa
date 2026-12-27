# Updating stories with Contentful

The Stories page shows every **published** entry of the `blogPost` content type. Publish in Contentful and refresh the
website: no code change and no new deployment.

## Add a story

1. In Contentful open **Content**, press **Add entry** and choose the blog post type.
2. Fill in the fields:

   | Field           | What it does                                                                                       |
   | --------------- | -------------------------------------------------------------------------------------------------- |
   | `title`         | Headline                                                                                           |
   | `slug`          | Web address: `first-mango-harvest` becomes `/stories/first-mango-harvest`. Do not change it later. |
   | `excerpt`       | One or two sentences for the card, at most 160 characters                                          |
   | `thumbnail`     | Cover photo, landscape, at least 1600 px wide                                                      |
   | `category`      | Optional. Short label, e.g. `Harvest`                                                              |
   | `publishedDate` | Optional. Decides the order and the date shown. Without it, the day the entry was created is used. |
   | `period`        | Optional. Text shown in place of the date, e.g. `October – November 2026`                          |
   | `content`       | The story                                                                                          |

3. Press **Publish**. To take a story down, press **Unpublish**.

In `content`:

- **Quote** gives the highlighted line with the green bar.
- Photos inserted directly after each other become a gallery. One photo alone is shown large.
- The photo's **description** is its caption. If that is empty its **title** is used, unless it is a file name.

## Move the built-in stories into Contentful

Eleven KIK Farm stories ship with the code (`src/data/builtInStories.js`) and are shown next to the Contentful ones. To
edit them in Contentful, import them once:

1. In Contentful create a personal access token (a Content Management API token) and put it in your local `.env` as
   `CONTENTFUL_MANAGEMENT_TOKEN`. Keep it secret.
2. Run `npm run stories:import -- --dry-run` and check the list.
3. Run `npm run stories:import`. It uploads the photos and publishes the stories. Stories already there are not touched.
4. Set `showBuiltInStories: false` in `src/config/site.js` and deploy.

From then on Contentful decides everything. If a visitor's connection to Contentful fails, the built-in stories are
shown so the page is not empty.
