import type {ComponentPropsWithoutRef, Ref, ReactElement} from 'react';
import type {GlassMenuPopupProps} from '@moerat/liquid-glass/react';

export interface GlassInlineSettingsOption<T extends string = string> {
  value:T;
  label:string;
  disabled?:boolean;
}
export interface GlassInlineSettingsPickerProps<T extends string = string> {
  label:string;
  value:T;
  options:readonly GlassInlineSettingsOption<T>[];
  onValueChange:(value:T)=>void;
  open?:boolean;
  onOpenChange?:(open:boolean)=>void;
  disabled?:boolean;
  ref?:Ref<HTMLButtonElement>;
  container?:HTMLElement|null;
  triggerProps?:Omit<ComponentPropsWithoutRef<'button'>,'type'|'children'|'disabled'|'aria-label'|'aria-haspopup'|'aria-expanded'|'aria-controls'>;
  popupProps?:Omit<GlassMenuPopupProps,'children'|'container'|'aria-label'|'ref'>;
  placeholder?:string;
}
/** Plain inline value and chevrons; the opened panel is the stock glass Menu with radio rows. */
export declare function GlassInlineSettingsPicker<T extends string>(
  props:GlassInlineSettingsPickerProps<T>
):ReactElement;
