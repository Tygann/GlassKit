'use client';
import {createElement} from 'react';
import {GlassMenu,GlassMenuTrigger,GlassMenuPopup,GlassMenuItem} from './react.mjs';

// An inline value inside an existing settings row has no glass surface of its own.
// The actual stock Menu trigger supports rendering a normal button; the panel and
// radio rows are the native Menu, including keyboard, focus, touch and leading checks.
const inlineStyle=Object.freeze({
  appearance:'none',WebkitAppearance:'none',display:'inline-flex',alignItems:'center',
  justifyContent:'flex-end',gap:6,boxSizing:'border-box',minWidth:44,minHeight:28,
  padding:0,margin:0,border:0,background:'none',color:'inherit',font:'inherit',
  lineHeight:'1.2',whiteSpace:'nowrap',textAlign:'end',cursor:'pointer',
  WebkitTapHighlightColor:'transparent'
});
const CHEVRON='M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5';

export function GlassInlineSettingsPicker({
  label,value,options,onValueChange,open,onOpenChange,disabled=false,ref,container,
  triggerProps={},popupProps={},placeholder='Select'
}){
  const chosen=options.find(option=>option.value===value),text=chosen?.label??placeholder;
  const {style:triggerStyle,...triggerRest}=triggerProps;
  return createElement(GlassMenu,{open,onOpenChange},
    createElement(GlassMenuTrigger,{
      ...triggerRest,ref,render:createElement('button',{type:'button'}),disabled,
      'aria-label':label+': '+text,'data-glasskit-inline-picker-trigger':'',
      style:{...inlineStyle,...triggerStyle,...(disabled?{cursor:'default',opacity:.45}:{})}
    },createElement('span',{'data-glasskit-inline-picker-value':''},text),
      createElement('svg',{
        'data-glasskit-inline-picker-chevron':'',viewBox:'0 0 24 24',width:14,height:14,
        style:{width:14,height:14,flex:'none'},fill:'none',stroke:'currentColor',
        strokeWidth:2.4,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:false
      },createElement('path',{d:CHEVRON}))),
    createElement(GlassMenuPopup,{
      side:'auto',align:'end',...popupProps,container,
      'aria-label':label,'data-glasskit-inline-picker-popup':''
    },options.map(option=>createElement(GlassMenuItem,{
      key:option.value,role:'menuitemradio',checked:option.value===value,
      disabled:option.disabled,onSelect:()=>{if(option.value!==value)onValueChange(option.value);}
    },option.label)))
  );
}
