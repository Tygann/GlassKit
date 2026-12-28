import {createGlassScene} from '@tygann/glasskit';
const target=document.querySelector('#native');
const scene=createGlassScene({root:document.querySelector('#scene'),appearance:'dark',telemetry:false});
const surface=scene.addSurface(target,{radius:'capsule',material:'regular'});
let count=0;target.addEventListener('click',()=>document.querySelector('#status').textContent='Native clicks: '+(++count));
window.vanillaProof={scene,surface,disposed:false};
document.querySelector('#destroy').addEventListener('click',()=>{surface.remove();scene.destroy();window.vanillaProof.disposed=true});
