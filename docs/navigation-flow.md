# Navigation Flow & Information Architecture

**Version**: 1.0  
**Last Updated**: May 2026

---

## Navigation Model

The AI Smart Fashion Mirror uses a **hierarchical, gesture-based navigation model** optimized for large screens and minimal cognitive load.

```
WELCOME SCREEN (Entry Point)
│
├── Virtual Try-On Screen (Primary Path)
│   ├── Garment Selection
│   ├── Size Selection
│   ├── Color Variation
│   ├── Fit Feedback
│   └── Save/Share Outfit
│
├── Body Analysis Screen
│   ├── Calibration
│   ├── Measurements
│   ├── Body Type
│   └── Size Recommendations
│
├── Recommendation Screen
│   ├── AI Suggested Outfits
│   ├── Category Browse
│   ├── Trending Items
│   └── Personalized Picks
│
└── Checkout/Help Screen
    ├── Saved Outfits
    ├── Share to Email
    ├── Retail Staff Call
    └── About/Help
```

---

## Screen Flows

### 1. Welcome & Calibration

```
START
  │
  ├─ Welcome Animation (2s)
  │  "Welcome to Your Personal Fashion Mirror"
  │
  ├─ Calibration Screen
  │  "Please stand in front of the mirror"
  │  (Show calibration zones)
  │
  └─ Main Menu (3 options)
     ├─ Try On [Primary]
     ├─ Body Analysis
     └─ Browse Recommendations
```

**Screen Duration**: 5-10s  
**User Actions**: Tap or Gesture to continue

### 2. Virtual Try-On Flow

```
START: Virtual Try-On
  │
  ├─ Category Selection
  │  [Men] [Women] [Accessories]
  │
  ├─ Subcategory Browse
  │  (Showing items in selected category)
  │  User scrolls or gestures
  │
  ├─ Item Selected → Detail View
  │  └─ Live Try-On Begins
  │
  ├─ Size Selection
  │  "Which size fits you best?"
  │  [XS] [S] [M] [L] [XL] [XXL]
  │  (Fit indicator shows confidence)
  │
  ├─ Color Variation
  │  "Choose your color"
  │  (Color swatches with live preview)
  │
  ├─ Fit Feedback
  │  "How does it look?"
  │  [Like] [Not Sure] [Dislike]
  │
  ├─ Recommendation Panel
  │  "Complete the look with..."
  │  (Auto-suggested complementary items)
  │
  ├─ Action Menu
  │  [Try Another] [Save Outfit] [Share] [Help]
  │
  └─ END or LOOP
```

**Total Duration**: 2-5 minutes per outfit  
**Interaction Style**: Tap, Swipe, Gesture

### 3. Body Analysis Flow

```
START: Body Analysis
  │
  ├─ Instructions Screen
  │  "Let's measure your body"
  │  "Stand with arms at sides"
  │
  ├─ Calibration
  │  (Show shoulder/body landmarks)
  │  "Please adjust your position..."
  │
  ├─ Measurement Capture
  │  (Scan complete: 3-5 seconds)
  │  Animated progress bar
  │
  ├─ Results Display
  │  ├─ Height
  │  ├─ Chest
  │  ├─ Waist
  │  ├─ Hips
  │  └─ Body Type Classification
  │
  ├─ Size Recommendations
  │  "Your recommended size: M (Medium)"
  │  Compare to standard chart
  │
  └─ Action Menu
     [Try On with This Size] [Browse] [Back]
```

**Duration**: 1-2 minutes  
**Key Screen**: Results with clear CTA

### 4. Recommendation Flow

```
START: AI Recommendations
  │
  ├─ Recommendation Reason
  │  "Based on your preferences"
  │  "Trending in your size"
  │  "Completes your style"
  │
  ├─ Outfit Carousel
  │  Horizontal scroll of complete outfits
  │  Each shows: Image + Price + 1-Click Try-On
  │
  ├─ Item Selection
  │  User taps → Details View
  │  │
  │  ├─ Item Information
  │  │  ├─ Image
  │  │  ├─ Price
  │  │  ├─ Available Sizes
  │  │  ├─ Colors
  │  │  └─ Description
  │  │
  │  ├─ Actions
  │  │  [Try On] [Save] [Share] [More Info]
  │  │
  │  └─ Related Items
  │     "Complete the look..."
  │     (Similar recommendations)
  │
  └─ End Actions
     [Browse More] [View Saved] [Checkout]
```

**Duration**: 3-5 minutes  
**Layout**: Vertical scroll + horizontal carousel

### 5. Checkout & Share Flow

