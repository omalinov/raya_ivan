# Рая и Иван

A static Bulgarian-language wedding guest website for 28 August 2027. The site is contained in `docs/` and needs no build step.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000/`. The server exposes only `docs/`, so the private `source/` directory is outside its document root. To limit preview access to this device, add `--bind 127.0.0.1`.

## Editing

In `docs/index.html`, find sections by their IDs.

| Section | What to edit |
| --- | --- |
| `#hero` | Title, date, introduction and hero image. Update the date in the page title, metadata and timetable too. Set the countdown target separately in `data-countdown-to` with the correct Bulgarian UTC offset. The timer is set to 14:00 on the wedding day (EEST, UTC+03:00). If replacing the image, update both WebP files, dimensions and alternative text. Adjust the crop in `docs/styles.css`. |
| `#timetable` | Add or edit timeline entries in chronological order. Keep the displayed time and the `datetime` attribute in sync. |
| `#story` | Edit the paragraphs inside `.prose`. |
| `#guests-of-honor` | Replace the pending messages with approved names and descriptions. |
| `#seating` | Replace the pending message with headings for each table and guest lists once the assignments are final and approved for public display. |
| `#church` | Update the venue, directions, address, image and time if needed. |
| `#faq` | Replace the pending message with one `<details>` element per confirmed question. Use a `<summary>` for the question and a paragraph for the answer. |

The custom properties at the top of `docs/styles.css` control the color palette, typography, spacing, widths and rules. The bundled Cormorant Garamond font is covered by the SIL Open Font License in `docs/assets/`. The photographs in that folder are metadata-stripped WebP exports of the supplied originals.

## Pending details and privacy

- The source did not include seating assignments or FAQ entries.
- The roles of кума and кум are supplied. Their names and the supplied description of the кума are held for approval. The source did not include a description of the кум.
- The story excerpt omits identifying details about the couple’s child and unpublished family and financial anecdotes pending approval.
- The source mentions attendance confirmation. This site provides guest information only.
- GitHub Pages files and public repository history are publicly accessible. Keep original inputs and unpublished guest information in the ignored `source/` directory. No source files were tracked when the site was prepared. Review the approved photos and text before pushing.

## GitHub Pages

After the owner approves publication, commit and push the website files and README. In the repository, open **Settings → Pages**, select **Deploy from a branch**, then choose **main** (or the current default branch) and **/docs**. Save and check the URL GitHub provides. The site uses relative asset URLs for both root and repository-subpath deployments.
