import {createButton,createMenu,createHeader,setupMaterials} from '../src/index.mjs';
const get=id=>document.getElementById(id);
const status=text=>get('sampleStatus').textContent=text;
const materials=setupMaterials(document.documentElement,{tints:['ocean']});
function glyph(name){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');for(const [key,value] of Object.entries({viewBox:'0 0 24 24',width:'20',height:'20',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(key,value);const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',name==='plus'?'M12 5v14M5 12h14':name==='arrow'?'M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3':name==='more'?'M4 12h1m6 0h2m6 0h1':'M12 4v16M4 12h16');svg.append(p);return svg}
function sample(parent,label,node){const box=document.createElement('div'),caption=document.createElement('p');box.className='sample';caption.textContent=label;box.append(caption,node);get(parent).append(box)}
function button(parent,caption,options){const control=createButton({...options,onPress:options.onPress??(()=>status(caption+' activated'))});sample(parent,caption,control.element);return control}
button('buttons','System primary',{role:'primary',label:'Continue'});
button('buttons','Optional Ocean tint',{role:'primary',tint:'ocean',icon:glyph('plus'),label:'New item'});
button('buttons','Neutral',{label:'Details'});
button('buttons','Icon only',{role:'icon',icon:glyph('more'),accessibleLabel:'More options'});
button('buttons','Download',{role:'download',icon:glyph('arrow'),label:'Downloads'});
button('states','Disabled',{role:'primary',label:'Unavailable',disabled:true});
button('states','Loading',{role:'primary',label:'Saving',busy:true});
const pressed=button('states','Pressed toggle',{label:'Selected',pressed:true,onPress:()=>{const next=pressed.element.getAttribute('aria-pressed')!=='true';pressed.setState({pressed:next});status('Selected: '+next)}});
const menu=createMenu({label:'More actions',triggerLabel:'Actions',groups:[{id:'action',label:'Actions',items:[{id:'import',label:'Import file'},{id:'export',label:'Export file'},{id:'unavailable',label:'Unavailable',disabled:true}]}],onSelect:(group,id)=>status('Action: '+id)});
sample('pickers','Action menu',menu.element);
const chosen={destination:'Website',device:'iPhone',appearance:'Dark'};const choices=[['destination','Destination',['Website','App Store']],['device','Device',['iPhone','iPhone Duo','iPad']],['appearance','Appearance',['Dark','Light']]];
const summary=()=>Object.values(chosen).join(' · ');
const view=createMenu({label:'View: '+summary(),triggerLabel:summary(),groups:choices.map(([id,label,items])=>({id,label,radio:true,selected:chosen[id],items:items.map(label=>({id:label,label}))})),onSelect:(group,id)=>{chosen[group]=id;view.setSelection(group,id);view.setTrigger({label:summary(),accessibleLabel:'View: '+summary()});status('View updated')}});
sample('pickers','Grouped picker',view.element);
const title=document.createElement('strong');title.textContent='Example toolbar';
get('header').append(createHeader({label:'Example toolbar',leading:[title],trailing:[createButton({role:'icon',icon:glyph('more'),accessibleLabel:'Toolbar options'}).element,createButton({role:'primary',label:'Create',icon:glyph('plus')}).element]}));
const theme=createButton({label:'Dark appearance',onPress:()=>setTheme(document.documentElement.dataset.gkTheme==='dark'?'light':'dark')});get('theme').append(theme.element);
async function setTheme(value){await materials.setTheme(value);const label=value==='dark'?'Light appearance':'Dark appearance';theme.setState({label,accessibleLabel:label})}
window.gallery={setTheme,menu,view};
await setTheme(new URLSearchParams(location.search).get('theme')==='dark'?'dark':'light');
