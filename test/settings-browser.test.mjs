import test from 'node:test';
import assert from 'node:assert/strict';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])test(name+' inline settings value stays plain while stock glass radio popup remains accessible',async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
   for(const config of [{width:1440,height:844,touch:false},{width:390,height:844,touch:true},{width:320,height:600,touch:true}]){
    const page=await browser.newPage({viewport:{width:config.width,height:config.height},hasTouch:config.touch});
    const assertNoErrors=observe(page,origin);
    try{
     if(config.width===320)await page.emulateMedia({reducedMotion:'reduce'});
     await page.goto(origin+'/?settings');
     const trigger=page.getByRole('button',{name:'App theme: System',exact:true});await trigger.waitFor();
     const row=page.locator('[data-fixture-row]'),otherRow=page.locator('[data-other-row]');
     const metrics=await trigger.evaluate(e=>{const s=getComputedStyle(e),g=e.querySelector('[data-glasskit-inline-picker-chevron]');return {h:e.offsetHeight,w:e.offsetWidth,bg:s.backgroundColor,shadow:s.boxShadow,border:s.borderTopWidth,g:g.getBoundingClientRect().width,glass:e.hasAttribute('data-lg-button')||e.hasAttribute('data-lg-surface')||!!e.querySelector('[data-lg-canvas]'),select:e.hasAttribute('data-lg-select-trigger'),value:e.querySelector('[data-glasskit-inline-picker-value]').textContent}});
     assert.equal(metrics.h,28);assert.ok(metrics.w>=44&&metrics.w<112,JSON.stringify(metrics));assert.equal(metrics.g,14);assert.equal(metrics.glass,false);assert.equal(metrics.select,false);assert.equal(metrics.shadow,'none');assert.equal(metrics.border,'0px');assert.ok(['rgba(0, 0, 0, 0)','transparent'].includes(metrics.bg));assert.equal(metrics.value,'System');
     assert.ok(Math.abs(await row.evaluate(e=>e.offsetHeight)-await otherRow.evaluate(e=>e.offsetHeight))<=1,'ordinary settings row height is not inflated');
     assert.equal(await trigger.getAttribute('aria-haspopup'),'menu');
     assert.equal(await trigger.getAttribute('aria-expanded'),'false');
     // Verify the actual outer row forwards a real choice action to its native button.
     await activate(page,row.getByText('Theme',{exact:true}),config.touch);
     const popup=page.getByRole('menu',{name:'App theme'});
     const system=popup.getByRole('menuitemradio',{name:'System'});await settledHit(system,{popup:true});
     assert.equal(await system.getAttribute('aria-checked'),'true');
     assert.equal(await trigger.getAttribute('aria-expanded'),'true');
     assert.ok(await popup.evaluate(e=>e.hasAttribute('data-lg-menu-popup')&&e.hasAttribute('data-lg-surface')&&e.closest('#settings-dialog')),'genuine native Menu within the existing modal');
     const check=await system.evaluate(e=>{const mark=e.querySelector('[data-lg-menu-check]'),label=e.querySelector('[data-lg-menu-label]');return{leading:mark.getBoundingClientRect().right<label.getBoundingClientRect().left,trailing:!!e.querySelector('[data-lg-select-check]'),h:e.offsetHeight}});
     assert.deepEqual(check,{leading:true,trailing:false,h:36});
     const disabled=popup.getByRole('menuitemradio',{name:'Reserved'});assert.equal(await disabled.getAttribute('aria-disabled'),'true');
     const light=popup.getByRole('menuitemradio',{name:'Light'});await activate(page,light,config.touch,{popup:true});
     await page.getByText('Selected light; changes 1',{exact:true}).waitFor();
     const lightTrigger=page.getByRole('button',{name:'App theme: Light',exact:true});
     assert.equal(await lightTrigger.getAttribute('aria-expanded'),'false');
     // Same choice closes natively but cannot submit a duplicate change.
     await activate(page,lightTrigger,config.touch);
     await activate(page,popup.getByRole('menuitemradio',{name:'Light'}),config.touch,{popup:true});
     await page.getByText('Selected light; changes 1',{exact:true}).waitFor();assert.equal(await lightTrigger.getAttribute('aria-expanded'),'false');
     // Keyboard navigation, checked state and focus reconstitution.
     await lightTrigger.focus();await page.keyboard.press('ArrowDown');
     await settledHit(popup.getByRole('menuitemradio',{name:'System'}),{popup:true});
     assert.ok(await popup.getByRole('menuitemradio',{name:'System'}).evaluate(e=>document.activeElement===e));
     await page.keyboard.press('ArrowDown');assert.ok(await popup.getByRole('menuitemradio',{name:'Light'}).evaluate(e=>document.activeElement===e));
     await page.keyboard.press('ArrowDown');assert.ok(await popup.getByRole('menuitemradio',{name:'Dark'}).evaluate(e=>document.activeElement===e));
     await page.keyboard.press('ArrowDown');assert.ok(await popup.getByRole('menuitemradio',{name:'System'}).evaluate(e=>document.activeElement===e),'disabled row skipped');
     await page.keyboard.press('End');assert.ok(await popup.getByRole('menuitemradio',{name:'Dark'}).evaluate(e=>document.activeElement===e));
     await page.keyboard.press('Enter');await page.getByText('Selected dark; changes 2',{exact:true}).waitFor();
     const darkTrigger=page.getByRole('button',{name:'App theme: Dark',exact:true});assert.ok(await darkTrigger.evaluate(e=>document.activeElement===e));
     await darkTrigger.focus();await page.keyboard.press('Enter');await settledHit(popup.getByRole('menuitemradio',{name:'Dark'}),{popup:true});assert.equal(await popup.getByRole('menuitemradio',{name:'Dark'}).getAttribute('aria-checked'),'true');await page.keyboard.press('Escape');assert.ok(await darkTrigger.evaluate(e=>document.activeElement===e));assert.equal(await darkTrigger.getAttribute('aria-expanded'),'false');
     await activate(page,page.getByRole('button',{name:'Disable picker'}),config.touch);assert.equal(await darkTrigger.isDisabled(),true);
     await activate(page,row.getByText('Theme',{exact:true}),config.touch);assert.equal(await darkTrigger.getAttribute('aria-expanded'),'false');assert.equal(await page.getByText('Selected dark; changes 2',{exact:true}).count(),1);
     // Standalone native Select remains a glass combobox/listbox with its trailing mark.
     const stock=page.getByRole('combobox',{name:'Standalone select'});assert.ok(await stock.evaluate(e=>e.hasAttribute('data-lg-select-trigger')&&e.hasAttribute('data-lg-button')));
     await activate(page,stock,config.touch);
     const stockOption=page.getByRole('option',{name:'One'});await settledHit(stockOption,{popup:true});
     assert.ok(await stockOption.evaluate(e=>{const mark=e.querySelector('[data-lg-select-check]'),label=e.querySelector('[data-lg-menu-label]');return !!mark&&mark.getBoundingClientRect().left>=label.getBoundingClientRect().left;}));
     await page.keyboard.press('Escape');
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     if(config.width===320){assert.ok(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));await page.addStyleTag({content:'html{font-size:200%}'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await row.evaluate(e=>e.getBoundingClientRect().right<=innerWidth));}
     console.log(name,'inline settings',JSON.stringify({config,metrics,check}));
     assertNoErrors();
    }finally{await page.close()}
   }
  }finally{await browser.close()}
 });
});

