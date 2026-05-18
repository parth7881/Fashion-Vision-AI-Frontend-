# AI Smart Fashion Mirror - Frontend

A luxury, high-performance AI-powered virtual try-on system designed for large format smart mirrors in retail environments.

**Status**: Architecture & Planning Phase  
**Version**: 1.0.0  
**License**: Proprietary

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
ai-smart-fashion-mirror/
├── src/
│   ├── components/              # React components
│   │   ├── mirror/             # Mirror display components
│   │   ├── virtual-tryon/      # Try-on system
│   │   ├── recommendation/     # AI recommendations
│   │   ├── body-analysis/      # Body measurement
│   │   ├── common/             # Reusable components
│   │   └── layouts/            # Layout templates
│   ├── pages/                   # Page-level components
│   ├── hooks/                   # Custom React hooks
│   ├── services/                # API & external services
│   ├── store/                   # Zustand state management
│   ├── types/                   # TypeScript type definitions
│   ├── constants/               # Application constants
│   ├── utils/                   # Helper utilities
│   ├── assets/                  # Images, icons, animations
│   ├── styles/                  # Global styles
│   ├── App.tsx                  # Root component
│   └── main.tsx                 # Application entry
├── public/                       # Static assets
├── docs/                         # Documentation
│   ├── project-memory.md        # Project vision & goals
│   ├── architecture.md          # System architecture
│   ├── component-structure.md   # Component guide
│   ├── ui-guidelines.md         # Design guidelines
│   ├── animation-guidelines.md  # Motion guidelines
│   ├── navigation-flow.md       # User flows
│   └── responsive-strategy.md   # Display optimization
├── .github/                      # GitHub templates
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config
├── tailwind.config.js          # Tailwind CSS config
└── README.md                    # This file
```

---

## Technology Stack

### Core
- **React 18**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool
- **React Router v6**: Navigation

### State Management
- **Zustand**: Lightweight state management

### Styling
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animation library

### Development
- **ESLint**: Code linting
- **TypeScript strict mode**: Type checking

---

## Key Features

### 1. Virtual Try-On System
- Real-time garment preview on user body
- Size and color selection
- Fit confidence indicators
- Multiple perspective views

### 2. Body Analysis
- Real-time body measurement (3-5 seconds)
- Body type classification
- Size recommendations
- Personalized fit profile

### 3. AI Recommendations
- Outfit suggestions based on preferences
- Trending items
- Complementary item suggestions
- Style-based recommendations

### 4. Luxury UI/UX
- Apple-level simplicity
- Gesture-based navigation
- Premium animations
- Accessibility-first design

### 5. Large Display Optimization
- Responsive design for 55"-85" mirrors
- Touch target optimization (56px+)
- Gesture control support
- Multi-resolution support

---

## Component Architecture

### Mirror Components
- **CameraFeed**: Live video input
- **MirrorView**: Display viewport
- **GestureOverlay**: Gesture recognition UI

### Virtual Try-On
- **VirtualTryOnContainer**: Logic container
- **GarmentRenderer**: Garment visualization
- **SizeSelector**: Size selection UI
- **ColorPicker**: Color variation selection

### Recommendation System
- **RecommendationPanel**: Side panel UI
- **OutfitCarousel**: Horizontal outfit carousel
- **ItemCard**: Product recommendation card

### Common Components
- **Button**: Reusable button component
- **Modal**: Dialog/modal component
- **Toast**: Notification system
- **Loader**: Loading indicators

---

## Navigation Flow

```
Welcome Screen
├── Virtual Try-On Flow
│   ├── Category Selection
│   ├── Item Browse
│   ├── Size Selection
│   ├── Color Selection
│   └── Recommendations
├── Body Analysis Flow
│   ├── Calibration
│   ├── Measurement
│   └── Results
└── AI Recommendations
    ├── Suggested Outfits
    └── Checkout
