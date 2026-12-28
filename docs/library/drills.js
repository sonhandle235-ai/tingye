/* Parsing, item construction and marking are shared by the site and offline edition.
   Published content is independent from exercises made from local documents. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./lesson-set.js'),require('./grammar-set.js'));
  else root.TingDrills=factory(root.TingScenes,root.TingGrammar);
})(globalThis,function(sceneSource,grammarSource){
  'use strict';
  const labels={choice:'单项选择',fill:'补全空格',fix:'改正画线部分',order:'连词成句',translate:'中译英',read:'阅读理解',word:'单词拼写'};
  const forms=['综合练习','选词练习','拼写填空','句子还原'];
  function parse(text){
    const data=[];
    let group;
    for(const line of text.trim().split(/\r?\n/)){
      if(!line)continue;
      const [left,zh,refs,also]=line.split('|');
      if(left.startsWith('#')){
        const [num,title]=left.slice(1).split(/ (.*)/);
        group={num:Number(num),title,note:zh,related:refs?refs.split(',').map(Number):[],rows:[]};
        data.push(group);continue;
      }
      const read=left.startsWith('?');
      const [,before,list,after]=left.slice(read?1:0).match(/^([^[]*)\[([^\]]+)\](.*)$/);
      const options=list.split('/'),key=options[0];
      const sentence=read?before.trim():before+key+after;
      group.rows.push({before,after,options,key,sentence,zh,read,reason:refs||'',alternatives:also?also.split('/'):[]});
    }
    return data;
  }
  const books={workbook:parse(sceneSource),grammar:parse(grammarSource)};
  const rules={workbook:'一课一练',grammar:'语法专项'};
  const mix={workbook:['choice','fill','order','choice','translate','read'],grammar:['choice','fill','fix','choice','order','translate']};
  // Stable order across refreshes, including sentences with repeated words.
  function shuffle(list,seed,unsolve=false){
    const copy=list.slice();
    let n=Math.imul(seed+17,0x9e3779b1);
    n=Math.imul(n^(n>>>16),0x85ebca6b);
    for(let i=copy.length-1;i>0;i--){
      n=(Math.imul(n,1664525)+1013904223)>>>0;
      const j=Math.floor(n/4294967296*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    if(unsolve&&copy.length>1&&copy.every((x,i)=>x===list[i]))copy.push(copy.shift());
    return copy;
  }
  function markText(s){
    // Only sentence punctuation is optional. Apostrophes (even final ones) change ownership.
    return String(s??'').normalize('NFKC').toLowerCase().replace(/[’‘ʼ＇]/g,"'")
      .replace(/[“”„"]/g,'').replace(/[.,!?;:。，！？、；：…]+/g,' ').trim().replace(/\s+/g,' ');
  }
  function negatives(s){
    // A negative tag changes word order when uncontracted (isn't it → is it not).
    return markText(s).replace(/\b(can't|won't|(is|are|was|were|have|has|had|would|could|should|must|might|did|do|does|need)n't)\b(?: (i|you|we|they|he|she|it)$)?/g,
      (_,word,aux,tag)=>(aux||(word==="can't"?'can':'will'))+(tag?' '+tag:'')+' not')
      .replace(/\bcannot\b/g,'can not');
  }
  function expanded(s){
    // Positive short answers at the end of a sentence need the full verb.
    return negatives(s).replace(/\b(i|you|we|they)'ve\b(?= )/g,'$1 have').replace(/\b(you|we|they)'re\b(?= )/g,'$1 are')
      .replace(/\bi'm\b(?= )/g,'i am').replace(/\b(i|you|he|she|it|we|they)'ll\b(?= )/g,'$1 will');
  }
  function grade(q,value,manual=false){
    if(!markText(value))return 'blank';
    if(q.kind==='choice'||q.kind==='read')return value===q.answer?'right':'wrong';
    if(markText(q.answer)===markText(value))return 'right';
    if(q.kind==='fill'||q.kind==='fix'){
      const input=negatives(value);
      if(negatives(q.answer)===input||q.alternatives?.some(a=>negatives(a)===input))return 'right';
    }
    if(q.kind==='translate'){
      const input=expanded(value);
      if(expanded(q.answer)===input||q.alternatives?.some(a=>expanded(q.before+a+q.after)===input))return 'right';
      if(manual)return 'self';
    }
    return 'wrong';
  }
  function valueOf(q,value){
    if(q.kind==='order'){
      if(!Array.isArray(value))return '';
      const indices=[...new Set(value.filter(i=>Number.isInteger(i)&&i>=0&&i<q.tiles.length))];
      return indices.map(i=>q.tiles[i]).join(' ');
    }
    return typeof value==='string'?value.slice(0,600):'';
  }
  function hint(key){
    return key.split(/\s+/).map(s=>s.length>2?s[0]+s.slice(1).replace(/[A-Za-z]/g,'_'):s.replace(/[A-Za-z]/g,'_')).join(' ');
  }
  function build(row,kind,seed,index){
    if(row.read)kind='read';
    const choices=shuffle(row.options,seed);
    const whole=kind==='order'||kind==='translate';
    const answer=whole?row.sentence:row.key;
    return {...row,index,kind,answer,label:labels[kind],choices,
      wrong:kind==='fix'?row.options[1+seed%2]:'',
      tiles:kind==='order'?shuffle(answer.split(/\s+/),123+seed,true):[]};
  }
  function questions(mode,unit,variant=0){
    return unit.rows.map((r,i)=>{
      const seed=unit.num*113+i*13+variant*29;
      const kind=['', 'choice','fill',i%2?'translate':'order'][variant]||mix[mode][i];
      return build(r,kind,seed,i);
    });
  }
  function eligible(lesson){
    const rows=[];
    for(const [idx,l] of lesson.lines.entries()){
      const en=l.en.trim().replace(/\s+/g,' '),zh=l.zh.trim();
      const words=[...en.matchAll(/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g)];
      if(en.length>240||!words.length||(!zh&&words.length<2))continue;
      const meaningful=words.filter(x=>x[0].length>=3);
      const pool=meaningful.length?meaningful:words;
      const gap=pool[(idx*7+1)%pool.length];
      rows.push({sentence:en,zh,source:idx,options:[],key:gap[0],before:en.slice(0,gap.index),after:en.slice(gap.index+gap[0].length),count:words.length});
    }
    return rows;
  }
  function personal(rows,num){
    const start=(num-1)*6;
    return rows.slice(start,start+6).map((r,i)=>{
      let kind='fill';
      if(r.zh&&r.count===1)kind='word';
      else if(r.zh&&i%3===2)kind='translate';
      else if(i%3===1&&r.count<=14&&r.sentence.split(' ').length>1)kind='order';
      return build(r,kind,107*r.source+i,i);
    });
  }
  function result(qs,answers,self=[]){
    const marks=qs.map((q,i)=>grade(q,valueOf(q,answers[i]),self[i]===true));
    const count=key=>marks.filter(x=>x===key).length;
    const right=count('right'),accepted=count('self'),wrong=count('wrong'),blank=count('blank');
    return {marks,right,accepted,wrong,blank,pct:Math.round(100*(right+accepted)/qs.length)};
  }
  function restore(qs,state){
    const src=state&&typeof state==='object'?state:{};
    const entries=Array.isArray(src.answers)?src.answers:[];
    const answers=qs.map((q,i)=>{
      const val=entries[i];
      if(q.kind==='order')return Array.isArray(val)?[...new Set(val.filter(x=>Number.isInteger(x)&&x>=0&&x<q.tiles.length))]:[];
      if(q.choices.length&&['choice','read'].includes(q.kind)&&!q.choices.includes(val))return '';
      return typeof val==='string'?val.slice(0,600):'';
    });
    const checked=src.checked===true;
    const redo=!checked&&Array.isArray(src.redo)?qs.map((_,i)=>i).filter(i=>src.redo.includes(i)):[];
    const self=qs.map((q,i)=>(checked||redo.length>0&&!redo.includes(i))&&q.kind==='translate'&&Array.isArray(src.self)&&src.self[i]===true&&!!markText(answers[i]));
    return {answers,checked,self,redo};
  }
  function retry(qs,state){
    const next=restore(qs,{...state,checked:false,redo:[]});
    const saved=restore(qs,state);
    const {marks}=result(qs,saved.answers,saved.self);
    for(const [i,mark] of marks.entries()){
      if(mark==='right'||mark==='self'){next.self[i]=mark==='self';continue}
      next.redo.push(i);next.answers[i]=qs[i].kind==='order'?[]:'';
    }
    return next;
  }
  return {books,rules,forms,markText,grade,valueOf,hint,questions,eligible,personal,result,restore,retry};
});
