# Lit migration template

Copy these files into an eXist-db component repo when migrating from Polymer 2 to Lit 3.

For **library-only** packages (like repo-elements), omit `gulpfile.mjs`, `expath-pkg.xml` sync, and XAR-related semantic-release steps.

For **eXist apps**, also copy from a completed app migration:

- `gulpfile.mjs`
- `scripts/sync-pkg-version.mjs`
- Extend `.releaserc.json` with `@semantic-release/exec` prepareCmd: `npm run build:production && npm run xar`
