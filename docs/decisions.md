# Design decisions & deviations

Choices that the Figma file (Velvety UI kit, desktop 1440px / mobile 375px) doesn't make, or where the build differs from it. Each entry: what was decided, why, and its status. Useful as talking points on client calls.

## Layout

### Content width and side padding
- **Decision:** content is at most 1280px wide and centred. Side padding is 16px on mobile, **40px on tablet (768px+)** and 80px on desktop (1024px+). On screens wider than 1440px the content stays 1280px and the margins grow.
- **Why:** 1280px, 16px and 80px come from Figma. The file has no tablet frame, so 40px is a step between the two, which keeps text away from the edges without wasting width on an iPad.
- **Status:** done, in `ui/Container`.

## Components

### Button hover and pressed states
- **Decision:**
  - Outline button: fills dark (`gray-100`) with light text on hover, and goes darker (`primary-pressed`) when pressed.
  - Light button (hero "Shop now"): shifts to `primary-surface` on hover and to `primary-border` when pressed.
  - Focus ring: dark around outline buttons, light around the light button, so it shows on both the page background and the hero photo.
- **Why:** the kit defines hover and pressed *colours* but not how each button uses them. A filled hover makes it obvious what's clickable. The light button only changes slightly, so it stays readable on the dark leaf photo.
- **Status:** done, in `ui/Button`.

### Eyebrow is a paragraph, and heading look is separate from heading level
- **Decision:** eyebrows ("Our featured products") are `<p>` elements, not headings. Section headings take their tag (`h2`, `h3`…) separately from their Figma style (H2, H3, H5…).
- **Why:** the page outline that screen readers use stays clean (one `h1`, then an `h2` per section) while each heading still looks exactly as designed. For example, the Perks titles look like H5 but sit in the outline as `h3`.
- **Status:** done, in `ui/Eyebrow` and `ui/SectionHeading`.

### Navbar at tablet width (768–1023px): menu button, not full links
- **Decision:** the full link row starts at 1024px (`lg`). Below that, tablets get the mobile pattern: Shop, Cart (0) and the round menu button.
- **Why:** at 768px the content area is 688px (40px padding). The logo, five links and their 48px gaps need about 667px, so they would touch the logo, and a longer label or a real cart count ("Cart (12)") would overflow. 1024px is also where the Container switches to 80px padding, so the page has two layout modes, not three.
- **Status:** done, in `layout/Navbar`.

### Navbar links and spacing
- **Decision:**
  - The template's "Pages" dropdown is replaced by section links: Shop, About, Reviews.
  - The gap between the two link groups is 164px (165px in Figma, rounded to the 4px grid). It can shrink to 48px instead of overflowing on smaller desktops.
  - Links get an underline on hover (Figma doesn't define one) and a light focus ring, so the ring shows on the dark hero photo.
  - Login and Cart are placeholder anchors: this one-page concept site has no account or cart pages.
- **Status:** done, in `layout/Navbar` and `data/nav.js`.

## Open

### Menu button tap target
- **Observation:** the mobile menu button is 32×32px, as in Figma. That passes WCAG 2.2 AA (24px minimum) but is below the 44px recommended for touch.
- **To decide:** in the quality pass (session 11), whether to enlarge the clickable area with padding and keep the visible circle at 32px.

### Hero button size on mobile
- **Observation:** the desktop hero "Shop now" is the large button (72px tall, 22px text). In the mobile design it looks about 52px tall.
- **To decide:** in the Hero session, whether it switches to the default size below the desktop breakpoint.

### Eyebrow colour contrast
- **Observation:** eyebrow text (`gray-40` #899f87 on the `gray-0` page) has a contrast ratio of about 2.6:1. WCAG asks for at least 3:1, even for large text (24px+).
- **Options:** keep the Figma colour and note it as a known gap, or darken eyebrows to `gray-60` (#617c5f, about 4.3:1), which passes and looks nearly the same.
- **To decide:** in the quality pass (session 11).

## Content and assets

- **Heading font:** IvyMode is a paid font, so headings use Cormorant Garamond (free) as a stand-in. See `docs/tokens.md` → "Font decision".
- **"As seen in" logo strip removed:** real publication logos would suggest a fictional brand got press coverage.
- **Arrow icon:** exported from Figma as an SVG and loaded as a React component (vite-plugin-svgr), so it automatically takes on the button's text colour.
