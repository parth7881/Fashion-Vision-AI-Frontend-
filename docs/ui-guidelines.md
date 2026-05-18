# UI Design Guidelines

**Version**: 1.0  
**Last Updated**: May 2026  
**Audience**: Designers & Frontend Engineers

---

## Design Philosophy

The AI Smart Fashion Mirror UI embodies **"Luxury Minimalism"** — combining Apple's simplicity with high-end retail sophistication. Every pixel serves a purpose; nothing is decorative.

### Core Principles
1. **Clarity First**: Every action must be immediately understandable
2. **Respect Space**: Generous whitespace = luxury feeling
3. **Subtle Elegance**: Micro-interactions over flashy animations
4. **Intuitive Hierarchy**: Content naturally guides attention
5. **Accessibility Always**: Beautiful AND usable for everyone

---

## Color Palette

### Primary Colors
```
Luxury Neutrals:
- Off-White: #FAFAFA (backgrounds)
- Pure White: #FFFFFF (surfaces)
- Deep Black: #1A1A1A (text)
- Warm Gray: #F5F5F5 (hover states)

Accent Blue (Premium):
- Primary: #0EA5E9 (interactive elements)
- Dark: #0284C7 (hover/active)
- Light: #BAE6FD (backgrounds)

Gold Accent (Luxury):
- Primary: #FFCC80 (premium highlights)
- Dark: #FF9F1C (active state)
- Light: #FFF7E6 (backgrounds)
```

### Semantic Colors
```
Status:
- Success: #10B981 (confirmations)
- Error: #EF4444 (alerts)
- Warning: #F59E0B (cautions)
- Info: #3B82F6 (messages)

Neutral Grays:
- 50: #FAFAFA
- 100: #F5F5F5
- 200: #EEEEEE
- 300: #E0E0E0
- 400: #BDBDBD
- 500: #9E9E9E
- 600: #757575
- 700: #616161
- 800: #424242
- 900: #212121
```

