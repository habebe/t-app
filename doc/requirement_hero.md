# Landing Page — Hero Section Requirements

_Holy Trinity Ethiopian Orthodox Tewahedo Church, Garland TX_

---

## 1. Overview & Purpose

The hero section is the first thing every visitor sees. It has one job: make the right person feel immediately at home and give them the next step. For this parish that means:

- **Ethiopian Orthodox members** → confirm they are in the right place; see service times
- **Inquirers / seekers** → feel welcomed; understand what this community is
- **Diaspora visitors** → sense the Ethiopian Orthodox identity without needing to read much
- **Everyone** → find the most important action (visit, watch live, give, contact) within 3 seconds

Reference sites studied: EMIC (emic.org), National Shrine (nationalshrine.org), Holy Trinity Dallas (holytrinitydallas.org). Key takeaways:
- A full-viewport image with a dark overlay and centered text is the universal baseline for reverent church sites
- National Shrine's deep navy + blue palette is nearly identical to ours — a high bar for solemnity
- EMIC and Holy Trinity Dallas show that a **rotating carousel + quick-action tiles below** converts well for community-oriented churches
- Service times are almost always surfaced in or immediately below the hero — visitors need this without scrolling

---

## 2. Hero Structure

### 2a. Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER (sticky, transparent over hero, opaque on   │
│  scroll)                                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│  HERO — full-viewport-height (100dvh) on desktop,   │
│          85dvh on mobile                            │
│                                                     │
│  Background: full-bleed image (or video loop)       │
│  Overlay: dark gradient (bottom-to-top + center     │
│           radial) — ensures text legibility over    │
│           any image                                 │
│                                                     │
│  Content (vertically centered, horizontally         │
│  centered or slightly left on desktop):             │
│    • EYEBROW label (small caps)                     │
│    • HEADLINE (church name or tagline)              │
│    • BODY (1–2 sentences welcoming / describing)    │
│    • CTA BUTTONS (primary + secondary)              │
│                                                     │
│  Slide indicators (dots) — bottom center            │
│  Prev / Next arrows — sides (desktop only)          │
│                                                     │
├─────────────────────────────────────────────────────┤
│  SERVICE TIMES BAR (anchored at bottom of hero or   │
│  immediately below) — see §5                        │
├─────────────────────────────────────────────────────┤
│  QUICK-ACTION TILES — see §6                        │
└─────────────────────────────────────────────────────┘
```

### 2b. Background Image Treatment

| Property | Value |
|---|---|
| Size | `object-cover` — fills the full container regardless of viewport |
| Position | `object-center` default; `object-top` available per slide for portrait shots |
| Overlay | Linear gradient: `rgba(0,21,47,0.65)` top → `rgba(0,21,47,0.45)` bottom, plus a center radial lightening for text legibility |
| Fallback | Solid `#002147` (navy) if image fails to load |

> The overlay must be dark enough to guarantee WCAG AA contrast for white text at all times — no matter what image is uploaded in Sanity.

---

## 3. Carousel Slides

The hero cycles through 2–4 slides. Each slide is independently authored in Sanity CMS.

### 3a. Slide Data Model (Sanity)

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | Localized string | Yes | Main headline — short (3–8 words) |
| `subtitle` | Localized string | No | Supporting sentence (1–2 lines max) |
| `eyebrow` | Localized string | No | Small label above headline (e.g., "Welcome" / "Now Streaming") |
| `background_image` | Sanity image | Yes | Minimum 1920×1080; hotspot supported |
| `background_video_url` | URL | No | Auto-play looping video (muted, no controls); image used as poster |
| `cta_primary_label` | Localized string | No | Button text |
| `cta_primary_href` | String | No | Internal path (e.g., `/visit`) |
| `cta_secondary_label` | Localized string | No | Second button text |
| `cta_secondary_href` | String | No | Internal path |
| `text_alignment` | Enum: `center` \| `left` | No | Default: `center` |
| `order` | Number | Yes | Controls display sequence |
| `active` | Boolean | Yes | Unpublished slides are hidden |