test('chromium inline picker focus and actual radio choice work with forced colors and reduced motion',async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine('chromium',chromium);
  try{
   const page=await browser.newPage({viewport:{width:390,height:844}});
   const assertNoErrors=observe(page,origin);await page.emulateMedia({forcedColors:'active',reducedMotion:'reduce'});await page.goto(origin+'/?settings');
   assert.ok(await page.evaluate(()=>matchMedia('(forced-colors: active)').matches&&matchMedia('(prefers-reduced-motion: reduce)').matches));
   const trigger=page.getByRole('button',{name:'App theme: System',exact:true});await trigger.focus();
   assert.ok(await trigger.evaluate(e=>document.activeElement===e&&!e.hasAttribute('data-lg-button')&&getComputedStyle(e).outlineStyle!=='none'),'plain button preserves real focus indicator');
   await page.keyboard.press('Enter');const popup=page.getByRole('menu',{name:'App theme'}),system=popup.getByRole('menuitemradio',{name:'System'});await settledHit(system,{popup:true});assert.equal(await system.getAttribute('aria-checked'),'true');
   assert.ok(await system.evaluate(e=>document.activeElement===e&&!!e.querySelector('[data-lg-menu-check]')));
   await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await page.getByText('Selected light; changes 1',{exact:true}).waitFor();
   assert.ok(await page.getByRole('button',{name:'App theme: Light',exact:true}).evaluate(e=>document.activeElement===e));assertNoErrors();
  }finally{await browser.close()}
 });
});
