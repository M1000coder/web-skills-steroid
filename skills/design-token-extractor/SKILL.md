---
name: design-token-extractor
description: "Extracts colors, spacing, and type scales from existing CSS into named design tokens. Use when a site grew organically and needs a system."
---

# Design Token Extractor

Replace scattered magic values with a small, named token set that matches what the site already uses.

## Inputs to gather first
- Stylesheets or component library source
- Brand colors and fonts if defined
- Target format: CSS variables, Tailwind, or JSON

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Scan all stylesheets and count every distinct color, spacing, radius, and font-size value
2. Cluster near-identical values and propose merging them into one token each
3. Name tokens by role (surface, text-muted, space-md), never by raw value
4. Map each old value to its token and generate the replacement diff
5. Emit tokens in the target format with light and dark variants separated
6. List one-off values kept intentionally, with the reason recorded

## Output format
Token file in the target format, value-to-token mapping, and merge rationale.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never rename by value like blue-3 when a role name exists
- Flag contrast failures created by merging similar colors
- Keep the token count small; every token must be used at least twice
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> We have 47 shades of gray across our CSS; extract a sane token set and map the replacements.
