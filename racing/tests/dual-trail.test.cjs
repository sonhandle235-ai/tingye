'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
global.window=global;
global.THREE=require('../vendor/three.min.js');
global.Run=require('../src/game-logic.js');
require('../src/kart-race.js');
require('../src/kart-trail.js');
require('../src/kart-car.js');
const road=KartRace.road();

function kart(){
  const body=new THREE.Group(), scene=new THREE.Scene();
  const effect=makeSleighTrail(scene,road,false);
  const [tires,dust,jets]=scene.children;
  const s={d:0,drift:0,boost:0,speed:30,jet:0,air:false};
  const frames=(count,reduce=false)=>{
    for(let i=0;i<count;i++){
      s.d+=.5;
      const p=road.at(s.d);
      body.position.set(p.x,p.y+(s.air?4:0),p.z);
      body.rotation.y=-p.yaw;
      effect.update(s,1/60,body,reduce,false);
    }
  };
  return {body,effect,tires,dust,jets,s,frames};
}
function center(mesh,i){
  const positions=mesh.geometry.attributes.position;
  return new THREE.Vector3().fromBufferAttribute(positions,2*i)
    .lerp(new THREE.Vector3().fromBufferAttribute(positions,2*i+1),.5);
}
test('晴空海岸巡航没有飞雪，漂移和落地各留下两道后轮印，腾空不留印',()=>{
  assert.equal(typeof makeKart,'function');
  const {s,frames,tires,dust}=kart();
  frames(9);
  assert.ok(!tires.visible&&!dust.visible);
  s.drift=.8;
  frames(9);
  assert.ok(tires.visible&&dust.visible);
  assert.ok(Math.abs(center(tires,0).distanceTo(center(tires,1))-2*.796)<.0001);
  s.air=true;
  frames(30);
  assert.ok(!tires.visible&&!dust.visible);
  s.drift=0;s.land=.36;s.air=false;
  frames(1);
  assert.ok(tires.visible&&dust.visible);
  s.land=0;
  frames(30);
  assert.ok(!tires.visible&&!dust.visible);
});
test('卡丁车两种加速的尾焰都对齐排气口，转体、减少晃动和重开时状态正确',()=>{
  const {s,body,frames,effect,jets,dust}=kart();
  s.boost=1;
  for(const jet of [0,1]){
    s.jet=jet;s.air=!!jet;body.rotation.z=jet*.3;
    frames(4);
    assert.ok(jets.visible);
    for(let i=0;i<2;i++){
      const port=new THREE.Vector3(i?.333:-.333,.28,1.352).applyMatrix4(body.matrixWorld);
      assert.ok(port.distanceTo(center(jets,i))<.0001);
    }
    assert.equal(jets.geometry.attributes.trail.getZ(0),jet);
  }
  frames(2,true);
  assert.ok(jets.visible&&!dust.visible);
  effect.clear();
  assert.ok(!dust.visible&&!jets.visible);
});
