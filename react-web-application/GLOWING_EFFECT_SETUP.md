# Glowing Effect Component Integration

## Setup Complete ✓

Your project has been successfully configured with the Glowing Effect component for cards:

**Dependencies Installed:**
- `motion/react` - For smooth animations
- `lucide-react` - For icons

## Files Created

### Core Components
- **`src/components/ui/glowing-effect.tsx`** - The glowing effect component that tracks mouse movement
- **`src/components/ui/glowing-card.tsx`** - Wrapper component for easy card creation with glowing effect
- **`src/components/ui/demo-glowing-effect.tsx`** - Complete demo with a responsive grid layout

## How to Use

### Simple Card with Glowing Effect

```tsx
import { GlowingCard } from "@/components/ui/glowing-card";
import { Sparkles } from "lucide-react";

export function MyCard() {
  return (
    <GlowingCard
      icon={<Sparkles className="h-4 w-4" />}
      title="Amazing Feature"
      description="This card has a beautiful glowing effect when you hover your mouse over it."
    />
  );
}
```

### Using the Demo Grid

```tsx
import { GlowingEffectDemo } from "@/components/ui/demo-glowing-effect";

export function Features() {
  return (
    <section>
      <h2>Our Features</h2>
      <GlowingEffectDemo />
    </section>
  );
}
```

### Custom Grid Layout

```tsx
import { GlowingCard } from "@/components/ui/glowing-card";
import { Box, Settings, Lock } from "lucide-react";

export function FeatureCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <GlowingCard
        icon={<Box className="h-4 w-4" />}
        title="Feature 1"
        description="Description of feature 1"
      />
      <GlowingCard
        icon={<Settings className="h-4 w-4" />}
        title="Feature 2"
        description="Description of feature 2"
      />
      <GlowingCard
        icon={<Lock className="h-4 w-4" />}
        title="Feature 3"
        description="Description of feature 3"
      />
    </div>
  );
}
```

## GlowingEffect Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `blur` | number | 0 | Blur amount in pixels |
| `inactiveZone` | number | 0.7 | Inactive zone radius (0-1) |
| `proximity` | number | 0 | Proximity detection range in pixels |
| `spread` | number | 20 | Glow spread angle in degrees |
| `variant` | "default" \| "white" | "default" | Color variant for the glow |
| `glow` | boolean | false | Enable glow effect |
| `disabled` | boolean | true | Disable mouse tracking |
| `movementDuration` | number | 2 | Animation duration in seconds |
| `borderWidth` | number | 1 | Border width in pixels |
| `className` | string | - | Additional CSS classes |

## GlowingCard Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | React.ReactNode | - | Icon to display (from lucide-react) |
| `title` | string | - | Card title |
| `description` | string | - | Card description |
| `className` | string | - | Additional CSS classes for content |
| `glowProps` | object | {...} | Props to pass to GlowingEffect |
| `children` | React.ReactNode | - | Additional content inside the card |

## Key Features

✨ **Mouse-Tracking Glow Border** - The glow effect follows your mouse movement  
🎨 **Responsive Grid Layout** - Works beautifully on mobile, tablet, and desktop  
🌙 **Dark Mode Support** - Automatically adapts to light/dark themes  
⚡ **Performance Optimized** - Uses requestAnimationFrame and memo for smooth interaction  
🎯 **Customizable** - Easy to adjust colors, spread, proximity, and more  

## Available Icons from lucide-react

```tsx
import {
  Box,
  Lock,
  Search,
  Settings,
  Sparkles,
  // ... and 1000+ more icons
} from "lucide-react";
```

## Example: Integrating into Your App

To add the glowing cards to your Hero section:

```tsx
// src/components/Features.jsx
import { GlowingEffectDemo } from "@/components/ui/demo-glowing-effect";

export default function Features() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Features</h2>
        <GlowingEffectDemo />
      </div>
    </section>
  );
}
```

Then import in your main App component:

```tsx
import Features from "./components/Features";

export default function App() {
  return (
    <main>
      {/* ... other sections ... */}
      <Features />
      {/* ... more sections ... */}
    </main>
  );
}
```

## Customization Examples

### Stronger Glow
```tsx
<GlowingCard
  title="Strong Glow"
  glowProps={{
    spread: 60,
    proximity: 100,
    borderWidth: 4,
  }}
/>
```

### Subtle Glow
```tsx
<GlowingCard
  title="Subtle Glow"
  glowProps={{
    spread: 20,
    proximity: 40,
    borderWidth: 1,
  }}
/>
```

### White Variant
```tsx
<GlowingEffect
  variant="white"
  spread={40}
  borderWidth={2}
  disabled={false}
/>
```

---

Your project is now ready with beautiful glowing card components!
