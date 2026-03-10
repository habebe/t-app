# Visit Page — Requirements

_Holy Trinity Ethiopian Orthodox Tewahedo Church, Garland TX_

---

## 1. Overview & Purpose

The Visit page serves one primary audience: **people who have decided (or are close to deciding) to come in person**. Its job is to remove every practical obstacle between that decision and their arrival at the door.

Secondary audiences:
- **Returning members** who need a quick address copy or parking reminder
- **Event attendees** who arrived via an `/events` deep link
- **Families and newcomers** wanting to know what to expect before they show up

The page must answer five questions within 10 seconds of arrival:
1. Where exactly is it?
2. When should I come?
3. Where do I park?
4. What will it be like when I walk in?
5. Who do I call if I have a question?

---

## 2. Page Structure

```
┌──────────────────────────────────────────────────────┐
│  PAGE HEADER — hero image (church exterior) + H1     │
├──────────────────────────────────────────────────────┤
│  SERVICE TIMES — clear, scannable schedule           │
├──────────────────────────────────────────────────────┤
│  LOCATION & MAP — address + embedded map + CTA       │
├──────────────────────────────────────────────────────┤
│  PARKING & ARRIVAL NOTES                             │
├──────────────────────────────────────────────────────┤
│  WHAT TO EXPECT — newcomer-focused walkthrough       │
├──────────────────────────────────────────────────────┤
│  CONTACT — phone / email / contact priest link       │
└──────────────────────────────────────────────────────┘
```

---

## 3. Page Header

- **Background image**: `building.jpg` or `church.jpg` — red-brick exterior with white steeple, dusk sky. Best image to orient first-time visitors so they can recognize the building on arrival.
- Dark overlay consistent with site style (`bg-[#002147]/60`)
- **H1**: "Plan Your Visit" (localized)
- **Subtext**: Brief welcoming sentence — "We are glad you are coming. Here is everything you need."
- Height: `min-h-[320px]` — shorter than the landing hero; this is a content page not a brand moment

---

## 4. Service Times

The most important section — displayed prominently, not buried.

### 4a. Layout

```
┌─────────────────────────────────────────────────────┐
│  SUNDAY LITURGY                                     │
│  ─────────────────                                  │
│  🕘  9:00 AM    Amharic / Ethiopian Liturgy         │
│  🕙  11:00 AM   English Liturgy                     │
│                                                     │
│  OFFICE HOURS                                       │
│  ─────────────────                                  │
│  📅  Monday – Friday: 9:00 AM – 5:00 PM            │
└─────────────────────────────────────────────────────┘
```

- Use a two-column card layout on desktop; stacked on mobile
- Bold time, regular weight label
- Include a note for major fasting seasons or feast days if service times change
- Link to `/events` for full liturgical calendar

### 4b. Data Source

- MVP: hardcoded in locale JSON files (`visit.service_*`)
- Post-MVP: pulled from Sanity `siteSettings` document (same source as footer and service times bar)

---

## 5. Location & Map

### 5a. Address Block

```
Holy Trinity Ethiopian Orthodox Tewahedo Church
[Street Address]
Garland, Texas [ZIP]

📞  (972) 000-0000
✉️  info@holytrinity.org
```

- Clearly formatted, copy-friendly
- "Get Directions" button → deep-links to Google Maps with the church address pre-filled
  - `https://maps.google.com/?q=...` (address URL-encoded)
  - Opens in new tab on desktop; triggers native Maps app on mobile

### 5b. Map Embed

- **MVP**: Static map image (screenshot of Google Maps) with a `<a>` wrapper linking to Google Maps — zero JS, instant load, no API key required
- **Post-MVP**: Interactive Google Maps embed (`<iframe>`) with church pin
- Map image dimensions: `16:9` on desktop, full-width on mobile
- Alt text: "Map showing Holy Trinity Church location in Garland, Texas"

### 5c. Layout

Two-column on desktop (address block left | map right), single column on mobile (map below address).

---

## 6. Parking & Arrival Notes

Short, practical. Bullet list or icon-annotated card.

Suggested content (to be confirmed with church admin):
- Parking lot location (e.g., "behind the building on [Street Name]")
- Street parking availability
- Arrive 10–15 minutes early for Sunday Liturgy
- Children are welcome and cherished in our services
- Dress: modest and respectful; head coverings welcomed for women
- Shoes are typically removed before entering the sanctuary

> **Open question §12.1**: What are the exact parking details? Is there an on-site lot? Is street parking available?

---

## 7. What to Expect (Newcomer Section)

A friendly, non-intimidating walkthrough for first-time visitors. Tone: warm, not instructional. Purpose: eliminate anxiety for someone who has never attended an Orthodox service.

### 7a. Suggested Content Blocks

**"When You Arrive"**
A greeter will welcome you at the door. You are invited to join us wherever you feel comfortable.

**"The Service"**
Our Sunday Liturgy is a full Divine Liturgy of the Ethiopian Orthodox Tewahedo Church. The 9:00 AM service is conducted in Amharic; the 11:00 AM service in English. Both last approximately 2–3 hours. You are welcome to come for any portion.

**"Dress"**
Modest, respectful clothing. Head coverings are welcomed for women. Shoes are removed before entering the sanctuary.

**"Children"**
Children are deeply welcome. They are a living part of our community. A quiet area is available if needed.

