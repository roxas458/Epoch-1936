import {randomBytes} from 'node:crypto';
import {initial,apply,countries,advanceDays} from './public/world.mjs';
import {createClock,clockStep,setSpeed} from './public/clock.mjs';
const token=()=>randomBytes(16).toString('hex');
export class RoomEngine {
 constructor(now=Date.now){this.now=now;this.rooms=new Map()}
 create(){if(this.rooms.size>=100)throw Error('Лимит комнат');let code;do{code=randomBytes(4).toString('hex')}while(this.rooms.has(code));const host=token(),r={host,state:initial(),players:new Map(),revision:0,eventRevision:0,clock:createClock(this.now()),lastActive:this.now()};this.rooms.set(code,r);return {code,host,...this.view(r)}}
 view(r){return {state:r.state,players:[...r.players.values()].map(x=>x.id),revision:r.revision,eventRevision:r.eventRevision,speed:r.clock.speed}}
 get(code){const r=this.rooms.get(code);if(r)r.lastActive=this.now();return r}
 changed(r){r.revision++;r.eventRevision++}
 join(r,b){if(!Object.hasOwn(countries,b.id)||[...r.players.values()].some(p=>p.id===b.id))throw Error('Страна недоступна или занята');const key=token();r.players.set(key,{id:b.id});this.changed(r);return {key,...this.view(r)}}
 act(r,b){const player=r.players.get(b.key);if(!player)throw Error('Сначала выберите страну');const a=b.action;if(a?.type==='setClock'||a?.type==='tick'){if(b.host!==r.host)throw Error('Время управляется создателем комнаты')}
 if(a?.type==='setClock'){this.tickRoom(r,this.now());setSpeed(r.clock,a.speed,this.now())}else apply(r.state,player.id,a,[...r.players.values()].map(p=>p.id));this.changed(r);return this.view(r)}
 tickRoom(r,now){const days=clockStep(r.clock,now);if(days){advanceDays(r.state,days,[...r.players.values()].map(p=>p.id));r.revision++}}
 tick(){const now=this.now();for(const [code,r] of this.rooms){if(now-r.lastActive>6*3600000){this.rooms.delete(code);continue}this.tickRoom(r,now)}}
}
