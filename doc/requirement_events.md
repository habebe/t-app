# Event Viewer — Requirements

_Analyzed from: stmarydfw.org, emic.org, nationalshrine.org_

---

## 1. Event Data Model

Each event record must capture:

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Plain text |
| `start_date` | Yes | Date + time (or all-day flag) |
| `end_date` | No | Optional; some events are open-ended |
| `all_day` | Yes | Boolean — liturgical feasts often span the full day |
| `category` | Yes | See §3 — single primary category |
| `event_type` | Yes | Recurring vs. one-time (see §5) |
| `location` | Yes | Named location or room (e.g., "Main Church", "Hall") |
| `description` | No | Rich text — may embed sub-schedules (multiple masses, confession times) |
| `image` | No | Banner image; multiple size variants stored |
| `featured` | No | Boolean — surface in homepage hero / pinned position |
| `is_livestreamed` | No | Boolean + optional stream URL |
| `language` | No | e.g., `en`, `am`, `ti`, `ar`, `es` — for bilingual services |
| `celebrant` | No | Priest or officiant name (free text) |
| `registration_url` | No | External link or internal form URL |
| `cost` | No | Default free; numeric if ticketed |
| `fasting_level` | No | See §6 — specific to Ethiopian/Coptic churches |
| `coptic_date` | No | Dual calendar display for EOTC congregation |
| `saint_of_the_day` | No | One or more saint names commemorated that day |

---

## 2. Sub-Event / Session Support

Some events contain multiple sessions within a single parent (e.g., a Sunday with a 7am Liturgy, 10am Liturgy, and 3pm Vespers). Two strategies are acceptable:

- **Preferred (structured):** Child session records linked to a parent event — each session has its own `start_time`, `end_time`, `location`, and optional `language` field.
- **Acceptable (simple):** Rich-text schedule table embedded in the parent event's description field (National Shrine pattern).

For Holy Trinity EOTC, structured child sessions are recommended because services are multilingual and times differ by language.

---

## 3. Event Categories

Flat taxonomy — one primary category per event:

| Category | Examples |
|---|---|
| **Liturgy** | Divine Liturgy, Vespers, Midnight Praise, Matins, Kidase |
| **Sacraments** | Baptism, Wedding, Confession / Reconciliation |
| **Education** | Sunday School, Bible Study, Hymn (Zema) Class, Deacon Training |
| **Youth & Family** | Youth Group, Children's Program, Family Night |
| **Ministry Meeting** | Women's Ministry, Men's Ministry, Choir, Council |
| **Special Event** | Feast Day celebration, Cultural event, Guest speaker, Concert |
| **Community** | Community outreach, Food drive, Pilgrimage |
| **Administrative** | Announcements only — no time/place required |

---

## 4. Recurring Events

The system must support three recurrence patterns:

| Pattern | Example |
|---|---|
| **Daily** | Daily morning prayer |
| **Weekly (day of week)** | Every Sunday — Divine Liturgy |
| **Monthly (Nth weekday)** | Every 3rd Saturday — Men's Breakfast |
| **Annual (fixed date)** | Feast of the Trinity — every June 27 |
| **Annual (liturgical)** | Lenten Sundays — offset from Easter |
| **One-time** | Special guest, building dedication |

Recurring events must support **per-instance overrides** — e.g., a regular Sunday Liturgy that has a different celebrant or extended hours for a major feast can be edited for that specific instance without breaking the recurring series.

---

## 5. One-Time vs. Recurring Distinction

- The UI must clearly distinguish recurring events from one-time events in both list and calendar views.
- Admins must be able to publish a one-time exception to a recurring series (e.g., "Liturgy cancelled this Saturday").
- Cancelled instances should appear as "Cancelled" rather than disappearing, so the congregation is informed.

---

## 6. Liturgical / Cultural Fields (EOTC-Specific)

These fields are unique to Ethiopian Orthodox congregations and were absent from most analyzed sites — they are required here:

