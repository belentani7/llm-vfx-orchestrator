# DESIGN.md — llm-vfx-orchestrator (05_producto)
**Domain:** 05_producto | **Vibe:** product, SaaS-ready, VFX/Content orchestration
**Generated:** 2026-12-11

## Design Tokens
| Token | Value |
|-------|-------|
| color-primary | #111118 |
| color-accent | #FFBE0B |
| color-bg | #0A0A0F |
| color-surface | #14141C |
| color-text | #F5F5F5 |
| color-muted | #9999A0 |
| font-family | 'Inter', 'DM Sans', system-ui |
| border-radius | 0.625rem |
| box-shadow | 0 8px 32px -8px rgba(255,190,11,0.3) |

## Typography Scale
- Display: 3.5rem / 1.1 / 700
- H1: 2.5rem / 1.2 / 600
- H2: 1.875rem / 1.3 / 600
- H3: 1.5rem / 1.4 / 500
- Body: 1rem / 1.6 / 400
- Small: 0.875rem / 1.5 / 400

## Spacing Scale (rem)
- xs: 0.25 | sm: 0.5 | md: 1 | lg: 1.5 | xl: 2 | 2xl: 3 | 3xl: 4

## Component States
- Default: surface bg, primary text, accent border (focus)
- Hover: surface + 10% brightness, accent text
- Active: surface - 10% brightness, accent bg
- Disabled: 40% opacity, cursor not-allowed
- Focus: 2px solid accent, outline-offset 2px
- Loading: skeleton pulse with accent at 20% opacity

## Motion
- Duration: 150ms (micro), 250ms (standard), 400ms (macro)
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Reduced-motion: respect prefers-reduced-motion

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1440px
- Wide: > 1440px

## Accessibility (WCAG 2.2 AA)
- Contrast: >= 4.5:1 text, >= 3:1 UI
- Focus: visible, 2px solid accent
- Keyboard: all interactive reachable
- ARIA: labels, roles, states on all custom components

## Domain-Specific Rules
- SaaS-ready patterns (billing, auth, dashboards)
- VFX pipeline visualization
- Real-time collaboration indicators
- Export/share workflows
