# Drisha Labs · Conference Deadlines

[Open the deadline tracker](https://swar-001.github.io/drisha-labs-conferences/)

Find computer science and AI calls by research area, conference, location, or submission window. Select a conference for the organizer’s original cutoff, the equivalent in your time zone, and a link to the official call.

## Using the tracker

- The default countdown shows the next submission step, including required abstracts and registrations. For rolling calls, open the card to see other rounds.
- Choose **Paper date** to compare full-paper cutoffs. Select **Calendar** for a month view or export to iCalendar. Calendar downloads are snapshots and include a one-day reminder for timed deadlines.
- Use the bookmark on a card to keep it in **Saved**. Bookmarks, display mode, and time zone are stored in the current browser.
- The site starts in India Standard Time. Automatic themes use Northern Hemisphere seasons. Choose a season or use dark mode at any time.

## Running and updating the site

Open `index.html` locally or serve this directory with any static web server. GitHub Pages serves the repository root on `main`. No build, external font service, or API key is required.

The list is curated. Countdown clocks run locally. Organizers can change their calls, so verify dates on the linked source before submitting.

Edit [conferences.js](conferences.js) to update the list. Use a stable conference ID, the event’s start and end dates in the host city, and the official source URL. Each round contains submission stages in chronological order, ending with the paper. Use ISO timestamps with the organizer's UTC offset on that date. End-of-day Anywhere on Earth uses `T23:59:00-12:00`. A plain date is reserved for a cutoff with no confirmed time. Update `checkedOn` after verifying the calls.

The `colors` and `tile` mappings in [app.js](app.js) control topic colors and city illustrations. DM Sans is distributed under the [SIL Open Font License](assets/OFL.txt).
