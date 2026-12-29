import React,{useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {GlassScene,GlassButton,GlassToolbar,GlassToolbarButton,GlassMenu,GlassMenuTrigger,GlassMenuPopup,GlassMenuItem,GlassSelect,GlassSelectTrigger,GlassSelectPopup,GlassSelectOption,GlassSegmented,GlassSegmentedItem} from '@tygann/glasskit/react';
import {glassControlThemes as t,glassControlTypography as typography,glassControlGlyphSizes as glyphs,glassControlLayouts as layouts,glassControlArtworkSlots as artworkSlots} from '@tygann/glasskit/theme';
import {GlassAppearanceGlyph} from '@tygann/glasskit/appearance';
import {GlassInlineSettingsPicker} from '@tygann/glasskit/settings';
import './style.css';
import {MenuProfilesFixture} from './menu-profiles.jsx';

const labels={auto:'Auto',light:'Light',dark:'Dark'};
const fixture=new URLSearchParams(location.search);
const touch=matchMedia('(pointer:coarse),(max-width:760px)').matches;
const grouped=fixture.has('grouped');
function More(){return <svg viewBox="0 0 24 24" width={glyphs.menuTrigger} height={glyphs.menuTrigger} style={{width:glyphs.menuTrigger,height:glyphs.menuTrigger}} fill="currentColor" aria-hidden="true">{[6,12,18].map(x=><circle key={x} cx={x} cy="12" r="1.7"/>)}</svg>}
function Header(){
 const [mode,setMode]=useState('auto'),[open,setOpen]=useState(false),[events,setEvents]=useState('Ready');
 const menu=<GlassMenu open={open} onOpenChange={setOpen}>
   <GlassMenuTrigger aria-label="Appearance" {...(grouped?{render:<GlassToolbarButton/>}:{radius:'capsule',style:touch?t.touchAppearanceTrigger:t.appearanceTrigger})}><GlassAppearanceGlyph mode={mode}/></GlassMenuTrigger>
   <GlassMenuPopup aria-label="Appearance" side="bottom" align="end" style={t.appearanceMenu}>{Object.entries(labels).map(([key,label])=><GlassMenuItem key={key} role="menuitemradio" checked={mode===key} icon={<GlassAppearanceGlyph mode={key} context="menu"/>} onSelect={()=>{setMode(key);setEvents('Appearance '+label)}}>{label}</GlassMenuItem>)}</GlassMenuPopup>
  </GlassMenu>;
 return <div data-fixture-mode={mode}><GlassScene captureRoot={document.body} appearance={mode==='dark'?'dark':'light'} telemetry={false}>
   <header className="fixture-header"><span>GlassKit</span><div className="fixture-actions">
     {grouped?<GlassToolbar aria-label="Header controls" style={t.touchToolbar}>{menu}<GlassToolbarButton aria-label="Navigation" onClick={()=>setEvents('Navigation clicked')}><svg width="23" height="23" viewBox="0 0 24 24" style={{width:23,height:23}} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></GlassToolbarButton></GlassToolbar>:menu}
     <GlassButton aria-label="Contact" tint="#0055b4" appearance="dark" style={{...(touch?t.touchHeaderButton:t.headerButton),...typography.controlLabel}} onClick={()=>setEvents('Contact clicked')}>Contact</GlassButton>
   </div></header>
   <section className="examples">
    <GlassButton style={t.bodyButton} onClick={()=>setEvents('Explore clicked')}>Explore</GlassButton>
    <GlassMenu><GlassMenuTrigger radius="capsule" aria-label="More actions" style={t.menuTrigger}><More/></GlassMenuTrigger><GlassMenuPopup aria-label="More actions"><GlassMenuItem onSelect={()=>setEvents('Command clicked')}>Command with its original width</GlassMenuItem></GlassMenuPopup></GlassMenu>
    <output aria-live="polite">{events}</output>
   </section>
 </GlassScene></div>
}
const options=[{value:'system',label:'System'},{value:'light',label:'Light'},{value:'dark',label:'Dark'},{value:'reserved',label:'Reserved',disabled:true}];
function Settings(){
 const [value,setValue]=useState('system'),[open,setOpen]=useState(false),[disabled,setDisabled]=useState(false),[count,setCount]=useState(0),[container,setContainer]=useState(null),trigger=useRef(null);
 function choose(next){setValue(next);setCount(c=>c+1)}
 return <GlassScene captureRoot={document.body} appearance={value==='dark'?'dark':'light'} telemetry={false}>
  <section id="settings-dialog" ref={setContainer} aria-label="Settings" className="settings-dialog">
   <div className="settings-row" onClick={event=>{if(!trigger.current?.contains(event.target))trigger.current?.click()}} data-fixture-row="">
    <span className="settings-icon" aria-hidden="true">◐</span><span className="settings-label">Theme</span>
    <GlassInlineSettingsPicker label="App theme" value={value} options={options} onValueChange={choose} open={open} onOpenChange={setOpen} ref={trigger} disabled={disabled} container={container} triggerProps={{className:'settings-value'}} popupProps={{width:184,onClick:e=>e.stopPropagation()}}/>
   </div>
   <div className="settings-row" data-other-row=""><span className="settings-icon" aria-hidden="true">◉</span><span className="settings-label">Other setting</span><span className="settings-value">On</span></div>
  </section>
  <section className="examples">
   <button type="button" onClick={()=>{setOpen(false);setDisabled(x=>!x)}}>{disabled?'Enable picker':'Disable picker'}</button>
   <GlassSelect defaultValue="one"><GlassSelectTrigger aria-label="Standalone select"/><GlassSelectPopup><GlassSelectOption value="one">One</GlassSelectOption><GlassSelectOption value="two">Two</GlassSelectOption></GlassSelectPopup></GlassSelect>
   <output aria-live="polite">Selected {value}; changes {count}</output>
  </section>
 </GlassScene>
}
// A true two-item header group: same native toolbar and menus as the Portfolio.
// Narrow width chooses layout; actual coarse capability chooses touch target size.
function CompactHeaderGroup(){
 const coarse=!matchMedia('(pointer:fine)').matches||matchMedia('(any-pointer:coarse)').matches;
 const legacy=fixture.get('headerGroup')==='legacy';
 const toolbarTheme=legacy?t.touchToolbar:coarse?t.touchIconToolbar:t.headerIconToolbar;
 const item=legacy||coarse?44:36,navGlyph=legacy||coarse?glyphs.touchToolbar:glyphs.compactToolbar;
 const groupHeight=item+(legacy?6:0),headerHeight=groupHeight+20;
 const [mode,setMode]=useState('auto'),[open,setOpen]=useState(null),[events,setEvents]=useState('Ready');
 const set=(which,value)=>setOpen(current=>value?which:current===which?null:current);
 const navOffset=Math.ceil(headerHeight/2+item/2+4);
 return <div data-fixture-mode={mode}><GlassScene captureRoot={document.body} appearance={mode==='dark'?'dark':'light'} telemetry={false}>
  <header className="fixture-header"><span>Site</span><div className="fixture-actions">
   <GlassToolbar aria-label="Site controls" style={toolbarTheme}>
    <GlassMenu open={open==='appearance'} onOpenChange={value=>set('appearance',value)}>
     <GlassMenuTrigger aria-label="Appearance" render={<GlassToolbarButton/>}><GlassAppearanceGlyph mode={mode}/></GlassMenuTrigger>
     <GlassMenuPopup aria-label="Appearance" align="end" side="bottom" style={t.appearanceMenu}>{Object.entries(labels).map(([key,label])=><GlassMenuItem key={key} role="menuitemradio" checked={mode===key} icon={<GlassAppearanceGlyph mode={key} context="menu"/>} onSelect={()=>{setMode(key);setEvents('Appearance '+label)}}>{label}</GlassMenuItem>)}</GlassMenuPopup>
    </GlassMenu>
    <GlassMenu open={open==='navigation'} onOpenChange={value=>set('navigation',value)}>
     <GlassMenuTrigger aria-label="Navigation" render={<GlassToolbarButton/>}><svg data-fixture-nav-glyph="" viewBox="0 0 24 24" width={navGlyph} height={navGlyph} style={{width:navGlyph,height:navGlyph}} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></GlassMenuTrigger>
     <GlassMenuPopup aria-label="Site navigation" align="end" side="bottom" width={192} offset={navOffset}>{['Explore','Contact','About'].map(label=><GlassMenuItem key={label} onSelect={()=>setEvents('Navigation '+label)}>{label}</GlassMenuItem>)}</GlassMenuPopup>
    </GlassMenu>
   </GlassToolbar>
   <GlassButton aria-label="Header contact" style={{...(coarse?t.touchHeaderButton:t.headerButton),...typography.controlLabel}} onClick={()=>setEvents('Header contact clicked')}>Contact</GlassButton>
  </div></header>
  <section className="examples"><GlassButton style={t.bodyButton} onClick={()=>setEvents('Explore clicked')}>Explore</GlassButton><output aria-live="polite">{events}</output></section>
 </GlassScene></div>
}
// Ordinary text navigation remains in its original layout. Only the two
// independent native glass controls opt in to the neutral header-actions row.
function IndependentHeaderActions(){
 const coarse=!matchMedia('(pointer:fine)').matches||matchMedia('(any-pointer:coarse)').matches;
 const narrow=matchMedia('(max-width:760px)').matches,legacy=fixture.get('headerActions')==='legacy';
 const [mode,setMode]=useState('auto'),[events,setEvents]=useState('Ready');
 const controls=<>
  <GlassMenu><GlassMenuTrigger aria-label="Appearance" radius="capsule" style={coarse?t.touchAppearanceTrigger:t.appearanceTrigger}><GlassAppearanceGlyph mode={mode}/></GlassMenuTrigger><GlassMenuPopup aria-label="Appearance" align="end" style={t.appearanceMenu}>{Object.entries(labels).map(([key,label])=><GlassMenuItem key={key} role="menuitemradio" checked={mode===key} icon={<GlassAppearanceGlyph mode={key} context="menu"/>} onSelect={()=>{setMode(key);setEvents('Appearance '+label)}}>{label}</GlassMenuItem>)}</GlassMenuPopup></GlassMenu>
  <GlassButton aria-label="Header contact" style={{...(coarse?t.touchHeaderButton:t.headerButton),...typography.controlLabel}} onClick={()=>setEvents('Header contact clicked')}>Contact</GlassButton>
 </>;
 return <div data-fixture-mode={mode}><GlassScene captureRoot={document.body} appearance={mode==='dark'?'dark':'light'} telemetry={false}>
  <header className="fixture-header"><span>Site</span><nav aria-label="Primary navigation" data-fixture-text-nav="" style={{display:'flex',alignItems:'center',gap:20}}>
   {!narrow&&<><a href="#apps">Apps</a><a href="#about">About</a></>}
   {legacy?controls:<div data-fixture-header-actions="" style={layouts.headerActions}>{controls}</div>}
  </nav></header><section className="examples"><GlassButton style={t.bodyButton} onClick={()=>setEvents('Explore clicked')}>Explore</GlassButton><output aria-live="polite">{events}</output></section>
 </GlassScene></div>
}
function CoordinatedHeaderRow(){
 const coarse=!matchMedia('(pointer:fine)').matches||matchMedia('(any-pointer:coarse)').matches;
 const buttonTheme=coarse?t.touchHeaderButton:t.headerButton,utilityTheme=coarse?t.touchHeaderUtilityTrigger:t.headerUtilityTrigger;
 const artwork=coarse?artworkSlots.touchIconToolbar:artworkSlots.headerIconToolbar,utility=coarse?glyphs.touchHeaderUtilityTrigger:glyphs.headerUtilityTrigger;
 const [mode,setMode]=useState('auto'),[selected,setSelected]=useState('All'),[events,setEvents]=useState('Ready');
 const avatar=<svg data-avatar-art="" data-lg-ignore="" aria-hidden="true" width={artwork} height={artwork} viewBox="0 0 24 24" style={{width:artwork,height:artwork,flex:'none'}}><circle cx="12" cy="12" r="12" fill="#27518b"/><circle cx="12" cy="9" r="5" fill="#f4cba7"/><path d="M3 24c0-7 4-10 9-10s9 3 9 10z" fill="#e7b990"/></svg>;
 return <div data-fixture-mode={mode}><GlassScene captureRoot={document.body} appearance={mode==='dark'?'dark':'light'} telemetry={false}>
  <header className="fixture-header"><span>Studio</span><div style={layouts.headerActions}>
   <GlassMenu><GlassMenuTrigger aria-label="Appearance" radius="capsule" style={coarse?t.touchAppearanceTrigger:t.appearanceTrigger}><GlassAppearanceGlyph mode={mode}/></GlassMenuTrigger><GlassMenuPopup aria-label="Appearance" style={t.appearanceMenu}>{Object.entries(labels).map(([key,label])=><GlassMenuItem key={key} role="menuitemradio" checked={mode===key} icon={<GlassAppearanceGlyph mode={key} context="menu"/>} onSelect={()=>{setMode(key);setEvents('Appearance '+label)}}>{label}</GlassMenuItem>)}</GlassMenuPopup></GlassMenu>
   <GlassToolbar aria-label="Account tools" style={coarse?t.touchIconToolbar:t.headerIconToolbar}><GlassMenu><GlassMenuTrigger aria-label="Account" render={<GlassToolbarButton/>}>{avatar}</GlassMenuTrigger><GlassMenuPopup aria-label="Account" align="end"><GlassMenuItem onSelect={()=>setEvents('Account settings')}>Settings</GlassMenuItem></GlassMenuPopup></GlassMenu></GlassToolbar>
  </div></header>
  <section className="examples" data-fixture-app-row=""><GlassSegmented kind="radio" aria-label="Apps" value={selected} onValueChange={setSelected} style={coarse?t.touchSegmented:t.headerSegmented}>{['All','iWatch','Homestead'].map(v=><GlassSegmentedItem key={v} value={v} aria-label={v}>{v}</GlassSegmentedItem>)}</GlassSegmented><GlassButton aria-label="View" style={buttonTheme} onClick={()=>setEvents('View clicked')}>View</GlassButton></section>
  <section className="examples" data-fixture-action-row=""><GlassMenu><GlassMenuTrigger aria-label="Header More" radius="capsule" style={utilityTheme}><svg data-utility-glyph="" viewBox="0 0 24 24" width={utility} height={utility} style={{width:utility,height:utility}} fill="currentColor" aria-hidden="true">{[6,12,18].map(x=><circle key={x} cx={x} cy="12" r="1.7"/>)}</svg></GlassMenuTrigger><GlassMenuPopup aria-label="Header More"><GlassMenuItem onSelect={()=>setEvents('More selected')}>Update</GlassMenuItem></GlassMenuPopup></GlassMenu><GlassButton aria-label="New Batch" style={buttonTheme} onClick={()=>setEvents('New Batch clicked')}>New Batch</GlassButton><GlassMenu><GlassMenuTrigger aria-label="Generic More" radius="capsule" style={t.menuTrigger}><More/></GlassMenuTrigger><GlassMenuPopup aria-label="Generic More"><GlassMenuItem>Command</GlassMenuItem></GlassMenuPopup></GlassMenu></section>
  <section className="examples"><GlassButton aria-label="Submit" style={buttonTheme} onClick={()=>setEvents('Submit clicked')}>Submit</GlassButton><output aria-live="polite">{events}</output></section>
 </GlassScene></div>
}
createRoot(document.querySelector('#root')).render(fixture.has('menuProfiles')?<MenuProfilesFixture/>:fixture.has('headerRow')?<CoordinatedHeaderRow/>:fixture.has('headerActions')?<IndependentHeaderActions/>:fixture.has('headerGroup')?<CompactHeaderGroup/>:fixture.has('settings')?<Settings/>:<Header/>);
