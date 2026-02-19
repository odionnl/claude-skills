---
name: odion-brand
description: Create websites, web applications, and digital tools using Odion's brand identity and visual style. Use this skill when the user requests to build, design, or create any web-based interface, tool, dashboard, landing page, or application that should follow Odion's branding. Also use when the user wants to apply Odion's visual style to existing projects or needs brand-consistent UI components.
---

# Odion Brand Design Skill

Create distinctive, professional web interfaces and tools using Odion's brand identity. This skill provides everything needed to build brand-consistent websites, applications, and digital experiences.

## Core Brand Elements

**Colors:**
- Primary: `#6a167a` (Purple) - Dominant color for headers, primary elements
- Accent: `#ea5045` (Red) - CTAs, highlights, important elements
- Supporting: `#ffff64` (Yellow) - Subtle emphasis, backgrounds
- Alternative: `#b33556` (Dark Red) - Depth, shadows, variations

**Typography:**
- Font: Montserrat (weights: 400, 600, 700)
- Load from Google Fonts: `https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap`
- Headers: SemiBold (600) or Bold (700)
- Body: Regular (400)
- Buttons/CTAs: SemiBold (600)

**Logo:**
- Wordmark "Odion" in purple using Montserrat
- Icon: Two interlocking abstract figures in red and purple
- Represents connection, collaboration, human interaction

## Design Approach

When creating Odion-branded interfaces:

1. **Start with Purple Dominance**: Use purple (`#6a167a`) as the primary color for headers, navigation, major sections
2. **Strategic Red Accents**: Use red (`#ea5045`) sparingly for calls-to-action, important buttons, and key highlights
3. **Clean, Modern Layout**: Geometric, human-centered design that feels professional yet approachable
4. **Montserrat Typography**: Consistent use across all text elements with appropriate weights
5. **Interactive Elements**: Smooth transitions and hover effects that enhance the user experience

## Implementation Guidelines

### For HTML/CSS Projects
- Start with `assets/template-base.html` as a foundation
- Define CSS variables for brand colors for easy consistency
- Use Montserrat font throughout
- Implement smooth transitions on interactive elements

### For React Projects
- Use `assets/template-react.jsx` for reusable components
- Import OdionButton, OdionCard, OdionHeader components
- Leverage Tailwind classes with brand color overrides
- Maintain component consistency across the application

### Design Principles
- **High Contrast**: Purple on white or white on purple for readability
- **Clear Hierarchy**: Use font weights and colors to establish visual hierarchy
- **Generous Spacing**: Clean layouts with appropriate whitespace
- **Friendly & Professional**: Balance between approachable and corporate
- **Connection-Focused**: Emphasize collaboration and human interaction in design choices

## Key Components to Include

**Buttons:**
- Primary: Purple background, white text
- Secondary: Red background, white text
- Outline: Purple border, purple text, hover fills purple

**Cards:**
- White background with purple borders
- Subtle shadows on hover
- Clean internal spacing

**Headers:**
- Purple background with white text
- Bold Montserrat typography
- Clear hierarchy with headings and subheadings

**Forms:**
- Purple focus states
- Clean borders
- Clear labels with appropriate spacing

## Reference Materials

For detailed brand specifications, color usage examples, and typography guidelines, see `references/brand-guidelines.md`.

## Creative Freedom Within Constraints

While maintaining brand consistency:
- Explore different layout structures (asymmetric, grid-based, single-column)
- Vary the intensity of color usage (bold purple blocks vs subtle purple accents)
- Experiment with animation and micro-interactions using brand colors
- Create unique component variations while keeping the core brand identity

The goal is to create interfaces that are unmistakably Odion while still being distinctive, functional, and appropriate for their specific use case.
