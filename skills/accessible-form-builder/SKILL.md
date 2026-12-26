---
name: accessible-form-builder
description: "Builds or repairs a form to WCAG standards: labels, errors, focus, and keyboard flow. Use for signup, checkout, or any form users abandon."
---

# Accessible Form Builder

Deliver a form every user can complete with keyboard, screen reader, or touch, with errors they can fix.

## Inputs to gather first
- Form fields with validation rules
- Current markup or component code
- Target WCAG level and brand constraints

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Give every input a visible label linked by for/id; placeholders never replace labels
2. Group related fields with fieldset and legend, and mark required fields in text, not color alone
3. Wire error messages with aria-describedby and move focus to an error summary on submit
4. Set correct autocomplete tokens and input types so browsers and keyboards help
5. Ensure focus is always visible and tab order follows the visual order
6. Test the full flow keyboard-only and with a screen reader before calling it done

## Output format
Accessible form markup or component, error-handling pattern, and a keyboard test script.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never signal errors by color alone
- Do not disable the submit button as the only validation feedback
- Keep touch targets at least 44px and text contrast at AA minimum
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Rebuild our signup form so screen-reader users hear exactly which field failed and why.
