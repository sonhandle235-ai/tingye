'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
global.window=global;
global.THREE = require('../vendor/three.min.js');
global.Run = require('../src/game-logic.js');
require('../src/kart-race.js');
require('../src/kart-words.js');
require('../src/kart-advanced.js');
require('../src/kart-christmas.js');
require('../src/kart-coast.js');
require('../src/kart-model.js');

const W=global.KartWords, K=global.KartRace;
const pack=W.packs.find(p=>p.id==='christmas');
test('圣诞奇遇有 12 组独立词图，例句、译文和音标齐全',()=>{
  assert.equal(pack.words.length,12);
  const entries=W.packs.flatMap(p=>p.words);
  assert.equal(new Set(entries.map(w=>w.en.toLowerCase())).size,108);
  const ids=new Set();
  for(const word of pack.words){
    assert.ok(word.example.toLowerCase().includes(word.en.toLowerCase()));
    assert.ok(word.zh && word.ipa && word.translation);
    const svg=W.art(word.en);
    assert.match(svg,/^<svg.*<\/svg>$/);
    assert.doesNotMatch(svg,/<image|<script|<text|href=|<foreignObject|NaN|undefined/i);
    for(const [,id] of svg.matchAll(/ id="([^"]*)"/g)){
      assert.ok(!ids.has(id));ids.add(id);
    }
    for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.has(id));
  }
  assert.ok(W.art('apple'));
  for(const x of ['__proto__','constructor','',null])assert.equal(W.art(x),'');
});
test('圣诞词书保留 4、8、12 词选择和所有练习方式',()=>{
  for(const size of [4,8,12]){
    for(const mode of ['pic','cn','en','mix']){
      const questions=K.questions(pack.words.slice(0,size),pack.words,mode,W.art);
      const s=K.start(K.road(),questions);
      assert.equal(s.level.gates.length,size);
      for(const [i,q] of questions.entries()){
        assert.equal(q.kind,mode==='mix'?['pic','cn','en'][i%3]:mode);
        assert.equal(new Set(q.options.map(o=>o.zh)).size,4);
        assert.equal(q.options[q.correctIndex],q.word);
      }
    }
  }
});
test('树林、礼盒、雪人和展示台的几何数据有效',()=>{
  const props=global.makeCoastProps(),scene=new THREE.Scene();
  for(const n of ['gifts','bush','palm','house','pine','light','windmill'])assert.ok(props[n]?.children.length);
  const lights=global.makeSnowDisplay(scene);
  assert.ok(lights.length>40);
  for(const p of lights)assert.ok(p.every(Number.isFinite));
  for(const o of [scene,...Object.values(props)]){
    o.traverse(obj=>{
      if(!obj.isMesh)return;
      for(const a of Object.values(obj.geometry.attributes))assert.ok(a.array.every(Number.isFinite));
    });
  }
});
