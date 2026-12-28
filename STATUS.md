# Project status

Last checked: 2026-12-28.

## Current capabilities

- Local protected-value inventory for URLs, email addresses, common English and Italian dates, numbers, currencies, quotations, acronyms and user-supplied values.
- Character-for-character protected-value checks with nested-fragment suppression.
- Primary structured prompt export in English and Italian.
- Advanced source-separated research and drafting prompts.
- Source and candidate overwrite protection.
- Mechanical reports for protected values, four-word phrase survival, longest shared phrase, sentence openings, length and reading-ease drift.
- A mechanical shortlist with no automatic editorial winner.
- Static bilingual Rewrite Room prompt builder and local comparison page that works on GitHub Pages or from a downloaded `docs/index.html`.
- Browser-only prompt preparation and comparison with no model call, account, upload or AI credits.
- Public prose, static asset and local-link gates.
- A dated, machine-readable snapshot of Anthropic's model table, platform and sampling exceptions, and detector-access status.
- A bounded link to Reflip as an experimental third-party browser route, with its measured download, surrogate result and factual-drift limit stated before use.

## Tested boundaries

The automated suite covers:

- English and Italian value formats, Unicode, nested values and large inputs;
- source and candidate overwrite attempts;
- prompt injection boundaries in source and brief fields;
- malformed, incomplete and drifting research briefs;
- browser and Node prompt contracts;
- semantic inversions that pass mechanical checks but must remain `requires-manual-review`;
- structural contracts for the public prompts and agent skill.

The suite proves pipeline behavior and failure handling. It does not prove that an arbitrary model writes good prose.

## Product boundary

The toolkit makes no automatic model calls and runs no targeting or adaptive tournament. Local rarity or confidence scores cannot identify Claude's private watermark positions. Surface metrics cannot approve meaning or choose the author's voice. Several drafts should start independently from one checked brief, rather than from each other.

## Research-only

- Official public SynthID Text as a surrogate watermark implementation.
- Detector ensembles across random keys and configurations.
- Comparisons with watermark schemes that have an official runnable implementation.

Research-only means the setup can test a mechanism or a hypothesis. It does not turn the result into a claim about Claude.

Reflip is a bounded third-party experiment for an on-device first draft. Its open-surrogate measurements do not certify Claude output, and its small models can change facts. It is not a dependency, the default writer or a Claude checker.

## Available only outside this public toolkit

- Anthropic now has a detection API in private preview for eligible organizations. This toolkit has no access to it.
- Anthropic now publishes a current model-by-model table. The repository stores a dated snapshot in [`research/claude-coverage.json`](research/claude-coverage.json), but future releases can change it.

## Not available

- Generally public access to Anthropic's detection API.
- Anthropic's detector key, thresholds, error rates or detailed deployed configuration.
- A guarantee against a private detector.
- Automatic semantic approval.
- A hosted text-processing service. Rewrite Room has no backend and never receives user text.
- Automatic provider calls from the CLI.

Follow [EXECUTION-PLAN.md](EXECUTION-PLAN.md) for the current workflow and release checks.
