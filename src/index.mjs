const roles=new Set(['primary','neutral','icon','download']);
const themes=new Set(['light','dark']);
const faces=['circle','pill','download','menu','primary-brand'];
const own=(obj,key)=>Object.hasOwn(obj,key);
const isElement=node=>node && node.nodeType===1;
function element(doc,tag,cls){const node=doc.createElement(tag);if(cls)node.className=cls;return node}
function appendVisual(slot,icon){slot.replaceChildren();if(icon!==null&&icon!==undefined){if(!isElement(icon))throw new TypeError('Icon must be a DOM Element');slot.append(icon)}slot.hidden=!slot.childNodes.length}
export const sizing=Object.freeze({outer:44,inset:4,content:36,chevronGap:4});
export function validateTintName(name){if(typeof name!=='string'||!(/^[a-z][a-z0-9-]{0,31}$/).test(name))throw new TypeError('Invalid semantic tint');return name}
export function validateTheme(theme){if(!themes.has(theme))throw new TypeError('Expected light or dark');return theme}
export function resolveAssetURLs(theme,base=new URL('./assets/',import.meta.url)){
 validateTheme(theme);const origin=new URL(base,import.meta.url);return faces.map(face=>new URL(theme+'-'+face+'.webp',origin).href);
}
export function validateButtonOptions(options={}){
 const role=options.role??'neutral',label=options.label??'',accessibleLabel=options.accessibleLabel??label;
 if(!roles.has(role))throw new TypeError('Unknown GlassKit button role');
 if(typeof label!=='string'||typeof accessibleLabel!=='string'||!accessibleLabel.trim())throw new TypeError('GlassKit button requires an accessible label');
 if(options.icon!=null&&!isElement(options.icon))throw new TypeError('Icon must be a DOM Element');
 if(!['button','submit','reset'].includes(options.type??'button'))throw new TypeError('Invalid button type');
 return {role,label,accessibleLabel,type:options.type??'button'};
}
export function createButton(options={},doc=globalThis.document){
 const validated=validateButtonOptions(options);if(!doc?.createElement)throw new TypeError('Document required');
 const button=element(doc,'button','gk-button'),content=element(doc,'span','gk-content'),icon=element(doc,'span','gk-icon'),label=element(doc,'span','gk-label'),spinner=element(doc,'span','gk-spinner');
 button.type=validated.type;button.dataset.gkRole=validated.role;if(options.tint!==undefined){if(validated.role!=='primary')throw new TypeError('Tint is only valid for primary buttons');button.dataset.gkTint=validateTintName(options.tint)}button.setAttribute('aria-label',validated.accessibleLabel);icon.setAttribute('aria-hidden','true');spinner.setAttribute('aria-hidden','true');label.textContent=validated.label;label.hidden=!validated.label;
 appendVisual(icon,options.icon);content.append(icon,label);button.append(content,spinner);
 const state={disabled:false,busy:false,pressed:null};
 function setState(next={}){
  for(const key of ['disabled','busy'])if(own(next,key))state[key]=!!next[key];
  if(own(next,'pressed'))state.pressed=next.pressed===null?null:!!next.pressed;
  if(own(next,'label')){if(typeof next.label!=='string')throw new TypeError('Invalid label');label.textContent=next.label;label.hidden=!next.label}
  if(own(next,'accessibleLabel')){if(typeof next.accessibleLabel!=='string'||!next.accessibleLabel.trim())throw new TypeError('Accessible label required');button.setAttribute('aria-label',next.accessibleLabel)}
  if(own(next,'icon'))appendVisual(icon,next.icon);
  if(own(next,'tint')&&next.tint!==undefined){if(validated.role!=='primary')throw new TypeError('Tint is only valid for primary buttons');if(next.tint===null)delete button.dataset.gkTint;else button.dataset.gkTint=validateTintName(next.tint)}
  button.disabled=state.disabled||state.busy;button.setAttribute('aria-busy',String(state.busy));button.dataset.gkBusy=String(state.busy);
  if(state.pressed===null)button.removeAttribute('aria-pressed');else button.setAttribute('aria-pressed',String(state.pressed));
 }
 function activate(event){if(button.disabled)return;options.onPress?.(event)}
 button.addEventListener('click',activate);setState(options);
 return {element:button,setState,destroy(){button.removeEventListener('click',activate)}};
}
export function setupMaterials(root=globalThis.document?.documentElement,{loadImage,assetBase=new URL('./assets/',import.meta.url),tints=[]}={}){
 if(!root?.dataset)throw new TypeError('Root element required');
 const names=[...new Set(tints.map(validateTintName))].filter(name=>name!=='system');let revision=0,disposed=false;const decode=loadImage??(url=>{const image=new Image();image.src=url;return image.decode()});
 async function setTheme(theme){validateTheme(theme);if(disposed)return false;const id=++revision;root.dataset.gkTheme=theme;delete root.dataset.gkReady;delete root.dataset.gkTints;
  try{await Promise.all(resolveAssetURLs(theme,assetBase).map(decode));if(disposed||id!==revision)return false;root.dataset.gkReady=theme;const ready=await Promise.all(names.map(async name=>{try{await decode(new URL(theme+'-primary-'+name+'.webp',assetBase).href);return name}catch{return null}}));if(disposed||id!==revision)return false;root.dataset.gkTints=ready.filter(Boolean).join(' ');return true}
  catch{return false}
 }
 return {setTheme,destroy(){disposed=true;revision++;delete root.dataset.gkReady;delete root.dataset.gkTints}};
}
function uniqueMenuGroups(groups){const ids=new Set(),groupIDs=new Set();for(const group of groups){if(typeof group.id!=='string'||groupIDs.has(group.id)||typeof group.label!=='string'||!Array.isArray(group.items))throw new TypeError('Menu groups need a unique id, label and items');groupIDs.add(group.id);if(group.radio&&group.items.filter(i=>i.id===group.selected).length!==1)throw new TypeError('Radio menu requires one valid selected item');for(const item of group.items){if(typeof item.id!=='string'||ids.has(item.id)||typeof item.label!=='string'||!item.label.trim())throw new TypeError('Unique menu item id and label required');ids.add(item.id);if(item.icon!=null&&!isElement(item.icon))throw new TypeError('Menu icon must be a DOM Element')}}}
let nextMenuID=0;
export function createMenu({label,triggerLabel,labelIcon=null,role='neutral',tint,groups,onSelect},doc=globalThis.document){
 uniqueMenuGroups(groups);
 const wrapper=element(doc,'div','gk-menu-host'),toggle=createButton({role,tint,label:triggerLabel,accessibleLabel:label,icon:labelIcon},doc),menu=element(doc,'div','gk-menu'),rows=[];
 const button=toggle.element;menu.id='gk-menu-'+(++nextMenuID);menu.hidden=true;menu.setAttribute('role','menu');menu.setAttribute('aria-label',label);button.setAttribute('aria-haspopup','menu');button.setAttribute('aria-controls',menu.id);button.setAttribute('aria-expanded','false');
 const chevron=doc.createElementNS('http://www.w3.org/2000/svg','svg');for(const [key,value] of Object.entries({class:'gk-chevron',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}))chevron.setAttribute(key,value);const path=doc.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','m8 9 4-4 4 4m-8 6 4 4 4-4');chevron.append(path);button.querySelector('.gk-content').append(chevron);
 for(const group of groups){const section=element(doc,'div','gk-menu-group'),heading=element(doc,'p','gk-menu-heading');section.setAttribute('role','group');section.setAttribute('aria-label',group.label);heading.textContent=group.label;heading.setAttribute('aria-hidden','true');section.append(heading);
  for(const item of group.items){const row=element(doc,'button','gk-menu-item');row.type='button';row.tabIndex=-1;row.disabled=!!item.disabled;row.dataset.gkItem=item.id;row.setAttribute('role',group.radio?'menuitemradio':'menuitem');if(group.radio)row.setAttribute('aria-checked',String(group.selected===item.id));
   const check=element(doc,'span','gk-check');check.textContent='✓';check.setAttribute('aria-hidden','true');const copy=element(doc,'span','gk-menu-label');copy.textContent=item.label;row.append(check);if(item.icon){const icon=element(doc,'span','gk-menu-icon');icon.setAttribute('aria-hidden','true');icon.append(item.icon);row.append(icon)}row.append(copy);
   row.addEventListener('click',event=>{if(row.disabled)return;close(true);onSelect?.(group.id,item.id,event)});section.append(row);rows.push(row)
  }menu.append(section)
 }wrapper.append(button,menu);
 const available=()=>rows.filter(row=>!row.disabled);
 function positionMenu(){if(menu.hidden)return;const win=doc.defaultView;if(!win)return;const margin=8,gap=8,anchor=wrapper.getBoundingClientRect();menu.dataset.gkAlign='start';menu.dataset.gkSide='down';menu.style.removeProperty('--gk-menu-shift');menu.style.removeProperty('--gk-menu-space');const height=menu.getBoundingClientRect().height,below=Math.max(0,win.innerHeight-anchor.bottom-gap-margin),above=Math.max(0,anchor.top-gap-margin);if(height>below&&above>below)menu.dataset.gkSide='up';menu.style.setProperty('--gk-menu-space',Math.max(0,menu.dataset.gkSide==='up'?above:below)+'px');const rect=menu.getBoundingClientRect();if(rect.right>win.innerWidth-margin)menu.dataset.gkAlign='end';const aligned=menu.getBoundingClientRect(),shift=Math.max(margin-aligned.left,Math.min(0,win.innerWidth-margin-aligned.right));menu.style.setProperty('--gk-menu-shift',shift+'px')}
 function open(last=false){if(button.disabled)return;menu.hidden=false;button.setAttribute('aria-expanded','true');positionMenu();const choices=available();(choices[last?choices.length-1:0]||button).focus()}
 function reposition(event){if(!menu.hidden&&!(event.target?.nodeType&&menu.contains(event.target)))positionMenu()}
 function close(restore=false){menu.hidden=true;button.setAttribute('aria-expanded','false');if(restore&&button.isConnected)button.focus()}
 function onToggle(){if(menu.hidden)open();else close(true)}
 function keyboard(event){if(event.key==='Escape'&&!menu.hidden){event.preventDefault();event.stopPropagation();close(true);return}
  if(menu.hidden&&event.target===button&&['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();open(event.key==='ArrowUp');return}
  if(menu.hidden||!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;const choices=available();if(!choices.length)return;event.preventDefault();const index=choices.indexOf(doc.activeElement),next=event.key==='Home'?0:event.key==='End'?choices.length-1:(index+(event.key==='ArrowDown'?1:-1)+choices.length)%choices.length;choices[next].focus()
 }
 function outside(event){if(!menu.hidden&&!wrapper.contains(event.target))close()}
 function leave(event){if(!menu.hidden&&event.relatedTarget&&!wrapper.contains(event.relatedTarget))close()}
 button.addEventListener('click',onToggle);wrapper.addEventListener('keydown',keyboard);wrapper.addEventListener('focusout',leave);doc.addEventListener('pointerdown',outside);doc.defaultView?.addEventListener('resize',reposition);doc.defaultView?.addEventListener('scroll',reposition,true);
 return {element:wrapper,button,menu,open,close,setTrigger(next){toggle.setState(next);if(button.disabled)close()},setSelection(groupID,itemID){const group=groups.find(g=>g.id===groupID&&g.radio);if(!group||!group.items.some(i=>i.id===itemID))throw new TypeError('Unknown radio choice');for(const row of rows.filter(r=>group.items.some(i=>i.id===r.dataset.gkItem)))row.setAttribute('aria-checked',String(row.dataset.gkItem===itemID))},destroy(){close();button.removeEventListener('click',onToggle);wrapper.removeEventListener('keydown',keyboard);wrapper.removeEventListener('focusout',leave);doc.removeEventListener('pointerdown',outside);doc.defaultView?.removeEventListener('resize',reposition);doc.defaultView?.removeEventListener('scroll',reposition,true);toggle.destroy()}};
}
export function createHeader({label,leading=[],trailing=[]}={},doc=globalThis.document){
 const header=element(doc,'div','gk-header'),start=element(doc,'div','gk-header-leading'),end=element(doc,'div','gk-header-trailing');
 if(label){header.setAttribute('role','group');header.setAttribute('aria-label',label)}
 for(const child of leading)start.append(child);for(const child of trailing)end.append(child);header.append(start,end);return header;
}
