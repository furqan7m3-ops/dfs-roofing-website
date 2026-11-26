# DPS Roofing — Design System

> Source of truth for the look and feel of the DPS Roofing website.
> Every color, font and component here comes from the brand logo (`dps_roofing_logo.jpg`).

---

## 1. Brand Essence

| | |
|---|---|
| **Business** | DPS Roofing — *Home Improvements & Roofing* |
| **Personality** | Dependable, clean, professional, approachable |
| **Visual cues from the logo** | Sky-blue roofline chevrons over a house, a bold charcoal wordmark and a soft light-gray backdrop |
| **Design rule** | Blue is the brand's **signature color**, used for actions and highlights. Charcoal is its **voice**, used for headings and text. Gray and white give the page **room to breathe**. Keep it simple and solid, like a well-built roof. |

---

## 2. Color Palette

### 2.1 Core brand colors (sampled from the logo)

| Token | Hex | Where it comes from | Use |
|---|---|---|---|
| `--brand-blue` | `#1F98C3` | Roof chevrons and "**DPS**" in the wordmark | Brand highlights, icons, borders, large headings, decorative roof shapes |
| `--brand-charcoal` | `#545454` | "**ROOFING**" in the wordmark, center roof and tagline | Secondary text, sub-headings |
| `--brand-mist` | `#E2E2E2` | Logo background | Section backgrounds, dividers |

### 2.2 Blue scale

| Token | Hex | Notes |
|---|---|---|
| `--blue-50`  | `#EAF6FB` | Tinted section backgrounds, info boxes |
| `--blue-100` | `#CDEAF5` | Hover backgrounds, tags |
| `--blue-200` | `#9CD4EA` | Borders on tinted surfaces |
| `--blue-300` | `#62BCDD` | Decorative only |
| `--blue-500` | `#1F98C3` | **Brand blue.** Icons, accents, large text only (3.3:1 on white) |
| `--blue-600` | `#177FA6` | **Primary buttons** (white text 4.5:1 ✅ AA), links |
| `--blue-700` | `#136A8B` | Button hover, link hover (6.1:1) |
| `--blue-800` | `#0F5570` | Pressed state, text on blue-50 |
| `--blue-900` | `#0A3B4E` | Deep accents, footer gradient stop |

### 2.3 Neutral scale (charcoal → mist)

| Token | Hex | Use |
|---|---|---|
| `--gray-950` | `#1E2326` | Dark sections (footer, emergency banner). Primary text alternative |
| `--gray-900` | `#2B2B2B` | **Headings and body text** (14:1 on white) |
| `--gray-700` | `#545454` | **Brand charcoal.** Secondary text, captions (7.5:1) |
| `--gray-500` | `#8A8A8A` | Placeholders, disabled text (not for body copy) |
| `--gray-300` | `#C8C8C8` | Input borders, dividers |
| `--gray-200` | `#E2E2E2` | **Brand mist.** Alternate section backgrounds |
| `--gray-100` | `#F4F5F5` | Card backgrounds, subtle surfaces |
| `--white`    | `#FFFFFF` | Main page background |

### 2.4 Functional colors

Use these sparingly. They must never compete with the brand blue.

| Token | Hex | Use |
|---|---|---|
| `--success` | `#2E8B57` | Form success, "Licensed & Insured" check icons |
| `--warning` | `#F5A524` | **Star ratings** and the 24/7 emergency badge (only on dark backgrounds or as an icon fill) |
| `--danger`  | `#C0392B` | Form errors, required-field markers |

### 2.5 Color ratio

Aim for roughly **60% white/mist · 30% charcoal · 10% blue** on any screen.
Blue should catch the eye where you want a click: buttons, the phone number and key icons.

### 2.6 Accessibility rules
- Body text is always `--gray-900` or `--gray-700` on light backgrounds.
- **Don't** set small text in `--blue-500` on white. Use `--blue-600` or darker.
- On dark sections (`--gray-950`), `--blue-500` passes for text (4.8:1) and white is the default.
- Every interactive element needs a visible focus ring: `2px solid var(--blue-500)` with a 2px offset.

---

## 3. Typography

The wordmark is a bold, wide geometric sans, and the tagline is a light rounded sans. We mirror that pairing:

| Role | Font | Weights | Fallback |
|---|---|---|---|
| **Headings / display** | **Montserrat** | 600, 700, 800 | `"Segoe UI", Arial, sans-serif` |
| **Body / UI** | **Inter** | 400, 500, 600 | `system-ui, -apple-system, sans-serif` |

