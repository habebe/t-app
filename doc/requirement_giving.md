# Giving & Donations — Requirements

_Holy Trinity Ethiopian Orthodox Tewahedo Church, Garland TX_

---

## 1. Overview

The giving system serves two distinct but related purposes:

1. **Recurring contributions** — ongoing membership obligations (tithes, monthly dues) that sustain the church's operating budget. These behave like a subscription and are the primary revenue source.
2. **Campaign donations** — time-bound, goal-driven fundraising drives for specific purposes (building fund, equipment, mission trips). These have a target amount and a deadline.

Usability is the top priority. A first-time donor must be able to complete a gift in under 60 seconds, on a phone, with no account required. Complexity should be hidden behind defaults, not eliminated.

---

## 2. Donation Types

### 2a. Recurring Contributions (Membership / Tithe)

The foundation of the church's giving model. Modeled as a subscription with a freely chosen amount and frequency.

| Property | Details |
|---|---|
| **Frequencies** | Weekly, Monthly, Yearly |
| **Amount** | Donor-chosen; suggested amounts displayed (e.g., $20 / $50 / $100 / custom) |
| **Fund designation** | General Fund (default), or a specific fund (see §5) |
| **Start date** | Immediately or a future date |
| **Management** | Donor must be able to pause, resume, change amount, or cancel without calling the church |
| **Authentication** | Lightweight — email + verification link (no password required) |
| **Receipt** | Automatic email after each charge |
| **Annual summary** | Tax-deductible contribution statement emailed in January |

**EOTC-specific context:**
Ethiopian Orthodox congregants are accustomed to monthly membership dues ("mahiber" or general church dues). The system should frame recurring giving as "Monthly Contribution" rather than "subscription" in the UI, to match cultural expectation. Weekly giving maps to tithe practice.

---

### 2b. One-Time Donations

A single gift not tied to any campaign or recurring schedule.

| Property | Details |
|---|---|
| **Amount** | Donor-chosen; suggested amounts displayed |
| **Fund designation** | General Fund or specific fund |
| **Guest giving** | No account required — name + email sufficient |
| **In honor / memorial** | Optional field ("In memory of [name]" or "In honor of [name]") |
| **Receipt** | Immediate email confirmation |

---

### 2c. Campaign / Fundraising Donations

A donation directed toward a specific fundraising campaign with a stated goal and timeline (see §3). Mechanically identical to a one-time donation but linked to a campaign record.

A campaign donation may also be pledged as recurring (e.g., $50/month until the campaign closes or the goal is met).

---

## 3. Fundraising Campaign Model

A campaign is a distinct fundraising drive with a goal, a deadline, and a public progress tracker.

### 3a. Campaign Data Fields

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Localized (all 5 languages) |
| `description` | Yes | Rich text — explains purpose, urgency, impact |
| `goal_amount` | Yes | Target dollar amount |
| `current_amount` | Yes | Real-time or near-real-time sum of all donations toward this campaign |
| `start_date` | Yes | When the campaign opens for donations |
| `end_date` | No | Optional deadline; if set, a countdown is shown |
| `image` | No | Hero banner for the campaign |
| `fund_designation` | Yes | Linked to the fund this campaign feeds |
| `status` | Yes | `active`, `paused`, `completed`, `cancelled` |
| `is_featured` | No | Surfaces on the homepage giving widget |
| `minimum_donation` | No | Optional floor amount (e.g., "Minimum $10") |
| `allow_recurring` | No | Whether donors can pledge recurring gifts to this campaign |

### 3b. Campaign Progress Display

Every active campaign must display:

- **Progress bar** — visual fill from 0% to 100% of goal
- **Current amount raised** — dollar total (formatted, e.g., "$12,450")
- **Goal amount** — e.g., "of $25,000"
- **Percentage funded** — e.g., "49% funded"
- **Donor count** — optional; e.g., "87 donors" (shows momentum / social proof)
- **Time remaining** — if `end_date` is set: "14 days left", "Closes March 15"; if no deadline: omitted
- **Status badge** — "Active", "Goal Reached!", "Campaign Closed"

### 3c. Campaign Completion Behavior

