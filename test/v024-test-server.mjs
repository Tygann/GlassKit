import {build} from 'vite';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
export async function withFixture(run){
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'glasskit-v024-fixture-'));
 const root=fileURLToPath(new URL('./v024-fixture/',import.meta.url));
 await build({configFile:false,root,base:'./',build:{target:'es2023',outDir:dir,emptyOutDir:true},worker:{format:'es'}});
 const server=http.createServer(async(req,res)=>{
  try{const p=new URL(req.url,'http://127.0.0.1').pathname,file=p==='/'?'index.html':p.slice(1);if(!/^[a-zA-Z0-9_.\/-]+$/.test(file)||file.includes('..'))throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(await fs.readFile(path.join(dir,file)))}catch{res.writeHead(404);res.end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{await run('http://127.0.0.1:'+server.address().port)}finally{await new Promise(r=>server.close(r));await fs.rm(dir,{recursive:true,force:true})}
}
export function launchEngine(name,engine){
 return engine.launch(name==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']}:name==='webkit'&&process.env.WEBKIT_PATH?{executablePath:process.env.WEBKIT_PATH}:{});
}
export function observe(page,origin){
 const errors=[],external=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('request',r=>{if(!r.url().startsWith(origin)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))external.push(r.url())});
 return ()=>{assert.deepEqual(errors,[]);assert.deepEqual(external,[])};
}
// Native glass menus morph. Verify the actual mounted row, visible identity transform,
// fully revealed mask and a stable/hittable center instead of forcing an animated click.
// Timer samples also support WebKit's mobile emulation when rAF/locator stability stalls.
export async function settledHit(locator,{popup=false,glyphSize=null,glyphSelector=null}={}){
 await locator.waitFor({state:'visible'});
 return locator.evaluate(async(el,{popup,glyphSize,glyphSelector})=>{
  const deadline=performance.now()+12000;
  const identity=x=>!x||x==='none'||x==='1'||x==='matrix(1, 0, 0, 1, 0, 0)'||x==='matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)';
  let prior=null,stable=0,last=null;
  while(performance.now()<deadline){
   await new Promise(r=>setTimeout(r,25));
   const panel=popup?el.closest('[data-lg-menu-popup]'):el,clip=popup?panel?.querySelector(':scope > [data-lg-menu-clip]'):el,content=popup?el.closest('[data-lg-menu-content]'):el;
   if(!el.isConnected||!panel||!clip||!content)break;
   const s=getComputedStyle(el),ps=getComputedStyle(panel),cs=getComputedStyle(content),ms=getComputedStyle(clip),r=el.getBoundingClientRect(),pr=panel.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,hit=document.elementFromPoint(x,y),glyph=glyphSelector?el.querySelector(glyphSelector):null,gr=glyph?.getBoundingClientRect();
   const usable=!el.disabled&&el.getAttribute('aria-disabled')!=='true'&&!el.closest('[inert]')&&s.visibility==='visible'&&ps.visibility==='visible'&&s.pointerEvents!=='none'&&r.width>0&&r.height>0&&x>=0&&x<innerWidth&&y>=0&&y<innerHeight&&!!hit&&(hit===el||el.contains(hit));
   const still=popup?identity(ps.transform)&&identity(ps.scale)&&identity(cs.transform)&&identity(cs.scale)&&ms.clipPath==='none'&&Number(ps.opacity)>=.999&&Number(cs.opacity)>=.999&&Number(ms.opacity)>=.999:Number(ps.opacity)>=.999;
   const glyphOK=!glyphSelector||!!glyph&&Math.abs(gr.width-glyphSize)<.1&&Math.abs(gr.height-glyphSize)<.1;
   const coords=[r.x,r.y,r.width,r.height,pr.x,pr.y,pr.width,pr.height,...(gr?[gr.x,gr.y,gr.width,gr.height]:[])];
   const same=prior&&coords.length===prior.length&&coords.every((n,i)=>Math.abs(n-prior[i])<.05);
   last={x,y,width:r.width,height:r.height,panel:[pr.x,pr.y,pr.width,pr.height],glyph:gr?[gr.width,gr.height]:null,usable,still,glyphOK,clip:ms.clipPath,transform:[ps.transform,cs.transform],opacity:[ps.opacity,cs.opacity,ms.opacity],hit:hit?.outerHTML.slice(0,180)};
   stable=usable&&still&&glyphOK?(same?stable+1:1):0;
   if(stable>=6)return last;
   prior=coords;
  }
  throw Error('Control never became a stable visible hit target: '+JSON.stringify(last));
 },{popup,glyphSize,glyphSelector});
}
export async function activate(page,locator,hasTouch,options={}){
 const h=await settledHit(locator,options);
 if(hasTouch)await page.touchscreen.tap(h.x,h.y);else await page.mouse.click(h.x,h.y);
 return h;
}
