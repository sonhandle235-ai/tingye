'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const D=require('../library/drills');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const groups=Object.entries(D.books);
function arrange(q){
  const unused=q.tiles.slice();
  return q.sentence.split(/\s+/).map(word=>{
    const i=unused.indexOf(word);
    A(i>=0,word+' in '+q.sentence);
    unused[i]=null;
    return i;
  });
}
const solution=q=>q.kind==='order'?arrange(q):q.answer;
test('72 组情境、115 个语法单元均可互相跳转，题干不重复',()=>{
  const seen=new Set(),links=new Set();
  A.equal(D.books.grammar.length,115);
  A.equal(D.books.workbook.length,72);
  for(const [mode,units] of groups)for(const [index,unit] of units.entries()){
    A.equal(unit.num,index+1);
    A.equal(unit.rows.length,6);
    A(unit.note&&unit.title);
    if(mode==='grammar')A(unit.rows[2].reason?.length>10);
    if(mode==='workbook'){
      A(unit.related.length);
      for(const n of unit.related){A(D.books.grammar[n-1]);links.add(n)}
      A(unit.rows[5].read);A(unit.rows[5].reason?.length>10);
    }
    for(const r of unit.rows){
      A.match(r.zh,/[\u4e00-\u9fff]/);
      A.equal(new Set(r.options.map(D.markText)).size,3);
      A(!seen.has(D.markText(r.sentence)),r.sentence);
      seen.add(D.markText(r.sentence));
    }
  }
  A.equal(links.size,115);
  A.equal(seen.size,1122);
});
test('所有单元的四种练习都能批全对、全错和未答，打乱后仍可复原',()=>{
  for(const [mode,units] of groups)for(const u of units)for(let form=0;form<D.forms.length;form++){
    const qs=D.questions(mode,u,form);
    A.deepEqual(qs,D.questions(mode,u,form));
    A.equal(D.result(qs,qs.map(solution)).pct,100);
    A.equal(D.result(qs,[]).blank,6);
    A.equal(D.result(qs,[]).pct,0);
    for(const q of qs){
      A.equal(D.grade(q,'wrong answer #'), 'wrong');
      A.equal(D.grade(q,'   '),'blank');
      if(q.kind==='order')A.notEqual(q.tiles.join(' '),q.sentence);
      if(q.kind==='choice'||q.kind==='read'){
        A.equal(q.choices.filter(choice=>D.grade(q,choice)==='right').length,1);
      }
      if(q.kind==='fix')A.equal(D.grade(q,q.wrong),'wrong');
    }
  }
});
test('选择题正确答案分散在三个位置，刷新保留顺序',()=>{
  for(const [mode,units] of groups){
    const rows=units.flatMap(u=>D.questions(mode,u,1));
    for(let i=0;i<3;i++)A(rows.filter(q=>q.choices[i]===q.answer).length>rows.length*.25);
  }
});
test('保留所有格撇号，兼容弯引号和句末标点，合理的缩写可识别',()=>{
  const q={kind:'fill',answer:"dogs'"};
  A.equal(D.grade(q,'dogs'), 'wrong');
  A.equal(D.grade(q,"dog's"), 'wrong');
  A.equal(D.grade(q,' DOGS’ '), 'right');
  A.equal(D.grade({...q,answer:'its'},"it's"),'wrong');
  A.equal(D.grade({...q,answer:'I am'},"I'm"),'wrong');
  A.equal(D.grade({kind:'translate',answer:"I'm on the bus."},'I am on the bus！'),'right');
  A.equal(D.grade({kind:'translate',answer:'We will not go.'},"we won't go"),'right');
  A.equal(D.grade({...q,answer:'to me'},'tome'),'wrong');
});
test('部分批改、订正、保留自评、重复提交及恢复',()=>{
  const qs=D.questions('workbook',D.books.workbook[0]),state=D.restore(qs);
  state.answers[0]=solution(qs[0]);state.answers[1]='wrong';state.answers[4]='An alternate translation.';
  state.checked=true;state.self[4]=true;
  A.deepEqual(D.result(qs,state.answers,state.self),{right:1,wrong:1,blank:3,accepted:1,pct:33,marks:['right','wrong','blank','blank','self','blank']});
  const ret=D.retry(qs,state);
  A.deepEqual(ret.redo,[1,2,3,5]);
  A.equal(ret.answers[0],state.answers[0]);
  A.equal(ret.answers[1],'');
  A.deepEqual(ret,D.restore(qs,JSON.parse(JSON.stringify(ret))));
  for(const i of ret.redo)ret.answers[i]=solution(qs[i]);
  A.equal(D.result(qs,ret.answers,ret.self).pct,100);
  A.equal(D.grade(qs[4],'',true),'blank');
  A.equal(D.grade(qs[0],'other',true),'wrong');
});
test('本课出题按六句分组，兼容词表和纯英文，忽略纯音频、超长和无语义行',()=>{
  const lines=[{en:'orchid',zh:'兰花'},...Array.from({length:10},(_,i)=>({en:'I have '+i+' stamps.',zh:i%2?'我有邮票。':''})),{en:'',zh:''},{en:'hello',zh:''},{en:'x'.repeat(320),zh:'长行'}];
  const rows=D.eligible({lines});
  A.equal(rows.length,11);
  A.equal(D.eligible({lines:[]}).length,0);
  for(const n of [1,2]){
    const qs=D.personal(rows,n);
    A.equal(qs.length,n===1?6:5);
    A.equal(qs[0].source,(n-1)*6);
    A.equal(D.result(qs,qs.map(solution)).pct,100);
    if(n===1)A.equal(qs[0].kind,'word');
  }
});
test('恢复记录时过滤越界词块、伪造选项、非法题号和无效自评',()=>{
  const qs=D.questions('workbook',D.books.workbook[0]);
  const s=D.restore(qs,{answers:['bad',null,[1,1,1000,-1,'a',{}]],redo:[1,900],self:[true,true]});
  A.equal(s.answers[0],'');
  A.deepEqual(s.answers[2],[1]);
  A.deepEqual(s.redo,[1]);A(!s.self.some(Boolean));
  A.equal(D.valueOf(qs[2],[1,1]),qs[2].tiles[1]);
  A.doesNotThrow(()=>D.restore(qs,{redo:'invalid',answers:{}}));
});
test('两套题不依赖外部接口，主页和学习页都有入口',()=>{
  const read=path=>readFileSync(join(__dirname,'..',path),'utf8');
  for(const s of ['grammar-set','lesson-set','drills','drill-view']){
    A.doesNotMatch(read('library/'+s+'.js'),/https?:\/|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  }
  for(const mode of Object.keys(D.books)){
    A(read('index.html').includes('learn.html?mode='+mode));
    A(read('learn.html').includes('data-mode="'+mode+'"'));
  }
});
test('常见否定缩写和指定替代写法只用于适用的题型，不能把干扰项批对',()=>{
  const get=(u,i,v=0)=>D.questions('grammar',D.books.grammar[u-1],v)[i-1];
  A.equal(D.grade(get(3,3),'is not'),'right');
  A.equal(D.grade(get(3,5,2),'isn’t'),'right');
  A.equal(D.grade(get(3,5,2),'isnt'),'wrong');
  A.equal(D.grade(get(80,1,2),'must not'),'right');
  A.equal(D.grade(get(80,3,2),'must not'),'wrong');
  A.equal(D.grade(get(80,2,2),'do not need to'),'right');
  A.equal(D.grade(get(85,1,2),'is it not'),'right');
  A.equal(D.grade(get(85,1,2),'is not it'),'wrong');
  A.equal(D.grade(get(92,3),'Whether'),'right');
  A.equal(D.grade(get(92,3,2),'whether'),'right');
  A.equal(D.grade(get(92,3,1),'whether'),'wrong');
  A.equal(D.grade(get(111,3),'that'),'right');
  A.equal(D.grade(get(111,4,3),'This is a robot which sorts rubbish.'),'right');
  A.equal(D.grade(get(4,4,3),"Are you on duty? Yes, I'm."),'wrong');
  for(const [mode,units] of groups)for(const unit of units){
    for(const q of D.questions(mode,unit,2)){
      if(q.read)continue;
      for(const opt of q.options.slice(1))A.equal(D.grade(q,opt),'wrong',q.sentence);
      for(const alt of q.alternatives)A.equal(D.grade(q,alt),'right',q.sentence);
    }
  }
});
test('恢复旧存档时忽略非数组的答案和自评',()=>{
  const qs=D.questions('workbook',D.books.workbook[0]);
  const saved=D.restore(qs,{checked:true,answers:'abcdef',self:{4:true}});
  A.equal(D.result(qs,saved.answers,saved.self).blank,6);
  A.deepEqual(D.retry(qs,{checked:true,answers:null}).redo,[0,1,2,3,4,5]);
});