### Usage Guidelines
- **Primary Brand**: Accent Blue (#0EA5E9)
- **Luxury Elements**: Gold accent for premium features
- **Text**: Deep Black or Dark Gray (700+)
- **Backgrounds**: Off-white or pure white
- **Disabled State**: Gray 400 or 500
- **Hover State**: 10% darker variant

---

## Typography

### Font Stack
```
Display Font (Headlines):
font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
Font-weight: 600-700 (semibold-bold)

Body Font (Content):
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
Font-weight: 400-500 (regular-medium)
```

### Type Scale

| Level | Size | Weight | Line Height | Use Case |
|-------|------|--------|-------------|----------|
| **Display 1** | 40px | 700 | 48px | Main hero headlines |
| **Display 2** | 32px | 700 | 40px | Page titles |
| **Display 3** | 24px | 600 | 32px | Section headers |
| **Heading 1** | 20px | 600 | 28px | Component headers |
| **Heading 2** | 18px | 600 | 28px | Sub-headers |
| **Body Large** | 16px | 400 | 24px | Primary body text |
| **Body Regular** | 14px | 400 | 20px | Secondary body text |
| **Body Small** | 12px | 400 | 16px | Helper text, labels |
| **Caption** | 11px | 500 | 14px | Captions, metadata |

### Typography Rules
- **Headlines**: Always use Montserrat
- **Body**: Always use Inter
- **Contrast**: Minimum 4.5:1 for text/background
- **Letter Spacing**: Increase for larger sizes
- **Line Length**: 50-75 characters for readability

---

## Spacing System

### Base Unit: 8px Grid
```
xs:    4px   (half unit)
sm:    8px   (1x)
md:   16px   (2x)
lg:   24px   (3x)
xl:   32px   (4x)
2xl:  48px   (6x)
3xl:  64px   (8x)
4xl:  80px   (10x)
```

### Application
```
Padding:     Use sm, md, lg, xl
Margins:     Use md, lg, xl, 2xl
Gap:         Use sm, md, lg
Components:  Padding md internally
Sections:    Margin xl between
```

### Example Layout
```
┌─────────────────────────────────┐
│ lg padding (24px)               │
│  ┌──────────────────────────┐   │
│  │  Card md padding         │   │
│  │  md gap between elements │   │
│  └──────────────────────────┘   │
│ 2xl margin below (48px)         │
└─────────────────────────────────┘
```

---

## Border Radius

### Rounding Strategy
```
xs:   4px   (slight rounding)
sm:   8px   (button corners)
md:  12px   (cards, inputs)
lg:  16px   (large components)
xl:  20px   (panels)
2xl: 24px   (premium components)
3xl: 32px   (full-width elements)
full: 50%   (circles, avatars)
```

### Usage
- **Buttons**: 8px
- **Input Fields**: 12px
- **Cards**: 16px
- **Modals**: 24px
- **Large Panels**: 20-32px
- **Avatar/Images**: 50% (full circle)

---

## Shadow System (Elevation)

### Shadow Levels
```
No Shadow: Flat, minimal elements
shadow-sm:  0 2px 8px rgba(0,0,0,0.12)     (Elevation 1)
shadow-md:  0 4px 16px rgba(0,0,0,0.15)    (Elevation 2)
shadow-lg:  0 8px 32px rgba(0,0,0,0.18)    (Elevation 3)
shadow-xl:  0 12px 48px rgba(0,0,0,0.20)   (Elevation 4)

Hover State: Increase shadow by one level
```

### Application
```
- Input fields: No shadow (flat)
- Cards: shadow-sm
- Floating elements: shadow-md
- Modals: shadow-lg
- Dropdowns: shadow-md
- Hover state: +1 level
```

---

## Component Styling Guide

### Buttons

**Primary Button**
```
Background: #0EA5E9
Text: #FFFFFF
Padding: 12px 24px
Border Radius: 8px
Font: 16px, weight 500

States:
- Hover: #0284C7
- Active: #0369A1
- Disabled: #BDBDBD
- Loading: Show spinner
```

**Secondary Button**
```
Background: #F5F5F5
Text: #1A1A1A
Border: 1px #E0E0E0
Padding: 12px 24px
Border Radius: 8px

States:
- Hover: #EEEEEE
- Active: #E0E0E0
- Disabled: #EEEEEE
```

**Tertiary Button**
```
Background: Transparent
Text: #0EA5E9
Padding: 12px 24px
Border: None

States:
- Hover: Text #0284C7
- Active: Text #0369A1
- Disabled: Text #BDBDBD
```

### Input Fields

**Base Style**
```
Background: #FFFFFF
Border: 1px #E0E0E0
Border Radius: 12px
Padding: 12px 16px
Font: 16px Inter

States:
- Focus: Border #0EA5E9, shadow-sm
- Error: Border #EF4444
- Disabled: Background #F5F5F5, color #9E9E9E
```

### Cards

**Card Structure**
```
Background: #FFFFFF
Border Radius: 16px
Padding: 24px
Shadow: shadow-sm
Border: 1px #EEEEEE (optional)

Hover:
- Shadow: shadow-md
- Translate: -2px (subtle lift)
```

### Modal Styling

**Backdrop**
```
Background: rgba(0,0,0,0.5)
Blur: backdrop-blur-sm

Animation:
- Fade in: 0.3s
- Scale: from 95% to 100%
```

**Modal Container**
```
Background: #FFFFFF
Border Radius: 24px
Padding: 32px
Shadow: shadow-lg
Max Width: 90vw or 600px (preferred)
```

---

## Interactive States

### Button States
```
1. Default:   Normal appearance
2. Hover:     Highlight, shadow increase
3. Active:    Darker color
4. Focus:     Outline or glow
5. Disabled:  Grayed out, no cursor
6. Loading:   Spinner inside
```

### Form Input States
```
1. Empty:     Placeholder visible
2. Focused:   Border highlight, shadow
3. Filled:    Normal appearance
4. Error:     Red border, error message
5. Success:   Green indicator
6. Disabled:  Grayed out
```

---

## Responsive Typography

For large mirror screens (1920px+), scale typography:

```
Small Mirror (55"):
- Display 1: 40px → 48px
- Body: 16px → 18px

Large Mirror (75"+):
- Display 1: 40px → 56px
- Body: 16px → 20px

Rule: Increase by 20% for every 15 inches of screen size
```

---

## Accessibility Requirements

### Color Contrast
- Text on background: 4.5:1 minimum
- UI components: 3:1 minimum
- Large text (24px+): 3:1 acceptable

### Focus States
- All interactive elements must have visible focus
- Focus outline: 2-3px, high contrast color
- Focus indicator must not be invisible

### Touch Targets
- Minimum size: 44px × 44px (mobile)
- For mirrors: 56px × 56px minimum
- Spacing: 8px minimum between targets

### Motion & Animation
- Provide `prefers-reduced-motion` support
- No auto-playing video/animation
- Animations max 3 seconds

---

## Dark Mode Support

For future dark mode implementation:

```
Dark Background: #0F0F0F
Dark Surface: #1A1A1A
Dark Elevated: #2A2A2A

Text on Dark: #F5F5F5 (primary)
Text Secondary: #9E9E9E

Accent (unchanged): #0EA5E9
Gold (slightly lighter): #FFD699
```

---

## Icon Guidelines

### Size Scale
```
xs:  16px (badges, labels)
sm:  24px (small buttons)
md:  32px (standard buttons)
lg:  48px (large buttons)
xl:  64px (hero icons)
2xl: 80px (backgrounds)
```

### Style
- **Icon Set**: Use Feather Icons or similar clean set
- **Stroke Width**: 2px (consistency)
- **Alignment**: Pixel-perfect grid alignment
- **Color**: Inherit from text color or explicit

### Usage
- Icons + Text: Icon left of text, 8px gap
- Icon-only: Use in buttons with title
- Decorative: Never use decorative icons alone

---

## Quality Checklist

Before shipping any UI:
- [ ] All text has 4.5:1 contrast ratio
- [ ] All interactive elements are 56px+ touch targets
- [ ] All buttons have clear hover/active states
- [ ] Focus states are visible
- [ ] Forms have error states
- [ ] Loading states exist
- [ ] No animation longer than 3 seconds
- [ ] All copy is clear and concise
- [ ] Spacing follows 8px grid
- [ ] Typography follows scale

