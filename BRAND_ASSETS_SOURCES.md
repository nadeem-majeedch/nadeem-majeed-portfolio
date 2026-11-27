# Brand Assets — Sources and Usage

Every institutional mark below was downloaded from the university's own website during this phase, stored byte-for-byte as published, and used to state a factual affiliation. Nothing was redrawn, recoloured, cropped or traced.

Retrieved: **27 November 2026**.

---

## 1. University of the Punjab — crest

| | |
|---|---|
| File | `assets/logos/university-of-the-punjab.png` |
| Source URL | `https://pu.edu.pk/temp1/img/logo.png` |
| Found on | The university homepage, `<img src="…/temp1/img/logo.png" alt="University of the Punjab">` |
| Format | PNG, RGBA with transparency |
| Dimensions | 50 × 67 px |
| Bytes | 10,073 |
| SHA-256 (first 16) | `67a50a941889d6b2` |
| Modification | None. Stored exactly as served. |

**Why this file.** A larger asset (`https://pu.edu.pk/images/logo.png`, 260 × 104) also resolves on the same host, but on inspection it is the **Punjab University Alumni Association** lockup, not the university crest — using it would have misrepresented the affiliation. The 50 × 67 crest is the mark the university itself places in its site header, so it is the correct authoritative asset despite its small size.

**Resolution.** The crest is displayed at 66 px tall, close to its native 67 px, so it is rendered at roughly 1:1 rather than upscaled. It is deliberately not blown up to a hero size, where it would soften. It is slightly soft on a 2× display; that is a limitation of the only official file available, and is preferable to substituting an unofficial vector.

## 2. PUCIT — Faculty of Computing & Information Technology

| | |
|---|---|
| File | `assets/logos/pucit-fcit.png` |
| Source URL | `https://pucit.edu.pk/wp-content/uploads/2021/03/logo-new.png` |
| Found on | The PUCIT header, used as the `sticky` and `mobile` logo |
| Format | PNG, RGBA with transparency |
| Dimensions | 400 × 133 px |
| Bytes | 42,908 |
| SHA-256 (first 16) | `1129a1c08adaf2d1` |
| Modification | None. Stored exactly as served. |

**Why this file.** `pucit.edu.pk/wp-content/uploads/2021/03/logo-2.png` (67 × 90) is also live, but it is simply the **University of the Punjab crest again** at a different size — verified by rendering both side by side. The 400 × 133 file is the actual PUCIT signature: the Punjab crest plus the words *Faculty of Computing & Information Technology*.

**Presentation constraint.** That wordmark is white artwork on transparency. On white it is effectively invisible (confirmed by rendering it on both grounds). It is therefore set on a navy plate — the same treatment PUCIT's own dark header gives it — and never recoloured to suit a light background.

## 3. Where the marks appear

| Page / region | Punjab crest | PUCIT lockup |
|---|---|---|
| Home — *Academic affiliation* | ✔ | ✔ (navy plate) |
| About — *Professional standing* | ✔ | ✔ (navy plate) |
| Academic profile — *Academic identity* | ✔ | ✔ (navy plate) |
| Education — *Current appointment* | ✔ | — |
| Experience — after the appointment timeline | ✔ | ✔ (navy plate) |
| Footer (every page) | ✔ | ✔ |

That is deliberate restraint: the marks appear once per relevant claim, not as decoration and not in the header.

## 4. Usage considerations

1. **Affiliation, not endorsement.** Both cards state this in their caption: *"Institutional marks are reproduced from the official university websites and indicate affiliation only. Independent technology projects described on this site are not endorsed by either institution."*
2. **No implied partnership.** The industry-collaboration and project pages carry no institutional mark, so a reader cannot infer that the University or PUCIT is associated with any commercial or independent work described there.
3. **Trademarks remain with the universities.** The footer states that the marks are the property of their respective institutions.
4. **No alteration.** Each file is a byte-identical copy of the published asset. Sizing is CSS only; there is no re-export, no recolour, no drop-shadow baked into the file (a CSS `drop-shadow` is applied in the footer to separate the crest from the navy ground, which does not modify the asset).
5. **If either university publishes a higher-resolution official crest**, replace the file at the same path — no code change is needed, since `content/site.mjs` reads the dimensions from `LOGOS`.

## 5. Credly badge artwork

Badge images are **not** brand assets of this site; they belong to the issuing organisations and are served by Credly. They are reproduced from the badge records with their metadata. Details, including the re-encoding applied for web delivery, are recorded in `CREDLY_BADGES_AUDIT.md`.

## 6. Portrait

The professional photograph is the owner's own and is documented separately in `PHOTOGRAPH_INTEGRATION.md`.
