import test from 'node:test';
import assert from 'node:assert/strict';
import * as vanilla from '@tygann/glasskit';
import * as upstream from '@moerat/liquid-glass';
import * as react from '@tygann/glasskit/react';
import * as upstreamReact from '@moerat/liquid-glass/react';
import fs from 'node:fs';
import crypto from 'node:crypto';
test('all vanilla and unconfigured React exports are the identical upstream objects',()=>{
 assert.deepEqual(Object.keys(vanilla),Object.keys(upstream));assert.deepEqual(Object.keys(react),Object.keys(upstreamReact));
 for(const k of Object.keys(upstream))assert.equal(vanilla[k],upstream[k]);
 for(const k of Object.keys(upstreamReact)){if(['GlassMenuPopup','GlassMenuSubmenuPopup','GlassSearchField'].includes(k))assert.notEqual(react[k],upstreamReact[k]);else assert.equal(react[k],upstreamReact[k]);}
 for(const name of ['GlassScene','GlassSurface','GlassActionSheet','GlassPopover','GlassMorph','GlassPageControl','GlassButton','GlassMenu','GlassSelect','GlassSearchField','GlassComposer','GlassNotice','GlassSlider','GlassSwitch','GlassToolbar','GlassTabBar'])assert.equal(typeof react[name],'function',name);
 assert.equal(typeof vanilla.createGlassScene,'function');
 const catalog=fs.readFileSync(new URL('../README.md',import.meta.url),'utf8').split('## Component defaults and contextual catalog')[1].split('## Native DOM')[0];
 for(const name of Object.keys(upstreamReact))assert.match(catalog,new RegExp('\\b'+name+'\\b'),name);
});
test('exact pinned upstream artifact integrity and license, no first-party renderer',()=>{
 const blob=fs.readFileSync(new URL('../upstream/moerat-liquid-glass-0.1.0-ba3c57d7.tgz',import.meta.url));
 assert.equal(crypto.createHash('sha512').update(blob).digest('base64'),'F0vMaKI8yQDjKTzF43LafOKBrADaShiX7sKmwKOWmwEw2frlAmAWZyBrPZ10Xukk3oG5SYGppQ8FW8v2PWCVEw==');
 assert.match(fs.readFileSync(new URL('../licenses/moerat-MIT.txt',import.meta.url),'utf8'),/Respring/);
 assert.equal(fs.readFileSync(new URL('../src/index.mjs',import.meta.url),'utf8').trim(),"export * from '@moerat/liquid-glass';");
 assert.match(fs.readFileSync(new URL('../src/react.mjs',import.meta.url),'utf8'),/^'use client';\nexport \* from '@moerat\/liquid-glass\/react';/);
});


test('opt-in shared control theme is immutable, explicit, and preserves unrelated inline styles',async()=>{
 const original=Object.keys(vanilla);
 const {glassControlTheme,applyGlassControlTheme,glassToolbarGlyphSize}=await import('@tygann/glasskit/theme');
 assert.deepEqual(glassControlTheme,{
  '--lg-button-height':'44px','--lg-button-padding':'14px',
  '--lg-toolbar-item-size':'44px','--lg-toolbar-padding':'0px',
  '--lg-segment-height':'44px',
 });
 assert.ok(Object.isFrozen(glassControlTheme));assert.equal(glassToolbarGlyphSize,23);
 const values=new Map([['color','red'],['--lg-toolbar-gap','8px']]);
 const root={style:{setProperty(key,value){values.set(key,value)}}};
 applyGlassControlTheme(root);applyGlassControlTheme(root);
 assert.equal(values.get('color'),'red');assert.equal(values.get('--lg-toolbar-gap'),'8px');
 for(const [name,value]of Object.entries(glassControlTheme))assert.equal(values.get(name),value);
 assert.deepEqual(Object.keys(vanilla),original);assert.deepEqual(Object.keys(react),Object.keys(upstreamReact));
});

