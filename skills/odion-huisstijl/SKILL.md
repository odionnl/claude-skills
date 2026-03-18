---
name: odion-huisstijl
description: Create websites, web applications, and digital tools using Odion's brand identity, visual style, and signature vormelementen (geometric design elements). Use this skill when building any web-based interface that should follow Odion's branding with decorative circle-based shapes, brand colors, and Montserrat typography.
---

# Odion Huisstijl Skill

Create distinctive, professional web interfaces using Odion's complete brand identity — including the signature vormelementen (geometric design elements) that define the visual language.

## Brand Philosophy

Odion's visual identity is described as: **"De kleuren van Odion zijn warm, vriendelijk en optimistisch en zorgen voor een speelse uitstraling."** (Warm, friendly, optimistic, and playful.)

White is explicitly an important part of the brand identity — use white as background wherever possible.

## Logo

The Odion logo consists of two parts:
- **Wordmark:** "Odion" in a purple serif font
- **Icon:** Two interlocking abstract human figures — one in purple, one in coral-red (#EA5045) — representing connection, care, and collaboration

**Files available:**
- `assets/odion-logo.svg` — vector version (preferred for web, scales perfectly)
- `assets/odion-logo.png` — raster version (1423x482px)

**Usage in headers:**
```html
<nav>
  <img src="assets/odion-logo.svg" alt="Odion" class="nav-logo" height="40">
</nav>
```

```css
.nav-logo {
  height: 40px;
  width: auto;
}
```

**Logo rules:**
- Always use on a white or very light background
- Minimum height: 32px for web
- Do not alter colors, stretch, or rotate the logo
- Ensure sufficient whitespace around the logo

## Official Brand Colors

```css
:root {
  --odion-paars: #6A167A;       /* Purple — primary brand color */
  --odion-rood: #EA5045;        /* Red/Coral — accent, CTAs */
  --odion-donkerrood: #B33556;  /* Dark Red/Berry — depth, secondary */
  --odion-geel: #FFFF64;        /* Yellow — highlight, pop color */
  --odion-wit: #FFFFFF;          /* White — important background color */

  /* Hover/darker variants */
  --odion-paars-dark: #5A1268;
  --odion-rood-dark: #D64539;
  --odion-donkerrood-dark: #932D48;
  --odion-geel-dark: #E6E65A;
}
```

| Naam | HEX | RGB | CMYK | Gebruik |
|------|-----|-----|------|---------|
| Paars | `#6A167A` | 106, 22, 122 | 60, 100, 0, 10 | Primair: headers, navigatie, hoofdelementen |
| Rood | `#EA5045` | 234, 80, 69 | 0, 80, 70, 0 | Accent: CTAs, highlights, belangrijke knoppen |
| Donkerrood | `#B33556` | 179, 53, 87 | 26, 88, 40, 20 | Secundair: diepte, variatie, subtiele accenten |
| Geel | `#FFFF64` | 255, 255, 100 | 8, 0, 76, 0 | Highlight: pop-kleur, speelse accenten |
| Wit | `#FFFFFF` | 255, 255, 255 | — | Achtergrond: altijd als basis gebruiken |

## Typography

- **Font:** Montserrat (Google Fonts)
- **Load:** `https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap`
- **Weights:** Regular (400) body, SemiBold (600) headings/buttons, Bold (700) strong emphasis
- **Line height:** 1.6 for body text
- **Language:** Dutch (`lang="nl"`)

## Vormelementen — Het Visuele Systeem

The Odion visual language is built **entirely on circles and curved shapes**. There are NO squares, triangles, or angular shapes in the brand vocabulary. All shapes use flat, solid color fills — no gradients, shadows, or textures.

### Shape Categories

The 36 vormelementen form a modular toolkit organized in these categories:

#### 1. Filled Circles (vormelementen 01-04)
Solid circles in each brand color. Use as large decorative backgrounds, partially cropped at edges.

```css
.odion-circle {
  border-radius: 50%;
  /* Apply any brand color as background */
}
```

#### 2. Rings / Open Circles (vormelementen 05-08)
Thick ring shapes (annulus/donut). The ring stroke width is ~22% of the outer diameter. Inner hole is ~55% of outer diameter. Derived from the "O" in Odion.

```css
.odion-ring {
  border-radius: 50%;
  background: transparent;
  /* Border width ~22% of element size */
  border: 44px solid var(--odion-paars); /* for a 200px element */
}
```

```svg
<circle cx="100" cy="100" r="70" fill="none" stroke="#6A167A" stroke-width="30"/>
```

#### 3. Half-Rings / Arcs (vormelementen 09-12)
Half of a ring in 4 orientations: bottom (U-shape), left (C-shape), top (arch), right (reverse-C).

```css
/* Bottom half-ring (U-shape) */
.odion-halfring-bottom {
  border-radius: 50%;
  border: 44px solid var(--odion-rood);
  background: transparent;
  clip-path: inset(50% 0 0 0);
}

/* Left half-ring (C-shape) */
.odion-halfring-left {
  clip-path: inset(0 50% 0 0);
}
```

#### 4. Quarter-Circle Arcs (vormelementen 13-16)
Thick arc segments spanning 90 degrees, placed at corners. Arc thickness is ~35-40% of the outer radius.

```svg
<!-- Quarter arc at bottom-left corner -->
<path d="M 0,200 A 200,200 0 0,1 200,0 L 130,0 A 130,130 0 0,0 0,130 Z" fill="#6A167A"/>
```

#### 5. Filled Half-Circles (vormelementen 17-20)
Solid semicircles in various orientations — left, top, bottom, right.

```css
/* Left half-circle (flat edge on left) */
.odion-halfcircle-left {
  border-radius: 0 50% 50% 0;
  background: var(--odion-paars);
}

/* Top half-circle (arch) */
.odion-halfcircle-top {
  border-radius: 50% 50% 0 0;
  background: var(--odion-rood);
}
```

#### 6. Filled Quarter-Circles (vormelementen 21-24)
Solid quarter-circle segments placed at corners of layouts.

```css
/* Quarter-circle at bottom-right */
.odion-quarter-br {
  border-radius: 100% 0 0 0;
  background: var(--odion-paars);
}

/* Quarter-circle at top-left */
.odion-quarter-tl {
  border-radius: 0 0 100% 0;
  background: var(--odion-donkerrood);
}
```

#### 7. C-Arc + Circle Compositions (vormelementen 25-30)
A thick C-shaped arc (~270°) paired with a solid circle in the arc's opening. The circle never touches the arc — always separated by white space. Two orientations: opening right (25-28) and opening left (29-30).

```html
<div class="odion-composition">
  <div class="odion-c-arc" style="--arc-color: var(--odion-rood)"></div>
  <div class="odion-circle-accent" style="--circle-color: var(--odion-geel)"></div>
</div>
```

**Color pairings observed:**
- Rood arc + Geel circle
- Rood arc + Paars circle
- Donkerrood arc + Rood circle
- Paars arc + Donkerrood circle
- Paars circle + Rood arc (mirrored)
- Geel circle + Rood arc (mirrored)

#### 8. Circle + Side Arc Compositions (vormelementen 31-36)
A solid circle (lower-left) paired with a thick curved arc (right side, ~130° sweep). The arc bleeds off the right edge of the canvas.

**Color pairings observed:**
- Paars circle + Donkerrood arc (31, 34)
- Rood circle + Paars arc (32)
- Rood circle + Geel arc (33)
- Paars circle + Geel arc (35)
- Paars circle + Rood arc (36)

**Rule:** Always combine exactly 2 different brand colors. Purple appears most frequently as the anchor color.

## Design Rules

### Composition Principles
1. **Circle-based only** — every decorative element derives from circles
2. **Flat color fills** — no gradients, shadows, textures, or borders on vormelementen
3. **Edge-bleeding** — shapes are often partially cropped at page edges, creating dynamic compositions
4. **White space** — shapes breathe with generous white space between them
5. **Two-color combinations** — composite shapes always use exactly 2 different brand colors
6. **Modular** — simple shapes combine and overlap freely for varied layouts

### Layout Guidelines
- Max container width: 1200px
- Container padding: 0 20px
- White backgrounds as default
- Shapes positioned with `position: absolute` at edges and corners
- Parent containers use `overflow: hidden` to crop shapes at edges
- Border radius: 8px for interactive elements (buttons, cards)
- Transitions: 0.3s ease for interactive states

### Color Usage Hierarchy
1. **Purple dominates** — headers, navigation, primary sections
2. **Red accents** — CTAs, highlights, important buttons (use sparingly)
3. **Dark Red for depth** — secondary elements, subtle variation
4. **Yellow for pop** — small highlights, playful accents (use most sparingly)
5. **White as foundation** — always the default background

## Component Styling

### Buttons
```css
.btn-primary {
  background: var(--odion-paars);
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  transition: all 0.3s ease;
}
.btn-primary:hover {
  background: var(--odion-paars-dark);
  transform: translateY(-2px);
}
.btn-secondary {
  background: var(--odion-rood);
  color: white;
}
.btn-outline {
  background: transparent;
  border: 2px solid var(--odion-paars);
  color: var(--odion-paars);
}
.btn-outline:hover {
  background: var(--odion-paars);
  color: white;
}
```

### Cards
- White background with subtle border or purple left-border accent
- Subtle box-shadow on hover
- Clean internal padding (24px)
- Border-radius: 8px

### Headers
- Purple background with white text
- Bold Montserrat (700)
- Can include decorative vormelementen as background elements

### Forms
- Purple focus ring on inputs
- Clean borders (#ddd default, var(--odion-paars) on focus)
- Clear labels with appropriate spacing

## SVG Vormelementen Helper

Use these SVG patterns to add decorative Odion shapes to layouts:

```svg
<!-- Full circle -->
<circle cx="150" cy="150" r="150" fill="#6A167A"/>

<!-- Ring -->
<circle cx="150" cy="150" r="120" fill="none" stroke="#EA5045" stroke-width="60"/>

<!-- Half-circle (top) -->
<path d="M 0,150 A 150,150 0 0,1 300,150 Z" fill="#6A167A"/>

<!-- Quarter-circle (bottom-right) -->
<path d="M 150,0 A 150,150 0 0,1 300,150 L 150,150 Z" fill="#B33556"/>

<!-- C-arc (opening right, ~270°) -->
<path d="M 165,30 A 120,120 0 1,0 165,270" fill="none" stroke="#EA5045" stroke-width="50" stroke-linecap="butt"/>

<!-- Combined: C-arc + circle -->
<g>
  <path d="M 200,40 A 110,110 0 1,0 200,260" fill="none" stroke="#EA5045" stroke-width="45" stroke-linecap="butt"/>
  <circle cx="230" cy="150" r="50" fill="#FFFF64"/>
</g>
```

## Implementation Template

When creating Odion-branded interfaces, start with this structure:

```html
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --odion-paars: #6A167A;
      --odion-rood: #EA5045;
      --odion-donkerrood: #B33556;
      --odion-geel: #FFFF64;
      --odion-wit: #FFFFFF;
      --odion-paars-dark: #5A1268;
      --odion-rood-dark: #D64539;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Montserrat', sans-serif;
      background: var(--odion-wit);
      color: #333;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <!-- Add decorative vormelementen with position: absolute, overflow: hidden on parent -->
</body>
</html>
```

## Asset Reference

36 PNG vormelementen are available at `assets/`:
- **01-04:** Filled circles (paars, rood, donkerrood, geel)
- **05-08:** Rings (paars, rood, donkerrood, geel)
- **09-12:** Half-rings — bottom/U (rood), left/C (paars), top/arch (geel), right/reverse-C (donkerrood)
- **13-16:** Quarter-arcs (paars, rood, donkerrood, geel)
- **17-20:** Filled half-circles (paars left, rood top, donkerrood top, geel right)
- **21-24:** Filled quarter-circles (paars bottom-right, rood bottom-left, donkerrood top-left, geel top-left)
- **25-28:** C-arc + circle compositions opening right (rood+geel, rood+paars, donkerrood+rood, paars+donkerrood)
- **29-30:** C-arc + circle compositions opening left (paars+rood, geel+rood)
- **31-36:** Circle + side arc compositions (various paars/rood/donkerrood/geel combinations)

Use CSS/SVG recreations for web (preferred for scalability) or reference the PNGs directly when exact reproduction is needed.
