---
name: YG Hotels
description: A quiet golden hospitality system for trusted stays and direct local support in Makkah.
colors:
  heritage-brass: "#725E2D"
  deep-brass: "#5F4E26"
  quiet-gold: "#D6C283"
  night-ink: "#231F20"
  ivory-linen: "#F7F4EE"
  service-white: "#FFFFFF"
  muted-stone: "#6F6A62"
  linen-rule: "#DCD5C8"
  available-green: "#2D6A4F"
  unavailable-russet: "#A33B32"
typography:
  display:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "clamp(3rem, 7vw, 7.1rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 4.8rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2.5rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "Poppins, Arial, sans-serif"
    fontSize: "0.73rem"
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: "0.15em"
  arabic:
    fontFamily: "Noto Kufi Arabic, Poppins, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
rounded:
  sharp: "0px"
  micro: "2px"
spacing:
  inline-gap: "12px"
  control-x: "25px"
  panel-x: "28px"
  container-gutter: "24px"
  section: "clamp(88px, 10vw, 150px)"
  container-max: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.heritage-brass}"
    textColor: "{colors.service-white}"
    typography: "{typography.label}"
    rounded: "{rounded.micro}"
    padding: "12px 25px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.deep-brass}"
    textColor: "{colors.service-white}"
  button-dark:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.service-white}"
    typography: "{typography.label}"
    rounded: "{rounded.micro}"
    padding: "12px 25px"
    height: "50px"
  input:
    backgroundColor: "{colors.service-white}"
    textColor: "{colors.night-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sharp}"
    padding: "12px 14px"
    height: "52px"
  availability-panel:
    backgroundColor: "{colors.service-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.sharp}"
    padding: "26px 28px"
    height: "148px"
---

# Design System: YG Hotels

## Overview

**Creative North Star: "The Quiet Golden Welcome"**

The system should feel like entering a well-kept hospitality space after a long journey: calm enough to lower uncertainty, precise enough to establish trust, and warm enough to feel personally received. Large, decisive photography establishes place and service. Dark ink surfaces create composure. Brass appears as a measured signal of attention, not as decorative luxury.

The visual voice is quiet, refined, and service-led. It rejects mass-market booking density, flashy resort spectacle, and generic beige luxury templates. Spacious pacing, strong photographic planes, exact alignments, and direct contact paths make the experience dignified without becoming distant.

Layout rhythm alternates immersive full-width moments with tightly controlled content grids. Mobile is not a compressed desktop. It prioritizes the language switch, clear touch targets, direct contact, and readable Arabic or English content. Motion is responsive and measured, with reveal choreography used only to clarify reading order.

**Key Characteristics:**

- Image-led hospitality with one dominant idea per fold.
- Restrained brass used as a trust and action signal.
- Tinted light and dark neutrals that feel warm, never clinical.
- Flat architectural surfaces with selective ambient lift.
- Equal English LTR and Arabic RTL experiences.
- Precise, calm, tactile controls with visible feedback.

## Colors

The palette combines warm metallic brass, near-black ink, and linen-tinted light surfaces. Color communicates hierarchy and reassurance rather than ornament.

### Primary

- **Heritage Brass** (`heritage-brass`): The main brand and conversion color. Use it for primary actions, fine rules, selected states, and short moments of emphasis.
- **Deep Brass** (`deep-brass`): The darker interactive state for Heritage Brass. It creates an unmistakable hover response without changing the palette.

### Secondary

- **Quiet Gold** (`quiet-gold`): A lighter brass used only for short labels and fine details on Night Ink. It must never carry body copy.

### Neutral

- **Night Ink** (`night-ink`): The primary text color and the foundation for dark sections, navigation states, and decisive calls to action.
- **Ivory Linen** (`ivory-linen`): The main page canvas. Its warmth prevents the site from feeling clinical or like a booking portal.
- **Service White** (`service-white`): Reserved for conversion panels, fields, and reversed copy where maximum clarity is required.
- **Muted Stone** (`muted-stone`): Supporting copy and metadata on light surfaces. Never use it below AA contrast for essential information.
- **Linen Rule** (`linen-rule`): Hairline dividers, field strokes, and structural separators.

