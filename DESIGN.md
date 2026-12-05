# DESIGN.md: Michael Hokkinen, "Higher frequencies"

Planning artifact for the build. Source of truth for decisions. Brand rationale came from the client's
`brand-identity.md` and `design.md`; this file records where the build deliberately departs from them.

## Brief
- **Subject:** Michael Hokkinen, wellness creator (YouTube @Michael33a, podcast "The Michael Show", Instagram, TikTok).
- **Jobs:** 1) contact him (form), 2) shop through his ROOT Brands referral link, 3) follow him.
- **Audience:** people who already follow him and DM him about skin, gut and energy.
- **Languages:** English (`/`) and Swedish (`/sv/`), Astro i18n routing, all copy in `src/i18n/`.
- **Guardrails:** first person only; no claims to treat, cure or prevent a condition; the "I earn a commission" line was removed everywhere at the client's request (referral links keep `rel="sponsored noopener"`; `/disclosure` still explains affiliate links and "not medical advice"); "not medical advice" line.

## Concept card
```
Idea:        One gold wave runs through the whole site. It starts low and slow and rises in
             frequency as you go deeper, the way his bio says: "laugh our way into higher frequencies".
Anchor:      His own bio line, the 2012 awakening, and the three-line mantra. Not portable to another brand.
Metaphor:    Tuning. Dashed = untuned. Solid = tuned. Calm at the top, higher by the footer.
Signature:   The wave (canvas 2D, one driver: src/motion/frequency.ts).
Emotion:     Calm authority in the first 3 seconds: dark, still, then one gold line wakes up.
Motion verb: Resonate and settle. Things arrive on a damped ease (struck string). Nothing bounces.
Screenshot:  Hero: MICHAEL / HOKKINEN in huge Boska caps, gold wave threaded through the letters,
             a figure above the clouds behind it.
```
Concept scores (originality / fit / feasibility / portability): 4 / 5 / 4 / 3. Runner-ups: "Three acts"
(mantra as chapters) and "Next chapter" (a book you open). Stolen from "Three acts": one mantra line
per section as its marker (replaces the generic eyebrow).

**How the concept shows up (the driver)**
- Scroll progress → wave frequency (1.1 → 7.7 cycles across the width), every canvas agrees.
- Pointer movement and scroll velocity → local agitation under the pointer (the line is struck).
- Hover or focus on any `[data-resonate]` primary target → amplitude and frequency swell, then settle.
- Gold block → the wave becomes a single flat line ("tuned"). 404 → the same flat line ("no signal").
- Loader → counts in Hz (0 to 432), the line wakes as real assets load, then opens like an eyelid.
- Page transition → two Midnight lids close from top and bottom and meet in a gold seam.
- **Idle:** phase always advances, so the line keeps breathing while the visitor does nothing. Off screen it is not drawn; under reduced motion it draws one fixed frame.

## Art direction (where it departs from the client brand)
| Role | Value | Note |
|---|---|---|
| Midnight (ground) | `#0E1330` | as brief |
| Morpho Gold (accent, fill) | `#E0B12E` | as brief; text only on Midnight |
| Antique Gold (hairlines, dashes) | `#CCAB61` | dark grounds only |
| Bone / Sand | `#F8F6F2` / `#F2EBDE` | as brief |
| Muted text | `#55677A` | **changed** from Slate `#77899B` (about 3.3:1 on Bone, fails AA). New value about 5.4:1 |
| Body ink on light | Midnight, not `#000` | one tighter system |

- **Type (changed):** Boska (Fontshare, display, caps, tracking -0.025 to -0.05em) + General Sans (body, UI). Replaces Marcellus + Quicksand. Reason: a high-contrast display serif at huge scale keeps the inscriptional, mystical tone but reads confident; Quicksand's rounded forms look soft and template-like. Both self-hosted woff2, preloaded.
- **Shape:** radius 0, no shadows. Only gradient: the photo overlay (allowed by the brief).
- **Grid:** 12 columns, fluid gutter, text hangs from columns 1, 5/7, 9. Sections vary spacing (tight, normal, airy, full viewport).
- **Motion language:** `expo.out` for entrances, `expo.inOut` for lids, `power3.out` for small UI. Big things slower than small. Stagger 20 to 80 ms. Only `transform`, `opacity`, `clip-path`.
- **Primary targets** answer in the verb: inner label rolls up (text moves, not just colour), dashed border resolves to solid ("tuning"), the wave resonates. Utility links (footer, legal) may only change colour.
- **One gold button in view:** the header CTA stays dashed while the hero's own gold button is on screen.

