import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,restoreWorld,advanceDays,countries} from './public/world.mjs';
import {advanceWorldIntelligence,worldRankingLabels,worldCycleLabels} from './public/world-intelligence.mjs';

test('world intelligence starts with a complete live overview and full rankings',()=>{
  const s=initial(),w=s.worldIntelligence;
  assert.equal(w.schema,1);
  assert.equal(w.updated,0);
  assert.equal(w.metrics.cycle,'stable');
  assert.equal(w.metrics.output,Object.values(s.nations).reduce((sum,n)=>sum+n.economy.output,0));
  assert.equal(w.metrics.populationCoverage,Object.values(s.nations).filter(n=>n.economy.population!==null).length);
  assert.deepEqual(Object.keys(w.rankings).sort(),Object.keys(worldRankingLabels).sort());
  for(const list of Object.values(w.rankings)){
    assert.equal(list.length,Object.keys(countries).length);
    assert.equal(new Set(list.map(x=>x.country)).size,Object.keys(countries).length);
    assert.ok(list.every((x,i)=>!i||list[i-1].value>=x.value));
  }
  assert.ok(Object.hasOwn(worldCycleLabels,w.metrics.cycle));
});

test('world rankings react to country output and cross-border trade flows',()=>{
  const s=initial();
  s.nations.FRA.economy.output=1e8;
  s.nations.FRA.globalTrade.daily.imports=125;
  s.nations.FRA.globalTrade.daily.exports=275;
  advanceWorldIntelligence(s);
  assert.equal(s.worldIntelligence.rankings.output[0].country,'FRA');
  assert.equal(s.worldIntelligence.rankings.trade[0].country,'FRA');
  assert.equal(s.worldIntelligence.metrics.tradeVolume,400);
  assert.equal(s.worldIntelligence.updated,s.day);
});

test('monthly world reports are deterministic, bounded and never duplicated',()=>{
  const s=initial();
  advanceDays(s,30,[]);
  const w=s.worldIntelligence;
  assert.equal(w.revision,1);
  assert.equal(w.history.length,1);
  assert.equal(w.history[0].day,30);
  assert.ok(Object.hasOwn(worldCycleLabels,w.history[0].cycle));
  advanceWorldIntelligence(s);
  assert.equal(w.revision,1);
  assert.equal(w.history.length,1);
  advanceDays(s,30,[]);
  assert.equal(w.revision,2);
  assert.deepEqual(w.history.map(x=>x.day),[30,60]);
});

test('legacy saves migrate without fabricated history; invalid world reports are rejected',()=>{
  const s=initial();
  advanceDays(s,45,['FRA']);
  const legacy=JSON.parse(JSON.stringify(s));
  delete legacy.worldIntelligence;
  delete legacy.engine;
  legacy.nations.FRA.budget=17;
  const restored=restoreWorld(legacy);
  assert.equal(restored.nations.FRA.budget,17);
  assert.equal(restored.worldIntelligence.updated,45);
  assert.equal(restored.worldIntelligence.history.length,0);
  const corrupt=JSON.parse(JSON.stringify(restored));
  corrupt.worldIntelligence.metrics.pressure=101;
  assert.throws(()=>restoreWorld(corrupt),/мировая аналитика/);
});
