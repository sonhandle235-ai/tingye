'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const script=fs.readFileSync(require.resolve('../src/kart-speech.js'),'utf8');
const flush=()=>new Promise(resolve=>setImmediate(resolve));

// Keep permissions, the audio clock and speech recognition entirely inside the fixture.
function fixture({pending=false,denied=false,mic=true}={}){
  const controller=new AbortController(),timers=new Set();
  const f={now:0,ready:0,stopped:0,closed:0,requests:0,scores:[],controller};
  const stream={getTracks:()=>[{stop(){f.stopped++}}]};
  const audioSession={type:'playback'};
  const mediaDevices={getUserMedia(){
    f.requests++;
    if(denied)return Promise.reject({name:'NotAllowedError'});
    if(pending)return new Promise(resolve=>{f.allow=()=>resolve(stream)});
    return Promise.resolve(stream);
  }};
  class AudioContext {
    constructor(){this.sampleRate=16000}
    async resume(){}
    async close(){f.closed++}
    createMediaStreamSource(input){
      assert.equal(input,stream);
      return {connect(){},disconnect(){f.sourceOff=true}};
    }
    createScriptProcessor(){
      return f.processor={connect(){},disconnect(){f.processorOff=true}};
    }
  }
  class SpeechRecognition {
    start(){f.rec=this;this.onstart()}
    abort(){f.aborted=true}
  }
  const scope={
    navigator:{audioSession,mediaDevices:mic?mediaDevices:undefined},
    isSecureContext:true,AudioContext,SpeechRecognition,performance:{now:()=>f.now},
    setTimeout(fn){timers.add(fn);return fn},clearTimeout(fn){timers.delete(fn)},
    KartAcoustic:{
      has:word=>word==='apple',
      score(word,samples,hz){
        f.scores.push({word,samples,hz});
        return samples.some(x=>x!==0)?82:null;
      }
    }
  };
  vm.runInNewContext(script,scope);
  const api=scope.KartSpeech;
  f.listen=(word='apple',method=api.mode(word))=>api.listen(word,method,controller.signal,()=>f.ready++);
  f.block=value=>f.processor.onaudioprocess({inputBuffer:{getChannelData:()=>new Float32Array(1024).fill(value)}});
  f.timeout=()=>{assert.equal(timers.size,1);[...timers][0]()};
  f.check=async(result,status,score=null)=>{
    assert.deepEqual({...await result},{status,score});
    assert.equal(timers.size,0);
    assert.equal(audioSession.type,'playback');
  };
  return f;
}

test('麦克风被拒绝或不可用时，内置词不会切到浏览器语音服务',async()=>{
  const f=fixture({denied:true});
  await f.check(f.listen(),'denied');
  assert.equal(f.closed,1);
  assert.equal(f.ready,0);
  const g=fixture({mic:false});
  await g.check(g.listen(),'unsupported');
  assert.equal(g.rec,undefined);
  assert.equal(g.requests,0);
});

test('取消或超时后才获得授权，立即释放迟到的麦克风音轨',async()=>{
  for(const status of ['cancel','timeout']){
    const f=fixture({pending:true}),result=f.listen();
    if(status==='cancel')f.controller.abort();else f.timeout();
    await f.check(result,status);
    f.allow();
    await flush();
    assert.equal(f.closed,1);
    assert.equal(f.stopped,1);
    assert.equal(f.processor,undefined);
    assert.equal(f.ready,0);
  }
});

test('收音时取消会断开音频图，迟到的音频回调不产生评分',async()=>{
  const f=fixture(),result=f.listen();
  await flush();
  const late=f.processor.onaudioprocess;
  f.controller.abort();
  await f.check(result,'cancel');
  f.now=500;
  late({});
  assert.equal(f.processor.onaudioprocess,null);
  assert.ok(f.sourceOff&&f.processorOff);
  assert.equal(f.closed,1);
  assert.equal(f.stopped,1);
  assert.equal(f.scores.length,0);
});

test('本地收音先过滤提示音，收到语音及尾部静音后仅评分一次',async()=>{
  const f=fixture(),result=f.listen();
  await flush();
  f.block(1);
  assert.equal(f.ready,0);
  f.now=400;
  for(let i=0;i<4;i++)f.block(.125);
  assert.equal(f.scores.length,0);
  for(let i=0;i<20&&f.processor.onaudioprocess;i++)f.block(0);
  await f.check(result,'score',82);
  assert.equal(f.ready,1);
  assert.equal(f.scores.length,1);
  const [{word,samples,hz}]=f.scores;
  assert.equal(word,'apple');
  assert.equal(hz,16000);
  assert.equal(samples[0],.125);
  assert.equal(samples.at(-1),0);
  assert.equal(f.stopped,1);
  assert.equal(f.closed,1);
});

test('持续静音或音频回调中断不生成分数，按时停止收音',async()=>{
  for(const silent of [true,false]){
    const f=fixture(),result=f.listen();
    await flush();
    f.now=400;
    if(silent){
      for(let i=0;i<75&&f.processor.onaudioprocess;i++)f.block(0);
    }else f.timeout();
    await f.check(result,'unclear');
    assert.equal(f.stopped,1);
    assert.equal(f.closed,1);
  }
});

test('导入词按完整英文和有效置信度评分，错词、无分及越界置信度不能通过',async()=>{
  for(const [transcript,confidence,expected] of [
    ['Blue   sky!',.7,70],['blue sky',.69,69],['sky',.99,0],['blue sky now',1,0],
    ['blue sky',undefined,null],['blue sky',0,null],['blue sky',NaN,null],['blue sky',1.1,null]
  ]){
    const f=fixture(),result=f.listen('blue sky','browser');
    assert.equal(f.rec.lang,'en-US');
    f.rec.onresult({results:[[{transcript,confidence}]]});
    await f.check(result,expected===null?'unclear':'score',expected);
    assert.equal(f.requests,0);
    assert.ok(f.aborted);
  }
});
