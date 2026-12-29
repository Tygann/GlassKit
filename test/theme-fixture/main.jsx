import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {GlassScene,GlassButton,GlassToolbar,GlassToolbarButton,GlassSegmented,GlassSegmentedItem,GlassMenu,GlassMenuTrigger,GlassMenuPopup,GlassMenuItem} from '@tygann/glasskit/react';
import {applyGlassControlTheme,glassToolbarGlyphSize,glassControlThemes} from '@tygann/glasskit/theme';
import './style.css';
function Glyph({applied,path}){const glyphSize=applied?glassToolbarGlyphSize:undefined;return <svg data-owned-glyph viewBox="0 0 24 24" width="16" height="16" style={glyphSize?{width:glyphSize,height:glyphSize}:undefined} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={path}/></svg>}
function Fixture(){const [applied,setApplied]=useState(false),[theme,setTheme]=useState('light'),[value,setValue]=useState('day'),[result,setResult]=useState('Ready');return <>
 <button onClick={()=>{applyGlassControlTheme(document.documentElement);setApplied(true);setResult('Shared theme applied')}}>Apply shared theme</button>
 <GlassScene captureRoot={document.body} appearance={theme}>
 <section aria-label="Controls"><GlassButton onClick={()=>setResult('Save clicked')}>Save</GlassButton><GlassToolbar aria-label="Tools"><GlassToolbarButton aria-label="Previous" onClick={()=>setResult('Previous clicked')}><Glyph applied={applied} path="M15 5l-7 7 7 7"/></GlassToolbarButton><GlassMenu><GlassMenuTrigger render={<GlassToolbarButton aria-label="Appearance"/>}><Glyph applied={applied} path="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 0v16"/></GlassMenuTrigger><GlassMenuPopup aria-label="Appearance"><GlassMenuItem onSelect={()=>{setTheme('dark');setResult('Dark selected')}}>Dark</GlassMenuItem></GlassMenuPopup></GlassMenu></GlassToolbar>
 <GlassSegmented aria-label="Period" kind="radio" value={value} onValueChange={v=>{setValue(v);setResult(v+' selected')}}><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem><GlassSegmentedItem value="month">Month</GlassSegmentedItem></GlassSegmented>
 <output aria-live="polite">{result}</output></section></GlassScene></>}
function Contextual(){
 const [result,setResult]=useState('Ready'),[period,setPeriod]=useState('day'),[theme,setTheme]=useState('light');
 const g=glassControlThemes;
 return <div className="contextual-preview" data-context-appearance={theme}><button onClick={()=>setTheme(t=>t==='light'?'dark':'light')}>Toggle appearance</button><GlassScene captureRoot={document.body} appearance={theme} telemetry={false}>
 <section aria-label="Contextual controls">
 <GlassButton data-role="stock-button">Default</GlassButton>
 <GlassButton data-role="touch-button" style={g.touchButton} onClick={()=>setResult('Touch button clicked')}>Touch</GlassButton>
 <GlassButton data-role="compact-button" style={g.compactButton}>Compact</GlassButton>
 <GlassToolbar data-role="stock-toolbar" aria-label="Stock tools"><GlassToolbarButton aria-label="Stock previous"><Glyph path="M15 5l-7 7 7 7"/></GlassToolbarButton></GlassToolbar>
 <GlassToolbar data-role="touch-toolbar" style={g.touchToolbar} aria-label="Touch tools"><GlassToolbarButton aria-label="Touch previous" onClick={()=>setResult('Touch tool clicked')}><Glyph applied path="M15 5l-7 7 7 7"/></GlassToolbarButton><GlassMenu><GlassMenuTrigger render={<GlassToolbarButton aria-label="Touch menu"/>}><Glyph applied path="M4 12h16"/></GlassMenuTrigger><GlassMenuPopup aria-label="Touch menu"><GlassMenuItem onSelect={()=>setResult('Menu selected')}>Select option</GlassMenuItem></GlassMenuPopup></GlassMenu></GlassToolbar>
 <GlassSegmented data-role="stock-segmented" aria-label="Stock time" kind="radio" defaultValue="day"><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem></GlassSegmented>
 <GlassSegmented data-role="touch-segmented" style={g.touchSegmented} aria-label="Touch time" kind="radio" value={period} onValueChange={v=>{setPeriod(v);setResult(v+' selected')}}><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem></GlassSegmented>
 <output aria-live="polite">{result}</output></section></GlassScene></div>}
createRoot(document.querySelector('#root')).render(new URLSearchParams(location.search).has('contextual')?<Contextual/>:<Fixture/>);
