---
name: pwa-offline-auditor
description: "Checks a web app for installability and offline behavior: manifest, service worker, caching. Use before promising an app-like experience."
---

# PWA Offline Auditor

Verify the app installs, loads offline, and updates without stranding users on stale code.

## Inputs to gather first
- App URL or build output
- Web app manifest and service worker source
- List of routes that must work offline

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Validate manifest fields: name, icons at 192 and 512, display mode, start URL
2. Trace the service worker: what is precached, what is runtime-cached, and the strategy per route
3. Simulate offline reload on each must-work route and note what breaks
4. Check the update flow so new versions activate without a hard refresh trap
5. Audit cache size and eviction so storage quotas are not exceeded on cheap phones
6. Write the offline fallback page copy for routes that cannot work offline

## Output format
Installability verdict, per-route offline results, and cache strategy fixes.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never cache authenticated API responses in a shared cache
- Do not precache the entire app when a shell plus runtime caching suffices
- Always ship a visible update prompt instead of silent stale versions
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Can users install our recipe app and open saved recipes on a plane? Audit it.
