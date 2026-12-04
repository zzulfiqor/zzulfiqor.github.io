# Design System & Direction: Ahmad Zuhair Dzulfiqor Portfolio

<!-- ryux-context:start -->
- **Audience**: Engineering managers, technical recruiters, and product leads evaluating Flutter Web, mobile, and backend reporting capabilities
- **Why choose it**: Demonstrates end-to-end engineering delivery across Flutter Web, Spring Boot, SQL reporting, and production mobile apps without template fluff
- **Taste references**: User-uploaded Swiss editorial split-panel reference (high-contrast paper white, studio monochrome portrait, obsidian bio column, classic serif headline with strikethrough and highlighter yellow accent)
- **Design intent**: Communicate senior technical clarity and visual poise within 10 seconds while keeping the full portfolio effortless to scan
- **UI direction**: Swiss editorial monochrome with sharp hairline divisions and a single highlighter yellow focal accent
- **Motion direction**: Calm functional transitions under 240ms; no scroll-jacking, parallax, or decorative loops
- **Voice and tone**: Direct, factual, human-written engineering English (inferred from existing portfolio copy and confirmed factual data in `js/data.js`)
<!-- ryux-context:end -->

## Product & UX Answers (RX-PR-12)

1. **Who the users are and what they need**: Hiring managers, CTOs, and freelance clients on desktop or mobile scanning quickly for core stack, shipped apps, experience depth, and a reliable way to contact or print a CV.
2. **Which job they want done, and what done looks like**: Evaluate Ahmad's Flutter Web, mobile, and Spring Boot/SQL work in one top-to-bottom scan, inspect project notes or CV if interested, and send an email or copy contact info without friction.
3. **Evidence supporting decisions**: Local runtime inspection of the prior site (`audit-001-2026-12-04.md` via Playwright at `1440px`, `390px`, `320px`) plus WCAG 2.2 AA contrast verification (`contrast-check.py`). Strength: Thin (visual reference + existing live baseline, no user usability study yet).
4. **Interaction patterns**: Editorial tri-panel hero split, 4-step end-to-end architecture tab switcher, numbered vertical project ledger opening an accessible detail modal, filterable experience timeline paired with sticky education/credentials rail, inline expandable email composer with validation and clipboard copy, and printable CV sheet modal.
5. **Evaluation criteria**: 0 console errors, 0 horizontal overflow across `320px`, `390px`, `900px`, and `1440px`, every interactive control `>= 44x44px` with visible keyboard focus and Escape/focus-trap modal behavior, WCAG AA contrast `>= 4.5:1` on all body/UI text, passing `tests/utils.test.mjs`, and `0` open findings in follow-up anti-slop audit.

## Design Principles (Proposed)

- **Clarity over ornament**: Every rule, border, and mark exists to separate information; decorative orbs, blurs, and badges are cut.
- **Vertical scannability over scroll-jacking**: Projects and career notes read linearly from top to bottom rather than trapping vertical scroll in horizontal tracks.
- **High-contrast restraint over multi-color clutter**: Paper white, studio gray, and obsidian carry the structure so highlighter yellow lands once at the focal headline.

## Visual and motion language

```yaml
direction:
  id: swiss-editorial-monochrome
  name: Editorial Tri-Panel Monochrome
  status: chosen
  philosophy: minimal, editorial, high-contrast
  grammar:
    grounding: editorial print broadsheet and studio portrait sheet
    movement: swiss editorial
    type:
      display: Newsreader
      body: Plus Jakarta Sans
      weights: [400, 600, 700]
      figures: tabular-nums
    colour:
      scheme: monochromatic with single vivid accent
      neutrals_source: pure achromatic and slight warm-gray paper (#F4F4F2) to echo studio backdrop
      roles:
        bg_paper: "#FFFFFF"
        bg_studio: "#F4F4F2"
        bg_obsidian: "#141414"
        bg_obsidian_soft: "#1F1F1F"
        ink_primary: "#111111"
        ink_secondary: "#4A4A4A"
        ink_muted: "#595959"
        ink_on_dark: "#F5F5F3"
        ink_on_dark_muted: "#C8C8C4"
        accent_highlight: "#FFF033"
        accent_highlight_hover: "#F2E000"
        border_hairline: "#E2E2DE"
        border_strong: "#111111"
        border_dark: "#2E2E2B"
        status_success: "#0F6B4B"
        status_error: "#B91C1C"
      passing_contrast_pairs:
        - "#111111 on #FFFFFF (18.88:1)"
        - "#4A4A4A on #FFFFFF (8.86:1)"
        - "#595959 on #FFFFFF (7.00:1)"
        - "#111111 on #FFF033 (15.97:1)"
        - "#111111 on #F4F4F2 (17.15:1)"
        - "#F5F5F3 on #141414 (16.88:1)"
        - "#C8C8C4 on #141414 (10.98:1)"
        - "#0F6B4B on #FFFFFF (6.51:1)"
        - "#B91C1C on #FFFFFF (6.47:1)"
    shape: sharp editorial geometry
    radius: [0px, 2px, 4px]
    depth: flat hairline plane; shadow reserved strictly for modal overlays and toast
    spacing_scale: [4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px]
    background_rhythm: tri-panel hero (white / studio / obsidian) -> crisp white editorial bands divided by 1px rules -> studio contact band -> obsidian footer
    imagery:
      portrait: assets/ahmad-portrait-cutout.webp (existing owned portrait cutout, CSS monochrome grayscale + contrast per user confirmation)
    motion:
      dial: "ENERGY 3 / RHYTHM 3 / MOTION 1"
      personality: calm functional
      easing: cubic-bezier(0.23, 1, 0.32, 1)
      durations: [150ms, 200ms, 220ms]
    signature_and_devices:
      - Display serif hero headline with editorial strikethrough and #FFF033 highlighter yellow marker
      - Monochrome studio portrait column framed between white headline panel and obsidian bio panel
      - 1px hairline architectural index dividers replacing capsule badges and floating cards
    avoid:
      - Radial indigo gradients, spotlight cursor glows, portrait orbs
      - Glassmorphism blur on headers or cards
      - Scroll-jacking horizontal tracks
      - Pill-shaped decorative tags and wide-tracked monospace text scramble
    trade_offs:
      - Removing 89 pill badges and horizontal scroll animations favors immediate scanning over flashy motion
      - Converting portrait to monochrome aligns with the uploaded reference while preserving authentic identity
```
