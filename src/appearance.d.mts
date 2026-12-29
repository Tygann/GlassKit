import type {SVGProps, ReactElement} from 'react';

export type GlassAppearanceMode = 'auto' | 'light' | 'dark';
export type GlassAppearanceGlyphContext = 'trigger' | 'menu';
export type GlassAppearanceGlyphProps = Omit<SVGProps<SVGSVGElement>,
  'children' | 'width' | 'height' | 'viewBox' | 'fill' | 'stroke' | 'strokeWidth' |
  'strokeLinecap' | 'strokeLinejoin' | 'aria-hidden' | 'aria-label' | 'aria-labelledby' |
  'focusable' | 'tabIndex' | 'role'> & {
  mode?: GlassAppearanceMode;
  context?: GlassAppearanceGlyphContext;
};
/** Same reviewed artwork canvas, 20px in a trigger / 16px in a menu row. Decorative. */
export declare function GlassAppearanceGlyph(props?: GlassAppearanceGlyphProps): ReactElement;