| Field | Description |
|---|---|
| **Fasting level** | None / Fasting / Fasting with Abstinence / Strict Abstinence — displayed as a color badge per day on the calendar |
| **Coptic/Ethiopian calendar date** | Displayed alongside Gregorian date (e.g., "22 Yakatit 2017 E.C.") |
| **Saint(s) of the day** | Daily martyrology — one or more saints commemorated; shown in calendar cells and event detail |
| **Liturgical Sunday name** | Named Sundays of Lent and the Liturgical year (e.g., "Baeta LeMariam Sunday") |
| **Confession schedule** | Confession times listed separately per week — either as a dedicated recurring event or as a structured block within the weekly schedule |

---

## 7. Views Required

### 7a. Monthly Calendar Grid
- 7-column grid (Sun–Sat)
- Cell content per day: Gregorian date, Ethiopian date, fasting badge, event pill(s), saint name(s)
- Click a cell → expand or navigate to day view
- Color-coded fasting level as cell background or left-border stripe

### 7b. List / Agenda View
- Chronological list grouped by date
- Each event shows: title, time, location, category badge, language tag
- Infinite scroll or paginated (25 events per page)
- Collapsible date groups

### 7c. Event Detail Page
- Full description with embedded session schedule (table or structured list)
- Map or named location
- Add to calendar (`.ics` download / Google Calendar link)
- Livestream link (if applicable)
- Share buttons (Facebook, WhatsApp — primary channels for EOTC community)
- Breadcrumb: Home › Events › [Title]

### 7d. Upcoming Events Widget
- Compact, embeddable in homepage
- Shows next 3–5 events
- "View all events" link

---

## 8. Filtering & Search

| Filter | Type |
|---|---|
| Category | Multi-select tabs or chips |
| Date range | Date picker (from / to) |
| Language | Dropdown (en, am, ti, ar, es) |
| Location / Room | Dropdown |
| Fasting days only | Toggle |
| Search | Full-text search on title + description |

---

## 9. Multilingual Support

- Event titles and descriptions must support all 5 church languages: **English, Amharic, Tigrinya, Arabic, Spanish**
- Admins can enter translations per-field per-language, or leave untranslated (falls back to English)
- Language filter on the event list shows only events relevant to the selected language (or all-language events)
- Calendar UI labels (day names, month names) follow the active locale from `next-intl`

---

## 10. Registration / RSVP

- Optional per event — most church events are free and open
- If enabled, event shows a registration CTA button linking to:
  - An internal form (using our existing form pattern)
  - Or an external URL
- Registration fields (when internal): name, email, phone, number of attendees
- Confirmation email (future — not MVP)

---

## 11. Admin / Content Management

- Events managed through a CMS (Sanity is already in the project stack)
- Admin roles: Super Admin (all), Editor (create/edit), Viewer (read-only)
- Bulk operations: publish, unpublish, duplicate
- Import from iCal / `.ics` file (future)
- Export congregation-facing PDF schedule (similar to St. Mary DFW printable grid — future)

---

## 12. Notifications (Future / Post-MVP)

- Weekly email digest of upcoming events
- Push notification for major feast days
- WhatsApp broadcast (primary channel for EOTC diaspora communities)
- Automated reminder 24 hours before a registered event

---

## 13. Accessibility & SEO

- Schema.org `Event` structured data on every event detail page
- `<meta>` og:image, og:title, og:description per event
- All images must have alt text
- Keyboard-navigable calendar grid
- ARIA labels on category filters and date navigation

---

## 14. MVP Scope (Phase 1)

For the initial POC the following are in scope:

- [ ] Event data model in Sanity (schema)
- [ ] Monthly calendar grid view (Gregorian only for MVP; Ethiopian date additive in Phase 2)
- [ ] List / agenda view
- [ ] Event detail page
- [ ] Category filter
- [ ] Upcoming events widget for homepage
- [ ] Multilingual titles (en + am minimum)
- [ ] Fasting level field (stored, displayed as badge — color logic in Phase 2)

**Out of scope for MVP:**
- Ethiopian/Coptic calendar dual display
- Saint of the day
- Registration / RSVP
- Notifications
- PDF export
- iCal import/export
- Admin CMS UI (Sanity Studio handles this)