### 3b. Default Slide Set (Seed Content)

**Slide 1 — Welcome**
- Eyebrow: "Welcome"
- Headline: "Holy Trinity Ethiopian Orthodox Tewahedo Church"
- Subtitle: "Serving the Greater Dallas–Fort Worth Area"
- CTA Primary: "Plan Your Visit" → `/visit`
- CTA Secondary: "Watch Live" → `/live`

**Slide 2 — Sunday Liturgy**
- Eyebrow: "Join Us This Sunday"
- Headline: "Divine Liturgy at 9:00 AM & 11:00 AM"
- Subtitle: "Amharic and English services every Sunday in Garland, Texas"
- CTA Primary: "Get Directions" → `/visit`

**Slide 3 — Give / Campaign** _(conditional — shown only if a campaign is marked `is_featured`)_
- Eyebrow: "Support Our Church"
- Headline: (campaign title from Sanity)
- Subtitle: (campaign short description)
- CTA Primary: "Give Now" → `/give/campaigns/[slug]`

### 3c. Carousel Behavior

| Property | Value |
|---|---|
| Auto-play | Yes — 5-second interval |
| Pause on hover | Yes (desktop) |
| Pause on touch | Yes (mobile — advances on swipe) |
| Loop | Continuous |
| Transition | Cross-fade (300 ms) |
| Slide indicators | Dot nav, bottom-center, visible on all breakpoints |
| Prev/Next arrows | Visible on desktop (≥ 1024px); hidden on mobile |
| Keyboard | Left/Right arrow keys advance slides |
| Reduced motion | If `prefers-reduced-motion: reduce`, disable auto-play and use instant transition |

---

## 4. Text & CTA Content

### 4a. Typography

| Element | Style |
|---|---|
| Eyebrow | `text-xs font-semibold uppercase tracking-widest text-[#1b75bc]` |
| Headline | `text-4xl sm:text-5xl lg:text-6xl font-bold text-white` — serif optional for desktop |
| Subtitle | `text-lg sm:text-xl text-gray-200 max-w-2xl` |

### 4b. CTA Buttons

**Primary button** — solid, high-contrast
```
bg-[#1b75bc] text-white hover:bg-[#1565a8]
px-7 py-3 rounded-md text-sm font-semibold
```

**Secondary button** — ghost / outline
```
border border-white text-white hover:bg-white/10
px-7 py-3 rounded-md text-sm font-semibold
```

Both buttons link to internal routes. External links (e.g., YouTube livestream) open in a new tab.

---

## 5. Service Times Bar

A compact band anchored at the bottom of the hero (or immediately below it) — the single most frequently sought piece of information on any church site.

### 5a. Layout

```
┌────────────────────────────────────────────────────────────────┐
│  🕐  Sunday Liturgy: 9:00 AM (Amharic) · 11:00 AM (English)   │
│       Office Hours: Mon–Fri 9 AM – 5 PM  |  (972) 000-0000    │
└────────────────────────────────────────────────────────────────┘
```

- Dark background: `bg-[#002147]/90` with `backdrop-blur-sm`
- White text
- Responsive: stacks vertically on mobile (service times | phone)
- "Get Directions" or location icon links to `/visit`

### 5b. Sanity Source

Service times are authored once in Sanity `siteSettings` document and reused here and in the footer. Fields:
- `sunday_liturgy_am` — time + language label
- `sunday_liturgy_en` — time + language label
- `office_hours` — text string
- `phone` — formatted phone number

---

## 6. Quick-Action Tiles

Immediately below the hero — 3 to 4 tiles in a horizontal row (grid on desktop, 2×2 or single column on mobile). Inspired by EMIC's approach; these give visitors a clear next step for the most common needs.

### 6a. Default Tiles

| # | Icon | Heading | Sub-label | Link |
|---|---|---|---|---|
| 1 | `CalendarDaysIcon` | Schedule & Calendar | View liturgy times and events | `/events` |
| 2 | `VideoCameraIcon` | Watch Live | Stream Sunday Liturgy | `/live` |
| 3 | `HeartIcon` | Give | Support our church | `/give` |
| 4 | `MapPinIcon` | Plan Your Visit | Directions and parking | `/visit` |

