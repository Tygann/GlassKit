/** Opt-in Moerat control sizing, preserving all upstream stock defaults outside the chosen root. */
export declare const glassControlTheme: Readonly<{
  '--lg-button-height':'44px';
  '--lg-button-padding':'14px';
  '--lg-toolbar-item-size':'44px';
  '--lg-toolbar-padding':'0px';
  '--lg-segment-height':'44px';
}>;
/** Consumer-owned toolbar SVG content size from the upstream phone example. */
export declare const glassToolbarGlyphSize: 23;
/** Apply only the documented custom properties to a DOM element (typically the document root). */
export declare function applyGlassControlTheme(root: HTMLElement | SVGElement): void;
