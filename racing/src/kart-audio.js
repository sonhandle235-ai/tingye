/* 只在用户手势后建立音频环境。所有声音在本机合成，不需要加载文件。 */
(function (root) {
  'use strict';
  const lengths = {
    click:.11, count:.22, start:.82, turbo:.85,
    drift:.32, hit:.5, coin:.31, question:.31, right:.55, wrong:.41,
    finish:1.48, ready:.48
  };
  function render(name, { chirp, rush, chime }) {
    const notes = (hz, interval, length, gain) => {
      hz.forEach((f,i) => chime(i*interval, length, f, gain));
    };
    switch (name) {
      case 'click':
        chirp(0,.085,640,380,.105,4,.002);
        chime(.02,.085,988,.046);
        break;
      case 'count':
        chime(0,.21,494,.155);
        chirp(0,.15,247,247,.09,2);
        break;
      case 'start':
        chime(0,.59,988,.18);
        chime(.012,.63,494,.088);
        rush(0,.78,280,4000,.39,2.8,.12);
        chirp(.02,.64,82,276,.16,2,.036,.43);
        break;
      case 'turbo':
        rush(0,.38,200,4900,.58,1.8,.07);
        chirp(0,.35,92,780,.16,2,.027,.35);
        rush(.10,.73,3600,340,.5,3.6,.042);
        chirp(.11,.53,226,56,.22,4,.009,.59);
        break;
      case 'drift':
        chirp(0,.2,235,740,.1,2.6,.008,.2);
        chime(.075,.235,1175,.056);
        break;
      case 'hit':
        chirp(0,.26,183,41,.38,4,.002,.82);
        rush(0,.39,5000,200,.6,5.4);
        for (const at of [.024,.078,.16]) {
          chirp(at,.16,690-at*1900,134,.092,4,.003,1.3);
          rush(at,.18,3400,650,.18);
        }
        chirp(.09,.4,126,57,.16,4,.007);
        break;
      case 'coin':
        chime(0,.23,880,.113);
        chime(.042,.25,1320,.072);
        break;
      case 'question': notes([587,880],.085,.22,.082); break;
      case 'right': notes([523,659,784],.072,.4,.119); break;
      case 'wrong':
        chirp(0,.23,392,330,.114,3,.008);
        chirp(.12,.28,294,220,.11,3,.008,.16);
        break;
      case 'ready': notes([784,988,1319],.064,.34,.096); break;
      case 'finish':
        notes([392,523,659,784,1047,1568],.11,.86,.13);
        notes([196,262,330,392,523,784],.11,.91,.085);
        rush(0,.6,390,3300,.27,2.7,.11);
        break;
    }
  }
  let ctx, sounds, on = true;
  let lastCoin = -Infinity, note = 0;
  const pitches = [1,9/8,5/4,3/2,5/3,2];
  function unlock() {
    if (!on) return;
    const Context = root.AudioContext || root.webkitAudioContext;
    if (!Context || !root.SoundBank) return;
    try {
      if (!ctx || ctx.state === 'closed') {
        ctx = new Context();
        sounds = root.SoundBank.create(ctx,lengths,render);
        sounds.warm(['start','coin','turbo','hit','right','wrong','finish']);
      }
      if (ctx.state !== 'running') ctx.resume()?.catch(() => {});
    } catch (_) {
      ctx = null;
    }
  }
  function idle() {
    lastCoin = -Infinity;
  }
  function enabled(value) {
    on = !!value;
    if (!on) {
      idle();
      sounds?.stop();
    } else unlock();
  }
  function cue(name) {
    if (!on || !ctx || ctx.state === 'closed' || !Object.hasOwn(lengths,name)) return;
    let pitch = 1;
    if (name === 'coin') {
      note = ctx.currentTime-lastCoin<.52 ? (note+1)%pitches.length : 0;
      lastCoin = ctx.currentTime;
      pitch = pitches[note];
    } else if (name === 'hit') pitch = .94+Math.random()*.12;
    sounds.play(name,.72,0,0,pitch);
  }
  root.KartAudio = {unlock,enabled,idle,cue};
})(window);
