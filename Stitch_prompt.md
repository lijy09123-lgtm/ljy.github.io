# Stitch Prompt — Personal Website Prototype

## Overview

Generate a **high-fidelity UI prototype** for a personal website. The site belongs to a Chinese engineer named **Xiao Shuang**. The prototype should cover four pages: **Home**, **About**, **Works**, and **Contact**. Do **not** include any human portrait photos or avatar images anywhere in the design. All visuals should rely on geometric shapes, abstract tech graphics, icons, and typography.

---

## Design Language

**Theme**: Dark tech · Minimalist · SpaceX aesthetic  
**Mood**: Precision-engineered, cosmic, authoritative — like a mission control interface built for the next generation of satellite internet.

### Color Palette
| Role | Value |
|---|---|
| Background | `#030304` (true void black) |
| Surface / Card | `#0F1115` (dark matter) |
| Primary text | `#FFFFFF` |
| Secondary text | `#94A3B8` (blue-gray) |
| Accent / CTA | `#F7931A` (Bitcoin / SpaceX orange) |
| Accent gradient | `linear-gradient(to right, #EA580C, #F7931A)` or `#F7931A → #FFD600` |
| Borders (rest) | `rgba(255,255,255,0.10)` |
| Borders (hover) | `rgba(247,147,26,0.50)` |

### Typography
- **Headings**: Space Grotesk — geometric, technical character
- **Body**: Inter — clean, screen-optimized
- **Data / Labels / Nav**: JetBrains Mono — monospace precision

### Key Visual Techniques
- **Background grid**: faint 50 px crosshatch grid, vignette-masked, barely visible
- **Ambient glow blobs**: large blurred radial gradients in orange/deep blue, opacity 5–10%, positioned absolutely
- **Glass morphism**: `backdrop-blur` + `bg-white/5` for floating panels
- **Colored shadows only**: all `box-shadow` use orange or gold tints — zero plain black shadows
- **Gradient text**: hero headline final 1–2 words use `background-clip: text` with orange → gold gradient
- **Orange glow on CTAs**: `shadow: 0 0 20px -5px rgba(247,147,26,0.6)`

---

## Global Layout & Navigation

- **Navigation bar**: fixed, top-right corner of the viewport
  - Logo: single large uppercase letter **"S"** — monospace, orange, ~32 px
  - Nav links (monospace, small caps, tracking-widest): `Home` · `About` · `Works` · `Contact`
  - Active link: orange underline or orange text
  - Background: `bg-black/70 backdrop-blur-md`, thin bottom border `border-white/10`
- **Page transitions**: fade in / fade out (opacity 0 → 1, ~300 ms)
- **Loading screen**: full-viewport dark screen with the letter "S" pulsing in orange, spinner arc around it, disappears before page content appears
- **Scroll behavior**: no parallax or scroll-triggered animations — static, clean
- **Footer**: minimal — copyright line `© 2025 Xiao Shuang` centered, muted gray, monospace

---

## Page 1 — Home

**Purpose**: Instantly communicate identity and invite exploration.

### Hero Section (full viewport height)
- Background: void black + faint grid pattern + two soft orange/blue radial glow blobs (absolute positioned)
- **Eyebrow label** (mono, orange, uppercase, tracking-widest): `// HELLO, WORLD`
- **H1 headline** (Space Grotesk, 72–80 px bold, tight leading):
  ```
  Nice to meet
  you.
  ```
  — the word **"you."** rendered in orange → gold gradient text
- **Subline** (Inter, 18 px, `#94A3B8`):
  `Engineer · Satellite Systems · Visualization`
- **CTA row** (mt-10):
  - Primary button (pill, orange gradient, orange glow): `View My Work →`
  - Ghost button (pill, `border-white/20`): `Get In Touch`
- **Decorative element** (right half of hero, desktop only): abstract wireframe sphere / orbital ring graphic made of thin `rgba(247,147,26,0.3)` lines — no images, pure CSS/SVG geometry

### Works Overview Strip (below hero)
- Dark surface band (`#0F1115`), `border-y border-white/10`
- Three horizontally-arranged stat/label cards:
  - `Satellite Internet` — `Orbit · Beam · Terminal`
  - `3D Visualization` — `to-g Rendering`
  - `Workspace Tools` — `Feishu-style Platforms`
- Each card: monospace label in orange, description in muted gray, thin left border in orange

### "What I Do" Section
- Three feature cards in a row (or 2+1 on tablet), dark card surface, `rounded-2xl`, `border-white/10`
- Hover: lift `-translate-y-1`, border shifts to `border-[#F7931A]/50`, orange glow shadow
- Card structure:
  - Icon container (small, orange tint background + orange border): use geometric icons (satellite dish, cube/layers, grid)
  - Title (Space Grotesk semibold, white)
  - Description (Inter, `#94A3B8`, 14 px)

---

## Page 2 — About

