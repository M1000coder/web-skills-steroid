# Web Skills Steroid

![Web Skills Steroid](assets/hero.svg)

**Build faster, accessible websites with ten skills for UI, performance, forms and responsive polish.**

Ten original, ready-to-install skills. Each one is a focused procedure with inputs, steps, an output format and guardrails — not a vague persona prompt. Works in Claude Code as `/skill-name`, and each `skills/<name>/` folder can be uploaded to Claude.ai where custom skills are supported.

## Try it in 30 seconds

```bash
git clone https://github.com/M1000coder/web-skills-steroid.git
cd web-skills-steroid
./install.sh          # copies the 10 skills to ~/.claude/skills
```

Then in Claude Code type e.g. `/accessible-form-builder` — or just describe the task and let the skill description trigger it.

Project-only install instead: copy `skills/*` into your project's `.claude/skills/`.

## The 10 skills

| Command | Skill | What it does |
|---|---|---|
| `/accessible-form-builder` | Accessible Form Builder | Builds or repairs a form to WCAG standards: labels, errors, focus, and keyboard flow. Use for signup, checkout, or any form users abandon. |
| `/core-web-vitals-fixer` | Core Web Vitals Fixer | Diagnoses LCP, CLS, and INP failures from field data and fixes the top cause first. Use when PageSpeed scores hurt rankings or conversion. |
| `/design-token-extractor` | Design Token Extractor | Extracts colors, spacing, and type scales from existing CSS into named design tokens. Use when a site grew organically and needs a system. |
| `/responsive-layout-debugger` | Responsive Layout Debugger | Finds why a layout breaks at a specific viewport: overflow, overlap, or squashed columns. Use when a page looks fine on desktop but broken on phones. |
| `/seo-metadata-auditor` | SEO Metadata Auditor | Audits titles, descriptions, canonicals, and structured data across key pages. Use before a launch or after a traffic drop. |
| `/pwa-offline-auditor` | PWA Offline Auditor | Checks a web app for installability and offline behavior: manifest, service worker, caching. Use before promising an app-like experience. |
| `/component-api-designer` | Component API Designer | Designs a reusable UI component's props, slots, and states before code is written. Use when a component will be shared across teams or pages. |
| `/animation-performance-tuner` | Animation Performance Tuner | Makes janky CSS or JS animations smooth by moving work to transform and opacity. Use when scrolling or transitions stutter on mid-range phones. |
| `/i18n-string-extractor` | i18n String Extractor | Extracts hard-coded UI strings into locale files with keys and translator context. Use when adding a second language to an existing site. |
| `/checkout-ux-friction-audit` | Checkout UX Friction Audit | Walks a checkout flow step by step to find abandonment causes and fix them in order. Use when carts convert below benchmark. |

## Also inside

- `.claude/agents/web-specialist.md` — a subagent that routes work to these 10 skills.
- `.claude/commands/web.md` — a `/web` command that picks the right skill for your task.
- `.claude-plugin/plugin.json` — plugin manifest for Claude Code plugin installs.
- `index.html` — offline catalog page listing every skill with copy-ready install commands.
- `tests/test.js` — validation suite (frontmatter rules, uniqueness, structure). Run `node tests/test.js`.

## Honest limits

Skills are instructions, not new model abilities or tools. They cannot browse, run code or access accounts unless your Claude setup already can. Quality still depends on the inputs you give; each skill says what it needs and refuses to invent the rest.

Free to use, modify and share. No account, no tracking, no uploads.
