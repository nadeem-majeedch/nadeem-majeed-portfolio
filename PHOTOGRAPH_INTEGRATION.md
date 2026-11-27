# Photograph Integration

## 1. Source

| | |
|---|---|
| File as supplied | `Nadeem_01.jpeg` |
| Location | Project root — `C:\Users\Nadeem\Documents\Portfolio\Nadeem_01.jpeg` (**outside** the Git repository) |
| Format | JPEG, RGB |
| Dimensions | 640 × 641 px |
| Bytes | 52,644 |
| Content | Convocation portrait: academic gown and mortarboard, wood-panelled hall |

The original is untouched and is not part of the repository, exactly as the CV original is not. Only derived web copies are published.

## 2. Crop decision

The frame is square and contains other people in the upper corners — a child with sunglasses at the left edge and part of a seated guest at the right. Published as-is, those third parties would appear on the website.

Three 4:5 crops were rendered and compared:

| Candidate | Box (left, top, right, bottom) | Result |
|---|---|---|
| A | 128, 0, 512, 480 | **Chosen** — face centred, mortarboard complete, both background figures excluded |
| B | 120, 20, 520, 520 | Mortarboard apex clipped |
| C | 64, 0, 576, 640 | Whole frame; both background figures visible |

**Selected: candidate A — 384 × 480 px, a true 4:5 frame.** The crop removes background bystanders without touching the subject: no facial retouching, no skin smoothing, no generative fill, no substitution.

## 3. Encoding

| Output | Format | Dimensions | Bytes | Purpose |
|---|---|---|---|---|
| `assets/portrait.jpg` | JPEG, quality 88, progressive | 768 × 960 | 89,561 | Universal fallback |
| `assets/portrait.webp` | WebP, quality 86 | 768 × 960 | 49,594 | Preferred source, ~45% smaller |

Both are the same crop at two compression levels. The 768 × 960 size is a 2× render of the 384 × 480 crop so that the portrait stays smooth on high-density displays; the bicubic upscale interpolates the supplied pixels and adds no invented detail.

## 4. Placement

**Homepage hero** — right column, 4:5 frame with 9 px padding, gold hairline, inner white hairline, layered shadow. Marked `fetchpriority="high"` because it is the first visual anchor of the page.

**About page** — the *Professional profile* section opens with the same portrait at a smaller width, beside the biography, with a caption naming the role and department.

**Deliberately not used**: the header, the page banners, the project cards and the badge gallery. One photograph used twice, with intent, rather than repeated as texture.

## 5. Alternative text

Every instance carries the requested text verbatim:

> Engr. Dr. Muhammad Nadeem Majeed — Associate Professor of Data Science

The image is marked as content, never as decoration, so a screen reader announces it once per page.

## 6. Technical treatment

- `<picture>` with a WebP `<source>` and a JPEG `<img>` fallback, plus explicit `width`/`height` to reserve layout space and prevent shift while loading.
- `object-fit: cover` with `object-position: 50% 22%` — the frame is the same 4:5 ratio as the file, so no part of the face is cropped at any viewport width; the position only affects the 1–2 px difference introduced by the frame padding.
- `decoding="async"`; the About instance is `loading="lazy"`.
- On mobile the portrait moves above the copy (`order: -1`) and is capped at 270 px wide, so the name and role still appear in the first screen and a half.

## 7. Verification performed

- The delivered files were opened and inspected at full size: no distortion, no stretched aspect, no artefacts from the crop.
- Rendered in the browser at 390, 768, 1024 and 1440 px: the head is never clipped and the face is never stretched.
- The original `Nadeem_01.jpeg` was read only; its timestamp and contents are unchanged.

## 8. What was not verified

The portrait was not reviewed on a physical phone or in Safari. Rendering was checked in Chromium only. If the owner supplies a higher-resolution original later, replacing the two files at the same paths and updating `width`/`height` in `content/site.mjs → PORTRAIT` is the whole change.
