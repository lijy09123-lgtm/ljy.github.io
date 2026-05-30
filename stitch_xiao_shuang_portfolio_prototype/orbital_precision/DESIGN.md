---
name: Orbital Precision
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#3a393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#dbc2ae'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#a38d7b'
  outline-variant: '#554335'
  surface-tint: '#ffb874'
  primary: '#ffb874'
  on-primary: '#4b2800'
  primary-container: '#f7931a'
  on-primary-container: '#603500'
  inverse-primary: '#8c4f00'
  secondary: '#ffb599'
  on-secondary: '#5a1c00'
  secondary-container: '#f66018'
  on-secondary-container: '#4f1700'
  tertiary: '#e9c400'
  on-tertiary: '#3a3000'
  tertiary-container: '#caa900'
  on-tertiary-container: '#4c3e00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcbf'
  primary-fixed-dim: '#ffb874'
  on-primary-fixed: '#2d1600'
  on-primary-fixed-variant: '#6b3b00'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#ffb599'
  on-secondary-fixed: '#370e00'
  on-secondary-fixed-variant: '#7f2b00'
  tertiary-fixed: '#ffe170'
  tertiary-fixed-dim: '#e9c400'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#544600'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  nav-link:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  grid_unit: 50px
  margin_desktop: 80px
  margin_mobile: 24px
  gutter: 32px
  stack_sm: 8px
  stack_md: 16px
  stack_lg: 32px
---

## Brand & Style

The design system is engineered to evoke the high-stakes, high-precision atmosphere of modern aerospace and deep-tech ventures. It targets a sophisticated audience that values technical mastery, clarity, and the "SpaceX aesthetic"—where utility meets sleek, futuristic elegance. 

The visual style is a fusion of **Minimalism** and **Glassmorphism**, set against a **High-Contrast Dark** foundation. It utilizes "True Void" backgrounds to create a sense of infinite depth, while UI elements appear as illuminated glass consoles floating in a vacuum. Every interface element should feel like a piece of mission-critical hardware: purposeful, legible, and structurally sound.

## Colors

The palette is anchored by **True Void Black (#030304)**, providing an absolute baseline for contrast. Primary accents use **SpaceX Orange (#F7931A)**, a high-visibility hue that signals action and technical energy.

### Color Application
- **Backgrounds:** Use the True Void Black for the main canvas.
- **Surfaces:** Use Dark Matter (#0F1115) for cards and modals to create subtle separation.
- **Gradients:** Implement a "Thrust Gradient" from #EA580C to #F7931A for primary calls-to-action or status indicators.
- **Atmospherics:** Large, low-opacity (5-10%) radial gradients in orange and deep blue should be placed behind content to simulate ambient cosmic glow.

## Typography

Typography is used as a structural tool. **Space Grotesk** provides a geometric, technical feel for major headings, echoing aerospace engineering blueprints. **Inter** ensures maximum readability for long-form content, maintaining a neutral, professional tone. **JetBrains Mono** is reserved for metadata, labels, and navigation links, reinforcing the "precision-engineered" theme through its monospaced, developer-centric aesthetic.

## Layout & Spacing

The layout is governed by a **50px crosshatch grid**, which is visually represented in the background with a vignette mask. This grid serves as the alignment guide for all UI elements, ensuring mathematical rhythm.

### Layout Rules
- **Desktop:** 12-column fluid grid with 80px outer margins.
- **Tablet:** 8-column grid with 40px margins.
- **Mobile:** 4-column grid with 24px margins. Content should stack vertically; font sizes for large headlines should scale down to the mobile variants defined in Typography.
- **Transitions:** All page transitions must use a 300ms global fade to maintain the ethereal, cosmic feel.

## Elevation & Depth

Depth is conveyed through **Glassmorphism** rather than traditional elevation levels. 

- **Backdrop Blur:** Floating panels and the fixed navigation bar use a `backdrop-filter: blur(12px)` with a semi-transparent white tint (`rgba(255,255,255,0.05)`).
- **Outlines:** Instead of heavy shadows, use low-contrast outlines (`rgba(255,255,255,0.1)`) to define element boundaries.
- **Hover States:** Interactive surfaces should transition their border to a semi-transparent Orange (`rgba(247,147,26,0.5)`) and gain a soft, orange-tinted ambient glow (`box-shadow: 0 0 20px -5px rgba(247,147,26,0.6)`).

## Shapes

The design system utilizes a **Soft (0.25rem)** roundedness level. This subtle rounding prevents the UI from feeling overly aggressive or "brutalist," while maintaining the crisp, machined look of precision hardware. Large containers like cards may use `rounded-lg` (0.5rem) to soften the overall composition of the viewport.

## Components

### Navigation
- **Fixed Top-Right:** Navigation links are rendered in `nav-link` style (JetBrains Mono, small-caps).
- **Logo:** The "S" logo is 32px, Monospace, Orange, and acts as the home anchor.

### Buttons & Chips
- **Primary Button:** Gradient background (#EA580C to #F7931A), white text, no border.
- **Secondary/Ghost Button:** Transparent background, `border_rest`, white text.
- **Chips/Status:** JetBrains Mono text inside a subtle Dark Matter container with a 1px orange border left-accent.

### Input Fields
- **Fields:** Dark Matter background, `border_rest`. On focus, the border shifts to Orange with a subtle outer glow. Label text always uses JetBrains Mono.

### Cards
- **Construction:** Dark Matter background, backdrop-blur (if floating), and a 1px transparent white border.
- **Interactivity:** On hover, cards lift slightly (transform: translateY(-4px)) and the border shifts to the Hover Orange.

### Loading Screen
- **Full-Viewport:** True Void Black background.
- **Visuals:** A pulsing Orange "S" logo centered with a rotating spinner arc that follows the logo's perimeter.