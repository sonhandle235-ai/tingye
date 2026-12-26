'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
global.THREE = require('../vendor/three.min.js');
global.Run = require('../src/game-logic.js');
require('../src/kart-words.js');
require('../src/kart-race.js');
const W = global.KartWords, K = global.KartRace, road = K.road();
const input = {steer:0, drift:false, brake:false};
const newRace = (hard=false) => {
  const {words} = W.packs[0];
  return K.start(road, K.questions(words,words,'mix',W.art), hard);
};
const tick = (s, controls=input) => K.tick(s,1/60,controls);
test('四个图词包共 48 个独立词条，每个单词都在例句中，画面完全离线', () => {
  const keys = new Set(), ids = new Set();
  assert.equal(W.packs.length,4);
  for (const {words} of W.packs) {
    assert.equal(words.length,12);
    for (const w of words) {
      assert.ok(w.en && w.zh && w.ipa && w.example && w.translation);
      assert.ok(w.example.toLowerCase().includes(w.en));
      assert.ok(!keys.has(w.en)); keys.add(w.en);
      const svg = W.art(w.en);
      assert.match(svg,/^<svg.*<\/svg>$/);
      assert.doesNotMatch(svg,/<image|<script|<text|href=|<foreignObject|NaN|undefined/i);
      for (const [,id] of svg.matchAll(/ id="([^"]*)"/g)) {
        assert.ok(!ids.has(id)); ids.add(id);
      }
      for (const [,id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes('id="'+id+'"'));
    }
  }
  for (const key of ['',undefined,'absent','__proto__','constructor']) assert.equal(W.art(key),'');
});
test('内置题库四选一选项不重样，混合题型轮换，缺少插图则回退到中文', () => {
  for (const {words} of W.packs) {
    const qs = K.questions(words,words,'mix',W.art);
    for (const [i,q] of qs.entries()) {
      assert.equal(q.kind,['pic','cn','en'][i%3]);
      assert.equal(q.options[q.correctIndex],words[i]);
      for (const key of ['en','zh']) assert.equal(new Set(q.options.map(o=>o[key])).size,4);
    }
  }
  const custom = {en:'garden',zh:'花园'};
  assert.equal(K.questions([custom], W.packs[0].words, 'pic', W.art)[0].kind,'cn');
});
test('沿环路在每道知识门暂停，答题只接收一次，答对且跟读达标有加速，答错会降速，最后通过终点', () => {
  for (const hard of [false,true]) for (const count of [1,4,8,12]) {
    const {words}=W.packs[0],s=K.start(road,K.questions(words.slice(0,count),words,'mix',W.art),hard);
    let steps=0;
    while(s.phase!=='done'&&steps++<9000){
      tick(s);
      assert.ok(s.x>=-road.width&&s.x<=road.width);
      if(s.phase!=='question')continue;
      const d=s.d,i=s.gate,q=s.level.gates[i].question;
      tick(s);assert.equal(s.d,d);
      const ok=i%2===0;
      const chosen=ok?q.correctIndex:(q.correctIndex+1)%4;
      const a=K.answer(s,chosen,1.5);
      assert.equal(a.ok,ok);
      assert.equal(s.phase,'feedback');
      K.answer(s,chosen,1.5);
      assert.equal(s.attempts.length,i+1);
      tick(s);assert.equal(s.d,d);
      const speed=s.speed;
      K.resume(s,ok?70:null);
      assert.equal(s.gate,i+1);
      assert.equal(s.phase,'running');
      if(ok)assert.ok(s.boost>0);
      else assert.ok(s.speed<speed);
    }
    assert.equal(s.phase,'done');
    assert.equal(s.correct,Math.ceil(count/2));
    assert.equal(s.attempts.length,count);
    assert.ok(s.d>=road.finish);
  }
});
test('弯道有左右转向，环路首尾相连', () => {
  const samples=Array.from({length:150},(_,i)=>road.turn(road.length*i/150));
  assert.ok(Math.min(...samples)<-.01 && Math.max(...samples)>.01);
  const a=road.at(0),b=road.at(road.length);
  assert.ok(Math.hypot(a.x-b.x,a.z-b.z,a.y-b.y)<1e-5);
});
test('撞墙回弹、撞锥旋转、碰车分离，每次撞击均降速并产生短暂保护',()=>{
  for(const type of ['wall','cone','kart']){
    const s=newRace();s.items=[];s.speed=24;
    if(type==='wall'){s.x=road.width-1.045;s.vx=7}
    if(type==='cone')s.items=[{type:'cone',d:.4,x:.3,active:true}];
    if(type==='kart'){s.ai[0].x=.2;s.ai[0].d=.4}
    tick(s);
    assert.equal(s.collisions,1);
    assert.ok(s.events.some(e=>e.type==='hit'&&e.val.type===type));
    assert.ok(s.safe>0&&s.shake>0&&s.hit>0&&s.speed<24&&s.vx<0);
    if(type==='cone')assert.ok(s.spin!==0&&!s.items[0].active);
    if(type==='kart')assert.ok(s.ai[0].stun>0&&s.ai[0].vx>0);
    tick(s); assert.equal(s.collisions,1);
  }
});
test('持续漂移能蓄能，松开后短喷，满氮时可单次主动加速', () => {
  const s=newRace();s.speed=23;s.ai=[];s.items=[];
  assert.equal(K.nitro(s),false);
  s.nitro=90;
  for(let i=0;i<36;i++)tick(s,{...input,drift:true,steer:1});
  assert.equal(s.nitro,100);
  tick(s);
  assert.ok(s.boost>0);
  assert.equal(K.nitro(s),true);
  assert.equal(s.nitro,0);
  assert.equal(K.nitro(s),false);
});