- When `current_amount >= goal_amount`: status auto-transitions to `completed`; progress bar shows 100% with a visual celebration state; donors receive a thank-you email noting the goal was met
- When `end_date` passes with goal not met: status transitions to `closed`; page remains visible with final totals
- Admin can manually close or extend any campaign

### 3d. Campaign Examples (Church Context)

| Campaign | Typical Goal | Notes |
|---|---|---|
| Building Fund | $200,000+ | Long-running, no hard deadline |
| New Sound System | $8,000 | Short, 60-day deadline |
| Feast Day Collection | $5,000 | Tied to specific liturgical feast |
| Roof Repair | $30,000 | Urgent, deadline-driven |
| Mission / Outreach Trip | $3,000 | Small, time-limited |
| Cemetery Fund | Ongoing | Perpetual, no deadline |
| Youth Ministry Fund | Varies | Seasonal |

---

## 4. Fund Designations

Every donation is assigned to a **fund** — the internal budget category it supports. This gives the administration reporting clarity and lets donors choose where their gift goes.

### Suggested Funds

| Fund | Description |
|---|---|
| **General Fund** | Default — operating expenses, utilities, staff |
| **Building Fund** | Construction, renovation, property acquisition |
| **Clergy Support** | Direct support for the priest(s) |
| **Education Fund** | Sunday school, materials, teacher training |
| **Youth Ministry** | Youth programs and activities |
| **Women's Ministry** | Women's group activities and outreach |
| **Cemetery Fund** | Maintenance and expansion of church cemetery |
| **Outreach / Mission** | Community service and mission trips |
| **Memorial Fund** | Gifts in memory or honor of a person |
| **Feast Day Collection** | Special liturgical feast day offering |

Rules:
- Donors may designate their gift to any active fund
- General Fund is pre-selected by default to reduce decision fatigue
- Admin can add, rename, or archive funds; archived funds stop appearing in donor dropdowns but existing records are preserved

---

## 5. Collection Methods

### 5a. Electronic (Online)

The primary push should be toward electronic giving for traceability, receipts, and donor management.

| Method | Notes |
|---|---|
| **Credit / Debit Card** | Via Stripe or Square — Visa, MC, Amex, Discover |
| **ACH Bank Transfer** | Lower fees than card; requires bank account + routing number |
| **Apple Pay / Google Pay** | One-tap on mobile via Stripe; critical for usability |
| **Zelle** | Extremely popular in Ethiopian diaspora; bank-to-bank, no fee; requires a church-registered phone or email address; **manual reconciliation** — no API |
| **Cash App** | Common among younger members; similar manual reconciliation |
| **PayPal** | Widely trusted; higher fees but high familiarity |
| **Venmo** | Popular among younger donors; manual reconciliation |
| **QR Code** | Printed in bulletins, on screens during service, and on the website — routes to the giving page with a pre-selected fund or campaign |
| **Text-to-Give** | Donor texts a keyword (e.g., "GIVE") to a church number and receives a giving link; future consideration |

**Fee Considerations:**
- Processing fees (typically 2.2%–2.9% + $0.30/transaction for card) should be surfaced transparently
- Offer donors the option to "cover the fee" by adding it to their gift
- Zelle, Cash App, and Venmo are fee-free to the donor and church but require manual entry

### 5b. Physical (In-Person)

Physical giving must be acknowledged in the system for accurate record-keeping and donor statements.

| Method | Notes |
|---|---|
| **Offering Basket / Envelope** | Collected during Divine Liturgy; envelopes may be pre-numbered for member tracking |
| **Offering Envelope (by mail)** | Some members mail checks monthly |
| **Check at Office** | Dropped off or mailed to the church office |
| **Money Order** | Used by some members without bank accounts |
| **Cash at Office** | Accepted; office staff records and issues a paper receipt |

**Admin entry flow:** Office staff must be able to manually log a physical donation (date, amount, fund, method, donor name or envelope number) so it appears in the donor's giving history and annual statement.

---

## 6. Donor Experience & Usability

### 6a. Core Principles

