// Build-only semantic token registration. No runtime CSS/renderer duplication.
import {validateTintName} from './index.mjs';
const rgb=color=>{if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color))throw new TypeError('Tint must be #RRGGBB');return color.slice(1).match(/../g).map(n=>parseInt(n,16)/255)};
export function whiteContrast(color){const channels=rgb(color).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);const lum=channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;return 1.05/(lum+.05)}
export function buildTint(name,{light,dark},proof){
 validateTintName(name);if(name==='system')throw new TypeError('System tint is reserved');
 for(const color of [light,dark])if(whiteContrast(color)<4.5)throw new RangeError('Tint fallback must meet white-label contrast 4.5');
 // The real baked face must pass a measured white-label contrast proof, not
 // merely its input RGB. Caller supplies reviewed manifest/pixel test output.
 for(const theme of ['light','dark'])if(!Number.isFinite(proof?.[theme]?.whiteContrast)||proof[theme].whiteContrast<4.5||!(/^[0-9a-f]{64}$/).test(proof[theme].sha256??''))throw new RangeError('Reviewed contrast and SHA256 proof required per theme');
 return ['light','dark'].map(theme=>`[data-gk-theme="${theme}"] .gk-button[data-gk-role="primary"][data-gk-tint="${name}"]{--gk-primary:${theme==='light'?light:dark}}\n[data-gk-theme="${theme}"][data-gk-ready="${theme}"][data-gk-tints~="${name}"] .gk-button[data-gk-role="primary"][data-gk-tint="${name}"]{--gk-paint-primary:url('./assets/${theme}-primary-${name}.webp')}`).join('\n')+'\n';
}