test('contextual presets are immutable role-specific upstream variable maps',async()=>{
 const {glassControlThemes:t,applyGlassControlTheme:apply}=await import('@tygann/glasskit/theme');
 assert.deepEqual(Object.fromEntries(Object.entries(t).filter(([k])=>['touchToolbar','touchButton','touchSegmented','compactButton'].includes(k))),{touchToolbar:{'--lg-toolbar-item-size':'44px'},touchButton:{'--lg-button-height':'44px'},touchSegmented:{'--lg-segment-height':'44px'},compactButton:{'--lg-button-height':'32px','--lg-button-padding':'14px'}});
 assert.ok(Object.isFrozen(t));for(const x of Object.values(t))assert.ok(Object.isFrozen(x));
 for(const [key,theme] of Object.entries(t)){const values=new Map([['color','red']]);const host={style:{setProperty(k,v){values.set(k,v)}}};
 apply(host,key);apply(host,theme);assert.deepEqual(Object.fromEntries(values),{color:'red',...Object.fromEntries(Object.entries(theme).map(([k,v])=>[k.startsWith('--')?k:k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),v]))});}
 assert.throws(()=>apply({style:{setProperty(){}}},'unknown'),TypeError);
 assert.throws(()=>apply({style:{setProperty(){}}},{'--lg-toolbar-padding':'0px'}),TypeError);
});

