import {readdirSync} from 'node:fs';import {spawnSync} from 'node:child_process';
for(const dir of ['public','scripts'])for(const name of readdirSync(new URL('../'+dir+'/',import.meta.url))){if(!name.endsWith('.mjs'))continue;const r=spawnSync(process.execPath,['--check',dir+'/'+name],{stdio:'inherit'});if(r.status!==0)process.exit(r.status||1);}