```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

### 3.1 Type scale (fluid, mobile → desktop)

| Token | Size | Weight | Line height | Use |
|---|---|---|---|---|
| `--text-display` | `clamp(2.25rem, 5vw, 3.75rem)` | 800 | 1.1 | Home hero headline |
| `--text-h1` | `clamp(2rem, 4vw, 3rem)` | 800 | 1.15 | Page titles |
| `--text-h2` | `clamp(1.625rem, 3vw, 2.25rem)` | 700 | 1.2 | Section titles |
| `--text-h3` | `1.375rem` | 700 | 1.3 | Card titles, service names |
| `--text-h4` | `1.125rem` | 600 | 1.4 | Small headings |
| `--text-lg` | `1.125rem` | 400 | 1.65 | Lead paragraphs |
| `--text-base` | `1rem` | 400 | 1.65 | Body copy |
| `--text-sm` | `0.875rem` | 500 | 1.5 | Captions, labels |
| `--text-eyebrow` | `0.8125rem` | 700 (Montserrat) | 1.4 | Uppercase section labels, `letter-spacing: 0.12em`, `--blue-600` |

### 3.2 Brand-style headings
Echo the logo's two-tone wordmark by putting **one key word in blue**:

> Roofing You Can **<span style="color:#1F98C3">Rely On</span>**

Use this once per section at most, on large headings only.

---

## 4. Signature Motif: the Roofline

The two stacked chevrons in the logo are the brand's main graphic element. Reuse them, but don't overdo it:

- **Section divider:** a thin blue chevron (`^`) centered above section titles, or a full-width roof-peak SVG edge at the bottom of the hero.
- **Eyebrow marker:** a small chevron icon before section labels.
- **List bullets:** blue chevron bullets in service feature lists.
- **Hero background:** large, very faint (`--blue-50` or 6% opacity) chevron shapes behind the content.

```svg
<!-- Chevron mark, inherits color -->
<svg viewBox="0 0 48 20" width="48" height="20" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="miter">
  <polyline points="2,18 24,4 46,18" />
