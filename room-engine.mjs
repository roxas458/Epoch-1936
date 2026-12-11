import {randomBytes} from 'node:crypto';
import {initial,apply,countries,advanceDays,restoreWorld} from './public/world.mjs';
import {createClock,clockStep,setSpeed} from './public/clock.mjs';
import {phrases,maxPlayers,maxSpectators} from './public/network-protocol.mjs';
const token=()=>randomBytes(24).toString('hex');
const safeName=s=>typeof s==='string'&&s.length<=40&&/^[\p{L}\p{N} ._-]+$/u.test(s);
export class RoomEngine {
 constructor(now=Date.now){this.now=now;this.rooms=new Map()}
 create(b={}){if(this.rooms.size>=40)throw Error('Лимит комнат');let code;do{code=randomBytes(4).toString('hex')}while(this.rooms.has(code));const host=token(),r={host,state:initial(b.scenario??'classic'),players:new Map(),revision:0,eventRevision:0,clock:createClock(this.now()),lastActive:this.now(),name:'Партия '+code.toUpperCase(),public:b.public===true,phase:'lobby',chat:[],nextChat:1};this.rooms.set(code,r);return {code,host,...this.view(r)}}
 view(r){return {state:r.state,players:[...r.players.values()].filter(x=>x.id).map(x=>x.id),roster:[...r.players.values()].map(x=>({id:x.id,seat:x.seat,ready:x.ready,spectator:!x.id})),revision:r.revision,eventRevision:r.eventRevision,speed:r.clock.speed,fault:r.fault||null,phase:r.phase,name:r.name,public:r.public,chat:r.chat}}
 list(){return [...this.rooms].filter(([,r])=>r.public).map(([code,r])=>({code,name:r.name,phase:r.phase,players:[...r.players.values()].filter(x=>x.id).length,spectators:[...r.players.values()].filter(x=>!x.id).length,day:r.state.day,scenario:r.state.scenario?.id||'classic'}))}
 get(code){return this.rooms.get(code)}
 touch(r){r.lastActive=this.now()}
 changed(r){r.revision++;r.eventRevision++;this.touch(r)}
 authorized(r,key,host){return typeof host==='string'&&host===r.host||typeof key==='string'&&r.players.has(key)}
 requireHost(r,host){if(typeof host!=='string'||host!==r.host)throw Error('Только создатель комнаты')}
 join(r,b){const spectator=b.spectator===true;const count=[...r.players.values()].filter(p=>spectator?!p.id:!!p.id).length;if(count>=(spectator?maxSpectators:maxPlayers))throw Error('Лимит участников');if(!spectator&&(r.phase!=='lobby'||!Object.hasOwn(countries,b.id)||[...r.players.values()].some(p=>p.id===b.id)))throw Error('Страна недоступна или партия уже началась');const key=token(),id=spectator?null:b.id;let seat=1;while([...r.players.values()].some(p=>p.seat===seat))seat++;r.players.set(key,{id,seat,ready:false,lastChat:null});this.changed(r);return {key,id,spectator,...this.view(r)}}
 resume(r,b){if(!this.authorized(r,b.key,b.host))throw Error('Ключ сессии недействителен');this.touch(r);const p=r.players.get(b.key);return {id:p?.id||null,spectator:!!p&&!p.id,...this.view(r)}}
 leave(r,b){if(!r.players.has(b.key))throw Error('Ключ сессии недействителен');if(r.phase==='running'&&r.players.get(b.key).id)throw Error('Для восстановления оставьте место закреплённым');r.players.delete(b.key);this.changed(r);return this.view(r)}
 controlled(r){return [...r.players.values()].flatMap(p=>p.id?[p.id]:[])}
 act(r,b){const a=b.action,p=r.players.get(b.key);if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Неверное действие');
 if(a.type==='startLobby'){this.requireHost(r,b.host);if(r.phase!=='lobby'||!this.controlled(r).length||[...r.players.values()].some(x=>x.id&&!x.ready))throw Error('Все игроки должны быть готовы');r.phase='running';setSpeed(r.clock,1,this.now());this.changed(r);return this.view(r)}
 if(a.type==='setClock'&&b.host===r.host){if(r.phase!=='running')throw Error('Партия ещё не началась');if(![0,1,2,3,4,5].includes(a.speed))throw Error('Недопустимая скорость');if(r.fault&&a.speed!==0)throw Error('Комната остановлена из-за ошибки симуляции');this.tickRoom(r,this.now());if(r.fault&&a.speed!==0)throw Error('Комната остановлена');setSpeed(r.clock,a.speed,this.now());this.changed(r);return this.view(r)}
 if(!p)throw Error('Сначала войдите в комнату');
 if(a.type==='chat'){if(!Object.hasOwn(phrases,a.phrase))throw Error('Доступны только игровые фразы');const now=this.now();if(p.lastChat!==null&&now-p.lastChat<3000)throw Error('Подождите перед следующим сообщением');p.lastChat=now;r.chat.push({id:r.nextChat++,seat:p.seat,country:p.id,phrase:a.phrase,day:r.state.day});r.chat=r.chat.slice(-40);this.changed(r);return this.view(r)}
 if(!p.id)throw Error('Наблюдатель не управляет игрой');
 if(a.type==='ready'){if(r.phase!=='lobby'||typeof a.value!=='boolean')throw Error('Готовность доступна в лобби');p.ready=a.value;this.changed(r);return this.view(r)}
 if(a.type==='chooseCountry'){if(r.phase!=='lobby'||!Object.hasOwn(countries,a.id)||[...r.players.values()].some(x=>x!==p&&x.id===a.id))throw Error('Страна недоступна');p.id=a.id;p.ready=false;this.changed(r);return this.view(r)}
 if(r.phase!=='running')throw Error('Партия ещё не началась');if(r.fault)throw Error('Комната остановлена из-за ошибки симуляции');
 if(a.type==='setClock'||a.type==='tick')this.requireHost(r,b.host);
 if(a.type==='setClock'){this.tickRoom(r,this.now());setSpeed(r.clock,a.speed,this.now())}else {const next=structuredClone(r.state);apply(next,p.id,a,this.controlled(r));r.state=next}this.changed(r);return this.view(r)}
 tickRoom(r,now){if(r.phase!=='running')return;const days=clockStep(r.clock,now);if(days){advanceDays(r.state,days,this.controlled(r));r.revision++}}
 tick(){const now=this.now();for(const [code,r] of this.rooms){if(now-r.lastActive>6*3600000){this.rooms.delete(code);continue}try{this.tickRoom(r,now)}catch(e){setSpeed(r.clock,0,now);r.fault='Ошибка симуляции. Партия остановлена.';this.changed(r);console.error('Room tick failed',code,e.message)}}}
 checkpoint(){return {version:1,rooms:[...this.rooms].map(([code,r])=>({code,...r,players:[...r.players]}))}}
 restore(data){if(data?.version!==1||!Array.isArray(data.rooms)||data.rooms.length>40)throw Error('Неверное сохранение сервера');const now=this.now(),restored=new Map();for(const x of data.rooms){if(!/^[a-f0-9]{8}$/.test(x.code)||typeof x.host!=='string'||!Array.isArray(x.players)||!x.state?.nations||!Number.isSafeInteger(x.state.day)||!['lobby','running'].includes(x.phase)||x.players.length>maxPlayers+maxSpectators||!Number.isFinite(x.lastActive))throw Error('Повреждённая комната');if(now-x.lastActive>6*3600000)continue;const {code,...r}=x;r.players=new Map(x.players);restoreWorld(r.state);r.clock=createClock(now,0);r.revision++;r.eventRevision++;restored.set(code,r)}this.rooms=restored;return restored.size}
}
