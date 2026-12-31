# GlassKit

One thin, framework-independent dependency boundary for the **actual** Moerat Liquid Glass upstream kit. The package re-exports the upstream JavaScript and React APIs without a custom renderer, optics, or CSS fallback. Three thin prop adapters set shared dropdown density and search typography; all rendering and behavior remain upstream. An explicit, opt-in shared product-control sizing context uses only upstream documented custom properties. The upstream renderer handles genuine WebGL2 when supported and its own fallback elsewhere.

**Version 0.2.5 candidate**: [exact upstream commit ba3c57d7](https://github.com/unzoid/liquid-glass/tree/ba3c57d7cc22e361617f862bff1e3144247c3696). The public npm `@moerat/liquid-glass@0.1.0` is an older distribution with a different API. We pin the built artifact of the reviewed commit instead; see [provenance](THIRD_PARTY.md). No package is published to npm. Use the exact reviewed GlassKit Git commit in each consumer's lockfile, not a floating branch. The upstream tarball is a local, integrity-locked dependency bundled during packaging so installing the pinned Git package never silently resolves the older npm release.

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

Except for the shared Menu popup and SearchField defaults below, the default is the original upstream component, with its own geometry. Opt into a role-specific context only on that control, never on the document root. No selector, renderer, fallback, tint or gap override is supplied by GlassKit.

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

## Component defaults and contextual catalog

GlassKit's vanilla and unconfigured React exports remain exact upstream objects. GlassMenuPopup, GlassMenuSubmenuPopup and GlassSearchField are thin default-prop adapters; all types, refs, events, and rendering remain upstream-owned. The following map describes the catalog's intended default and actual demo choices; there are no custom CSS selectors or renderer changes. Demo stage layout, sample selected values, open-on-load overlay examples, demo artwork and callbacks are not component defaults.

| Upstream public exports | Intended baseline | Named or stock context |
|---|---|---|
| GlassScene, GlassSurface, GlassGroup, GlassHighlight | Native scene, surface, grouping and highlight options; overview uses a 28px surface radius as example content | Use ordinary upstream material/tint/radius props; no blanket geometry |
| GlassButton | Stock 28px, 10px side padding | compactButton 32/14 from docs; bodyButton 44/14, touchButton44/10, desktopButton36/14 product roles; iconButton36/0 as catalog icon example |
| GlassToolbar, GlassToolbarButton, GlassToolbarSeparator, GlassToolbarSpacer | Stock toolbar item22, inset3, gap4; demo width320 is placement | compactToolbar item26 + inset3; desktopToolbar36+3; touchToolbar44+3 from Music example; touchIconToolbar44/0 only for standalone 44px target |
| GlassSegmented, GlassSegmentedItem | Stock 28 item, inset2 | desktopSegmented36; touchSegmented44 from upstream phone scopes |
| GlassTabBar, GlassTab | Native 54px tab segment, its own 28px icon, stock tab label | use upstream minimized, selected, count options; never apply generic segmented theme to tab bar |
| GlassSwitch | Stock track63×28, thumb37, inset2 | stock checked/disabled state |
| GlassSlider | Stock height44, rail6, thumb37×24 | stock range/step/ticks |
| GlassMorph, GlassPageControl | Native shape morphing and page dot pitch15.5; no app-specific dimension | stock expanded/page count and callbacks |
| GlassMenu, GlassContextMenu, GlassContextMenuTrigger, GlassMenuTrigger, GlassMenuPopup, GlassMenuItem, GlassMenuHeading, GlassMenuActions, GlassMenuSeparator, GlassMenuSubmenu, GlassMenuSubmenuTrigger, GlassMenuSubmenuPopup | Shared Menu default row36, font15/20 (Select density) for both fine and coarse pointers; stock inset6, icon slot22, native grouping and semantics; demo More trigger44px circle | menuTrigger style 44×44/0 with stock radius capsule; menu/desktopMenu36/15/20 default, explicit touchMenu44/15/20 opt-in for genuine context need; existing stock groups/checks, and special action strips/subtitles retain their native larger layouts |
| GlassSelect, GlassSelectTrigger, GlassSelectPopup, GlassSelectOption, GlassSelectGroup, GlassSelectLabel, GlassSelectSeparator | Stock trigger36, min width180, popup15/20; native row36 for both fine and coarse pointers; native size sm30 | touchSelect height44, native width unchanged; selectPopup36 stock / touchSelectPopup44 explicit opt-in; stock semantic size, options and menu selection; demo widths150/210/252 are layout |
| GlassPopover, GlassPopoverTrigger, GlassPopoverPopup, GlassPopoverClose, GlassPopoverTitle | Stock popup16px/1.35, padding18; demo trigger uses More44 | stock side/alignment/anchor; optional menuTrigger |
| GlassDialog, GlassDialogTrigger, GlassDialogPopup, GlassDialogTitle, GlassDialogDescription, GlassDialogActions, GlassDialogAction, GlassDialogClose | Native dialog font14.5/20, stock action42, default width300 | stock role/direction, open/close and descriptive semantics; demo contained/autofocus for sample only |
| GlassActionSheet, GlassActionSheetTrigger, GlassActionSheetPopup, GlassActionSheetTitle, GlassActionSheetDescription, GlassActionSheetAction | Native sheet action48, padding10 | stock destructive/cancel/normal roles |
| GlassCallout | Native anchor behavior; sample uses radius22 | caller content/placement, no induced template |
| GlassSearchField | Native field46 and input16/22.4, shared weight460/normal tracking; demo external max300 | stock expandable/focusRing; actual search data/state belongs to app |
| GlassComposer, GlassNotice | Stock field46, native signal/action; notice14 | sample timer/undo not package behavior |
| GlassColorPicker | Native picker; sample size belongs to author layout | stock controlled value/tint |
| preloadGlassEngine, useHasGlassScene, useGlassScene, useGlassTelemetry, useGlassSurface, useGlassSurfaceContext, useGlassTone | Original hooks and engine helper identities | no wrappers or changes |

Use shared names directly on the relevant component, never on an app document root:

```jsx
import {glassControlThemes as t, glassControlGlyphSizes as icons, glassControlTypography as typography} from '@tygann/glasskit/theme';
<GlassButton style={{...t.bodyButton,...typography.controlLabel}}>Save</GlassButton>
<GlassToolbar style={t.touchIconToolbar}><GlassToolbarButton aria-label="More">…</GlassToolbarButton></GlassToolbar>
<GlassSelectTrigger style={t.touchSelect} />
<GlassMenuPopup>…</GlassMenuPopup> // shared Select-like 36px row density
```

Typography controlLabel is 14px/20px with normal tracking, for explicit product text context only. SearchField automatically applies the pinned upstream catalog's Inter Variable / system-ui / sans-serif font stack, weight460 and normal tracking. Import `@tygann/glasskit/search-font.css` once at the build entry of a site using GlassSearchField to load the exact, licensed upstream Inter catalog font locally (same-origin; Unicode subsets load on demand). No global typography style is applied. If the optional stylesheet is not imported, or a glyph is unsupported by Inter, the upstream CSS font stack falls back to the system font. See the [font provenance and license](THIRD_PARTY.md#optional-search-typography-font). Menu popup density is 36px by default, including nested menus and touch browsers, matching the original upstream Select row size. The native Select component and its font and geometry are unchanged. Use the named touchMenu and touchSelectPopup 44px variants explicitly only for a genuine context need; explicit menu and selectPopup retain 36px. For consumer-owned glyphs, use glassControlGlyphSizes stockToolbar14, compactToolbar18, touchToolbar23, menu16, compactMenu16 (compatibility alias), menuTrigger24, select16. Set the supplied artwork canvas, not upstream internal icon slots. Actual menu trigger and icon-button size are the catalog demo’s explicit icon-only examples, not replacements for stock text labels. The remaining added roles are product contexts agreed for existing sites, not claims all upstream demo controls use those sizes. Keep accessible names, hit regions and focus in consuming layout.

## Compact header and appearance roles

Use the shared counterpart roles for utility and text actions in a header: `headerButton` /
`appearanceTrigger` are 36px on desktop; `touchHeaderButton` / `touchAppearanceTrigger`
are 44px when the consuming header needs a touch target. The ordinary header text button uses
14px desktop / native 10px touch horizontal padding, with optional `controlLabel` typography.
Body CTAs still use `bodyButton`44/14. Actual More buttons still use `menuTrigger`44/24.
For a real compact header icon group, choose `headerIconToolbar` on a fine pointer (36px
item, zero toolbar inset) and existing `touchIconToolbar` for a coarse/touch pointer (44px
item, zero toolbar inset). The native 4px toolbar gap makes a two-item group 76×36 or
92×44 respectively, matching the adjacent standalone header control height without
stacking a second margin. Choose the role for the pointer, not merely a narrow viewport: reserve the
36px group for a known fine pointer without a coarse pointer capability, and keep mixed,
unknown and touch-capable targets at 44px. Use the shared Appearance glyph20, and normal compactToolbar18
or touchToolbar23 artwork for the companion navigation tool. Other genuine grouped tools
(e.g. map or music controls) retain their existing native toolbar inset and gap, rather than
applying this context globally.

For a coordinated fine-pointer header row, use `headerSegmented` (32px native segment item
plus the stock 2px inset on either side gives 36px outer face), `headerUtilityTrigger`
(an alias of the 36px stock icon-button context), and `headerIconToolbar` for existing
header toolbar actions. On coarse, mixed or unknown pointers, use `touchSegmented` (44px
item with its native inset), `touchHeaderUtilityTrigger` (44px) and `touchIconToolbar`
(44px). A touch segment's 48px outer face is intentional: the actual target must remain
44px and its native selection inset is preserved. Do not change general `desktopSegmented`
or generic `menuTrigger`/More to achieve header alignment.

`glassControlGlyphSizes.headerUtilityTrigger`20 and `touchHeaderUtilityTrigger`24 are
nominal header command symbols; keep the supplied viewBox intact. For full-canvas artwork
in an existing header toolbar (such as a private account photo), use the separate
`glassControlArtworkSlots.headerIconToolbar`28 or `touchIconToolbar`36 to keep a consistent
4px optical inset from the 36px or 44px face. These are content dimensions only: keep
native material, menu semantics, image privacy/exclusions, and intrinsic transparent
artwork bounds. Do not manufacture an empty toolbar or change a generic More control
solely to get a hover effect.

When adjacent header actions are independent pieces of glass (for example a standalone
Appearance button and Contact), opt into `glassControlLayouts.headerActions` on their
**neutral layout wrapper**. It is simply `inline-flex`, centered vertically, with an 8px gap:

```jsx
import { glassControlLayouts } from '@tygann/glasskit/theme';
<div style={glassControlLayouts.headerActions}>
  {/* Existing independent stock glass controls */}
</div>
```

Keep ordinary text navigation links outside this wrapper with the application's existing
spacing. This does not make a `GlassGroup`, add an extra surface, merge the glass, alter
standalone roles or add a hover effect. A true shared toolbar still uses its native 4px gap;
do not apply the independent-actions layout to its internal items.

`GlassAppearanceGlyph` is decorative, 20px in a trigger and 16px in a menu row. It uses one
reviewed 24×24 coordinate system, including the half-filled Auto symbol; the glyph color
inherits `currentColor`. The consumer may supply normal SVG class/data attributes but should
not resize or rewrite the artwork. Keep the accessible name on the real stock menu trigger.

```jsx
import { GlassButton, GlassMenu, GlassMenuTrigger, GlassMenuPopup, GlassMenuItem } from '@tygann/glasskit/react';
import { glassControlThemes as t, glassControlTypography as typography } from '@tygann/glasskit/theme';
import { GlassAppearanceGlyph } from '@tygann/glasskit/appearance';

<GlassButton style={{...(touch?t.touchHeaderButton:t.headerButton),...typography.controlLabel}}>
  Contact
</GlassButton>
<GlassMenu>
  <GlassMenuTrigger radius="capsule" aria-label="Appearance"
    style={touch?t.touchAppearanceTrigger:t.appearanceTrigger}>
    <GlassAppearanceGlyph mode={mode}/>
  </GlassMenuTrigger>
  <GlassMenuPopup aria-label="Appearance" align="end" side="bottom" style={t.appearanceMenu}>
    {['auto','light','dark'].map(value=>(
      <GlassMenuItem key={value} role="menuitemradio" checked={mode===value}
        icon={<GlassAppearanceGlyph mode={value} context="menu"/>}
        onSelect={()=>setMode(value)}>
        {{auto:'Auto',light:'Light',dark:'Dark'}[value]}
      </GlassMenuItem>
    ))}
  </GlassMenuPopup>
</GlassMenu>
```

The short `appearanceMenu` role sets the documented popup width property to 156px, keeping
the shared Menu rows36/15/20 and native inset/checkmark/scroll/position rules. Leave `offset`
omitted for Moerat's native over-trigger morph. A menu inside a true grouped toolbar instead
renders a `GlassToolbarButton` as its trigger, uses that toolbar's role and the same
appearance glyph. No global popup width, radius, renderer, fallback or generic menu behavior
is changed. These roles are for the tested short Appearance choices, not a width rule for
a translated label or arbitrary command list; use the native width prop or a content-fit profile below.

## Content-fit native Menu profiles

Use `glassMenuProfiles` from `@tygann/glasskit/theme` only where content-fit
is appropriate. Moerat's documented popup width variable accepts CSS widths;
the opt-in `max-content` value fits the actual labels and retains the native
viewport cap (8px per side), native morph and stock scroll behavior.

- `actions`: purely command rows and headings align at 16px on both sides
  rather than reserving the 38px leading selection lane. Use this only when
  none of the rows are radio/checkbox choices.
- `selection` and `mixed`: content-fit, with native row/heading insets and
  the leading checkmark lane intact. Use the real native
  `role="menuitemradio"` / `role="menuitemcheckbox"` and `checked` props.
- `submenu`: preserves stock popup width and row/heading styles so native
  stacked menus keep the parent-panel width through their morph. Use
  native `GlassMenuSubmenuTrigger` for the actual trailing chevron. A wholly
  command-only hierarchy can opt into `actions.row` and `actions.heading`
  while keeping the native stack width; mixed/radio hierarchies keep the
  stock selection lane.

Use the profile label style on an ordinary React child and explicitly pass
the menu item's native `label` prop to retain native keyboard typeahead.
The child wraps only when needed for long/localized labels or large text;
native row min-height, focus, checkmarks and hit targets remain intact.
The styles are optional, not global changes, and do not replace Moerat's
renderer. For example:

```jsx
import { GlassMenu, GlassMenuTrigger, GlassMenuPopup, GlassMenuHeading, GlassMenuItem } from '@tygann/glasskit/react';
import { glassMenuProfiles } from '@tygann/glasskit/theme';
const profile = glassMenuProfiles.actions;

<GlassMenu>
  <GlassMenuTrigger>Commands</GlassMenuTrigger>
  <GlassMenuPopup style={profile.popup}>
    <GlassMenuHeading style={profile.heading}>Actions</GlassMenuHeading>
    {commands.map(({label, icon, run})=>(
      <GlassMenuItem key={label} icon={icon} label={label} style={profile.row} onSelect={run}>
        <span style={profile.label}>{label}</span>
      </GlassMenuItem>
    ))}
  </GlassMenuPopup>
</GlassMenu>
```

Keep fixed-width Appearance156, explicit numeric widths for special layouts,
generic Menu defaults, and standalone Select unchanged.

## Inline settings picker

A value already inside a settings row does not need a second glass capsule. Use the shared
`GlassInlineSettingsPicker` from `@tygann/glasskit/settings`. Its plain, real button inherits
the row's typography and semantic foreground, has a restrained 28px minimum height and
44px minimum width, and shows the selected value with a 14px up/down chevron (the pinned
native Select artwork). Only the opened panel is glass: native Menu radio items show the
leading selection mark. This is distinct from a standalone Select, which remains unchanged
with its native glass trigger, right-hand check and listbox semantics.

```jsx
import { GlassInlineSettingsPicker } from '@tygann/glasskit/settings';

<GlassInlineSettingsPicker
  label="App theme"
  value={theme}
  options={[{value:'system',label:'System'},{value:'light',label:'Light'},{value:'dark',label:'Dark'}]}
  onValueChange={setTheme}
  open={open}
  onOpenChange={setOpen}
  ref={triggerRef}
  container={dialogElement}
  triggerProps={{className:'settings-value'}}
  popupProps={{width:184}}
/>
```

Native menu trigger and radio semantics are preserved, including actual keyboard, focus and
touch behavior. The button's name includes its selected value, e.g. "App theme: System".
No duplicate onValueChange fires when the already selected option is chosen. The consumer
owns persisted value/disabled state, placement (`container`, optional popup width/side),
modal lifecycle and the outer row's click behavior. The trigger has no glass or hidden
rendered surface; the native Menu's default morph from a non-glass anchor and viewport logic
remain intact. Use the stock Select for a standalone glass chooser instead; no styling hack
removes its optical surface or moves its checkmark.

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

## Experimental live-backdrop material (opt-in)

For a live background Moerat cannot capture (for example a canvas whose pixels
are unavailable or an iframe), GlassKit's separate experimental `live` entry
uses browser-composited translucency and a cross-engine, bounded neutral face and tone treatment
fitted against the bundled Moerat regular-glass material (10px frost, light/dark
tone and saturation, wide inward top/bottom sheen and diffuse outer shadow
without a discrete outline). The broad directional soft sheen is shared
by circular controls, vertical groups, capsules and native popup faces. SVG backdrop URLs can parse
without reliably painting in WebKit, so this uses only CSS filter functions.
The translucent neutral tint caps dark highlights and lifts light shadows so
labels remain readable even if a browser declines to filter an iframe.
It does **not** provide true refraction, does not register any renderer surface,
and never substitutes itself for standard Liquid Glass. Use only where needed.
Keep the existing native geometry tokens for each role, and use the supplied
button for real keyboard/touch interaction rather than layering a second face.

```tsx
import { GlassLiveToolbar, GlassLiveToolbarButton } from '@tygann/glasskit/live';
import '@tygann/glasskit/live.css';
import { glassControlThemes } from '@tygann/glasskit/theme';

<GlassLiveToolbar appearance="light" orientation="vertical" aria-label="Map tools"
  style={glassControlThemes.touchToolbar}>
  <GlassLiveToolbarButton aria-label="Map style">…</GlassLiveToolbarButton>
  <GlassLiveToolbarButton aria-label="Location" aria-pressed={tracking}>…</GlassLiveToolbarButton>
</GlassLiveToolbar>
```

`GlassLiveSurface` provides the material for a custom semantic container.
Set explicit `appearance` for app-level theme overrides; `auto` uses OS theme.
The fallback is high-opacity if CSS backdrop filtering is unavailable; forced
colors, reduced motion and reduced transparency have explicit treatments.
This prerelease is an experimental Git pin only; it is not a stable release or
an automatic promotion to existing consumers. Test on actual live content and
supported browsers before wider adoption.

For the experimental native-face adapters, importing `@tygann/glasskit/live.css`
also exposes inherited `--gk-live-*` material tokens under
`data-gk-live-native="light|dark|auto"`. This marker assigns tokens only,
without changing geometry, semantics or paint on the host. Existing
`data-gk-live-glass` controls still own their original material/geometry.

Live Glass surfaces and native-face adapters share the same outer
`--gk-live-depth`, broad inset `--gk-live-sheen` and directional
`--gk-live-sheen-mask` tokens. Apply the mask only to the decorative inset
sheen, never to the body, content or hit area. The smooth cap-to-side fade
retains the broad highlight without a discrete stroke or dark hairline across
map controls, buttons, capsules and popups. Stock Glass remains unchanged.
