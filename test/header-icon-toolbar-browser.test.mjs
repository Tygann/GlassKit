import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const cases=[{name:'old fine narrow',width:390,touch:false,legacy:true},{name:'old coarse narrow',width:390,touch:true,legacy:true},{name:'fine narrow',width:390,touch:false},{name:'fine compact',width:640,touch:false},{name:'coarse narrow',width:390,touch:true},{name:'coarse compact',width:640,touch:true},{name:'fine reduced zoom',width:320,touch:false,reduce:true}];
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])for(const config of cases)test(name+' compact header icon toolbar '+config.name,async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
   const page=await browser.newPage({viewport:{width:config.width,height:780},hasTouch:config.touch,deviceScaleFactor:1});
   const assertNoErrors=observe(page,origin);
   if(config.reduce)await page.emulateMedia({reducedMotion:'reduce'});
   await page.goto(origin+'/?headerGroup='+(config.legacy?'legacy':'matched'));
   const toolbar=page.getByRole('toolbar',{name:'Site controls'}),app=page.getByRole('button',{name:'Appearance'}),nav=page.getByRole('button',{name:'Navigation'}),contact=page.getByRole('button',{name:'Header contact'});
   await toolbar.waitFor();
   const pointer=await page.evaluate(()=>({coarse:matchMedia('(pointer:coarse),(any-pointer:coarse)').matches,fine:matchMedia('(pointer:fine)').matches}));
   assert.equal(pointer.coarse,config.touch,JSON.stringify(pointer));
   const expected=config.legacy?{w:98,h:50,item:44,pad:'3px',nav:23}:config.touch?{w:92,h:44,item:44,pad:'0px',nav:23}:{w:76,h:36,item:36,pad:'0px',nav:18};
   const measured=await toolbar.evaluate(e=>{const b=[...e.querySelectorAll(':scope button')],s=getComputedStyle(e),a=b[0].querySelector('svg'),n=b[1].querySelector('svg');return {w:e.offsetWidth,h:e.offsetHeight,pad:s.padding,gap:s.gap,items:b.map(x=>[x.offsetWidth,x.offsetHeight]),app:a.getBoundingClientRect().width,nav:n.getBoundingClientRect().width,viewboxes:[a.getAttribute('viewBox'),n.getAttribute('viewBox')],native:e.hasAttribute('data-lg-toolbar')&&e.hasAttribute('data-lg-surface')&&b.every(x=>x.hasAttribute('data-lg-toolbar-item')&&!x.hasAttribute('data-lg-button'))}});
   assert.deepEqual(measured,{w:expected.w,h:expected.h,pad:expected.pad,gap:'4px',items:[[expected.item,expected.item],[expected.item,expected.item]],app:20,nav:expected.nav,viewboxes:['0 0 24 24','0 0 24 24'],native:true});
   assert.equal(await contact.evaluate(e=>e.offsetHeight),config.touch?44:36);
   if(!config.legacy)assert.equal(await contact.evaluate(e=>e.offsetHeight),measured.h,'matched standalone header CTA and toolbar face');
   assert.equal(await page.getByRole('button',{name:'Explore'}).evaluate(e=>e.offsetHeight),44);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const evidence=process.env.HEADER_GROUP_EVIDENCE_DIR;
   const prefix=name+'-'+config.name.replaceAll(' ','-');
   const shot=async label=>{if(evidence){await page.waitForTimeout(550);await page.screenshot({path:path.join(evidence,prefix+'-'+label+'.png')});}};
   if(evidence&&name==='chromium'&&process.env.CHROMIUM_PATH){await page.waitForFunction(()=>{const e=document.querySelector('[data-lg-toolbar]');return e?.hasAttribute('data-lg-entered')&&!e.hasAttribute('data-lg-fallback')&&[...document.querySelectorAll('[data-lg-canvas]')].some(c=>c.width>1&&c.height>1)},null,{timeout:15000});}
   if(!config.touch)await page.mouse.move(8,8);
   await shot('idle');
   if(!config.touch){const b=await nav.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await shot('hover');assert.deepEqual(await toolbar.evaluate(e=>[e.offsetWidth,e.offsetHeight]),[expected.w,expected.h]);await page.mouse.move(8,8);await shot('leave');}
   // True native toolbar keyboard traversal, not a second synthetic control.
   await app.focus();await page.keyboard.press('ArrowRight');assert.ok(await nav.evaluate(e=>document.activeElement===e));await page.keyboard.press('ArrowLeft');assert.ok(await app.evaluate(e=>document.activeElement===e));await page.keyboard.press('End');assert.ok(await nav.evaluate(e=>document.activeElement===e));await page.keyboard.press('Home');assert.ok(await app.evaluate(e=>document.activeElement===e));
   if(config.reduce){await page.addStyleTag({content:'html{font-size:200%}'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await toolbar.evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}));}
   await activate(page,app,config.touch);
   const appearance=page.getByRole('menu',{name:'Appearance'}),auto=appearance.getByRole('menuitemradio',{name:'Auto'});await settledHit(auto,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});assert.equal(await auto.getAttribute('aria-checked'),'true');assert.equal(await appearance.evaluate(e=>e.offsetWidth),156);assert.equal(await appearance.evaluate(e=>e.offsetHeight),120);assert.ok(await appearance.evaluate(e=>{const r=e.getBoundingClientRect();return e.hasAttribute('data-lg-surface')&&r.left>=7&&r.right<=innerWidth-7}));await shot('appearance');
   await activate(page,appearance.getByRole('menuitemradio',{name:'Light'}),config.touch,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});await page.getByText('Appearance Light',{exact:true}).waitFor();assert.equal(await app.getAttribute('aria-expanded'),'false');assert.equal(await app.locator('[data-glasskit-appearance-glyph]').getAttribute('data-mode'),'light');
   await app.focus();await page.keyboard.press('ArrowDown');const light=appearance.getByRole('menuitemradio',{name:'Light'});await settledHit(light,{popup:true});assert.equal(await light.getAttribute('aria-checked'),'true');await page.keyboard.press('Escape');assert.ok(await app.evaluate(e=>e===document.activeElement));
   // Navigation remains a normal, separately controlled native menu with original clear-header offset.
   await activate(page,nav,config.touch);const navigation=page.getByRole('menu',{name:'Site navigation'}),explore=navigation.getByRole('menuitem',{name:'Explore'});await settledHit(explore,{popup:true});assert.equal(await navigation.evaluate(e=>e.offsetWidth),192);assert.ok(await navigation.evaluate(e=>{const r=e.getBoundingClientRect(),h=document.querySelector('.fixture-header').getBoundingClientRect();return e.hasAttribute('data-lg-surface')&&r.top>=h.bottom-1&&r.left>=7&&r.right<=innerWidth-7}));await shot('navigation');
   await activate(page,explore,config.touch,{popup:true});await page.getByText('Navigation Explore',{exact:true}).waitFor();assert.equal(await nav.getAttribute('aria-expanded'),'false');
   await nav.focus();await page.keyboard.press('Enter');await settledHit(navigation.getByRole('menuitem',{name:'Explore'}),{popup:true});await page.keyboard.press('Escape');assert.ok(await nav.evaluate(e=>e===document.activeElement));
   await activate(page,contact,config.touch);await page.getByText('Header contact clicked',{exact:true}).waitFor();
   assert.deepEqual(await toolbar.evaluate(e=>[e.offsetWidth,e.offsetHeight]),[expected.w,expected.h]);assertNoErrors();
   console.log(name,'header group proof',JSON.stringify({config,pointer,measured,render:await toolbar.evaluate(e=>({entered:e.hasAttribute('data-lg-entered'),fallback:e.hasAttribute('data-lg-fallback')}))}));
  }finally{await browser.close()}
 });
});
