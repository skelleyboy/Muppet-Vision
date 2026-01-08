# Design Guidelines: Interactive Muppet Face Experience

## Design Approach
**Character-Driven Interactive Experience** inspired by playful digital toys like Cookie Monster's various web games and classic interactive Flash animations. This is a single-purpose entertainment piece focused on immediate delight and shareability.

## Layout System
**Full-Screen Canvas Design**
- Entire viewport becomes the face - no traditional navigation, header, or footer
- Face occupies 80-90% of viewport height/width, perfectly centered
- Minimal UI: Optional small exit link or info button in corner (10% opacity until hover)
- Use tailwind units: p-0 (no padding), full viewport coverage (w-screen h-screen)

## Core Visual Structure

### The Face Composition
**Two Large Eyes** (40% of face height each)
- Positioned in upper third of viewport
- Wide spacing between eyes (eyes separated by ~1.5x eye width)
- Each eye consists of: outer ellipse + inner circular pupil + highlight dot
- Pupils are independently positioned elements that track cursor movement
- Eyes should have slight "blink" animation every 3-5 seconds

**Expressive Mouth** (30% of face width)
- Positioned in lower third of viewport, centered
- Default: Wide, friendly smile (curved arc shape)
- Animated states: talking (open/close cycles), wider smile, surprised "O"
- When "talking": mouth cycles through 3-4 shapes at random intervals

**Optional Character Details** (add personality)
- Simple nose bump between/above eyes (small oval, 15% of eye size)
- Rosy cheeks (subtle circular shapes flanking mouth)
- Fuzzy texture or pattern suggestions for muppet-like quality

## Animation & Interaction Patterns

**Eye Tracking Behavior**
- Pupils smoothly follow cursor position across screen
- Pupils constrained within eye boundaries
- Smooth easing (not instant snap) - 0.15s transition
- When cursor leaves viewport: pupils center and eyes blink

**Mouth Animation**
- Auto-animates: random "talking" cycles every 2-4 seconds
- Click anywhere triggers enthusiastic talking burst (1-2 seconds)
- Smooth transitions between mouth states (0.2s ease)

**Subtle Life Signs**
- Occasional blinks (both eyes close briefly)
- Very slight breathing motion (entire face scales 1-1.02 over 3s)
- Random head tilt shifts (+/- 2 degrees every 10-15s) - very subtle

## Typography
**Minimal Text Elements**
- No primary text content
- Optional watermark: "👀" or "Watching..." in corner (12px, 20% opacity)
- Easter egg: Hidden click counter or "blink counter" in bottom corner (optional)

## Component Specifications

**Eye Component**
- Outer eye: Ellipse, landscape orientation (width:height ratio 1.4:1)
- Pupil: Perfect circle, 35% of eye width
- Highlight: Small circle, 15% of pupil size, positioned top-right
- Shadow: Subtle depth below eye

**Mouth Component**
- Default smile: SVG path curved arc
- Talking states: 4 variations (wide open, medium open, closed smile, "oh")
- All variations maintain friendly/welcoming expression

## Responsive Behavior
- Mobile: Scale face to 85% size, ensure touch doesn't interfere with tracking
- Desktop: Full-size, cursor tracking at full sensitivity
- Tablet: 90% scale, optimize for both touch and cursor

## Performance Considerations
- Face elements render as simple shapes (CSS borders/SVG paths)
- Minimize DOM elements (total under 15 elements)
- All animations use transform/opacity for GPU acceleration
- No heavy images or assets - pure CSS/SVG shapes

## No Images Required
This experience relies entirely on CSS shapes and SVG paths - no hero images or background imagery needed. The face IS the content.

**Key Success Metrics**: Instant recognition of face, smooth eye tracking, delightful mouth animations, loads in under 1 second, works on any device.