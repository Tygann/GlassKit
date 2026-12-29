import test from 'node:test';
import assert from 'node:assert/strict';
import * as vanilla from '@tygann/glasskit';
import * as upstream from '@moerat/liquid-glass';
import * as react from '@tygann/glasskit/react';
import * as upstreamReact from '@moerat/liquid-glass/react';
import fs from 'node:fs';
import crypto from 'node:crypto';
test('all vanilla and React exports are the identical upstream objects',()=>{
 assert.deepEqual(Object.keys(vanilla),Object.keys(upstream));assert.deepEqual(Object.keys(react),Object.keys(upstreamReact));
 for(const k of Object.keys(upstream))assert.equal(vanilla[k],upstream[k]);
 for(const k of Object.keys(upstreamReact))assert.equal(react[k],upstreamReact[k]);
 for(const name of ['GlassScene','GlassSurface','GlassActionSheet','GlassPopover','GlassMorph','GlassPageControl','GlassButton','GlassMenu','GlassSelect','GlassSearchField','GlassComposer','GlassNotice','GlassSlider','GlassSwitch','GlassToolbar','GlassTabBar'])assert.equal(typeof react[name],'function',name);
 assert.equal(typeof vanilla.createGlassScene,'function');
});
test('exact pinned upstream artifact integrity and license, no first-party renderer',()=>{
 const blob=fs.readFileSync(new URL('../upstream/moerat-liquid-glass-0.1.0-ba3c57d7.tgz',import.meta.url));
 assert.equal(crypto.createHash('sha512').update(blob).digest('base64'),'F0vMaKI8yQDjKTzF43LafOKBrADaShiX7sKmwKOWmwEw2frlAmAWZyBrPZ10Xukk3oG5SYGppQ8FW8v2PWCVEw==');
 assert.match(fs.readFileSync(new URL('../licenses/moerat-MIT.txt',import.meta.url),'utf8'),/Respring/);
 assert.equal(fs.readFileSync(new URL('../src/index.mjs',import.meta.url),'utf8').trim(),"export * from '@moerat/liquid-glass';");
 assert.equal(fs.readFileSync(new URL('../src/react.mjs',import.meta.url),'utf8').trim(),"export * from '@moerat/liquid-glass/react';");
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
 assert.deepEqual(t,{touchToolbar:{'--lg-toolbar-item-size':'44px'},touchButton:{'--lg-button-height':'44px'},touchSegmented:{'--lg-segment-height':'44px'},compactButton:{'--lg-button-height':'32px','--lg-button-padding':'14px'}});
 assert.ok(Object.isFrozen(t));for(const x of Object.values(t))assert.ok(Object.isFrozen(x));
 for(const [key,theme] of Object.entries(t)){const values=new Map([['color','red']]);const host={style:{setProperty(k,v){values.set(k,v)}}};
 apply(host,key);apply(host,theme);assert.deepEqual(Object.fromEntries(values),{color:'red',...theme});}
 assert.throws(()=>apply({style:{setProperty(){}}},'unknown'),TypeError);
 assert.throws(()=>apply({style:{setProperty(){}}},{'--lg-toolbar-padding':'0px'}),TypeError);
});
