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

/** Apply the shared touch-friendly context once to the consumer’s root. */
export function applyGlassControlTheme(root){
  if(!root?.style||typeof root.style.setProperty!=='function')throw new TypeError('A DOM element with a style declaration is required');
  for(const [name,value] of Object.entries(glassControlTheme))root.style.setProperty(name,value);
}
