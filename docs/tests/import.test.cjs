'use strict';
const test=require('node:test');
const A=require('node:assert/strict');
const F=require('../library/formats.js');
const file=(name,size=250)=>({name,size});
test('文本按标点分句，保留头衔、小数和缩写',()=>{
  const lines=F.parse('I see Dr. Green. It costs $3.50. Isn’t that nice?');
  A.deepEqual(lines.map(l=>l.en),['I see Dr. Green.','It costs $3.50.','Isn’t that nice?']);
  A.equal(F.parse('One. Two.','txt',true).length,1);
});
test('换行、同一行的双语课文和常见词表分隔符',()=>{
  A.deepEqual(F.parse('Hello!\n你好！\nHow are you? | 你好吗？\nI 我\npear，梨\napple,苹果\nwater\t水'),[
    {en:'Hello!',zh:'你好！'},{en:'How are you?',zh:'你好吗？'},{en:'I',zh:'我'},
    {en:'pear',zh:'梨'},{en:'apple',zh:'苹果'},{en:'water',zh:'水'}]);
});
test('CSV 引号、表头和中文逗号',()=>{
  A.deepEqual(F.parse('\uFEFFen,zh\r\n"Yes, I can!",我可以！\r\n"Say ""hello""",问好','csv'),[{en:'Yes, I can!',zh:'我可以！'},{en:'Say "hello"',zh:'问好'}]);
  A.deepEqual(F.parse('单词，中文\nred，红色','csv'),[{en:'red',zh:'红色'}]);
  A.throws(()=>F.parse('"bad,field','csv'),/闭合/);
});
test('双语 SRT 和 WebVTT 时间码',()=>{
  const lines=F.parse('1\r\n00:00:00,400 --> 00:00:02,500\r\n<i>One!</i>\r\n第一句\r\n\r\n2\r\n00:00:03,000 --> 00:00:04,600\r\nTwo.\r\n第二句','srt');
  A.deepEqual(lines,[{en:'One!',zh:'第一句',start:.4,end:2.5},{en:'Two.',zh:'第二句',start:3,end:4.6}]);
  A.deepEqual(F.parse('WEBVTT\n\n00:10.030 --> 00:11.020 align:start\nA &amp; B','vtt'),[{en:'A & B',zh:'',start:10.03,end:11.02}]);
  A.throws(()=>F.parse('00:00:10,500 --> 00:00:00,000\nOops','srt'),/时间/);
});
test('LRC 同时间双语合并，多次出现按时间重排',()=>{
  const lines=F.parse('[00:05.05][00:03.00]Hello\n[00:03.00]你好','lrc');
  A.deepEqual(lines,[{en:'Hello',zh:'你好',start:3},{en:'Hello',zh:'',start:5.05}]);
});
test('同名录音优先匹配，单份文稿允许不同名配对',()=>{
  const doc=file('A.TXT'),sound=file('a.MP3'),other=file('B.WAV'),otherDoc=file('B.docx');
  A.deepEqual(F.group([other,doc,otherDoc,sound]),[{doc,sound},{doc:otherDoc,sound:other}]);
  A.deepEqual(F.group([other,doc]),[{doc,sound:other}]);
  A.deepEqual(F.group([other]),[{doc:null,sound:other}]);
  A.throws(()=>F.group([file('a.js')]),/暂不支持/);
  A.throws(()=>F.group([file('a.wav',151*1024*1024)]),/150/);
});
test('时间格式化、时间边界和估算分句',()=>{
  A.equal(F.stamp(3723.031,true),'1:02:03.031');
  A.equal(F.clock('1:02:03.031'),3723.031);
  A(Number.isNaN(F.clock('01:70')));
  A(Number.isNaN(F.clock('-1')));
  const lines=F.parse('First.\nSecond.\nThird.');
  const plan=F.timeline(lines,9);
  A.equal(plan.kind,'estimate');
  A.deepEqual(plan.cues,[{start:0,end:3},{start:3,end:6},{start:6,end:9}]);
  A.equal(F.locate(plan.cues,2.99),0);A.equal(F.locate(plan.cues,3),1);A.equal(F.locate(plan.cues,15),2);
  A.equal(F.timeline(lines.map((l,i)=>({...l,start:i*6})),9).kind,'mismatch');
  A.equal(F.timeline(lines.map((l,i)=>({...l,start:i*2})),9).kind,'timed');
});
test('重叠字幕不会越过下一句的开始时间',()=>{
  const lines=[{en:'One',start:0,end:4},{en:'Two',start:2,end:6}];
  A.deepEqual(F.timeline(lines,5).cues,[{start:0,end:2},{start:2,end:5}]);
});
test('用户释义优先，词书去重，听写不区分标点和大小写',()=>{
  const list=F.vocabulary(F.parse('right | 对的\nI like this book.\nbook | 书本'),[{en:'right',zh:'右边'},{en:'like',zh:'喜欢'},{en:'book',zh:'书'},{en:'this',zh:'书本'}]);
  A.deepEqual(list,[{en:'right',zh:'对的'},{en:'book',zh:'书本'},{en:'like',zh:'喜欢'}]);
  A.equal(F.normalize('Let’s PLAY!'),F.normalize("let's play"));
});
test('拒绝空白和超限文档',()=>{
  A.throws(()=>F.parse('   \t   '),/没有读到/);
  A.throws(()=>F.parse('Word\n'.repeat(2501)),/2500/);
  A.throws(()=>F.parse('x'.repeat(3001)),/3000/);
});
