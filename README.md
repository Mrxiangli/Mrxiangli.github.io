# Xiang Li · 李想

A bilingual academic website for [Xiang Li](https://mrxiangli.github.io/). Jekyll builds the HTML and CSS for GitHub Pages. The active layouts have their own navigation, typography, and visual design.

## Preview and build

With Ruby and Bundler installed, run the following commands from the repository root.

```sh
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml
```

Open [localhost:4000](http://localhost:4000/). The development configuration disables analytics. Restart the server if you edit a configuration file.

To produce the production version in `_site/`, run `JEKYLL_ENV=production bundle exec jekyll build`. The output is ignored by Git. The site requires no Node build step.

## Edit the site

| Content | Source |
| --- | --- |
| Homepage layout and section order | `index.md` |
| English and Chinese introductions | `_includes/home-intro.html` |
| Email, profile links, portrait path, and metadata | `_config.yml` |
| Navigation | `_data/navigation.yml` |
| News, newest first | `_data/news.yml` |
| Experience and education | `_data/background.yml` |
| English and Chinese CVs | `resume_en.pdf` and `resume_zh.pdf` |
| Publication records | `_publications/*.md` |
| Research and writing | `_pages/research.md`, `_pages/blog.md`, and `_pages/blogs/` |
| Album locations and covers | `_data/map_locations.yml` |
| Fonts, palette, and layout | `_sass/_design-tokens.scss`, `_sass/_site.scss`, and `_sass/_academic.scss` |
| Active stylesheet imports | `assets/css/main.scss` |

### Add a paper

Copy an existing file in `_publications/` and give it a short, unique filename. The filename determines the permanent URL and forms part of the BibTeX key. Keep the original capitalization of the `Abstract` field.

- Supply `title`, `date`, `authors`, `venue`, `short_venue`, `paperurl`, and `Abstract`. Separate names with a comma and a space.
- Add `selected: true` to feature the paper on the homepage. Every visible paper appears in [the archive](https://mrxiangli.github.io/publications/).
- Set `type: article` for journal articles or `type: preprint` for arXiv preprints. Conference papers use the default BibTeX type of `inproceedings`.
- Override `year` when the conference year differs from the acceptance date. Use `sort_date` to override ordering only.
- Add `codeurl`, `pdf`, or `poster` when available. Use site paths for local PDFs and posters. Set `equal_contribution: true` when the author list marks equal contributions with asterisks.
- Check the generated citation against the publisher's record. Citations use the information in this repository.

#### Add a publication figure

Save the diagram in `assets/images/publications/` with enough resolution for readers to zoom in. Add the following optional fields to the paper's front matter. The description doubles as the caption in the enlarged view.

```yaml
figure: /assets/images/publications/paceserve.webp
figure_alt: "The PaceServe controller coordinates low-priority and high-priority schedulers."
```

The publication list and paper page use the same file. Omit both fields for a text-only entry.

| Diagram | Source |
| --- | --- |
| SALT | [Figure 2](https://arxiv.org/pdf/2608.03579#page=3) |
| PaceServe | [System architecture in the project repository](https://github.com/Mrxiangli/PaceServe/blob/master/assets/system.png) |
| GiG | [Figure 2](https://arxiv.org/pdf/2601.21841#page=2) |
| RGCNN-nnUNet | [Architecture in the project repository](https://github.com/Mrxiangli/RGCNN-nnUNet/blob/master/asset/figure1.jpg) |
| Deep-Reproducer | [Figure 1](https://openreview.net/pdf?id=zw2DpSxnXn#page=2) |
| HopTrack | [Figure 2](https://arxiv.org/pdf/2411.00608#page=4) |
| M-TEC | [Figure 2](https://arxiv.org/pdf/2409.10839#page=2) |
| IBDASH | [Figure 1](files/ibdash-srds22.pdf#page=2) |

### Add an album

Put the photos in a folder under `images/` and add an entry to `_data/map_locations.yml` with the same folder in the album link. With Pillow and PyYAML installed, run `python3 scripts/generate-photo-previews.py`. Include the originals, generated previews, and updated manifest in the same change.

To feature an album at the top of the photography page, set `feature_order` to its position starting at 1. The banner uses the album cover unless you set `feature_image` to another photo in that album. Choose a landscape image with the subject near the center so it also works in the panoramic crop.

## Design and credits

The [ink-and-watercolor illustration of Dumpling](assets/images/dumpling-at-the-desk.webp) beside News is based on [the original desk photo](images/dumpling/IMG_4878.JPEG). It links to Dumpling’s album. The smaller corner cat appears farther down the homepage and on the other pages. A [watercolor mountain panorama](assets/images/mountains.webp) sits above the footer.

Inter, Source Serif 4, and the two-character subset of Ma Shan Zheng are self-hosted with their SIL Open Font Licenses in `assets/fonts/`. The photography map uses Leaflet 1.9.4, TopoJSON Client 3.1.0, and U.S. Atlas 3.0.1 state boundaries from the U.S. Census Bureau. Their licenses are in `assets/map/`.

This repository began as a fork of [Academic Pages](https://github.com/academicpages/academicpages.github.io), derived from Michael Rose's [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) theme. The original [MIT license](LICENSE) is retained. Examples from the original theme are excluded from the site build.

<details>
<summary>Dumpling illustration prompt · built-in image generation</summary>

```text
Use case: style-transfer
Asset type: an ultra-wide horizontal illustrated divider for an academic's personal site. Deliver only the art on plain white.
Image 1 is the edit target and likeness reference. Repaint Dumpling from the photograph as a delicate hand-painted pen-and-watercolor study. Preserve the identity and specific napping pose of this real cat: the same grey tabby cap and back with faint stripes, white blaze and muzzle, fine whiskers, pink pointed ears and little pink nose, peacefully closed eyes, the head tipped sideways and the cheek resting against the SAME tiny ribbed golden tan corduroy plush animal with ivory paws, lying on the cat's outstretched white foreleg. Preserve the gentle expression, soft adult feline proportions and the sideways angle of the head. Extend the grey back into a natural recumbent curled body and tail so the entire cat fits, body to left, face and toy to right, like the reference.
Composition is essential: panoramic 3:1 landscape image. Zoom way out. A very low, horizontal still life along the lower edge. Paint TWO widely separated groups. Dumpling resting on a long desk is the MAIN group, all of the cat and toy fit between 64% and 96% across the canvas on the RIGHT, including tail and paws. At the far LEFT, between 4% and 26% across, place the small green succulent in its white ceramic pot from the photograph, beside two horizontally stacked clothbound books in deep muted pine teal and pale sage, an ochre ribbon bookmark, and a slim fountain pen lying flat. Keep these objects smaller than the cat. All objects share one low baseline, grounded by a thin broken horizontal ink line and wisps of pale warm and green shadows, trailing gently across the blank middle as the only suggestion of a tabletop. LEAVE THE CENTRAL THIRD COMPLETELY OPEN above that faint line. Keep everything in the bottom third of the canvas. The top two-thirds is pure empty white. Leave narrow, completely white margins on the left, right and bottom beyond all paint. No edges cut off.
Style: refined naturalist's sketchbook, sensitive thin graphite and deep green ink contours, expressive fine dry brush fur detail and restrained translucent watercolor washes, feathered edges. Calm, literary, light, personal. Muted sage-green and charcoal grey, creamy white, very subtle tawny gold and rose. No heavy outlines or bold flat fills. White background with no paper grain outside the painted areas. Remove monitor, cables, electronics, wall and all other clutter, no scene behind the subjects. No mountains. No text, writing, letters, logos or watermark. No frame, sticker, cartoon or interface. One cat only.
```

</details>

<details>
<summary>Footer mountain illustration prompt · built-in image generation</summary>

```text
Use case: illustration-story
Asset type: extra-wide decorative landscape panorama for a researcher's personal website. Create just the illustration, no design mockup.
A delicate traditional Chinese shan shui ink-and-wash landscape study of alpine mountains with steep rocky ridgelines emerging from blank white mist, pine trees on outcroppings and a few receding layers of faraway peaks. Fine dry brush strokes and soft watercolor blooms. Limited monochrome muted pine green, slate teal and silver sage ink on pure white. Restrained, quiet, sophisticated and airy.
Composition: 3:1 ultra wide landscape, 3072 x 1024. It is essential the entire upper half of the canvas is pure white empty sky. The landscape is a long low strip along the BOTTOM of the picture touching the bottom edge, like the bottom margin decoration of a scroll. A tall craggy cluster at the extreme right edge (rightmost 12%) rises halfway up the canvas with small distinctive dark pine trees growing from cliffs. A smaller cluster at the very left edge rises only 30% of the image height. The wide central valley between these two edges is VERY LOW, soft pale blue-green mountains and atmospheric mist occupying only the bottom 15 percent of the canvas, dissolving into white. Faint mountain silhouettes in the distance and detailed ink texture in the foreground near both edges, the center stays light and open. Full bleed on the left and right.
No writing, no seal, no calligraphy, no sun, no border, no people, no buildings, no paper edges, no tinted sky, no lettering or watermark.
```

</details>
