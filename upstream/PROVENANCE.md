# Pinned distribution artifact
Upstream Git repo https://github.com/unzoid/liquid-glass, exact commit ba3c57d7cc22e361617f862bff1e3144247c3696, package subdirectory packages/liquid-glass. MIT notice preserved verbatim. This is a local Git-prerelease build, not a published npm version.

- Artifact: moerat-liquid-glass-0.1.0-ba3c57d7.tgz
- SHA-1 (npm shasum): 13fe317c7164741938cf82a9ebd49cf595339ac3
- SHA-512 SRI: sha512-F0vMaKI8yQDjKTzF43LafOKBrADaShiX7sKmwKOWmwEw2frlAmAWZyBrPZ10Xukk3oG5SYGppQ8FW8v2PWCVEw==
- 301072 bytes, 107 package entries
- All 109 upstream source files verified against exact Git commit, no optical or component source modifications.
- Original library Vite config, GLSL minification and inline worker bundling; load config with Vite 8.4.1 (the only local adapter replaces the build config import of vite-plus with vite because Bun/Node26 were not installed). Emit declarations using the exact upstream TypeScript 7.0.2 and unchanged tsconfig.build.json. React 19.3.1 types/runtime used for compile and demonstration.
- Package metadata only: version suffix 0.1.0-ba3c57d7, strip build-only scripts/devDependencies. Keep both package exports and optional React/ReactDOM peer metadata. Pack with npm pack --ignore-scripts; no public registry publication.

To reproduce: git archive the exact package directory from the pinned upstream commit, install the specified build-tool versions in an isolated checkout, build using the original Vite config with the one build-only import adapter, emit declarations, then package the original dist/README/license with the stated metadata and compare integrity. Do not run upstream workspace prepare hooks or copy runtime component sources into GlassKit.

Public npm @moerat/liquid-glass@0.1.0 SRI sha512-5VzV5LmA+1/Tx1IRSPkoRw7ip8nbbjn8Sg+jqm9Yxst3IATxvWj8+7ZEbUIXh/lShedn+XFl0YvF7N7h8YYFqg==, has no gitHead and does not contain the ActionSheet, Popover, Morph or PageControl types present at this reviewed commit. It is not the same package.
