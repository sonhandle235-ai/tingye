'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
global.window=global;
global.THREE=require('../vendor/three.min.js');
global.Run=require('../src/game-logic.js');
require('../src/kart-race.js');
require('../src/kart-trail.js');
require('../src/kart-model.js');
const road=KartRace.road();

test('两条滑橇留下贴地的独立滑痕，冲刺、减少晃动和重新开始清除状态',()=>{
  const scene=new THREE.Scene(),body=new THREE.Group();
  const trail=makeSleighTrail(scene,road);
  const [strips,flakes]=scene.children;
  const s={d:0,drift:0,speed:25,hit:0,boost:0};
  function frame(reduce=false){
    s.d+=.4;
    const p=road.at(s.d);
    body.position.set(p.x,p.y,p.z);
    body.rotation.y=-p.yaw;
    trail.update(s,.016,body,reduce,true);
  }
  for(let i=0;i<20;i++)frame();
  assert.equal(strips.visible,true);
  const pos=strips.geometry.attributes.position;
  const left=new THREE.Vector3().fromBufferAttribute(pos,0);
  const right=new THREE.Vector3().fromBufferAttribute(pos,2);
  assert.ok(Math.abs(left.distanceTo(right)-1.38)<.001);
  s.boost=1;s.drift=.6;
  for(let i=0;i<72;i++)frame();
  assert.equal(strips.geometry.attributes.trail.getZ(0),1);
  assert.equal(flakes.visible,true);
  assert.ok(flakes.geometry.drawRange.count>0);
  assert.ok(pos.array.every(Number.isFinite));
  frame(true);assert.equal(flakes.visible,false);
  s.hit=.12;frame();assert.equal(strips.visible,false);
  trail.clear();assert.ok(!strips.visible&&!flakes.visible);
});
test('雪橇追尾在滑板相接时触发一次碰撞，保护期间不会重复触发',()=>{
  const q={prompt:'gift',kind:'cn',options:['礼物','雪花','铃铛','雪橇'],correctIndex:0};
  const s=KartRace.start(road,[q]);
  s.speed=24;s.items=[];
  Object.assign(s.ai[0],{d:2.64,x:.12,speed:22});
  const controls={steer:0,brake:false,drift:false};
  KartRace.tick(s,1/60,controls);
  assert.equal(s.collisions,1);
  assert.ok(s.hit>0&&s.safe>0);
  KartRace.tick(s,1/60,controls);assert.equal(s.collisions,1);
});
