---
name: checkout-ux-friction-audit
description: "Walks a checkout flow step by step to find abandonment causes and fix them in order. Use when carts convert below benchmark."
---

# Checkout UX Friction Audit

Remove the top friction points between cart and payment confirmation, ranked by revenue impact.

## Inputs to gather first
- Checkout URL or flow recording
- Funnel analytics per step
- Payment methods currently offered

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Walk the flow as a first-time guest on a mid-range phone and time each step
2. List every required field and challenge each one: needed now, later, or never
3. Check where total cost, shipping, and taxes first appear; late surprises kill conversion
4. Test error recovery: wrong card, expired code, and address typos
5. Verify wallet payments and autofill work, and that the pay button states the amount
6. Rank fixes by funnel drop-off at that step multiplied by fix effort

## Output format
Step-by-step friction list, field-reduction plan, and fixes ranked by impact.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never force account creation before payment
- Show the full price including shipping as early as it is known
- Do not add dark patterns like pre-ticked add-ons to lift revenue
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Only 38% of carts finish checkout; walk our flow and tell me what to fix first.
