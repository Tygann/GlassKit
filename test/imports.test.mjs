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
 for(const k of Object.keys(upstreamReact)){if(['GlassMenuPopup','GlassMenuSubmenuPopup','GlassSelectPopup','GlassSearchField'].includes(k))assert.notEqual(react[k],upstreamReact[k]);else assert.equal(react[k],upstreamReact[k]);}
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

test('central desktop, body, standalone and demo-specific roles retain scoped geometry',async()=>{const {glassControlThemes:t,glassControlGlyphSizes:g,glassControlTypography:y}=await import('@tygann/glasskit/theme');assert.deepEqual(Object.fromEntries(Object.entries(t).filter(([k])=>!['touchToolbar','touchButton','touchSegmented','compactButton'].includes(k))),{"bodyButton":{"--lg-button-height":"44px","--lg-button-padding":"14px"},"desktopButton":{"--lg-button-height":"36px","--lg-button-padding":"14px"},"desktopToolbar":{"--lg-toolbar-item-size":"36px"},"compactToolbar":{"--lg-toolbar-item-size":"26px"},"touchIconToolbar":{"--lg-toolbar-item-size":"44px","--lg-toolbar-padding":"0px"},"desktopSegmented":{"--lg-segment-height":"36px"},"menu":{"--lg-menu-row":"36px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"touchMenu":{"--lg-menu-row":"44px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"desktopMenu":{"--lg-menu-row":"36px","--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"},"touchSelect":{"--lg-select-height":"44px"},"selectPopup":{"--lg-select-row":"36px"},"touchSelectPopup":{"--lg-select-row":"44px"},"menuTrigger":{"width":"44px","height":"44px","padding":"0px"},"iconButton":{"width":"36px","height":"36px","minWidth":"36px","padding":"0px"}});assert.deepEqual(g,{stockToolbar:14,compactToolbar:18,touchToolbar:23,menu:16,compactMenu:16,menuTrigger:24,select:16});assert.deepEqual(y.controlLabel,{fontSize:'14px',lineHeight:'20px',letterSpacing:'normal'});assert.deepEqual(y.searchField,{fontFamily:'"Inter Variable",system-ui,sans-serif',fontWeight:460,letterSpacing:'normal'});assert.equal(t.menu,t.desktopMenu);assert.ok(Object.isFrozen(g)&&Object.isFrozen(y)&&Object.isFrozen(y.controlLabel)&&Object.isFrozen(y.searchField));});

// Exact assets from the same pinned upstream Fontsource tarball; no runtime font endpoint.
test("optional search font is byte-identical, package-exported and licensed",()=>{
 const pkg=JSON.parse(fs.readFileSync(new URL("../package.json",import.meta.url),"utf8"));
 assert.equal(pkg.exports["./search-font.css"],"./src/fonts/index.css");
 assert.deepEqual(pkg.sideEffects,["./src/fonts/index.css"]);
 const expected={"src/fonts/index.css": "85daf1376862aed7ef45155866b3f6fa42c17a9f4ab6d9d7c68c2f66e5c3b8e3", "licenses/inter-OFL.txt": "3b0a5fca3d17942cde889069889dedbbbd075e9b599968c82a95f4d944e9b345", "src/fonts/files/inter-cyrillic-ext-wght-normal.woff2": "3dbdfc81234bd786067d769931f1d0906c68d28680f642b5a3f2de7b46abb0fe", "src/fonts/files/inter-cyrillic-wght-normal.woff2": "1edcfd00add24ab7d3d5615c581ebcfcb05f18490679092d25ed39551dba086c", "src/fonts/files/inter-greek-ext-wght-normal.woff2": "9f4d457df581f97116a801ebbb317f42fd18c15362ac63622dcd783d757de798", "src/fonts/files/inter-greek-wght-normal.woff2": "3200c2fa36ae1ea9bf3090889e9c3fb97cab4422df551400eb46c2dca3c93ae3", "src/fonts/files/inter-latin-ext-wght-normal.woff2": "8bfb02595f5ea5b0869793008207c2b3cd9f8bebb4760c53f761c23c5d80b110", "src/fonts/files/inter-latin-wght-normal.woff2": "7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90", "src/fonts/files/inter-vietnamese-wght-normal.woff2": "b3d4ae8f6a279afbc6693def1554dfdd725aa35e3fef0ded09e227c644a858be"};
 for(const [file,sha] of Object.entries(expected)){assert.equal(crypto.createHash("sha256").update(fs.readFileSync(new URL("../"+file,import.meta.url))).digest("hex"),sha,file)}
 const css=fs.readFileSync(new URL("../src/fonts/index.css",import.meta.url),"utf8");
 assert.equal([...css.matchAll(/@font-face/g)].length,7);assert.doesNotMatch(css,/https?:|@import/);
 assert.match(fs.readFileSync(new URL("../licenses/inter-OFL.txt",import.meta.url),"utf8"),/SIL OPEN FONT LICENSE Version 1.1/);
 assert.deepEqual(fs.readFileSync(new URL("../demo/public/LICENSE-inter.txt",import.meta.url)),fs.readFileSync(new URL("../licenses/inter-OFL.txt",import.meta.url)));
});
