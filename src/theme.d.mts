/** Independent contextual opt-ins; use stock defaults for unthemed controls. */
export declare const glassControlThemes: Readonly<{
  touchToolbar:Readonly<{'--lg-toolbar-item-size':'44px'}>;
  touchButton:Readonly<{'--lg-button-height':'44px'}>;
  touchSegmented:Readonly<{'--lg-segment-height':'44px'}>;
  compactButton:Readonly<{'--lg-button-height':'32px';'--lg-button-padding':'14px'}>;
}>;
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
