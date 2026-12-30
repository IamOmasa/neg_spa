# Updating stories with Contentful

The Stories page shows every **published** entry of the `blogPost` content type. Publish in Contentful and refresh the
website: no code change and no new deployment. Google and WhatsApp previews see a new story after the next deployment,
see [SEO.md](SEO.md).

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

The eleven original KIK Farm stories are in Contentful too. The copy in `src/data/builtInStories.js` is only a backup,
shown when a visitor cannot reach Contentful.
