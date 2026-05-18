---
name: AI Smart Fashion Mirror - Frontend
description: Professional frontend architecture and development setup
---

# Frontend Development Setup & Standards

This guide establishes coding standards, architecture decisions, and development workflow for the AI Smart Fashion Mirror frontend.

---

## Project Setup

### Installation
```bash
npm install
npm run dev
```

### Configuration
- **Environment**: Copy `.env.example` to `.env`
- **TypeScript**: Strict mode enabled
- **Linting**: ESLint + Prettier configured

---

## Architecture Guidelines

### Component Organization
- **Mirror Components**: Large display optimization
- **Virtual Try-On**: Garment rendering & UI
- **Recommendations**: AI suggestion system
- **Body Analysis**: Measurement capture
- **Common**: Reusable UI primitives
- **Layouts**: Template components

### State Management
- **Tool**: Zustand (lightweight, performant)
- **Organization**: Feature-based modules
- **No Redux**: Keep it simple

### Styling Approach
- **Tailwind CSS**: Utility-first framework
- **Custom CSS**: Module-scoped or global
- **Color System**: Define in tailwind.config.js

---

## Development Standards

### TypeScript
- Strict mode mandatory
- Interface for all component props
- Export props interface
- No `any` types

### React Best Practices
- Functional components only
- Custom hooks for logic
- Memoization for expensive renders
- Error boundaries for sections

### Naming Conventions
- Components: `PascalCase.tsx`
- Hooks: `useFeatureName.ts`
- Types: `feature.types.ts`
- Constants: `CONSTANT_NAME`
- Files: Lowercase with hyphens for multi-word

### File Structure
```
Feature/
├── ComponentName.tsx
├── ComponentName.types.ts
├── useComponentLogic.ts
├── componentName.module.css (if needed)
└── __tests__/
    └── ComponentName.test.tsx
```

---

## Performance Requirements

### Target Specifications
- **Display**: 1920×2160 to 3840×4320 resolution
- **FPS**: 60 FPS animations
- **Load Time**: < 2 seconds
- **Interaction**: < 200ms response time

### Optimization Checklist
- [ ] Code splitting enabled
- [ ] Images optimized
- [ ] Bundle size monitored
- [ ] Render performance verified
- [ ] Memory leaks checked

---

## Design System

### Colors
- **Primary**: #0EA5E9
- **Neutral**: Gray scale 50-900
- **Semantic**: Success, Error, Warning, Info
- See `tailwind.config.js` for full palette

### Typography
- **Display**: Montserrat (headlines)
- **Body**: Inter (content)
- **Scale**: See `docs/ui-guidelines.md`

### Spacing
- **Grid**: 8px base unit
- **Scales**: xs(4), sm(8), md(16), lg(24), xl(32), 2xl(48), 3xl(64), 4xl(80)

### Components
- **Touch Targets**: 56px minimum
- **Border Radius**: 8px-32px per component
- **Shadows**: Elevation system with 4 levels

---

## Testing Strategy

### Unit Tests
- Component logic
- Hook behavior
- Utility functions
- Coverage target: 80%+

### Integration Tests
- Component interactions
- State flow
- API integration

### E2E Tests (Phase 2)
- User workflows
- Critical paths
- Analytics tracking

### Accessibility Tests
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Color contrast verification

---

## Common Patterns

### Custom Hook Pattern
```typescript
export const useFeature = () => {
  const [state, setState] = useState();
  
  const action = useCallback(() => {
    // logic
  }, []);
  
  return { state, action };
};
```

### Component with Props Interface
```typescript
export interface ComponentProps {
  required: string;
  optional?: boolean;
}

export const Component: React.FC<ComponentProps> = ({
  required,
  optional = false
}) => {
  return <div>{required}</div>;
};
```

### Zustand Store Pattern
```typescript
create<StoreState>((set, get) => ({
  state: null,
  setState: (value) => set({ state: value }),
  getState: () => get().state,
}));
```

---

## Debugging & Troubleshooting

### Enable Debug Mode
```bash
VITE_ENABLE_DEBUG=true npm run dev
```

### Common Issues
- Camera permissions: Check browser settings
- TypeScript errors: Run `npm run type-check`
- Build fails: Clear `node_modules` and reinstall
- Port 5173 in use: Use `npm run dev -- --port 5174`

---

## Code Review Checklist

Before committing:
- [ ] Code follows naming conventions
- [ ] TypeScript strict mode passes
- [ ] ESLint passes
- [ ] Components have prop interfaces
- [ ] No console errors/warnings
- [ ] Responsive on all mirror sizes
- [ ] Accessibility requirements met
- [ ] Tests updated

---

## Documentation

Refer to:
- `docs/architecture.md` - System design
- `docs/component-structure.md` - Component guide
- `docs/ui-guidelines.md` - Design standards
- `docs/animation-guidelines.md` - Motion standards
- `docs/navigation-flow.md` - User flows

---

## Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables for Production
```env
VITE_API_BASE_URL=https://production-api.com
VITE_ENV=production
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG=false
```

### Hosting Options
- Vercel (serverless)
- Netlify (JAMstack)
- AWS S3 + CloudFront
- Docker + Kubernetes (mall deployment)

---

## Team Collaboration

### Before Starting
1. Create feature branch: `feature/feature-name`
2. Reference task/issue ID
3. Follow commit message convention: `[FEATURE] Description`

### During Development
1. Keep TypeScript strict
2. Add JSDoc comments for complex logic
3. Test on actual mirror displays if possible
4. Request review before merging

### Pull Request Checklist
- [ ] Description clearly states changes
- [ ] Related issue/task referenced
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] Responsive design verified
- [ ] Performance impact assessed

---

## Additional Resources

- React Docs: https://react.dev
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- Tailwind CSS: https://tailwindcss.com/docs
- Zustand: https://github.com/pmndrs/zustand
- Framer Motion: https://www.framer.com/motion/

