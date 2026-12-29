import test from 'node:test';
import assert from 'node:assert/strict';
import {withFixture,launchEngine,observe,settledHit,activate} from './v024-test-server.mjs';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

const headerSizes=[
 {name:'desktop',width:1440,height:844,touch:false,grouped:false,expected:36},
 {name:'mobile standalone',width:390,height:844,touch:true,grouped:false,expected:44},
 {name:'mobile grouped',width:390,height:844,touch:true,grouped:true,expected:44},
 {name:'wide touch',width:951,height:755,touch:true,grouped:false,expected:44},
 {name:'narrow at 200% text zoom',width:320,height:600,touch:false,grouped:false,expected:44}
];
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])for(const config of headerSizes)test(name+' shared header pair and native Appearance menu: '+config.name,async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine(name,engine);
  try{
    const page=await browser.newPage({viewport:{width:config.width,height:config.height},hasTouch:config.touch});
    const assertNoErrors=observe(page,origin);
    try{
     if(config.width===320){await page.emulateMedia({reducedMotion:'reduce'});}
     await page.goto(origin+(config.grouped?'/?grouped':'/'));
     const app=page.getByRole('button',{name:'Appearance',exact:true}),contact=page.getByRole('button',{name:'Contact',exact:true});
     await app.waitFor();
     const measures=await app.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,g:e.querySelector('[data-glasskit-appearance-glyph]').getBoundingClientRect().width,half:!!e.querySelector('[data-auto-half]'),hidden:e.querySelector('svg')?.getAttribute('aria-hidden')}));
     const contactBox=await contact.evaluate(e=>({h:e.offsetHeight,pad:getComputedStyle(e).padding}));
     assert.deepEqual(measures,{w:config.expected,h:config.expected,g:20,half:true,hidden:'true'});
     assert.deepEqual(contactBox,{h:config.expected,pad:config.expected===36?'0px 14px':'0px 10px'});
     assert.equal(await page.getByRole('button',{name:'Explore'}).evaluate(e=>e.offsetHeight),44);
     const more=page.getByRole('button',{name:'More actions'});
     assert.deepEqual(await more.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,g:e.querySelector('svg').getBoundingClientRect().width})),{w:44,h:44,g:24});
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'header must fit narrow screen');
     if(config.grouped)assert.deepEqual(await page.getByRole('toolbar',{name:'Header controls'}).evaluate(e=>({h:e.offsetHeight,pad:getComputedStyle(e).padding})),{h:50,pad:'3px'},'real grouped toolbar inset retained');
     const anchor=await app.evaluate((e,grouped)=>{const a=grouped?e.closest('[data-lg-toolbar]'):e,r=a.getBoundingClientRect();return {top:r.top,left:r.left,right:r.right};},config.grouped);
     await activate(page,app,config.touch);
     const popup=page.getByRole('menu',{name:'Appearance'});
     const auto=popup.getByRole('menuitemradio',{name:'Auto'});
     await auto.waitFor();
     const hit=await settledHit(auto,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});
     assert.equal(await auto.getAttribute('aria-checked'),'true');
     assert.equal(await app.getAttribute('aria-expanded'),'true');
     assert.ok(await popup.evaluate(e=>e.hasAttribute('data-lg-menu-popup')&&e.hasAttribute('data-lg-surface')),'actual stock menu panel');
     const panel=await popup.evaluate(e=>({w:e.offsetWidth,h:e.offsetHeight,top:e.getBoundingClientRect().top,right:e.getBoundingClientRect().right,row:e.style.getPropertyValue('--lg-menu-row'),widthVar:e.style.getPropertyValue('--lg-menu-width')}));
     assert.equal(panel.w,156);assert.equal(panel.h,120);assert.equal(panel.row,'36px');assert.equal(panel.widthVar,'156px');
     assert.ok(Math.abs(panel.top-Math.max(8,anchor.top))<=2,JSON.stringify({panel,anchor}));assert.ok(panel.right<=config.width-7);
     for(const label of ['Auto','Light','Dark']){
      const row=popup.getByRole('menuitemradio',{name:label});
      assert.deepEqual(await row.evaluate(e=>({h:e.offsetHeight,font:getComputedStyle(e).fontSize,line:getComputedStyle(e).lineHeight,glyph:getComputedStyle(e.querySelector('[data-glasskit-appearance-glyph]')).width})),{h:36,font:'15px',line:'20px',glyph:'16px'});
     }
     const light=popup.getByRole('menuitemradio',{name:'Light'});
     await activate(page,light,config.touch,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});
     await page.getByText('Appearance Light',{exact:true}).waitFor();
     assert.equal(await app.getAttribute('aria-expanded'),'false');
     assert.equal(await app.locator('[data-glasskit-appearance-glyph]').getAttribute('data-mode'),'light');
     // Real keyboard entry and return focus; the selected value remains accessible.
     await app.focus();await page.keyboard.press('Enter');
     const selected=popup.getByRole('menuitemradio',{name:'Light'});
     await settledHit(selected,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});
     assert.equal(await selected.getAttribute('aria-checked'),'true');
     await page.keyboard.press('Escape');
     assert.equal(await app.getAttribute('aria-expanded'),'false');assert.ok(await app.evaluate(e=>document.activeElement===e));
     await activate(page,contact,config.touch);await page.getByText('Contact clicked',{exact:true}).waitFor();
     if(config.width===1440){
      await activate(page,more,config.touch);
      const generic=page.getByRole('menu',{name:'More actions'}),command=generic.getByRole('menuitem',{name:'Command with its original width'});
      await settledHit(command,{popup:true});
      assert.equal(await generic.evaluate(e=>e.offsetWidth),256,'generic command Menu remains native width');
      await activate(page,command,false,{popup:true});await page.getByText('Command clicked',{exact:true}).waitFor();
     }
     if(config.width===320){
      assert.ok(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
      await page.addStyleTag({content:'html{font-size:200%}'});
      // Assert document reflow and every real content/control box independently.
      // The stock scene intentionally paints aria-hidden optical canvases beyond
      // the control, and the upstream example's viewport boundary contains them.
      const layout=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth,overflow:[...document.querySelectorAll('*')].map(e=>({tag:e.tagName,canvas:e.hasAttribute('data-lg-canvas')&&e.getAttribute('aria-hidden')==='true',id:e.id,cls:typeof e.className==='string'?e.className:'',right:e.getBoundingClientRect().right,left:e.getBoundingClientRect().left,w:e.getBoundingClientRect().width,scroll:e.scrollWidth})).filter(r=>r.w>0&&(r.right>innerWidth+.1||r.left<-.1))}));
      assert.deepEqual(layout.overflow.filter(x=>!x.canvas),[],JSON.stringify(layout));
      assert.ok(layout.scroll<=layout.viewport,JSON.stringify(layout));
      const textBounds=await page.evaluate(()=>{const walker=document.createTreeWalker(document.querySelector('#root'),NodeFilter.SHOW_TEXT),bounds=[];while(walker.nextNode()){const node=walker.currentNode;if(!node.textContent.trim()||!node.parentElement.closest('.fixture-header,.examples'))continue;const range=document.createRange();range.selectNodeContents(node);bounds.push({text:node.textContent,rects:[...range.getClientRects()].filter(r=>r.width>0).map(r=>({left:r.left,right:r.right}))})}return bounds});
      assert.ok(textBounds.every(x=>x.rects.every(r=>r.left>=-.1&&r.right<=config.width+.1)),JSON.stringify(textBounds));
      assert.ok(await app.evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.width>0;}));
      await activate(page,app,config.touch);
      await activate(page,popup.getByRole('menuitemradio',{name:'Dark'}),config.touch,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});
      await page.getByText('Appearance Dark',{exact:true}).waitFor();
      assert.equal(await app.getAttribute('aria-expanded'),'false');
      assert.equal(await app.locator('[data-glasskit-appearance-glyph]').getAttribute('data-mode'),'dark');
      await activate(page,contact,config.touch);await page.getByText('Contact clicked',{exact:true}).waitFor();
     }
     console.log(name,'header roles',JSON.stringify({config,measures,contactBox,panel,visibleGlyph:hit.glyph,anchor}));
     assertNoErrors();
    }finally{await page.close()}
  }finally{await browser.close()}
 });
});