### Tertiary

- **Available Green** (`available-green`): Positive room availability only.
- **Unavailable Russet** (`unavailable-russet`): Validation and unavailable states only.

### Named Rules

**The Brass Is a Signal Rule.** Heritage Brass marks action, trust, or brand authorship. Never spread it across large decorative surfaces merely to imply luxury.

**The Linen Canvas Rule.** Default light surfaces use Ivory Linen. Service White appears only when its increased clarity has a functional purpose.

**The Status Means Status Rule.** Available Green and Unavailable Russet are reserved for availability and form feedback. Never use them as decorative palette colors.

## Typography

**Display Font:** Poppins (with Arial and sans-serif fallback)

**Body Font:** Poppins (with Arial and sans-serif fallback)

**Arabic Font:** Noto Kufi Arabic (with Poppins and sans-serif fallback)

**Character:** The Latin system uses the corporate Poppins family as specified by the YG Hotels identity guide. Light display weights create calm scale without resorting to generic hotel serifs. Noto Kufi Arabic brings equivalent geometric clarity and generous legibility to the RTL experience.

### Hierarchy

- **Display** (weight `300`, `clamp(3rem, 7vw, 7.1rem)`, line-height `1.08`): Hero statements only. Keep Latin tracking tight and restore natural tracking in Arabic.
- **Headline** (weight `300`, `clamp(2.25rem, 4.5vw, 4.8rem)`, line-height `1.08`): Major section ideas and page introductions.
- **Title** (weight `300`, `clamp(1.5rem, 2.3vw, 2.5rem)`, line-height `1.08`): Hotel, room, service, and component titles.
- **Body** (weight `400`, `16px`, line-height `1.65`): Explanatory copy. Cap continuous text at `70ch` and increase breathing room on dark surfaces.
- **Label** (weight `600`, `0.73rem`, letter-spacing `0.15em`): Navigation metadata and short orientation labels. Uppercase applies to Latin labels only.
- **Arabic Body** (weight `400`, `16px`, line-height `1.65`): All Arabic copy. Never apply Latin tracking or uppercase conventions.

### Named Rules

**The Corporate Sans Rule.** Poppins is a brand asset, not a default. Use weight and scale contrast inside the family instead of adding a fashionable display serif.

**The Equal Reading Rule.** Arabic is never a translated afterthought. Reset letter spacing, allow a more generous line height, and test the full hierarchy in RTL.

**The Label Rationing Rule.** Small tracked kickers orient the visitor only when context is otherwise unclear. Repeating them above every heading is forbidden.

## Elevation

The system is flat and architectural by default. Depth comes primarily from tonal contrast, full-bleed photography, overlap, and hairline rules. Ambient shadows are reserved for conversion or navigation elements that physically detach from the page.

### Shadow Vocabulary

- **Conversion Lift** (`0 24px 70px rgba(23, 22, 21, 0.13)`): The desktop availability panel that overlaps the hero boundary.
- **Navigation Lift** (`0 10px 35px rgba(23, 22, 21, 0.07)`): The sticky light navigation state after the visitor begins scrolling.
- **Mobile Action Lift** (`0 12px 35px rgba(0, 0, 0, 0.30)`): The fixed mobile telephone and WhatsApp contact bar.

### Named Rules

**The Flat Until Functional Rule.** Surfaces remain flat unless elevation communicates overlap, persistence, or immediate conversion priority.

**The Ambient Shadow Rule.** Shadows must be broad and low-contrast. If an edge looks outlined by shadow, the blur is too small or the opacity is too high.

## Components

Components are precise, calm, and tactile. Their small radii and measured movement feel architectural rather than soft or app-like.

### Buttons

- **Shape:** Nearly square with a restrained softened edge (`2px` radius), minimum height `50px`, and horizontal padding `25px`.
- **Primary:** Heritage Brass with Service White text. Use for the highest-priority action in a section.
- **Dark:** Night Ink with Service White text. Use when a grounded, decisive action is needed on a light or brass surface.
- **Outline and Ghost:** One-pixel strokes with transparent fills. Ghost buttons reverse to Service White on dark photography.
- **Hover / Focus:** Move upward by `2px` over `220ms`; darken the fill without shifting layout. Keyboard focus uses a visible `3px` warm-gold outline with `4px` offset.

