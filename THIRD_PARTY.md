# Third-party source and license

GlassKit delegates all optical behavior and controls to **@moerat/liquid-glass**. See the [exact upstream source commit](https://github.com/unzoid/liquid-glass/tree/ba3c57d7cc22e361617f862bff1e3144247c3696) and the [upstream MIT notice](licenses/moerat-MIT.txt). The version used for this evaluation is a locally built distribution artifact of that exact commit (`0.1.0-ba3c57d7`), not the older, different public npm `0.1.0`. No component source is forked or edited. The artifact contains compiled upstream package exports, generated declarations, README and license. Upstream MIT terms apply to it. GlassKit's first-party entry points, docs and fixture are copyright Tyler Keegan; public repository access does not grant a new license.

The artifact is integrity-pinned by the npm lock and checked in the import test. Source verification compared all 109 upstream source files against the commit. Build used the pinned upstream library build config (only changed build-tool import from `vite-plus` to compatible Vite 8.4.1), original GLSL handling and worker bundling, and exact TypeScript 7.0.2 for declarations. Package artifact metadata uses a uniquely identifiable Git-prerelease suffix and strips build-only scripts/dependencies; optional React peer requirements remain unchanged. The MIT license and upstream component runtime are unchanged. No npm publication occurred.

## Optional search typography font

The [pinned Moerat catalog](https://github.com/unzoid/liquid-glass/blob/ba3c57d7cc22e361617f862bff1e3144247c3696/bun.lock) imports @fontsource-variable/inter version 5.3.2 (tarball SHA-512 SRI `sha512-uCZvVMkXSHx/ZIfx4ahVFFH1iyI+Lm2utPI5X12NXXfoAjWBm50tC6N9clm5vBrAl0Fm0sa5Vrnr1qYGcEs67A==`). GlassKit redistributes only its byte-identical index.css and seven normal variable-weight WOFF2 subsets, with the [SIL Open Font License 1.1 notice](licenses/inter-OFL.txt). Source: [Fontsource Inter 5.3.2](https://registry.npmjs.org/@fontsource-variable/inter/-/inter-5.3.2.tgz). Assets are loaded from the consuming site's own origin only when it opts into the CSS; unsupported characters use the upstream system fallback. No network font service or additional package runtime is included.

Verified SHA-256 of exact redistributed files:

- `85daf1376862aed7ef45155866b3f6fa42c17a9f4ab6d9d7c68c2f66e5c3b8e3` — `src/fonts/index.css`
- `3b0a5fca3d17942cde889069889dedbbbd075e9b599968c82a95f4d944e9b345` — `licenses/inter-OFL.txt`
- `3dbdfc81234bd786067d769931f1d0906c68d28680f642b5a3f2de7b46abb0fe` — `src/fonts/files/inter-cyrillic-ext-wght-normal.woff2`
- `1edcfd00add24ab7d3d5615c581ebcfcb05f18490679092d25ed39551dba086c` — `src/fonts/files/inter-cyrillic-wght-normal.woff2`
- `9f4d457df581f97116a801ebbb317f42fd18c15362ac63622dcd783d757de798` — `src/fonts/files/inter-greek-ext-wght-normal.woff2`
- `3200c2fa36ae1ea9bf3090889e9c3fb97cab4422df551400eb46c2dca3c93ae3` — `src/fonts/files/inter-greek-wght-normal.woff2`
- `8bfb02595f5ea5b0869793008207c2b3cd9f8bebb4760c53f761c23c5d80b110` — `src/fonts/files/inter-latin-ext-wght-normal.woff2`
- `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90` — `src/fonts/files/inter-latin-wght-normal.woff2`
- `b3d4ae8f6a279afbc6693def1554dfdd725aa35e3fef0ded09e227c644a858be` — `src/fonts/files/inter-vietnamese-wght-normal.woff2`

The inline settings picker chevron path is the exact small up/down artwork from the pinned upstream [SelectTrigger implementation](https://github.com/unzoid/liquid-glass/blob/ba3c57d7cc22e361617f862bff1e3144247c3696/packages/liquid-glass/src/react/select.tsx); the same upstream MIT notice applies. All picker glass comes from the unmodified native Menu and its radio rows.
