# YG Hotels — Website Design System

> The corporate identity PDF is authoritative. Database recommendations are used only for layout, accessibility, motion, and conversion patterns.

## Direction

- Brand character: established, discreet, hospitable, pilgrimage-aware, premium without excess.
- Page pattern: image-led hero, immediate availability enquiry, trust and service story, featured hotel, catering, direct contact.
- Visual language: strong photography, warm white space, black editorial sections, fine gold rules, restrained ornament sampled from the official emblem.
- Density: spacious (3/10). Motion: measured (4/10). Variance: balanced (5/10).

## Brand tokens

| Role | Value | Notes |
|---|---|---|
| Brand gold | `#725E2D` | Screen sample from the supplied Pantone 871 C / CMYK 32,39,77,40 artwork |
| Gold hover | `#5F4E26` | Accessible interactive state derived from the official gold |
| Ink | `#231F20` | Screen sample from the supplied process-black artwork / Black 6 C specification |
| Warm canvas | `#F7F4EE` | Main background |
| White | `#FFFFFF` | Panels and reversed copy |
| Muted text | `#6F6A62` | Use only on light backgrounds |
| Hairline | `#DCD5C8` | Dividers and fields |
| Success | `#2D6A4F` | Availability status |
| Error | `#A33B32` | Validation/unavailable status |

## Type

- Latin: Poppins Light (300), Regular (400), Semibold (600), exactly as specified by the identity guide.
- Arabic companion: Noto Kufi Arabic for legibility and harmonious geometric rhythm.
- Body minimum: 16px / 1.65. Small metadata minimum: 12px.
- Headlines use Poppins Light, tight tracking, and a broad measure; never faux-serif or decorative display type.

## Components

- Buttons: 48px minimum height; square-to-soft 2px radius; gold primary, transparent secondary.
- Inputs: visible labels, 52px minimum height, 1px hairline, strong focus ring.
- Cards: use large image-led planes, not nested cards. Shadows are rare and soft.
- Icons: one consistent outline SVG family. Never emoji.
- Logo: official combined emblem and logotype only; never distort or separate.

## Interaction and accessibility

- Keyboard-visible focus ring, 3px gold with offset.
- Touch targets at least 44x44px with 8px separation.
- 180-300ms transitions; motion communicates hierarchy, never decorates for its own sake.
- Respect `prefers-reduced-motion`.
- English is LTR; Arabic changes document direction, layout alignment, navigation order, and directional icons.
- Maintain 4.5:1 contrast for text and reserve brand gold on white for large/decorative type or borders; primary gold buttons use dark ink text.

## Responsive checks

- Verify 375px, 768px, 1024px, and 1440px.
- No fixed-width content, horizontal overflow, or content hidden under sticky navigation.
- Gallery maintains reserved aspect ratios to prevent layout shift.