```

See [docs/navigation-flow.md](docs/navigation-flow.md) for detailed flows.

---

## State Management

Using Zustand for centralized state:

```typescript
// Core modules:
- mirrorStore      // Main mirror state
- cameraStore      // Camera management
- userStore        // User profile & preferences
- outfitStore      // Virtual try-on state
- recommendationStore // AI recommendations
- analyticsStore   // User interaction tracking
```

---

## Development Guidelines

### TypeScript
- Strict mode enabled
- Full type coverage required
- No `any` types unless documented

### Component Structure
```typescript
// Export props interface
export interface ComponentProps {
  required: string;
  optional?: boolean;
}

// Named export
export const Component: React.FC<ComponentProps> = ({ /* ... */ }) => {
  return <div>/* ... */</div>;
};
```

### Naming Conventions
- Components: `PascalCase.tsx`
- Hooks: `useFeatureName.ts`
- Types: `featureName.types.ts`
- Constants: `CONSTANT_NAME`

---

## Styling

### Tailwind CSS
- Utility-first approach
- Custom colors in `tailwind.config.js`
- Responsive breakpoints optimized for mirrors

### Custom CSS
- `src/index.css` - Global styles
- CSS modules for component-specific styles
- CSS variables for theming

### Color System
- Primary: `#0EA5E9`
- Neutral grays: 50-900
- Semantic: success, error, warning, info
- Gold accent: `#FFCC80`

---

## Animation Guidelines

Using Framer Motion:

```typescript
// Keep animations under 800ms
// Use easing functions for natural feel
// Respect prefers-reduced-motion

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
};
```

See [docs/animation-guidelines.md](docs/animation-guidelines.md) for details.

---

## API Integration

### Endpoints
All API calls through `services/api.ts`:

```typescript
// Example
const items = await apiService.getItems(categoryId);
const recommendations = await apiService.getRecommendations(userId);
```

### Error Handling
Centralized error handling with retry logic.

---

## Performance Optimization

### Bundle Size
- Route-based code splitting
- Dynamic imports
- Tree-shaking enabled

### Runtime Performance
- Memoization for expensive renders
- Virtual scrolling for lists
- Image optimization
- Lazy loading

### Display Performance
- 60 FPS animations
- GPU-accelerated transforms
- Efficient rendering on large displays

---

## Testing (Phase 2)

- Unit tests: Vitest
- Integration tests: React Testing Library
- E2E tests: Cypress (future)
- Visual regression: Chromatic

---

## Accessibility

### WCAG 2.1 AA Compliant
- Keyboard navigation
- Screen reader support
- Color contrast (4.5:1 minimum)
- Touch target sizing (56px+)

### Motion
- Respects `prefers-reduced-motion`
- No auto-playing video/animation
- Animations under 3 seconds

---

## Deployment

### Production Build
```bash
npm run build
# Output: dist/
```

### Environment Variables
```env
VITE_API_BASE_URL=https://api.example.com
VITE_ENV=production
VITE_MIRROR_RESOLUTION=1920x2160
VITE_ENABLE_ANALYTICS=true
```

### Hosting
- Static hosting (Vercel, Netlify, S3 + CloudFront)
- or Docker + Kubernetes for mall deployment

---

## Documentation

- [Project Memory](docs/project-memory.md) - Vision & goals
- [Architecture](docs/architecture.md) - System design
- [Components](docs/component-structure.md) - Component guide
- [UI Guidelines](docs/ui-guidelines.md) - Design standards
- [Animations](docs/animation-guidelines.md) - Motion standards
- [Navigation](docs/navigation-flow.md) - User flows
- [Responsive](docs/responsive-strategy.md) - Display optimization

---

## Team

**Role**: Frontend Development  
**Technologies**: React, TypeScript, Tailwind CSS, Framer Motion

---

## License

Proprietary - All rights reserved

---

## Support

For issues, feature requests, or questions:
1. Check documentation in `/docs`
2. Review existing code patterns
3. Create issue with detailed context

---

## Changelog

### v1.0.0 (May 2026)
- Initial architecture and planning
- Frontend folder structure
- Design system documentation
- Component architecture
- Navigation flows
- Responsive strategy for large mirrors

