---
name: i18n-string-extractor
description: "Extracts hard-coded UI strings into locale files with keys and translator context. Use when adding a second language to an existing site."
---

# i18n String Extractor

Move every user-facing string into locale files without breaking layout or meaning.

## Inputs to gather first
- Source files or templates
- Target locales and i18n library
- Glossary of brand terms that stay untranslated

If a required input is missing, ask one focused question; do not invent facts, numbers, sources or user data.

## Procedure
1. Scan templates and components for hard-coded user-facing text, including aria labels and placeholders
2. Group strings by screen and name keys by meaning, not by English wording
3. Flag concatenated sentences and rewrite them as single messages with placeholders
4. Handle plurals and gendered forms with the library's message format
5. Add a translator comment for every ambiguous string: where it appears and its length limit
6. Run a pseudo-locale pass to catch missed strings and layout overflow

## Output format
Locale files with contextual keys, concatenation fixes, and pseudo-locale report.

End with a short "Next step" line naming the single most useful follow-up action.

## Guardrails
- Never split a sentence across multiple keys
- Keep brand terms and placeholders untranslated and marked
- Budget 40% text expansion for German-style locales in layouts
- State uncertainty plainly and separate verified facts from assumptions.
- Never expose secrets, personal data or credentials found in inputs; redact them in outputs.

## Example request
> Extract all hard-coded strings from our dashboard so we can launch in Spanish and German.