### 6b. Style

- `bg-white` tiles on light background, OR dark tiles (`bg-gray-900`) that contrast with the hero above
- Hover: slight lift (`hover:-translate-y-1 hover:shadow-lg transition`)
- Each tile: icon (indigo/blue), bold heading, small subtext, full-tile link
- Border accent on left edge: `border-l-4 border-[#1b75bc]`

### 6c. CMS Authoring

Tiles are hardcoded for MVP. Post-MVP: admin can reorder or toggle tiles in Sanity `siteSettings`.

---

## 7. Localization

All text content in the hero is fully localized across all 5 languages: **English, Amharic (am), Tigrinya (ti), Arabic (ar), Spanish (es)**.

| Element | Source |
|---|---|
| Slide title / subtitle / eyebrow | Localized fields in the `heroSlide` Sanity document |
| CTA button labels | Localized fields in `heroSlide` |
| Service times bar | `messages/{locale}.json` — `hero.service_times` namespace |
| Quick-action tile labels | `messages/{locale}.json` — `hero.tiles` namespace |

Arabic (`ar`) and other RTL-adjacent scripts render with `dir="rtl"` at the page level — the hero text alignment and button order must respect this.

---

## 8. Background Image / Video Sourcing

### 8a. Ideal Image Subjects

The background imagery should evoke the Ethiopian Orthodox Tewahedo tradition:

- Interior of the Garland sanctuary (iconostasis, processional cross, altar candles)
- Congregation gathered for Sunday Liturgy — community and belonging
- Priest in vestments during service (not posed — candid liturgical moments)
- Exterior of the church building (for identity / recognition)
- Ethiopian Orthodox iconography (close-ups of icons or tabot processional)

### 8b. Video (Optional Enhancement)

A 15–30 second looping video clip (muted, no audio) of the Sunday Liturgy creates an immediate emotional connection — used on sites like nationalshrine.org. The video must:
- Be encoded at ≤ 8 MB for web (1080p WebM + MP4 fallback)
- Auto-play, muted, loop, `playsinline`
- Never play audio
- Fall back gracefully to the static image if video fails to load

---

## 9. Mobile Behavior

| Breakpoint | Behavior |
|---|---|
| Mobile (< 640px) | Full-height hero (85dvh); text centered; single CTA button; no prev/next arrows; swipe to change slide; service times bar stacked vertically |
| Tablet (640–1023px) | Hero 90dvh; both CTA buttons visible; dots navigation visible |
| Desktop (≥ 1024px) | Hero 100dvh; prev/next arrows visible; text left-aligned or centered per slide setting |

---

## 10. Accessibility

- All background images have `aria-hidden="true"` (decorative)
- Carousel live region: `aria-live="polite"` announces slide changes to screen readers
- CTA buttons have descriptive `aria-label` attributes (not just "Learn More")
- Dots navigation: `role="tablist"` with each dot as `role="tab"` and `aria-selected`
- Keyboard: Tab focuses prev/next/dots; Enter/Space activates; Escape stops auto-play
- Pause button available (hamburger icon or dedicated pause control) for users who need it
- Minimum contrast ratio: 4.5:1 for all text against the overlaid background

---

## 11. Performance

| Concern | Mitigation |
|---|---|
| LCP (Largest Contentful Paint) | First slide image served via Next.js `<Image priority />` with `eager` loading; all subsequent slides lazy-loaded |
| CLS (Cumulative Layout Shift) | Hero container has fixed `aspect-ratio` or explicit height set before image loads |
| Video autoplay | Video not loaded on slow connections (`prefers-reduced-data` or `effectiveType !== "4g"`) |
| Image sizing | Sanity image URL API generates `w=1920&auto=format&q=75` for desktop; `w=828` for mobile |

---

## 12. Sanity Schema — `heroSlide`

