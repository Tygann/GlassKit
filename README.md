# GlassKit

Framework-independent web Liquid Glass components for Tyler Keegan's websites and applications. The kit owns the native host geometry, accessibility semantics, optical effect, padding, state and menu interaction. Consumers provide their domain labels, icons and callbacks.

## Component inventory

| Component | Availability |
|---|---|
| Primary button | System blue; optional Ocean semantic tint, icon and label |
| Neutral, icon-only, download | Shared 44/4/36 sizing, native button, optical material |
| Button states | Disabled, loading, pressed, focus and active |
| Action menu | Grouped actions and disabled rows |
| Picker | Grouped radio choices and explicit selected checkmarks |
| Header | Neutral layout host; dedicated header optical family not included yet |

Synthetic gallery, rendered from the actual package fixture (no app or user images):

| Light | Dark |
|---|---|
| ![Light controls](docs/previews/light-components.png) | ![Dark controls](docs/previews/dark-components.png) |
| ![Light picker](docs/previews/light-picker.png) | ![Dark picker](docs/previews/dark-picker.png) |
| ![Light menu](docs/previews/light-menu.png) | ![Dark menu](docs/previews/dark-menu.png) |

Run `npm run previews` to regenerate these screenshots from local Chromium. The screenshot script never accesses external websites or app data.

## Use from a pinned release

Use the exact reviewed Git commit (or immutable, checksum-verified release artifact) in each consumer's dependency lock, never a floating latest tag or a third-party CDN. Build-time copy the package's `src/` tree and `licenses/` to the consumer's same-origin static asset route; retain relative paths, so the module and stylesheet resolve the bundled checked WebP images. Serving must preserve the consumer's normal CSP/auth/cache rules. The package has no runtime dependencies.

```js
import {createButton, createMenu, createHeader, setupMaterials} from './glasskit/index.mjs';

const material = setupMaterials(document.documentElement);
await material.setTheme('light'); // actual product theme is supplied by the consumer
const save = createButton({role:'primary', label:'Save', onPress:saveChanges});
const settings = createButton({role:'icon', accessibleLabel:'Settings', icon:settingsSvg, onPress:openSettings});
const view = createMenu({
  label:'View: Website · iPhone · Dark',
  triggerLabel:'Website · iPhone · Dark',
  groups:[
    {id:'destination', label:'Destination', radio:true, selected:'website', items:[{id:'website',label:'Website'},{id:'store',label:'App Store'}]}
  ],
  onSelect:(group,id)=>{ // consumer validates and updates its actual state
    view.setSelection(group,id);
    view.setTrigger({label:id, accessibleLabel:'View: '+id});
  }
});
document.body.append(createHeader({label:'Toolbar',leading:[settings.element,view.element],trailing:[save.element]}));
save.setState({busy:true});
```

Load `src/styles.css` from the same packaged tree. `Button` is a real HTML button (default type button, optional submit/reset). Roles: primary, neutral, icon, download. The default semantics include accessible name, explicit disabled/busy/pressed state, native click/keyboard, an inline 36px content slot within a 44px control and 4px padding, stable busy geometry, preserved intrinsic icon/image canvas, visible focus, and passive optical fallback. No app data or mutation is owned by GlassKit; `onPress` is called only for a native enabled button. The consumer must make a real operation's busy/disabled transition immediately and own result, error, confirmation, retry/idempotency.

Menu groups support ordinary actions and radio items, one selected value per radio group; keyboard arrows/Home/End/Escape, outside click, focus restoration and native disabled rows. Menus align inside the viewport, open above when below-space is insufficient, and scroll vertically with all rows keyboard-reachable. `setSelection` only changes visible UI after consumer confirms the choice, not its application state. Destroy controllers on component teardown. `createHeader` owns spacing and grouped layout; initial neutral fallback surface is intentional pending a separately reviewed full header material family. Consumer-specific nav, menus, branding, role-specific host geometry, capture/delivery or account workflows remain in the app.

Material only enhances after the exact theme faces decode successfully. Failed/slow/offline images and reduced-transparency/high-contrast/forced-colors preferences preserve a readable native fallback; reduced motion stops the spinner animation. The component factories require JavaScript; a consumer that needs a no-JavaScript experience should supply native markup and an equivalent navigation/form fallback. The material never replaces a native control or adds an old backing/shadow after its genuine face is ready. Static baked material is not live refraction. The package never samples DOM, maps, screenshots, or user content at runtime.

## Development

Node 24; `npm ci`, `npm test`, `npx playwright install --with-deps chromium webkit`, `npm run test:browser`. The checked lockfile pins the exact development dependency graph. On a constrained local runner only, `CHROMIUM_PATH` and `WEBKIT_PATH` may specify compatible installed browser binaries; CI uses Playwright's pinned default builds. `npm run bake` runs the pinned upstream optical engine on isolated synthetic geometry, writes a temporary candidate only. Review manifest, exact decoded-pixel hashes, source pin and contrast/geometry before promoting new baked art. No live app or API is touched by tests.

See [THIRD_PARTY.md](THIRD_PARTY.md). First-party code is not automatically MIT licensed; upstream notices are preserved.

### Primary tint

`createButton({role:'primary',tint:'app-brand',label:'Save'})` uses the same host, sizing, semantics and material recipe as the system-blue primary. Generate the named semantic tint's two genuine shader faces at build time, verify white-label contrast of both the fallback token and actual painted center, then register with `buildTint`. Its returned rules are generated package CSS, not handwritten consumer styles. Include the verified face files in the package's static asset tree, and call `setupMaterials(root,{tints:['app-brand']})` to decode them; failed optional faces retain the safe system-blue optical face and app's validated fallback color. Unknown tint names use default; invalid names are rejected. No arbitrary runtime color CSS or separate per-brand component/optics implementations. The v0.1 candidate includes the approved system-blue and one optional generic Ocean tint (same original approved synthetic baked public asset, no app screenshot), illustrating the identical component API. App-specific tint registration and its exact browser contrast proof belong to each next consumer integration.
