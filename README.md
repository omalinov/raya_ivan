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
| `#hero` | Title, date and introduction. Update the date in the page title, metadata, welcome text and story too. Set the countdown target separately in `data-countdown-to` with the correct Bulgarian UTC offset. The timer is set to 14:00 on the wedding day (EEST, UTC+03:00). |
| Opening animation | Replace `docs/assets/stamp.svg` to change the monogram, or edit the hero heading and date in `docs/index.html`. The opening card uses both automatically. `alignLettering` in `docs/script.js` lines them up with the page as the paper expands. The paper texture is `docs/assets/paper-grain.svg`. Adjust the folds, dark green stock and 3.5-second opening sequence in `docs/styles.css`. The seal appears only during the opening animation. The hero shows the final layout immediately when reduced motion is enabled. |
| `#timetable` | Add or edit timeline entries in chronological order. Keep the displayed time and the `datetime` attribute in sync. |
| `#story` | Edit the paragraphs inside `.story-copy`. The `.story-lead` span styles the opening words. If replacing the photo of the couple, update both WebP files, image dimensions and alternative text. |
| `#colors` | Edit the dress code and the swatch names and colors in `.wedding-palette`. |
| `#guests-of-honor` | Edit the names, roles and descriptions in the two profile rows. When replacing the generated placeholder portraits, update the image paths, dimensions and alternative text, and remove the placeholder captions. |
| `#location` | Update the reception and church details, including the photos and Google Maps links for both rows. The church block also has the `#church` anchor. |
| `#faq` | Replace the pending message with one `<details>` element per confirmed question. Use a `<summary>` for the question and a paragraph for the answer. |

The custom properties at the top of `docs/styles.css` control the color palette, typography, spacing, widths and rules. The site bundles Cormorant Garamond for headings and Lora for body text. The display font retains all encoded characters, default shaping features, lining figures and tabular digits. Both SIL Open Font Licenses are in `docs/assets/`. The couple and church photos are metadata-stripped WebP exports of supplied originals. The castle photo is supplied as `docs/assets/palitra.jpg`. Each section uses WebP copies of `art-source/1.png` and `art-source/2.png` as leaf backgrounds. Adjust the placement and opacity in the `.section-leaves` rules.

## Pending details and privacy

- The source did not include FAQ entries.
- The opening RSVP button links to `#rsvp`. Update the deadline, Google Forms iframe and direct link together in the footer. Google hosts the form and receives responses. Check guest access and response privacy before publishing.
- GitHub Pages files and public repository history are publicly accessible. Keep original inputs and unpublished guest information in the ignored `source/` directory. No source files were tracked when the site was prepared. Review the approved photos and text before pushing.

## GitHub Pages

After the owner approves publication, commit and push the website files and README. In the repository, open **Settings → Pages**, select **Deploy from a branch**, then choose **main** (or the current default branch) and **/docs**. Save and check the URL GitHub provides. The site uses relative asset URLs for both root and repository-subpath deployments.
