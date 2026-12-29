import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'vite';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const {chromium,webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
test('shared product controls remain exact upstream controls with consistent touch sizing',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'glasskit-shared-theme-'));
 const root=fileURLToPath(new URL('./theme-fixture/',import.meta.url));
 await build({configFile:false,root,base:'./',build:{target:'es2023',outDir:dir,emptyOutDir:true},worker:{format:'es'}});
 const server=http.createServer(async(req,res)=>{try{const p=new URL(req.url,'http://127.0.0.1').pathname;const file=p==='/'?'index.html':p.slice(1);if(!/^[a-zA-Z0-9_.\/-]+$/.test(file)||file.includes('..'))throw Error();res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await fs.readFile(path.join(dir,file)))}catch{res.writeHead(404);res.end()}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{for(const [name,engine]of [['chromium',chromium],['webkit',webkit]]){let browser;try{
  browser=await engine.launch(name==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']}:name==='webkit'&&process.env.WEBKIT_PATH?{executablePath:process.env.WEBKIT_PATH}:{});
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});const origin='http://127.0.0.1:'+server.address().port;const errors=[],external=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(origin)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))external.push(r.url())});await p.goto(origin);
  const dims=()=>p.evaluate(()=>[...document.querySelectorAll('[data-lg-button],[data-lg-toolbar],[data-lg-toolbar-item],[data-lg-segment]')].map(e=>({type:e.hasAttribute('data-lg-button')?'button':e.hasAttribute('data-lg-toolbar')?'toolbar':e.hasAttribute('data-lg-toolbar-item')?'tool':'segment',w:e.offsetWidth,h:e.offsetHeight,pad:getComputedStyle(e).padding})));
  await p.locator('[data-lg-button]').first().waitFor();const defaults=await dims();assert.equal(defaults.find(x=>x.type==='button').h,28);assert.equal(defaults.find(x=>x.type==='tool').h,22);assert.equal(defaults.find(x=>x.type==='segment').h,28);assert.equal(await p.locator('[data-owned-glyph]').first().evaluate(e=>e.getBoundingClientRect().width),14);
  await p.getByRole('button',{name:'Apply shared theme'}).click();await p.getByText('Shared theme applied',{exact:true}).waitFor();
  for(const width of [320,390,1440]){await p.setViewportSize({width,height:844});const measured=await dims();console.log(name,width,JSON.stringify(measured));for(const x of measured){assert.ok(x.h>=44,`${x.type} height ${x.h}`);if(x.type==='tool')assert.ok(x.w>=44);if(x.type==='button')assert.equal(x.pad,'0px 14px');if(x.type==='toolbar')assert.equal(x.pad,'0px');}assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no horizontal overflow');const glyphs=await p.locator('[data-owned-glyph]').evaluateAll(els=>els.map(e=>{const a=e.getBoundingClientRect(),b=e.closest('button').getBoundingClientRect();return {w:a.width,h:a.height,dx:Math.abs(a.x+a.width/2-b.x-b.width/2),dy:Math.abs(a.y+a.height/2-b.y-b.height/2)}}));for(const g of glyphs){assert.equal(g.w,23);assert.equal(g.h,23);assert.ok(g.dx<1&&g.dy<1,'owned glyph centered inside stock toolbar item');}}
  await p.setViewportSize({width:390,height:844});await p.getByRole('button',{name:'Save',exact:true}).tap();await p.getByText('Save clicked',{exact:true}).waitFor();await p.getByRole('button',{name:'Previous'}).tap();await p.getByText('Previous clicked',{exact:true}).waitFor();await p.getByRole('radio',{name:'Week'}).tap();await p.getByText('week selected',{exact:true}).waitFor();
  await p.getByRole('button',{name:'Appearance'}).tap();await p.getByRole('menuitem',{name:'Dark'}).tap();await p.getByText('Dark selected',{exact:true}).waitFor();await p.getByRole('button',{name:'Appearance'}).focus();await p.keyboard.press('Enter');await p.getByRole('menuitem',{name:'Dark'}).waitFor();await p.keyboard.press('Escape');assert.ok(await p.getByRole('button',{name:'Appearance'}).evaluate(e=>e===document.activeElement));
  await p.addStyleTag({content:'html{font-size:200%}'});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 }finally{await browser?.close()}}}finally{await new Promise(r=>server.close(r));await fs.rm(dir,{recursive:true,force:true})}
});
