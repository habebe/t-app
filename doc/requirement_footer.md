# Footer Component — Requirements

_Analyzed from: nationalshrine.org, emic.org_

---

## 1. Overall Philosophy

The two reference sites represent opposite ends of the spectrum:

- **National Shrine** — A comprehensive "fat footer" acting as a secondary site map with 5–7 columns, 30+ links, newsletter capture, and segmented giving options.
- **EMIC** — A minimal 2-column footer with 13 links and a dynamic "Latest Service" widget. Fast and focused.

**Recommendation for Holy Trinity EOTC:** A **medium-depth footer** — more than EMIC's minimal approach (we have multilingual and cultural needs that require more surface area), but leaner than the National Shrine's institutional depth. Priority is contact info visibility, social links, key navigation, and giving — all absent or buried in both reference sites.

---

## 2. Layout / Column Structure

A **3-column layout** on desktop, collapsing to a single stacked column on mobile.

| Column | Content |
|---|---|
| **1 — Branding & Contact** | Logo, church name, address, phone, email, service times |
| **2 — Quick Links** | Primary site navigation links grouped by category |
| **3 — Connect** | Social media icons, newsletter signup, Give CTA |

Below the three columns, a **bottom strip** containing:
- Copyright line
- Privacy Policy link
- Language selector (if not already prominent in header)

---

## 3. Branding

- Church logo (same asset as header, or a dedicated light-on-dark footer variant)
- Full legal name: **Holy Trinity Ethiopian Orthodox Tewahedo Church**
- Tagline (optional): e.g., "Serving the Greater DFW Area"
- The logo and name should link back to the homepage (`/`)

---

## 4. Contact Information

Both reference sites omit contact info from the footer — a noted usability gap. Holy Trinity's footer **must** include it directly, as a significant portion of the congregation is less web-savvy and expects address/phone in the footer.

| Field | Value |
|---|---|
| Street address | Full address (Garland, TX) |
| Phone number | Church office number |
| Email | General contact email |
| Office hours | Days and times the office is staffed |
| Service times | Sunday Liturgy times (at minimum) |

Service times should be a brief summary (e.g., "Sunday Liturgy: 9:00 AM (Am) · 11:00 AM (En)") with a link to the full schedule page.

---

## 5. Navigation Links

Grouped into **3 categories**, each with 3–5 links. Keep it shallow — footer nav is for quick wayfinding, not a full site map.

**Worship**
- Divine Liturgy Schedule
- Fasting Calendar
- Confession Times
- Events

**Services**
- Baptism Registration
- Wedding Registration
- New Member Registration
- Contact a Priest

**About**
- About the Church
- Parish History
- Clergy & Leadership
- Give / Donate

---

## 6. Social Media

Icons only (no text labels), linking to the church's official accounts. Recommended platforms for the EOTC diaspora community, in priority order:

| Platform | Priority | Notes |
|---|---|---|
| **Facebook** | Required | Primary channel for EOTC diaspora announcements |
| **YouTube** | Required | Livestreams and recorded liturgies |
| **Instagram** | Recommended | Community photos and events |
| **Telegram** | Recommended | Used heavily by Ethiopian diaspora communities |
| **X / Twitter** | Optional | Lower engagement for this demographic |

Icons should be sized for touch (minimum 44×44px tap target) and open in a new tab.

---

## 7. Give / Donate CTA

A prominent Give button is required — not buried as a plain nav link. Recommended placement: bottom of Column 3, styled distinctly.

- Button label: "Give" or "Support the Church"
- Links to: internal `/give` page or external giving platform (Tithe.ly, Pushpay, etc.)
- Secondary text: "Your generosity sustains our community."

---

## 8. Newsletter / Announcement Signup

A simple single-field email capture form with a submit button.

- Label: "Stay Connected" or "Receive Announcements"
- Placeholder: "Your email address"
- Submit: "Subscribe"
- On success: inline confirmation message (no page reload)
- Privacy note: "We respect your privacy. Unsubscribe anytime."
- Note: Announcements may include multilingual content — users should be able to select their preferred language on the signup form (future enhancement).

---

## 9. Copyright & Legal Strip

Bottom strip, small text, muted color.

```
© [Year] Holy Trinity Ethiopian Orthodox Tewahedo Church · Garland, Texas
Privacy Policy
```

- Year should be dynamically set (current year)
- Privacy Policy link required
- No cookie preference banner needed for MVP (no analytics/tracking cookies in scope)

---

## 10. Language Considerations

- All footer text (column headings, nav labels, contact labels, copyright) must be translatable via next-intl
- Social media icons and the Give button label should be translated
- Service times must reflect the language of the active locale (e.g., in Amharic locale, show Amharic service time label)
- RTL layout support required for Arabic (`ar` locale) — columns should mirror horizontally

---

## 11. Accessibility

- Wrap footer in semantic `<footer>` element with `aria-label="Site footer"`
- Navigation groups wrapped in `<nav>` with `aria-label` matching the column heading
- Social icons: each `<a>` must have a visually hidden label (e.g., `<span className="sr-only">Facebook</span>`)
- All links must have visible focus styles
- Minimum contrast ratio 4.5:1 for all text against the footer background
- No `pointer-events: none` on interactive elements (lesson from welcome page)

---

## 12. Trust Signals

Elements that establish legitimacy for new visitors and community members:

- Ethiopian Orthodox Tewahedo Church affiliation mark (if official branding exists)
- Diocese affiliation (if applicable)
- Year established (e.g., "Est. 2005" in footer tagline)
- Accreditation or charity rating badge (Charity Navigator / GuideStar — future, once registered)

---

## 13. Mobile Behavior

| Breakpoint | Layout |
|---|---|
| `< 640px` (mobile) | Single column — Branding → Contact → Quick Links → Connect → Copyright |
| `640–1024px` (tablet) | 2 columns — Branding+Contact left, Links+Connect right |
| `> 1024px` (desktop) | 3 columns as described in §2 |

- The Give button and social icons should remain visible and prominent at all breakpoints
- Service times and address should never be hidden on mobile

---

## 14. MVP Scope

In scope for initial implementation:

- [ ] 3-column desktop layout / single-column mobile
- [ ] Logo + church name + address + phone + service times summary
- [ ] Quick Links navigation (3 groups)
- [ ] Social media icons (Facebook, YouTube, Instagram minimum)
- [ ] Give CTA button
- [ ] Copyright strip with dynamic year
- [ ] All text translatable via next-intl
- [ ] `<footer>` semantic element with ARIA labels
- [ ] Arabic RTL support

Out of scope for MVP:

- [ ] Newsletter/email signup form (add in Phase 2)
- [ ] Trust signal badges
- [ ] Telegram integration
- [ ] Language selector in footer (already in header)
- [ ] Dynamic "Latest Service" widget (evaluate after events feature ships)
