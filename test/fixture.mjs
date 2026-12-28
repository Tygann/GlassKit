import {createButton,createMenu,createHeader,setupMaterials} from '../src/index.mjs';
const input=document.createElementNS('http://www.w3.org/2000/svg','svg');input.setAttribute('viewBox','0 0 24 24');input.setAttribute('width','20');input.setAttribute('height','20');
const fixture=window.fixture={presses:0,selection:'',materials:setupMaterials(document.documentElement,{tints:['ocean']})};
fixture.invalidTintRejected=false;try{createButton({role:'neutral',label:'Invalid',tint:'ocean'})}catch(e){fixture.invalidTintRejected=e instanceof TypeError}
const save=createButton({role:'primary',label:'Save',onPress:()=>fixture.presses++});
const tinted=createButton({role:'primary',tint:'ocean',label:'Ocean'});
const icon=createButton({role:'icon',accessibleLabel:'Open settings',icon:input});
const busy=createButton({label:'Busy action',busy:true});
const view=createMenu({label:'View: Website · iPhone · Dark',triggerLabel:'Website · iPhone · Dark',groups:[
{id:'destination',label:'Destination',radio:true,selected:'website',items:[{id:'website',label:'Website'},{id:'store',label:'App Store'}]},
{id:'device',label:'Device',radio:true,selected:'iphone',items:[{id:'iphone',label:'iPhone'},{id:'ipad',label:'iPad'}]},
{id:'appearance',label:'Appearance',radio:true,selected:'dark',items:[{id:'dark',label:'Dark'},{id:'light',label:'Light'}]}],onSelect:(group,item)=>{fixture.selection=group+':'+item;view.setSelection(group,item)}});
document.getElementById('host').append(createHeader({label:'Header',leading:[save.element],trailing:[icon.element]}),busy.element,tinted.element,view.element);
await fixture.materials.setTheme('light');
