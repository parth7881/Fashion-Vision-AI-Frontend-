# Animation Guidelines

**Version**: 1.0  
**Last Updated**: May 2026  
**Tool**: Framer Motion

---

## Animation Philosophy

**"Purposeful Motion"** — Every animation must:
1. Provide feedback for user actions
2. Guide attention to important content
3. Smooth transitions between states
4. Never exceed 3 seconds duration
5. Respect `prefers-reduced-motion`

---

## Timing Functions

### Easing Curves

| Name | Curve | Use Case |
|------|-------|----------|
| **ease-in-out** | cubic-bezier(0.4, 0, 0.2, 1) | Default, balanced motion |
| **ease-out** | cubic-bezier(0, 0, 0.2, 1) | Entrance animations |
| **ease-in** | cubic-bezier(0.4, 0, 1, 1) | Exit animations |
| **bounce** | cubic-bezier(0.34, 1.56, 0.64, 1) | Playful interactions |
| **smooth** | cubic-bezier(0.4, 0.0, 0.2, 1) | UI state changes |

### Duration Standards

```
Micro: 150ms   (state feedback)
Fast: 300ms    (element entrance)
Normal: 500ms  (transitions)
Slow: 800ms    (complex sequences)

Never exceed: 3000ms (3 seconds)
```

---

## Animation Patterns

### 1. Fade In/Out

**Entrance**
```typescript
const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

<motion.div variants={fadeInVariants} initial="hidden" animate="visible">
  Content
</motion.div>
```

**Exit**
```typescript
const fadeOutVariants = {
  visible: { opacity: 1 },
  hidden: {
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' }
  }
};
```

**Duration**: 300-600ms

### 2. Slide & Fade

**Up Entrance** (Welcome screen)
```typescript
const slideUpVariants = {
  hidden: { 
    opacity: 0,
    y: 24
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: 'easeOut'
    }
  }
};
```

**Down Exit** (Dismissal)
```typescript
const slideDownVariants = {
  visible: { opacity: 1, y: 0 },
  hidden: {
    opacity: 0,
    y: 24,
    transition: { duration: 0.3 }
  }
};
```

**Duration**: 300-800ms

### 3. Scale & Fade

**Pop In** (Cards, recommendations)
```typescript
const popInVariants = {
  hidden: { 
    opacity: 0,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { 
      duration: 0.4,
      ease: 'easeOut'
    }
  }
};
```

**Pop Out** (Dismissal)
```typescript
const popOutVariants = {
  visible: { opacity: 1, scale: 1 },
  hidden: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 }
  }
};
```

**Duration**: 200-400ms

### 4. Staggered List

**Cascade Animation** (Recommendation carousel)
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

<motion.div variants={containerVariants} initial="hidden" animate="visible">
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

**Stagger Delay**: 100-150ms between items

### 5. Rotation & Fade

**Loading Spinner**
```typescript
const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: { 
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};
```

### 6. Pulse Animation

**Breathing Effect** (Active elements)
```typescript
const pulseVariants = {
  animate: {
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};
```

**Duration**: 2-3 seconds

### 7. Gesture Feedback

**Press Animation**
```typescript
const pressVariants = {
  tap: { scale: 0.95 },
  hover: { scale: 1.05 },
  initial: { scale: 1 }
};

<motion.button 
  variants={pressVariants}
  whileHover="hover"
  whileTap="tap"
  initial="initial"
>
  Click me
</motion.button>
```

### 8. Gesture Recognition Visual

**Hand Detection** (Mirror interaction)
```typescript
const gestureOverlayVariants = {
  detected: {
    opacity: [0.3, 0.6, 0.3],
    transition: {
      duration: 0.5,
      repeat: Infinity
    }
  },
  idle: {
    opacity: 0
  }
};
```

---

## Screen Transition Patterns

### Slide Transition (Between screens)
```typescript
const pageVariants = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 }
};

const pageTransition = {
  duration: 0.5,
  ease: 'easeInOut'
};
```

### Crossfade Transition (Modal/Overlay)
```typescript
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};

const transition = {
  duration: 0.3,
  ease: 'easeInOut'
};
```

---

## Component-Specific Animations

### Button Animations
```typescript
// Hover feedback
whileHover={{ scale: 1.02, y: -2 }}
transition={{ duration: 0.2 }}

// Click feedback
whileTap={{ scale: 0.98 }}
transition={{ duration: 0.1 }}

// Loading spinner
<motion.div animate={{ rotate: 360 }} />
```

### Card Hover Effects
```typescript
whileHover={{
  boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
  y: -4,
  transition: { duration: 0.3 }
}}
```

### Input Focus
```typescript
// Border color animation
variants={{
  focused: { borderColor: '#0EA5E9' },
  blur: { borderColor: '#E0E0E0' }
}}
transition={{ duration: 0.2 }}
```

### Modal Appearance
```typescript
// Backdrop
animate={{ opacity: 1 }}
initial={{ opacity: 0 }}
transition={{ duration: 0.2 }}

// Content
animate={{ scale: 1, y: 0 }}
initial={{ scale: 0.95, y: 20 }}
transition={{ delay: 0.1, duration: 0.3 }}
```

### Virtual Try-On Changes
```typescript
// Garment swap
animate={{ opacity: 1, scale: 1 }}
initial={{ opacity: 0, scale: 0.98 }}
transition={{ duration: 0.4, ease: 'easeOut' }}
```

---

## Performance Optimization

### Use Transform & Opacity Only
```typescript
// ✅ GOOD - GPU accelerated
animate={{ x: 100, opacity: 0.5 }}

// ❌ BAD - CPU intensive
animate={{ left: 100, top: 50 }}
```

### Layout Animation Best Practices
```typescript
// Use layout prop for reordering
<motion.div layout transition={{ duration: 0.3 }} />

// Don't animate width/height on large elements
// Use scale or opacity instead
```

### Reduce Motion Support
```typescript
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const duration = prefersReducedMotion ? 0 : 0.6;
```

---

## Animation Checklist

- [ ] All animations < 800ms (except loops)
- [ ] Easing function appropriate for motion direction
- [ ] Respects `prefers-reduced-motion`
- [ ] Only animating transform & opacity
- [ ] No animations on initial load unless entrance
- [ ] Loading spinners are truly infinite
- [ ] Gesture feedback < 300ms
- [ ] No staggered animations > 5 items (1.5s+ total)
- [ ] Exit animations < 400ms
- [ ] All animations tested on target hardware

---

## Common Mistakes to Avoid

1. **Too Long**: Animations > 1s feel sluggish
2. **Too Many**: More than 3 simultaneous animations feel chaotic
3. **Wrong Easing**: Linear for entrance, ease-out for exit
4. **No Feedback**: Always animate on user interaction
5. **Animate Everything**: Only animate meaningful transitions
6. **Ignore Motion Preferences**: Always check prefers-reduced-motion
7. **GPU Thrashing**: Animate many elements simultaneously
8. **Stutter**: Test on target devices (mirrors have modest GPUs)

---

## Testing Animations

### Performance Monitoring
```typescript
// Use React DevTools Profiler
// Monitor FPS on target devices
// Check GPU usage during animations
```

### Visual Testing
- Test on actual mirror hardware
- Test at different brightness levels
- Test gesture responsiveness
- Check smooth transitions
- Verify accessibility features

