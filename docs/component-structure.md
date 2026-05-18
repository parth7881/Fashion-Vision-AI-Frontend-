# Component Structure & Responsibilities

**Version**: 1.0  
**Last Updated**: May 2026

---

## Component Hierarchy

```
src/components/
├── mirror/                          # Mirror-specific components
│   ├── CameraFeed.tsx              # Live camera input display
│   ├── MirrorView.tsx              # Main mirror viewport
│   ├── GestureOverlay.tsx          # Gesture recognition UI
│   └── MirrorFrame.tsx             # Mirror decorative frame
│
├── virtual-tryon/                  # Virtual try-on system
│   ├── VirtualTryOnContainer.tsx   # Container with logic
│   ├── GarmentRenderer.tsx         # 3D/2D garment rendering
│   ├── SizeSelector.tsx            # Size selection UI
│   ├── ColorPicker.tsx             # Color variation selection
│   ├── FitIndicator.tsx            # Fit quality indicator
│   └── PreviewControls.tsx         # Try-on controls
│
├── recommendation/                 # AI recommendation system
│   ├── RecommendationPanel.tsx     # Side panel with suggestions
│   ├── OutfitCarousel.tsx          # Scrollable outfit suggestions
│   ├── ItemCard.tsx                # Individual item card
│   ├── RecommendationReason.tsx    # Why it's recommended
│   └── SaveOutfit.tsx              # Save/favorite functionality
│
├── body-analysis/                  # Body measurement & analysis
│   ├── BodyAnalysisView.tsx        # Main body analysis screen
│   ├── MeasurementDisplay.tsx      # Show measurements
│   ├── BodyTypeIndicator.tsx       # Body type visualization
│   ├── CalibrationGuide.tsx        # Calibration instructions
│   └── SizeChart.tsx               # Size recommendations
│
├── common/                         # Reusable components
│   ├── Button.tsx                  # Primary button component
│   ├── IconButton.tsx              # Icon-only button
│   ├── Card.tsx                    # Card wrapper
│   ├── Modal.tsx                   # Modal dialog
│   ├── Loader.tsx                  # Loading indicator
│   ├── Toast.tsx                   # Toast notifications
│   ├── Slider.tsx                  # Range slider
│   ├── Tabs.tsx                    # Tab navigation
│   ├── Badge.tsx                   # Badge label
│   ├── Icon.tsx                    # Icon component
│   ├── Progress.tsx                # Progress bar
│   └── Divider.tsx                 # Visual separator
│
└── layouts/                        # Layout templates
    ├── MirrorLayout.tsx            # Main mirror layout
    ├── MainLayout.tsx              # Standard layout
    ├── FullScreenLayout.tsx        # Full-screen layout
    ├── SidebarLayout.tsx           # With side panel
    └── ModalLayout.tsx             # Modal wrapper
```

---

## Component Specifications

### Mirror Components

#### `CameraFeed.tsx`
**Purpose**: Display real-time camera input
**Props**:
- `isActive: boolean` - Whether camera is running
- `onError: (error: Error) => void` - Error callback
- `videoConstraints: MediaStreamConstraints` - Camera settings

**Responsibilities**:
- Initialize camera stream
- Handle permissions
- Display video feed
- Error handling

#### `MirrorView.tsx`
**Purpose**: Main mirror display component
**Props**:
- `children: ReactNode` - Content overlay
- `aspectRatio: 'vertical' | 'horizontal'` - Display ratio
- `brightness: number` - Screen brightness (0-100)

**Responsibilities**:
- Manage mirror viewport
- Handle screen orientation
- Adaptive scaling
- Performance optimization

#### `GestureOverlay.tsx`
**Purpose**: Overlay for gesture recognition UI
**Props**:
- `onGesture: (gesture: Gesture) => void` - Gesture callback
- `isActive: boolean` - Enable/disable recognition

**Responsibilities**:
- Render gesture guides
- Visualize recognized gestures
- Feedback animations

---

### Virtual Try-On Components

#### `VirtualTryOnContainer.tsx`
**Purpose**: Logic container for virtual try-on
**Responsibilities**:
- Fetch garment data
- Manage try-on state
- Handle garment changes
- API integration

#### `GarmentRenderer.tsx`
**Purpose**: Render garment on user body
**Props**:
- `garment: Garment` - Garment to render
- `bodyModel: BodyModel` - User body data
- `size: Size` - Selected size
- `color: string` - Selected color

**Responsibilities**:
- 2D/3D garment visualization
- Real-time rendering
- Fit simulation
- Performance optimization

#### `SizeSelector.tsx`
**Purpose**: Size selection interface
**Props**:
- `availableSizes: Size[]` - Available sizes
- `selectedSize: Size | null` - Currently selected
- `onSelect: (size: Size) => void` - Selection callback

**Responsibilities**:
- Display size options
- Show fit indicators
- Size guide access

#### `ColorPicker.tsx`
**Purpose**: Select garment color variation
**Props**:
- `availableColors: Color[]` - Available colors
- `selectedColor: Color | null` - Currently selected
- `onSelect: (color: Color) => void` - Selection callback