### Cards / Containers

- **Corner Style:** Sharp (`0px`). Image-led structures are planes, not floating app cards.
- **Background:** Ivory Linen, Service White, or Night Ink according to narrative role.
- **Shadow Strategy:** Flat by default. Only the availability panel receives Conversion Lift.
- **Border:** One-pixel Linen Rule or a low-opacity light rule on dark surfaces.
- **Internal Padding:** Varies intentionally from `20px` on mobile controls to `74px` on large hotel detail planes.

### Inputs / Fields

- **Style:** Service White background, Night Ink text, sharp corners (`0px`), and a one-pixel Linen Rule stroke or underline.
- **Size:** Standard contact fields are at least `52px` high. Availability fields are `48px` high within the larger conversion panel.
- **Focus:** A visible warm-gold outline must appear for keyboard interaction. Labels remain visible above values and placeholders.
- **Error / Disabled:** Unavailable Russet is paired with plain-language status text. Color alone never carries the state.

### Navigation

- **Desktop:** Transparent over photography with Service White text, then Ivory Linen with Night Ink after scroll. Active and hover states use a single one-pixel underline.
- **Typography:** Medium-weight Poppins at approximately `0.77rem`, with only slight tracking.
- **Mobile:** The menu becomes a full-width Ivory Linen list below the header. The language control and menu control remain visible at all times.
- **RTL:** Navigation order, alignment, and directional cues mirror naturally. The logo remains the complete approved emblem and logotype.

### Availability Panel

The signature conversion component bridges editorial imagery and practical action. On desktop it overlaps the hero with a broad ambient shadow and a single horizontal reading path. Below `760px`, it becomes a flat in-flow form with one or two columns. Results appear inline beneath the controls and offer a direct WhatsApp next step.

### Featured Hotel Plane

The property feature uses a dominant photograph beside a Night Ink information plane. It has no rounded corners and no independent card shadow. The visual hierarchy is photograph, hotel name, concise reassurance, facilities, then action.

### Gallery

Gallery controls are edge-to-edge photographs with sharp geometry. Hover applies a restrained `1.025` image scale using the system easing. Captions sit on a compact Night Ink field and remain short. The lightbox is reserved for image inspection because the underlying content remains fully accessible without it.

## Do's and Don'ts

### Do:

- **Do** lead hotel and catering pages with approved, high-resolution photography that establishes place and service.
- **Do** use Heritage Brass for actions, authorship, and fine emphasis while keeping Night Ink and Ivory Linen dominant.
- **Do** preserve the complete YG Hotels emblem and logotype at its approved proportions.
- **Do** keep touch targets at least `44px` by `44px`, fields at least `48px` high, and body copy at least `16px`.
- **Do** use full RTL layout behavior for Arabic, including navigation order, alignment, and directional cues.
- **Do** respect reduced-motion preferences and keep all essential information available without hover or animation.
- **Do** use broad ambient shadows only for overlap, persistence, or conversion priority.

### Don't:

- **Don't** imitate mass-market booking portals built around price competition, crowded filters, ratings, and urgency tactics.
- **Don't** use flashy resort or nightlife styling that feels loud, indulgent, or disconnected from the purpose of travel to Makkah.
- **Don't** fall into generic beige luxury-hotel templates that rely on predictable layouts, empty superlatives, and interchangeable imagery.
- **Don't** imply complex booking or payment experiences outside the agreed scope.
- **Don't** use decorative cultural motifs without restraint or functional meaning.
- **Don't** use gradient text, decorative glassmorphism, colored side-stripe borders, or nested cards.
- **Don't** repeat small uppercase tracked labels above every section heading.
- **Don't** use rounded app-style cards or large rounded icon tiles as shorthand for hospitality.
- **Don't** animate layout properties, use bounce easing, or allow motion to delay access to content.
