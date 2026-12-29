// Shared documented sizing properties. Unmapped upstream roles remain stock.
const menuFont='400 15px/20px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif';
const menu=Object.freeze({'--lg-menu-row':'36px','--lg-menu-font':menuFont});
const touchButton=Object.freeze({'--lg-button-height':'44px'});
const desktopButton=Object.freeze({'--lg-button-height':'36px','--lg-button-padding':'14px'});
const menuTrigger=Object.freeze({width:'44px',height:'44px',padding:'0px'});
const iconButton=Object.freeze({width:'36px',height:'36px',minWidth:'36px',padding:'0px'});
export const glassControlThemes=Object.freeze({
  touchToolbar:Object.freeze({'--lg-toolbar-item-size':'44px'}),
  touchButton,
  touchSegmented:Object.freeze({'--lg-segment-height':'44px'}),
  compactButton:Object.freeze({'--lg-button-height':'32px','--lg-button-padding':'14px'}),
  bodyButton:Object.freeze({"--lg-button-height":"44px","--lg-button-padding":"14px"}),
  desktopButton,
  desktopToolbar:Object.freeze({"--lg-toolbar-item-size":"36px"}),
  // Compact fine-pointer header icons share the 36px standalone header height.
  // Keep native toolbar gap, geometry, highlight and menu morph; remove only
  // the additional toolbar inset. Coarse/touch uses touchIconToolbar (44px).
  headerIconToolbar:Object.freeze({"--lg-toolbar-item-size":"36px","--lg-toolbar-padding":"0px"}),
  compactToolbar:Object.freeze({"--lg-toolbar-item-size":"26px"}),
  touchIconToolbar:Object.freeze({"--lg-toolbar-item-size":"44px","--lg-toolbar-padding":"0px"}),
  desktopSegmented:Object.freeze({"--lg-segment-height":"36px"}),
  // Header-row desktop surface: native segmented 2px inset stays on each side.
  // Touch retains its existing 44px item and native inset.
  headerSegmented:Object.freeze({"--lg-segment-height":"32px"}),
  menu,
  desktopMenu:menu,
  touchMenu:Object.freeze({'--lg-menu-row':'44px','--lg-menu-font':menuFont}),
  touchSelect:Object.freeze({"--lg-select-height":"44px"}),
  selectPopup:Object.freeze({"--lg-select-row":"36px"}),
  touchSelectPopup:Object.freeze({"--lg-select-row":"44px"}),
  menuTrigger,
  iconButton,
  // A restrained, coordinated header pair. Reuse the already verified stock roles;
  // the consumer chooses the header context, not a blanket responsive size.
  headerButton:desktopButton,
  touchHeaderButton:touchButton,
  appearanceTrigger:iconButton,
  touchAppearanceTrigger:menuTrigger,
  // A contextual header utility (e.g. compact More); generic More stays 44/24.
  headerUtilityTrigger:iconButton,
  touchHeaderUtilityTrigger:menuTrigger,
  // Three short appearance choices; wider command/navigation menus remain stock.
  appearanceMenu:Object.freeze({'--lg-menu-width':'156px'}),
});

// Shared content dimensions, not optical variables; apply only to consumer-owned artwork or labels.
export const glassControlGlyphSizes=Object.freeze({stockToolbar:14,compactToolbar:18,touchToolbar:23,menu:16,compactMenu:16,menuTrigger:24,select:16,appearance:20,headerUtilityTrigger:20,touchHeaderUtilityTrigger:24});
// Full-canvas artwork in the associated native header face. Preserve its intrinsic
// viewBox/transparent bounds; use nominal glyph sizes for ordinary symbols.
export const glassControlArtworkSlots=Object.freeze({headerIconToolbar:28,touchIconToolbar:36});
// Neutral composition for adjacent, independent header controls. No glass,
// merging, pointer behavior, geometry, or global navigation spacing is added.
export const glassControlLayouts=Object.freeze({
  headerActions:Object.freeze({display:'inline-flex',alignItems:'center',gap:'8px'}),
});
// Opt-in semantic menu layouts using the native popup width variable and
// the public row/heading style and label-child APIs. The stock viewport cap,
// animation, selection and submenu stack behavior are untouched.
const nativeMenuStyle=Object.freeze({});
const contentFitPopup=Object.freeze({'--lg-menu-width':'max-content'});
const wrapMenuLabel=Object.freeze({display:'block',whiteSpace:'normal',overflowWrap:'anywhere'});
const selectionMenuProfile=Object.freeze({popup:contentFitPopup,row:nativeMenuStyle,heading:nativeMenuStyle,label:wrapMenuLabel});
export const glassMenuProfiles=Object.freeze({
  actions:Object.freeze({popup:contentFitPopup,row:Object.freeze({paddingInlineStart:'16px'}),heading:Object.freeze({paddingInlineStart:'16px',paddingInlineEnd:'16px'}),label:wrapMenuLabel}),
  selection:selectionMenuProfile,
  mixed:selectionMenuProfile,
  // Stacked menus share the native parent-panel width; do not resize mid-morph.
  // A wholly command-only hierarchy may opt into actions.row and heading.
  submenu:Object.freeze({popup:nativeMenuStyle,row:nativeMenuStyle,heading:nativeMenuStyle,label:wrapMenuLabel}),
});
export const glassControlTypography=Object.freeze({controlLabel:Object.freeze({fontSize:'14px',lineHeight:'20px',letterSpacing:'normal'}),searchField:Object.freeze({fontFamily:'"Inter Variable",system-ui,sans-serif',fontWeight:460,letterSpacing:'normal'})});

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
  for(const [name,value] of Object.entries(selected))root.style.setProperty(name.startsWith('--')?name:name.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),value);
}
