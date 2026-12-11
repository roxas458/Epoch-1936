import {validateSnapshot} from './map-data.mjs';import {previewPaths} from './menu-atlas.mjs';
self.onmessage=async()=>{try{const r=await fetch('/cshapes1936.geojson');if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();validateSnapshot(data);self.postMessage({ok:true,paths:previewPaths(data)})}catch(e){self.postMessage({ok:false,error:String(e.message||e)})}};
