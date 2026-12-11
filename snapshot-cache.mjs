import {diffState} from './public/state-delta.mjs';
// At most two serialized snapshots per live room, never persisted or keyed by player.
export class SnapshotCache{
 constructor(maxBytes=1024*1024){this.maxBytes=maxBytes;this.rooms=new WeakMap()}
 view(room,full,since,wantsDelta){let history=this.rooms.get(room);if(!history){history=[];this.rooms.set(room,history)}let now=history.find(x=>x.revision===full.revision);if(!now){const raw=JSON.stringify(full.state);if(Buffer.byteLength(raw)>this.maxBytes){history.length=0;return full}now={revision:full.revision,raw};history.push(now);if(history.length>2)history.shift()}if(!wantsDelta||!Number.isSafeInteger(since)||since>=full.revision)return full;const old=history.find(x=>x.revision===since);if(!old)return full;const ops=diffState(JSON.parse(old.raw),JSON.parse(now.raw));if(!ops)return full;const {state,...meta}=full;const delta={...meta,delta:1,base:since,ops};return JSON.stringify(delta).length<now.raw.length?delta:full}
}