</svg>
```

---

## 5. Spacing, Layout & Shape

### 5.1 Spacing scale (8px base)
`--space-1: 4px` · `--space-2: 8px` · `--space-3: 12px` · `--space-4: 16px` · `--space-5: 24px` · `--space-6: 32px` · `--space-7: 48px` · `--space-8: 64px` · `--space-9: 96px` · `--space-10: 128px`

- Section vertical padding: `--space-8` on mobile, `--space-9` on desktop
- Card padding: `--space-5` to `--space-6`

### 5.2 Grid
- Max content width: **1200px**, centered
- Side gutters: **16px** (mobile), **24px** (tablet), **32px** (desktop)
- Columns: 12-column on desktop, 1 column on mobile. Service cards are 3-up on desktop, 2-up on tablet and 1-up on mobile.

### 5.3 Breakpoints
| Name | Min width |
|---|---|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

### 5.4 Radius
The logo is sharp-edged, so corners stay **modest**:
- `--radius-sm: 4px` for inputs and tags
- `--radius-md: 8px` for buttons and cards
- `--radius-lg: 12px` for images and feature panels
- Avoid pill shapes, except for small badges.

### 5.5 Shadows
```css
--shadow-sm: 0 1px 2px rgba(30, 35, 38, 0.06);
--shadow-md: 0 4px 12px rgba(30, 35, 38, 0.08);
--shadow-lg: 0 12px 32px rgba(30, 35, 38, 0.12);
--shadow-blue: 0 8px 20px rgba(31, 152, 195, 0.25); /* primary button hover */
```

---

## 6. Components

### 6.1 Buttons
| Variant | Background | Text | Border | Hover |
|---|---|---|---|---|
| **Primary** ("Get a Free Quote") | `--blue-600` | white | none | `--blue-700` + `--shadow-blue`, lift 1px |
| **Secondary** ("View Our Work") | transparent | `--gray-900` | 2px `--gray-900` | bg `--gray-900`, text white |
| **On dark** | white | `--gray-950` | none | bg `--blue-50` |
| **Call** ("📞 Call Now") | `--gray-950` | white | none | `--gray-900` |

- Font: Inter 600, `1rem`, padding `14px 28px`, `--radius-md`
- Minimum touch target: **48px** tall
- Use only one primary button per view.

### 6.2 Header / navigation
- White background, sticky, `--shadow-sm` once the page scrolls
- Logo on the left (max height 56px desktop / 44px mobile)
- Nav links: Inter 500, `--gray-900`. The active and hover state is `--blue-600` with a 2px blue underline.
- Right side: the **phone number** (bold, blue icon) plus a primary "Free Quote" button
- Mobile: a hamburger menu, plus a **sticky bottom bar** with two buttons: *Call* and *Get Quote*

### 6.3 Hero
- Full-width roof or project photo with a dark overlay: `linear-gradient(90deg, rgba(30,35,38,0.85) 0%, rgba(30,35,38,0.4) 100%)`
- White display headline with one word in `--blue-500`
- Subtext in `rgba(255,255,255,0.85)`
- Buttons: Primary + Secondary (on-dark)
- A trust strip underneath: ★ rating · Licensed & Insured · Years in business · Warranty

### 6.4 Service card
- White background, `--radius-md`, `--shadow-md`, 1px `--gray-200` border
- A blue line icon (48px) in a `--blue-50` square tile
- H3 title, 2–3 line description, then a "Learn more →" link in `--blue-600`
- Hover: lift 4px, `--shadow-lg`, and the top border turns into a 3px `--blue-500` bar

### 6.5 Trust badges / stats
- Big number in Montserrat 800 and `--blue-600`, with the label in `--gray-700`
- Example: **15+** Years · **500+** Roofs · **4.9★** Google Rating

### 6.6 Testimonial card
- `--gray-100` background with a large faint blue quotation mark
- Stars in `--warning`, the quote in `--text-lg`, and the name in Montserrat 600

### 6.7 Forms (Free Quote)
- Labels: Inter 500, `--text-sm`, `--gray-900`
- Inputs: 48px tall, 1px `--gray-300` border, `--radius-sm`, white background
- Focus: border `--blue-500` and ring `0 0 0 3px rgba(31,152,195,0.2)`
- Error: border `--danger` with a message below in `--danger`
- Keep it short: Name, Phone, Email, Address/Postcode, Service (select), Message

### 6.8 Emergency banner
- `--gray-950` background with white text and a `--warning` "24/7" badge
- Example: "Storm damage or a leak? **Call 24/7: (000) 000-0000**"

### 6.9 Footer
- `--gray-950` background, `rgba(255,255,255,0.75)` text, and white links that turn `--blue-500` on hover
- Columns: Logo + short blurb · Services · Company · Contact (phone, email, service area)
- A thin chevron roofline in `--blue-500` along the top edge

---

## 7. Imagery & Icons

- **Photos:** real DPS projects whenever possible. Show before and after, crews at work, and finished roofs against clear blue skies, which echo the brand color. Avoid generic stock photos with posed handshakes.
- **Treatment:** natural color and slightly cool. Use dark overlays only behind text.
- **Icons:** outline style with a 2px stroke and square caps, colored `--blue-500` or `--blue-600`. Recommended set: [Lucide](https://lucide.dev) (`home`, `hammer`, `shield-check`, `cloud-rain`, `wrench`, `phone`).
- **Logo usage:** keep clear space equal to the height of the "D". On dark backgrounds, use a version where the wordmark is reversed to white and the chevrons stay blue. Never stretch or recolor the chevrons.

---

## 8. Voice & Tone

- **Clear and direct:** "Roof leaking? We'll fix it fast."
- **Reassuring:** emphasize licenses, warranties, free inspections and on-time work.
- **Local and human:** "your neighborhood roofer", not corporate jargon.
- **Button copy:** start with a verb. *Get a Free Quote*, *Book an Inspection*, *Call Now*.

---

## 9. Motion

- Duration `150–250ms`, easing `cubic-bezier(0.2, 0.8, 0.2, 1)`
- Hover lifts (`translateY(-2px to -4px)`) and color fades only
- Sections fade in and rise 16px as they scroll into view
- Respect `prefers-reduced-motion`: turn all of the above off.

---

## 10. CSS Tokens (copy-paste)

```css
:root {
  /* Brand */
  --brand-blue: #1F98C3;
  --brand-charcoal: #545454;
  --brand-mist: #E2E2E2;

  /* Blue scale */
  --blue-50:  #EAF6FB;
  --blue-100: #CDEAF5;
  --blue-200: #9CD4EA;
  --blue-300: #62BCDD;
  --blue-500: #1F98C3;
  --blue-600: #177FA6;
  --blue-700: #136A8B;
  --blue-800: #0F5570;
  --blue-900: #0A3B4E;

  /* Neutrals */
  --gray-950: #1E2326;
  --gray-900: #2B2B2B;
  --gray-700: #545454;
  --gray-500: #8A8A8A;
  --gray-300: #C8C8C8;
  --gray-200: #E2E2E2;
  --gray-100: #F4F5F5;
  --white:    #FFFFFF;

  /* Functional */
  --success: #2E8B57;
  --warning: #F5A524;
  --danger:  #C0392B;

  /* Semantic */
  --color-bg: var(--white);
  --color-bg-alt: var(--gray-100);
  --color-bg-dark: var(--gray-950);
  --color-text: var(--gray-900);
  --color-text-muted: var(--gray-700);
  --color-primary: var(--blue-600);
  --color-primary-hover: var(--blue-700);
  --color-accent: var(--blue-500);
  --color-border: var(--gray-300);

  /* Typography */
  --font-heading: "Montserrat", "Segoe UI", Arial, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, sans-serif;

  /* Spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  --space-9: 96px; --space-10: 128px;

  /* Shape */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(30, 35, 38, 0.06);
  --shadow-md: 0 4px 12px rgba(30, 35, 38, 0.08);
  --shadow-lg: 0 12px 32px rgba(30, 35, 38, 0.12);
  --shadow-blue: 0 8px 20px rgba(31, 152, 195, 0.25);

  /* Layout */
  --container: 1200px;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```
