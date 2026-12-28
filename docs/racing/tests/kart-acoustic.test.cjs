'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
require('../src/kart-words.js');
require('../src/kart-advanced.js');
require('../src/kart-christmas.js');
require('../src/kart-acoustic.js');

const {has,score}=global.KartAcoustic;
test('本地跟读覆盖全部内置词，支持词组的大小写及空白差异',()=>{
  const words=global.KartWords.packs.flatMap(book=>book.words);
  assert.equal(words.length,108);
  for(const word of words)assert.ok(has(word.en),word.en);
  assert.ok(has('  CHRISTMAS   tree '));
  assert.ok(!has('__proto__'));
  assert.ok(!has('custom word'));
});
test('无声、录音太短、无效采样率和未知词不生成虚假分数',()=>{
  const quiet=new Float32Array(16000);
  assert.equal(score('apple',quiet,16000),null);
  assert.equal(score('apple',quiet,0),null);
  assert.equal(score('apple',quiet,Infinity),null);
  assert.equal(score('apple',null,16000),null);
  assert.equal(score('apple',quiet.subarray(0,500),16000),null);
  assert.equal(score('custom word',quiet,16000),null);
});
test('单频声音、白噪声与音量变化不能触发 70 分加速',()=>{
  let seed=21;
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
  for(const rate of [16000,44100,48000]){
    for(const wave of [noise,t=>Math.sin(440*t*2*Math.PI),t=>Math.sin(235*t*2*Math.PI)*Math.sin(t*28)]){
      const samples=Float32Array.from({length:rate},(_,i)=>i>rate*.1&&i<rate*.82?.35*wave(i/rate):0);
      const result=score('Christmas tree',samples,rate);
      assert.ok(result===null||Number.isInteger(result)&&result>=0&&result<70);
    }
  }
});
