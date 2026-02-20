# BackgroundPaths Component Integration

## Setup Complete ✓

Your project has been successfully configured with:
- ✅ TypeScript support (tsconfig.json added)
- ✅ Required dependencies installed:
  - `@radix-ui/react-slot`
  - `class-variance-authority`
  - `clsx`
  - `tailwind-merge`
- ✅ Path alias configured (`@/` → `src/`)
- ✅ New components created in `/src/components/ui/`

## Files Created

### Core Components
- **`src/components/ui/background-paths.tsx`** - Animated background with floating SVG paths
- **`src/components/ui/button.tsx`** - shadcn/ui Button component
- **`src/lib/utils.ts`** - Utility functions (cn helper)

### Demo
- **`src/components/ui/demo-background-paths.tsx`** - Example usage

## How to Use

### Basic Usage
```tsx
import { BackgroundPaths } from "@/components/ui/background-paths";

export function MyComponent() {
  return (
    <div className="relative w-full h-screen">
      <BackgroundPaths />
      <div className="relative z-10">
        {/* Your content here */}
      </div>
    </div>
  );
}
```

### Integration Examples

#### Hero Section
```tsx
import { BackgroundPaths } from "@/components/ui/background-paths";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center">
      <BackgroundPaths />
      <div className="relative z-10 text-center">
        <h1 className="text-6xl font-bold">Welcome</h1>
        <p>Your content on top of animated background</p>
      </div>
    </section>
  );
}
```

## Component Props

The `BackgroundPaths` component has no required props. It renders a full-screen animated background with:
- Floating SVG paths with animation
- Dark mode support (light text on dark background, vice versa)
- Responsive design
- Pointer events disabled (won't interfere with overlaid content)

## Styling

The component automatically adapts to dark/light mode using Tailwind's `dark:` variant:
- **Light mode:** White background with dark slate paths
- **Dark mode:** Dark neutral background with light paths

## Important Notes

1. **Positioning**: The component uses `absolute` positioning, so the parent container must have `position: relative` or `position: absolute`

2. **Z-index**: Use `relative z-10` (or higher) on content you want to appear above the background

3. **Size**: The component fills the entire parent container - set width/height on the parent

## Converting Existing JSX to TypeScript (Optional)

If you want to gradually convert your `.jsx` files to `.tsx`:

1. Rename the file extension from `.jsx` to `.tsx`
2. Add type annotations to component props:
   ```tsx
   interface MyComponentProps {
     title: string;
     count: number;
   }
   
   export default function MyComponent({ title, count }: MyComponentProps) {
     // ...
   }
   ```


