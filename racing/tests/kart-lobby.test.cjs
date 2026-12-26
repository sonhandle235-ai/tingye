'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');

function setup({desktop=true,sound=true,music=true}={}) {
  const window=new EventTarget(),document=new EventTarget(),pointer=new EventTarget();
  const home={hidden:false},panel={open:false},button=new EventTarget(),label={};
  const settings={sound,music,effects:true},loops=[];
  let observe;
  class MutationObserver {
    constructor(fn){observe=fn}
    observe(){}
  }
  class CustomEvent extends Event {
    constructor(name,{detail}){super(name);this.detail=detail}
  }
  class AudioContext {
    constructor(){this.state='running';this.currentTime=0}
    createBuffer(){return {}}
    createBufferSource(){return {
      connect(){},start(){if(this.loop)loops.push(this)},stop(){this.stopped=true}
    }}
    createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}}}}
  }
  window.AudioContext=AudioContext;
  window.KartMusic={create:(_,winter)=>({winter,duration:30})};
  window.SoundBank={create:()=>({warm(){},stop(){}})};
  pointer.matches=desktop;
  button.contains=target=>target===button;
  button.querySelector=()=>label;
  button.setAttribute=(key,val)=>button[key]=val;
  button.getAttribute=key=>button[key];
  document.documentElement={dataset:{season:'christmas'}};
  document.getElementById=id=>({home,panel,musicToggle:button})[id];
  const scope={window,document,matchMedia:()=>pointer,Event,CustomEvent,MutationObserver};
  const load=name=>vm.runInNewContext(fs.readFileSync(require.resolve('../src/'+name+'.js'),'utf8'),scope);
  load('kart-audio');
  const audio=window.KartAudio;
  audio.configure(settings);
  const emit=name=>document.dispatchEvent(new Event(name));
  document.addEventListener('kart-music-choice',event=>{
    settings.music=event.detail;
    if(settings.music)settings.sound=true;
    audio.configure(settings);
    emit('kart-settings');
  });
  load('kart-lobby');
  return {audio,home,panel,document,button,label,settings,loops,emit,observe};
}

test('电脑首页点击后才播放，切换赛道不叠播，弹窗和后台暂停',()=>{
  const {document,button,label,panel,loops,emit,observe}=setup();
  assert.equal(button.hidden,false);
  assert.equal(label.textContent,'播放配乐');
  assert.equal(loops.length,0);
  emit('click');emit('click');
  assert.equal(loops.length,1);
  assert.equal(loops[0].buffer.winter,true);
  assert.equal(label.textContent,'暂停配乐');
  document.documentElement.dataset.season='normal';
  emit('kart-settings');
  assert.equal(loops[0].stopped,true);
  assert.equal(loops[1].buffer.winter,false);
  panel.open=true;observe();
  assert.equal(loops[1].stopped,true);
  document.hidden=true;emit('visibilitychange');
  panel.open=false;observe();
  assert.equal(loops.length,2);
  document.hidden=false;emit('visibilitychange');
  assert.equal(loops.length,3);
  assert.equal(button['aria-pressed'],'true');
});

test('首页遵守静音和配乐偏好，主动点击播放才打开声音',()=>{
  for(const prefs of [{sound:false},{music:false}]) {
    const {settings,button,loops,emit}=setup(prefs);
    emit('keydown');
    assert.equal(loops.length,0);
    button.dispatchEvent(new Event('click'));
    assert.equal(settings.sound,true);
    assert.equal(settings.music,true);
    assert.equal(loops.length,1);
    button.dispatchEvent(new Event('click'));
    assert.equal(loops[0].stopped,true);
    assert.equal(settings.sound,true);
    assert.equal(settings.music,false);
  }
});

test('开始比赛后首页异步更新不会关掉赛道配乐，答题不重播',()=>{
  const {audio,home,panel,loops,emit,observe}=setup();
  emit('click');
  audio.idle();audio.race(true,true);
  home.hidden=true;observe();
  assert.equal(loops[0].stopped,true);
  assert.ok(!loops[1].stopped);
  audio.idle();panel.open=true;observe();emit('click');
  assert.equal(loops[1].stopped,true);
  assert.equal(loops.length,2);
  home.hidden=false;panel.open=false;observe();
  assert.equal(loops.length,3);
});

test('触控首页隐藏桌面按钮，保留比赛配乐',()=>{
  const {audio,button,loops,emit}=setup({desktop:false});
  emit('click');
  assert.equal(button.hidden,true);
  assert.equal(loops.length,0);
  audio.race(false,true);
  assert.equal(loops.length,1);
});
