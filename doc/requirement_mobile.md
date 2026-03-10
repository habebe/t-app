# Mobile Responsiveness — Requirements

_Based on full codebase audit of all header, footer, page, and form components._

---

## 1. Current State Summary

| Component | Responsive Prefixes | Status |
|---|---|---|
| `main_header.tsx` | None | Needs work |
| `top_bar.tsx` | None | Needs work |
| `branding.tsx` | None | Needs work |
| `navigation.tsx` | **None — zero** | **Critical** |
| `language_selector.tsx` | None | Needs work |
| `main_footer.tsx` | `sm:` `lg:` | Good — minor fixes |
| `welcome/page.tsx` | `sm:` | Good — one overflow risk |
| `baptism-form.tsx` | `sm:` throughout | Good — small issues |
| `wedding-form.tsx` | `sm:` throughout | Good — small issues |
| `member-registration-form.tsx` | `sm:` throughout | Good — small issues |

**Overall:** Forms are largely responsive. The header is the biggest problem — no hamburger menu, hover-only dropdowns, and zero responsive prefixes.

---

## 2. Breakpoints

Use standard Tailwind v4 breakpoints throughout:

| Prefix | Min-width | Target device |
|---|---|---|
| _(none)_ | 0px | Mobile — default/mobile-first |
| `sm:` | 640px | Large phone / small tablet |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Wide desktop |

All components must be written **mobile-first** — default classes apply to mobile, overrides layer upward.

---

## 3. Critical — Mobile Navigation (Hamburger Menu)

**Current problem:** `navigation.tsx` renders a horizontal desktop nav at all screen widths. The Services dropdown uses `group-hover:block` which does not fire on touch devices. There is no hamburger menu or alternative mobile navigation.

**Required behavior:**
- `< lg` (below 1024px): Hide the desktop nav, show a hamburger button (☰)
- Tapping the hamburger opens a **full-width slide-down or drawer** panel
- The panel contains all nav items vertically stacked plus the Services sub-items expanded (no hover needed)
- Tapping outside or pressing ✕ closes the panel
- The language selector moves into the mobile menu panel (or stays in the top bar — acceptable)
- The hamburger button must be a `<button>` element with `aria-expanded`, `aria-controls`, and a visible focus ring

**Component approach:**
- `navigation.tsx` stays a server component for the desktop nav
- Create a new `mobile_nav.tsx` **client component** (`"use client"`) that manages open/close state with `useState`
- `main_header.tsx` renders both: desktop nav hidden on mobile (`hidden lg:flex`), mobile nav visible on mobile (`lg:hidden`)

**Minimum touch target for hamburger:** 44×44px

---

## 4. Critical — Hover Dropdowns on Touch

**Current problem:** The Services submenu in `navigation.tsx` uses `group-hover:block`. On iOS and Android, hover events do not fire reliably — the dropdown is inaccessible on touch devices.

**Fix options (in priority order):**
1. Move Services sub-links into the mobile nav as always-visible items (simplest — no JS needed)
2. Replace `group-hover:block` with a focus-within toggle: `group-focus-within:block` (works with keyboard but unreliable on touch)
3. Use a client component with click/tap state for the desktop dropdown (most robust)

**Recommendation:** Option 1 for mobile nav + Option 3 for desktop (Headless UI `Disclosure` or `Popover` component already available via `@headlessui/react`).

---

## 5. Header — Responsive Sizing

### Top Bar (`top_bar.tsx`)
- Hide the quick links ("Event Calendar", "Schedules") on mobile: `hidden sm:flex`
- Keep the Language Selector visible at all widths
- On mobile the top bar can be: just the language selector, right-aligned
- Minimum link touch target: wrap in `<a>` with `py-2` so tap area is at least 32px tall

### Branding (`branding.tsx`)
- Logo: `h-12 w-12 sm:h-16 sm:w-16` — reduce on mobile
- Church name heading: `text-lg sm:text-2xl` — reduce on mobile
- Location text: `text-xs` is fine, `hidden sm:block` optional if space is tight

### Navigation row (`main_header.tsx`)
- Branding + Desktop nav row: `flex items-center justify-between`
- Add hamburger button on the right: `lg:hidden`
- Desktop nav: `hidden lg:flex`

---

## 6. Header — Accessible Touch Targets

All interactive elements in the header must meet a **minimum 44×44px tap target**:

| Element | Current size | Fix |
|---|---|---|
| Hamburger button | Does not exist | `p-2` around a `size-6` icon = 40px+; or `size-11` button |
| Desktop nav links | `py-6 text-sm` ≈ 40px | OK on desktop; hidden on mobile |
| Language selector button | Small | Wrap in `p-2` minimum |
| Top bar links | `text-xs` inline | `py-2 px-1` minimum |

