# Releasing / Versioning

## Rules

1. `package.json` `version` is the **single source of truth**. The server reads
   it at startup and exposes it through `/api/health`; the UI displays that
   value. Do not hardcode another version string in `server.mjs` or `public/`.
2. **Every push to `main` must bump the version.** No version bump, no push.
3. Use [Semantic Versioning](https://semver.org/):
   - `MAJOR` — incompatible API/gameplay or full rewrite;
   - `MINOR` — new gameplay, narrative, UI or bilingual feature;
   - `PATCH` — bug fix, copy fix, docs or build change.
4. Update all three places together:
   - `package.json` → `version`
   - `README.md` → `**Version:** vX.Y.Z`
   - `CHANGELOG.md` → newest `## [X.Y.Z] - YYYY-MM-DD`
5. Run `npm test`. It includes a version-consistency test and checks that the
   running server reports the package version.
6. Commit with `vX.Y.Z: ...`, create an annotated tag, and push the branch and
   tags together:

```bash
npm test
git add -A
git commit -m "vX.Y.Z: short description"
git tag -a "vX.Y.Z" -m "vX.Y.Z"
git push origin main --follow-tags
```

7. Never reuse or move a published tag. If a release is wrong, ship a new
   PATCH version.

## What is versioned

The version identifies the application snapshot, not the content license or
the third-party assets. See `NOTICE` for the licensing scope.

## Historical note

The first public commit was tagged `v1.0.0`. The licence split and the counsel
reaction fix were pushed before the release policy existed; they are folded
into `v1.1.0`, the first release produced under this policy.