```
START: Saved Outfits
  │
  ├─ Outfit Gallery
  │  Grid of saved outfits
  │
  ├─ Outfit Selected → Detail
  │  ├─ Full outfit preview
  │  ├─ Price summary
  │  ├─ Share options
  │  │  ├─ Email to self
  │  │  ├─ Text to friend
  │  │  ├─ Print barcode
  │  │  └─ Store credit card
  │  │
  │  └─ Actions
  │     [Share] [Edit] [Delete] [Checkout]
  │
  └─ Checkout
     ├─ Call store associate
     ├─ Digital QR code
     └─ Purchase confirmation
```

**Duration**: 2-3 minutes  
**Key Action**: Share or checkout

---

## Navigation Patterns

### Primary Navigation
```
Bottom Navigation Bar (Always visible):
┌─────────────────────────────────────────┐
│ [Menu] [Try On] [Body] [Saved] [Help]   │
└─────────────────────────────────────────┘

- Try On: Virtual try-on section
- Body: Measurements & analysis
- Saved: Saved outfits
- Recommendations: AI suggestions
- Help: FAQ & support
```

### Gesture Navigation
```
Swipe Right → Back
Swipe Left  → Forward/Next Item
Swipe Up    → Scroll Down/More Options
Swipe Down  → Go Home
Two Finger Tap → Call Staff
```

### Secondary Navigation
```
Header Bar (Context-dependent):
┌─────────────────────────────────────────┐
│ [Back] [Title]              [Help]      │
└─────────────────────────────────────────┘
```

### Side Panel (Recommendation Sidebar)
```
Right Sidebar (on larger screens):
┌──────────────────────────────┐
│ Suggested Items              │
├──────────────────────────────┤
│ [Item Card]                  │
│ [Item Card]                  │
│ [Item Card]                  │
│ [Load More]                  │
└──────────────────────────────┘
```

---

## URL Structure & Routes

```typescript
// Main Routes
/                              // Welcome screen
/mirror                        // Live mirror view

// Virtual Try-On
/tryon                         // Category selection
/tryon/:category               // Category browse
/tryon/:category/:itemId       // Item detail & try-on
/tryon/size-selector           // Size picking
/tryon/saved-outfits           // View saved outfits

// Body Analysis
/analysis                      // Analysis welcome
/analysis/calibration          // Calibration screen
/analysis/results              // Measurement results
/analysis/recommendations      // Size recommendations

// Recommendations
/recommendations               // Main recommendation screen
/recommendations/trending      // Trending items
/recommendations/personalized  // Personalized picks

// Checkout & Actions
/checkout                      // Review & buy
/share                         // Share outfit
/help                          // Help & FAQ
/settings                      // Settings (staff only)
```

---

## State & Flow Logic

### Global Navigation State
```typescript
interface NavigationState {
  currentScreen: Screen;
  previousScreen: Screen;
  navigationHistory: Screen[];
  
  // Context for flow
  selectedCategory: Category | null;
  selectedItem: Item | null;
  selectedOutfit: Outfit | null;
  
  // UI state
  isMenuOpen: boolean;
  isLoading: boolean;
  error: Error | null;
}
```

### Back Navigation Rules
```
- Always allow back to previous screen
- Exception: Welcome screen has no back
- Max history: 10 screens (prevents memory bloat)
- Home button always available
```

### Navigation Transitions
```
- Forward: Slide left with fade in (300ms)
- Back: Slide right with fade out (300ms)
- Modal: Fade in, scale up (200ms)
- Overlay: Slide up from bottom (300ms)
```

---

## Mobile Optimization Notes

For touch/gesture input on mirror:
- Gesture areas at least 56px × 56px
- Swipe distance: minimum 80px to register
- Double-tap: 300ms timeout
- Long press: 500ms for menu

---

## Accessibility Navigation

### Keyboard Support (for kiosk mode)
```
- Tab: Navigate between elements
- Enter: Select
- Esc: Back/Close
- Home: Go to home
- Arrow Keys: Navigate lists
```

### Screen Reader Announcements
```
- Page title on route change
- Loading states announced
- Error messages read aloud
- Gesture instructions provided
```

### Focus Management
```
- Focus moves to main content after navigation
- Trap focus within modal dialogs
- Restore focus on modal close
- Announce dynamic content changes
```

---

## UX Best Practices

1. **Clear Signposting**: User always knows where they are
2. **Consistent Navigation**: Same patterns across screens
3. **Short Flows**: No more than 5 clicks to goal
4. **Visible Back Button**: Always allow returning
5. **Progress Indication**: Show steps in multi-step flows
6. **Smart Defaults**: Pre-select common choices
7. **Empty States**: Friendly messages when no data
8. **Loading States**: Clear feedback while waiting
9. **Error Recovery**: Easy way to fix mistakes
10. **Touch-Friendly**: All targets 56px+