test('central desktop, body, standalone and demo-specific roles retain scoped geometry',async()=>{const {glassControlThemes:t,glassControlGlyphSizes:g,glassControlTypography:y}=await import('@tygann/glasskit/theme');assert.deepEqual(Object.fromEntries(Object.entries(t).filter(([k])=>!['touchToolbar','touchButton','touchSegmented','compactButton'].includes(k))),{"bodyButton":{"--lg-button-height":"44px","--lg-button-padding":"14px"},"desktopButton":{"--lg-button-height":"36px","--lg-button-padding":"14px"},"desktopToolbar":{"--lg-toolbar-item-size":"36px"},"headerIconToolbar":{"--lg-toolbar-item-size":"36px","--lg-toolbar-padding":"0px"},"compactToolbar":{"--lg-toolbar-item-size":"26px"},"touchIconToolbar":{"--lg-toolbar-item-size":"44px","--lg-toolbar-padding":"0px"},"desktopSegmented":{"--lg-segment-height":"36px"},"headerSegmented":{"--lg-segment-height":"32px"},"menu":{"--lg-menu-row":"36px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"touchMenu":{"--lg-menu-row":"44px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"desktopMenu":{"--lg-menu-row":"36px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"touchSelect":{"--lg-select-height":"44px"},"selectPopup":{"--lg-select-row":"36px"},"touchSelectPopup":{"--lg-select-row":"44px"},"menuTrigger":{"width":"44px","height":"44px","padding":"0px"},"iconButton":{"width":"36px","height":"36px","minWidth":"36px","padding":"0px"},"headerButton":{"--lg-button-height":"36px","--lg-button-padding":"14px"},"touchHeaderButton":{"--lg-button-height":"44px"},"appearanceTrigger":{"width":"36px","height":"36px","minWidth":"36px","padding":"0px"},"touchAppearanceTrigger":{"width":"44px","height":"44px","padding":"0px"},"headerUtilityTrigger":{"width":"36px","height":"36px","minWidth":"36px","padding":"0px"},"touchHeaderUtilityTrigger":{"width":"44px","height":"44px","padding":"0px"},"appearanceMenu":{"--lg-menu-width":"156px"}});assert.deepEqual(g,{stockToolbar:14,compactToolbar:18,touchToolbar:23,menu:16,compactMenu:16,menuTrigger:24,select:16,appearance:20,headerUtilityTrigger:20,touchHeaderUtilityTrigger:24});assert.deepEqual(y.controlLabel,{fontSize:'14px',lineHeight:'20px',letterSpacing:'normal'});assert.deepEqual(y.searchField,{fontFamily:'"Inter Variable",system-ui,sans-serif',fontWeight:460,letterSpacing:'normal'});assert.equal(t.menu,t.desktopMenu);assert.ok(Object.isFrozen(g)&&Object.isFrozen(y)&&Object.isFrozen(y.controlLabel)&&Object.isFrozen(y.searchField));});

// Exact assets from the same pinned upstream Fontsource tarball; no runtime font endpoint.
test("optional search font is byte-identical, package-exported and licensed",()=>{
 const pkg=JSON.parse(fs.readFileSync(new URL("../package.json",import.meta.url),"utf8"));
 assert.equal(pkg.exports["./search-font.css"],"./src/fonts/index.css");
 assert.deepEqual(pkg.sideEffects,["./src/fonts/index.css","./src/live.css"]);
 const expected={"src/fonts/index.css": "85daf1376862aed7ef45155866b3f6fa42c17a9f4ab6d9d7c68c2f66e5c3b8e3", "licenses/inter-OFL.txt": "3b0a5fca3d17942cde889069889dedbbbd075e9b599968c82a95f4d944e9b345", "src/fonts/files/inter-cyrillic-ext-wght-normal.woff2": "3dbdfc81234bd786067d769931f1d0906c68d28680f642b5a3f2de7b46abb0fe", "src/fonts/files/inter-cyrillic-wght-normal.woff2": "1edcfd00add24ab7d3d5615c581ebcfcb05f18490679092d25ed39551dba086c", "src/fonts/files/inter-greek-ext-wght-normal.woff2": "9f4d457df581f97116a801ebbb317f42fd18c15362ac63622dcd783d757de798", "src/fonts/files/inter-greek-wght-normal.woff2": "3200c2fa36ae1ea9bf3090889e9c3fb97cab4422df551400eb46c2dca3c93ae3", "src/fonts/files/inter-latin-ext-wght-normal.woff2": "8bfb02595f5ea5b0869793008207c2b3cd9f8bebb4760c53f761c23c5d80b110", "src/fonts/files/inter-latin-wght-normal.woff2": "7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90", "src/fonts/files/inter-vietnamese-wght-normal.woff2": "b3d4ae8f6a279afbc6693def1554dfdd725aa35e3fef0ded09e227c644a858be"};
 for(const [file,sha] of Object.entries(expected)){assert.equal(crypto.createHash("sha256").update(fs.readFileSync(new URL("../"+file,import.meta.url))).digest("hex"),sha,file)}
 const css=fs.readFileSync(new URL("../src/fonts/index.css",import.meta.url),"utf8");
 assert.equal([...css.matchAll(/@font-face/g)].length,7);assert.doesNotMatch(css,/https?:|@import/);
 assert.match(fs.readFileSync(new URL("../licenses/inter-OFL.txt",import.meta.url),"utf8"),/SIL OPEN FONT LICENSE Version 1.1/);
 assert.deepEqual(fs.readFileSync(new URL("../demo/public/LICENSE-inter.txt",import.meta.url)),fs.readFileSync(new URL("../licenses/inter-OFL.txt",import.meta.url)));
});


test('header pairs alias the verified native contexts; appearance SVG preserves exact artwork',async()=>{
 const {glassControlThemes:t,glassControlGlyphSizes:g}=await import('@tygann/glasskit/theme');
 const {GlassAppearanceGlyph}=await import('@tygann/glasskit/appearance');
 const {createElement}=await import('react');
 const {renderToStaticMarkup}=await import('react-dom/server');
 assert.equal(t.headerButton,t.desktopButton);
 assert.equal(t.touchHeaderButton,t.touchButton);
 assert.equal(t.appearanceTrigger,t.iconButton);
 assert.equal(t.touchAppearanceTrigger,t.menuTrigger);
 assert.deepEqual(t.appearanceMenu,{'--lg-menu-width':'156px'});
 assert.equal(Object.hasOwn(t.menu,'--lg-menu-width'),false,'generic command menus retain stock width');
 assert.equal(g.appearance,20);assert.equal(g.menuTrigger,24);assert.equal(g.menu,16);
 const modes={
  auto:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16',
  light:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  dark:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'
 };
 for(const [mode,path]of Object.entries(modes))for(const [context,size]of [['trigger',20],['menu',16]]){
  const html=renderToStaticMarkup(createElement(GlassAppearanceGlyph,{mode,context,'data-consumer-glyph':'yes',style:{color:'inherit'},width:999,height:999,viewBox:'0 0 1 1'}));
  assert.ok(html.includes('data-glasskit-appearance-glyph=""')&&html.includes('data-mode="'+mode+'"')&&html.includes('data-context="'+context+'"'));
  assert.ok(html.includes('data-consumer-glyph="yes"'));
  assert.ok(html.includes('viewBox="0 0 24 24"')&&html.includes('width="'+size+'"')&&html.includes('height="'+size+'"'));
  assert.ok(html.includes('width:'+size+'px')&&html.includes('height:'+size+'px'));
  assert.ok(html.includes('aria-hidden="true"')&&html.includes('focusable="false"'));
  assert.ok(html.includes('stroke="currentColor"')&&html.includes('stroke-width="2"')&&html.includes('d="'+path+'"'));
  assert.equal(html.includes('data-auto-half'),mode==='auto');
  if(mode==='auto')assert.ok(html.includes('d="M12 4a8 8 0 1 0 0 16z" fill="currentColor" stroke="none"'));
  assert.ok(!html.includes('tabindex=')&&!html.includes('role='));
 }
 assert.throws(()=>renderToStaticMarkup(createElement(GlassAppearanceGlyph,{mode:'other'})),/Unknown appearance mode/);
 assert.throws(()=>renderToStaticMarkup(createElement(GlassAppearanceGlyph,{context:'other'})),/Unknown appearance glyph context/);
});


test('inline settings picker uses a plain named button and native Menu, not a hidden Select surface',async()=>{
 const {GlassInlineSettingsPicker}=await import('@tygann/glasskit/settings');
 const {createElement}=await import('react');
 const {renderToStaticMarkup}=await import('react-dom/server');
 const props={label:'App theme',value:'system',options:[{value:'system',label:'System'},{value:'light',label:'Light'},{value:'dark',label:'Dark'}],onValueChange:()=>{}};
 const markup=renderToStaticMarkup(createElement(GlassInlineSettingsPicker,props));
 assert.ok(markup.startsWith('<button '),markup);
 assert.ok(markup.includes('type="button"')&&markup.includes('aria-label="App theme: System"')&&markup.includes('aria-haspopup="menu"'));
 assert.ok(markup.includes('aria-expanded="false"')&&markup.includes('data-glasskit-inline-picker-trigger=""'));
 assert.ok(markup.includes('background:none')&&markup.includes('min-height:28px')&&markup.includes('min-width:44px'));
 assert.ok(markup.includes('data-glasskit-inline-picker-value="">System</span>'));
 assert.ok(markup.includes('data-glasskit-inline-picker-chevron=""')&&markup.includes('width="14"')&&markup.includes('height="14"'));
 assert.ok(markup.includes('d="M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5"'));
 assert.ok(!markup.includes('data-lg-button')&&!markup.includes('data-lg-select-trigger')&&!markup.includes('data-lg-surface'));
 const disabled=renderToStaticMarkup(createElement(GlassInlineSettingsPicker,{...props,disabled:true}));
 assert.ok(disabled.includes('disabled=""'),disabled);
});


test('compact header icon group uses the paired native header height without changing general toolbar roles',async()=>{
 const {glassControlThemes:t,glassControlGlyphSizes:g}=await import('@tygann/glasskit/theme');
 assert.deepEqual(t.headerIconToolbar,{'--lg-toolbar-item-size':'36px','--lg-toolbar-padding':'0px'});
 assert.deepEqual(t.touchIconToolbar,{'--lg-toolbar-item-size':'44px','--lg-toolbar-padding':'0px'});
 assert.deepEqual(t.touchToolbar,{'--lg-toolbar-item-size':'44px'});
 assert.deepEqual(t.desktopToolbar,{'--lg-toolbar-item-size':'36px'});
 assert.ok(Object.isFrozen(t.headerIconToolbar));
 assert.equal(Number.parseInt(t.headerIconToolbar['--lg-toolbar-item-size']),Number.parseInt(t.headerButton['--lg-button-height']));
 assert.equal(Number.parseInt(t.touchIconToolbar['--lg-toolbar-item-size']),Number.parseInt(t.touchHeaderButton['--lg-button-height']));
 assert.deepEqual([g.appearance,g.compactToolbar,g.touchToolbar,g.menuTrigger],[20,18,23,24]);
});


test('independent header actions expose only an immutable neutral 8px layout, without modifying native control themes',async()=>{
 const {glassControlLayouts:l,glassControlThemes:t}=await import('@tygann/glasskit/theme');
 assert.deepEqual(l,{headerActions:{display:'inline-flex',alignItems:'center',gap:'8px'}});
 assert.ok(Object.isFrozen(l)&&Object.isFrozen(l.headerActions));
 assert.deepEqual(t.headerIconToolbar,{'--lg-toolbar-item-size':'36px','--lg-toolbar-padding':'0px'});
 assert.deepEqual(t.touchIconToolbar,{'--lg-toolbar-item-size':'44px','--lg-toolbar-padding':'0px'});
 assert.deepEqual(t.headerButton,{'--lg-button-height':'36px','--lg-button-padding':'14px'});
});


test('header row context matches desktop outer segmented and utility faces while preserving touch target and artwork inset',async()=>{
 const {glassControlThemes:t,glassControlGlyphSizes:g,glassControlArtworkSlots:a}=await import('@tygann/glasskit/theme');
 assert.deepEqual(t.headerSegmented,{'--lg-segment-height':'32px'});assert.deepEqual(t.desktopSegmented,{'--lg-segment-height':'36px'});assert.deepEqual(t.touchSegmented,{'--lg-segment-height':'44px'});
 assert.equal(Number.parseInt(t.headerSegmented['--lg-segment-height'])+4,36);
 assert.equal(t.headerUtilityTrigger,t.iconButton);assert.equal(t.touchHeaderUtilityTrigger,t.menuTrigger);
 assert.deepEqual([g.headerUtilityTrigger,g.touchHeaderUtilityTrigger,g.menuTrigger],[20,24,24]);
 assert.deepEqual(a,{headerIconToolbar:28,touchIconToolbar:36});assert.ok(Object.isFrozen(a));
 assert.equal((Number.parseInt(t.headerIconToolbar['--lg-toolbar-item-size'])-a.headerIconToolbar)/2,4);
 assert.equal((Number.parseInt(t.touchIconToolbar['--lg-toolbar-item-size'])-a.touchIconToolbar)/2,4);
});

test('semantic menu profiles opt into native content fit, preserving selection and submenu lanes',async()=>{
 const {glassMenuProfiles:p,glassControlThemes:t}=await import('@tygann/glasskit/theme');
 const popup={'--lg-menu-width':'max-content'},label={display:'block',whiteSpace:'normal',overflowWrap:'anywhere'};
 assert.deepEqual(p.actions,{popup,row:{paddingInlineStart:'16px'},heading:{paddingInlineStart:'16px',paddingInlineEnd:'16px'},label});
 assert.deepEqual(p.selection,{popup,row:{},heading:{},label});assert.equal(p.mixed,p.selection);
 assert.deepEqual(p.submenu,{popup:{},row:{},heading:{},label});
 assert.ok(Object.isFrozen(p));for(const profile of Object.values(p)){assert.ok(Object.isFrozen(profile));for(const style of Object.values(profile))assert.ok(Object.isFrozen(style));}
 assert.deepEqual(t.appearanceMenu,{'--lg-menu-width':'156px'});assert.ok(!Object.hasOwn(t.menu,'--lg-menu-width'));
});

test('live material is isolated and explicitly exported, leaving normal upstream exports unchanged',async()=>{const live=await import('@tygann/glasskit/live');assert.deepEqual(Object.keys(live),['GlassLiveSurface','GlassLiveToolbar','GlassLiveToolbarButton']);assert.deepEqual(Object.keys(react),Object.keys(upstreamReact));const pkg=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url),'utf8'));assert.equal(pkg.exports['./live.css'],'./src/live.css');const css=fs.readFileSync(new URL('../src/live.css',import.meta.url),'utf8');assert.match(css,/backdrop-filter:blur/);assert.match(css,/forced-colors:active/);assert.doesNotMatch(fs.readFileSync(new URL('../src/live.mjs',import.meta.url),'utf8'),/from '@moerat|createGlassScene|useGlassSurface/);});

test('native live-material marker shares exact tokens without applying control geometry',()=>{
 const css=fs.readFileSync(new URL('../src/live.css',import.meta.url),'utf8');
 const tokens=css.match(/:is\(\[data-gk-live-glass\],\[data-gk-live-native\]\)\{([^}]+)\}/)?.[1];
 assert.ok(tokens);assert.match(tokens,/--gk-live-fill:rgba\(248,248,248,\.55\)/);assert.match(tokens,/--gk-live-tone-ramp:blur\(10px\) saturate\(1\.2\)/);
 assert.doesNotMatch(tokens,/(?:^|;)\s*(?:position|isolation|box-sizing|border-radius|background|backdrop-filter|box-shadow|color):/);
 assert.match(css,/:is\(\[data-gk-live-glass\]\[data-appearance="dark"\],\[data-gk-live-native="dark"\]\)\{\s*--gk-live-ink:#f7f8fa;--gk-live-fill:rgba\(63,63,63,\.63\)/);
});

test('live geometry and native adapters share one outer depth and directional broad sheen',()=>{const css=fs.readFileSync(new URL('../src/live.css',import.meta.url),'utf8');assert.match(css,/--gk-live-depth:0 3px 9px rgba\(7,21,30,\.12\);/);assert.match(css,/--gk-live-sheen:inset 0 2px 5px rgba\(255,255,255,\.39\),inset 0 -2px 5px rgba\(255,255,255,\.33\);/);assert.match(css,/--gk-live-sheen:inset 0 2px 5px rgba\(245,252,255,\.165\),inset 0 -2px 5px rgba\(235,251,255,\.145\);/);assert.match(css,/--gk-live-sheen-mask:linear-gradient\(to bottom/);assert.match(css,/\[data-gk-live-glass\]\{[^}]*box-shadow:var\(--gk-live-depth\)/);assert.match(css,/\[data-gk-live-glass\]::before\{[^}]*box-shadow:var\(--gk-live-sheen\)[^}]*mask-image:var\(--gk-live-sheen-mask\)/);assert.doesNotMatch(css,/--gk-live-rim-|mask-composite|border-image/);});
