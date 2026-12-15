# Design system

## Direction

**Signal Observatory** is an experience-led systems portfolio. It was selected after exploring three materially different directions:

- **Signal Observatory** — a precise systems constellation, layered signals, and quiet technical instrumentation.
- **Field Notes** — a warm, paper-led engineering journal with an editorial reading rhythm.
- **Secure Runtime** — an isometric policy and control surface with denser operational detail.

The selected direction makes the interactive system model a memorable opening while keeping professional evidence and project narratives easy to scan. It deliberately avoids dashboard-like metric cards and fabricated capability scores.

## Visual language

- **Graphite** provides a focused, low-glare canvas; the theme control also offers a high-contrast light surface.
- **Mint** marks active systems, actions, and primary emphasis. Amber and blue distinguish the other interactive model layers.
- Manrope is used for expressive display and body typography; DM Mono is reserved for measurements, labels, and stack details.
- Fine rules, orbital forms, and restrained glow are used only where they communicate structure or model relationships.
- Project architecture is shown as a sequence; skills are grouped by domain and carry no unverified proficiency rating.

## Interaction

- The Three.js scene loads separately and lets visitors select Security, Runtime, or AI systems layers.
- Visitors can pause the continuous model motion; system reduced-motion preferences disable it automatically.
- The competency constellation uses native buttons to reveal one domain at a time.
- Theme and mobile navigation controls expose their state to assistive technology.
- GSAP animates only the opening entrance. Reduced-motion preferences disable that transition and continuous scene motion.
- If WebGL fails, a static diagram replaces the canvas; the scene is not the sole source of meaning.

## Responsive and accessible behavior

- The hero composes as a side-by-side statement and model on wide screens, then stacks in reading order on narrow screens.
- Navigation becomes a keyboard-operable disclosure on mobile and closes on Escape or link selection.
- Text and focus indicators remain visible in both themes; system motion preferences are respected.
- Issuer credentials and project sources remain linked as ordinary, named anchors.

## Runtime constraints

The system model uses generated geometry only, caps device pixel ratio, and is dynamically imported. The competency and résumé content remain normal HTML for search, assistive technology, printing, and browsers without WebGL.
