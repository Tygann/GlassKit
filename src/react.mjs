'use client';
export * from '@moerat/liquid-glass/react';
import {
  GlassMenuPopup as NativeMenuPopup,
  GlassMenuSubmenuPopup as NativeMenuSubmenuPopup,
  GlassSearchField as NativeSearchField,
} from '@moerat/liquid-glass/react';
import {createElement} from 'react';
import {glassControlThemes,glassControlTypography} from './theme.mjs';

// Thin, default-prop-only adapters. React 19 passes ref as a normal prop; all props,
// events, slots, native semantics, rendering and positioning remain upstream-owned.
export function GlassMenuPopup({style,...props}){
 return createElement(NativeMenuPopup,{...props,style:{...glassControlThemes.menu,...style}});
}
export function GlassMenuSubmenuPopup({style,...props}){
 return createElement(NativeMenuSubmenuPopup,{...props,style:{...glassControlThemes.menu,...style}});
}
export function GlassSearchField({style,...props}){
 return createElement(NativeSearchField,{...props,style:{...glassControlTypography.searchField,...style}});
}
