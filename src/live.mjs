'use client';
import { createElement, useId } from 'react';

// The regular-control tone curve is derived from the bundled MIT-licensed
// Moerat material defaults (0.1.0-ba3c57d7): frost 10, Rec.709 luma,
// lift + luma*(gain - curve*luma) - luma, then chroma saturation.
// A shifted delta avoids clipping negative values before the arithmetic sum.
// No screen/canvas reads or worker registration: the browser applies it.
const LUMA_MATRIX = '.2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0';
const TONE = { light:{lift:128/255,gain:.55,curve:.06,saturation:1.2},dark:{lift:30/255,gain:.83,curve:.405,saturation:1.3} };
function toneFilter(id,appearance){
 const {lift,gain,curve,saturation}=TONE[appearance];
 const tableValues=Array.from({length:33},(_,i)=>{
  const x=i/32;
  // A fixed white label cannot use the renderer's sampled tone switch.
  // Preserve the measured dark panel/ordinary map curve and tame only bright
  // saturated highlights so the native map glyph remains readable.
  const t=Math.max(0,Math.min(1,(x-.28)/.34));
  const readability=appearance==='dark'?.10*t*t*(3-2*t):0;
  return Math.max(0,Math.min(1,.5+lift+(gain-1)*x-curve*x*x-readability)).toFixed(6);
 }).join(' ');
 return createElement('filter',{id,colorInterpolationFilters:'sRGB',x:'-50%',y:'-50%',width:'200%',height:'200%'},
  createElement('feColorMatrix',{in:'SourceGraphic',type:'matrix',values:LUMA_MATRIX,result:'luma'}),
  createElement('feComponentTransfer',{in:'luma',result:'delta'},...['R','G','B'].map(channel=>createElement('feFunc'+channel,{key:channel,type:'table',tableValues}))),
  createElement('feComposite',{in:'SourceGraphic',in2:'delta',operator:'arithmetic',k2:1,k3:1,k4:-.5,result:'toned'}),
  createElement('feColorMatrix',{in:'toned',type:'saturate',values:saturation}));
}
function toneDefs(light,dark){
 return createElement('svg',{'data-gk-live-tone-defs':'','aria-hidden':true,focusable:'false',width:0,height:0,style:{position:'absolute',pointerEvents:'none',overflow:'hidden'}},createElement('defs',null,toneFilter(light,'light'),toneFilter(dark,'dark')));
}

// Explicitly browser-composited material for visual sources the Moerat renderer
// cannot reliably capture. This entry never registers surfaces or creates a
// scene/canvas. Normal GlassKit exports remain exact upstream controls.
export function GlassLiveSurface({appearance='auto',radius='capsule',as='div',style,children,...props}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'-'),light='gk-live-tone-light-'+id,dark='gk-live-tone-dark-'+id;
 return createElement(as,{...props,'data-gk-live-glass':'','data-appearance':appearance,style:{borderRadius:radius==='capsule'?'999px':radius===undefined?undefined:radius,'--gk-live-tone-light':`url("#${light}")`,'--gk-live-tone-dark':`url("#${dark}")`,...style}},toneDefs(light,dark),children);
}
export function GlassLiveToolbar({orientation='horizontal',appearance='auto',radius='capsule',children,onKeyDown,...props}){
 function navigate(event){
  onKeyDown?.(event);if(event.defaultPrevented)return;
  const items=[...event.currentTarget.querySelectorAll('[data-gk-live-item]:not(:disabled):not([aria-disabled="true"]):not([hidden])')].filter(item=>item.closest('[data-gk-live-toolbar]')===event.currentTarget);
  const i=items.indexOf(document.activeElement);if(i<0)return;
  const rtl=orientation==='horizontal'&&getComputedStyle(event.currentTarget).direction==='rtl';
  const forward=orientation==='vertical'?'ArrowDown':rtl?'ArrowLeft':'ArrowRight';
  const back=orientation==='vertical'?'ArrowUp':rtl?'ArrowRight':'ArrowLeft';
  const next=event.key===forward?i+1:event.key===back?i-1:event.key==='Home'?0:event.key==='End'?items.length-1:null;
  if(next!==null){event.preventDefault();items[(next+items.length)%items.length]?.focus();}
 }
 return createElement(GlassLiveSurface,{...props,appearance,radius,role:'toolbar','aria-orientation':orientation,'data-gk-live-toolbar':'','data-orientation':orientation,onKeyDown:navigate},children);
}
export function GlassLiveToolbarButton({type='button',children,...props}){
 return createElement('button',{...props,type,'data-gk-live-item':''},children);
}
