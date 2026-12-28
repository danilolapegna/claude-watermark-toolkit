# How the watermark probably works

If you only want to rebuild a text, you do not need this page. Open [Rewrite Room](https://danilolapegna.github.io/claude-watermark-toolkit/) or use the [method guide](../METHODS.md).

This is the research layer. It explains public mechanics, experimental attack ideas and the evidence needed before a method can be useful outside a laboratory.

## What Anthropic has confirmed

Anthropic says Claude uses a variant of SynthID Text. The signal is statistical and does not rely on hidden characters. Anthropic also says small edits are unlikely to remove it, a complete rewrite replacing every word does, and a translation made by Claude carries a watermark of its own. [Source: Anthropic](https://www.anthropic.com/news/claude-text-watermark).

Anthropic now publishes a current model-by-model coverage table and offers its detection API in private preview to eligible organizations. That does not make the detector public: this toolkit has no access, and Anthropic has not disclosed the secret key, threshold, context window, full sampling configuration, error rates or detailed deployed setup. The support table does publish one sampling caveat: text from six marked models may not reliably carry the watermark with non-default temperature, top_p or top_k. The dated snapshot preserves those models and platform notes; this is not a verified bypass. Anything more specific about Claude's implementation is still an inference.

The dated model snapshot used by this repository lives in [`claude-coverage.json`](claude-coverage.json). Anthropic also warns that marking can be sparse in factual text, code and light proofreading, and that short text may not contain enough evidence for detection.

## The public SynthID mechanism, in plain language

A language model writes one token at a time. A token may be a word, part of a word or punctuation. At each position, several next tokens can be plausible.

The public SynthID Text paper describes a keyed sampling process. Recent tokens and a secret key produce pseudo-random scores for the next candidates. Sampling gives a small advantage to candidates with favorable keyed scores while preserving useful language. A detector with the same key recomputes scores for the finished text and accumulates evidence across many positions. [Source: Nature](https://www.nature.com/articles/s41586-024-08025-4).

Three consequences matter to a normal reader:

1. There is no single hidden payload to delete.
2. Changing punctuation or a few synonyms leaves most of the original sequence and context intact.
3. Rebuilding from facts and meaning creates a much more independent sequence than editing the old sentences in place.

Fixed facts, code, proper names and quotations also give the sampler less freedom. That is why the toolkit protects exact values before it measures wording change.

## What SIRA and smoothing attacks were trying to do

You do not need to run either method. They informed the research, not the public workflow.

SIRA studies high self-information tokens. In ordinary language, these are choices that a separate language model considered relatively surprising in that context. Its authors report strong removal across seven studied watermark schemes. [Source: SIRA](https://arxiv.org/abs/2505.05190).

Watermark Smoothing Attacks studies a related idea: use a reference model to find lower-confidence positions, then resample selected areas instead of paraphrasing everything. [Source: EMNLP Findings 2025](https://aclanthology.org/2025.findings-emnlp.264/).

A targeting tool would need evidence that its scores identify the relevant watermark positions. Two limits prevent a local word score from providing that evidence here:

- A local model's probability distribution is not Claude's keyed detector.
- Rare or surprising words are often names, evidence or technical terms that matter most.

Protected-value filtering cannot supply the missing detector. There is no `targets` command or token-surprisal route in the public workflow.

## What B4 and TSAPA were trying to do

B4 frames black-box watermark scrubbing as constrained optimization. TSAPA uses a population of candidates and keeps visible trade-offs across objectives such as detector reduction and semantic quality. [Sources: B4](https://aclanthology.org/2025.naacl-long.460/), [TSAPA](https://aclanthology.org/2026.findings-acl.459/).

The useful lesson is not “run a genetic algorithm because it sounds advanced”. It is to reject factual failures first and keep quality objectives separate instead of hiding them inside one score.

An adaptive candidate search needs feedback that can actually guide its next draft. Source-overlap measurements alone do not provide that guidance to a source-separated writer, and mechanical scores do not approve semantic fidelity. There are no automatic generation paths in this toolkit. The `compare` command shows evidence for drafts obtained elsewhere and leaves the choice to a person.

## Why rewrite chains are not a public route

Chainwash reports stronger signal erosion from repeated independent rewriting on diffusion language-model watermarks. That model family is narrower than Claude. Every additional pass also creates another opportunity to lose a fact or flatten a qualification. [Source: Chainwash](https://arxiv.org/abs/2605.05503).

If several drafts are useful, they should start independently from the same checked brief, never from one another. That gives alternatives without playing semantic telephone. The toolkit does not present chainwashing as a separate reader method.

## The quality trap

An attack can reduce a detector score by damaging the text. A quality-aware study of random-walk attacks found a much lower success rate after human review than automated metrics alone suggested. [Source: ACL 2025](https://aclanthology.org/2025.acl-long.1436/).

MarkSec reaches the same practical warning from a broader capability-aware evaluation: general rewriting remains a strong baseline once attack capability and output quality are compared fairly. A large raw score change is not enough if the result is worse writing or the attacker had more information than a normal user. [Source: MarkSec](https://arxiv.org/abs/2609.16681).

These are the criteria for a practical route:

1. Protect exact facts first.
2. Separate source reading from drafting when stronger wording separation matters.
3. Show overlap, structure, length and readability as different observations.
4. Never turn those observations into an automatic winner or a fake private-detector verdict.
5. Require a person to review claims, qualifications and voice.

Research earns its place here by improving the decisions made for the reader. It does not earn a numbered method merely by sounding sophisticated.
