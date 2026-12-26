---
name: responsive-layout-debugger
description: "Finds why a layout breaks at a specific viewport: overflow, overlap, or squashed columns. Use when a page looks fine on desktop but broken on phones."
---

# Responsive Layout Debugger

Pinpoint the exact rule causing the break and fix it without disturbing other breakpoints.

## Inputs to gather first
- Page URL or component code
- Viewport width where it breaks
- Screenshot of the broken state

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Reproduce at the reported width and bisect widths to find where the break starts
2. Inspect for horizontal overflow and identify the element wider than its container
3. Check fixed widths, min-widths, and unbreakable strings like long URLs
4. Review flex and grid settings: shrink, basis, minmax, and gap interactions
5. Apply the narrowest fix, preferring fluid units and min() or clamp() over new breakpoints
6. Verify at 320px, 768px, and desktop widths before finishing

## Output format
Root-cause rule, minimal CSS fix, and verification widths checked.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never hide overflow with overflow-x hidden as the whole fix
- Do not add a breakpoint when a fluid value solves it
- Check that the fix does not break the adjacent breakpoints
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Our pricing table overflows sideways on 375px phones but is fine on tablet; find the culprit rule.
