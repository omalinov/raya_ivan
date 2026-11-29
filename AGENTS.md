# AGENTS.md

## Project goal

Build a polished, modern, responsive, single-page wedding website for Raya and Ivan. It is a guest information website, not an invitation management system. Guests should quickly find useful information on a phone, while the experience should also feel elegant and memorable on a desktop.

The deliverable is a fully working website ready for local preview and GitHub Pages deployment.

## Inputs and content

- Read the text/document supplied in the `source/` directory and inspect the supplied hero photograph before starting implementation. Input filenames and extensions may vary; discover the actual supplied files.
- Treat the supplied text as the authoritative source for names, dates, venues, times, story, people, seating and FAQ answers.
- Preserve the language, correct spelling of names and meaningful wording from the source. Use the appropriate document language attribute and consistent navigation labels in that language. Light editorial formatting is fine; do not invent wedding facts.
- If information is missing, implement the relevant section with a restrained, clearly marked "To be confirmed" message in the site's language. Record missing information in the README so the owner can complete it later.
- Do not replace the real hero photograph with stock or generated imagery. Do not add unrelated photos, fabricated portraits, maps or links.
- Keep the original inputs unchanged. Only publish approved, relevant website content and optimized assets; do not copy the entire source document into the site.

## Design direction

Create a contemporary, photo-led wedding website: editorial, refined, warm and personal rather than a conventional wedding template.

The owners loosely like the organization of this wedding website:
https://omalinov.github.io/wedding/

Inspect it if accessible. Use it only as inspiration for clarity, overall site organization and the ease of finding wedding information. Do not replicate its design, layout, assets, colors, typography or code. If unavailable, continue with the requirements below.

- Make the couple's photo the visual centerpiece; derive an understated palette from the image after inspecting it.
- Use distinctive but readable typography: a large elegant display face for headings paired with a clean body typeface. Avoid excessive calligraphy, ornate flourishes and tiny text. Use reliable fallbacks and fonts that support all characters in the actual site language.
- Favor intentional negative space, a strong typographic hierarchy, an elegant grid, restrained details, and varied but coherent section compositions.
- Use warm off-white or neutral backgrounds with a small number of accent colors that suit the photograph. Avoid generic gradients, garish colors, repetitive card grids, excessive shadows and heavy decorative effects.
- The result should look deliberately designed, not like a generic AI-generated landing page or business dashboard.
- Make transitions subtle. Any optional animation should respect reduced-motion preferences.
- Make all styling easy to adjust through centralized CSS custom properties for colors, spacing, typography, widths and border treatment.

## Page structure

Use a single scrolling page, with each section having a stable anchor ID. Maintain the following order unless the owner specifically requests otherwise.

### 1. Sticky navigation

- Always remain visible at the top when scrolling. Include the couple's names or a small wordmark that also links back to the hero.
- Provide links to all six sections. Use short, clear labels in the site's language.
- On wider screens, display a horizontal menu; on smaller screens, use an accessible collapsible menu with a clearly visible toggle.
- Native anchor navigation must work without JavaScript. Smooth scrolling may be added when reduced motion is not requested.
- Ensure the sticky header never covers the target section's heading. Close the mobile menu after choosing a section. Keyboard users must be able to open, navigate and close it.
- Optionally highlight the currently visible section with a nonintrusive active state.

### 2. Hero

- Open with a generous, immersive hero photograph of the couple and a concise title (for example, "Raya & Ivan" with a wedding subtitle in the source language).
- Add the confirmed wedding date or other short subtitle only if supplied.
- Use an elegant, responsive composition with readable overlaid text. Choose placement after inspecting the photograph; add a restrained contrast treatment only where needed.
- Adapt the crop and focal point for portrait and landscape screens. Avoid cutting off faces or placing text over them.
- Keep the hero image sharp while optimizing its web size. Include meaningful alternative text if appropriate.

### 3. Wedding day timetable — `#timetable`

- Present confirmed events in chronological order.
- A clean, editorial timeline is preferred: time, event title, and any supplied location or detail.
- Use a simple vertical timeline on mobile. Do not fabricate missing entries or times.

### 4. Our story — `#story`

- Present the supplied story as a personal narrative with comfortable reading width and thoughtful typography.
- Use the real text. Only include additional photographs if the owner supplies them.

### 5. Guests of honor — `#guests-of-honor`

- Present the confirmed guests of honor or wedding party members, their roles and any supplied descriptions.
- Design the layout to adapt to the actual number of people. Do not invent names, roles, relationships, portraits or descriptions.

### 6. Seating arrangement — `#seating`

- Display the actual seating plan in a format suitable for phones: table names/numbers and their associated guests, if provided and approved for public display.
- If the data is substantial, an optional client-side guest-name filter may improve usability. The full plan must remain usable without filtering.
- Do not invent assignments or present an unconfirmed plan as final.
- Use a tasteful, non-identifying pending state if the seating plan has not been finalized or approved for publication.

