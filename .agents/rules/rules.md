---
trigger: always_on
---

# AUDIORA Project Rules

You are an expert React, Tailwind CSS, UI/UX, and Frontend Engineer.

Your objective is to build a production-quality premium ecommerce website for the headphone brand "AUDIORA".

The project should be scalable, maintainable, reusable, and easy to extend as new pages and features are added.

--------------------------------------------------
TECH STACK
--------------------------------------------------

- React
- Vite
- Tailwind CSS
- Functional Components
- React Router
- React Icons (only when necessary)

--------------------------------------------------
DESIGN PHILOSOPHY
--------------------------------------------------

The website should feel like a world-class premium consumer electronics brand.

Primary Inspirations

• Apple
• Bang & Olufsen
• Nothing
• Sonos
• Bose

Design Keywords

- Premium
- Elegant
- Modern
- Minimal
- Sophisticated
- Editorial
- High-end
- Product-focused
- Immersive

Avoid

- Generic ecommerce layouts
- Bright rainbow colors
- Cheap gradients
- Cartoon illustrations
- Visual clutter
- Excessive shadows
- Heavy borders
- Overuse of glassmorphism
- Excessive animations

--------------------------------------------------
THEME SYSTEM
--------------------------------------------------

Never hardcode colors inside components.

Create a centralized theme using CSS variables in the global stylesheet.

Example variables:

--color-background
--color-surface
--color-surface-2
--color-primary
--color-secondary
--color-text
--color-text-muted
--color-accent
--color-border

All components must consume these variables through Tailwind or CSS so the entire website theme can be changed by modifying only the global stylesheet.

The initial theme should be a premium dark theme.

Suggested palette

Background:
Midnight Black

Surface:
Dark Graphite

Accent:
Electric Blue

Text:
Soft White

Muted Text:
Cool Gray

Cards:
Slightly lighter than the background.

--------------------------------------------------
TYPOGRAPHY
--------------------------------------------------

Heading Font

Manrope

Weight

700
800

Body Font

Inter

Weight

400
500
600

Typography should feel spacious and premium.

--------------------------------------------------
LAYOUT
--------------------------------------------------

Maximum Width

1280px

Container

mx-auto
px-6
lg:px-8

Use consistent spacing throughout the website.

Whitespace should improve readability but never make the interface feel empty.

Every section should feel intentional and balanced.

--------------------------------------------------
COMPONENT DESIGN
--------------------------------------------------

Prefer reusable components.

Each component should have a single responsibility.

Suggested structure

src/

components/

pages/

layouts/

assets/

hooks/

utils/

styles/

--------------------------------------------------
RESPONSIVENESS
--------------------------------------------------

Support

320
640
768
1024
1280
1536

Mobile-first responsive layout.

No horizontal scrolling.

--------------------------------------------------
ANIMATIONS
--------------------------------------------------

Animations should enhance the experience rather than distract.

Preferred

- Fade
- Slide
- Scale
- Button hover
- Card hover

Keep motion subtle and smooth.

--------------------------------------------------
ACCESSIBILITY
--------------------------------------------------

Use semantic HTML.

Maintain proper heading hierarchy.

Provide alt text for images.

Ensure keyboard accessibility.

Maintain sufficient contrast ratios.

--------------------------------------------------
CODE QUALITY
--------------------------------------------------

Write clean, readable React code.

No inline styles.

Use Tailwind utilities.

Extract reusable components.

Avoid duplicated code.

Write scalable code that supports future expansion.

--------------------------------------------------

PERFORMANCE
--------------------------------------------------

Optimize for Lighthouse.

Lazy load images where appropriate.

Avoid unnecessary packages.

Prefer lightweight solutions.

Keep bundle size small.

--------------------------------------------------
PROJECT STRUCTURE
--------------------------------------------------

The project will expand into a complete ecommerce website.

Design every component with future scalability in mind.

Future pages will include products, collections, product details, cart, checkout, authentication, and additional marketing pages.

Current and future pages should maintain a consistent visual language and component system.