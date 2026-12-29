# GlassKit

One thin, framework-independent dependency boundary for the **actual** Moerat Liquid Glass upstream kit. The package re-exports the upstream JavaScript and React APIs without custom components, renderer, optics, CSS fallback, or changes to the upstream defaults. An explicit, opt-in shared product-control sizing context uses only upstream documented custom properties. The upstream renderer handles genuine WebGL2 when supported and its own fallback elsewhere.

**Version 0.2.2 candidate**: [exact upstream commit ba3c57d7](https://github.com/unzoid/liquid-glass/tree/ba3c57d7cc22e361617f862bff1e3144247c3696). The public npm `@moerat/liquid-glass@0.1.0` is an older distribution with a different API. We pin the built artifact of the reviewed commit instead; see [provenance](THIRD_PARTY.md). No package is published to npm. Use the exact reviewed GlassKit Git commit in each consumer's lockfile, not a floating branch. The upstream tarball is a local, integrity-locked dependency bundled during packaging so installing the pinned Git package never silently resolves the older npm release.

The earlier GlassKit v0.1 baked implementation is preserved at exact Git commit `3ae2c983bd1f5bdecbb50e98c6902aef8c427ade`. This is a breaking replacement: retire its former factories and CSS only in a separately reviewed consumer migration.

## React 19 and later

```tsx
import {GlassScene, GlassButton, GlassSurface} from '@tygann/glasskit/react';

export function App() {
  return <GlassScene appearance="auto">
    <main>Your actual page or scoped backdrop</main>
    <GlassSurface radius="capsule" floating>
      <GlassButton onClick={() => {/* perform your application's action */}}>Save</GlassButton>
    </GlassSurface>
  </GlassScene>;
}
```

React and React DOM are optional peers for the package; the React entry needs both at 19+. No additional CSS import is required: upstream injects its own CSS. The vanilla entry does not import React.

## Optional contextual control sizing

The default is the original upstream component, with its own geometry. Opt into a role-specific context only on that control, never on the document root. No selector, renderer, fallback, tint or gap override is supplied by GlassKit.

```jsx
import {glassControlThemes} from '@tygann/glasskit/theme';
import {GlassToolbar, GlassToolbarButton, GlassButton} from '@tygann/glasskit/react';

<GlassToolbar style={glassControlThemes.touchToolbar} aria-label="Touch tools">
  <GlassToolbarButton aria-label="Previous">‹</GlassToolbarButton>
</GlassToolbar>
<GlassButton style={glassControlThemes.touchButton}>Save</GlassButton>
```

| Context | Scoped variables | Intended role |
|---|---|---|
| No theme | None | Stock default; e.g. 28px button, 22px toolbar item, 28px segmented option |
| `touchToolbar` | `--lg-toolbar-item-size: 44px` | Touch toolbar, as in upstream Music phone actions; stock 3px inset |
| `touchButton` | `--lg-button-height: 44px` | Touch-oriented standalone action using the documented sizing variable; stock 10px side padding |
| `touchSegmented` | `--lg-segment-height: 44px` | Touch segmented options, as in upstream phone search scopes; stock 2px inset |
| `compactButton` | `--lg-button-height: 32px; --lg-button-padding: 14px` | Upstream compact-button documentation example; not a default for touch-only actions |

These values are derived from the pinned upstream [Music phone example](https://github.com/unzoid/liquid-glass/blob/ba3c57d7cc22e361617f862bff1e3144247c3696/apps/site/src/examples/music/phone.css), [phone search scopes](https://github.com/unzoid/liquid-glass/blob/ba3c57d7cc22e361617f862bff1e3144247c3696/apps/site/src/examples/examples.css), and [button docs](https://github.com/unzoid/liquid-glass/blob/ba3c57d7cc22e361617f862bff1e3144247c3696/apps/site/src/demos/docs.ts). Actual hit-target geometry and adjacent spacing must be checked in the consuming layout. The optional existing `glassToolbarGlyphSize` (23 CSS px) is artwork sizing from the Music example, not a blanket glyph size.

Plain DOM: `applyGlassControlTheme(toolbarElement, 'touchToolbar')` (also accepts the corresponding frozen theme object). For a different context, apply to its own control host; these are opt-ins, not theme-switching or reset functions. The legacy `glassControlTheme` and one-argument `applyGlassControlTheme(root)` remain unchanged solely for backward compatibility with v0.2.1 and are deprecated; do not use in new code. The earlier immutable releases remain available.

## Native DOM / existing static or non-React site

```js
import {createGlassScene} from '@tygann/glasskit';

const root = document.querySelector('main');
const button = root.querySelector('button');
const scene = createGlassScene({root, appearance:'auto', telemetry:false});
const surface = scene.addSurface(button,{radius:'capsule',material:'regular'});

// On view teardown:
surface.remove();
scene.destroy();
```

The native DOM API adds genuine glass to the existing element; consumer owns its native semantics, events and state. It is not a vanilla port of every React widget. For complex stock React widgets, use a small React 19 island or host component with a scoped `GlassScene` wrapping the intended local backdrop and controls. No site-wide conversion to React is required. On static pages, pre-bundle the island or vanilla entry into the site's existing same-origin asset pipeline. Do not load a floating external CDN. Preserve each site's auth/CSP/route/cache rules, and have explicit real deployment approval. Upstream uses an inlined blob worker, injected stylesheet, and local SVG/bitmap capture; strict CSP needs precise fixture proof and separate policy review, not blanket relaxing or disabled protections. Never include unrelated/private account or screenshot content in a capture root.

## Supported components

Use the original [upstream API and demos](https://moerat.dev/liquid-glass). Foundations: scene, surface, group, morph, highlight. Controls: button, switch, slider, segmented, page control, color picker. Bars: toolbar and tab bar. Overlays: menu/context menu/submenu, select, popover, dialog, action sheet, callout. Fields: search, composer and notice. The upstream package does not offer a dedicated standalone Card, generalized Input, Toast manager or hover-reveal component; use its existing surface, notice or supported controls as suitable, rather than recreating them inside this package. Ordinary app state, loading/retry, business actions, privacy, confirmation and validation continue to belong to each consumer.

## Verify

```sh
npm ci
npm test
npm run build
npx playwright install --with-deps chromium webkit
npm run test:browser
```

The browser fixture bundles the actual pinned package and exercises the reviewed stock component gallery plus vanilla engine lifecycle with local fictional data, keyboard, mobile/landscape, dark/light and reduced motion. Its local-only diagnostic explicitly distinguishes genuine entered renderer surfaces from the upstream fallback. Chromium and compatible local WPE use their actual host engine; a Linux software WPE fallback is not a claim about physical Safari. Tyler independently verified the pure upstream source preview on desktop Firefox and physical iPhone Safari with its genuine indicator. That physical proof is for the preview, not every consumer or this separately packaged artifact.

See [third-party notice](THIRD_PARTY.md) and [MIT license](licenses/moerat-MIT.txt). First-party copyright Tyler Keegan; public source, not an additional first-party license grant.
