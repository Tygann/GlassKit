'use client';
export * from '@moerat/liquid-glass/react';
import {
  GlassMenuPopup as NativeMenuPopup,
  GlassMenuSubmenuPopup as NativeMenuSubmenuPopup,
  GlassSearchField as NativeSearchField,
  GlassSelectPopup as NativeSelectPopup,
} from '@moerat/liquid-glass/react';
import {createElement,useSyncExternalStore} from 'react';
import {glassControlThemes,glassControlTypography} from './theme.mjs';

const query='(pointer: coarse)';
function media(){return typeof window!=='undefined'&&typeof window.matchMedia==='function'?window.matchMedia(query):null;}
function subscribe(onChange){const m=media();if(!m)return ()=>{};m.addEventListener('change',onChange);return ()=>m.removeEventListener('change',onChange);}
function snapshot(){return media()?.matches??false;}
function usePointerStyle(fine,touch,style){
 const coarse=useSyncExternalStore(subscribe,snapshot,()=>false);
 return {...(coarse?touch:fine),...style};
}
// Thin, default-prop-only adapters. React 19 passes ref as a normal prop; all props,
// events, slots, native semantics, rendering and positioning remain upstream-owned.
export function GlassMenuPopup({style,...props}){
 return createElement(NativeMenuPopup,{...props,style:usePointerStyle(glassControlThemes.menu,glassControlThemes.touchMenu,style)});
}
export function GlassMenuSubmenuPopup({style,...props}){
 return createElement(NativeMenuSubmenuPopup,{...props,style:usePointerStyle(glassControlThemes.menu,glassControlThemes.touchMenu,style)});
}
export function GlassSelectPopup({style,...props}){
 return createElement(NativeSelectPopup,{...props,style:usePointerStyle(glassControlThemes.selectPopup,glassControlThemes.touchSelectPopup,style)});
}
export function GlassSearchField({style,...props}){
 return createElement(NativeSearchField,{...props,style:{...glassControlTypography.searchField,...style}});
}
