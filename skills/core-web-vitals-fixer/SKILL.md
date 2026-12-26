---
name: core-web-vitals-fixer
description: "Diagnoses LCP, CLS, and INP failures from field data and fixes the top cause first. Use when PageSpeed scores hurt rankings or conversion."
---

# Core Web Vitals Fixer

Move the failing metric into the good range with the smallest change that field data can prove.

## Inputs to gather first
- PageSpeed or CrUX report for the URL
- Page source and asset list
- Hosting and CDN setup

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Read field data first and identify which metric fails for real users, on which device class
2. For LCP, trace the largest element and remove render-blocking CSS, fonts, or late images
3. For CLS, reserve space for images, ads, and embeds; check web-font swap shifts
4. For INP, profile long tasks on tap and split or defer the heaviest handlers
5. Apply one fix at a time and re-measure in the lab before shipping
6. Set a performance budget and a CI check so the metric cannot silently regress

## Output format
Metric diagnosis, ordered fixes with expected gains, and a regression budget.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Trust field data over a single lab run
- Never lazy-load the LCP image
- Do not chase a perfect score by removing content users need
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Our product page has LCP 4.2s and CLS 0.31 on mobile; what do we fix first?