---

## 7. Forms — Radio & Checkbox Touch Targets

All three forms (Baptism, Wedding, Member Registration) use `size-4` (16px) radio buttons — well below the recommended 44×44px for touch. The label is clickable, which helps, but the visual target is still misleading to users.

**Fix:**
- Radio input: `size-5` instead of `size-4`
- Label: ensure `cursor-pointer` and adequate padding (`py-1`)
- Wrap each radio+label pair in a `<label>` element (already done) — this extends the tap target to the full label text width ✓

---

## 8. Forms — Delete / Remove Buttons

The Member Registration form's per-child "Remove" button uses a `size-3.5` (14px) `TrashIcon` with minimal padding (`px-2 py-1`). On mobile this is essentially untappable reliably.

**Fix:** `size-4` icon, minimum `px-3 py-2` padding on the button.

---

## 9. Welcome Page — Overflow Risk

The decorative blur background uses `w-[36.125rem]` (578px) as the mobile default width, which overflows a standard phone viewport (375px) by 203px. This does not break layout because it's `overflow-hidden` inside its container, but it may cause horizontal scroll if `overflow-hidden` is ever removed.

**Fix:** Replace `w-[36.125rem]` with a standard Tailwind scale: `w-full sm:w-[36.125rem]` or just `w-screen sm:w-[36.125rem]` clipped by the container.

---

## 10. Footer — Minor Fixes

The footer is mostly responsive but has one complex grid area:

```tsx
// Current — confusing
className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-1 sm:col-span-2 lg:grid-cols-3"

// Recommended — clear
className="grid grid-cols-2 gap-8 md:grid-cols-3"
```

- Social icon buttons: `size-9` (36px) — increase to `size-11` (44px) for mobile touch targets
- Footer nav links: add `py-1` to each `<li>` to increase touch target height
- Bottom strip: `sm:flex-row` stacking is correct; verify text doesn't overflow on 320px devices

---

## 11. Typography — Mobile Scaling

| Element | Current | Recommended |
|---|---|---|
| Welcome page H1 | `text-4xl sm:text-5xl` | OK |
| Welcome body | `text-base/7` | OK |
| Form section headings | `text-sm uppercase tracking-widest` | OK |
| Form labels | `text-sm/6` | OK |
| Top bar links | `text-xs` | OK (supplementary) |
| Footer column headings | `text-sm uppercase tracking-widest` | OK |
| Footer body | `text-sm` | OK |

No critical typography issues. Ensure `text-pretty` or `text-balance` is used on headings to prevent orphaned words on narrow viewports.

---

## 12. Scrolling & Overflow

- The entire site must have `overflow-x: hidden` on `<body>` to prevent horizontal scroll from absolute-positioned decorative elements.
- Long forms (baptism, wedding, member registration) are inherently scrollable — this is acceptable. Do not add fixed-height scrollable containers inside the form.
- Mobile nav drawer must not cause the page body to scroll behind it — use `overflow-hidden` on `<body>` when the drawer is open.

---

## 13. RTL (Arabic) Mobile

- `dir="rtl"` on the footer is already implemented ✓
- The mobile nav drawer must also flip for Arabic — the hamburger button should be on the **left**, drawer slides from the **right** edge
- All `pl-`, `pr-`, `ml-`, `mr-` utility classes inside RTL sections should use logical properties (`ps-`, `pe-`, `ms-`, `me-`) or Tailwind's `rtl:` variant

---

## 14. Viewport Meta

Ensure the `<head>` includes:
```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```
Next.js sets this by default in App Router — verify it is not overridden anywhere.

---

## 15. MVP Scope (Phase 1)

**Must implement — blocks usability:**
- [ ] Mobile hamburger menu with slide-down panel (`mobile_nav.tsx` client component)
- [ ] Hide desktop nav on `< lg`, show hamburger button
- [ ] Move Services sub-links into mobile nav as flat items (no hover needed)
- [ ] Fix `group-hover:block` dropdown — use `@headlessui/react Popover` for desktop
- [ ] Top bar: hide quick links on mobile (`hidden sm:flex`)
- [ ] Branding: responsive logo and heading size
- [ ] `overflow-x: hidden` on body
- [ ] Welcome page: fix `w-[36.125rem]` overflow risk
- [ ] Form radio buttons: `size-4` → `size-5`
- [ ] Member registration delete button: increase touch target

**Nice to have — Phase 2:**
- [ ] Footer social icons: `size-9` → `size-11`
- [ ] Footer nav links: add `py-1` vertical padding
- [ ] Arabic mobile nav RTL flip
- [ ] Logical CSS properties (`ps-`, `pe-`) for RTL
- [ ] Body scroll lock when mobile nav is open
