import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {chromium,webkit} from 'playwright';
import sharp from 'sharp';
const luminance=rgb=>rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const root=new URL('../',import.meta.url);
const html='<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/src/styles.css"><style>html{background:#f8f7f4}html[data-gk-theme=dark]{background:#1b1d20}</style><script type="module" src="/test/fixture.mjs"></script><main id="host"></main>';
const mime={mjs:'text/javascript',css:'text/css',webp:'image/webp'};
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]])test(name+' native component fixtures',async()=>{
 const server=http.createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;if(path==='/'){res.writeHead(200,{'Content-Type':'text/html'});res.end(html);return}if(!(path.startsWith('/src/')||path.startsWith('/test/'))||!new RegExp('^[A-Za-z0-9_./-]+$').test(path)||path.includes('..'))throw Error();const bytes=await readFile(new URL('.'+path,root));res.writeHead(200,{'Content-Type':mime[path.split('.').at(-1)]||'application/octet-stream'});res.end(bytes)}catch{res.writeHead(404);res.end()}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{browser=await engine.launch(name==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:name==='webkit'&&process.env.WEBKIT_PATH?{executablePath:process.env.WEBKIT_PATH}:{});const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[],external=[];const origin='http://127.0.0.1:'+server.address().port;page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(new URL(r.url()).origin!==origin)external.push(r.url())});const responses=[];page.on('response',r=>responses.push([r.url(),r.status()]));await page.goto(origin);try{await page.waitForFunction(()=>document.documentElement.dataset.gkReady==='light',null,{timeout:30000})}catch(e){throw new Error(JSON.stringify({errors,responses,state:await page.evaluate(()=>({dataset:{...document.documentElement.dataset},fixture:!!window.fixture}))}),{cause:e})}
 assert.equal(await page.evaluate(()=>window.fixture.invalidTintRejected),true);
 const icon=page.getByRole('button',{name:'Open settings'}),save=page.getByRole('button',{name:'Save'}),tinted=page.getByRole('button',{name:'Ocean'}),busy=page.getByRole('button',{name:'Busy action'}),menuButton=page.getByRole('button',{name:/View:/});
 for(const width of [320,390,1280]){await page.setViewportSize({width,height:844});assert.deepEqual(await icon.evaluate(e=>{const a=e.getBoundingClientRect(),b=e.querySelector('.gk-content').getBoundingClientRect();return [a.width,a.height,b.width,b.height]}),[44,44,36,36]);assert.ok(await save.evaluate(e=>e.getBoundingClientRect().height>=44));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
 await save.click();assert.equal(await page.evaluate(()=>window.fixture.presses),1);assert.ok(await busy.isDisabled());assert.equal(await busy.getAttribute('aria-busy'),'true');assert.equal(await busy.evaluate(e=>e.getBoundingClientRect().height),44);
 await menuButton.focus();await page.keyboard.press('ArrowDown');const menu=page.getByRole('menu');assert.equal(await menuButton.getAttribute('aria-expanded'),'true');assert.equal(await menu.getByRole('menuitemradio',{checked:true}).count(),3);assert.equal(await menu.getByRole('menuitemradio',{name:'Website'}).evaluate(e=>e===document.activeElement),true);await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');assert.equal(await menuButton.getAttribute('aria-expanded'),'false');assert.equal(await menuButton.evaluate(e=>e===document.activeElement),true);assert.equal(await page.evaluate(()=>window.fixture.selection),'destination:store');await menuButton.click();await page.keyboard.press('Escape');assert.equal(await menuButton.getAttribute('aria-expanded'),'false');
 // Positioning is tested at actual viewport edges, not just CSS declarations.
 for(const [width,height] of [[320,300],[390,470],[1280,844]]){
  await page.setViewportSize({width,height});
  await menuButton.evaluate(e=>{e.parentElement.style.marginInlineStart='0';e.parentElement.parentElement.style.paddingBlockStart='0';e.parentElement.style.position='fixed';e.parentElement.style.insetInlineEnd='8px';e.parentElement.style.insetBlockEnd='8px';e.parentElement.style.insetBlockStart='auto'});
  await menuButton.click();
  const bounds=await menu.evaluate(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,w:innerWidth,h:innerHeight,client:e.clientWidth,scroll:e.scrollWidth}});
  assert.ok(bounds.left>=7&&bounds.right<=bounds.w-7&&bounds.top>=7&&bounds.bottom<=bounds.h-7,JSON.stringify(bounds));
  assert.equal(bounds.client,bounds.scroll);
  await page.setViewportSize({width:width+20,height:height+24});
  await page.waitForFunction(()=>{const r=document.querySelector('.gk-menu').getBoundingClientRect();return r.left>=7&&r.right<=innerWidth-7&&r.top>=7&&r.bottom<=innerHeight-7});
  await page.keyboard.press('End');
  const last=menu.getByRole('menuitemradio',{name:'Light'});
  assert.equal(await last.evaluate(e=>{const a=e.getBoundingClientRect(),b=e.closest('.gk-menu').getBoundingClientRect();return e===document.activeElement&&a.bottom<=b.bottom+1&&a.top>=b.top-1}),true);
  await page.keyboard.press('Escape');
 }
 await menuButton.evaluate(e=>{e.parentElement.removeAttribute('style');e.parentElement.parentElement.style.paddingBlockStart=''});

 for(const theme of ['light','dark']){await page.evaluate(theme=>fixture.materials.setTheme(theme),theme);await page.waitForFunction(theme=>document.documentElement.dataset.gkReady===theme&&document.documentElement.dataset.gkTints?.includes('ocean'),theme);for(const button of [icon,save,tinted]){const layers=await button.evaluate(e=>({bg:getComputedStyle(e).backgroundColor,shadow:getComputedStyle(e).boxShadow,clip:getComputedStyle(e,'::before').clipPath}));assert.equal(layers.bg,'rgba(0, 0, 0, 0)');assert.equal(layers.shadow,'none');assert.notEqual(layers.clip,'none')};for(const button of [save,tinted]){await page.mouse.move(0,0);const previous=await button.evaluate(e=>{const c=e.querySelector('.gk-content'),p=c.style.visibility;c.style.visibility='hidden';return p});let raw;try{raw=await sharp(await button.screenshot({animations:'disabled'})).removeAlpha().raw().toBuffer({resolveWithObject:true})}finally{await button.evaluate((e,p)=>e.querySelector('.gk-content').style.visibility=p,previous)}const {data,info}=raw;let min=Infinity;for(let y=Math.floor(info.height/2)-3;y<=Math.floor(info.height/2)+3;y++)for(let x=Math.floor(info.width/2)-3;x<=Math.floor(info.width/2)+3;x++){const i=(y*info.width+x)*info.channels;min=Math.min(min,1.05/(luminance([...data.subarray(i,i+3)])+.05))}assert.ok(min>=4.5,'rendered '+theme+' primary white contrast '+min)}}await page.emulateMedia({reducedMotion:'reduce',forcedColors:'active'});assert.equal(await icon.evaluate(e=>getComputedStyle(e,'::before').content),'none');assert.notEqual(await icon.evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)');assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r))}
});
