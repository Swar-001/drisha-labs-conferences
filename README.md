# Drisha Labs · Conference Deadlines

[Open the deadline tracker](https://swar-001.github.io/drisha-labs-conferences/)

Find computer science and AI calls by research area, conference, location, or submission window. Select a conference for the organizer’s original cutoff, the equivalent in your time zone, and a link to the official call.

## Android TV display

[Open Lab TV](https://swar-001.github.io/drisha-labs-conferences/tv.html) or [start with A* only](https://swar-001.github.io/drisha-labs-conferences/tv.html#astar) in the TV browser. Choose **Full screen**. The display uses India Standard Time and scrolls by one row every seven seconds. It requests a screen wake lock when supported. If the TV still goes to sleep, check the device’s own screensaver settings.

- Use **Left / Right** to choose a control and **OK** to select it. **Up / Down** steps through the list. Pause to hold the current view.
- Choose 4, 7, 10 or 15 seconds per row. The clock and countdowns continue while scrolling is paused.
- **A* only** filters the main list using the [ICORE 2026 rankings](https://portal.core.edu.au/conf-ranks/?search=&by=all&source=ICORE2026&sort=arank&page=1). The rotating watchlist shows closed, tentative and unconfirmed paper calls separately. Other tracks are labelled explicitly.
- The season button cycles through four scenes. The season with **Auto** follows the calendar. Tap the scenery for a burst of snowflakes, petals, fireflies or leaves. To disable effects, open the seasonal theme menu in the main tracker or press **M** on the TV page.
- Keyboard shortcuts on Lab TV include **Space** for pause, **F** for full screen, **T** for theme, **A** for A* and **S** for speed.

## Using the tracker

- The default countdown shows the next submission step, including required abstracts and registrations. For rolling calls, open the card to see other rounds.
- Choose **Paper date** to compare full-paper cutoffs. Select **Calendar** for a month view or export to iCalendar. Calendar downloads are snapshots and include a one-day reminder for timed deadlines.
- Use the bookmark on a card to keep it in **Saved**. Bookmarks, display mode, and time zone are stored in the current browser.
- The site starts in India Standard Time. Automatic themes use Northern Hemisphere seasons. Choose a season or use dark mode at any time.

## Running and updating the site

Open `index.html` locally or serve this directory with any static web server. GitHub Pages serves the repository root on `main`. No build, external font service, or API key is required.

The list is curated. Countdown clocks run locally. Organizers can change their calls, so verify dates on the linked source before submitting.

Edit [conferences.js](conferences.js) to update the list. Use a stable conference ID, the event’s start and end dates in the host city, and the official source URL. Each round contains submission stages in chronological order, ending with the paper. Use ISO timestamps with the organizer's UTC offset on that date. End-of-day Anywhere on Earth uses `T23:59:00-12:00`. A plain date is reserved for a cutoff with no confirmed time. Update `checkedOn` after verifying the calls.

Set `status` to `pending`, `tentative` or `closed` for watchlist entries. Keep their `rounds` empty unless a separate track has a published deadline. Remove `status` when the main paper call opens and add its verified deadlines. The topic colors live in [app.js](app.js). [catalog.js](catalog.js) shares rankings, illustrations and round selection between both views.

DM Sans is distributed under the [SIL Open Font License](assets/OFL.txt).
