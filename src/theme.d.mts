/** Independent contextual opt-ins; use stock defaults for unthemed controls. */
export declare const glassControlThemes: Readonly<{
  touchToolbar:Readonly<{'--lg-toolbar-item-size':'44px'}>;
  touchButton:Readonly<{'--lg-button-height':'44px'}>;
  touchSegmented:Readonly<{'--lg-segment-height':'44px'}>;
  compactButton:Readonly<{'--lg-button-height':'32px';'--lg-button-padding':'14px'}>;
  bodyButton:Readonly<{"--lg-button-height":"44px";"--lg-button-padding":"14px"}>;
  desktopButton:Readonly<{"--lg-button-height":"36px";"--lg-button-padding":"14px"}>;
  desktopToolbar:Readonly<{"--lg-toolbar-item-size":"36px"}>;
  headerIconToolbar:Readonly<{"--lg-toolbar-item-size":"36px";"--lg-toolbar-padding":"0px"}>;
  compactToolbar:Readonly<{"--lg-toolbar-item-size":"26px"}>;
  touchIconToolbar:Readonly<{"--lg-toolbar-item-size":"44px";"--lg-toolbar-padding":"0px"}>;
  desktopSegmented:Readonly<{"--lg-segment-height":"36px"}>;
  headerSegmented:Readonly<{"--lg-segment-height":"32px"}>;
  menu:Readonly<{"--lg-menu-row":"36px";"--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"}>;
  desktopMenu:Readonly<{"--lg-menu-row":"36px";"--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"}>;
  touchMenu:Readonly<{"--lg-menu-row":"44px";"--lg-menu-font":"400 15px/20px -apple-system,BlinkMacSystemFont,\"Inter Variable\",system-ui,sans-serif"}>;
  touchSelect:Readonly<{"--lg-select-height":"44px"}>;
  selectPopup:Readonly<{"--lg-select-row":"36px"}>;
  touchSelectPopup:Readonly<{"--lg-select-row":"44px"}>;
  menuTrigger:Readonly<{"width":"44px";"height":"44px";"padding":"0px"}>;
  iconButton:Readonly<{"width":"36px";"height":"36px";"minWidth":"36px";"padding":"0px"}>;
  headerButton:Readonly<{"--lg-button-height":"36px";"--lg-button-padding":"14px"}>;
  touchHeaderButton:Readonly<{"--lg-button-height":"44px"}>;
  appearanceTrigger:Readonly<{"width":"36px";"height":"36px";"minWidth":"36px";"padding":"0px"}>;
  touchAppearanceTrigger:Readonly<{"width":"44px";"height":"44px";"padding":"0px"}>;
  headerUtilityTrigger:Readonly<{"width":"36px";"height":"36px";"minWidth":"36px";"padding":"0px"}>;
  touchHeaderUtilityTrigger:Readonly<{"width":"44px";"height":"44px";"padding":"0px"}>;
  appearanceMenu:Readonly<{"--lg-menu-width":"156px"}>;
}>;
export declare const glassControlGlyphSizes:Readonly<{stockToolbar:14;compactToolbar:18;touchToolbar:23;menu:16;compactMenu:16;menuTrigger:24;select:16;appearance:20;headerUtilityTrigger:20;touchHeaderUtilityTrigger:24}>;
/** Full-canvas artwork slot in the corresponding native header face. */
export declare const glassControlArtworkSlots:Readonly<{headerIconToolbar:28;touchIconToolbar:36}>;
/** Opt-in layout only, separate from native glass control geometry. */
export declare const glassControlLayouts:Readonly<{headerActions:Readonly<{display:'inline-flex';alignItems:'center';gap:'8px'}>}>;
/** Scoped styles for public native Menu props and explicit label children. */
type MenuLabelStyle=Readonly<{display:'block';whiteSpace:'normal';overflowWrap:'anywhere'}>;
type NativeMenuStyle=Readonly<Record<never,never>>;
type FitMenuPopup=Readonly<{'--lg-menu-width':'max-content'}>;
type SelectionMenuProfile=Readonly<{popup:FitMenuPopup;row:NativeMenuStyle;heading:NativeMenuStyle;label:MenuLabelStyle}>;
export declare const glassMenuProfiles:Readonly<{
  actions:Readonly<{popup:FitMenuPopup;row:Readonly<{paddingInlineStart:'16px'}>;heading:Readonly<{paddingInlineStart:'16px';paddingInlineEnd:'16px'}>;label:MenuLabelStyle}>;
  selection:SelectionMenuProfile;
  mixed:SelectionMenuProfile;
  submenu:Readonly<{popup:NativeMenuStyle;row:NativeMenuStyle;heading:NativeMenuStyle;label:MenuLabelStyle}>;
}>;
export declare const glassControlTypography:Readonly<{controlLabel:Readonly<{fontSize:'14px';lineHeight:'20px';letterSpacing:'normal'}>;searchField:Readonly<{fontFamily:'"Inter Variable",system-ui,sans-serif';fontWeight:460;letterSpacing:'normal'}>}>;
export type GlassControlThemeName=keyof typeof glassControlThemes;
export type GlassControlTheme=typeof glassControlThemes[GlassControlThemeName];
/** @deprecated Use a contextual glassControlThemes member instead. */
export declare const glassControlTheme: Readonly<{
  '--lg-button-height':'44px';
  '--lg-button-padding':'14px';
  '--lg-toolbar-item-size':'44px';
  '--lg-toolbar-padding':'0px';
  '--lg-segment-height':'44px';
}>;
/** Consumer-owned toolbar SVG content size from the upstream phone example. */
export declare const glassToolbarGlyphSize: 23;
/** @deprecated The one-argument overload preserves v0.2.1; use a scoped context. */
export declare function applyGlassControlTheme(root: HTMLElement | SVGElement): void;
/** Apply one named context to its specific control host. */
export declare function applyGlassControlTheme(root: HTMLElement | SVGElement,theme: GlassControlThemeName | GlassControlTheme): void;
