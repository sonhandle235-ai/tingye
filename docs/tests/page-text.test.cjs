'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const P=require('../library/page-text.js');
const origin='https://www.youzack.com/',link=id=>origin+'ListeningExercise/Episode/?Id='+id+'&mediaType=audio';
test('首页、分类、目录不能绑定为课文',()=>{
  for(const [path,kind] of [['','home'],['ListeningExercise/CategoryIndex/?id=8','category'],['ListeningExercise/AlbumIndex/?id=55','album']]){
    const a=P.reference(origin+path);
    A.equal(a.kind,kind);A.equal(a.courseKey,'');A.deepEqual(P.matching([{courseKey:'',lines:[{}]}],a),[]);
  }
});
test('任意单课链接都用独立的公开编号，不存完整网址、口音或系列',()=>{
  for(const id of [1,231,47899,999999999]){
    const ref=P.reference(link(id)+'&session=x#tag');
    A.equal(ref.courseKey,'episode-'+id);A(P.validKey(ref.courseKey));A.equal(ref.href,link(id));
    A.equal(ref.label,'单课页面 · '+id);
  }
});
test('相同编号的不同媒体可打开同一份个人资料，允许改名和 PDF 章节',()=>{
  const lesson={courseKey:P.reference(link(483)).courseKey,title:'Spring club',lines:[{en:'Hello!'}]};
  const part={...lesson,book:{title:'A personal collection'}};
  const ref=P.reference(link(483).replace('audio','video'));
  A.deepEqual(P.matching([lesson,part],ref).map(m=>m.lesson),[lesson,part]);
  A.deepEqual(P.matching([lesson,part],P.reference(link(484))),[]);
});
test('不接受无效或带参数的资料关联标记',()=>{
  for(const key of [null,0,{},'','episode-0','episode-1234567890','episode-001','episode-3?key=x','episode-2#'])A(!P.validKey(key));
  for(const n of ['01','abc',0,-1,9999999999])A.equal(P.reference(link(n)).courseKey,'');
});
test('不接受仿冒域名、登录凭据、非 HTTPS 和错误路径',()=>{
  for(const s of ['https://www.youzack.com.example.org/','https://youzack.com@other.example/','https://user:pass@youzack.com/','http://youzack.com/','https://youzack.com:8800/','https://www.youzack.com/book.pdf','file:///book.txt','https://youzack.com/Anything/','bad address']){
    A.equal(P.reference(s),null);
  }
  const parsed=P.reference(link(86543)+'&unrelated=stop#details');
  A.equal(parsed.href,link(86543));
  const ambiguous=P.reference(link(86543)+'&ID=86544');
  A.deepEqual(ambiguous.courseKey,'');A.equal(ambiguous.href,'');
  A.deepEqual(P.reference(link(86543).toLowerCase().replace('&','&amp;')).courseKey,'episode-86543');
});
test('空录音和同名的无关联资料不会误命中',()=>{
  const ref=P.reference(link(86543));
  A.deepEqual(P.matching([{title:ref.label,lines:[{en:'Title'}]},{courseKey:ref.courseKey,lines:[]}],ref),[]);
});
test('清除网页播放器和页脚，保留问答短句、译文、标点和重复句',()=>{
  const source='Home > My Book > My Story\nMark this sentence (2)\n< > Subtitle Choose Episode X 1 All Sentences\nGood morning!\n早上好！\nReally?\nReally?\nClear Sentences\nEmail: mail@example.org | Disclaimer | Privacy';
  const v=P.parse(source);
  A.equal(v.removed,5);
  A.deepEqual(v.lines.map(x=>x.en),['Good morning!','Really?','Really?']);
  A.equal(v.lines[0].zh,'早上好！');
  A(P.parse(source,{strip:false}).lines.length>3);
  A.throws(()=>P.parse('Home > Unit\nChoose Episode\nClear Sentence'),/正文/);
  A.equal(P.parse('Close the book.\n1. Take a seat.\nAudio books are great.').lines[1].en,'Take a seat.');
});

test('听力提问用选项跳过，默认保留，不删正文首句',()=>{
 const raw='Lesson 9\nThe lighthouse\nListen to the recording and answer this question.\nWhat colour is the boat?\nWhere is the boat?\nHere it is.';
 A.equal(P.parse(raw).lines.length,6);
 A.deepEqual(P.parse(raw,{bodyOnly:true}).lines.map(r=>r.en),['Where is the boat?','Here it is.']);
 A.equal(P.parse('Lesson 9\nListen to me.\nHow are you?',{bodyOnly:true}).lines.length,3);
});
