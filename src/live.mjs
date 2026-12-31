'use client';
import { createElement } from 'react';

// Explicitly browser-composited material for visual sources the Moerat renderer
// cannot reliably capture. This entry never registers surfaces or creates a
// scene/canvas. Normal GlassKit exports remain exact upstream controls.
export function GlassLiveSurface({appearance='auto',radius='capsule',as='div',style,children,...props}){
 return createElement(as,{...props,'data-gk-live-glass':'','data-appearance':appearance,style:{borderRadius:radius==='capsule'?'999px':radius===undefined?undefined:radius,...style}},children);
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
