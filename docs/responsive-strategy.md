# Responsive Strategy for Large Display Systems

**Version**: 1.0  
**Last Updated**: May 2026  
**Target Displays**: 55" to 80" vertical mirrors (1920x2160 to 2160x3840)

---

## Display Specifications

### Target Mirror Resolutions

| Size | Resolution | Pixels | DPI | Use Case |
|------|-----------|--------|-----|----------|
| 55" | 1920×2160 | 1.08M | 81 | Small boutique |
| 65" | 2160×2560 | 1.44M | 81 | Standard mall |
| 75" | 2560×3000 | 2.56M | 81 | Premium/flagship |
| 85" | 3840×4320 | 2.88M | 50 | Luxury flagship |

### Breakpoints Strategy

```typescript
const BREAKPOINTS = {
  mirror55: 1920,   // 55" vertical
  mirror65: 2160,   // 65" vertical
  mirror75: 2560,   // 75" vertical
  mirror85: 3840,   // 85" vertical
  tablet: 768,      // Fallback
  mobile: 375,      // Fallback
};
```

---

## Responsive Design Approach

### Mobile-First, Mirror-First

Unlike traditional web:
- **NOT** mobile-first (mirrors are not mobile)
- **Mirror-first**: Start at 1920px, scale up

```typescript
// Mirror-First CSS
@media (min-width: 1920px) {
  // Base styles (55" mirror)
  h1 { font-size: 40px; }
}

@media (min-width: 2160px) {
  // 65" mirror - scale up slightly
  h1 { font-size: 48px; }
}

@media (min-width: 2560px) {
  // 75" mirror - further scale
  h1 { font-size: 56px; }
}
```

---

## Layout System

### Container Strategy

```typescript
// Max-width for content readiness
const CONTAINER_WIDTHS = {
  xs: 'w-screen',        // Full width
  sm: 'max-w-5xl',       // 64rem (1024px)
  md: 'max-w-6xl',       // 72rem (1152px)
  lg: 'max-w-7xl',       // 80rem (1280px)
  xl: 'max-w-screen-xl', // 100% up to 1920px
};

// Use lg/xl for main mirror layout
// Content properly centered with generous margins
```

### Grid System

```typescript
// Responsive grid for mirror
grid-cols-1       // Small mirrors: 1 column
md:grid-cols-2    // Medium: 2 columns
lg:grid-cols-3    // Large: 3 columns
xl:grid-cols-4    // Extra-large: 4 columns
```

### Spacing Scale for Large Displays

```typescript
// Scale spacing with screen size
const SPACING_SCALE = {
  mirror55: 1.0,    // Base: 8px grid
  mirror65: 1.1,    // +10%
  mirror75: 1.2,    // +20%
  mirror85: 1.4,    // +40%
};

// Example:
// Base padding: 24px
// 65" mirror: 24 × 1.1 = 26px
// 75" mirror: 24 × 1.2 = 29px
// 85" mirror: 24 × 1.4 = 34px
```

---

## Typography Scaling

### Text Size by Mirror Size

```typescript
const TYPOGRAPHY_SCALES = {
  display1: {
    base: 40,      // 55" mirror
    medium: 48,    // 65" mirror
    large: 56,     // 75" mirror
    xl: 72,        // 85" mirror
  },
  body: {
    base: 16,
    medium: 18,
    large: 20,
    xl: 24,
  },
  caption: {
    base: 12,
    medium: 14,
    large: 16,
    xl: 18,
  },
};
```

### Implementation with CSS Variables

```css
:root {
  /* 55" mirror baseline */
  --font-display1: 40px;
  --font-heading1: 20px;
  --font-body: 16px;
}

@media (min-width: 2160px) {
  /* 65" mirror */
  :root {
    --font-display1: 48px;
    --font-heading1: 24px;
    --font-body: 18px;
  }
}

@media (min-width: 2560px) {
  /* 75" mirror */
  :root {
    --font-display1: 56px;
    --font-heading1: 28px;
    --font-body: 20px;
  }
}
```

---

## Component Responsive Strategy

### Camera Feed Container

```typescript
// Fixed aspect ratio maintained
interface CameraFeedProps {
  aspectRatio: 'vertical' | 'horizontal';
  maxHeight: string; // Responsive
  maxWidth: string;  // Responsive
}

// CSS
.camera-feed {
  aspect-ratio: 9 / 10.8;  // 1920x2160
  width: 100%;
  max-width: 55vw;         // 55% of viewport
  max-height: 100%;
  
  @media (min-width: 2560px) {
    max-width: 60vw;       // Slightly smaller on huge screens
  }
}
```

### Recommendation Panel

```typescript
// Sidebar width adapts to mirror size
.recommendation-panel {
  width: 320px;    // 55" mirror
  
  @media (min-width: 2160px) {
    width: 380px;  // 65" mirror
  }
  
  @media (min-width: 2560px) {
    width: 420px;  // 75" mirror
  }
  
  @media (min-width: 3840px) {
    width: 520px;  // 85" mirror
  }
}
```

### Button Sizing