**Purpose**: Present professional background with precision and warmth. No portrait photo.

### Layout: Two-column (desktop) / Single-column (mobile)

**Left column — Identity block**
- Large decorative initial **"小双"** or **"XS"** in a square tile: Space Grotesk, 80 px, orange gradient, `border border-[#F7931A]/30`, `rounded-2xl`, glass morphism background
- Below the tile:
  - Name: `Xiao Shuang` (Space Grotesk, 28 px, white)
  - Role tag: `// Satellite Systems Engineer` (mono, orange)
  - Divider line (1 px, `border-white/10`)
  - Contact details (mono, 13 px, `#94A3B8`):
    - `✉ 511489395@qq.com`
    - `✆ 185 0100 2922`

**Right column — Bio & Skills**
- Section label (mono, orange, uppercase): `// BACKGROUND`
- 2–3 short paragraphs of placeholder bio text (Inter, 16 px, `#94A3B8`)
- **Tech stack grid**: 3-column tag grid
  - Tags: pill-shaped, `bg-white/5`, `border-white/10`, monospace 12 px, white text
  - Satellite-domain examples: `LEO · MEO · GEO`, `Beamforming`, `Link Budget`, `Signal Processing`, `3D Visualization`, `Orbit Mechanics`
- **Experience timeline** (vertical):
  - Thin vertical line in orange → transparent gradient (top to bottom)
  - 2–3 nodes: circle dot in orange, `role` (semibold white), `company` (mono orange), `period` (muted), short description

---

## Page 3 — Works

**Purpose**: Showcase three categories of work as a premium project gallery.

### Page Header
- H1: `Works` (Space Grotesk, 64 px)
- Subline (mono, orange): `// Selected Projects`
- Filter tabs (mono, pill buttons): `All` · `Satellite` · `Visualization` · `Platform`

### Project Card Grid (2 columns desktop, 1 column mobile)

**Card structure** (`rounded-2xl`, dark surface, `border-white/10`, generous padding):
- Top area: abstract geometric placeholder graphic — **no photos**
  - For Satellite projects: thin-line orbit diagram (SVG arcs, dots representing satellites), orange accent lines
  - For Visualization: abstract 3D wireframe grid or point cloud pattern
  - For Platform: clean UI wireframe sketch (rectangles, lines)
  - All graphics: dark bg (`#0F1115`), orange/blue accent lines, no real images
- Card body:
  - Category tag (mono, orange, small)
  - Project title (Space Grotesk, semibold, 20 px, white)
  - Short description (Inter, 14 px, `#94A3B8`)
  - Tech tags row (small pills, `bg-white/5`)
  - Link row: `→ Details` in orange

**Three featured cards:**
1. **Satellite Internet System** — Satellite · Orbit · Beam · High/Low Earth · Terminal · Signal Station · Inter-satellite Link
2. **to-g 3D Visualization Platform** — real-time 3D rendering, data visualization
3. **Collaborative Workspace** — Feishu-inspired team collaboration tool

---

## Page 4 — Contact

**Purpose**: Make reaching out feel effortless and memorable.

### Layout: Centered, single-column, max-width 680 px

- Section label (mono, orange): `// LET'S CONNECT`
- H1 (Space Grotesk, 56 px): `Get In Touch`
- Subline (Inter, 18 px, `#94A3B8`): brief welcoming copy
- **Large email link** (Space Grotesk, 28 px, white → orange on hover):
  `511489395@qq.com`
- **Phone** (mono, `#94A3B8`): `+86 185 0100 2922`
- Divider
- **Social / channel row** (horizontal flex): pill buttons with icon + label, `bg-white/5 border-white/10`, hover → orange border + glow
  - Placeholder channels: GitHub · WeChat · LinkedIn (user can replace)
- **Ambient background**: single large blurred orange blob, low opacity, behind the content stack

---

## Interaction & Motion Specs

| Element | Behavior |
|---|---|
| Page load | Loading screen (pulsing "S" logo) → fade in page |
| Page navigation | Fade out current → fade in next (300 ms) |
| Nav links | Underline slide-in on hover, orange on active |
| CTA buttons | `scale(1.05)` + glow intensify on hover |
| Project cards | Lift `-translate-y-2` + border orange + glow on hover |
| Email / phone | Color shifts to orange on hover |
| Filter tabs (Works) | Active tab: orange background pill |

---

## Explicit Constraints

- **No human photos or avatars anywhere** in the prototype
- **No stock imagery** — all visuals are abstract geometry, icons, or wireframe diagrams
- **Dark mode only** — do not generate a light mode variant
- Navigation is always **top-right fixed**, never a sidebar or hamburger-only menu on desktop
- The letter **"S"** is the only logo element (no wordmark, no complex icon)
- Contact page lists **real contact info**: email `511489395@qq.com`, phone `18501002922`
- Slogan on Home must read: **"Nice to meet you !"**
