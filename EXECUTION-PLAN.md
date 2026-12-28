# Current execution contract

The toolkit prepares a writing prompt and local checks for reviewing the returned draft. It makes no model calls and provides no private-detector verdict.

## Reader workflow

1. Start with text whose ideas and responsibility are yours.
2. Inventory facts and wording that must remain exact.
3. Choose a manual redraft, Rewrite Room or the local CLI. For stronger source separation, use one checked brief in a fresh writing context.
4. Have your chosen person or non-Anthropic model write the draft.
5. Bring the draft back for local exact-value and surface checks.
6. Read the result for meaning, qualifications and voice. Stop or change writer after repeated factual failures.

[Start in English](start-here/en/README.md) or [in Italian](start-here/it/README.md). [Compare the methods](METHODS.md) before adding setup.

## Maintainer verification

Run `npm run check` for tests, Rewrite Room contracts, prose and local links. Verify a normal user journey and an intentional failure in both languages. A placeholder must survive preparation and restoration exactly, including single-digit values and literal marker syntax in the source.

Check current Anthropic coverage and detector access against the official support table. A listed model does not certify every passage, and a public surrogate does not reproduce the private detector. Pin external implementations and record the environment when reporting research results.

## Coordinated release

Repository, English and Italian guide, Rewrite Room and the related newsletter article must communicate the same current facts and limits. Prepare exact replacements and obtain the maintainer's approval before publication. Test the served files after release and keep a scoped rollback for each changed surface.

## Recurring review

A war room every three weeks reopens primary sources, compares usable solutions against the simplest route and tests candidates before recommending them. It prepares a coordinated correction only for a material difference. Research results and development receipts do not substitute for a current reader-facing explanation.
