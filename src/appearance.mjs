'use client';
import {createElement} from 'react';
import {glassControlGlyphSizes as glyphs} from './theme.mjs';

// Consumer-owned, reviewed artwork only. Glass remains the native upstream component.
// All three retain the same 24×24 artwork coordinate system; never crop/zoom by symbol.
const PATHS=Object.freeze({
  auto:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16',
  light:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  dark:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
});
const HALF='M12 4a8 8 0 1 0 0 16z';

export function GlassAppearanceGlyph({mode='auto',context='trigger',style,...props}={}){
  if(!Object.hasOwn(PATHS,mode))throw new TypeError('Unknown appearance mode');
  if(context!=='trigger'&&context!=='menu')throw new TypeError('Unknown appearance glyph context');
  const size=context==='trigger'?glyphs.appearance:glyphs.menu;
  return createElement('svg',{
    ...props,
    'data-glasskit-appearance-glyph':'',
    'data-mode':mode,
    'data-context':context,
    viewBox:'0 0 24 24',width:size,height:size,
    style:{...style,width:size,height:size},
    fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',
    'aria-hidden':true,focusable:false,tabIndex:undefined,role:undefined
  },createElement('path',{d:PATHS[mode]}),mode==='auto'?createElement('path',{d:HALF,fill:'currentColor',stroke:'none','data-auto-half':''}):null);
}
