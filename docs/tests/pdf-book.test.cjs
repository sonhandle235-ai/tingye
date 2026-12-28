'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const B=require('../library/pdf-book');
const F=require('../library/formats');
const row=(s,y,size=10)=>({text:s,y,size});
const page=(n,rows)=>({n,rows,view:[0,0,500,720]});
const make=(pages,marks=[])=>({pages,marks,total:pages.length});

test('无书签的长 PDF 按页成册，排序稳定且保留所有文字',()=>{
  const pages=Array.from({length:361},(_,i)=>page(i+1,Array.from({length:12},(_,k)=>row('Sentence '+(i+1)+'-'+(k+1)+'.',650-20*k))));
  const result=B.build(make(pages));
  assert.equal(result.sections.length,37);
  assert.equal(result.lines,4332);assert.equal(result.covered,361);
  assert.equal(result.sections.at(-1).title,'第 361 页');
  assert.equal(result.sections[1].lines[0].en,'Sentence 11-1.');
  result.sections.forEach(s=>assert.doesNotThrow(()=>F.validate(s.lines)));
});
test('一个页面包含多课，按 PDF 书签的高度切分，保留跨页段落',()=>{
  const book=make([
    page(1,[row('A small boat.',650),row('B',310,25),row('A blue house.',257)]),
    page(2,[row('The window is open.',650),row('A little cat.',200)])],
    [{n:1,y:711,name:'A'},{n:1,y:340,name:'B'},{n:2,y:310,name:'C'}]);
  const r=B.build(book);
  assert.equal(r.sections.length,3);
  assert.deepEqual(r.sections.map(s=>[s.from,s.to]),[[1,1],[1,2],[2,2]]);
  assert.equal(r.sections[1].lines.at(-1).en,'The window is open.');
  const slice=B.build(book,{from:2,to:2});
  assert.deepEqual(slice.sections.map(s=>s.title),['B','C']);
  assert.equal(slice.covered,1);assert.equal(slice.lines,2);
});
test('没有高度的书签从本页开头开始，合并课号可读',()=>{
  const b=make([page(1,[row('Go home.',600)]),page(2,[row('At home!',600)])],
    [{n:1,y:null,name:'A'},{n:2,y:null,name:'B'}]);
  assert.deepEqual(B.build(b).sections.map(s=>s.title),['A','B']);
  assert.equal(B.title('18 19'),'第 18–19 课');
  assert.equal(B.title('Lesson 12'),'Lesson 12');
});
test('超长章节自动分段，单页超过 2500 句也保留完整顺序',()=>{
  const rows=Array.from({length:2650},(_,i)=>row('Sentence '+i+'.',500));
  const result=B.build(make([page(1,rows)]));
  assert.equal(result.lines,2650);
  assert(result.sections.every(s=>s.lines.length<=B.MAX_ROWS));
  assert.equal(result.sections.at(-1).lines.at(-1).en,'Sentence 2649.');
});
test('跳过空页，提取英文例句时保留已有的双语配对',()=>{
  const raw=make([page(1,[]),page(2,[row('Words',665),row('lake n.',625),row('A bird can fly. | 小鸟会飞。',530),row('watch',480)])]);
  const result=B.build(raw,{sentences:true});
  assert.equal(result.covered,1);
  assert.equal(result.sections[0].from,2);
  assert.deepEqual(result.sections[0].lines,[{en:'A bird can fly.',zh:'小鸟会飞。'}]);
  assert.equal(B.build(raw).lines,4);
});
test('错序文字按位置整理，不拼接两栏，不把页脚数字当作句子',()=>{
  const run=(str,x,y,w)=>({str,height:10,width:w,transform:[10,0,0,10,x,y]});
  const data=[run('Second.',280,500,50),run('92',240,7,10),run('words.',81,500,25),run('Two',55,500,23),run('Title',54,640,23)];
  assert.deepEqual(B.pageRows(data,[0,0,500,730]).map(r=>r.text),['Title','Two words.','Second.']);
});
test('不接受无效页码，防止遗漏章节或误导入整本',()=>{
  const book=make([page(1,[row('Hello!',500)])]);
  for(const options of [{from:0},{to:2},{from:1.2},{step:0},{step:NaN},{from:NaN},{to:0}])
    assert.throws(()=>B.build(book,options));
  assert.equal(B.build(book).lines,1);
});
