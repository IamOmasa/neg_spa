# Updating projects with Contentful

The "Browse by type" cards on the Projects page are the published entries of the `Project` content type.

1. In Contentful open **Content**, press **Add entry** and choose **Project**.
2. Fill in the fields:

   | Field                 | What it does                                                             |
   | --------------------- | ------------------------------------------------------------------------ |
   | Title                 | Name of the project, at most 90 characters                               |
   | Category              | Decides which filter button shows it                                     |
   | Client, place or date | Small line above the title, e.g. `Private client · June 2026`            |
   | Summary               | One or two sentences, at most 220 characters                             |
   | Photo                 | Optional, landscape, at least 1200 px wide. Without it: a green cover    |
   | Position              | Optional. 1 is first. Projects without a number come before all of these |

3. Publish the photo and the project, then refresh the website.

To add a new category, edit the allowed values of `Category` in the content type. The filter button appears by itself
once a published project uses it.

The featured "Greenhouses managed by NeG" section above the cards is in `src/views/ProjectsView.vue`.