**Responsibilities**:
- Show color swatches
- Live preview updates
- Color information

---

### Recommendation Components

#### `RecommendationPanel.tsx`
**Purpose**: Side panel showing recommendations
**Props**:
- `recommendations: Recommendation[]` - Items to recommend
- `onSelect: (item: Item) => void` - Item selection
- `maxItems: number` - Number of items to show

**Responsibilities**:
- Display recommendations
- Manage scrolling
- Handle interactions

#### `OutfitCarousel.tsx`
**Purpose**: Horizontal carousel of outfit suggestions
**Props**:
- `outfits: Outfit[]` - Outfit suggestions
- `onSelect: (outfit: Outfit) => void` - Selection callback
- `autoPlay: boolean` - Auto-advance carousel

**Responsibilities**:
- Carousel navigation
- Smooth transitions
- Gesture/swipe support

#### `ItemCard.tsx`
**Purpose**: Individual item recommendation card
**Props**:
- `item: Item` - Item to display
- `reason: string` - Why recommended
- `onClick: () => void` - Click handler

**Responsibilities**:
- Render item image
- Show reason
- Interactive feedback

---

### Body Analysis Components

#### `BodyAnalysisView.tsx`
**Purpose**: Full body analysis screen
**Props**:
- `onCalibrationComplete: () => void` - Calibration done callback

**Responsibilities**:
- Orchestrate calibration
- Display measurements
- Show body type analysis

#### `MeasurementDisplay.tsx`
**Purpose**: Show body measurements
**Props**:
- `measurements: Measurements` - Body measurements
- `unit: 'cm' | 'inches'` - Display unit

**Responsibilities**:
- Format measurements
- Show comparison to standards
- Visual representation

#### `BodyTypeIndicator.tsx`
**Purpose**: Visualize body type
**Props**:
- `bodyType: BodyType` - Body type classification
- `measurements: Measurements` - Body measurements

**Responsibilities**:
- Render body shape
- Show proportions
- Display classifications

---

### Common Components

#### `Button.tsx`
**Purpose**: Primary button component
**Props**:
- `variant: 'primary' | 'secondary' | 'tertiary'` - Style variant
- `size: 'sm' | 'md' | 'lg'` - Button size
- `disabled: boolean` - Disabled state
- `loading: boolean` - Loading state
- `onClick: () => void` - Click handler
- `children: ReactNode` - Button content

**Variants**:
- Primary: Bold, prominent action
- Secondary: Alternative action
- Tertiary: Light, minimal action

#### `Modal.tsx`
**Purpose**: Dialog/modal component
**Props**:
- `isOpen: boolean` - Show/hide modal
- `title: string` - Modal title
- `onClose: () => void` - Close callback
- `children: ReactNode` - Modal content

**Responsibilities**:
- Backdrop overlay
- Smooth animations
- Keyboard escape handling

#### `Toast.tsx`
**Purpose**: Notification toast
**Props**:
- `message: string` - Toast message
- `type: 'success' | 'error' | 'info' | 'warning'` - Toast type
- `duration: number` - Display duration (ms)
- `onClose: () => void` - Close callback

**Features**:
- Auto-dismiss
- Stackable
- Animated entrance/exit

---

### Layout Components

#### `MirrorLayout.tsx`
**Purpose**: Main layout for mirror view
**Structure**:
```
┌──────────────────────────────────────┐
│  Header (Time, Status)               │
├──────────────────────────────────────┤
│                                      │
│  Camera Feed (Center)  │ Recommendation Panel
│                        │ (Right Sidebar)
│  (1500px x 1980px)    │ (320px wide)
│                        │
├──────────────────────────────────────┤
│  Footer (Help, Home)                 │
└──────────────────────────────────────┘
```

**Props**:
- `children: ReactNode` - Main content
- `showSidebar: boolean` - Show recommendation panel
- `showHeader: boolean` - Show header

**Responsibilities**:
- Overall layout structure
- Responsive adjustments
- Safe area handling

---

## Component Naming Conventions

- **Container Components**: `*Container.tsx` (with logic)
- **Presentational Components**: `*Presentation.tsx` or just component name
- **Higher-Order Components**: `with*.tsx`
- **Hooks**: `use*.ts`
- **Context**: `*Context.tsx`
- **Types**: `*.types.ts`

---

## Component Props Best Practices

1. **Export Props Interface**
```typescript
export interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ /* ... */ }) => { /* */ };
```

2. **Group Related Props**
```typescript
interface ModalProps {
  // Visibility
  isOpen: boolean;
  onClose: () => void;
  
  // Content
  title: string;
  children: ReactNode;
  
  // Styling
  size: 'sm' | 'md' | 'lg';
  className?: string;
}
```

3. **Use Discriminated Unions for Complex States**
```typescript
type ButtonState = 
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'error'; error: string }
  | { state: 'success' };
```

---

## Component Testing Strategy

Each component should have:
- Unit tests for props variations
- Integration tests for interactions
- Snapshot tests for visual regression
- Accessibility tests for A11y

Test file location: `__tests__/ComponentName.test.tsx`