```ts
// To be deployed alongside hero implementation
{
  name: "heroSlide",
  type: "document",
  fields: [
    { name: "title",              type: "localizedString",  title: "Headline" },
    { name: "subtitle",           type: "localizedString",  title: "Subtitle" },
    { name: "eyebrow",            type: "localizedString",  title: "Eyebrow Label" },
    { name: "background_image",   type: "image",            title: "Background Image", options: { hotspot: true } },
    { name: "background_video_url", type: "url",            title: "Background Video URL (optional)" },
    { name: "cta_primary_label",  type: "localizedString",  title: "Primary Button Label" },
    { name: "cta_primary_href",   type: "string",           title: "Primary Button Link" },
    { name: "cta_secondary_label",type: "localizedString",  title: "Secondary Button Label" },
    { name: "cta_secondary_href", type: "string",           title: "Secondary Button Link" },
    { name: "text_alignment",     type: "string",           options: { list: ["center","left"] } },
    { name: "order",              type: "number",           title: "Display Order" },
    { name: "active",             type: "boolean",          title: "Show This Slide", initialValue: true },
  ]
}
```

---

## 13. MVP Scope

### In scope

- [ ] Static hero (single slide, no carousel) with hardcoded default content — no Sanity dependency for launch
- [ ] Full-viewport background image with dark overlay and centered text
- [ ] Church name headline + tagline subtitle (localized in all 5 locale JSON files)
- [ ] Two CTA buttons: "Plan Your Visit" + "Watch Live"
- [ ] Service times bar (content from locale JSON files for MVP; migrated to Sanity `siteSettings` post-MVP)
- [ ] 4 quick-action tiles below hero (hardcoded links for MVP)
- [ ] Responsive layout (mobile / tablet / desktop)
- [ ] Reduced-motion support

### Post-MVP (Phase 2)

- [ ] Full carousel with 2–4 Sanity-authored slides
- [ ] Auto-play + swipe + keyboard navigation
- [ ] Background video support
- [ ] Sanity `siteSettings` for service times and tile configuration
- [ ] Featured campaign slide (auto-injected when `is_featured` campaign exists)
- [ ] Slide-level analytics (track which CTA was clicked)

---

## 14. Open Questions

| Question | Impact |
|---|---|
| 1. Does the church have professional photos of the Garland sanctuary interior? | Determines if a stock image is needed for launch |
| 2. Is there video footage of a Sunday Liturgy? | Enables the video hero enhancement |
| 3. Should the hero tagline emphasize the Ethiopian identity ("Ethiopian Orthodox Tewahedo") or be more universally welcoming ("All are welcome")? | Tone decision for headline copy |
| 4. Should service times appear inside the hero overlay or in a separate band below? | Layout decision; both are common; band is more accessible |
| 5. Is a "Watch Live" CTA always relevant, or is it only relevant on Sunday mornings? | May need to be conditionally shown based on a `is_streaming` flag in Sanity |


## 15. Answers
1. Yes, but we will not use it right now.
2. Yes, but that is confusing so let us leave it out.
3. It should be universally welcoming while focusing on the authentic Orthodox faith that all can take part in.
4. Maybe,
5. Leave there for now.

---

## 16. Image Catalog & Selections

All images are in `public/images/`. 47 images reviewed.

### Selected Hero Carousel Images

| Slide | File | Subject | Message |
|---|---|---|---|
| **1 (primary)** | `worship_28.jpg` | Full sanctuary wide shot — congregation filling both sides, clergy at altar, Holy Trinity painting at apex, icons on all walls, red carpet | "This is our community — alive, ancient, and beautiful." Immediately communicates scale, tradition, and belonging. **This is the most powerful image in the collection.** |
| **2** | `worship_22.jpg` | Wide sanctuary during major feast — tabot procession, red ceremonial umbrellas (qoqab), clergy in gold/red vestments, full congregation | Shows the Ethiopian Orthodox tradition at its most visually distinctive. Tells a newcomer: "this is a living tradition, not a museum." |
| **3** | `worship_27.jpg` | Joyful celebration — people clapping, smiling, young man with kebero drum, all ages | The warmth and welcome shot. Pure joy. Tells a newcomer: "you will be received here with love." |

