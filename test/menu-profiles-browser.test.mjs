import test from 'node:test';
import assert from 'node:assert/strict';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const longLabel='Example comparison export with an exceptionally long localized filename that must remain available as a full accessible label';
const geometry=popup=>popup.evaluate(e=>{
 const p=e.getBoundingClientRect(),content=e.querySelector('[data-lg-menu-content]');
 return {w:e.offsetWidth,x:p.x,right:p.right,viewport:innerWidth,native:e.hasAttribute('data-lg-surface'),font:getComputedStyle(e).fontSize,contentW:content.clientWidth,scrollW:content.scrollWidth,
  rows:[...content.querySelectorAll(':scope > [data-lg-menu-item],:scope > [data-lg-menu-submenu] > [data-lg-menu-item]')].map(row=>{
   const s=getComputedStyle(row),label=row.querySelector('[data-lg-menu-label]'),check=row.querySelector('[data-lg-menu-check]');return {name:label.textContent,role:row.getAttribute('role'),h:row.offsetHeight,start:s.paddingInlineStart,end:s.paddingInlineEnd,check:!!check,checked:row.getAttribute('aria-checked'),mark:!!check?.querySelector('path'),chevron:!!row.querySelector('[data-lg-menu-chevron]'),checkStart:check?Math.round(check.getBoundingClientRect().left-row.getBoundingClientRect().left):null,scroll:label.scrollWidth,client:label.clientWidth};
  }),headings:[...content.querySelectorAll('[data-lg-menu-heading]')].map(x=>[getComputedStyle(x).paddingInlineStart,getComputedStyle(x).paddingInlineEnd])};
});
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])for(const config of [
 {kind:'desktop',width:1100,height:820,touch:false,menus:['More Actions','Downloads','View','Mixed options','Submenu options','Appearance']},
 {kind:'touch',width:390,height:820,touch:true,menus:['More Actions','View','Submenu options']},
 {kind:'large',width:320,height:650,touch:false,menus:['Downloads','View']}
])test(name+' native semantic menu profiles '+config.kind,async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
   const page=await browser.newPage({viewport:{width:config.width,height:config.height},hasTouch:config.touch,deviceScaleFactor:1});
   const clean=observe(page,origin);
   if(config.kind==='large')await page.emulateMedia({reducedMotion:'reduce'});
   await page.goto(origin+'/?menuProfiles&profile=action-fit'+(config.kind==='large'?'&large&long':'')+(config.touch?'&dark':''));
   if(config.kind==='large')await page.addStyleTag({content:'html{font-size:200%}'});
   for(const menu of config.menus){
    const trigger=page.getByRole('button',{name:menu,exact:true}),radio=menu==='View'||menu==='Appearance';
    await activate(page,trigger,config.touch);
    const popup=page.getByRole('menu',{name:menu,exact:true}),first=popup.getByRole(radio?'menuitemradio':'menuitem').first();
    await settledHit(first,{popup:true});
    // Local genuine-renderer proof, ordinary hosted browsers retain native fallback support.
    if(name==='chromium'&&process.env.CHROMIUM_PATH)await page.waitForFunction(label=>{
     const e=document.querySelector('[role=menu][aria-label="'+label+'"]');return e?.hasAttribute('data-lg-entered')&&!e.hasAttribute('data-lg-fallback')
    },menu,{timeout:15000});
    const a=await geometry(popup),action=['More Actions','Downloads'].includes(menu);
    assert.ok(a.native&&a.x>=7&&a.right<=a.viewport-7,JSON.stringify(a));
    assert.ok(a.scrollW<=a.contentW+1&&a.rows.every(r=>r.h>=36&&r.scroll<=r.client+1),JSON.stringify(a));
    if(config.kind==='large')assert.equal(a.font,'30px');
    if(action){
     assert.ok(a.rows.every(r=>r.role==='menuitem'&&!r.check&&r.start==='16px'&&r.end==='16px'),JSON.stringify(a));
     assert.ok(a.headings.every(([start,end])=>start==='16px'&&end==='16px'));
    }
    if(menu==='View'||menu==='Mixed options'||menu==='Appearance'){
     assert.ok(a.rows.every(r=>r.start==='38px'&&!r.chevron),JSON.stringify(a));
     const radios=a.rows.filter(r=>r.role==='menuitemradio'||r.role==='menuitemcheckbox');
     assert.ok(radios.every(r=>r.check&&r.checkStart===12&&(r.checked==='true')===r.mark),JSON.stringify(a));
     assert.ok(radios.some(r=>r.mark)&&radios.some(r=>!r.mark));
     assert.ok(a.headings.every(([start,end])=>start==='38px'&&end==='38px'));
     if(menu==='Mixed options'){const check=popup.getByRole('menuitemcheckbox',{name:'Include exports'});assert.equal(await check.getAttribute('aria-checked'),'true');await activate(page,check,config.touch,{popup:true});assert.equal(await check.getAttribute('aria-checked'),'false');assert.equal(await trigger.getAttribute('aria-expanded'),'true');}
    }
    if(menu==='Appearance')assert.equal(a.w,156);
    else if(menu==='Submenu options'){
     assert.equal(a.w,256);assert.equal(a.rows.filter(r=>r.chevron).length,1);
     assert.ok(a.rows.every(r=>r.start==='16px'&&!r.check));
    }else{
     assert.ok(a.rows.every(r=>!r.chevron));
     if(config.kind!=='large')assert.ok(a.w>100&&a.w<256,JSON.stringify(a));
    }
    if(config.kind==='large'&&menu==='Downloads'){
     const item=popup.getByRole('menuitem',{name:longLabel,exact:true});assert.equal(await item.count(),1);
     assert.equal(await item.getAttribute('data-lg-label'),longLabel);
     assert.ok(await item.evaluate(e=>{
      const l=e.querySelector('[data-lg-menu-label]'),child=l.firstElementChild,r=document.createRange();r.selectNodeContents(child);
      return getComputedStyle(child).whiteSpace==='normal'&&e.offsetHeight>100&&l.scrollWidth<=l.clientWidth+1&&l.scrollHeight===l.clientHeight&&r.getClientRects().length>3
     }),'long label wraps without clipped glyphs');
     await first.focus();await page.keyboard.press('e');assert.ok(await item.evaluate(e=>document.activeElement===e),'native typeahead finds full long label');
     await page.keyboard.press('Enter');await page.locator('output').filter({hasText:longLabel}).waitFor();
     continue;
    }
    if(menu==='Submenu options'){
     const sub=popup.getByRole('menuitem',{name:'More options'});await sub.focus();await page.keyboard.press('ArrowRight');
     const nested=page.getByRole('menuitem',{name:'Nested command'});await settledHit(nested,{popup:true});
     assert.equal(await nested.evaluate(e=>e.closest('[data-lg-menu-popup]').offsetWidth),a.w,'stack retains native parent width');
     await page.keyboard.press('Escape');await page.keyboard.press('Escape');
     assert.equal(await trigger.getAttribute('aria-expanded'),'false');continue;
    }
    await first.focus();await page.keyboard.press('End');await page.keyboard.press('Home');assert.ok(await first.evaluate(e=>document.activeElement===e));
    if(menu==='More Actions'){
     const verify=popup.getByRole('menuitem',{name:'Verify Connection'});await page.keyboard.press('v');assert.ok(await verify.evaluate(e=>document.activeElement===e),'native typeahead uses explicit wrapped label');
    }
    await page.keyboard.press('Escape');assert.equal(await trigger.getAttribute('aria-expanded'),'false');assert.ok(await trigger.evaluate(e=>document.activeElement===e));
    if(['More Actions','View'].includes(menu)&&config.kind!=='large'){
     await activate(page,trigger,config.touch);const item=page.getByRole('menu',{name:menu,exact:true}).getByRole(radio?'menuitemradio':'menuitem',{name:radio?'App Store':'Verify Connection',exact:true});
     await activate(page,item,config.touch,{popup:true});
     await page.locator('output').filter({hasText:radio?'View App Store':'Verify Connection'}).waitFor();assert.equal(await trigger.getAttribute('aria-expanded'),'false');
     if(radio){await activate(page,trigger,config.touch);const selected=page.getByRole('menu',{name:menu,exact:true}).getByRole('menuitemradio',{name:'App Store'});assert.equal(await selected.getAttribute('aria-checked'),'true');await page.keyboard.press('Escape');}
    }
    const evidence=process.env.HEADER_GROUP_EVIDENCE_DIR;if(evidence&&name==='chromium')console.log(name,config.kind,menu,JSON.stringify({w:a.w,viewport:a.viewport,rows:a.rows.map(r=>[r.name,r.h,r.start])}));
   }
   clean();
  }finally{await browser.close()}
 });
});
