'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const P=require('../library/page-text.js');
const link='https://www.youzack.com/ListeningExercise/Episode/?Id=82451';
function picker(list){
  const window={},nodes=new Map(),events=[];
  vm.runInNewContext(fs.readFileSync(require.resolve('../library/page-picker.js'),'utf8'),{window,TingPageText:P});
  const node=key=>nodes.set(key,{value:'',setAttribute(){},replaceChildren(){},innerHTML:'',hidden:false,disabled:false}).get(key);
  for(const key of ['#linkURL','#pagePanel','#readLink','.linkDemos','#linkInfo','#linkHint'])node(key);
  Object.defineProperty(nodes.get('#pagePanel'),'innerHTML',{set(html){
    for(const [,id] of html.matchAll(/id="([\w-]+)"/g))node('#'+id);
    if(html.includes('class="webMatches"'))node('.webMatches');
  }});
  const $=k=>nodes.get(k);
  const page=window.TingPagePicker({$,items:()=>list,icon:()=>'',esc:x=>x,cache:{},message:()=>{},run:f=>f(),
    associate:(item,key)=>events.push(['link',item,key]),openLesson:id=>events.push(['open',id]),
    receiveText:(ref,result)=>events.push(['paste',ref.courseKey,result.lines[0].en])});
  page.update(link);
  return {page,$,events};
}
test('单课只在手动选择并确认后关联本机章节，不关联空录音',()=>{
  const lesson={id:'l',title:'My project',book:{title:'Art'},lines:[{en:'Ink.'}]};
  const {events,$}=picker([{lines:[]},lesson]);
  A.deepEqual(events,[]);
  $('#localLesson').value='0';$('#localLesson').onchange();
  A.equal($('#attachLesson').disabled,false);
  $('#attachLesson').onclick();
  A.deepEqual(events,[['link',lesson,'episode-82451']]);
});
test('再贴链接可打开已关联的课文，粘贴新正文时优先预览',()=>{
  const {events,page,$}=picker([{id:'l',title:'My project',courseKey:'episode-82451',lines:[{en:'Ink.'}]}]);
  A.equal($('#matchText').textContent,'Ink.');
  page.activate();
  $('#webText').oninput({target:{value:'My green notebook.\nA new story.'}});
  page.activate();
  A.deepEqual(events,[['open','l'],['paste','episode-82451','My green notebook.']]);
});
