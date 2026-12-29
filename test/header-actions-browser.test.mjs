import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const cases=[{name:'old desktop',width:1100,touch:false,legacy:true},{name:'desktop',width:1100,touch:false},{name:'touch narrow',width:390,touch:true},{name:'fine reduced zoom',width:320,touch:false,reduce:true}];
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])for(const config of cases)test(name+' independent header actions '+config.name,async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
   const page=await browser.newPage({viewport:{width:config.width,height:780},hasTouch:config.touch,deviceScaleFactor:1});
   const assertNoErrors=observe(page,origin);if(config.reduce)await page.emulateMedia({reducedMotion:'reduce'});
   await page.goto(origin+'/?headerActions='+(config.legacy?'legacy':'matched'));
   const app=page.getByRole('button',{name:'Appearance'}),contact=page.getByRole('button',{name:'Header contact'}),nav=page.getByRole('navigation',{name:'Primary navigation'});
   await app.waitFor();const expectedGap=config.legacy?20:8,expectedHeight=config.touch?44:36;
   const geometry=async()=>nav.evaluate(e=>{const [a,b]=[...e.querySelectorAll('button')],ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),w=e.querySelector('[data-fixture-header-actions]'),links=[...e.querySelectorAll('a')],r=links.map(link=>link.getBoundingClientRect()),s=w&&getComputedStyle(w);return{gap:br.left-ar.right,heights:[a.offsetHeight,b.offsetHeight],appearanceWidth:a.offsetWidth,navGap:getComputedStyle(e).gap,textGap:r.length===2?r[1].left-r[0].right:null,textToControls:r.length===2?ar.left-r[1].right:null,neutral:w?{authoredDisplay:w.style.display,computedDisplay:s.display,align:s.alignItems,gap:s.gap,material:!!w.closest('[data-lg-surface],[data-lg-toolbar],[data-lg-group]')}:null,independent:[a,b].every(x=>x.hasAttribute('data-lg-button')&&x.hasAttribute('data-lg-surface')&&!x.closest('[data-lg-toolbar],[data-lg-group]'))}});
   const initial=await geometry();assert.ok(Math.abs(initial.gap-expectedGap)<.1,JSON.stringify(initial));assert.deepEqual(initial.heights,[expectedHeight,expectedHeight]);assert.equal(initial.appearanceWidth,expectedHeight);assert.equal(initial.navGap,'20px');assert.equal(initial.independent,true);
   if(config.width>760){assert.ok(Math.abs(initial.textGap-20)<.1,JSON.stringify(initial));assert.ok(Math.abs(initial.textToControls-20)<.1,JSON.stringify(initial));}
   assert.deepEqual(initial.neutral,config.legacy?null:{authoredDisplay:'inline-flex',computedDisplay:'flex',align:'center',gap:'8px',material:false});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(config.reduce){await page.addStyleTag({content:'html{font-size:200%}'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));const real=await nav.evaluate(e=>[...e.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.width>0}));assert.deepEqual(real,[true,true]);}
   const evidence=process.env.HEADER_GROUP_EVIDENCE_DIR,prefix=name+'-independent-'+config.name.replaceAll(' ','-');const shot=async label=>{if(evidence){await page.waitForTimeout(550);await page.screenshot({path:path.join(evidence,prefix+'-'+label+'.png')});}};
   if(evidence&&name==='chromium'&&process.env.CHROMIUM_PATH){await page.waitForFunction(()=>[...document.querySelectorAll('[data-fixture-text-nav] button')].every(e=>e.hasAttribute('data-lg-entered')&&!e.hasAttribute('data-lg-fallback')),null,{timeout:15000});}
   if(!config.touch)await page.mouse.move(8,8);await shot('idle');
   // Neutral layout does not introduce toolbar arrow-navigation/selection; native button Tab order remains.
   if(config.width>760){await page.getByRole('link',{name:'Apps'}).focus();await page.keyboard.press('Tab');assert.ok(await page.getByRole('link',{name:'About'}).evaluate(e=>document.activeElement===e));await page.keyboard.press('Tab');assert.ok(await app.evaluate(e=>document.activeElement===e));await page.keyboard.press('Tab');assert.ok(await contact.evaluate(e=>document.activeElement===e));}
   await activate(page,app,config.touch);const menu=page.getByRole('menu',{name:'Appearance'});await settledHit(menu.getByRole('menuitemradio',{name:'Auto'}),{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});await shot('menu');
   await activate(page,menu.getByRole('menuitemradio',{name:'Light'}),config.touch,{popup:true});await page.getByText('Appearance Light',{exact:true}).waitFor();await app.focus();await page.keyboard.press('Enter');await settledHit(menu.getByRole('menuitemradio',{name:'Light'}),{popup:true});await page.keyboard.press('Escape');assert.ok(await app.evaluate(e=>e===document.activeElement));
   await activate(page,contact,config.touch);await page.getByText('Header contact clicked',{exact:true}).waitFor();assert.ok(Math.abs((await geometry()).gap-expectedGap)<.1);assertNoErrors();
   console.log(name,'independent header proof',JSON.stringify({config,initial,render:await app.evaluate(e=>({entered:e.hasAttribute('data-lg-entered'),fallback:e.hasAttribute('data-lg-fallback')}))}));
  }finally{await browser.close()}
 });
});
