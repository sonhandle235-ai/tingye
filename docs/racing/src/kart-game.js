(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const K=KartRace,W=KartWords,A=KartAudio,track=K.road();
const panel=$('#panel'),content=$('#content');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const symbols={
  arrow:'M4 12h16m-7-7 7 7-7 7',down:'M5 9l7 7 7-7',
  today:'M4 5h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V6q0-1 1-1ZM7 3v4m10-4v4M3 10h18M9 15l2 2 4-4',
  mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
  sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6',
  settings:'M9 4l1-2h4l1 2 2 1 3 .1 2 4-2 2v2l2 2-2 4h-3l-2 1-1 2h-4l-1-2-2-1-3 .1-2-4 2-2v-2L2 9l2-4h3zM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
  review:'M3 12a9 9 0 1 1 2 6M3 5v7h7M12 7v5l3 2',game:'M6 6h12q2 0 3 4l1 7q-1 4-4 1l-2-3H8l-2 3q-3 3-4-1l1-7q1-4 3-4ZM8 9v4m-2-2h4m5 1h.2m2.5-2h.3',
  pin:'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  race:'M3.5 22V3m0 1Q8 2 13 4t8 0v11q-4 2-8 0t-9.5 0M8 3.2v11.1M12.5 4v10.9M17 5v11M4 9.5q4-2 9 0t8 0',
  snow:'M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10.6l4.08-1.1L6.59 5.4M17.4 18.6l-1.08-4.1 4.08-1.1M3.34 17 20.66 7M3.6 13.4l4.08 1.1-1.09 4.1M17.4 5.4l-1.08 4.1 4.08 1.1',
  flag:'M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0',next:'M9 5l7 7-7 7',fast:'M4 5l7 7-7 7M13 5l7 7-7 7',left:'M11 5l-7 7 7 7M20 5l-7 7 7 7',right:'M4 5l7 7-7 7M13 5l7 7-7 7',
  bolt:'M14 1L3 14h8l-1 9 11-14h-8z',close:'M6 6l12 12M18 6L6 18',pause:'M6 4h3v16H6zM15 4h3v16h-3z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1V19',star:'m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 18l-6.2 3.1L7 14.2 2 9.3l6.9-1Z',check:'M4 12l5 5L20 6',
  skid:'M4 21q8-3 2-6t3-5m3 11q8-3 2-6t3-5M9 4l9-2 2 5-9 2z',add:'M5 12h14M12 5v14',
  trophy:'M6 3h12v4q0 8-6 8T6 7zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v5m-5 1h10'
};
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" fill="${['star','bolt','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.92" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[k]}"/></svg>`;
for(const el of $$('[data-i]')){
  el.innerHTML=icon(el.dataset.i);if(el.title)el.setAttribute('aria-label',el.title);
}
const btn=(a,text,cl='',id='')=>`<button class="${cl}" data-a="${a}" data-id="${esc(id)}">${text}</button>`;
function applyTheme(){
  const night=document.documentElement.dataset.look==='A';
  document.querySelector('meta[name=theme-color]').content=night?'#161525':'#f8f7ff';
  if(scene)scene.render(t,0,state.reduce);
}
document.addEventListener('tingye-theme',applyTheme);
const leave=$('#leave');
if(document.documentElement.dataset.from==='learn'||new URLSearchParams(location.search).get('from')==='learn'){
  leave.href='../learn.html';
  leave.title=leave.querySelector('span').textContent='返回课程';
}
const hostOrigin=window.origin&&window.origin!=='null'?window.origin:'*';
const lessonMode=parent!==window&&(document.documentElement.dataset.practice==='1'||new URLSearchParams(location.search).get('lesson')==='1');
let receivedLesson=false;
window.addEventListener('message',e=>{
  if(e.source!==parent||(hostOrigin!=='*'&&e.origin!==hostOrigin))return;
  if(lessonMode&&!receivedLesson&&e.data?.type==='tingye-lesson-words'){
    const d=e.data.lesson;
    if(!Array.isArray(d?.words)||d.words.length<4||d.words.length>500||typeof d.title!=='string')return;
    if(!d.words.every(w=>typeof w?.en==='string'&&w.en.length>0&&w.en.length<=48&&typeof w.zh==='string'&&w.zh.length>0&&w.zh.length<=48))return;
    const words=d.words.map(({en,zh})=>({en,zh,ipa:'',example:'',translation:''}));
    if(new Set(words.map(w=>w.en.toLowerCase())).size!==words.length||new Set(words.map(w=>w.zh)).size!==words.length)return;
    receivedLesson=true;
    state.custom.push({id:'local-lesson',title:d.title.slice(0,42),words});
    chooseBook('local-lesson');
    notice('本课练习 · '+words.length+' 词，退出后不保留临时词书和比赛记录');
  }
  if(e.data?.type==='tingye-fullscreen-unavailable')notice('当前浏览器不支持全屏');
});
function cancelSpeech(){
  const speech=window.speechSynthesis;
  if(speech?.speaking||speech?.pending)speech.cancel();
}
function exitGame(){
  stopReading();cancelSpeech();
  A.dispose();
  parent.postMessage({type:'tingye-racing-exit'},hostOrigin);
}
if(parent!==window)leave.addEventListener('click',e=>{
  e.preventDefault();
  exitGame();
});
$('#companion').append($('#mascot').content.cloneNode(true));
let scene=null,s=null,paused=false,count=0,view='',timer,deadline=0,t=0,last=0,lastDraw=-1,started=0,reviewing=false;
let selected=0,library=[],lastList=[],lastPool=[],summary=[],flashUntil=0;
const keys=new Set(),touches=new Map();
const currentDay=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const storeKey='knowledgeEscape.kart.v1';
let state={season:'christmas',id:'christmas',amount:8,kind:'pic',steering:'auto',sound:true,music:true,effects:true,speak:true,hard:false,reduce:!!matchMedia('(prefers-reduced-motion: reduce)').matches,
  stats:{},history:[],custom:[],today:[],day:currentDay()};
const seasons={
  normal:{name:'晴空海岸',vehicle:'卡丁车',book:'food',color:'#7654eb',opponent:'#ff657b'},
  christmas:{name:'圣诞雪湾',vehicle:'雪橇',book:'christmas',color:'#e20d32',opponent:'#7654eb'}
};
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey))||{})}catch{}
if(!Object.hasOwn(seasons,state.season))state.season='christmas';
// 旧版已有存档的词书也保留。只有初次体验、尚未选书或开赛时才推荐对应主题词书。
if(state.bookChosen===undefined)state.bookChosen=!!state.history.length||state.id!==seasons[state.season].book;
const winter=()=>state.season==='christmas',route=()=>seasons[state.season];
function showSeason(){
  document.documentElement.dataset.season=state.season;
  $('#trackName').textContent=route().name;
  $('#coast').setAttribute('aria-label',route().name+route().vehicle+'赛道');
  $('#winter').hidden=!winter()||!!s;
  $('#companion svg').setAttribute('viewBox',winter()?'0 -24 160 128':'0 0 160 104');
  for(const b of $$('#seasons button'))b.setAttribute('aria-pressed',String(b.dataset.id===state.season));
}
function switchSeason(id){
  if(s||panel.open||id===state.season||!Object.hasOwn(seasons,id))return;
  state.season=id;
  if(!state.bookChosen)state.id=route().book;
  scene?.setSeason(winter());
  showSeason();refresh();save();
  scene?.greet(t);scene?.render(t,0,state.reduce);
}
function chooseBook(id){
  state.id=id;state.bookChosen=true;save();refresh();
}
function save(){
  if(lessonMode)return;
  try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{notice('浏览器无法保存进度，本次仍可继续练习。')}
}
function notice(text){
  const toast=$('#toast');(panel.open?panel:document.body).append(toast);toast.textContent=text;toast.hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2600);
}
window.addEventListener('kart-audio-status',e=>{
  if(e.detail.blocked)notice('声音未启动，请轻触屏幕重试，并检查媒体音量。');
});
let panelPressed=false;
function show(type,title,html){
  panelPressed=false;$('#toast').hidden=true;
  view=type;panel.dataset.view=type;
  $('#title').innerHTML=title;content.innerHTML=html;
  $('#companion').hidden=!['question','feedback','result','progress','pause','review'].includes(type);
  if(!panel.open)panel.showModal();content.scrollTop=0;
  $('#title').focus({preventScroll:true});
  const close=panel.querySelector('[data-a=close]');
  close.hidden=type==='question'||type==='feedback';
}
function shut(){
  panel.close();view='';document.body.append($('#toast'));$('#toast').hidden=true;
}
function speak(text,manual=false){
  if(!manual&&(!state.speak||!state.sound))return;
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){if(manual)notice('请在支持英语朗读的浏览器中打开');return}
  cancelSpeech();
  const voice=new SpeechSynthesisUtterance(text);voice.lang='en-US';voice.rate=.86;
  const local=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang)&&v.localService);
  voice.voice=local.find(v=>/^en[-_]US/i.test(v.lang))||local[0]||null;
  if(lessonMode&&!voice.voice){if(manual)notice('请先安装本机英文语音包');return}
  voice.onerror=e=>{if(manual&&!['interrupted','canceled'].includes(e.error))notice('暂时无法发音，请检查系统英文语音包')};
  speechSynthesis.speak(voice);
}
const kinds={pic:'看词选图',cn:'看词选义',en:'看义选词',mix:'混合练习'};
const packs=()=>[...W.packs,...state.custom],pack=()=>packs().find(p=>p.id===state.id)||W.packs[0];
const tag=w=>JSON.stringify([w.en.toLowerCase(),w.zh]);
const stats=w=>state.stats[tag(w)]||{ok:0,wrong:0,streak:0,due:0,review:false};
const unique=a=>[...new Map(a.map(w=>[tag(w),w])).values()];
const allWords=()=>unique(packs().flatMap(p=>p.words));
const misses=()=>allWords().filter(w=>stats(w).review);
const due=w=>stats(w).due<=Date.now()&&stats(w).due>0;
const picturePacks=new Set(W.packs.filter(p=>W.art(p.words[0].en)));
const picture=p=>picturePacks.has(p);
const packArt=p=>picture(p)?W.art(p.words[0].en):icon('book');
const kindFor=p=>!picture(p)&&state.kind==='pic'?'cn':state.kind;
function refresh(){
  resetDay();
  updateSteering();
  const p=pack(),n=misses().length;
  $('#daily').textContent=state.today.length+' / '+state.amount;
  $('#dayBar').style.width=Math.min(100,state.today.length/state.amount*100)+'%';

  $('#badge').hidden=n===0;$('#badge').textContent=n;
  $('.packlabel b').textContent=p.title;$('.packlabel small').textContent=kinds[kindFor(p)]+'  ·  '+Math.min(p.words.length,state.amount)+' 词 / 圈  ·  '+(state.hard?'挑战':'竞速');
  $('.packart').innerHTML=packArt(p);
  $('#miles').textContent=(track.length/1000).toFixed(2)+' km';
  for(const el of $$('[data-a=sound]')){el.innerHTML=icon(state.sound?'sound':'mute');el.title=state.sound?'关闭声音':'开启声音';el.setAttribute('aria-label',el.title)}
  document.dispatchEvent(new Event('kart-settings'));
}
document.addEventListener('kart-music-choice',e=>{
  state.music=e.detail===true;
  if(state.music)state.sound=true;
  A.configure(state);A.unlock();refresh();save();
});
const segment=(key,options,current=state[key])=>`<div class="seg">${Object.entries(options).map(([v,l])=>btn('set',l,String(current)===v?'active':'',key+'|'+v)).join('')}</div>`;
function packsMenu(){
  show('packs',icon('book')+'选择词书',`<div class="grid">${packs().map(p=>btn('pack',`<span class="packart">${packArt(p)}</span><span>${esc(p.title)}<small>已学 ${p.words.filter(w=>stats(w).due).length} / ${p.words.length} 词</small></span>${p.id===state.id?icon('check'):''}`,p.id===state.id?'active':'',p.id)).join('')}</div>
    <p class="note">圣诞奇遇和四本基础词书带插画。进阶词书和导入词书使用中英文释义题。</p>
    <div class="row">${btn('import',icon('add')+'导入词书','secondary')}${btn('settings',icon('settings')+'题型与词量','secondary')}${btn('close','选好了','primary')}</div>`);
}
function settings(){
  const modes=picture(pack())?kinds:{cn:'看词选义',en:'看义选词',mix:'混合练习'};
  const practice=segment('kind',modes,kindFor(pack()));
  show('settings',icon('settings')+'比赛设置',`<h3>练习方式</h3>${practice}
    <h3>每圈词量</h3>${segment('amount',{4:'4 词',8:'8 词',12:'12 词'})}
    <h3>对手强度</h3>${segment('hard',{false:'竞速',true:'挑战'})}
    <h3>转向方式</h3>${segment('steering',{auto:'自动',stick:'触摸摇杆',arrows:'方向键'})}
    <h3>声音和画面</h3><div class="checks">${[['sound','声音总开关'],['music','背景音乐'],['effects','游戏音效'],['speak','自动读单词'],['reduce','减少晃动']].map(([k,v])=>`<label><input type="checkbox" data-pref="${k}" ${state[k]?'checked':''}>${v}</label>`).join('')}</div>
    <p class="note">电脑可在首页播放配乐，比赛配乐从倒计时开始，答题时暂停。右上角的喇叭可随时静音。</p>
    <div class="row">${btn('packs','切换词书','secondary')}${btn('close','完成','primary')}</div>`);
}
function resetDay(){
  if(state.day!==currentDay()){state.day=currentDay();state.today=[]}
}
function logAnswer(w,ok){
  const a=stats(w);resetDay();
  if(!state.today.includes(tag(w)))state.today.push(tag(w));
  if(ok){a.ok++;a.streak++;if(a.streak>=2)a.review=false}
  else{a.wrong++;a.streak=0;a.review=true}
  const days=[0,1,3,7,14,30][Math.min(5,a.streak)];
  a.due=Date.now()+(ok?days*86400000:300000);
  a.touched=Date.now();state.stats[tag(w)]=a;save();
}
function practiceList(words){
  const priority=w=>due(w)?0:stats(w).due?2:1;
  return K.shuffle(words).sort((a,b)=>priority(a)-priority(b)).slice(0,state.amount);
}
const textBtn=(w,i)=>btn('say',icon('sound')+'<span class="sr">朗读 '+esc(w.en)+'</span>','voice',i);
const example=w=>w.example?`<p class="example">${esc(w.example)}<small>${esc(w.translation)}</small></p>`:'';
function entries(words,results){
  library=words;
  return words.map((w,i)=>{
    const st=stats(w);
    return `<div class="entry"><div class="entryPic">${W.art(w.en)||icon('book')}</div><section><b>${esc(w.en)}</b> <em>${esc(w.ipa)}</em><div>${esc(w.zh)}</div>${example(w)}</section>
      <span class="status ${results?results[i].ok?'good':'bad':st.review?'bad':st.ok?'good':''}">${results?results[i].ok?(Number.isFinite(results[i].score)?'跟读 '+results[i].score+' 分':'正确'):'错词':st.review?'待巩固':due(w)?'待复习':st.streak>=2?'已掌握':st.ok?'已学':'新词'}</span>${textBtn(w,i)}</div>`;
  }).join('');
}
function wordbook(review=false){
  const p=pack(),words=review?misses():p.words;
  const intro=review?'错词连续答对两次后移出。下一圈优先复习到期的词。':'点喇叭听发音。比赛会优先选择到期的词和新词。';
  show(review?'review':'words',icon(review?'review':'book')+(review?'错词复习':'单词本'),`
    ${review?'':`<select id="bookselect" aria-label="查看词书">${packs().map(b=>`<option value="${esc(b.id)}" ${p.id===b.id?'selected':''}>${esc(b.title)} · ${b.words.length} 词</option>`).join('')}</select>`}
    <p class="note">${intro}</p>
    ${words.length?entries(words):'<div class="empty">还没有错词。完成一圈后，答错的单词会收在这里。</div>'}
    <div class="row sticky">${btn('packs','选择词书','secondary')}${btn(review&&words.length?'retry':'go',review&&words.length?'练习错词':'开始比赛','primary')}</div>`);
}
function history(){
  const w=allWords(),toReview=w.filter(due);
  show('progress',icon('trophy')+'学习记录',`<div class="metrics">${[['今日已学',state.today.length],['累计已学',w.filter(w=>stats(w).due).length],['待复习',toReview.length]].map(([k,v])=>`<div>${k}<b>${v} 词</b></div>`).join('')}</div>
  <p class="note">答对后分别间隔 1、3、7、14、30 天复习。答错的词 5 分钟后进入待复习列表，也可以立即重练。</p>
  <h3>最近比赛</h3>${state.history.map(r=>`<div class="record"><div>${esc(r.title)}<small>${esc(r.date)}${Object.hasOwn(seasons,r.season)?' · '+seasons[r.season].name:''}</small></div><span>第 ${r.rank} 名</span><b>${r.correct} / ${r.n} 词</b></div>`).join('')||'<div class="empty">比赛后可以在这里查看记录。</div>'}
  <div class="row">${btn('review','错词复习','secondary')}${toReview.length?btn('due','复习到期词','primary'):btn('go','开始比赛','primary')}</div>`);
}
function help(){
  show('help',icon('game')+'玩法说明',`<div class="guide">
    <h3>在${route().name}跑完一圈</h3><p>${route().vehicle}会自动前进。按 ← → 或 A、D 转向，↓ 或 S 减速。转弯时往弯心靠，注意躲避路锥和对手。撞墙后松开方向键回正方向。</p>
    <h3>跳台转体</h3><p>冲上紫色跳台就会起飞。腾空后再按一次 Shift 或点「转体」，完成空中转体即可获得落地喷射。飞行途中仍能左右调整方向。</p>
    <h3>漂移和星光冲刺</h3><p>转向时按住 Shift 漂移，持续半秒后松开可短暂加速。收集星币或漂移可以积攒星光。蓄满后按空格或点「冲刺」开启双喷。经过蓝色箭头也能加速，加速中可以再开双喷。</p>
    <h3>选对即双喷</h3><p>点击选项或按 1–4 作答。选对后自动双喷，不消耗星光。答错会减速，错词收入错词本，短暂复习后自动继续。</p>
    <h3>跟读挑战</h3><p>在选答案前点「开启跟读」。本局每次选对后，需要把这个词读到 ${K.passScore} 分才能双喷出发。低于 ${K.passScore} 分或没听清时，点「再读一次」继续练习，也可以先点喇叭听示范。</p>
    <p>内置词在本机比对发音，不保存录音。导入的生词可以单独开启浏览器识别，音频可能发给浏览器的语音服务。分数只供练习参考。</p>
    <h3>切换模式</h3><p>回到首页，点「普通模式」或「圣诞模式」就能换赛道。选好的词书和学习记录两边通用，也能分别搭配日光和夜幕。</p>
    <h3>触屏转向</h3><p>左手左右拖动摇杆，拖得越远转得越急，松手回正。也能直接按住两端的箭头。右手可同时按住「漂移」或点「冲刺」。在「比赛设置」里可以切换摇杆和方向键。</p>
    <p>点右上角暂停或按 Esc 暂停。</p></div>
    <div class="row">${btn('settings','比赛设置','secondary')}${btn('go','开始比赛','primary')}</div>`);
}
function importMenu(){
  if(lessonMode){notice('本课比赛使用临时词书。需要保存的词表请从学习页导入。');return}
  show('import',icon('book')+'导入词书',`<p class="note">每行一个英文和中文释义，中间用逗号或制表符分隔。至少 4 组不同的单词和释义，最多 500 组。也能读取原游戏的题库，题干作英文，正确答案作中文。</p>
  <input id="booktitle" maxlength="24" placeholder="词书名称" aria-label="词书名称">
  <textarea id="raw" rows="6" aria-label="单词和释义" placeholder="island,岛屿&#10;coast,海岸&#10;harbor,港口&#10;wave,海浪"></textarea>
  <p class="note">支持 CSV、TSV、TXT、XLSX 和原题库 JSON。导入后使用文字题。</p>
  <div class="row">${btn('file','选择文件','secondary')}${btn('add','保存词书','primary')}</div>`);
}
function parseImport(text){
  const src=text.trim().replace(/^\uFEFF/,'').replace(/^(?:英文|英语|单词|word|en)[,，\t]+(?:中文|意思|释义|翻译|meaning|zh)\s*\r?\n/i,'');
  const questions=Banks.parse(src,/^[\[{]/.test(src)?'json':'txt');
  const words=questions.map(q=>({en:q.prompt,zh:q.options[q.correctIndex],ipa:'',example:q.explanation||'',translation:''}));
  if(words.length>500||words.length<4)throw Error('每本词书需要 4 到 500 个单词。');
  for(const w of words)if(w.en.length>48||w.zh.length>48||w.example.length>320)throw Error('单词和释义各限 48 字，解析限 320 字。');
  if(new Set(words.map(w=>w.en.toLowerCase())).size!==words.length||new Set(words.map(w=>w.zh)).size!==words.length)throw Error('请合并重复的单词或释义，以便生成四个不同的选项。');
  return words;
}
$('#upload').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{
    if(f.size>2500000)throw Error('请选用小于 2.5 MB 的词表。');
    let text;
    if(/\.xlsx$/i.test(f.name)){
      const b=XLSX.read(await f.arrayBuffer(),{type:'array',sheetRows:502});
      text=XLSX.utils.sheet_to_csv(b.Sheets[b.SheetNames[0]],{blankrows:false});
    }else text=await f.text();
    if(view!=='import')return;
    $('#booktitle').value=f.name.replace(/\.[^.]+$/,'').slice(0,24);$('#raw').value=text;
  }catch(e){notice(e.message)}
};


const input={steer:0,drift:false,brake:false,trick:false};
function release(){
  resetStick();
  keys.clear();touches.clear();$$('.down').forEach(b=>b.classList.remove('down'));
  input.steer=0;input.drift=input.brake=input.trick=false;
}
function home(){
  stopReading();release();shut();A.idle(true);cancelSpeech();
  s=null;paused=false;scene?.mount(null);lastDraw=-1e6;
  $('#winter').hidden=!winter();$('#drive').hidden=true;$('#home').hidden=false;refresh();
}
function hint(text,timer=1.4,cls=''){
  $('#hint').className=cls;$('#hint').textContent=text;flashUntil=t+timer;
}
function begin(which='go'){
  if(!scene){notice('需要支持 WebGL 的浏览器。请开启硬件加速并刷新。');return}
  if(which!=='restart'){
    const reviewingSet=which==='retry'||which==='due'||which==='miss';
    reviewing=reviewingSet;
    const list=which==='retry'?misses():which==='due'?allWords().filter(due):which==='miss'?summary:pack().words;
    lastList=practiceList(list);
    lastPool=reviewingSet?allWords():pack().words;
  }
  if(!lastList.length){wordbook(true);return}
  const list=lastList.map((word,i)=>{
    const origin=packs().find(p=>p.words.includes(word));
    const kind=origin?kindFor(origin):state.kind;
    const mode=kind==='mix'?(picture(origin)?['pic','cn','en']:['cn','en']):[kind];
    return K.questions([word],origin?.words||lastPool,mode[i%mode.length],W.art)[0];
  });
  if(!state.bookChosen){state.bookChosen=true;save()}
  stopReading();readingModes.clear();readingResult=null;
  s=K.start(track,list,state.hard);release();shut();paused=false;count=2.55;
  cancelSpeech();A.idle();A.race(winter(),true);A.cue('count');scene.mount(s);
  $('#winter').hidden=true;$('#home').hidden=true;$('#drive').hidden=false;
  steering.classList.toggle('showHelp',useStick);
  $('#count').hidden=false;$('#count').textContent='3';$('#air').classList.remove('on');
  hint('← → 转向　 Shift 漂移　 空格 冲刺',6,'keys');hud();
}
function pause(){
  if(!s||paused||s.phase==='done')return;
  paused=true;stopReading();release();A.idle(true);cancelSpeech();
  show('pause',icon('pause')+'比赛暂停',`<div class="paused"><p>${route().name}　·　已答 ${s.attempts.length} / ${s.level.gates.length} 词</p>
    ${btn('resume','继续比赛','primary')}${btn('restart','重新开始','secondary')}${btn('home','返回游戏首页','secondary')}
    ${parent!==window?btn('exit','退出并'+leave.title,'secondary'):''}</div>`);
}
function resume(){
  if(!s)return;
  paused=false;shut();last=performance.now();
  if(s.phase==='question')ask(true);
  else if(s.phase==='feedback')feedback();
  else A.race(winter());
}
// 一局内分别记住本机跟读和浏览器识别的选择。未同意时不访问麦克风。
const readingModes=new Map();
let recording=null,autoTimer,readingResult=null,questionMethod=null;
function readingTip(){
  if(readingModes.get(questionMethod))return '选对后须跟读满 '+K.passScore+' 分才能双喷';
  if(questionMethod==='browser')return '开启跟读后语音可能发往浏览器服务商';
  return '选对立即双喷';
}
function stopReading(){
  clearTimeout(autoTimer);
  recording?.abort();
  recording=null;
}
function ask(reopen=false){
  release();A.idle();
  if(!reopen){selected=-1;started=performance.now();readingResult=null}
  const q=s.level.gates[s.gate].question,w=q.word,pic=q.kind==='pic',cn=q.kind==='en';
  library=[w];
  const answers=q.options.map((o,i)=>btn('answer',`<kbd>${i+1}</kbd>${pic?W.art(o.en):esc(cn?o.en:o.zh)}`,'ans'+(selected===i?' selected':''),i)).join('');
  questionMethod=KartSpeech.mode(w.en);
  const enabled=!!readingModes.get(questionMethod);
  const toggle=questionMethod?`<button data-a="voice-mode" aria-pressed="${enabled}">${icon('mic')}${enabled?'跟读已开':'开启跟读'}</button>`:'';
  show('question',icon('book')+`单词站　${s.gate+1} / ${s.level.gates.length}${btn('pause',icon('pause')+' 暂停','smallPause')}`,
   `<div class="ask"><div class="clue"><div class="task">${pic?'选择对应的图片':cn?'选择对应的英文单词':'选择正确的中文释义'}</div>
   <div class="prompt"><strong>${esc(cn?w.zh:w.en)}</strong>${cn?'':textBtn(w,0)}</div>
   ${cn?'':`<span class="ipa">${esc(w.ipa)}</span>`}</div>
   <div class="answers ${pic?'pic':''}">${answers}</div>
   <div class="tip">${icon('bolt')}<strong id="answerRule">${readingTip()}</strong>${toggle}<button data-a="unknown">不认识</button></div></div>`);
  for(const [i,b] of $$('.ans').entries())b.setAttribute('aria-label',`选项 ${i+1} ${cn?q.options[i].en:q.options[i].zh}`);
  if(!cn&&!reopen)speak(w.en);
}
function answer(i){
  if(!s||paused||s.phase!=='question'||!Number.isInteger(i)||i< -1||i>3)return;
  const a=K.answer(s,i,(performance.now()-started)/1000,!!readingModes.get(questionMethod));
  if(!a)return;
  cancelSpeech();
  logAnswer(a.question.word,a.ok);
  // 未开启跟读时，选对就在这次点击中回到赛道，不再显示第二个弹窗。
  if(a.ok&&!a.requiresReading){
    A.cue('right');
    next();
    if(a.question.kind==='en')speak(a.question.word.en);
    return;
  }
  if(!a.ok)A.cue('wrong');
  feedback();
  if(!a.ok)speak(a.question.word.en);
}
function feedback(){
  const a=s.attempts.at(-1),q=a.question,w=q.word,o=q.options[a.index],pic=W.art(w.en),ok=a.ok;
  library=[w];deadline=performance.now()+230;
  const explanation=`<div class="explain">${pic?`<div class="illustration">${pic}</div>`:''}<div><div class="prompt"><strong>${esc(w.en)}</strong>${textBtn(w,0)}</div><span class="ipa">${esc(w.ipa)}</span><h3>${esc(w.zh)}</h3></div></div>`;
  const wrong=ok?'':`<div class="answerBody"><div class="reward bad">${a.index<0?'已加入错词本　·　听一遍读音':'已加入错词本　·　你选了 '+esc(q.kind==='en'?o.en:o.zh)}</div>
   ${explanation}${example(w)}
   <div class="row">${w.example&&w.translation?btn('listen',icon('sound')+'读例句','secondary'):''}${btn('next','自动继续','secondary autoContinue')}</div></div>`;
  show('feedback',icon(ok?'check':'review')+(ok?'回答正确':'再记一次')+btn('pause',icon('pause')+' 暂停','smallPause'),
    ok?`<div class="reading">${explanation}<section class="speech"><div role="status" aria-live="polite"></div><div class="row"></div></section></div>`:wrong);
  if(!ok)reviewCountdown(2800);
  else if(readingResult)showScore();
  else readAloud();
}
function reviewCountdown(ms){
  clearTimeout(autoTimer);
  const button=$('.autoContinue');
  button.innerHTML=`自动继续<i class="countdown" aria-hidden="true" style="animation-duration:${ms}ms"></i>`;
  button.title='跳过复习，立即继续比赛';
  autoTimer=setTimeout(next,ms);
}
// 跟读框只允许重录或听示范。自动返回赛道的倒计时仅用于错词复习。
function readingPanel(title,tip,action='',style=''){
  const box=$('.speech');
  box.dataset.state=style;
  box.querySelector('[role=status]').innerHTML=`<b>${icon('mic')}${title}</b><p>${tip}</p>`;
  box.querySelector('.row').innerHTML=action?btn('record',icon('mic')+action,'primary'):'';
}
function readAloud(){
  if(view!=='feedback'||!s.attempts.at(-1).requiresReading||recording)return;
  const word=library[0].en;
  stopReading();cancelSpeech();A.idle(true);readingResult=null;
  const current=new AbortController();
  recording=current;
  readingPanel('准备跟读','请允许麦克风访问，看到提示后读出英文。');
  KartSpeech.listen(word,questionMethod,current.signal,()=>{
    if(!current.signal.aborted)readingPanel('请读出英文','正在听 · 满 '+K.passScore+' 分自动双喷','','listening');
  }).then(result=>{
    if(current.signal.aborted||recording!==current)return;
    recording=null;
    readingResult=result;showScore();
  });
}
function showScore(){
  const {status,score}=readingResult;
  if(status==='score'&&K.passed(score))return next();
  if(status==='score'||status==='unclear'){
    const label=questionMethod==='local'?'跟读参考分':'识别置信分';
    const title=Number.isFinite(score)&&score>=0&&score<K.passScore?label+' '+score:'没听清';
    readingPanel(title,'满 '+K.passScore+' 分才能出发。点喇叭听示范，再试一次。','再读一次','retry');
    return;
  }
  const errors={denied:'麦克风未授权',timeout:'授权超时',unsupported:'当前无法跟读'};
  readingPanel(errors[status]||'暂时无法收音','请检查麦克风权限后重试，或暂停退出本局。','重新尝试','blocked');
}
function next(){
  if(!s||paused||s.phase!=='feedback')return;
  const attempt=s.attempts.at(-1);
  K.resume(s,readingResult?.status==='score'?readingResult.score:null);
  if(s.phase!=='running')return;
  stopReading();cancelSpeech();release();shut();
  A.unlock();A.race(winter());last=performance.now();
  const success=attempt.requiresReading?'跟读 '+attempt.score+' 分 · 双喷！':'答对了 · 双喷！';
  hint(attempt.ok?success:'继续加油！',1.35,attempt.ok?'scored':'');
  hud();
}
const format=sec=>[Math.floor(sec/60),Math.floor(sec%60)].map(n=>('0'+n).slice(-2)).join(':')+'.'+Math.floor(sec*10)%10;
function finish(){
  A.idle();A.cue('finish');release();
  const n=s.attempts.length;
  summary=s.attempts.filter(a=>!a.ok).map(a=>a.question.word);
  state.history.unshift({season:state.season,title:reviewing?'复习赛':pack().title,date:new Date().toLocaleDateString(),rank:s.rank,correct:s.correct,n});
  state.history.length=Math.min(20,state.history.length);save();
  show('result',icon('trophy')+'冲线成绩',`<div class="metrics"><div>名次<b>第 ${s.rank} 名</b></div><div>答对<b>${s.correct} / ${n}</b></div><div>比赛用时<b>${format(s.time)}</b></div></div>
    <div class="highlights"><span>极速 <b>${Math.round(s.peak*3.6)} km/h</b></span><span>最远飞跃 <b>${s.longest.toFixed(1)} m</b></span><span>空中转体 <b>${s.tricks} / ${s.jumps}</b></span></div>
    <p class="note">${s.coins} 枚星币　·　${s.collisions} 次碰撞　·　${summary.length?'本圈 '+summary.length+' 个错词':'本圈全部答对！'}</p>${entries(s.attempts.map(a=>a.question.word),s.attempts)}
    <div class="row sticky">${btn('home','回首页','secondary')}${btn('restart','再跑一次','secondary')}${summary.length?btn('miss','重练错词','primary'):btn('go','下一组','primary')}</div>`);
}
function close(){
  if(view==='question'||view==='feedback')pause();
  else if(view==='pause')resume();
  else if(view==='result')home();
  else if(view==='import')packsMenu();
  else{shut();cancelSpeech()}
}
const toggleAudio=on=>{
  state.sound=on;A.configure(state);
  if(on)A.unlock();else cancelSpeech();
  save();refresh();
};
panel.addEventListener('cancel',e=>{e.preventDefault();close()});
// Releasing a held control can land on a newly opened question or its backdrop.
// Only accept taps that began inside this dialog. Keyboard activation has detail 0.
panel.addEventListener('pointerdown',()=>{panelPressed=true},true);
panel.addEventListener('click',e=>{
  if(e.detail&&!panelPressed){e.preventDefault();e.stopImmediatePropagation();return}
  panelPressed=false;
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
},true);
document.addEventListener('change',e=>{
  const el=e.target,k=el.dataset.pref;
  if(k){
    if(k==='sound')return toggleAudio(el.checked);
    state[k]=el.checked;
    if(k!=='reduce'){
      if(el.checked&&!state.sound){
        state.sound=true;
        $('[data-pref=sound]').checked=true;
      }
      A.configure(state);A.unlock();refresh();
      if(k==='effects'&&el.checked)A.cue('coin');
    }
    save();
  }
  if(el.id==='bookselect'){chooseBook(el.value);wordbook()}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,id=b.dataset.id;
  A.unlock();
  if(!['answer','say','listen','turbo','sound','record'].includes(a))A.cue('click');
  switch(a){
    case 'go':case 'restart':case 'retry':case 'due':case 'miss':begin(a);break;
    case 'greet':{
      scene?.greet(t);
      const heart=$('.love');
      heart.classList.remove('fly');void heart.offsetWidth;heart.classList.add('fly');
      break;
    }
    case 'words':wordbook();break;
    case 'review':wordbook(true);break;
    case 'progress':history();break;
    case 'close':close();break;
    case 'home':home();break;
    case 'exit':exitGame();break;
    case 'pause':pause();break;
    case 'resume':resume();break;
    case 'settings':settings();break;
    case 'packs':packsMenu();break;
    case 'season':switchSeason(id);break;
    case 'pack':chooseBook(id);packsMenu();break;
    case 'set':{
      const [k,v]=id.split('|');state[k]=k==='amount'?+v:k==='hard'?v==='true':v;
      save();refresh();settings();break;
    }
    case 'sound':toggleAudio(!state.sound);if(state.sound)A.cue('click');break;
    case 'full':{
      if(parent!==window){parent.postMessage({type:'tingye-racing-fullscreen'},hostOrigin);break}
      const result=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
      if(!result)notice('当前浏览器不支持全屏');
      else result.catch(()=>notice('请用浏览器的全屏功能'));
      break;
    }
    case 'help':help();break;
    case 'turbo':ignite();break;
    case 'answer':answer(+id);break;
    case 'unknown':answer(-1);break;
    case 'voice-mode':{
      if(view!=='question'||!questionMethod)return;
      const method=questionMethod;
      const on=!readingModes.get(method);
      readingModes.set(method,on);
      b.setAttribute('aria-pressed',String(on));
      b.innerHTML=icon('mic')+(on?'跟读已开':'开启跟读');
      $('#answerRule').textContent=readingTip();
      const note=method==='browser'?'选对后用浏览器识别，语音可能发送给服务商。':'选对后自动收音，本机评分，不保存录音。';
      notice(on?note:'已关闭本局自动跟读');
      break;
    }
    case 'record':readAloud();break;
    case 'next':
      if(view==='feedback'&&!s.attempts.at(-1).ok&&performance.now()>=deadline)next();
      break;
    case 'say':{
      if(view==='feedback'){
        if(s.attempts.at(-1).ok){
          stopReading();
          readingPanel('听一遍发音','听完后再读，满 '+K.passScore+' 分自动双喷。','再读一次','retry');
        }else reviewCountdown(4200);
      }
      speak(library[id].en,true);break;
    }
    case 'listen':reviewCountdown(8500);speak(library[0].example,true);break;
    case 'import':importMenu();break;
    case 'file':$('#upload').click();break;
    case 'add':{
      try{
        const words=parseImport($('#raw').value),name=$('#booktitle').value.trim()||'我的词书 '+(state.custom.length+1);
        const book={id:'custom'+Date.now(),words,title:name};
        state.custom.push(book);chooseBook(book.id);wordbook();
      }catch(error){notice(error.message)}
      break;
    }
  }
});
function ignite(){
  if(!s||paused||count||s.phase!=='running')return;
  if(!K.nitro(s)&&!s.jet)hint(s.hit?'稳住方向再冲刺！':'蓄满星光后冲刺',.74);
}
const steering=$('.steering'),knob=$('.stick');
const touchLayout=matchMedia('(any-pointer:coarse), (max-width:700px)');
let useStick=false,stickId=null,stickValue=0,centerX=0,travel=0;
function updateSteering(){
  const automatic=touchLayout.matches||navigator.maxTouchPoints>0;
  const next=state.steering==='stick'||(state.steering!=='arrows'&&automatic);
  if(next===useStick)return;
  release();
  useStick=next;
  steering.classList.toggle('joystick',useStick);
  steering.setAttribute('aria-label',useStick?'左右拖动摇杆转向，松手回正':'按住方向键转向');
}
function resetStick(){
  const id=stickId;
  stickId=null;stickValue=0;
  steering.classList.remove('dragging','showHelp');
  knob.style.removeProperty('--offset-x');
  knob.style.removeProperty('--turn');
  if(id!==null&&steering.hasPointerCapture(id))steering.releasePointerCapture(id);
}
function moveStick(e){
  if(e.pointerId!==stickId)return;
  // Ignore a little thumb jitter around the center. Vertical movement never affects speed.
  const offset=Math.max(-travel,Math.min(travel,e.clientX-centerX));
  const deadZone=6;
  stickValue=Math.sign(offset)*Math.max(0,Math.abs(offset)-deadZone)/(travel-deadZone);
  knob.style.setProperty('--offset-x',offset+'px');
  knob.style.setProperty('--turn',stickValue*65+'deg');
  controls();
}
steering.onpointerdown=e=>{
  if(!useStick||stickId!==null||e.button!==0||paused||s?.phase!=='running')return;
  e.preventDefault();
  const bounds=steering.getBoundingClientRect();
  centerX=bounds.left+bounds.width/2;
  travel=Math.max(7,(bounds.width-knob.offsetWidth)/2-5);
  stickId=e.pointerId;
  steering.setPointerCapture(stickId);
  steering.classList.add('dragging');
  steering.classList.remove('showHelp');
  moveStick(e);
};
steering.onpointermove=moveStick;
steering.onpointerup=steering.onpointercancel=steering.onlostpointercapture=e=>{
  if(e.pointerId!==stickId)return;
  resetStick();controls();
};
steering.oncontextmenu=e=>e.preventDefault();
// Holding a control as a dialog opens must not send a delayed tap to that dialog.
for(const control of [steering,$('#drift')]){
  control.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
}
window.addEventListener('resize',()=>{
  if(stickId!==null){resetStick();controls()}
  updateSteering();
});
touchLayout.addEventListener('change',updateSteering);
function controls(){
  const down=k=>keys.has(k)||Array.from(touches.values()).includes(k);
  input.steer=stickId!==null?stickValue:Number(down('ArrowRight')||down('KeyD'))-Number(down('ArrowLeft')||down('KeyA'));
  const shift=down('ShiftLeft')||down('ShiftRight');
  if(shift&&!input.drift&&s?.air)input.trick=true;
  input.drift=shift;input.brake=down('ArrowDown')||down('KeyS');
  for(const b of $$('[data-key]'))b.classList.toggle('down',b.id==='drift'?input.drift:input.steer===(b.dataset.key==='ArrowLeft'?-1:1));
}
for(const b of $$('[data-key]')){
  b.onpointerdown=e=>{
    if(useStick&&b.id!=='drift')return;
    e.preventDefault();b.setPointerCapture(e.pointerId);touches.set(e.pointerId,b.dataset.key);controls();
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{if(touches.delete(e.pointerId))controls()};
  b.oncontextmenu=e=>e.preventDefault();
}
// Browsers generally synthesize clicks only for the first finger.
for(const button of $$('#drive button[data-a]')){
  button.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'||e.isPrimary)return;
    e.preventDefault();
    button.click();
  });
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  const c=e.code,k=e.key;
  if(panel.open&&view!=='question'&&view!=='feedback'){
    if(view==='pause'&&k==='Enter'&&e.target.id==='title'){e.preventDefault();resume()}
    return;
  }
  if(!s){
    if(k==='Escape'&&parent!==window&&!e.repeat){e.preventDefault();exitGame()}
    if(k==='Enter'&&!e.repeat&&!e.target.closest('button,a')){A.unlock();begin()}
    return;
  }
  if(k==='Escape'||c==='KeyP'){
    if(!panel.open&&!e.repeat){e.preventDefault();pause()}return;
  }
  if(view==='question'){
    const code=c.match(/^(?:Digit|Numpad)([1-4])$/);
    if(code||['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k)||k==='Enter'&&selected>=0||c==='Space'&&selected>=0){
      e.preventDefault();if(e.repeat)return;
      if(code)answer(+code[1]-1);
      else if(k==='Enter'||c==='Space')answer(selected);
      else{
        const shift=k==='ArrowLeft'?-1:k==='ArrowRight'?1:2;
        selected=selected<0?0:(selected+shift+4)%4;
        $$('.ans').forEach((b,i)=>b.classList.toggle('selected',selected===i));
      }
    }
    return;
  }
  if(view==='feedback'){
    if((k==='Enter'||c==='Space')&&!e.target.closest('button')){e.preventDefault();if(!e.repeat&&performance.now()>=deadline&&!s.attempts.at(-1).ok)next()}
    return;
  }
  if(['ArrowLeft','ArrowRight','KeyA','KeyD','ArrowDown','KeyS','ShiftLeft','ShiftRight','Space'].includes(c)){
    e.preventDefault();if(e.repeat)return;
    if(c==='Space'){ignite()}
    else{keys.add(c);controls()}
  }
});
document.addEventListener('keyup',e=>{if(keys.delete(e.code))controls()});
window.addEventListener('blur',()=>{release();if(s&&s.phase==='running')pause()});
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return;
  if(s&&['running','feedback','question'].includes(s.phase))pause();
  else{A.idle(true);cancelSpeech()}
});
window.addEventListener('pagehide',stopReading);
const map=$('#map').getContext('2d'),outline=new Path2D();
const xy=d=>{const p=track.at(d);return [p.x*.775/track.scale+53,p.z*.775/track.scale+285]};
for(let d=0;d<track.length;d+=3)outline.lineTo(...xy(d));
outline.closePath();
const mapBase=document.createElement('canvas');
mapBase.width=map.canvas.width;mapBase.height=map.canvas.height;
const base=mapBase.getContext('2d');
base.lineJoin='round';
for(const [width,color] of [[22,'#261850b5'],[10,'#faffff']]){
  base.lineWidth=width;base.strokeStyle=color;base.stroke(outline);
}
const rampDots=track.ramps.map(r=>({d:r.d,point:xy(r.d)}));
map.lineJoin='round';map.strokeStyle='#faffff';
let lastHud=0;
function hud(){
  $('#speed').textContent=Math.round(s.speed*3.6);
  $('#place strong').textContent=s.rank;$('#elapsed').textContent=format(s.time);
  const front=s.rank===1;
  const gap=front?s.d-Math.max(...s.ai.map(a=>a.d)):Math.min(...s.ai.filter(a=>a.d>s.d).map(a=>a.d-s.d));
  const margin=$('#margin');
  margin.textContent=s.phase==='done'?'已冲线':gap<1?'并驾齐驱':(front?'领先 ':'距前车 ')+Math.round(gap)+' m';
  margin.classList.toggle('leading',front);
  $('#answered').textContent=s.attempts.length+' / '+s.level.gates.length;
  $('#progress u').style.width=Math.min(100,s.d/track.finish*100)+'%';
  $('#collected').textContent=s.coins;
  $('#nitro u').style.width=s.nitro+'%';
  const available=s.nitro>=100&&s.jet<=.25&&!s.hit;
  $('#nitro').classList.toggle('ready',available);
  $('#air').classList.toggle('on',!!s.boost&&!state.reduce);
  const drive=$('#drive'),jet=s.jet>0,boost=s.boost>0;
  drive.classList.toggle('jet',jet);drive.classList.toggle('power',boost);
  const meter=$('.boostMeter');
  meter.hidden=!boost;
  if(boost){
    meter.querySelector('b').textContent=(jet?'双喷 ':'加速 ')+(jet?s.jet:s.boost).toFixed(1)+' s';
    meter.querySelector('i').style.transform='scaleX('+Math.min(1,jet?s.jet/K.jetDuration:s.boost/2.1)+')';
  }
  const ready=s.air&&!s.stunt&&s.hang-s.flightTime>.32;
  $('#drift').classList.toggle('canSpin',ready);
  $('#drift span').textContent=ready?'转体':s.air?'腾空':'漂移';
  $('#nitro b').textContent=available&&boost?'双喷':jet?'双喷中':'冲刺';
  const action=$('#action'),onPad=track.rampAt(s.d);
  const nextRamp=track.ramps.find(r=>r.d>s.d&&r.d-s.d<51);
  const showFlight=s.air||s.land>0||!!nextRamp;
  action.hidden=!showFlight;
  if(showFlight){
    let line,aux;
    if(s.air){
      line='飞跃 '+Math.floor(s.d-s.launch)+' m';
      aux=s.stunt?'空中转体！':ready?(matchMedia('(pointer:coarse)').matches?'点「转体」落地加速':'按 Shift 转体加速'):'准备落地';
    }else if(s.land>0){
      line=s.lastTrick?'落地双喷！':'平稳落地';
      aux='飞跃 '+Math.round(s.lastJump)+' m';
    }else{
      line=onPad?'准备起飞！':'跳台 '+Math.ceil(nextRamp.d-s.d)+' m';
      aux=matchMedia('(pointer:coarse)').matches?'腾空后点「转体」':'腾空后按 Shift';
    }
    // 部分单词站紧邻跳台，合并提示，避免分数被起跳倒计时遮住。
    if(t<=flashUntil&&$('#hint').classList.contains('scored'))aux=$('#hint').textContent+'　'+aux;
    action.querySelector('b').textContent=line;
    action.querySelector('span').textContent=aux;
  }
  $('#hint').hidden=showFlight;
  if(t>flashUntil&&$('#hint').textContent)$('#hint').textContent='';
  const left=s.level.gates[s.gate]?.z-s.d;
  const upcoming=$('#upcoming');
  upcoming.hidden=showFlight||!((left>0&&left<59)||(s.gate===s.level.gates.length&&track.finish-s.d<98));
  if(!upcoming.hidden)upcoming.textContent=left>0?'单词站  '+Math.ceil(left)+' m':'冲线  '+Math.ceil(Math.max(0,track.finish-s.d))+' m';
  map.clearRect(0,0,mapBase.width,mapBase.height);
  map.drawImage(mapBase,0,0);
  for(const r of rampDots){
    const [x,y]=r.point;map.fillStyle=r.d>s.d?'#ffbe3e':'#a08eda';
    map.lineWidth=3;map.beginPath();map.moveTo(x,y-12);map.lineTo(x+10,y+8);map.lineTo(x-10,y+8);map.closePath();map.fill();map.stroke();
  }
  for(const [i,car] of [...s.ai,s].entries()){
    map.beginPath();map.arc(...xy(Math.min(track.finish,car.d)),i===3?16:10,0,Math.PI*2);
    map.fillStyle=['#05b8bf','#f49827',route().opponent,route().color][i];map.fill();map.lineWidth=4;map.stroke();
  }
}
function events(){
  for(const {type,val} of s.events.splice(0)){
    if(type==='hit'||type==='pass'){
      A.cue('hit');scene.hit(s,val.side);
      hint(type==='pass'?'冲开对手！':val.type==='cone'?'撞到路锥！':val.type==='kart'?route().vehicle+'碰撞！':'护栏反弹！',.73);
    }else if(type==='land'){
      if(val.stunt)hint('转体成功 · 落地双喷！',.98);
    }else if(type==='trick'){
      A.cue('drift');
    }else if(type==='coin'||type==='turbo'||type==='drift'||type==='question'){
      A.cue(type);
      if(type==='turbo'&&val==='manual')hint('星光双喷！',.87);
      if(type==='drift')hint('漂移加速！',.78);
      if(type==='question')ask();
    }else if(type==='finish')finish();
  }
}
function frame(now){
  const dt=Math.max(0,Math.min(.083,(now-(last||now))/1000));last=now;
  if(!paused&&!panel.open&&(!s||s.phase==='running')&&!document.hidden){
    t+=dt;
    if(s&&count>0){
      const prev=Math.ceil(count);count=Math.max(0,count-dt);
      if(prev!==Math.ceil(count)){
        $('#count').textContent=count?Math.ceil(count):'GO!';
        A.cue(count?'count':'start');
      }
    }else if(s){
      if(s.time>.68&&!$('#count').hidden){
        $('#count').hidden=true;
        steering.classList.remove('showHelp');
      }
      const prev=s.nitro;
      for(let left=dt;left>0;left-=1/120)K.tick(s,Math.min(left,1/120),input);
      input.trick=false;
      if(prev<100&&s.nitro>=100){A.cue('ready');hint('星光已满，可以冲刺！',1)}
      const changed=s.events.length>0;
      events();
      // 控件和物理每帧更新，触屏仪表盘及地图最多每 50 ms 刷新一次，事件即时刷新。
      if(changed||!touchLayout.matches||now-lastHud>=50){hud();lastHud=now}
    }
    if(s||now-lastDraw>=(state.reduce?500:40)){
      scene.render(t,dt,state.reduce);lastDraw=now;
    }
  }
  requestAnimationFrame(frame);
}
showSeason();applyTheme();
refresh();A.configure(state);
try{
  scene=KartScene($('#coast'),track,winter());scene.render(t,0,state.reduce);
  window.addEventListener('resize',()=>scene.render(t,0,state.reduce));
  requestAnimationFrame(frame);
}catch(e){console.error(e);notice('3D 加载失败，请开启浏览器硬件加速并刷新。')}
})();
