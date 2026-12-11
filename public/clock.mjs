// Shared deterministic wall-clock accumulator. Speed is days per 2 seconds.
export const speeds=Object.freeze([0,1,2,3,4,5]);
export const speedRates=Object.freeze([0,1,2,4,8,16]);
export function createClock(now=0,speed=0){if(!speeds.includes(speed))throw Error('Invalid speed');return {speed,last:now,carry:0}}
export function setSpeed(clock,speed,now){if(!speeds.includes(speed)||!Number.isFinite(now))throw Error('Недопустимая скорость');clock.speed=speed;clock.last=now;clock.carry=0}
export function clockStep(clock,now){if(!Number.isFinite(now)||now<clock.last)return 0;const elapsed=Math.min(now-clock.last,10000);clock.last=now;if(!clock.speed)return 0;const total=clock.carry+elapsed*speedRates[clock.speed]/2000;const days=Math.floor(total);clock.carry=total-days;return days}
