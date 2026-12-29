import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {GlassScene,GlassButton,GlassToolbar,GlassToolbarButton,GlassSegmented,GlassSegmentedItem,GlassMenu,GlassMenuTrigger,GlassMenuPopup,GlassMenuItem,GlassMenuSubmenu,GlassMenuSubmenuTrigger,GlassMenuSubmenuPopup,GlassSelect,GlassSelectTrigger,GlassSelectPopup,GlassSelectOption,GlassSearchField} from '@tygann/glasskit/react';
import {applyGlassControlTheme,glassToolbarGlyphSize,glassControlThemes,glassControlGlyphSizes} from '@tygann/glasskit/theme';
import '@tygann/glasskit/search-font.css';
import './style.css';
function Glyph({applied,path}){const glyphSize=applied?glassToolbarGlyphSize:undefined;return <svg data-owned-glyph viewBox="0 0 24 24" width="16" height="16" style={glyphSize?{width:glyphSize,height:glyphSize}:undefined} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={path}/></svg>}
function MenuGlyph(){return <svg data-menu-glyph viewBox="0 0 24 24" style={{width:glassControlGlyphSizes.menu,height:glassControlGlyphSizes.menu}} aria-hidden="true"><path d="M4 12h16" stroke="currentColor"/></svg>}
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
 <GlassToolbar data-role="touch-toolbar" style={g.touchToolbar} aria-label="Touch tools"><GlassToolbarButton aria-label="Touch previous" onClick={()=>setResult('Touch tool clicked')}><Glyph applied path="M15 5l-7 7 7 7"/></GlassToolbarButton><GlassMenu><GlassMenuTrigger render={<GlassToolbarButton aria-label="Touch menu"/>}><Glyph applied path="M4 12h16"/></GlassMenuTrigger><GlassMenuPopup aria-label="Touch menu" style={g.touchMenu}><GlassMenuItem onSelect={()=>setResult('Menu selected')}>Select option</GlassMenuItem></GlassMenuPopup></GlassMenu></GlassToolbar>
 <GlassSegmented data-role="stock-segmented" aria-label="Stock time" kind="radio" defaultValue="day"><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem></GlassSegmented>
 <GlassSegmented data-role="touch-segmented" style={g.touchSegmented} aria-label="Touch time" kind="radio" value={period} onValueChange={v=>{setPeriod(v);setResult(v+' selected')}}><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem></GlassSegmented>
 <GlassButton data-role="body-button" style={g.bodyButton}>Body</GlassButton><GlassButton data-role="desktop-button" style={g.desktopButton}>Desktop</GlassButton><GlassButton data-role="icon-button" style={g.iconButton} radius="capsule" aria-label="Icon example"><Glyph path="M4 12h16"/></GlassButton>
 <GlassToolbar data-role="compact-toolbar" style={g.compactToolbar}><GlassToolbarButton aria-label="Compact toolbar"><Glyph path="M4 12h16"/></GlassToolbarButton></GlassToolbar>
 <GlassToolbar data-role="desktop-toolbar" style={g.desktopToolbar}><GlassToolbarButton aria-label="Desktop toolbar"><Glyph path="M4 12h16"/></GlassToolbarButton></GlassToolbar>
 <GlassToolbar data-role="standalone-toolbar" style={g.touchIconToolbar}><GlassToolbarButton aria-label="Standalone touch toolbar"><Glyph applied path="M4 12h16"/></GlassToolbarButton></GlassToolbar>
 <GlassSegmented data-role="desktop-segmented" style={g.desktopSegmented} aria-label="Desktop time" kind="radio" defaultValue="day"><GlassSegmentedItem value="day">Day</GlassSegmentedItem><GlassSegmentedItem value="week">Week</GlassSegmentedItem></GlassSegmented>
 <GlassMenu><GlassMenuTrigger data-role="menu-trigger" style={g.menuTrigger} radius="capsule" aria-label="Desktop menu example"><Glyph path="M4 12h16"/></GlassMenuTrigger><GlassMenuPopup style={g.desktopMenu} aria-label="Desktop menu"><GlassMenuItem onSelect={()=>setResult('Desktop menu chosen')}>Desktop choice</GlassMenuItem></GlassMenuPopup></GlassMenu>
 <GlassSelect defaultValue="a"><GlassSelectTrigger data-role="stock-select" aria-label="Stock select"/><GlassSelectPopup><GlassSelectOption value="a">Alpha</GlassSelectOption><GlassSelectOption value="b">Beta</GlassSelectOption></GlassSelectPopup></GlassSelect>
 <GlassSelect defaultValue="a" onValueChange={v=>setResult('Selected '+v)}><GlassSelectTrigger data-role="touch-select" style={g.touchSelect} aria-label="Touch select"/><GlassSelectPopup style={g.touchSelectPopup}><GlassSelectOption value="a">Alpha</GlassSelectOption><GlassSelectOption value="b">Beta</GlassSelectOption></GlassSelectPopup></GlassSelect>
 <GlassSearchField data-role="stock-search" label="Stock search" placeholder="Search"/>
 <output aria-live="polite">{result}</output></section></GlassScene></div>}
function Density(){
 const [result,setResult]=useState('Ready'),g=glassControlThemes;
 return <div className="contextual-preview"><GlassScene captureRoot={document.body} appearance="light" telemetry={false}>
 <section aria-label="Dropdown density">
 <GlassMenu><GlassMenuTrigger style={g.menuTrigger} radius="capsule" aria-label="Default density menu"><svg data-menu-trigger-glyph viewBox="0 0 24 24" aria-hidden="true" style={{width:glassControlGlyphSizes.menuTrigger,height:glassControlGlyphSizes.menuTrigger}} fill="currentColor">{[6,12,18].map(x=><circle key={x} cx={x} cy="12" r="1.7"/>)}</svg></GlassMenuTrigger>
 <GlassMenuPopup aria-label="Default density menu"><GlassMenuItem icon={<MenuGlyph/>} role="menuitemcheckbox" checked onSelect={()=>setResult('Default checked action')}>Checked action</GlassMenuItem><GlassMenuItem disabled>Disabled action</GlassMenuItem><GlassMenuItem subtitle="Additional detail">With subtitle</GlassMenuItem><GlassMenuSubmenu><GlassMenuSubmenuTrigger>More choices</GlassMenuSubmenuTrigger><GlassMenuSubmenuPopup aria-label="Nested choices"><GlassMenuItem onSelect={()=>setResult('Nested chosen')}>Nested action</GlassMenuItem></GlassMenuSubmenuPopup></GlassMenuSubmenu></GlassMenuPopup></GlassMenu>
 <GlassSelect defaultValue="a" onValueChange={v=>setResult('Selected '+v)}><GlassSelectTrigger aria-label="Stock select"/><GlassSelectPopup><GlassSelectOption value="a">Alpha</GlassSelectOption><GlassSelectOption value="b">Beta</GlassSelectOption><GlassSelectOption value="c" description="Additional detail">With subtitle</GlassSelectOption></GlassSelectPopup></GlassSelect>
 <GlassSearchField label="Refined search" placeholder="Search"/><output aria-live="polite">{result}</output></section></GlassScene></div>
}
const fixture=new URLSearchParams(location.search);
createRoot(document.querySelector('#root')).render(fixture.has('density')?<Density/>:fixture.has('contextual')?<Contextual/>:<Fixture/>);