**"Communion"**
Holy Communion is received by baptized members of the Ethiopian Orthodox Tewahedo Church. Visitors are warmly welcome to attend and observe.

### 7b. Design

- Alternating icon + paragraph blocks, or a simple accordion on mobile
- Soft background (`bg-gray-50`) to visually separate from the location section
- No overwhelming wall of text — keep each block to 2–3 sentences

---

## 8. Contact Section

Simple, at the bottom. Provides reassurance: "if you still have questions, reach out."

```
Have questions before your visit?
We would love to hear from you.

[Contact a Priest →]   [Call Us →]   [Email →]
```

- "Contact a Priest" → `/form/contact`
- "Call Us" → `tel:(972)000-0000`
- "Email" → `mailto:info@holytrinity.org`

---

## 9. Localization

All text content is localized across all 5 languages: **English, Amharic (am), Tigrinya (ti), Arabic (ar), Spanish (es)**.

New locale namespace: `visit`

| Key | Example (EN) |
|---|---|
| `title` | Plan Your Visit |
| `subtitle` | We are glad you are coming. Here is everything you need. |
| `service_times_heading` | Service Times |
| `sunday_liturgy_label` | Sunday Liturgy |
| `service_am_time` | 9:00 AM |
| `service_am_lang` | Amharic / Ethiopian Liturgy |
| `service_en_time` | 11:00 AM |
| `service_en_lang` | English Liturgy |
| `office_hours_label` | Office Hours |
| `office_hours_detail` | Monday – Friday: 9:00 AM – 5:00 PM |
| `full_calendar_link` | View Full Liturgical Calendar |
| `location_heading` | Location |
| `address_name` | Holy Trinity Ethiopian Orthodox Tewahedo Church |
| `get_directions` | Get Directions |
| `parking_heading` | Parking & Arrival |
| `expect_heading` | What to Expect |
| `expect_arrive_title` | When You Arrive |
| `expect_arrive_body` | A greeter will welcome you at the door… |
| `expect_service_title` | The Service |
| `expect_service_body` | Our Sunday Liturgy… |
| `expect_dress_title` | Dress |
| `expect_dress_body` | Modest, respectful clothing… |
| `expect_children_title` | Children |
| `expect_children_body` | Children are deeply welcome… |
| `expect_communion_title` | Communion |
| `expect_communion_body` | Holy Communion is received by baptized members… |
| `contact_heading` | Have Questions? |
| `contact_subtext` | We would love to hear from you before your visit. |
| `contact_cta_priest` | Contact a Priest |
| `contact_cta_call` | Call Us |
| `contact_cta_email` | Email Us |

---

## 10. Images

| Section | File | Rationale |
|---|---|---|
| Page header | `building.jpg` or `church.jpg` | Red-brick exterior / white steeple — helps people recognize the building before arriving |
| What to Expect | `worship_28.jpg` (thumbnail) | Shows the interior so newcomers know what to expect visually — not a surprise |
| Contact section | `image_2.jpg` or `image_4.jpg` | Priest at pulpit — warm, personal, appropriate for "contact us" context |

---

## 11. Accessibility

- Map image has descriptive `alt` text with address
- "Get Directions" link opens in new tab with `aria-label="Get directions to Holy Trinity Church (opens in new tab)"`
- Service time table uses `<time>` elements with `datetime` attributes
- Accordion (if used for What to Expect) is keyboard-navigable with `aria-expanded`
- All contact links (`tel:`, `mailto:`) have descriptive labels, not just raw phone numbers

---

## 12. Open Questions

| # | Question | Impact |
|---|---|---|
| 12.1 | What are the exact parking details (lot location, street availability)? | Required content for Parking section |
| 12.2 | Is there a Sunday School or children's program running during the 11 AM service? | Affects "Children" block wording |
| 12.3 | Are shoes always removed, or only in certain areas? | Affects "Dress / Arrival" guidance |
| 12.4 | Is there a specific greeter ministry / welcome team? | Personalizes the "When You Arrive" block |
| 12.5 | Exact street address and ZIP code for maps link? | Required for Get Directions CTA |

---

## 13. MVP Scope

### In Scope

- [ ] Page header with `building.jpg` background + H1
- [ ] Service times section (hardcoded from locale JSON)
- [ ] Address block with "Get Directions" link (static Google Maps URL)
- [ ] Static map image (screenshot) with Google Maps deep-link wrapper
- [ ] Parking & Arrival notes (placeholder content until §12 answers received)
- [ ] What to Expect — 5 content blocks (text only, no accordion)
- [ ] Contact section with 3 CTAs
- [ ] Fully localized in all 5 languages
- [ ] Responsive layout (mobile / tablet / desktop)

### Post-MVP (Phase 2)

- [ ] Interactive Google Maps embed
- [ ] Sanity `siteSettings` as data source for service times and address
- [ ] Photo gallery of interior (so newcomers can preview the sanctuary)
- [ ] Printable / shareable "directions card"
- [ ] Live indicator: "Service is happening now" banner (Sunday mornings)

## 14. Answers

| # | Question | Impact |
|---|---|---|
| 14.1 | There are parking spots in the back of the church.
| 14.2 | Yes rigth after the divine liturgy
| 14.3 | Shoes are never allowed in the church | Dress modestly |
| 14.4 | No specific greeters but there are always tons of people that will welcome and guide you.   
| 14.5 | 4406 Broadway Blvd, Garland, TX 75043