---
name: animation-performance-tuner
description: "Makes janky CSS or JS animations smooth by moving work to transform and opacity. Use when scrolling or transitions stutter on mid-range phones."
---

# Animation Performance Tuner

Hit a steady 60fps by eliminating layout and paint work from the animation path.

## Inputs to gather first
- Animation code or component
- Device class where jank appears
- Performance recording if available

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Record the animation and identify frames over 16ms and what fills them
2. Replace animated width, height, top, and left with transform equivalents
3. Check for large box-shadows, filters, and backdrop blur repainting every frame
4. Reduce layer count and use will-change sparingly, only during the animation
5. Respect prefers-reduced-motion with a calmer alternative
6. Re-record and compare frame times before and after

## Output format
Before-and-after frame analysis, rewritten animation code, and reduced-motion variant.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never animate layout properties when transform can express the same motion
- Do not leave will-change on permanently
- Always provide a reduced-motion path
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Our hero parallax stutters on Android phones; make it smooth without killing the effect.
