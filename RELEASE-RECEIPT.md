# Verification before publication

This page defines the checks for publishing the current toolkit. It does not declare that an unpublished candidate is released or that any text is free of a private watermark.

## Required evidence

- Run `npm run check` for the Node suite, Rewrite Room privacy contract, prose and local links.
- Exercise a normal draft, a missing protected value and a placeholder collision in both languages.
- Verify the original source and candidate files are not overwritten.
- Have an independent reviewer compare claims with current primary sources and read the English and Italian text separately.
- Check the served Rewrite Room code, both website guides and the related newsletter article after the coordinated publication.

## Approval and recovery

Public changes require the maintainer's explicit approval. Keep the candidate revision and a scoped rollback for each surface. A repository commit, website publish and newsletter edit each need direct readback; HTTP success alone does not prove the intended content is served.

## Maintenance

The recurring war room runs every three weeks. It compares current facts, usable methods and their costs with the simpler alternatives. A private-preview API is not general access, and an open SynthID experiment cannot certify Claude's private detector.

See [the current execution contract](EXECUTION-PLAN.md), [capabilities](STATUS.md) and [limits](LIMITS.md).
