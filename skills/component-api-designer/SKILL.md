---
name: component-api-designer
description: "Designs a reusable UI component's props, slots, and states before code is written. Use when a component will be shared across teams or pages."
---

# Component API Designer

Define an API that covers real use cases without prop explosion or leaky internals.

## Inputs to gather first
- Use cases and design mockups
- Existing component library conventions
- Framework and styling approach

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. List every use case and mark which variations are real versus hypothetical
2. Choose composition with slots or children over boolean prop combinations
3. Name props by user intent, and give each a sensible default
4. Define all states explicitly: loading, empty, error, disabled, and focus-visible
5. Write usage examples for the three most common cases before implementation
6. Document what the component deliberately does not do

## Output format
Prop and slot specification, state matrix, and usage examples ready to implement.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never add a prop for a hypothetical use case
- Avoid boolean props that can contradict each other
- Keep styling escape hatches narrow and documented
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Design the API for a data-table component three teams will share; no prop soup.