test('进阶词书覆盖 48 个额外单词，支持双向释义练习和双语例句',()=>{
  require('../src/kart-advanced.js');
  const all=W.packs.flatMap(p=>p.words);
  assert.equal(new Set(all.map(w=>w.en)).size,96);
  for(const {words} of W.packs.slice(4)){
    assert.equal(words.length,24);
    for(const kind of ['cn','en','pic']){
      for (const q of K.questions(words,words,kind,W.art)){
        assert.equal(q.kind,kind==='pic'?'cn':kind);
        assert.equal(q.options[q.correctIndex],q.word);
        assert.ok(q.word.example.toLowerCase().includes(q.word.en));
        assert.ok(q.word.translation&&q.word.ipa);
        assert.equal(new Set(q.options.map(o=>o.zh)).size,4);
      }
    }
  }
});
test('选择不认识会记录错词，答题不推进驾驶时间，恢复后仍可控制',()=>{
  const s=newRace();
  while(s.phase==='running')tick(s);
  const old=s.time;
  const answer=K.answer(s,-1,18);
  assert.equal(answer.ok,false);assert.equal(answer.reason,'unknown');
  assert.equal(s.time,old);assert.equal(s.correct,0);
  K.resume(s);assert.equal(s.gate,1);assert.equal(s.phase,'running');
  tick(s);assert.ok(s.time>old);
});
test('氮气超车触发推开动作，对手赛车之间也保持侧向间距',()=>{
  const s=newRace();s.nitro=100;s.speed=25;K.nitro(s);
  Object.assign(s.ai[0],{x:1,d:.2});
  s.ai[1].x=s.ai[2].x=.5;s.ai[1].d=s.ai[2].d=5;
  s.safe=0;tick(s);
  assert.ok(s.events.some(e=>e.type==='pass'));
  assert.ok(s.ai[0].vx>0&&s.boost>0);
  assert.ok(Math.abs(s.ai[1].x-s.ai[2].x)>2);
});

test('选对且跟读达 70 分才能获得一次加速，跳过、读错和无效分数均不加速',()=>{
  for(const ok of [false,true])for(const score of [undefined,null,NaN,Infinity,'80',-1,0,69,69.9,70,100,101]){
    const s=newRace();
    while(s.phase==='running')tick(s);
    s.boost=1;s.jet=.5;s.nitro=5;
    const idx=s.level.gates[0].question.correctIndex;
    const a=K.answer(s,ok?idx:(idx+1)%4,.5);
    assert.equal(s.boost,0);assert.equal(s.jet,0);assert.equal(s.nitro,5);
    const valid=ok&&Number.isFinite(score)&&score>=0&&score<=100;
    const pass=valid&&score>=70;
    K.resume(s,score);
    assert.equal(a.score,valid?score:null);
    assert.equal(s.boost>0,pass);assert.equal(s.jet,pass?.5:0);
    assert.equal(s.nitro,pass?30:5);
    assert.equal(s.events.filter(e=>e.type==='turbo'&&e.val==='answer').length,pass?1:0);
    K.resume(s,100);
    assert.equal(s.gate,1);assert.equal(s.nitro,pass?30:5);
    assert.equal(a.score,valid?score:null);assert.equal(s.boost>0,pass);
  }
});
