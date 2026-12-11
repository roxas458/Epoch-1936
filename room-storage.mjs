import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {join} from 'node:path';
export class RoomStorage{
 constructor(dir){this.dir=dir;this.pending=null}
 async load(engine){try{const raw=await readFile(join(this.dir,'rooms.json'),'utf8');return engine.restore(JSON.parse(raw))}catch(e){if(e.code==='ENOENT')return 0;throw e}}
 async save(engine){if(this.pending)return this.pending;const snapshot=JSON.stringify(engine.checkpoint());this.pending=(async()=>{await mkdir(this.dir,{recursive:true,mode:0o700});const temp=join(this.dir,'rooms.tmp');await writeFile(temp,snapshot,{mode:0o600});await rename(temp,join(this.dir,'rooms.json'))})();try{await this.pending}finally{this.pending=null}}
}
