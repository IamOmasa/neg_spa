# Quote requests

Requests from `/quote` are saved in a Google Sheet. The team gets an email with a link to the customer's WhatsApp, the
customer gets an automatic reply if they gave an email address, and every morning the team is reminded of requests still
marked `New` after 24 hours.

Until the Sheet is connected, or if it cannot be reached, requests are emailed through EmailJS instead.

## Set it up once (about 10 minutes)

Use the company's Google account: the emails are sent from it.

1. Create a new Google Sheet, for example "NeG quote requests".
2. Open **Extensions > Apps Script**, delete what is there, paste all of `google-sheet/quotes.gs`, and save.
3. Choose `setup` next to **Run** and press **Run**. Google asks for permission: choose the account and allow it. If it
   says the app is not verified, open **Advanced** and continue. It is your own script. You should receive a test email.
4. Press **Deploy > New deployment**, choose the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the web app address, which ends in `/exec`. Opening it should show "NeG quote requests: ready".
6. Put it in `src/config/site.js` as `quoteEndpoint: 'https://script.google.com/…/exec'`, commit and push.
7. Send a test request from the website, then delete its row.

"Anyone" lets the website send requests in. It does not let anyone open or read the Sheet. Share the Sheet only with the
people who answer requests.

## Every day

Change **Status** when you have contacted someone. **Assigned to** and **Team notes** are for you.

## Changing the script

The email address, phone number and reminder time are at the top of the script. After a change, use **Deploy > Manage
deployments > Edit > New version**. The address stays the same.

## Languages

The page is in English and Swahili. `https://neg-agritech.com/quote?lang=sw` opens it in Swahili, which is useful for
posters, WhatsApp and Instagram. The automatic reply uses the customer's language. The Sheet keeps the choices in English
and has a **Language** column.

The wording is in `src/data/quoteText.js`, and the automatic replies are near the end of `google-sheet/quotes.gs`.
