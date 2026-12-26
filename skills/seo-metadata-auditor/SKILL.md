---
name: seo-metadata-auditor
description: "Audits titles, descriptions, canonicals, and structured data across key pages. Use before a launch or after a traffic drop."
---

# SEO Metadata Auditor

Fix the metadata issues that cost clicks and indexing, page by page, with rewrites included.

## Inputs to gather first
- List of key URLs or sitemap
- Target keywords per page
- Search Console data if available

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Fetch each page and extract title, description, canonical, robots, and Open Graph tags
2. Flag duplicates, missing tags, truncated titles, and canonicals pointing elsewhere
3. Validate structured data against the schema type the page claims to be
4. Rewrite weak titles and descriptions around the target keyword and user intent
5. Check internal linking so key pages are reachable within three clicks
6. Rank fixes by traffic at stake, not by how easy they are

## Output format
Per-page audit table, rewritten metadata, and fixes ranked by impact.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never keyword-stuff titles or promise what the page does not deliver
- Do not change URLs as a metadata fix without a redirect plan
- Mark pages intentionally noindexed instead of flagging them as errors
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Audit our 12 landing pages: which titles and descriptions are costing us clicks?
