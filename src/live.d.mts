import type { HTMLAttributes, ButtonHTMLAttributes, ElementType, Ref, ReactNode } from 'react';
type Appearance = 'auto' | 'light' | 'dark';
export interface GlassLiveSurfaceProps extends HTMLAttributes<HTMLElement> { appearance?: Appearance; radius?: 'capsule' | number | string; as?: ElementType; ref?: Ref<HTMLElement>; children?:ReactNode }
export interface GlassLiveToolbarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'aria-orientation'> { appearance?: Appearance; radius?: 'capsule' | number | string; orientation?: 'vertical' | 'horizontal'; ref?: Ref<HTMLDivElement>; }
export interface GlassLiveToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { ref?: Ref<HTMLButtonElement>; }
export function GlassLiveSurface(props:GlassLiveSurfaceProps):ReactNode;
export function GlassLiveToolbar(props:GlassLiveToolbarProps):ReactNode;
export function GlassLiveToolbarButton(props:GlassLiveToolbarButtonProps):ReactNode;
