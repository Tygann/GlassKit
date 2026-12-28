import test from 'node:test';
import assert from 'node:assert/strict';
import {sizing,validateButtonOptions,resolveAssetURLs,setupMaterials} from '../src/index.mjs';
test('fixed outer/inset/content contract and safe semantic inputs',()=>{
 assert.deepEqual(sizing,{outer:44,inset:4,content:36,chevronGap:4});
 assert.equal(sizing.outer-2*sizing.inset,sizing.content);
 assert.deepEqual(validateButtonOptions({label:'Save',role:'primary'}),{role:'primary',label:'Save',accessibleLabel:'Save',type:'button'});
 assert.throws(()=>validateButtonOptions({role:'icon'}),/accessible label/i);
 assert.throws(()=>validateButtonOptions({role:'native-danger',label:'X'}),TypeError);
 assert.throws(()=>validateButtonOptions({label:'X',icon:'<img>'}),TypeError);
 assert.equal(validateButtonOptions({role:'icon',accessibleLabel:'Open settings'}).label,'');
});
test('asset allowlist only returns the five fixed same-package faces',()=>{
 const paths=resolveAssetURLs('dark',new URL('https://fixture.invalid/local/assets/'));
 assert.equal(new Set(paths).size,5);assert.ok(paths.every(path=>path.startsWith('https://fixture.invalid/local/assets/dark-')&&path.endsWith('.webp')));
 assert.throws(()=>resolveAssetURLs('../private'),TypeError);
});
test('preload readiness only commits the latest decoded light/dark selection and failure keeps fallback',async()=>{
 const root={dataset:{}},pending=[];
 const material=setupMaterials(root,{loadImage:url=>new Promise((resolve,reject)=>pending.push({url,resolve,reject}))});
 const first=material.setTheme('light');assert.equal(root.dataset.gkTheme,'light');assert.equal(root.dataset.gkReady,undefined);
 const second=material.setTheme('dark');pending.slice(5,10).forEach(p=>p.resolve());assert.equal(await second,true);assert.equal(root.dataset.gkReady,'dark');
 pending.slice(0,5).forEach(p=>p.resolve());assert.equal(await first,false);assert.equal(root.dataset.gkReady,'dark');
 const third=material.setTheme('light');pending[10].reject(new Error('offline'));pending.slice(11).forEach(p=>p.resolve());assert.equal(await third,false);assert.equal(root.dataset.gkReady,undefined);
 const fourth=material.setTheme('dark');material.destroy();pending.slice(15).forEach(p=>p.resolve());assert.equal(await fourth,false);assert.equal(root.dataset.gkReady,undefined);
});

import {whiteContrast,buildTint} from '../src/tints.mjs';
test('semantic brand register requires contrast-safe fallback and measured baked face proof',()=>{
 const proof={light:{whiteContrast:4.8,sha256:'a'.repeat(64)},dark:{whiteContrast:7.2,sha256:'b'.repeat(64)}};
 assert.ok(whiteContrast('#24446F')>=4.5);assert.ok(whiteContrast('#ffffff')<4.5);
 const css=buildTint('brand-blue',{light:'#24446F',dark:'#24548d'},proof);
 assert.ok(css.includes('data-gk-tint="brand-blue"')&&css.includes('dark-primary-brand-blue.webp'));
 assert.throws(()=>buildTint('brand-blue',{light:'#ffffff',dark:'#24548d'},proof),RangeError);
 assert.throws(()=>buildTint('brand-blue',{light:'#24446F',dark:'#24548d'},{...proof,light:{...proof.light,whiteContrast:4.4}}),RangeError);
 assert.throws(()=>buildTint('bad;value',{light:'#24446F',dark:'#24548d'},proof),TypeError);
});

test('optional semantic tint failure preserves decoded system face without claiming optional readiness',async()=>{
 const root={dataset:{}},seen=[];const materials=setupMaterials(root,{tints:['app-brand'],loadImage:async url=>{seen.push(url);if(url.includes('app-brand'))throw Error('optional face offline')}});
 assert.equal(await materials.setTheme('light'),true);assert.equal(root.dataset.gkReady,'light');assert.equal(root.dataset.gkTints,'');assert.ok(seen.some(url=>url.endsWith('light-primary-app-brand.webp')));
});