1. **Three taps to give on mobile** — Amount → Payment method → Confirm. No more.
2. **No account required for one-time gifts** — name + email only
3. **Guest checkout first, account second** — after a successful gift, offer to save payment info; do not require it upfront
4. **Suggested amounts reduce friction** — pre-populate 3–4 amounts based on context (e.g., $25 / $50 / $100 / Other for general giving; campaign-specific amounts for drives)
5. **Mobile-first layout** — the majority of donors will give on a phone; the giving form must be fully functional on a 375px screen
6. **One page, no multi-step wizard** — use progressive disclosure (expanding sections) rather than multiple pages; the back button should never lose form state
7. **Clear confirmation** — after giving, show a success screen with: amount, fund/campaign, frequency, email confirmation note. Do not redirect to a generic page.
8. **Accessible** — keyboard-navigable, screen-reader labels on all form controls, sufficient color contrast

### 6b. Giving Flow (One-Time)

```
[Give Now] button
  → Select fund or campaign  (auto-selected if coming from a campaign page)
  → Enter amount              (suggested pills + custom input)
  → Enter name + email        (minimal fields)
  → Select payment method     (card / bank / Apple Pay / Google Pay)
  → Enter payment details     (Stripe-hosted; never touches our server)
  → [Confirm Gift] button
  → Success screen + email receipt
```

### 6c. Giving Flow (Recurring)

```
[Set Up Recurring] button
  → Select fund               (General Fund default)
  → Enter amount              (suggested + custom)
  → Select frequency          (Weekly / Monthly / Yearly) — Monthly pre-selected
  → Enter name + email
  → Select payment method
  → Enter payment details
  → [Start My Contribution]
  → Success screen with: "Your first gift of $X will be processed on [date]. You will receive an email each time a charge is made."
  → Management link sent by email (to pause, change, or cancel)
```

### 6d. Donor Self-Service Portal

Donors with recurring giving should be able to manage their giving without calling the church:

| Action | Notes |
|---|---|
| View giving history | All transactions, date + amount + fund |
| Change recurring amount | Effective next billing cycle |
| Change frequency | Weekly ↔ Monthly ↔ Yearly |
| Change payment method | Update card or bank account |
| Pause recurring | Choose resume date or "until I resume" |
| Cancel recurring | With optional reason (admin sees) |
| Download giving statement | PDF, filtered by year |

Access method: email-based magic link (no password) — enter email, receive a link, manage giving.

### 6e. Language & Cultural Sensitivity

- All UI text available in all 5 languages (English, Amharic, Tigrinya, Arabic, Spanish)
- Currency: USD only
- Avoid the word "subscription" in the UI — use "Monthly Contribution", "Regular Giving", "Recurring Gift"
- Feast day giving campaigns should reference the liturgical name of the feast in Amharic/Tigrinya alongside English
- "Tithe" (ዐሥራት) is a recognized term in Amharic — the UI may use it in the Amharic locale

---

## 7. Campaign Widget (Homepage / Sidebar)

A compact, embeddable block that surfaces the most urgent active campaign alongside a give button.

Contents:
- Campaign title + short description (2 lines)
- Progress bar with current/goal amounts
- Time remaining (if deadline set)
- [Give to This Campaign] CTA button — links to campaign detail page with giving form
- [View All Campaigns] link

If no active campaigns exist, the widget falls back to the general giving CTA.

---

## 8. Receipts & Tax Documentation

| Document | Trigger | Delivery |
|---|---|---|
| **Immediate receipt** | Any successful transaction | Email (HTML + PDF attachment) |
| **Recurring charge receipt** | Each recurring charge | Email |
| **Annual giving statement** | January 31 (for prior year) | Email (PDF), with option to download from portal |
| **Campaign completion thank-you** | When campaign goal is met | Email to all donors who gave to that campaign |

Receipt must include:
- Church name + address + EIN (tax ID) — required for IRS deductibility
- Donor name + address
- Date + amount + fund designation
- "No goods or services were provided in exchange for this contribution" (standard IRS language)
- Transaction / confirmation number

---

## 9. Admin / Management

