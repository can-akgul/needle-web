# Needle Web

Needle is a mobile bookmarking app for social media links and screenshots. It organizes saves and extracts useful details, such as workout sets and reps, recipe ingredients and steps, or the title and synopsis of a film. Saved places can also be explored on a map.

The application and backend are maintained in a private repository. The marketing website was moved here as a standalone public project so its source can be shared and maintained independently.

This repository contains the English landing page, product illustrations and screenshots, privacy policy, terms, and contact page. The screenshots show the Turkish app.

## Run locally

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open http://localhost:8080 in your browser.

## Files

- `dist/index.html` landing page
- `dist/styles.css` page styles and responsive layout
- `dist/site.js` keyboard-accessible screen tabs
- `dist/privacy/`, `dist/terms/`, and `dist/contact/` support pages

Serve the `dist/` directory from a static host. The files are ready to serve. Instrument Serif is distributed under the [SIL Open Font License](dist/assets/instrument-serif-OFL.txt).

## Artwork

- Hero illustration [kesif-defteri.webp](dist/assets/kesif-defteri.webp)
- Category illustrations [antrenman.webp](dist/assets/antrenman.webp), [tarif.webp](dist/assets/tarif.webp) and [film.webp](dist/assets/film.webp)
- Platform icons from [Simple Icons](https://github.com/simple-icons/simple-icons/tree/develop/icons).

The illustrations were generated with ImageGen. The category artwork is split into three panels.

<details>
<summary>ImageGen prompts</summary>

**Hero illustration**

Use case: ads-marketing, original website artwork for Needle, a warm editorial digital scrapbook for saving social finds. Generate one landscape illustration around 4:3, intended to be printed large as a paper print behind a small real phone screenshot on a creamy product site. Image alone, no phone interface, no words or lettering. An exuberant but refined hand-drawn cartoon still life of the things you save for later: a large appetizing shallow plate of tomato rigatoni with basil and a little fork at upper right, a forest-green cast-iron hand dumbbell and cream gym towel at lower right, and a curled strip of dark film and a little blank ochre cinema ticket at top center, a couple of small cut-paper scraps holding the composition together. Composition weighted to upper and right portions, comfortably inside edges, as a real phone screenshot will overlap the LEFT third only. Strong readable shapes, generous natural off-white cream paper background from edge to edge matching #f7f2e7, warm terracotta #a84f2d, mustard yellow, forest green #263c34, ink almost black #232620. Original visual, inspired by retro editorial magazine spot art and playful silkscreen illustration, not an imitation of any brand's illustration. Uneven hand-penned outlines, restrained risograph ink grain and gouache fills, clean editorial contours, minimal fine noise. No frame, no border, no collage photographed in 3D, no typography, no logos, no watermark, no stock-photo realism.

**Category illustrations**

Use case: illustration-story. A single landscape 3:2 editorial triptych for a playful but refined app website, an original retro spot-illustration series about saving ideas. Split the canvas into THREE equal-width vertical panels with boundaries at exactly one-third and two-thirds of the width; NO gutters, NO white borders, 3 solid pastel paper grounds. Each panel is a complete independent illustration that will be cropped precisely to its own third. Keep the main silhouette well within the panel, with 12% breathing room at both side edges. Draw one bold, centered anecdote in each column against its own full-bleed pastel background with subtly printed paper grain. LEFT panel sage paper #e0e7d8, charming black-ink line cartoon of an adult with short hair enjoying a dumbbell curl, dark green gym top, a warm ochre weight and orange socks, dynamic but not instructional. MIDDLE panel peach paper #f4dac8, a fork twisting a few tomato sauce pasta shapes above a plate with green basil, warm tomato orange and forest green accents, casual joyful home cooking. RIGHT panel pale heather #e4e0eb, retro cinema night still life with an unlettered ticket and an eye-catching film reel with curling film, dark purple green ink and orange-brown accents, film clearly distinguishable from other panels. Match the hand-penned, hand-colored vintage magazine look of Needle's warm cream, rust and forest green visual direction. Graphic, distinct shapes, restrained gouache and offset print dashes, moderate ink grain, no tiny clutter. No text, letters or numbers anywhere, no logos, no phone, no photo, no shadows between panels, no shared objects crossing thirds.

</details>
