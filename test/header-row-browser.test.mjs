import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])for(const config of [{width:1100,touch:false},{width:951,touch:true}])test(name+' coordinated header row '+(config.touch?'touch':'desktop'),async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
   const page=await browser.newPage({viewport:{width:config.width,height:820},hasTouch:config.touch,deviceScaleFactor:1});const assertNoErrors=observe(page,origin);await page.goto(origin+'/?headerRow');
   const app=page.getByRole('button',{name:'Appearance'}),account=page.getByRole('button',{name:'Account'}),accountToolbar=page.getByRole('toolbar',{name:'Account tools'}),more=page.getByRole('button',{name:'Header More'}),generic=page.getByRole('button',{name:'Generic More'}),view=page.getByRole('button',{name:'View'}),batch=page.getByRole('button',{name:'New Batch'}),submit=page.getByRole('button',{name:'Submit'}),segments=page.getByRole('radiogroup',{name:'Apps'});
   await app.waitFor();const target=config.touch?44:36,slot=config.touch?36:28,glyph=config.touch?24:20;
   for(const b of [app,account,more,view,batch,submit])assert.equal(await b.evaluate(e=>e.offsetHeight),target);
   assert.deepEqual(await accountToolbar.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,pad:getComputedStyle(e).padding,art:e.querySelector('[data-avatar-art]').getBoundingClientRect().width,canvas:e.querySelector('[data-avatar-art]').getAttribute('viewBox'),excluded:e.querySelector('[data-avatar-art]').hasAttribute('data-lg-ignore'),native:e.hasAttribute('data-lg-toolbar')&&e.querySelector('button').hasAttribute('data-lg-toolbar-item')})),{w:target,h:target,pad:'0px',art:slot,canvas:'0 0 24 24',excluded:true,native:true});
   assert.equal((target-slot)/2,4);assert.deepEqual(await more.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,g:e.querySelector('svg').getBoundingClientRect().width})),{w:target,h:target,g:glyph});
   assert.deepEqual(await generic.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,g:e.querySelector('svg').getBoundingClientRect().width})),{w:44,h:44,g:24});
   assert.deepEqual(await segments.evaluate(e=>({outer:e.offsetHeight,pad:getComputedStyle(e).padding,items:[...e.querySelectorAll('[data-lg-segment]')].map(x=>x.offsetHeight)})),{outer:config.touch?48:36,pad:'2px',items:Array(3).fill(config.touch?44:32)});
   if(config.touch)assert.ok(await segments.evaluate(e=>[...e.querySelectorAll('[data-lg-segment]')].every(x=>x.offsetWidth>=44&&x.offsetHeight>=44)),'actual touch segments are at least 44×44');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const evidence=process.env.HEADER_GROUP_EVIDENCE_DIR;if(evidence&&name==='chromium'&&process.env.CHROMIUM_PATH){await page.waitForFunction(()=>{const e=document.querySelector('[data-lg-segmented]');return e?.hasAttribute('data-lg-entered')&&!e.hasAttribute('data-lg-fallback')},null,{timeout:15000});await page.waitForTimeout(550);await page.screenshot({path:path.join(evidence,'studio-header-'+(config.touch?'touch':'desktop')+'.png')});}
   // Native account menu: private synthetic artwork remains one mounted canvas, excluded from capture.
   await activate(page,account,config.touch);const accountMenu=page.getByRole('menu',{name:'Account'}),settings=accountMenu.getByRole('menuitem',{name:'Settings'});await settledHit(settings,{popup:true});// Native toolbar morph uses an aria-hidden, capture-excluded picture of the
   // tools; its synthetic artwork copy is allowed only inside that native proxy.
   // Verify one real mounted artwork, no additional accessible control, and an
   // entirely hidden morph picture once the actual popup is settled.
   const artwork=await page.locator('[data-avatar-art]').evaluateAll(nodes=>nodes.map(e=>{
    const proxy=e.closest('[data-lg-menu-face-proxy]'),button=e.closest('button[data-lg-toolbar-item]');
    return {real:!!button,excluded:e.hasAttribute('data-lg-ignore'),proxy:!!proxy,hidden:proxy?proxy.getAttribute('aria-hidden')==='true'&&proxy.hasAttribute('data-lg-ignore')&&getComputedStyle(proxy).pointerEvents==='none'&&Number(getComputedStyle(proxy).opacity)<=.01:false};
   }));
   assert.equal(artwork.filter(a=>a.real).length,1,JSON.stringify(artwork));assert.ok(artwork.every(a=>a.excluded&&(a.real||a.proxy&&a.hidden)),JSON.stringify(artwork));assert.equal(await account.count(),1);
   await activate(page,settings,config.touch,{popup:true});await page.getByText('Account settings',{exact:true}).waitFor();await accountMenu.waitFor({state:'detached'});assert.equal(await page.locator('[data-avatar-art]').count(),1);
   await activate(page,more,config.touch);const moreMenu=page.getByRole('menu',{name:'Header More'});await activate(page,moreMenu.getByRole('menuitem',{name:'Update'}),config.touch,{popup:true});await page.getByText('More selected',{exact:true}).waitFor();
   const iw=segments.getByRole('radio',{name:'iWatch'});await activate(page,iw,config.touch);assert.equal(await iw.getAttribute('aria-checked'),'true');await iw.focus();await page.keyboard.press('ArrowRight');assert.equal(await segments.getByRole('radio',{name:'Homestead'}).getAttribute('aria-checked'),'true');
   await activate(page,view,config.touch);await page.getByText('View clicked',{exact:true}).waitFor();await activate(page,batch,config.touch);await page.getByText('New Batch clicked',{exact:true}).waitFor();await activate(page,submit,config.touch);await page.getByText('Submit clicked',{exact:true}).waitFor();
   await app.focus();await page.keyboard.press('Enter');const appearance=page.getByRole('menu',{name:'Appearance'});await settledHit(appearance.getByRole('menuitemradio',{name:'Auto'}),{popup:true});await page.keyboard.press('Escape');assert.ok(await app.evaluate(e=>e===document.activeElement));assertNoErrors();
   console.log(name,'coordinated row',JSON.stringify({config,target,slot,glyph,segmentOuter:config.touch?48:36}));
  }finally{await browser.close()}
 });
});