test('chromium appearance remains actual keyboard-accessible in forced colors and reduced motion',async()=>{
 await withFixture(async origin=>{
  const browser=await launchEngine('chromium',chromium);
  try{
   const page=await browser.newPage({viewport:{width:390,height:844}});
   const assertNoErrors=observe(page,origin);await page.emulateMedia({forcedColors:'active',reducedMotion:'reduce'});await page.goto(origin);
   assert.ok(await page.evaluate(()=>matchMedia('(forced-colors: active)').matches&&matchMedia('(prefers-reduced-motion: reduce)').matches));
   const app=page.getByRole('button',{name:'Appearance',exact:true});await app.focus();await page.keyboard.press('Enter');
   const popup=page.getByRole('menu',{name:'Appearance'}),auto=popup.getByRole('menuitemradio',{name:'Auto'});
   await settledHit(auto,{popup:true,glyphSelector:'[data-glasskit-appearance-glyph]',glyphSize:16});
   assert.equal(await auto.getAttribute('aria-checked'),'true');assert.ok(await auto.evaluate(e=>document.activeElement===e));
   await page.keyboard.press('ArrowDown');const light=popup.getByRole('menuitemradio',{name:'Light'});assert.ok(await light.evaluate(e=>document.activeElement===e));await page.keyboard.press('Enter');
   await page.getByText('Appearance Light',{exact:true}).waitFor();assert.ok(await app.evaluate(e=>document.activeElement===e));assertNoErrors();
  }finally{await browser.close()}
 });
});