| Feature | Notes |
|---|---|
| **Campaign management** | Create, edit, pause, close, feature campaigns; manually adjust `current_amount` for offline gifts |
| **Donor management** | Search donor by name/email; view giving history; add manual gift entry |
| **Fund management** | Create, rename, archive funds |
| **Recurring subscription oversight** | View all active recurring plans; see upcoming charges; cancel on behalf of a donor |
| **Transaction log** | Full log with filter by fund, date range, payment method, status |
| **Reconciliation report** | Compare electronic totals vs. manually entered physical gifts for a given period |
| **Export** | CSV export of all transactions for accounting software (QuickBooks, etc.) |
| **Fee summary** | Monthly report of processing fees paid |

Admin roles:
- **Finance Admin** — full access to all reports and donor data
- **Campaign Manager** — can create/manage campaigns and view campaign-level reports; no access to individual donor data
- **Data Entry Clerk** — can enter manual (physical) gifts only

---

## 10. Integration Considerations

| Integration | Purpose |
|---|---|
| **Stripe** | Card, ACH, Apple Pay, Google Pay processing; recurring billing engine; webhook events for transaction status |
| **Zelle / Cash App / Venmo** | No API — manual entry only; church provides registered phone/email on the giving page |
| **Email (Resend / SendGrid)** | Transaction receipts, annual statements, campaign notifications |
| **Sanity CMS** | Campaign content (title, description, image, goal, dates); admin edits campaign details here |
| **Church accounting software** | CSV export; future: direct QuickBooks or Wave integration |
| **QR code generator** | Static QR codes per campaign; dynamic QR code for general giving |

---

## 11. Security & Compliance

- **PCI DSS compliance**: card data never touches the church's server; all card entry handled by Stripe-hosted elements (iframe)
- **HTTPS everywhere** — no giving page served over HTTP
- **Donor data**: name + email stored; full card number never stored; last 4 digits of card displayed in donor portal for reference
- **GDPR / Privacy**: donor data used only for giving records and receipts; opt-in for marketing emails separate from transactional emails
- **Fraud prevention**: rate limiting on giving form submissions; Stripe Radar for card fraud detection
- **IRS reporting**: church is responsible for Form 990 filing; the system provides the data, not the filing

---

## 12. MVP Scope (Phase 1)

For the initial POC the following are in scope:

- [ ] Campaign data model in Sanity (title, description, goal, current amount, dates, status, image)
- [ ] Campaign listing page — all active campaigns with progress bars
- [ ] Campaign detail page — full description, progress, countdown, give CTA
- [ ] General giving page — one-time donation form (name, email, amount, fund selector)
- [ ] Recurring giving form — amount, frequency, name, email (payment processing mocked or Stripe test mode)
- [ ] Give button / widget for homepage — featured campaign or general giving CTA
- [ ] Manual Zelle / Cash App / Venmo instructions displayed on the giving page (no API)
- [ ] Fund designation dropdown on giving forms

**Out of scope for MVP:**
- Live Stripe integration (use test mode + placeholder)
- Donor self-service portal (manage recurring)
- Annual tax statement generation
- Admin dashboard and reporting
- Text-to-give
- Email receipt delivery (note the flow; implementation is post-MVP)

---

## 13. Open Questions

| Question | Impact |
|---|---|
| 1. Does the church have an existing Stripe account or payment processor? | Determines integration path and timeline |
| 2. What is the church's EIN (tax ID)? | Required on receipts |
| 3. Are monthly dues a fixed amount or donor-chosen? | Affects recurring form design (fixed vs. open amount) |
| 4. Should anonymous giving be allowed? | Affects receipt logic and donor records |
| 5. Is there an existing donor database to import? | Migration scope |
| 6. Who handles bank reconciliation — a treasurer, bookkeeper, or volunteer? | Determines complexity of admin tooling needed |
| 7. Should campaigns show individual donor names publicly (like a leaderboard) or keep contributions private? | Privacy and social-proof tradeoff |

## 14. Answers To Questions:
1. No and let us not worry about that now.
2. Yes, but let us not worry about that now.
3. No fixed but suggested amounts with the option to provide custom amount.
4. Yes
5. No
6. let us not worry about that now.
7. No public showing of donors 