### Image Catalog by Category

#### Sanctuary Interior (wide)
| File | Description | Recommended Use |
|---|---|---|
| `worship_21.jpg` | Full sanctuary, Tabot procession, full congregation | Hero alternate / Events header |
| `worship_22.jpg` | Wide feast liturgy, colorful qoqab umbrellas | **Hero Slide 2** |
| `worship_23.jpg` | Rich ceremonial shot, clergy in vestments with icons | Liturgy/Services page |
| `worship_25.jpg` | Similar to worship_28, full congregation | Events or About page |
| `worship_28.jpg` | Best wide shot — entire sanctuary packed, icons prominent | **Hero Slide 1** |
| `worship_29.jpg` | Duplicate angle of worship_21 | Backup |

#### Altar / Choir Close-Ups (interior)
| File | Description | Recommended Use |
|---|---|---|
| `worship_4.jpg` | Clergy and choir at altar, Mary icon and Cross visible | Services / Liturgy page header |
| `worship_5.jpg` | Young deacons in white robes singing at altar | Sermons / Music Ministry |
| `worship_9.jpg` | Full iconostasis view with clergy and congregation | About / Faith page |
| `worship_14.jpg` | Youth choir singing, processional umbrellas behind | Youth Ministry |
| `worship_20.jpg` | Children with prayer sticks and drums in sanctuary | Youth / Sunday School |
| `worship_36.jpg` | Clergy holding Holy Virgin icon with umbrella | Feast Day announcements |

#### Celebration / Community Joy
| File | Description | Recommended Use |
|---|---|---|
| `worship_27.jpg` | Joyful clapping and drum, all ages smiling | **Hero Slide 3** |
| `image_5.jpg` | Women and children in white netela, Ethiopian flag colors | Events / Community page |
| `image_6.jpg` | Large outdoor processional with prayer sticks and drums | Events page |
| `priest_1.jpg` | Clergy cutting Ethiopian New Year cake — joyful | Community / Events page |

#### Clergy (individual / portrait)
| File | Description | Recommended Use |
|---|---|---|
| `image_2.jpg` | Priest at pulpit, Mary and Child icon behind | **Contact a Priest page header** |
| `image_4.jpg` | Priest in white at pulpit, Christ on Cross behind | About / Contact alternate |
| `priest_2.jpg` | Priest in grey addressing children | Youth / Education page |
| `priest_3.jpg` | Priest reading scripture with microphone | Sermons page |
| `priest_4.jpg` | Two clergy in full blue and gold vestments | Clergy & Leadership page |
| `piests_1.jpg` | Group clergy photo | Clergy & Leadership page |

#### Liturgical Detail (abstract / close-up)
| File | Description | Recommended Use |
|---|---|---|
| `worship_3.jpg` | Candles with prayer cross-staff and sistrum close-up | Section dividers, Give page, Prayer page |
| `worship_11.jpg` | Three-panel: priest, crown/cross close-up, deacon | Sermons page |
| `worship_15.jpg` | Three-panel: deacon, golden processional cross, women singing | Story/gallery use |

#### Iconography / Art
| File | Description | Recommended Use |
|---|---|---|
| `trinity.jpg` | Horizontal Holy Trinity icon with angels | Faith/Theology page, decorative divider |
| `dbht.jpg` | Church seal/logo (gold laurel, DBHT text) | Logo / branding use only |

#### Exterior / Building
| File | Description | Recommended Use |
|---|---|---|
| `building.jpg` / `church.jpg` | Red-brick exterior with white steeple, dusk sky | Visit / Directions page |

### Images to Avoid for Hero
- `building.jpg` / `church.jpg` — Generic exterior, not distinctive enough
- `image_1.jpg` — Appears to be a larger cathedral, not the Garland sanctuary
- `priest_1.jpg` — Cake-cutting is too casual for hero
- `dbht.jpg` — Logo on white, not a photo
- Multi-panel composites — lose impact at full-bleed width
- `mesfin.avif` — Needs format conversion before use