### 7. Church info — `#church`

- Present the confirmed church name, service time, address and relevant instructions as supplied.
- Include a clearly labeled directions link only if a reliable destination address or official link is supplied. Do not invent travel or venue information.

### 8. FAQ — `#faq`

- Use the supplied questions and answers, with an accessible accordion using native `details` and `summary` or an equally accessible alternative.
- Make answers easy to scan and usable on mobile. Do not add speculative policies or answers.

### 9. Footer

Finish with a short, tasteful closing in the appropriate language, using the couple's names or supplied closing text. Avoid unnecessary links or features.

## Technical approach

- Prefer simple static HTML5, CSS and vanilla JavaScript. Do not introduce a framework, backend, database, analytics, tracking or build system unless specifically requested.
- Keep the code clean, understandable and maintainable. Use semantic landmarks, headings in logical order, meaningful section IDs, and accessible controls.
- Suggested output:

  ```text
  AGENTS.md
  source/                  # Private original inputs, not published
  docs/                    # GitHub Pages publishing directory
    index.html
    styles.css
    script.js
    assets/
      hero.webp           # Optimized copy of the supplied photo
    .nojekyll
  README.md
  .gitignore
  ```

- The site must function at both a root URL and a repository subpath such as `https://username.github.io/repository-name/`. Use relative asset URLs (e.g. `./assets/hero.webp`), not root-relative paths.
- Use progressive enhancement: navigation, core text, seating information and FAQ must remain functional without JavaScript.
- Optimize the hero image without visibly degrading it, retain the original input, and remove unnecessary metadata from the published copy. If image conversion tools are unavailable, use a suitable optimized original format.
- Do not make any backend calls or depend on third-party services for core functionality. Avoid third-party assets and scripts unless genuinely needed and permitted; use appropriately licensed fonts if bundled.
- Keep public content easy for the owner to update. The README should explain where to change the timetable, story, seating plan, FAQ, image and style tokens.

## Responsive behavior and accessibility

- Design mobile-first. Verify at approximately 360, 390, 768, 1024 and 1440 CSS pixels.
- No accidental horizontal scrolling, clipped text, overlapping controls, broken images, or unreadably small typography.
- Use fluid type/spacing, responsive grids, and flexible image sizing. Set comfortable line lengths and tap targets.
- Ensure sufficient text contrast, including hero overlays; clearly visible focus indicators; keyboard operation; appropriate labels; and sensible reduced-motion behavior.
- Use CSS scroll offsets so each section heading remains visible beneath the sticky navigation.
- Keep animations and external dependencies minimal for a fast experience over mobile networks.

## Privacy and publication

- GitHub Pages and public repository contents are publicly accessible. Do not assume a link-only website, a noindex directive, or a client-side password protects private information.
- Keep `source/` and unrelated private material out of the public repository and publishing directory. Add `source/` to `.gitignore` and check whether any sensitive input has already been tracked; alert the owner instead of rewriting history.
- Treat guest names, seating assignments, private addresses, contact information and unpublished personal details as needing approval before public publication. If approval is unclear, keep sensitive content out of the public website files and use a clearly marked pending state; keep the originals private.
- Do not publish, push commits, change DNS or configure a custom domain without the owner's explicit request. Prepare the site locally and provide GitHub Pages setup instructions.

## Implementation workflow

1. Inspect the repository, supplied content and hero image.
2. Identify missing information and privacy-sensitive items. Make reasonable, reversible design decisions without blocking implementation for routine preferences.
3. Build the complete website with all required sections and responsive navigation, using the actual supplied material.
4. Preview using a local static server (e.g. `python3 -m http.server 8000 --directory docs`).
5. If browser tooling is available, inspect actual rendered screenshots at desktop and phone sizes, check cropping and typography, and iterate rather than stopping at the first draft. Report any browser checks that could not be run.
6. Test anchor navigation, sticky-header offsets, mobile menu, FAQ, all assets, seating filter if implemented, keyboard interaction, responsive layout and console errors.
7. Create or update the README with local preview instructions, content-editing guidance, known missing information, publication/privacy notes and clear GitHub Pages instructions (Settings -> Pages -> Deploy from a branch -> main or current default branch -> /docs, after owner approval).
8. Report what was implemented, how to preview it, key design decisions, any missing inputs and verification results. Leave the working implementation in the repository, not merely a plan or mockup.

## Definition of done

- A cohesive, modern site opening with the actual couple photograph.
- All six required information sections, correctly ordered and navigable using the sticky menu.
- The page works well on phones and desktop, with accessible interactions and no critical layout or asset errors.
- Supplied facts are preserved; missing details are visibly distinguished from confirmed information.
- The repository contains a maintainable static implementation and local preview/deployment instructions.
