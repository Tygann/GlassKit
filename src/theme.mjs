// Contextual opt-ins from documented upstream variables. Defaults and other roles remain stock.
export const glassControlThemes=Object.freeze({
  touchToolbar:Object.freeze({'--lg-toolbar-item-size':'44px'}),
  touchButton:Object.freeze({'--lg-button-height':'44px'}),
  touchSegmented:Object.freeze({'--lg-segment-height':'44px'}),
  compactButton:Object.freeze({'--lg-button-height':'32px','--lg-button-padding':'14px'}),
});

// Opt-in product controls, using only Moerat’s documented sizing variables.
// Stock defaults, components, shapes, and renderer remain unchanged.
export const glassControlTheme=Object.freeze({
  '--lg-button-height':'44px',
  '--lg-button-padding':'14px',
  '--lg-toolbar-item-size':'44px',
  '--lg-toolbar-padding':'0px',
  '--lg-segment-height':'44px',
});

// Consumer-owned glyph size from the upstream phone Music example; not a component CSS override.
export const glassToolbarGlyphSize=23;

/** Apply a scoped context. The omitted second argument preserves the deprecated v0.2.1 theme. */
export function applyGlassControlTheme(root,theme=glassControlTheme){
  if(!root?.style||typeof root.style.setProperty!=='function')throw new TypeError('A DOM element with a style declaration is required');
  const selected=typeof theme==='string'&&Object.hasOwn(glassControlThemes,theme)?glassControlThemes[theme]:theme;
  if(selected!==glassControlTheme&&!Object.values(glassControlThemes).includes(selected))throw new TypeError('Unknown GlassKit control theme');
  for(const [name,value] of Object.entries(selected))root.style.setProperty(name,value);
}
