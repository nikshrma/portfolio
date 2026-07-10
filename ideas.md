# Portfolio Design — Nikhil Sharma

## Chosen Approach: Quiet Modernism

### Design Movement
Swiss International Typographic Style — applied to engineering communication. Think Neue Haas Grotesk meeting a technical journal. Clean, structured, and deeply intentional.

### Core Principles
1. **Typography does the heavy lifting** — size, weight, and tracking create hierarchy without decoration.
2. **Asymmetric tension** — layouts break the center axis deliberately; columns shift, text bleeds, sections breathe differently.
3. **Restraint as craft** — every visual element must justify its existence; nothing decorative.
4. **Engineering honesty** — diagrams and visualizations over marketing language.

### Color Philosophy
- **Light mode:** Near-white background `#FAFAF8`, near-black text `#111110`, blue accent `#1D4ED8` used sparingly.
- **Dark mode:** Deep charcoal `#0E0E0D`, warm off-white text `#E8E6E1`, same blue accent.
- Blue appears only as a signal color — active states, key technical terms, primary actions.

### Layout Paradigm
- **Offset column grid** — content shifted, never centered neutrally.
- **Section rhythm variation** — each section uses a different compositional approach.
- **Large vertical spacing** — sections breathe with 120–160px gaps.

### Signature Elements
1. **Large display numerals** — section numbers at near-zero opacity as spatial anchors.
2. **Left-margin annotation style** — small labels/categories positioned in the left gutter.
3. **Inline engineering diagrams** — SVG-based architecture visualizations.

### Typography System
- **Display / Headings:** `Instrument Serif`
- **Body / UI:** `Inter`
- **Monospace / Code:** `JetBrains Mono`
- Scale: Hero 72–96px → Section 40–56px → Sub 24–32px → Body 16–18px → Label 10–12px

### Brand Essence
A backend engineer's personal record — for those who care about how systems actually work.
**Adjectives:** Precise. Curious. Unhurried.

### Brand Voice
- ✓ "Building systems from the socket up."
- ✓ "Concurrency is not a feature. It is a discipline."
- ✗ "Who I Am" → use "The Engineer" or "Background"
- ✗ "Let's talk" → use "Get in touch" or "Reach out"

## Style Decisions
- Section numbers: `clamp(120px, 15vw, 200px)` at `opacity: 0.04` light / `opacity: 0.06` dark.
- Diagrams: SVG stroke style, JetBrains Mono labels, blue for database/queue nodes only.
- No border-radius on structural containers; 2px only on interactive elements.
- Horizontal rules: `1px solid` at `opacity: 0.12` light, `opacity: 0.15` dark.
- Navigation: minimal top bar, bracket mark left, mono links right.
- Every major section MUST use a visibly asymmetric editorial composition.
- The bracket SVG is the primary brand mark; text lockup is secondary.
- Section language must sound like an engineering journal: specific systems language preferred.
- Blue is a signal: active nav, key technical terms, primary contact action only.
- Typographic hierarchy must be pushed harder: clearer scale jumps, more confident heading moments.
- Diagrams are signature motifs: precise line drawings with selective blue signal marks.