## Composition (each section a different layout family)
```
1 HERO          poster, full-bleed photo + 75% overlay, wave behind the name   | Midnight
2 FOLLOW        index list, rows with follower counts, hairline draws on hover | Midnight (wave band on top)
3 ABOUT ME      asymmetric pair: statement + his own text left, stage photo right | Bone
4 GOLD          full-bleed fact: giant "30" + one line, flat wave              | Gold
5 WHAT I TAKE   one product poster: giant "CLEAN SLATE", one order button      | Sand
6 TRANSFORMATIONS  staggered pull quotes (renders only when real quotes exist)  | Bone
7 LISTEN        podcast only (Spotify facade, loads on click)                  | Midnight (wave band on top)
8 CONTACT       "Contact me" message form                                 | Bone
9 FOOTER        finale: giant "Live like magic.", links, disclosure            | Midnight (wave band on top)
```
Wave appears on every dark and gold section; light sections are the quiet "listening" pauses.

## Genericness test
"Would a generic model land here?" A generic result would be: navy + gold, three product cards, fade-up on every
section, a centred hero over a gradient. Changed: no card grid (sticky narrative instead), no fade-up everywhere
(line-mask reveals), the concept is a single driver rather than decoration, copy is first person and specific,
and the brief's Quicksand/Marcellus pairing was replaced.

## Decisions and assumptions to confirm with the client
1. **Hero line:** "I help you take your health back into your own hands." Deliberately not "heal what big pharma can't" (a health claim that compares him to medicine; against the brief and likely ROOT Brands affiliate terms).
2. **Contact:** there is no booking calendar. The header "Contact" button scrolls to the message form at the end of the page (Calendly was removed everywhere at the client's request).
3. **About me:** the copy in `story.paragraphs` (en.ts, sv.ts) is a placeholder draft; replace with his own text. The About photo is his own (stage photo); the hero photo is still an Unsplash placeholder (credited on `/disclosure`).
4. **Follower counts:** `site.followers` in `src/data/site.ts`. A count shows only when a real number is set; empty rows show nothing.
5. **One product, one link:** Magic Drops only, label "Order Magic Drops", one destination (`PUBLIC_PRODUCT_URL`, default `https://therootbrands.com/collections/wellness?ref=michaelsh`, a collection page, not a single product page). It appears in the hero and the product section; remove the hero one if he wants it only once.
6. **Podcast only:** YouTube videos, the video page and the YouTube feed code are removed. The YouTube row stays in the Follow list as a plain channel link.
7. **Transformations:** three written stories supplied by Michael (EN as given minus emoji; SV translated by me, needs a native read), each beside a before/after pair. **Matching confirmed by Michael:** story 1 (60 days) = leg pair, story 2 (10 days) = both ear pairs, story 3 (child) = wrist + ankle pairs. Below them an infinite carousel (all pairs; next on the last slide returns to slide 1; autoplay pauses on hover/focus/touch, has a pause button, off under reduced motion), then the closing line "And many more to come. What are you waiting for?" with the product button. Pairs live in `src/data/transformations.ts`; squares are cropped from `src/assets/raw-transformation` (originals untouched). Each person shown needs written permission. The 60-day leg pair comes from Facebook screenshots of a third party's post; cropped to the photos only (no interface, name or comments). Written permission from that person is still required. Not used on purpose: two ready-made collages (`b198156f` has a burned-in "Psoriasis" label and blurred caption from someone's post, `e6fb38d2` looks like a generic internet image); and two photos with no "after" (`af0354ea`, `6fbb7e21`). The hands pair is cropped to avoid a name tattoo.
8. **Still placeholders:** Instagram, TikTok and Facebook links (platform roots), Amazon (not on the site). Contact messages go to Michael@hokkinen.com, domain (`michaelhokkinen.com`), Resend keys, Swedish native read, ROOT Brands affiliate wording, product line for Magic Drops.
