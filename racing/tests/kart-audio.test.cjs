'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
function load(name,scope){
  const file=require.resolve('../src/'+name+'.js');
  vm.runInNewContext(fs.readFileSync(file,'utf8'),scope,{filename:file});
}

test('海岸和雪湾配乐均可离线合成，循环衔接平滑且音量稳定',()=>{
  const window={};
  load('kart-music',{window});
  const ctx={createBuffer(channels,n,rate){
    assert.equal(channels,1);
    const samples=new Float32Array(n);
    return {duration:n/rate,getChannelData:()=>samples};
  }};
  const songs=[false,true].map(winter=>window.KartMusic.create(ctx,winter));
  assert.notEqual(songs[0].duration,songs[1].duration);
  for(const song of songs){
    const data=song.getChannelData(0);
    let peak=0,sum=0;
    for(const sample of data){
      peak=Math.max(peak,Math.abs(sample));
      sum+=sample*sample;
    }
    assert.ok(peak<.99&&Math.sqrt(sum/data.length)>.04);
    assert.ok(Math.abs(data[0]-data.at(-1))<.05);
  }
});

test('触控启动和恢复音频，暂停后续播，静音、音效开关与退出独立生效',()=>{
  const listeners={},play=[],fx=[];
  let context;
  class AudioContext {
    constructor(){context=this;this.state='suspended';this.currentTime=0}
    resume(){this.state='running';this.onstatechange()}
    createBuffer(){return {duration:0}}
    createBufferSource(){return {
      connect(){},start(t,offset){if(this.loop)play.push({offset})},
      stop(){play.at(-1).stopped=true}
    }}
    createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}}}}
    close(){this.state='closed'}
  }
  const document={addEventListener(type,fn){listeners[type]=fn}};
  const navigator={audioSession:{type:'auto'}};
  const window={AudioContext,addEventListener:document.addEventListener,
    KartMusic:{create:()=>({duration:30})},
    SoundBank:{create:()=>({warm(){},play:name=>fx.push(name),stop(){}})}};
  load('kart-audio',{window,navigator,document});
  const audio=window.KartAudio,config={sound:true,music:true,effects:true};
  audio.configure(config);
  assert.equal(context,undefined);
  listeners.touchend();audio.race(false,true);audio.cue('count');
  assert.deepEqual(fx,['count']);
  assert.equal(navigator.audioSession.type,'playback');
  context.currentTime=3;audio.idle();
  assert.equal(play[0].stopped,true);
  context.currentTime=12;audio.race(false);
  assert.equal(play[1].offset,3);
  audio.configure({...config,sound:false});
  assert.equal(play[1].stopped,true);
  assert.equal(navigator.audioSession.type,'auto');
  audio.configure({...config,effects:false});audio.unlock();audio.cue('coin');
  assert.equal(navigator.audioSession.type,'playback');
  assert.deepEqual(fx,['count']);
  assert.equal(play.length,3);
  context.state='interrupted';listeners.pointerdown();
  assert.equal(context.state,'running');
  assert.equal(play.length,3);
  audio.configure({...config,music:false});audio.cue('right');
  assert.equal(play[2].stopped,true);
  assert.deepEqual(fx,['count','right']);
  listeners.pagehide();
  assert.equal(navigator.audioSession.type,'auto');
  assert.equal(context.state,'closed');
});