```typescript
// Touch targets must be 56px minimum
const BUTTON_SIZES = {
  sm: {
    base: '40px',       // Hover-able, not primary touch
    height: '40px',
    padding: '0 16px',
    fontSize: '14px',
  },
  md: {
    base: '56px',       // Primary touch target
    height: '56px',
    padding: '0 24px',
    fontSize: '16px',
  },
  lg: {
    base: '64px',       // Large touch targets (mirror = bigger)
    height: '64px',
    padding: '0 32px',
    fontSize: '18px',
  },
  xl: {
    base: '80px',       // Extra large (85" mirrors)
    height: '80px',
    padding: '0 40px',
    fontSize: '20px',
  },
};
```

---

## Two-Column Layout Pattern

### Primary + Sidebar Layout

```
┌─────────────────────────────────────────────────────────┐
│  Header (Time, Status)                                  │
├──────────────────────────────┬──────────────────────────┤
│                              │                          │
│  Main Content (70%)          │  Sidebar (30%)           │
│  - Camera Feed               │  - Recommendations       │
│  - Virtual Try-On            │  - Quick Actions         │
│  - Body Analysis             │  - Product Info          │
│                              │                          │
├──────────────────────────────┼──────────────────────────┤
│  Footer (Controls)                                      │
└─────────────────────────────────────────────────────────┘
```

### Responsive Adjustments

```typescript
// 55" & 65" mirrors: 70/30 split
.layout-container {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

// 75" mirrors: 65/35 split
@media (min-width: 2560px) {
  .layout-container {
    grid-template-columns: 1fr 420px;
    gap: 32px;
  }
}

// 85" mirrors: 60/40 split
@media (min-width: 3840px) {
  .layout-container {
    grid-template-columns: 1fr 520px;
    gap: 40px;
  }
}

// Stack on smaller screens (fallback)
@media (max-width: 1920px) {
  .layout-container {
    grid-template-columns: 1fr;
  }
}
```

---

## Image & Media Responsive Strategy

### Responsive Images

```typescript
// Tailwind approach
<img 
  src="item-1920.webp"
  srcSet="item-1920.webp 1920w, item-2560.webp 2560w, item-3840.webp 3840w"
  sizes="(max-width: 1920px) 100vw, 
         (max-width: 2560px) 100vw, 
         100vw"
  alt="Fashion item"
  className="w-full h-auto"
/>
```

### Image Optimization by Mirror Size

```typescript
const IMAGE_SIZES = {
  thumbnail: {
    small: '160px',
    medium: '200px',
    large: '240px',
    xl: '280px',
  },
  hero: {
    small: '1920x2160',   // Full screen 55"
    medium: '2160x2560',  // Full screen 65"
    large: '2560x3000',   // Full screen 75"
    xl: '3840x4320',      // Full screen 85"
  },
};
```

---

## Safe Area Handling

### Bezel Considerations

Mirrors may have physical bezels or sensor areas:

```typescript
// Define safe zones
const SAFE_AREAS = {
  top: 'pt-12',        // 48px from top
  bottom: 'pb-12',     // 48px from bottom
  sides: 'px-8',       // 32px from sides (55" mirror)
};

// Adjust for different mirrors
@media (min-width: 2560px) {
  .safe-area {
    padding: 32px;    // Larger mirrors need more breathing room
  }
}
```

### Avoid Edge Content

```typescript
// Never put critical content at screen edges
// Keep interactive elements within:
// - Top: 32px
// - Bottom: 32px
// - Sides: 32px
```

---

## Performance Optimization for Large Screens

### Code Splitting by Screen Size

```typescript
// Load different components for different mirror sizes
const CameraFeed = lazy(() => {
  if (isMirror85) {
    return import('./CameraFeed.85inch');
  } else if (isMirror75) {
    return import('./CameraFeed.75inch');
  }
  return import('./CameraFeed.standard');
});
```

### Reduce Render Cost

```typescript
// Only render visible items
// Use virtual scrolling for large lists
// Limit animation complexity on large screens
// Pre-generate appropriately-sized images
```

### Memory Management

```typescript
// Large mirrors have lower RAM
// Don't cache full-resolution images
// Clear unused state regularly
// Monitor memory usage
```

---

## Viewport Meta Tag

```html
<!-- Mirror-specific viewport -->
<meta 
  name="viewport" 
  content="width=device-width, initial-scale=1.0, maximum-scale=1.0, 
           user-scalable=no, viewport-fit=cover"
/>
```

---

## Testing Responsive Design

### Device Testing
- [ ] Test on 55" mirror (1920×2160)
- [ ] Test on 65" mirror (2160×2560)
- [ ] Test on 75" mirror (2560×3000)
- [ ] Test on 85" mirror (3840×4320)

### Responsive Checks
- [ ] All text readable from 6+ feet away
- [ ] Touch targets 56px+ minimum
- [ ] Layouts properly spaced
- [ ] Images sharp and appropriately sized
- [ ] Performance acceptable on target hardware
- [ ] Safe areas respected (no cutoff content)

### Browser DevTools Testing
```javascript
// Simulate different mirror sizes
// Chrome DevTools → Device Mode
// Set custom resolution: 1920x2160, 2160x2560, etc.
// Test with 100% zoom (no scaling)
// Test touch interactions (if available)
```

---

## Future Considerations

### Foldable Mirror Displays
```
If mirrors become foldable (future):
- Use display-mode media query
- Support "folded" and "unfolded" states
- Adjust layouts accordingly
```

### Mixed Reality Overlay
```
If AR overlay added:
- Account for render layer
- Adjust content positioning
- Performance testing critical
```

