// Original small seamless RGBA textures. No commercial art assets or random runtime state.
export const textureNames=Object.freeze(['land','ocean','forest','desert','plain']);
const tau=Math.PI*2;
const wave=(x,y,k,l,phase)=>Math.sin(tau*(k*x+l*y)+phase);
export function createMapTexture(kind,size=64){if(!textureNames.includes(kind)||![32,64,128].includes(size))throw Error('Invalid map texture');const data=new Uint8Array(size*size*4);
for(let y=0;y<size;y++)for(let x=0;x<size;x++){const u=x/size,v=y/size,i=(y*size+x)*4;
const grain=wave(u,v,17,13,1)*.34+wave(u,v,11,-19,2)*.24+wave(u,v,7,9,0)*.20+wave(u,v,3,-4,2)*.22;
const broad=wave(u,v,2,1,1)*.45+wave(u,v,1,-2,0)*.35+wave(u,v,3,3,2)*.20;
let rgb,alpha;if(kind==='ocean'){const n=4*grain+6*broad+2*wave(u,v,1,8,2);rgb=[35+n,52+n,72+n];alpha=255}
else if(kind==='land'){rgb=grain>0?[235,224,193]:[27,35,29];alpha=Math.round(Math.abs(grain)*44+Math.abs(broad)*12)}
else if(kind==='forest'){rgb=grain>.25?[97,116,76]:[28,61,42];alpha=Math.round(32+Math.abs(grain)*48)}
else if(kind==='desert'){rgb=grain>0?[218,192,132]:[147,114,71];alpha=Math.round(29+Math.abs(grain)*47)}
else {rgb=grain>0?[194,200,146]:[81,104,61];alpha=Math.round(23+Math.abs(grain)*37)}
data[i]=rgb[0];data[i+1]=rgb[1];data[i+2]=rgb[2];data[i+3]=alpha;
}return {width:size,height:size,data}}
export function textureStrength(mode){return mode==='physical'?.9:['political','regions'].includes(mode)?.65:.23}
export function naturalRegionKind(properties={}){const type=String(properties.featurecla??properties.FEATURECLA??properties.featureClass??'').trim().toLowerCase();if(/^(forest|rain ?forest|woodland)$/.test(type))return 'forest';if(type==='desert')return 'desert';if(/^(plain|plains|grassland|prairie|steppe)$/.test(type))return 'plain';return null}
export const geographicLayers=Object.freeze(['lakes','rivers','peaks','landscapes','coast']);
