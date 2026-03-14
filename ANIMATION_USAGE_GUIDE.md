# 🎬 Animation Usage Guide

Quick reference for using the new animation components in your project.

## 🚀 Quick Start

### 1. Smooth Scroll (Page Level)

Add to any page component:

```tsx
'use client'

import { useEffect } from 'react'
import { initSmoothScroll, initParallaxEffects } from '@/lib/smooth-scroll'

export default function Page() {
  useEffect(() => {
    const lenis = initSmoothScroll()
    initParallaxEffects()
    
    return () => lenis.destroy()
  }, [])
  
  return <div>Your content</div>
}
```

### 2. Magnetic Cursor (Buttons)

Wrap any button or interactive element:

```tsx
import { MagneticCursor } from '@/components/ui/magnetic-cursor'

<MagneticCursor strength={0.2}>
  <Button>Click Me</Button>
</MagneticCursor>
```

**Strength Guide:**
- `0.1` - Subtle (large containers)
- `0.2` - Medium (primary buttons)
- `0.3` - Strong (small buttons)

### 3. Animated Heading (Text)

Replace regular headings:

```tsx
import { AnimatedHeading } from '@/components/ui/animated-heading'

<AnimatedHeading 
  as="h1" 
  className="text-4xl font-bold"
>
  Your Amazing Title Here
</AnimatedHeading>
```

### 4. 3D Tilt Card (Cards)

Wrap card content:

```tsx
import { Enhanced3DTiltCard } from '@/components/ui/enhanced-3d-tilt-card'

<Enhanced3DTiltCard maxTilt={10} glareEffect={true}>
  <div className="p-6">
    <h3>Card Title</h3>
    <p>Card content</p>
  </div>
</Enhanced3DTiltCard>
```

### 5. Enhanced DFS Tree (Visualizations)

Use in place of regular DFS tree:

```tsx
import { EnhancedDFSTreeAnimation } from '@/components/enhanced-dfs-tree-animation'

<div className="w-full h-96">
  <EnhancedDFSTreeAnimation />
</div>
```

---

## 🎨 Styling Tips

### Parallax Elements

Add these classes to enable parallax:

```tsx
// Hero section
<section className="hero-section">
  <div className="hero-blob-1">...</div>
  <div className="hero-blob-2">...</div>
</section>

// Feature cards
<div className="feature-card-parallax">
  <FeatureCard {...props} />
</div>

// Algorithm cards
<div className="algorithm-card-parallax">
  <AlgorithmCard {...props} />
</div>
```

### 3D Perspective

For proper 3D effects, ensure parent has perspective:

```css
.parent {
  perspective: 1000px;
  transform-style: preserve-3d;
}
```

---

## ⚡ Performance Tips

### 1. Limit Magnetic Cursors
Don't wrap every element - use sparingly on key CTAs:
```tsx
✅ Good: 2-3 magnetic buttons per page
❌ Bad: 20+ magnetic elements
```

### 2. Optimize Parallax
Limit parallax to hero and key sections:
```tsx
✅ Good: Hero + 2 sections
❌ Bad: Every element on page
```

### 3. Reduce 3D Tilt on Mobile
```tsx
const isMobile = window.innerWidth < 768

<Enhanced3DTiltCard 
  maxTilt={isMobile ? 5 : 10}
  glareEffect={!isMobile}
>
```

### 4. Lazy Load Animations
Use viewport detection:
```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, margin: "-50px" }}
>
```

---

## 🎯 Common Patterns

### Hero Section Pattern
```tsx
<section className="hero-section">
  <div className="hero-blob-1" />
  <div className="hero-blob-2" />
  
  <AnimatedHeading>Your Title</AnimatedHeading>
  
  <MagneticCursor>
    <Button>CTA</Button>
  </MagneticCursor>
  
  <MagneticCursor strength={0.1}>
    <div className="visualization">
      <EnhancedDFSTreeAnimation />
    </div>
  </MagneticCursor>
</section>
```

### Card Grid Pattern
```tsx
<div className="grid grid-cols-3 gap-6">
  {items.map((item, idx) => (
    <div key={idx} className="feature-card-parallax">
      <Enhanced3DTiltCard>
        <CardContent {...item} />
      </Enhanced3DTiltCard>
    </div>
  ))}
</div>
```

### CTA Section Pattern
```tsx
<section>
  <h2>Ready to Start?</h2>
  <p>Join thousands of learners</p>
  
  <MagneticCursor strength={0.25}>
    <Button size="lg">Get Started</Button>
  </MagneticCursor>
</section>
```

---

## 🔧 Customization

### Change Animation Speed

**Smooth Scroll:**
```typescript
const lenis = new Lenis({
  duration: 1.5, // Slower (default: 1.2)
})
```

**Animated Heading:**
```tsx
<AnimatedHeading staggerDelay={0.12}> // Slower
```

**3D Tilt:**
```tsx
// In enhanced-3d-tilt-card.tsx
transition={{ type: 'spring', stiffness: 200, damping: 15 }}
```

### Change Colors

**DFS Tree:**
```typescript
// In enhanced-dfs-tree-animation.tsx
const activeColor = "#3b82f6"  // Blue
const visitedColor = "#10b981" // Green
const pathColor = "#f59e0b"    // Amber
```

### Adjust Parallax Intensity

```typescript
// In lib/smooth-scroll.ts
gsap.to('.hero-blob-1', {
  y: 300, // More movement (default: 200)
  scrollTrigger: { scrub: 2 } // Slower (default: 1.5)
})
```

---

## 🐛 Debug Mode

Add this to see animation boundaries:

```css
/* Add to globals.css for debugging */
.hero-blob-1,
.hero-blob-2,
.feature-card-parallax,
.algorithm-card-parallax {
  outline: 2px dashed red;
}
```

---

## 📱 Mobile Considerations

```tsx
'use client'

import { useEffect, useState } from 'react'

export function ResponsiveAnimation() {
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])
  
  return (
    <Enhanced3DTiltCard 
      maxTilt={isMobile ? 5 : 10}
      glareEffect={!isMobile}
    >
      {/* Content */}
    </Enhanced3DTiltCard>
  )
}
```

---

## ✅ Checklist for New Pages

- [ ] Initialize smooth scroll in page component
- [ ] Add parallax classes to key sections
- [ ] Wrap primary CTAs with MagneticCursor
- [ ] Use AnimatedHeading for main title
- [ ] Apply Enhanced3DTiltCard to cards
- [ ] Test on mobile devices
- [ ] Check performance with DevTools
- [ ] Verify animations trigger in viewport

---

## 🎓 Examples

See `app/page.tsx` for complete implementation examples of all 5 animation features working together.

---

## 💡 Pro Tips

1. **Layer animations** - Combine multiple effects for depth
2. **Timing matters** - Stagger animations for flow
3. **Less is more** - Don't animate everything
4. **Test on devices** - Animations feel different on mobile
5. **Use easing** - Natural motion feels better

---

Happy animating! 🎉
